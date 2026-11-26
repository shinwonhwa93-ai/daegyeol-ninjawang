"""
대결 닌자왕 - 오리지널 동양 5음계 미디풍 BGM 및 효과음 WAV 에셋 생성기.
외부 패키지 없이 Python 표준 라이브러리(math, struct, wave, random)만으로
assets/audio/ 폴더에 Android/iOS 앱 번들용 WAV 음원 12종을 생성합니다.

실행 방법:
  cd "C:\\Users\\user\\OneDrive\\(3) 개인\\대결 닌자왕"
  python tools\\generate_audio_assets.py
"""
import math
import os
import random
import struct
import wave

SAMPLE_RATE = 22050
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "assets", "audio")


def write_wav(filename: str, samples: list[float]) -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    path = os.path.join(OUT_DIR, filename)
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(frames)
    print(f"생성 완료: {path}")


def triangle(phase: float) -> float:
    return 2.0 * abs(2.0 * (phase - math.floor(phase + 0.5))) - 1.0


def synth_note(freq: float, dur: float, vol: float = 0.35, wave_type: str = "triangle", slide_to: float | None = None) -> list[float]:
    n = int(SAMPLE_RATE * dur)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / n
        f = freq if slide_to is None else freq + (slide_to - freq) * t
        phase += f / SAMPLE_RATE
        env = min(1.0, t / 0.04) * ((1.0 - t) ** 1.4)
        if wave_type == "sine":
            val = math.sin(2.0 * math.pi * phase)
        elif wave_type == "square":
            val = 1.0 if math.sin(2.0 * math.pi * phase) >= 0 else -1.0
        else:
            val = triangle(phase)
        out.append(val * vol * env)
    return out


def synth_noise(dur: float, vol: float = 0.35) -> list[float]:
    n = int(SAMPLE_RATE * dur)
    out = []
    prev = 0.0
    for i in range(n):
        t = i / n
        raw = random.uniform(-1.0, 1.0)
        prev = 0.7 * prev + 0.3 * raw
        env = (1.0 - t) ** 1.6
        out.append(prev * vol * env)
    return out


def mix(base: list[float], overlay: list[float], offset_sec: float = 0.0) -> list[float]:
    start = int(offset_sec * SAMPLE_RATE)
    needed = start + len(overlay)
    if len(base) < needed:
        base.extend([0.0] * (needed - len(base)))
    for i, s in enumerate(overlay):
        base[start + i] += s
    return base


def build_bgm() -> list[float]:
    # 원작 영상 분위기: 느리고 은밀한 일본 인센(In-sen) 5음계 샤미센 저음 + 대나무 피리(샤쿠하치) + 낮은 북소리
    shamisen = [
        146.83, 0, 146.83, 155.56, 196.00, 0, 155.56, 0,
        146.83, 0, 220.00, 196.00, 155.56, 0, 146.83, 0,
        196.00, 0, 220.00, 233.08, 293.66, 0, 233.08, 220.00,
        196.00, 0, 155.56, 146.83, 110.00, 0, 146.83, 0,
    ]
    flute = [
        0, 0, 587.33, 0, 622.25, 0, 0, 0,
        783.99, 0, 0, 622.25, 587.33, 0, 0, 0,
        0, 0, 880.00, 0, 932.33, 0, 783.99, 0,
        622.25, 587.33, 0, 0, 587.33, 0, 0, 0,
    ]
    step_sec = 0.235
    buf: list[float] = []
    for idx, (b, fl) in enumerate(zip(shamisen, flute)):
        t = idx * step_sec
        if b > 0:
            mix(buf, synth_note(b, 0.28, 0.26, "triangle", b * 0.985), t)
            mix(buf, synth_note(b * 2, 0.12, 0.10, "sine"), t)
        if fl > 0:
            mix(buf, synth_note(fl, 0.44, 0.22, "sine"), t + 0.02)
        if idx % 8 == 0:
            mix(buf, synth_note(98.0, 0.18, 0.34, "sine", 46.0), t)
        if idx % 8 == 4:
            mix(buf, synth_noise(0.045, 0.12), t)
    return buf


def main() -> None:
    write_wav("bgm_ninja_pavilion.wav", build_bgm())
    write_wav("sfx_click.wav", synth_note(680, 0.055, 0.28, "triangle", 480))

    # 창호지 미닫이문 드르륵 + 가벼운 발걸음
    move = mix([], synth_noise(0.14, 0.26), 0.0)
    mix(move, synth_note(320, 0.10, 0.26, "sine", 520), 0.05)
    write_wav("sfx_move.wav", move)

    # 원작 2단계 공격: 화염구 솟구침 -> 0.24초 뒤 나무 창호지 문 파손(와직! 쾅!)
    fire = mix([], synth_note(190, 0.34, 0.30, "triangle", 420), 0.0)
    mix(fire, synth_noise(0.28, 0.25), 0.02)
    mix(fire, synth_noise(0.42, 0.62), 0.24)
    mix(fire, synth_note(140, 0.44, 0.52, "sine", 42), 0.24)
    mix(fire, synth_note(520, 0.14, 0.28, "triangle", 240), 0.24)
    write_wav("sfx_fire_pillar.wav", fire)

    hit = mix([], synth_note(560, 0.15, 0.38, "square", 180), 0.0)
    mix(hit, synth_note(320, 0.18, 0.3, "triangle", 110), 0.08)
    write_wav("sfx_hit.wav", hit)

    shield = mix([], synth_note(880, 0.16, 0.35, "sine", 1320), 0.0)
    mix(shield, synth_note(1320, 0.22, 0.28, "triangle", 1760), 0.06)
    write_wav("sfx_shield.wav", shield)

    tp = mix([], synth_note(360, 0.25, 0.32, "sine", 1280), 0.0)
    mix(tp, synth_noise(0.16, 0.25), 0.1)
    write_wav("sfx_teleport.wav", tp)

    heal: list[float] = []
    for i, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
        mix(heal, synth_note(f, 0.12, 0.3, "triangle"), i * 0.07)
    write_wav("sfx_heal.wav", heal)

    peek = mix([], synth_note(660, 0.1, 0.28, "sine", 990), 0.0)
    mix(peek, synth_note(990, 0.14, 0.3, "triangle", 1320), 0.08)
    write_wav("sfx_peek.wav", peek)

    freeze = mix([], synth_note(1400, 0.12, 0.26, "square", 620), 0.0)
    mix(freeze, synth_note(920, 0.18, 0.28, "sine", 440), 0.08)
    write_wav("sfx_freeze.wav", freeze)

    warn = mix([], synth_note(880, 0.09, 0.28, "square"), 0.0)
    mix(warn, synth_note(880, 0.09, 0.28, "square"), 0.13)
    write_wav("sfx_warn.wav", warn)

    # 원작 00:37~00:41 대나무 피리 승리 팡파르
    win: list[float] = []
    win_notes = [
        (440.0, 0.24, 0.00), (587.33, 0.26, 0.24), (659.25, 0.22, 0.50),
        (783.99, 0.30, 0.72), (880.0, 0.34, 1.02), (783.99, 0.26, 1.38),
        (659.25, 0.28, 1.66), (587.33, 1.25, 1.96),
    ]
    for freq, dur, offset in win_notes:
        mix(win, synth_note(freq, dur, 0.36, "sine"), offset)
    write_wav("sfx_win.wav", win)


if __name__ == "__main__":
    main()
