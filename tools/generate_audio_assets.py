#!/usr/bin/env python3
"""
대결 닌자냥 — 어쿠스틱 동양 악기 물리 모델링 BGM & 타격감 SFX WAV 에셋 생성기 (5단계)
- Karplus-Strong 발현악기(샤미센/고토) 물리 모델링
- 호흡 노이즈 + 배음 비브라토 기반 샤쿠하치(대나무 피리)
- 타이코(전통 대북) · 효시기(나무 딱따기) · 다층 창호지/목재 파쇄음 · 비정수 금속 배음(엽전/수리검)
- 외부 라이브러리 없이 Python 표준 라이브러리만으로 assets/audio/*.wav 18종 생성
"""
from __future__ import annotations

import math
import os
import random
import struct
import wave

SAMPLE_RATE = 22050
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "assets", "audio")
RNG = random.Random(20261226)


def normalize(samples: list[float], peak: float = 0.88) -> list[float]:
    if not samples:
        return samples
    mx = max(abs(x) for x in samples)
    if mx < 1e-6:
        return samples
    g = peak / mx
    return [math.tanh(x * g * 1.05) * peak for x in samples]


def write_wav(filename: str, samples: list[float], peak: float = 0.86) -> int:
    os.makedirs(OUT_DIR, exist_ok=True)
    path = os.path.join(OUT_DIR, filename)
    norm = normalize(samples, peak)
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in norm:
            clamped = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(frames)
    size = os.path.getsize(path)
    print(f"생성 완료: {filename} ({len(norm) / SAMPLE_RATE:.2f}s, {size:,} bytes)")
    return size


def mix(base: list[float], overlay: list[float], offset_sec: float = 0.0, gain: float = 1.0) -> list[float]:
    start = max(0, int(offset_sec * SAMPLE_RATE))
    needed = start + len(overlay)
    if len(base) < needed:
        base.extend([0.0] * (needed - len(base)))
    for i, s in enumerate(overlay):
        base[start + i] += s * gain
    return base


def add_reverb(samples: list[float], wet: float = 0.22) -> list[float]:
    """간단한 슈뢰더 스타일 다중 탭 목조 공간 리버브."""
    taps = [(0.029, 0.42), (0.047, 0.31), (0.073, 0.22), (0.112, 0.14)]
    tail = int(0.14 * SAMPLE_RATE)
    out = list(samples) + [0.0] * tail
    n = len(samples)
    for delay_s, decay in taps:
        d = int(delay_s * SAMPLE_RATE)
        for i in range(n):
            out[i + d] += samples[i] * decay * wet
    return out


def biquad_bandpass(samples: list[float], freq: float, q: float = 1.2) -> list[float]:
    w0 = 2.0 * math.pi * max(40.0, min(SAMPLE_RATE * 0.45, freq)) / SAMPLE_RATE
    alpha = math.sin(w0) / (2.0 * max(0.2, q))
    cosw = math.cos(w0)
    b0 = alpha
    b1 = 0.0
    b2 = -alpha
    a0 = 1.0 + alpha
    a1 = -2.0 * cosw
    a2 = 1.0 - alpha
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0
    x1 = x2 = y1 = y2 = 0.0
    out = []
    for x0 in samples:
        y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
        out.append(y0)
        x2, x1 = x1, x0
        y2, y1 = y1, y0
    return out


def lowpass(samples: list[float], cutoff: float) -> list[float]:
    rc = 1.0 / (2.0 * math.pi * max(30.0, cutoff))
    dt = 1.0 / SAMPLE_RATE
    a = dt / (rc + dt)
    out = []
    y = 0.0
    for x in samples:
        y += a * (x - y)
        out.append(y)
    return out


# ── 물리 모델링 악기 ──────────────────────────────────────────────────────────

def shamisen_pluck(freq: float, dur: float = 0.55, vol: float = 0.75, bright: float = 0.992) -> list[float]:
    """Karplus-Strong 발현악기 모델링 + 바치(채) 가죽 타격 어택."""
    n = int(SAMPLE_RATE * dur)
    period = max(8, int(round(SAMPLE_RATE / max(55.0, freq))))
    # 초기 현 여기: 날카로운 픽(채) 노이즈 버스트
    ring = [RNG.uniform(-1.0, 1.0) for _ in range(period)]
    # 평균 제거
    avg = sum(ring) / period
    ring = [x - avg for x in ring]
    out = []
    idx = 0
    for i in range(n):
        nxt = (idx + 1) % period
        val = 0.5 * (ring[idx] + ring[nxt]) * bright
        ring[idx] = val
        idx = nxt
        # 샤미센 특유의 첫 12ms 바치 가죽 타격감
        slap = 0.0
        if i < int(0.014 * SAMPLE_RATE):
            u = i / (0.014 * SAMPLE_RATE)
            slap = (RNG.uniform(-1.0, 1.0) * 0.25 + math.sin(2.0 * math.pi * 240 * i / SAMPLE_RATE) * 0.18) * (1.0 - u)
        # 부드러운 꼬리 페이드
        tail = 1.0 if i < n - 300 else max(0.0, (n - i) / 300.0)
        out.append((val + slap) * vol * tail)
    return out


