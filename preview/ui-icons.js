/* ============================================================================
   대결 닌자냥 — 2D 카툰 게임 전용 커스텀 아이콘 세트 (시스템 이모지 전면 대체)
   - 캐릭터 일러스트와 동일한 굵은 잉크 외곽선(#141722) + 2~3톤 셀 셰이딩 + 하이라이트
   ============================================================================ */
(function (global) {
  'use strict';

  const RAW = {
    // ── 공통 UI & 브랜딩 ─────────────────────────────────────────────────────
    paw: `
      <ellipse cx="16" cy="21.5" rx="7.2" ry="5.6" fill="#f59e0b" stroke="#141722" stroke-width="2.4"/>
      <ellipse cx="16" cy="21" rx="4.4" ry="3.2" fill="#fde68a"/>
      <ellipse cx="7.8" cy="13.2" rx="2.9" ry="3.7" transform="rotate(-22 7.8 13.2)" fill="#f59e0b" stroke="#141722" stroke-width="2.2"/>
      <ellipse cx="13.2" cy="9.6" rx="2.9" ry="3.9" transform="rotate(-7 13.2 9.6)" fill="#f59e0b" stroke="#141722" stroke-width="2.2"/>
      <ellipse cx="18.8" cy="9.6" rx="2.9" ry="3.9" transform="rotate(7 18.8 9.6)" fill="#f59e0b" stroke="#141722" stroke-width="2.2"/>
      <ellipse cx="24.2" cy="13.2" rx="2.9" ry="3.7" transform="rotate(22 24.2 13.2)" fill="#f59e0b" stroke="#141722" stroke-width="2.2"/>`,

    coin: `
      <circle cx="16" cy="16" r="12.2" fill="#d97706" stroke="#141722" stroke-width="2.5"/>
      <circle cx="16" cy="15.4" r="10.2" fill="#facc15"/>
      <circle cx="16" cy="15.4" r="7.4" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
      <rect x="13" y="12.4" width="6" height="6" rx="0.8" fill="#451a03" stroke="#141722" stroke-width="1.4"/>
      <path d="M9.5 10.2 A8 8 0 0 1 15.5 7.4" fill="none" stroke="#fffbeb" stroke-width="2" stroke-linecap="round"/>`,

    sword: `
      <g stroke="#141722" stroke-linejoin="round" stroke-linecap="round">
        <path d="M25.5 5.5 L12.5 18.5 L15.5 21.5 L28.5 8.5 L28.5 5.5 Z" fill="#e2e8f0" stroke-width="2.2"/>
        <path d="M26 7 L14 19" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M9.5 16.5 L15.5 22.5" stroke="#f59e0b" stroke-width="3.4"/>
        <path d="M9.5 16.5 L15.5 22.5" stroke="#141722" stroke-width="1.4"/>
        <path d="M11 20.5 L6.2 25.3" stroke="#b91c1c" stroke-width="3.6"/>
        <circle cx="5.5" cy="26" r="2.2" fill="#facc15" stroke-width="1.8"/>
      </g>`,

    crossedSwords: `
      <g stroke="#141722" stroke-linejoin="round" stroke-linecap="round">
        <path d="M6 5 L19 18 L16 21 L3 8 L3 5 Z" fill="#cbd5e1" stroke-width="2"/>
        <path d="M26 5 L13 18 L16 21 L29 8 L29 5 Z" fill="#f8fafc" stroke-width="2"/>
        <line x1="8" y1="21" x2="14" y2="15" stroke="#f59e0b" stroke-width="3"/>
        <line x1="24" y1="21" x2="18" y2="15" stroke="#f59e0b" stroke-width="3"/>
        <line x1="10" y1="20" x2="6" y2="25" stroke="#991b1b" stroke-width="3.2"/>
        <line x1="22" y1="20" x2="26" y2="25" stroke="#991b1b" stroke-width="3.2"/>
        <circle cx="5.5" cy="25.5" r="2" fill="#facc15" stroke-width="1.6"/>
        <circle cx="26.5" cy="25.5" r="2" fill="#facc15" stroke-width="1.6"/>
      </g>`,

    heart: `
      <path d="M16 27.5 C16 27.5 4.2 19.6 4.2 11.8 C4.2 7.5 7.5 4.8 11.2 4.8 C13.5 4.8 15.1 6.1 16 7.8 C16.9 6.1 18.5 4.8 20.8 4.8 C24.5 4.8 27.8 7.5 27.8 11.8 C27.8 19.6 16 27.5 16 27.5 Z" fill="#dc2626" stroke="#141722" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M16 24.5 C16 24.5 6.8 18 6.8 12 C6.8 9 8.9 7.2 11.2 7.2 C13.2 7.2 14.7 8.4 16 10.4 C17.3 8.4 18.8 7.2 20.8 7.2 C23.1 7.2 25.2 9 25.2 12 C25.2 18 16 24.5 16 24.5 Z" fill="#ef4444"/>
      <ellipse cx="10.4" cy="10.4" rx="2.6" ry="1.6" transform="rotate(-32 10.4 10.4)" fill="#fecaca"/>`,

    castle: `
      <g stroke="#141722" stroke-linejoin="round">
        <path d="M4 28 L7 21 L25 21 L28 28 Z" fill="#64748b" stroke-width="2.1"/>
        <rect x="8.5" y="14.5" width="15" height="7" fill="#f6ead4" stroke-width="2"/>
        <path d="M4.5 16 Q16 10.5 27.5 16 L25 18 Q16 14 7 18 Z" fill="#2f6b6c" stroke-width="2"/>
        <rect x="11" y="9" width="10" height="5.5" fill="#f6ead4" stroke-width="2"/>
        <path d="M7.5 10.5 Q16 4 24.5 10.5 L22.5 12 Q16 8 9.5 12 Z" fill="#3f8786" stroke-width="2"/>
        <path d="M14 5.5 L16 2.5 L18 5.5 Z" fill="#facc15" stroke-width="1.6"/>
        <rect x="13.5" y="16.5" width="5" height="4.5" fill="#5a341b" stroke-width="1.4"/>
      </g>`,

    shachihoko: `
      <g stroke="#141722" stroke-linejoin="round" stroke-linecap="round">
        <path d="M6 24 L26 24 L24 27.5 L8 27.5 Z" fill="#b45309" stroke-width="2"/>
        <path d="M10 24 C6 20 5 13 9 8 C11 6 13.5 7 13.5 9.5 C11 10 10.5 13.5 12.5 16.5 L14.5 24 Z" fill="#facc15" stroke-width="2"/>
        <path d="M22 24 C26 20 27 13 23 8 C21 6 18.5 7 18.5 9.5 C21 10 21.5 13.5 19.5 16.5 L17.5 24 Z" fill="#facc15" stroke-width="2"/>
        <circle cx="16" cy="18.5" r="4.2" fill="#fde047" stroke-width="2"/>
        <circle cx="16" cy="18.5" r="1.8" fill="#dc2626" stroke="none"/>
      </g>`,

    hourglass: `
      <g stroke="#141722" stroke-linejoin="round">
        <rect x="7" y="4" width="18" height="3.6" rx="1.5" fill="#f59e0b" stroke-width="2"/>
        <rect x="7" y="24.4" width="18" height="3.6" rx="1.5" fill="#f59e0b" stroke-width="2"/>
        <path d="M9.5 7.6 L22.5 7.6 C22.5 12.8 18.6 14.8 17.2 16 C18.6 17.2 22.5 19.2 22.5 24.4 L9.5 24.4 C9.5 19.2 13.4 17.2 14.8 16 C13.4 14.8 9.5 12.8 9.5 7.6 Z" fill="#e0f2fe" stroke-width="2"/>
        <path d="M11.6 10.5 L20.4 10.5 C19.6 13.2 17.5 14.6 16 15.2 C14.5 14.6 12.4 13.2 11.6 10.5 Z" fill="#facc15" stroke="none"/>
        <path d="M11.4 23.2 L20.6 23.2 C19.5 20.6 17.8 19.5 16 18.5 C14.2 19.5 12.5 20.6 11.4 23.2 Z" fill="#f59e0b" stroke="none"/>
        <line x1="16" y1="15.5" x2="16" y2="19.5" stroke="#facc15" stroke-width="1.6"/>
      </g>`,

    footstep: `
      <g stroke="#141722" stroke-width="2" stroke-linejoin="round">
        <ellipse cx="11.5" cy="19.5" rx="4.2" ry="6" transform="rotate(-12 11.5 19.5)" fill="#86efac"/>
        <circle cx="8" cy="10.8" r="1.9" fill="#bbf7d0"/>
        <circle cx="11.6" cy="9.5" r="1.9" fill="#bbf7d0"/>
        <circle cx="15" cy="11" r="1.7" fill="#bbf7d0"/>
        <ellipse cx="21.2" cy="22.8" rx="3.8" ry="5.2" transform="rotate(14 21.2 22.8)" fill="#4ade80"/>
        <circle cx="19" cy="15.2" r="1.7" fill="#bbf7d0"/>
        <circle cx="22.3" cy="14.5" r="1.7" fill="#bbf7d0"/>
        <circle cx="25.2" cy="16.2" r="1.5" fill="#bbf7d0"/>
      </g>`,

    skip: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <polygon points="6,8 17,16 6,24" fill="#93c5fd"/>
        <polygon points="15,8 26,16 15,24" fill="#e0f2fe"/>
      </g>`,

    next: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M7 11 L17 11 L17 6.5 L26.5 16 L17 25.5 L17 21 L7 21 Z" fill="#fef08a"/>
      </g>`,

    music: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M13 22 L13 8 L25 5.5 L25 19.5" fill="none" stroke="#141722" stroke-width="4.4"/>
        <path d="M13 22 L13 8 L25 5.5 L25 19.5" fill="none" stroke="#fde047" stroke-width="2.2"/>
        <ellipse cx="10.2" cy="22.5" rx="4" ry="3.2" fill="#facc15"/>
        <ellipse cx="22.2" cy="20" rx="4" ry="3.2" fill="#facc15"/>
      </g>`,

    musicOff: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M13 22 L13 8 L25 5.5 L25 19.5" fill="none" stroke="#94a3b8" stroke-width="2.6"/>
        <ellipse cx="10.2" cy="22.5" rx="3.8" ry="3" fill="#64748b"/>
        <ellipse cx="22.2" cy="20" rx="3.8" ry="3" fill="#64748b"/>
        <line x1="6" y1="6" x2="26" y2="26" stroke="#ef4444" stroke-width="3.2"/>
      </g>`,

    refresh: `
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24.5 14 A8.8 8.8 0 1 0 22.8 21.6" stroke="#141722" stroke-width="5"/>
        <path d="M24.5 14 A8.8 8.8 0 1 0 22.8 21.6" stroke="#fde68a" stroke-width="2.6"/>
        <polygon points="26.5,8.5 27.5,16.5 19.8,14.5" fill="#fde68a" stroke="#141722" stroke-width="1.8"/>
      </g>`,

    cat: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round">
        <path d="M6.5 14 L5.5 5.5 L12.5 9.8 Q16 8.8 19.5 9.8 L26.5 5.5 L25.5 14 C27.5 16.5 27.5 21 24.5 24 C21.5 26.8 10.5 26.8 7.5 24 C4.5 21 4.5 16.5 6.5 14 Z" fill="#f59e0b"/>
        <path d="M9 19 C11 16.5 21 16.5 23 19 C22 23.5 19 25 16 25 C13 25 10 23.5 9 19 Z" fill="#fef3c7" stroke="none"/>
        <circle cx="12" cy="16.5" r="2" fill="#141722" stroke="none"/>
        <circle cx="20" cy="16.5" r="2" fill="#141722" stroke="none"/>
        <circle cx="11.4" cy="15.8" r="0.7" fill="#fff" stroke="none"/>
        <circle cx="19.4" cy="15.8" r="0.7" fill="#fff" stroke="none"/>
        <polygon points="14.7,19.5 17.3,19.5 16,21.2" fill="#fb7185" stroke="none"/>
        <path d="M13 22.2 Q16 24.4 19 22.2" fill="none" stroke="#141722" stroke-width="1.8" stroke-linecap="round"/>
      </g>`,

    scroll: `
      <g stroke="#141722" stroke-width="2" stroke-linejoin="round">
        <rect x="6" y="7" width="20" height="18" rx="2" fill="#f6ead4"/>
        <rect x="4" y="5" width="4.5" height="22" rx="2" fill="#b45309"/>
        <rect x="23.5" y="5" width="4.5" height="22" rx="2" fill="#b45309"/>
        <line x1="11.5" y1="12" x2="20.5" y2="12" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
        <line x1="11.5" y1="16" x2="20.5" y2="16" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
        <line x1="11.5" y1="20" x2="17.5" y2="20" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
      </g>`,

    trophy: `
      <g stroke="#141722" stroke-width="2.1" stroke-linejoin="round">
        <path d="M9 7 H5.5 C5.5 13 7.5 15.5 10.5 15.5" fill="none" stroke="#f59e0b" stroke-width="3"/>
        <path d="M23 7 H26.5 C26.5 13 24.5 15.5 21.5 15.5" fill="none" stroke="#f59e0b" stroke-width="3"/>
        <path d="M9 5 H23 V12.5 C23 16.8 19.8 19.5 16 19.5 C12.2 19.5 9 16.8 9 12.5 Z" fill="#facc15"/>
        <rect x="13.8" y="19.5" width="4.4" height="4.5" fill="#d97706"/>
        <rect x="10" y="23.5" width="12" height="3.8" rx="1.4" fill="#92400e"/>
        <path d="M12.5 8.5 V13" stroke="#fffbeb" stroke-width="2" stroke-linecap="round"/>
      </g>`,

    lock: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round">
        <path d="M11 14 V10.5 A5 5 0 0 1 21 10.5 V14" fill="none" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="7.5" y="13.5" width="17" height="13.5" rx="3" fill="#d97706"/>
        <circle cx="16" cy="19.5" r="2" fill="#141722" stroke="none"/>
        <rect x="15" y="20.5" width="2" height="3.5" rx="0.8" fill="#141722" stroke="none"/>
      </g>`,

    unlock: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round">
        <path d="M11 14 V10 A5 5 0 0 1 20.5 8" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <rect x="7.5" y="13.5" width="17" height="13.5" rx="3" fill="#22c55e"/>
        <circle cx="16" cy="19.5" r="2" fill="#141722" stroke="none"/>
        <rect x="15" y="20.5" width="2" height="3.5" rx="0.8" fill="#141722" stroke="none"/>
      </g>`,

    check: `
      <circle cx="16" cy="16" r="12" fill="#16a34a" stroke="#141722" stroke-width="2.4"/>
      <polyline points="10.2,16.4 14.3,20.5 22.2,11.6" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,

    warn: `
      <polygon points="16,4.5 28.2,26 3.8,26" fill="#facc15" stroke="#141722" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="16" y1="12" x2="16" y2="19" stroke="#141722" stroke-width="3" stroke-linecap="round"/>
      <circle cx="16" cy="22.6" r="1.6" fill="#141722"/>`,

    wrench: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M21.5 6.5 A5.8 5.8 0 0 0 14.6 13.6 L6.8 21.4 A2.6 2.6 0 1 0 10.5 25.1 L18.3 17.3 A5.8 5.8 0 0 0 25.4 10.4 L22.2 13.6 L18.4 9.8 Z" fill="#cbd5e1"/>
      </g>`,

    close: `
      <line x1="8" y1="8" x2="24" y2="24" stroke="#fef3c7" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="24" y1="8" x2="8" y2="24" stroke="#fef3c7" stroke-width="3.6" stroke-linecap="round"/>`,

    // ── 아이템 10종 (캐릭터 화풍 통일) ─────────────────────────────────────────
    shield: `
      <g stroke="#141722" stroke-width="2.3" stroke-linejoin="round">
        <path d="M16 3.5 L26.5 7.5 V15.5 C26.5 22 21.8 26.5 16 28.8 C10.2 26.5 5.5 22 5.5 15.5 V7.5 Z" fill="#0ea5e9"/>
        <path d="M16 6.4 L23.6 9.3 V15.3 C23.6 20.2 20.2 23.6 16 25.5 C11.8 23.6 8.4 20.2 8.4 15.3 V9.3 Z" fill="#38bdf8" stroke="#facc15" stroke-width="1.6"/>
        <path d="M16 10.5 L17.6 14 L21.4 14.4 L18.5 16.9 L19.4 20.6 L16 18.7 L12.6 20.6 L13.5 16.9 L10.6 14.4 L14.4 14 Z" fill="#fef08a" stroke="#141722" stroke-width="1.3"/>
      </g>`,

    moveBoost: `
      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12 H18 C21.5 12 22.5 8 19.2 7.2 C17 6.7 15.6 8.4 16 9.8" fill="none" stroke="#141722" stroke-width="4.8"/>
        <path d="M5 12 H18 C21.5 12 22.5 8 19.2 7.2 C17 6.7 15.6 8.4 16 9.8" fill="none" stroke="#5eead4" stroke-width="2.6"/>
        <path d="M4 17.5 H23.5 C27 17.5 27.8 13.5 24.5 12.8" fill="none" stroke="#141722" stroke-width="4.8"/>
        <path d="M4 17.5 H23.5 C27 17.5 27.8 13.5 24.5 12.8" fill="none" stroke="#a7f3d0" stroke-width="2.6"/>
        <path d="M8 23 H20 C22.8 23 23.2 26.2 20.4 26.8" fill="none" stroke="#141722" stroke-width="4.5"/>
        <path d="M8 23 H20 C22.8 23 23.2 26.2 20.4 26.8" fill="none" stroke="#34d399" stroke-width="2.4"/>
      </g>`,

    teleport: `
      <g stroke="#141722" stroke-linejoin="round">
        <circle cx="16" cy="16" r="11.5" fill="#7c3aed" stroke-width="2.4"/>
        <circle cx="16" cy="16" r="7.6" fill="#c084fc" stroke="#e9d5ff" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M16 6.5 L18.3 13.7 L25.5 16 L18.3 18.3 L16 25.5 L13.7 18.3 L6.5 16 L13.7 13.7 Z" fill="#fef08a" stroke-width="1.7"/>
      </g>`,

    energy: `
      <path d="M16 27.5 C16 27.5 4.2 19.6 4.2 11.8 C4.2 7.5 7.5 4.8 11.2 4.8 C13.5 4.8 15.1 6.1 16 7.8 C16.9 6.1 18.5 4.8 20.8 4.8 C24.5 4.8 27.8 7.5 27.8 11.8 C27.8 19.6 16 27.5 16 27.5 Z" fill="#16a34a" stroke="#141722" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="14.2" y="10.8" width="3.6" height="10.4" rx="1" fill="#fef08a"/>
      <rect x="10.8" y="14.2" width="10.4" height="3.6" rx="1" fill="#fef08a"/>`,

    eye: `
      <g stroke="#141722" stroke-width="2.3" stroke-linejoin="round">
        <path d="M3.5 16 C6.8 9.8 11.2 7.5 16 7.5 C20.8 7.5 25.2 9.8 28.5 16 C25.2 22.2 20.8 24.5 16 24.5 C11.2 24.5 6.8 22.2 3.5 16 Z" fill="#fffbeb"/>
        <circle cx="16" cy="16" r="5.6" fill="#f59e0b"/>
        <circle cx="16" cy="16" r="2.7" fill="#141722" stroke="none"/>
        <circle cx="14.2" cy="14" r="1.4" fill="#ffffff" stroke="none"/>
      </g>`,

    amplify: `
      <polygon points="18.5,3.5 7,17.5 15,17.5 12.8,28.5 25,14 16.8,14" fill="#facc15" stroke="#141722" stroke-width="2.4" stroke-linejoin="round"/>
      <polyline points="17.2,7.8 11.5,15.5 15.8,15.5" fill="none" stroke="#fffbeb" stroke-width="1.8" stroke-linecap="round"/>`,

    freeze: `
      <g stroke-linecap="round" stroke-linejoin="round">
        <g stroke="#141722" stroke-width="5">
          <line x1="16" y1="4.5" x2="16" y2="27.5"/>
          <line x1="6" y1="10.2" x2="26" y2="21.8"/>
          <line x1="26" y1="10.2" x2="6" y2="21.8"/>
        </g>
        <g stroke="#7dd3fc" stroke-width="2.6">
          <line x1="16" y1="4.5" x2="16" y2="27.5"/>
          <line x1="6" y1="10.2" x2="26" y2="21.8"/>
          <line x1="26" y1="10.2" x2="6" y2="21.8"/>
        </g>
        <circle cx="16" cy="16" r="4.2" fill="#e0f2fe" stroke="#141722" stroke-width="2"/>
      </g>`,

    doubleAttack: `
      <g stroke="#141722" stroke-linejoin="round">
        <path d="M12 4 L14.5 10.5 L21 13 L14.5 15.5 L12 22 L9.5 15.5 L3 13 L9.5 10.5 Z" fill="#f8fafc" stroke-width="2"/>
        <circle cx="12" cy="13" r="2.2" fill="#ef4444" stroke-width="1.4"/>
        <path d="M21 11 L23 16.5 L28.5 18.5 L23 20.5 L21 26 L19 20.5 L13.5 18.5 L19 16.5 Z" fill="#fde047" stroke-width="2"/>
        <circle cx="21" cy="18.5" r="2" fill="#b91c1c" stroke-width="1.4"/>
      </g>`,

    multiAttack: `
      <g stroke="#141722" stroke-width="2.2">
        <circle cx="16" cy="16" r="11" fill="#dc2626"/>
        <circle cx="16" cy="16" r="7.2" fill="#ffffff"/>
        <circle cx="16" cy="16" r="3.5" fill="#dc2626"/>
        <line x1="16" y1="2.5" x2="16" y2="8" stroke="#141722" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="16" y1="24" x2="16" y2="29.5" stroke="#141722" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="2.5" y1="16" x2="8" y2="16" stroke="#141722" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="24" y1="16" x2="29.5" y2="16" stroke="#141722" stroke-width="2.4" stroke-linecap="round"/>
      </g>`,

    fullPeek: `
      <g stroke="#141722" stroke-width="2.2">
        <circle cx="16" cy="16" r="11.5" fill="#1e293b"/>
        <circle cx="16" cy="16" r="7.5" fill="none" stroke="#facc15" stroke-width="1.8" stroke-dasharray="3 2"/>
        <path d="M16 16 L24.5 9.5 A11 11 0 0 1 27 16 Z" fill="rgba(250,204,21,0.55)" stroke="none"/>
        <line x1="16" y1="16" x2="24.5" y2="9.5" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="16" cy="16" r="2.8" fill="#fde047"/>
        <circle cx="22.5" cy="13" r="1.8" fill="#ef4444" stroke="none"/>
      </g>`,

    // ── 이펙트 & 파티클 ──────────────────────────────────────────────────────
    smoke: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round">
        <path d="M9 23 C5.5 23 3.5 20.5 4.2 17.5 C4.8 15 6.8 14 8.5 14 C8.8 10 12 7.5 15.8 8 C19 8.4 21 10.4 21.6 12.6 C24.6 12.6 27.5 14.8 27.5 18 C27.5 21 25 23 22 23 Z" fill="#f1f5f9"/>
        <path d="M9.5 20.5 H22 C24 20.5 25 19 25 17.5" fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
      </g>`,

    cloud: `
      <g stroke="#141722" stroke-width="2.2" stroke-linejoin="round">
        <path d="M8.5 24 C4.8 24 3 21 3.8 17.8 C4.5 15.2 6.8 14 8.8 14.2 C9.5 9.5 13 6.8 17.2 7.2 C20.8 7.6 23.2 10 23.8 12.8 C26.6 13.2 28.5 15.6 28.2 18.8 C27.8 22 25.2 24 22 24 Z" fill="#fef3c7"/>
        <circle cx="13.5" cy="14" r="1.4" fill="#c084fc" stroke="none"/>
        <circle cx="19.5" cy="16.5" r="1.8" fill="#a855f7" stroke="none"/>
        <path d="M16 11 L16.8 13 L18.8 13.8 L16.8 14.6 L16 16.6 L15.2 14.6 L13.2 13.8 L15.2 13 Z" fill="#facc15" stroke="none"/>
      </g>`,

    sweat: `
      <path d="M16 4 C16 4 24.5 15.2 24.5 21 C24.5 25.6 20.7 28.5 16 28.5 C11.3 28.5 7.5 25.6 7.5 21 C7.5 15.2 16 4 16 4 Z" fill="#38bdf8" stroke="#141722" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="13" cy="20" rx="2.1" ry="3.6" transform="rotate(-14 13 20)" fill="#e0f2fe"/>`,

    boom: `
      <polygon points="16,2.5 19.5,10 27.5,6.5 23.5,14 30,18.5 22,20.5 24.5,28.5 16.8,23.5 10.5,29.5 11.5,21 3.5,19 10.2,14.2 6.5,6.5 14,10.5" fill="#f97316" stroke="#141722" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="16,8.5 18.5,13.5 23.5,12.5 20,16.8 22.8,21.5 17,20 13.2,23.2 13.5,18 9,16.5 13.8,13.8" fill="#fef08a"/>`,

    petal: `
      <path d="M16 4 C22 7 26.5 14 24 21.5 C22 27 16 28.5 16 28.5 C16 28.5 10 27 8 21.5 C5.5 14 10 7 16 4 Z" fill="#f9a8d4" stroke="#141722" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 4 L14.5 8.5 L16 6.8 L17.5 8.5 Z" fill="#fdf2f8"/>
      <path d="M16 11 Q15 18 16 25" fill="none" stroke="#ec4899" stroke-width="1.6" stroke-linecap="round"/>`,

    bat: `
      <g stroke="#141722" stroke-width="2" stroke-linejoin="round">
        <path d="M16 13 C13 9 7 8 3 12 C5 14.5 5 18 7.5 19.5 C9.5 18 11.5 18.5 13 20.5 L16 19 L19 20.5 C20.5 18.5 22.5 18 24.5 19.5 C27 18 27 14.5 29 12 C25 8 19 9 16 13 Z" fill="#4c1d95"/>
        <circle cx="16" cy="14.5" r="3.6" fill="#312e81"/>
        <circle cx="14.6" cy="14.2" r="1" fill="#ef4444" stroke="none"/>
        <circle cx="17.4" cy="14.2" r="1" fill="#ef4444" stroke="none"/>
      </g>`,

    sparkle: `
      <path d="M16 3 L19.2 12.8 L29 16 L19.2 19.2 L16 29 L12.8 19.2 L3 16 L12.8 12.8 Z" fill="#fef08a" stroke="#141722" stroke-width="2.1" stroke-linejoin="round"/>
      <circle cx="16" cy="16" r="2.4" fill="#ffffff"/>`,

    heartGold: `
      <path d="M16 27.5 C16 27.5 4.5 19.8 4.5 12 C4.5 7.8 7.6 5 11.2 5 C13.5 5 15.1 6.3 16 8 C16.9 6.3 18.5 5 20.8 5 C24.4 5 27.5 7.8 27.5 12 C27.5 19.8 16 27.5 16 27.5 Z" fill="#facc15" stroke="#141722" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="10.8" cy="10.4" rx="2.4" ry="1.5" transform="rotate(-30 10.8 10.4)" fill="#fffbeb"/>`,
  };

  function uiIcon(name, size, extraClass) {
    const body = RAW[name] || RAW.sparkle;
    const sz = size || 18;
    const cls = extraClass ? `ui-ico ${extraClass}` : 'ui-ico';
    return `<svg class="${cls}" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${body}</svg>`;
  }

  global.UI_ICONS = RAW;
  global.uiIcon = uiIcon;
})(window);
