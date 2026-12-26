/* ============================================================================
   대결 닌자냥 — 5단계 파일 기반 어쿠스틱 오디오 엔진 (Web Audio + HTMLAudio 이중 지원)
   - assets/audio/*.wav 18종 실제 오디오 에셋을 프리로드해 0ms 지연 폴리포니 재생
   - HTTP/HTTPS/WebView: Web Audio AudioBuffer + 미세 피치 변조(±4%) + 볼륨 믹싱
   - 로컬 file:// 직접 실행: HTMLAudioElement 풀 자동 폴백 (CORS 차단 없이 즉시 재생)
   - 향후 외부 MP3/OGG/WAV 사운드팩 교체 시 assets/audio/ 파일만 바꾸면 자동 반영!
   ============================================================================ */
(function (global) {
  'use strict';

  const BASE = '../assets/audio/';
  const FILES = {
    bgm:         BASE + 'bgm_ninja_pavilion.wav',
    click:       BASE + 'sfx_click.wav',
    shoji:       BASE + 'sfx_shoji_slide.wav',
    walk:        BASE + 'sfx_walk_step.wav',
    ladderUp:    BASE + 'sfx_ladder_up.wav',
    ladderDown:  BASE + 'sfx_ladder_down.wav',
    dash:        BASE + 'sfx_dash.wav',
    doorBreak:   BASE + 'sfx_door_break.wav',
    shuriken:    BASE + 'sfx_shuriken.wav',
    kick:        BASE + 'sfx_kick.wav',
    kunaiStick:  BASE + 'sfx_kunai_stick.wav',
    hit:         BASE + 'sfx_hit_impact.wav',
    ko:          BASE + 'sfx_ko_finish.wav',
    shield:      BASE + 'sfx_shield.wav',
    coin:        BASE + 'sfx_coin.wav',
    alert:       BASE + 'sfx_alert.wav',
    itemSpawn:   BASE + 'sfx_item_spawn.wav',
    win:         BASE + 'sfx_win_fanfare.wav',
  };

  const isFileProtocol = (typeof location !== 'undefined' && location.protocol === 'file:');
  let ctx = null;
  let bgmOn = true;
  let sfxOn = true;
  let unlocked = false;

  // Web Audio 버퍼 캐시 & BGM 노드
  const buffers = {};
  const loading = {};
  let bgmNode = null;
  let bgmGain = null;

  // file:// 폴백용 HTMLAudio BGM
  let htmlBgm = null;

  function ensureCtx() {
    if (isFileProtocol) return null;
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function loadBuffer(key) {
    if (isFileProtocol) return Promise.resolve(null);
    if (buffers[key]) return Promise.resolve(buffers[key]);
    if (loading[key]) return loading[key];
    const url = FILES[key];
    if (!url) return Promise.resolve(null);
    loading[key] = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((ab) => {
        if (!ab) return null;
        const c = ensureCtx();
        if (!c) return null;
        return c.decodeAudioData(ab.slice(0));
      })
      .then((buf) => {
        if (buf) buffers[key] = buf;
        return buf;
      })
      .catch(() => null);
    return loading[key];
  }

  function preloadSfx() {
    if (isFileProtocol) return;
    Object.keys(FILES).forEach((k) => { loadBuffer(k); });
  }

  function playOneHtml(key, vol = 0.72, rate = 1.0, delayMs = 0) {
    const url = FILES[key];
    if (!url) return;
    const go = () => {
      if (!sfxOn) return;
      try {
        const a = new Audio(url);
        a.volume = Math.max(0, Math.min(1, vol));
        if (rate !== 1.0) a.playbackRate = Math.max(0.5, Math.min(2.0, rate));
        a.play().catch(() => {});
      } catch {}
    };
    if (delayMs > 0) setTimeout(go, delayMs);
    else go();
  }

  function playOne(key, vol = 0.72, rate = 1.0, delayMs = 0, jitter = 0.0) {
    if (!sfxOn) return;
    const finalRate = jitter > 0 ? rate * (1 + (Math.random() * 2 - 1) * jitter) : rate;

    if (isFileProtocol) {
      playOneHtml(key, vol, finalRate, delayMs);
      return;
    }

    const c = ensureCtx();
    if (!c) {
      playOneHtml(key, vol, finalRate, delayMs);
      return;
    }

    const startWithBuf = (buf) => {
      if (!buf || !sfxOn) return;
      try {
        const src = c.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = Math.max(0.5, Math.min(2.0, finalRate));
        const g = c.createGain();
        g.gain.value = Math.max(0, Math.min(1.2, vol));
        src.connect(g);
        g.connect(c.destination);
        src.start(c.currentTime + Math.max(0, delayMs / 1000));
      } catch {}
    };

    if (buffers[key]) {
      startWithBuf(buffers[key]);
    } else {
      loadBuffer(key).then((buf) => {
        if (buf) startWithBuf(buf);
        else playOneHtml(key, vol, finalRate, delayMs);
      });
    }
  }

  function startBgm() {
    if (!bgmOn || !unlocked) return;
    if (isFileProtocol) {
      if (!htmlBgm) {
        htmlBgm = new Audio(FILES.bgm);
        htmlBgm.loop = true;
        htmlBgm.volume = 0.34;
      }
      if (htmlBgm.paused) htmlBgm.play().catch(() => {});
      return;
    }
    if (bgmNode) return;
    const c = ensureCtx();
    if (!c) return;
    loadBuffer('bgm').then((buf) => {
      if (!buf || !bgmOn || bgmNode) return;
      try {
        const src = c.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const g = c.createGain();
        g.gain.setValueAtTime(0.001, c.currentTime);
        g.gain.linearRampToValueAtTime(0.32, c.currentTime + 0.6);
        src.connect(g);
        g.connect(c.destination);
        src.start(0);
        bgmNode = src;
        bgmGain = g;
      } catch {}
    });
  }

  function stopBgm() {
    if (htmlBgm && !htmlBgm.paused) {
      htmlBgm.pause();
    }
    if (bgmNode) {
      try {
        if (bgmGain && ctx) {
          bgmGain.gain.setValueAtTime(bgmGain.gain.value, ctx.currentTime);
          bgmGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
          const oldNode = bgmNode;
          setTimeout(() => { try { oldNode.stop(); } catch {} }, 220);
        } else {
          bgmNode.stop();
        }
      } catch {}
      bgmNode = null;
      bgmGain = null;
    }
  }

  // 모든 게임 이벤트별 사운드 큐 매핑
  function play(name) {
    if (!sfxOn) return;
    if (name === 'click') {
      playOne('click', 0.62, 1.0, 0, 0.04);
    } else if (name === 'move') {
      playOne('shoji', 0.65, 1.0, 0, 0.05);
      playOne('walk', 0.55, 1.05, 80, 0.06);
    } else if (name === 'sneak') {
      [0, 220, 440].forEach((dl) => playOne('walk', 0.48, 0.96, dl, 0.07));
    } else if (name === 'timidMove') {
      [0, 100, 200, 300, 400, 500].forEach((dl, i) => playOne('walk', 0.42, 1.28 + (i % 2) * 0.14, dl, 0.05));
    } else if (name === 'dashMove') {
      playOne('dash', 0.72, 1.08, 0, 0.05);
    } else if (name === 'doorBreak') {
      playOne('doorBreak', 0.85, 1.0, 0, 0.04);
    } else if (name === 'shuriken') {
      playOne('shuriken', 0.78, 1.0, 0, 0.05);
    } else if (name === 'kick') {
      playOne('kick', 0.82, 1.0, 0, 0.04);
    } else if (name === 'kunaiStick') {
      playOne('kunaiStick', 0.72, 1.0, 0, 0.08);
    } else if (name === 'onigiriPop') {
      playOne('walk', 0.68, 1.35, 0, 0.06);
      playOne('hit', 0.52, 1.22, 150, 0.06);
    } else if (name === 'timidAwaken') {
      playOne('dash', 0.65, 1.25, 0);
      playOne('alert', 0.58, 1.15, 110);
    } else if (name === 'amhaeng') {
      playOne('alert', 0.76, 0.78, 0);
      [170, 250, 330, 400].forEach((dl) => playOne('walk', 0.56, 0.9, dl, 0.08));
    } else if (name === 'bandage') {
      [0, 95, 190, 285].forEach((dl, i) => playOne('shoji', 0.52, 1.15 + i * 0.06, dl));
    } else if (name === 'scratch') {
      playOne('shuriken', 0.66, 1.35, 0, 0.08);
    } else if (name === 'coinThrow') {
      playOne('coin', 0.68, 1.12, 0, 0.07);
    } else if (name === 'dogScratch') {
      [0, 90, 180, 270, 360].forEach((dl, i) => playOne('walk', 0.56, 1.3 + (i % 2) * 0.12, dl, 0.05));
    } else if (name === 'doorSlideOpen') {
      playOne('shoji', 0.76, 0.92, 0);
      playOne('itemSpawn', 0.45, 1.15, 160);
    } else if (name === 'cannon') {
      playOne('ko', 0.72, 1.18, 0, 0.04);
    } else if (name === 'ladder') {
      [0, 160, 320, 480].forEach((dl) => playOne('ladderUp', 0.52, 1.0, dl, 0.06));
    } else if (name === 'ladderStepUp') {
      playOne('ladderUp', 0.58, 1.0, 0, 0.06);
    } else if (name === 'ladderStepDown') {
      playOne('ladderDown', 0.56, 1.0, 0, 0.06);
    } else if (name === 'walkStep') {
      playOne('walk', 0.52, 1.0, 0, 0.07);
    } else if (name === 'alert') {
      playOne('alert', 0.70, 1.0, 0);
    } else if (name === 'tick') {
      playOne('click', 0.52, 1.38, 0);
    } else if (name === 'timeout') {
      playOne('ladderDown', 0.74, 0.72, 0);
      playOne('ladderDown', 0.74, 0.58, 160);
    } else if (name === 'itemSpawn') {
      playOne('itemSpawn', 0.74, 1.0, 0);
    } else if (name === 'coin') {
      playOne('coin', 0.76, 1.0, 0, 0.04);
    } else if (name === 'hit') {
      playOne('hit', 0.84, 1.0, 0, 0.05);
    } else if (name === 'ko') {
      playOne('ko', 0.92, 1.0, 0);
    } else if (name === 'shield') {
      playOne('shield', 0.80, 1.0, 0);
    } else if (name === 'fire') {
      playOne('dash', 0.72, 0.82, 0);
      playOne('doorBreak', 0.88, 0.94, 220);
    } else if (name === 'win') {
      stopBgm();
      playOne('win', 0.82, 1.0, 0);
    }
  }

  global.Sound = {
    unlock() {
      unlocked = true;
      ensureCtx();
      preloadSfx();
      if (bgmOn) startBgm();
    },
    toggleBgm() {
      bgmOn = !bgmOn;
      if (bgmOn) { unlocked = true; startBgm(); }
      else stopBgm();
      return bgmOn;
    },
    toggleSfx() {
      sfxOn = !sfxOn;
      return sfxOn;
    },
    isBgmOn: () => bgmOn,
    isSfxOn: () => sfxOn,
    play,
  };
})(window);