def shakuhachi_note(freq: float, dur: float = 0.6, vol: float = 0.42, vibrato: bool = True) -> list[float]:
    """호흡 노이즈 + 1/2/3차 배음 + 비브라토 대나무 피리(샤쿠하치)."""
    n = int(SAMPLE_RATE * dur)
    phase = 0.0
    raw_breath = [RNG.uniform(-1.0, 1.0) for _ in range(n)]
    breath = biquad_bandpass(raw_breath, min(3200.0, freq * 2.2), q=2.2)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        u = i / max(1, n - 1)
        # 부드러운 숨 진입(attack) + 여운 감쇠
        attack = min(1.0, u / 0.14)
        release = min(1.0, (1.0 - u) / 0.22)
        env = attack * release
        # 시작 시 살짝 낮은 음에서 올라오는 샤쿠하치 특유 벤딩 + 비브라토
        bend = 1.0 - 0.025 * math.exp(-t * 16.0)
        vib = (1.0 + 0.011 * math.sin(2.0 * math.pi * 5.2 * t) * min(1.0, t / 0.18)) if vibrato else 1.0
        f = freq * bend * vib
        phase += f / SAMPLE_RATE
        tone = (
            math.sin(2.0 * math.pi * phase) * 0.72
            + math.sin(4.0 * math.pi * phase) * 0.22
            + math.sin(6.0 * math.pi * phase) * 0.06
        )
        air = breath[i] * (0.28 + 0.18 * (1.0 - attack))
        out.append((tone + air) * vol * env)
    return out


def taiko_hit(base_freq: float = 110.0, end_freq: float = 48.0, dur: float = 0.42, vol: float = 0.85) -> list[float]:
    """전통 일본 대북(타이코): 가죽 스킨 어택 + 공명 저역 피치 드롭."""
    n = int(SAMPLE_RATE * dur)
    phase = 0.0
    skin_noise = biquad_bandpass([RNG.uniform(-1.0, 1.0) for _ in range(n)], 580.0, q=1.1)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        f = end_freq + (base_freq - end_freq) * math.exp(-t * 18.0)
        phase += f / SAMPLE_RATE
        body = (
            math.sin(2.0 * math.pi * phase) * 0.78
            + math.sin(2.0 * math.pi * phase * 1.58) * 0.22 * math.exp(-t * 9.0)
        ) * math.exp(-t * 6.2)
        skin = skin_noise[i] * 0.65 * math.exp(-t * 42.0)
        out.append((body + skin) * vol)
    return out


def hyoshigi_clack(pitch: float = 1380.0, dur: float = 0.085, vol: float = 0.62) -> list[float]:
    """동양 목탁/효시기 나무 패 부딪히는 깔끔한 공명음."""
    n = int(SAMPLE_RATE * dur)
    noise = biquad_bandpass([RNG.uniform(-1.0, 1.0) for _ in range(n)], pitch * 1.35, q=2.5)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 48.0)
        wood = (
            math.sin(2.0 * math.pi * pitch * t) * 0.55
            + math.sin(2.0 * math.pi * pitch * 1.47 * t) * 0.30
            + math.sin(2.0 * math.pi * pitch * 2.21 * t) * 0.15
        ) * env
        out.append((wood + noise[i] * 0.4 * math.exp(-t * 85.0)) * vol)
    return out


def metal_chime(base_freq: float = 1480.0, dur: float = 0.28, vol: float = 0.55) -> list[float]:
    """비정수 금속 배음(엽전·방울·수리검 챙!)."""
    n = int(SAMPLE_RATE * dur)
    ratios = [(1.0, 0.50, 9.0), (1.51, 0.28, 12.0), (2.23, 0.15, 16.0), (3.17, 0.08, 22.0)]
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        s = 0.0
        for r, w, dec in ratios:
            s += math.sin(2.0 * math.pi * base_freq * r * t) * w * math.exp(-t * dec)
        atk = min(1.0, t / 0.004)
        out.append(s * vol * atk)
    return out


