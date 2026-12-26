/* ============================================================================
   대결 닌자냥 — 4단계 2D 카툰 VFX · 강체 물리 문 파괴 · 타격감(Game Feel) 엔진
   - 60fps Canvas 2D 물리 파편(나무 문살 + 찢어진 창호지 종이 공기저항/팔랑임 + 스파크)
   - 투사체 실시간 잔상 트레일 + 2D 카툰 스파이크 임팩트 + 충격파 링
   - 히트스톱(Hit-stop) + 3단계 화면 흔들림 + 결정타(KO) 타겟 줌인 & 코믹 집중선
   ============================================================================ */
(function (global) {
  'use strict';

  let _canvas = null;
  let _ctx = null;
  let _particles = [];
  let _rings = [];
  let _rafId = null;
  let _lastTs = 0;
  let _freezeUntil = 0;

  function ensureCanvas(sceneEl) {
    if (!sceneEl) return null;
    if (_canvas && _canvas.parentElement === sceneEl) {
      const r = sceneEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tw = Math.max(1, Math.round(r.width * dpr));
      const th = Math.max(1, Math.round(r.height * dpr));
      if (_canvas.width !== tw || _canvas.height !== th) {
        _canvas.width = tw;
        _canvas.height = th;
        _ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return _ctx;
    }
    if (_canvas) _canvas.remove();
    _canvas = document.createElement('canvas');
    _canvas.className = 'vfx-physics-canvas';
    sceneEl.appendChild(_canvas);
    _ctx = _canvas.getContext('2d');
    const r = sceneEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    _canvas.width = Math.max(1, Math.round(r.width * dpr));
    _canvas.height = Math.max(1, Math.round(r.height * dpr));
    _ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return _ctx;
  }

  function startLoop() {
    if (_rafId) return;
    _lastTs = performance.now();
    function tick(now) {
      if (!_canvas || !_canvas.isConnected) {
        _rafId = null;
        _particles = [];
        _rings = [];
        return;
      }
      const rawDt = Math.min(0.05, Math.max(0.001, (now - _lastTs) / 1000));
      _lastTs = now;

      // 히트스톱 구간에는 물리 시뮬레이션도 찰나 정지!
      const isFrozen = now < _freezeUntil;
      const dt = isFrozen ? 0 : rawDt;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = _canvas.width / dpr;
      const ch = _canvas.height / dpr;
      _ctx.clearRect(0, 0, cw, ch);

      // 1) 충격파 링 렌더링
      for (let i = _rings.length - 1; i >= 0; i--) {
        const rg = _rings[i];
        rg.age += dt;
        const u = Math.min(1, rg.age / rg.life);
        const e = 1 - Math.pow(1 - u, 3);
        const rad = rg.r0 + (rg.r1 - rg.r0) * e;
        const alpha = (1 - u) * rg.alpha;
        if (alpha > 0.01) {
          _ctx.save();
          _ctx.globalAlpha = alpha;
          _ctx.beginPath();
          _ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2);
          _ctx.strokeStyle = '#140c07';
          _ctx.lineWidth = rg.w * (1 - u * 0.55) + 2.2;
          _ctx.stroke();
          _ctx.strokeStyle = rg.color;
          _ctx.lineWidth = Math.max(1.2, rg.w * (1 - u * 0.55));
          _ctx.stroke();
          _ctx.restore();
        }
        if (rg.age >= rg.life) _rings.splice(i, 1);
      }

      // 2) 물리 파편 (나무 문살, 찢어진 창호지, 카툰 스파크, 별 파편)
      for (let i = _particles.length - 1; i >= 0; i--) {
        const p = _particles[i];
        p.age += dt;
        if (dt > 0) {
          if (p.kind === 'paper') {
            // 창호지 종이 조각: 강한 공기 저항 + 좌우 팔랑임(flutter)
            p.vx *= Math.pow(0.16, dt);
            p.vy = p.vy * Math.pow(0.32, dt) + p.g * dt;
            p.x += (p.vx + Math.sin(p.age * p.flutterFreq + p.phase) * p.flutterAmp) * dt;
            p.y += p.vy * dt;
            p.rot += p.vrot * dt;
          } else {
            // 나무 문살 / 스파크 / 별: 포물선 중력 + 공기 저항
            p.vx *= Math.pow(p.drag || 0.72, dt);
            p.vy += p.g * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.rot += p.vrot * dt;
          }
        }

        const u = Math.min(1, p.age / p.life);
        const fade = u < 0.68 ? 1 : Math.max(0, 1 - (u - 0.68) / 0.32);

        if (fade > 0.01) {
          _ctx.save();
          _ctx.globalAlpha = fade;
          _ctx.translate(p.x, p.y);
          _ctx.rotate(p.rot);

          if (p.kind === 'wood') {
            // 굵은 잉크 외곽선 + 2톤 나무 문살 파편
            _ctx.fillStyle = p.color;
            _ctx.strokeStyle = '#140c07';
            _ctx.lineWidth = 1.6;
            _ctx.beginPath();
            _ctx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, 1.5);
            _ctx.fill();
            _ctx.stroke();
            _ctx.fillStyle = 'rgba(255,248,230,0.28)';
            _ctx.fillRect(-p.w / 2 + 1, -p.h / 2 + 1, Math.max(1, p.w - 2), Math.max(1, p.h * 0.32));
          } else if (p.kind === 'paper') {
            // 불규칙 찢어진 창호지 조각 (뒤집히는 3D 스케일 느낌)
            const flipScale = 0.45 + 0.55 * Math.abs(Math.cos(p.age * 7.5 + p.phase));
            _ctx.scale(1, flipScale);
            _ctx.fillStyle = p.color;
            _ctx.strokeStyle = '#3b2413';
            _ctx.lineWidth = 1.2;
            _ctx.beginPath();
            _ctx.moveTo(-p.w * 0.5, -p.h * 0.45);
            _ctx.lineTo(p.w * 0.45, -p.h * 0.35);
            _ctx.lineTo(p.w * 0.55, p.h * 0.4);
            _ctx.lineTo(-p.w * 0.1, p.h * 0.52);
            _ctx.lineTo(-p.w * 0.52, p.h * 0.2);
            _ctx.closePath();
            _ctx.fill();
            _ctx.stroke();
          } else if (p.kind === 'spark') {
            // 속도 방향을 따라 길쭉하게 뻗는 카툰 스파크 선
            const ang = Math.atan2(p.vy, p.vx);
            _ctx.rotate(ang - p.rot);
            _ctx.fillStyle = p.color;
            _ctx.strokeStyle = '#140c07';
            _ctx.lineWidth = 1.3;
            _ctx.beginPath();
            _ctx.ellipse(0, 0, p.w, p.h, 0, 0, Math.PI * 2);
            _ctx.fill();
            _ctx.stroke();
          } else if (p.kind === 'star') {
            // 결정타/강공격 4각 반짝이 별
            const s = p.w * (1 - u * 0.35);
            _ctx.fillStyle = p.color;
            _ctx.strokeStyle = '#140c07';
            _ctx.lineWidth = 1.4;
            _ctx.beginPath();
            _ctx.moveTo(0, -s);
            _ctx.lineTo(s * 0.32, -s * 0.32);
            _ctx.lineTo(s, 0);
            _ctx.lineTo(s * 0.32, s * 0.32);
            _ctx.lineTo(0, s);
            _ctx.lineTo(-s * 0.32, s * 0.32);
            _ctx.lineTo(-s, 0);
            _ctx.lineTo(-s * 0.32, -s * 0.32);
            _ctx.closePath();
            _ctx.fill();
            _ctx.stroke();
          }
          _ctx.restore();
        }

        if (p.age >= p.life) _particles.splice(i, 1);
      }

      if (_particles.length > 0 || _rings.length > 0) {
        _rafId = requestAnimationFrame(tick);
      } else {
        _ctx.clearRect(0, 0, cw, ch);
        _rafId = null;
      }
    }
    _rafId = requestAnimationFrame(tick);
  }

  // 층별 창호지/목재 색상 팔레트
  function doorPaletteForRow(row) {
    if (row === 0) {
      return {
        wood: ['#5a3114', '#7a451d', '#3e200b', '#c69032'],
        paper: ['#fae6b1', '#f3d184', '#fff5d6'],
      };
    }
    if (row >= 3) {
      return {
        wood: ['#3f2616', '#563722', '#2b190d', '#64748b'],
        paper: ['#dce4ee', '#eef3f9', '#cbd5e1'],
      };
    }
    return {
      wood: ['#593318', '#784824', '#3c210e', '#9c6638'],
      paper: ['#f8efe0', '#efe0c4', '#fffaf0'],
    };
  }

  // 1) 물리 기반 창호지 문 산산조각 파괴 연출
  function shatterDoor(sceneEl, x, y, row, intensity) {
    if (!ensureCanvas(sceneEl)) return;
    const pal = doorPaletteForRow(row || 1);
    const power = intensity === 'ko' ? 1.42 : (intensity === 'heavy' ? 1.2 : 1.0);

    // 나무 문살 조각 12개
    const woodCount = intensity === 'ko' ? 16 : 12;
    for (let i = 0; i < woodCount; i++) {
      const ang = (Math.PI * 2 * i) / woodCount + (Math.random() - 0.5) * 0.45;
      const spd = (95 + Math.random() * 145) * power;
      _particles.push({
        kind: 'wood',
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 24,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (65 + Math.random() * 75) * power,
        g: 490,
        drag: 0.68,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 16,
        w: 10 + Math.random() * 11,
        h: 3.5 + Math.random() * 3.5,
        color: pal.wood[i % pal.wood.length],
        age: 0,
        life: 0.85 + Math.random() * 0.42,
      });
    }

    // 찢어진 창호지 종이 조각 10개 (공기저항으로 팔랑이며 낙하)
    const paperCount = intensity === 'ko' ? 13 : 9;
    for (let i = 0; i < paperCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (70 + Math.random() * 115) * power;
      _particles.push({
        kind: 'paper',
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 28,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (40 + Math.random() * 55),
        g: 95 + Math.random() * 55,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 9,
        flutterFreq: 6 + Math.random() * 5,
        flutterAmp: 22 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
        w: 8 + Math.random() * 7,
        h: 7 + Math.random() * 6,
        color: pal.paper[i % pal.paper.length],
        age: 0,
        life: 1.15 + Math.random() * 0.55,
      });
    }

    startLoop();
  }

  // 2) 카툰 임팩트 버스트(충격파 링 + 스파크 + 결정타 별 + 코믹 임팩트 스타 DOM)
  function spawnCartoonImpact(sceneEl, stageEl, x, y, color, intensity) {
    if (ensureCanvas(sceneEl)) {
      const accent = color || '#facc15';
      const power = intensity === 'ko' ? 1.55 : (intensity === 'heavy' ? 1.25 : 1.0);

      // 이중 충격파 링
      _rings.push({ x, y, r0: 8, r1: 42 * power, w: 5.5, color: '#ffffff', alpha: 0.95, age: 0, life: 0.36 });
      _rings.push({ x, y, r0: 12, r1: 60 * power, w: 4.2, color: accent, alpha: 0.9, age: 0, life: 0.52 });

      // 방사형 스파크 파편
      const sparkCount = intensity === 'ko' ? 18 : (intensity === 'heavy' ? 12 : 8);
      for (let i = 0; i < sparkCount; i++) {
        const ang = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.35;
        const spd = (140 + Math.random() * 170) * power;
        _particles.push({
          kind: 'spark',
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          g: 160,
          drag: 0.25,
          rot: 0,
          vrot: 0,
          w: 6 + Math.random() * 6,
          h: 2.2 + Math.random() * 1.4,
          color: i % 2 === 0 ? '#ffffff' : accent,
          age: 0,
          life: 0.32 + Math.random() * 0.22,
        });
      }

      // 강공격/결정타 반짝이 별 추가
      if (intensity === 'heavy' || intensity === 'ko') {
        const starCount = intensity === 'ko' ? 10 : 5;
        for (let i = 0; i < starCount; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = (80 + Math.random() * 145) * power;
          _particles.push({
            kind: 'star',
            x, y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 45,
            g: 240,
            drag: 0.5,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 10,
            w: 7 + Math.random() * 6,
            h: 7,
            color: i % 2 === 0 ? '#fef08a' : accent,
            age: 0,
            life: 0.62 + Math.random() * 0.3,
          });
        }
      }
      startLoop();
    }

    // 2D 카툰 스파이크 스타 SVG 팝
    if (stageEl && stageEl.isConnected) {
      const sz = intensity === 'ko' ? 106 : (intensity === 'heavy' ? 86 : 68);
      const burst = document.createElement('div');
      burst.className = 'vfx-impact-star';
      burst.style.left = `${x}px`;
      burst.style.top = `${y}px`;
      burst.style.width = `${sz}px`;
      burst.style.height = `${sz}px`;
      burst.style.marginLeft = `${-sz / 2}px`;
      burst.style.marginTop = `${-sz / 2}px`;
      burst.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 80 80">
        <polygon points="40,3 48,25 70,12 56,33 77,42 54,49 66,70 44,57 38,77 32,56 11,68 24,48 3,39 25,32 14,11 35,24" fill="${color || '#facc15'}" stroke="#140c07" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="40,16 45,31 59,23 50,36 64,42 49,46 56,59 42,50 38,63 34,49 21,56 29,44 16,39 30,35 23,22 36,30" fill="#ffffff"/>
      </svg>`;
      stageEl.appendChild(burst);
      setTimeout(() => burst.remove(), 520);
    }
  }

  // 3) 투사체 실시간 잔상 트레일 (비행 경로를 따라 4~6개 잔상 도트·스파크 생성)
  function spawnProjectileTrail(stageEl, x1, y1, x2, y2, durMs, color, arcLift) {
    if (!stageEl || !stageEl.isConnected) return;
    const steps = 6;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      setTimeout(() => {
        if (!stageEl.isConnected) return;
        const px = x1 + (x2 - x1) * t;
        const lift = arcLift ? Math.sin(t * Math.PI) * arcLift : 0;
        const py = y1 + (y2 - y1) * t - lift;
        const dot = document.createElement('div');
        dot.className = 'vfx-trail-orb';
        const sz = Math.round(14 - i * 1.4);
        dot.style.left = `${px}px`;
        dot.style.top = `${py}px`;
        dot.style.width = `${sz}px`;
        dot.style.height = `${sz}px`;
        dot.style.marginLeft = `${-sz / 2}px`;
        dot.style.marginTop = `${-sz / 2}px`;
        dot.style.setProperty('--tc', color || '#38bdf8');
        stageEl.appendChild(dot);
        setTimeout(() => dot.remove(), 340);
      }, Math.round(durMs * t * 0.85));
    }
  }

  // 4) 히트스톱(Hit-stop) + 3단계 화면 흔들림 + 강공격/결정타(KO) 줌인 & 코믹 집중선!
  function triggerGameFeel(shellEl, sceneEl, targetPt, intensity, labelText) {
    if (!shellEl) return;
    const freezeMs = intensity === 'ko' ? 125 : (intensity === 'heavy' ? 75 : 42);
    _freezeUntil = performance.now() + freezeMs;

    // 찰나 히트스톱 정지 & 순간 대비 임팩트
    shellEl.classList.add('vfx-hitstop');
    setTimeout(() => {
      shellEl.classList.remove('vfx-hitstop');

      // 3단계 강약 쉐이크
      shellEl.classList.remove('shake', 'shake-light', 'shake-heavy', 'shake-ko');
      void shellEl.offsetWidth;
      const shakeCls = intensity === 'ko' ? 'shake-ko' : (intensity === 'heavy' ? 'shake-heavy' : 'shake-light');
      shellEl.classList.add(shakeCls);
    }, freezeMs);

    // 강공격 / 결정타(KO) 줌인 & 코믹 집중선
    if (sceneEl && (intensity === 'heavy' || intensity === 'ko')) {
      const sr = sceneEl.getBoundingClientRect();
      const ox = targetPt ? Math.max(15, Math.min(85, (targetPt.x / Math.max(1, sr.width)) * 100)) : 50;
      const oy = targetPt ? Math.max(15, Math.min(85, (targetPt.y / Math.max(1, sr.height)) * 100)) : 50;
      sceneEl.style.transformOrigin = `${ox.toFixed(1)}% ${oy.toFixed(1)}%`;
      sceneEl.classList.remove('vfx-zoom-heavy', 'vfx-zoom-ko');
      void sceneEl.offsetWidth;
      sceneEl.classList.add(intensity === 'ko' ? 'vfx-zoom-ko' : 'vfx-zoom-heavy');

      // 결정타(KO) 전용: 코믹 집중선 + 순간 백색 플래시 + 결정타 컷인 배너!
      if (intensity === 'ko') {
        const lines = document.createElement('div');
        lines.className = 'vfx-ko-speedlines';
        sceneEl.appendChild(lines);
        setTimeout(() => lines.remove(), 980);

        const banner = document.createElement('div');
        banner.className = 'vfx-ko-banner';
        banner.textContent = labelText || '결정타!';
        sceneEl.appendChild(banner);
        setTimeout(() => banner.remove(), 1100);
      } else if (labelText) {
        const tag = document.createElement('div');
        tag.className = 'vfx-heavy-tag';
        tag.textContent = labelText;
        sceneEl.appendChild(tag);
        setTimeout(() => tag.remove(), 860);
      }

      setTimeout(() => {
        sceneEl.classList.remove('vfx-zoom-heavy', 'vfx-zoom-ko');
      }, intensity === 'ko' ? 1050 : 620);
    }
  }

  // 5) 문 파괴 직전 찰나 충격 균열 플래시
  function flashDoorCrack(roomEl) {
    if (!roomEl) return;
    roomEl.classList.remove('door-crack-flash');
    void roomEl.offsetWidth;
    roomEl.classList.add('door-crack-flash');
    setTimeout(() => roomEl.classList.remove('door-crack-flash'), 160);
  }

  global.VfxEngine = {
    shatterDoor,
    spawnCartoonImpact,
    spawnProjectileTrail,
    triggerGameFeel,
    flashDoorCrack,
  };
})(window);
