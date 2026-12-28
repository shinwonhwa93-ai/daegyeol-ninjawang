/* ============================================================================
   대결 닌자냥 — 3단계 표준 스프라이트 시트 애니메이션 엔진
   - 캐릭터별 6종 표준 모션(idle / walk / climb / attack / hit / win / lose) 통합 관리
   - 새 캐릭터 양산 시 tools/process_anim_strip.ps1로 정규화 후 SPRITE_PROFILES에 등록!
   ============================================================================ */
(function (global) {
  'use strict';

  const SPRITE_PROFILES = {
    ninja_nyang: {
      idle:   { url: '../assets/images/cats_anim/ninja_nyang_idle_4f.png',    frames: 4, seq: [0, 0, 1, 2, 1, 0, 0, 3], stepMs: 260 },
      walk:   { url: '../assets/images/cats_anim/ninja_nyang_walk_4f.png',    frames: 4 },
      climb:  { url: '../assets/images/cats_anim/ninja_nyang_climb_4f.png',   frames: 4 },
      attack: { url: '../assets/images/cats_anim/ninja_nyang_attack_4f.png',  frames: 4, releaseFrame: 1 },
      hit:    { url: '../assets/images/cats_anim/ninja_nyang_hit_2f.png',     frames: 2 },
      win:    { url: '../assets/images/cats_anim/ninja_nyang_winlose_4f.png', frames: 4, seq: [0, 1], stepMs: 420 },
      lose:   { url: '../assets/images/cats_anim/ninja_nyang_winlose_4f.png', frames: 4, seq: [2, 3], stepMs: 460 },
    },
    alley_nyang: {
      idle:   { url: '../assets/images/cats_anim/alley_nyang_idle_4f.png',    frames: 4, seq: [0, 0, 1, 2, 1, 0, 0, 3], stepMs: 270 },
      walk:   { url: '../assets/images/cats_anim/alley_nyang_walk_4f.png',    frames: 4 },
      climb:  { url: '../assets/images/cats_anim/alley_nyang_climb_4f.png',   frames: 4 },
      attack: { url: '../assets/images/cats_anim/alley_nyang_attack_4f.png',  frames: 4, releaseFrame: 1 },
      hit:    { url: '../assets/images/cats_anim/alley_nyang_hit_2f.png',     frames: 2 },
      win:    { url: '../assets/images/cats_anim/alley_nyang_winlose_4f.png', frames: 4, seq: [0, 1], stepMs: 420 },
      lose:   { url: '../assets/images/cats_anim/alley_nyang_winlose_4f.png', frames: 4, seq: [2, 3], stepMs: 460 },
    },
    swift_nyang: {
      idle:   { url: '../assets/images/cats_anim/swift_nyang_idle_4f.png',    frames: 4, seq: [0, 0, 1, 2, 1, 0, 0, 3], stepMs: 220 },
      walk:   { url: '../assets/images/cats_anim/swift_nyang_walk_4f.png',    frames: 4 },
      climb:  { url: '../assets/images/cats_anim/swift_nyang_climb_4f.png',   frames: 4 },
      attack: { url: '../assets/images/cats_anim/swift_nyang_attack_4f.png',  frames: 4, releaseFrame: 1 },
      hit:    { url: '../assets/images/cats_anim/swift_nyang_hit_2f.png',     frames: 2 },
      win:    { url: '../assets/images/cats_anim/swift_nyang_winlose_4f.png', frames: 4, seq: [0, 1], stepMs: 420 },
      lose:   { url: '../assets/images/cats_anim/swift_nyang_winlose_4f.png', frames: 4, seq: [2, 3], stepMs: 460 },
    },
    foodie_nyang: {
      idle:   { url: '../assets/images/cats_anim/foodie_nyang_idle_4f.png',    frames: 4, seq: [0, 0, 1, 2, 1, 0, 0, 3], stepMs: 280 },
      walk:   { url: '../assets/images/cats_anim/foodie_nyang_walk_4f.png',    frames: 4 },
      climb:  { url: '../assets/images/cats_anim/foodie_nyang_climb_4f.png',   frames: 4 },
      attack: { url: '../assets/images/cats_anim/foodie_nyang_attack_4f.png',  frames: 4, releaseFrame: 1 },
      hit:    { url: '../assets/images/cats_anim/foodie_nyang_hit_2f.png',     frames: 2 },
      win:    { url: '../assets/images/cats_anim/foodie_nyang_winlose_4f.png', frames: 4, seq: [0, 1], stepMs: 420 },
      lose:   { url: '../assets/images/cats_anim/foodie_nyang_winlose_4f.png', frames: 4, seq: [2, 3], stepMs: 460 },
    },
    timid_nyang: {
      idle:   { url: '../assets/images/cats_anim/timid_nyang_idle_4f.png',     frames: 4, seq: [0, 1, 0, 2, 2, 3, 1, 0], stepMs: 250 },
      walk:   { url: '../assets/images/cats_anim/timid_nyang_walk_4f.png',     frames: 4 },
      climb:  { url: '../assets/images/cats_anim/timid_nyang_climb_4f.png',    frames: 4 },
      attack: { url: '../assets/images/cats_anim/timid_nyang_attack_4f.png',   frames: 4, releaseFrame: 1 },
      hit:    { url: '../assets/images/cats_anim/timid_nyang_hit_2f.png',      frames: 2 },
      win:    { url: '../assets/images/cats_anim/timid_nyang_winlose_4f.png',  frames: 4, seq: [0, 1], stepMs: 420 },
      lose:   { url: '../assets/images/cats_anim/timid_nyang_winlose_4f.png',  frames: 4, seq: [2, 3], stepMs: 460 },
    },
    amhaeng_nyang: {
      idle:   { url: '../assets/images/cats_anim/amhaeng_nyang_idle_4f.png',    frames: 4, seq: [0, 0, 1, 2, 1, 0, 0, 3], stepMs: 270 },
      walk:   { url: '../assets/images/cats_anim/amhaeng_nyang_walk_4f.png',    frames: 4 },
      climb:  { url: '../assets/images/cats_anim/amhaeng_nyang_climb_4f.png',   frames: 4 },
      attack: { url: '../assets/images/cats_anim/amhaeng_nyang_attack_4f.png',  frames: 4, releaseFrame: 1 },
      hit:    { url: '../assets/images/cats_anim/amhaeng_nyang_hit_2f.png',     frames: 2 },
      win:    { url: '../assets/images/cats_anim/amhaeng_nyang_winlose_4f.png', frames: 4, seq: [0, 1], stepMs: 420 },
      lose:   { url: '../assets/images/cats_anim/amhaeng_nyang_winlose_4f.png', frames: 4, seq: [2, 3], stepMs: 460 },
    },
    mummy_nyang: {
      idle:   { url: '../assets/images/cats_anim/mummy_nyang_idle_4f.png',      frames: 4, seq: [0, 0, 1, 2, 1, 0, 0, 3], stepMs: 280 },
      walk:   { url: '../assets/images/cats_anim/mummy_nyang_walk_4f.png',      frames: 4 },
      climb:  { url: '../assets/images/cats_anim/mummy_nyang_climb_4f.png',     frames: 4 },
      attack: { url: '../assets/images/cats_anim/mummy_nyang_attack_4f.png',    frames: 4, releaseFrame: 1 },
      hit:    { url: '../assets/images/cats_anim/mummy_nyang_hit_2f.png',       frames: 2 },
      win:    { url: '../assets/images/cats_anim/mummy_nyang_winlose_4f.png',   frames: 4, seq: [0, 1], stepMs: 420 },
      lose:   { url: '../assets/images/cats_anim/mummy_nyang_winlose_4f.png',   frames: 4, seq: [2, 3], stepMs: 460 },
    },
    thief_nyang: {
      idle:   { url: '../assets/images/cats_anim/thief_nyang_idle_4f.png',      frames: 4, seq: [0, 0, 1, 2, 1, 0, 0, 3], stepMs: 250 },
    },
  };

  const _readyMap = {};

  function preloadAll() {
    Object.keys(SPRITE_PROFILES).forEach((catId) => {
      const prof = SPRITE_PROFILES[catId];
      const seen = new Set();
      Object.keys(prof).forEach((k) => {
        const url = prof[k] && prof[k].url;
        if (!url || seen.has(url)) return;
        seen.add(url);
        const im = new Image();
        im.onload = () => { _readyMap[url] = true; };
        im.onerror = () => { _readyMap[url] = false; };
        im.src = url;
      });
    });
  }
  preloadAll();

  function getSheet(catId, stateName) {
    const prof = SPRITE_PROFILES[catId];
    if (!prof || !prof[stateName]) return null;
    const cfg = prof[stateName];
    if (_readyMap[cfg.url] === false) return null;
    return cfg;
  }

  function framePosPercent(frameIdx, totalFrames) {
    if (totalFrames <= 1) return '0%';
    const clamped = Math.max(0, Math.min(totalFrames - 1, frameIdx));
    return `${(clamped / (totalFrames - 1)) * 100}%`;
  }

  // 자동 루프 스프라이트 HTML 생성 (idle / win / lose)
  function renderSpriteHtml(catId, stateName, size, extraClass) {
    const cfg = getSheet(catId, stateName);
    if (!cfg) return null;
    const seq = (cfg.seq || [0]).join(',');
    const stepMs = cfg.stepMs || 240;
    const initFrame = cfg.seq ? cfg.seq[0] : 0;
    const bgPos = `${framePosPercent(initFrame, cfg.frames)} 50%`;
    const cls = extraClass ? `sprite-strip ${extraClass}` : 'sprite-strip';
    return `<span class="${cls}" data-spr-frames="${cfg.frames}" data-spr-seq="${seq}" data-spr-ms="${stepMs}" style="display:inline-block;width:${size}px;height:${size}px;background-image:url('${cfg.url}');background-size:${cfg.frames * 100}% 100%;background-position:${bgPos};background-repeat:no-repeat;vertical-align:bottom;"></span>`;
  }

  // 특정 프레임 고정 HTML 생성 (hit phase 0/1 등)
  function renderStaticFrameHtml(catId, stateName, frameIdx, size, extraClass) {
    const cfg = getSheet(catId, stateName);
    if (!cfg) return null;
    const bgPos = `${framePosPercent(frameIdx, cfg.frames)} 50%`;
    const cls = extraClass ? `sprite-strip-static ${extraClass}` : 'sprite-strip-static';
    return `<span class="${cls}" style="display:inline-block;width:${size}px;height:${size}px;background-image:url('${cfg.url}');background-size:${cfg.frames * 100}% 100%;background-position:${bgPos};background-repeat:no-repeat;vertical-align:bottom;"></span>`;
  }

  // 단일 수동 프레임 설정 (walk / climb / attack 타임라인 동기화용)
  function setSpriteFrame(el, frameIdx, totalFrames) {
    if (!el) return;
    el.style.backgroundPosition = `${framePosPercent(frameIdx, totalFrames)} 50%`;
  }

  // 화면 내 모든 루프 스프라이트를 단일 rAF로 구동
  let _rafStarted = false;
  function startLoop() {
    if (_rafStarted) return;
    _rafStarted = true;
    function tick(now) {
      const nodes = document.querySelectorAll('.sprite-strip[data-spr-seq]');
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const seqStr = el.getAttribute('data-spr-seq');
        const frames = Number(el.getAttribute('data-spr-frames')) || 1;
        const stepMs = Number(el.getAttribute('data-spr-ms')) || 260;
        if (!seqStr || frames <= 1) continue;
        const seq = seqStr.split(',');
        const idx = Math.floor(now / stepMs) % seq.length;
        const f = Number(seq[idx]) || 0;
        const pos = `${framePosPercent(f, frames)} 50%`;
        if (el.style.backgroundPosition !== pos) {
          el.style.backgroundPosition = pos;
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  startLoop();

  // 3박자 공격 시퀀스 재생기 (예비 0 → 투척 1 [onRelease] → 팔로우스루 2 → 복귀 3)
  function playAttackStrip(hostEl, catId, size, flipX, onRelease, onDone) {
    const cfg = getSheet(catId, 'attack');
    if (!cfg || !hostEl) return false;
    const el = document.createElement('div');
    el.style.cssText = `width:${size}px;height:${size}px;background-image:url('${cfg.url}');background-size:${cfg.frames * 100}% 100%;background-position:0% 50%;background-repeat:no-repeat;transform:scaleX(${flipX ? -1 : 1});filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));`;
    hostEl.innerHTML = '';
    hostEl.appendChild(el);

    const timeline = [
      { f: 0, at: 0 },
      { f: 1, at: 210, release: true },
      { f: 2, at: 370 },
      { f: 3, at: 570 },
    ];
    timeline.forEach((step) => {
      setTimeout(() => {
        if (!el.isConnected) return;
        setSpriteFrame(el, step.f, cfg.frames);
        if (step.release && typeof onRelease === 'function') onRelease();
      }, step.at);
    });
    setTimeout(() => {
      if (typeof onDone === 'function') onDone();
    }, 760);
    return true;
  }

  global.AnimEngine = {
    profiles: SPRITE_PROFILES,
    getSheet,
    renderSpriteHtml,
    renderStaticFrameHtml,
    setSpriteFrame,
    playAttackStrip,
    hasFullRig: (catId) => Boolean(SPRITE_PROFILES[catId]),
  };
})(window);