# ── BGM & 효과음 18종 제작 ───────────────────────────────────────────────────

def build_bgm() -> list[float]:
    """일본 인센(In-sen) 5음계 어쿠스틱 샤미센 + 샤쿠하치 + 타이코 은신 BGM (약 15.04초 심리스 루프)."""
    shamisen_seq = [
        146.83, 0, 146.83, 155.56, 196.00, 0, 155.56, 0,
        146.83, 0, 220.00, 196.00, 155.56, 0, 146.83, 0,
        196.00, 0, 220.00, 233.08, 293.66, 0, 233.08, 220.00,
        196.00, 0, 155.56, 146.83, 110.00, 0, 146.83, 0,
        # 2회차 변주 (좀 더 긴장감 있는 옥타브 리듬)
        146.83, 0, 293.66, 155.56, 196.00, 0, 220.00, 196.00,
        155.56, 0, 146.83, 110.00, 146.83, 0, 155.56, 0,
        196.00, 0, 293.66, 233.08, 220.00, 0, 196.00, 155.56,
        146.83, 0, 155.56, 146.83, 110.00, 0, 146.83, 0,
    ]
    flute_seq = [
        0, 0, 587.33, 0, 622.25, 0, 0, 0,
        783.99, 0, 0, 622.25, 587.33, 0, 0, 0,
        0, 0, 880.00, 0, 932.33, 0, 783.99, 0,
        622.25, 587.33, 0, 0, 587.33, 0, 0, 0,
        # 2회차 샤쿠하치 고음 응답
        0, 0, 783.99, 0, 880.00, 0, 783.99, 0,
        622.25, 0, 587.33, 0, 440.00, 0, 0, 0,
        0, 0, 587.33, 622.25, 783.99, 0, 932.33, 0,
        880.00, 0, 622.25, 0, 587.33, 0, 0, 0,
    ]
    step_sec = 0.235
    total_samples = int(len(shamisen_seq) * step_sec * SAMPLE_RATE)
    buf = [0.0] * total_samples

    for idx, (sh, fl) in enumerate(zip(shamisen_seq, flute_seq)):
        t = idx * step_sec
        if sh > 0:
            mix(buf, shamisen_pluck(sh, 0.44, 0.56, 0.990), t)
        if fl > 0:
            mix(buf, shakuhachi_note(fl, 0.58, 0.34, True), t + 0.015)
        if idx % 8 == 0:
            mix(buf, taiko_hit(108.0, 46.0, 0.38, 0.48), t)
        elif idx % 8 == 6 and idx >= 32:
            mix(buf, taiko_hit(128.0, 58.0, 0.24, 0.30), t)
        if idx % 8 == 4:
            mix(buf, hyoshigi_clack(1480.0, 0.065, 0.22), t)

    # 루프 끝부분이 자연스럽게 이어지도록 꼬리를 앞부분에 랩어라운드(Seamless Loop!)
    rev = add_reverb(buf, wet=0.20)
    loop = rev[:total_samples]
    for i in range(total_samples, len(rev)):
        loop[i - total_samples] += rev[i]
    return loop


def build_sfx_door_break() -> list[float]:
    """다층 물리 문짝 파손음: 창호지 찢어짐 + 나무 문살 3연 스냅 + 묵직한 저역 쾅!"""
    buf: list[float] = []
    # 1) 창호지 찢어지는 고역 크랙
    n1 = int(0.18 * SAMPLE_RATE)
    tear = biquad_bandpass([RNG.uniform(-1.0, 1.0) * math.exp(-i / (0.07 * SAMPLE_RATE)) for i in range(n1)], 2850.0, q=0.9)
    mix(buf, tear, 0.0, 0.72)
    # 2) 나무 문살 부러지는 3연타 스냅
    for off, pitch, g in [(0.01, 1120.0, 0.75), (0.045, 860.0, 0.85), (0.085, 1340.0, 0.65)]:
        mix(buf, hyoshigi_clack(pitch, 0.09, g), off)
    # 3) 부서진 나무 파편 흩어지는 중역 크런치
    n2 = int(0.36 * SAMPLE_RATE)
    crunch = biquad_bandpass([RNG.uniform(-1.0, 1.0) * ((1.0 - i / n2) ** 1.7) for i in range(n2)], 1250.0, q=0.7)
    mix(buf, crunch, 0.02, 0.88)
    # 4) 묵직한 타격 저역 펀치
    mix(buf, taiko_hit(155.0, 40.0, 0.42, 0.95), 0.0)
    return add_reverb(buf, wet=0.18)


def build_sfx_shuriken() -> list[float]:
    """수리검 회전 풍절음(슈우욱-) + 금속 챙!"""
    n = int(0.28 * SAMPLE_RATE)
    raw = [RNG.uniform(-1.0, 1.0) for _ in range(n)]
    whoosh = biquad_bandpass(raw, 2350.0, q=1.8)
    shaped = []
    for i in range(n):
        t = i / SAMPLE_RATE
        u = i / n
        # 회전 날개 펄스 변조
        spin_mod = 0.65 + 0.35 * math.sin(2.0 * math.pi * 24.0 * t)
        env = math.sin(math.pi * u) ** 0.75
        shaped.append(whoosh[i] * spin_mod * env * 0.9)
    buf = mix([], shaped, 0.0)
    mix(buf, metal_chime(2180.0, 0.18, 0.45), 0.09)
    return buf


def build_sfx_shoji_slide() -> list[float]:
    """창호지 미닫이문 드르륵 마찰음."""
    n = int(0.22 * SAMPLE_RATE)
    raw = [RNG.uniform(-1.0, 1.0) for _ in range(n)]
    slide = biquad_bandpass(raw, 980.0, q=1.2)
    out = []
    for i in range(n):
        u = i / n
        env = min(1.0, u / 0.12) * ((1.0 - u) ** 0.9)
        rib = 0.8 + 0.2 * math.sin(2.0 * math.pi * 38.0 * i / SAMPLE_RATE)
        out.append(slide[i] * env * rib * 0.85)
    mix(out, hyoshigi_clack(740.0, 0.05, 0.38), 0.16)
    return out


def build_sfx_walk_step() -> list[float]:
    """다다미 위 부드러운 까치발 발소리."""
    n = int(0.08 * SAMPLE_RATE)
    step = biquad_bandpass([RNG.uniform(-1.0, 1.0) * math.exp(-i / (0.025 * SAMPLE_RATE)) for i in range(n)], 680.0, q=0.9)
    buf = mix([], step, 0.0, 0.65)
    mix(buf, taiko_hit(165.0, 95.0, 0.07, 0.35), 0.0)
    return buf


def build_sfx_dash() -> list[float]:
    """바람을 가르는 초고속 질주 풍절음."""
    n = int(0.26 * SAMPLE_RATE)
    raw = [RNG.uniform(-1.0, 1.0) for _ in range(n)]
    wind = biquad_bandpass(raw, 1850.0, q=1.0)
    out = [wind[i] * math.sin(math.pi * (i / n)) ** 0.7 * 0.95 for i in range(n)]
    return out


def build_sfx_kick() -> list[float]:
    """날아차기 휘두름 + 묵직한 타격 퍽!"""
    buf = mix([], build_sfx_dash(), 0.0, 0.55)
    mix(buf, taiko_hit(195.0, 52.0, 0.26, 0.95), 0.16)
    mix(buf, hyoshigi_clack(920.0, 0.07, 0.55), 0.16)
    return buf


def build_sfx_kunai_stick() -> list[float]:
    """표창이 나무 문에 척! 박히는 소리."""
    buf = mix([], hyoshigi_clack(1820.0, 0.065, 0.82), 0.0)
    mix(buf, metal_chime(2640.0, 0.11, 0.40), 0.0)
    mix(buf, taiko_hit(240.0, 120.0, 0.08, 0.42), 0.005)
    return buf


def build_sfx_hit_impact() -> list[float]:
    """캐릭터 명중 시 타격 임팩트."""
    buf = mix([], taiko_hit(210.0, 55.0, 0.30, 0.92), 0.0)
    n = int(0.14 * SAMPLE_RATE)
    crack = biquad_bandpass([RNG.uniform(-1.0, 1.0) * math.exp(-i / (0.04 * SAMPLE_RATE)) for i in range(n)], 1750.0, q=1.1)
    mix(buf, crack, 0.0, 0.75)
    mix(buf, hyoshigi_clack(1250.0, 0.07, 0.55), 0.01)
    return add_reverb(buf, wet=0.14)


def build_sfx_ko_finish() -> list[float]:
    """결정타(KO) 웅장한 대북 쾅! + 금속 징 울림."""
    buf = mix([], taiko_hit(145.0, 34.0, 0.78, 1.0), 0.0)
    mix(buf, build_sfx_door_break(), 0.0, 0.55)
    mix(buf, metal_chime(520.0, 0.95, 0.52), 0.04)
    mix(buf, metal_chime(780.0, 0.85, 0.36), 0.06)
    return add_reverb(buf, wet=0.30)


def build_sfx_shield() -> list[float]:
    """청옥 실드 결계 맑은 방어 공명음."""
    buf = mix([], metal_chime(987.77, 0.42, 0.65), 0.0)
    mix(buf, metal_chime(1479.98, 0.46, 0.55), 0.045)
    mix(buf, metal_chime(1975.53, 0.40, 0.42), 0.09)
    return add_reverb(buf, wet=0.28)


def build_sfx_coin() -> list[float]:
    """놋쇠 엽전 짤랑! 2연타."""
    buf = mix([], metal_chime(2093.0, 0.22, 0.65), 0.0)
    mix(buf, metal_chime(2793.8, 0.28, 0.68), 0.065)
    return add_reverb(buf, wet=0.16)


def build_sfx_alert() -> list[float]:
    """적 주변 감지 경고 동양 방울/징 알림."""
    buf = mix([], metal_chime(880.0, 0.24, 0.60), 0.0)
    mix(buf, metal_chime(1174.66, 0.34, 0.70), 0.09)
    return add_reverb(buf, wet=0.22)


def build_sfx_item_spawn() -> list[float]:
    """아이템 구슬 등장 풍경소리(후린) 아르페지오."""
    buf: list[float] = []
    for i, f in enumerate([783.99, 1046.5, 1318.5, 1567.98]):
        mix(buf, metal_chime(f, 0.32, 0.48), i * 0.055)
    return add_reverb(buf, wet=0.26)


def build_sfx_win_fanfare() -> list[float]:
    """승리 팡파르: 고토 아르페지오 + 샤쿠하치 승리 선율 + 타이코 북."""
    buf: list[float] = []
    # 시작 고토 상승 아르페지오
    for i, f in enumerate([293.66, 392.00, 440.00, 587.33]):
        mix(buf, shamisen_pluck(f, 0.55, 0.52, 0.994), i * 0.07)
    mix(buf, taiko_hit(115.0, 48.0, 0.45, 0.65), 0.0)
    mix(buf, taiko_hit(115.0, 48.0, 0.52, 0.72), 1.92)
    notes = [
        (440.0, 0.28, 0.05), (587.33, 0.30, 0.28), (659.25, 0.26, 0.54),
        (783.99, 0.34, 0.76), (880.00, 0.38, 1.06), (783.99, 0.30, 1.42),
        (659.25, 0.32, 1.68), (587.33, 1.25, 1.96),
    ]
    for freq, dur, off in notes:
        mix(buf, shakuhachi_note(freq, dur, 0.56, True), off)
        mix(buf, shamisen_pluck(freq * 0.5, 0.40, 0.30, 0.992), off)
    mix(buf, metal_chime(1174.66, 0.95, 0.28), 1.96)
    return add_reverb(buf, wet=0.28)


def main() -> None:
    write_wav("bgm_ninja_pavilion.wav", build_bgm(), peak=0.78)
    write_wav("sfx_click.wav", hyoshigi_clack(1280.0, 0.075, 0.75))
    write_wav("sfx_shoji_slide.wav", build_sfx_shoji_slide())
    write_wav("sfx_walk_step.wav", build_sfx_walk_step())
    write_wav("sfx_ladder_up.wav", hyoshigi_clack(920.0, 0.075, 0.72))
    write_wav("sfx_ladder_down.wav", hyoshigi_clack(680.0, 0.08, 0.72))
    write_wav("sfx_dash.wav", build_sfx_dash())
    write_wav("sfx_door_break.wav", build_sfx_door_break())
    write_wav("sfx_shuriken.wav", build_sfx_shuriken())
    write_wav("sfx_kick.wav", build_sfx_kick())
    write_wav("sfx_kunai_stick.wav", build_sfx_kunai_stick())
    write_wav("sfx_hit_impact.wav", build_sfx_hit_impact())
    write_wav("sfx_ko_finish.wav", build_sfx_ko_finish())
    write_wav("sfx_shield.wav", build_sfx_shield())
    write_wav("sfx_coin.wav", build_sfx_coin())
    write_wav("sfx_alert.wav", build_sfx_alert())
    write_wav("sfx_item_spawn.wav", build_sfx_item_spawn())
    write_wav("sfx_win_fanfare.wav", build_sfx_win_fanfare())
    print("총 18종 어쿠스틱 오디오 에셋 생성 완료!")


if __name__ == "__main__":
    main()
