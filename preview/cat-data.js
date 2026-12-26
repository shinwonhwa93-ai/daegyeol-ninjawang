/* ============================================================================
   대결 닌자냥 — 5단계 캐릭터 25종 · 아이템 10종 · 모션 프로필 · 폴백 일러스트 모듈
   ============================================================================ */

    const TIERS = {
      basic:  { id:'basic',  label:'기본', mark:'N',  bg:'#808080', stage:'linear-gradient(180deg,#9ca3af,#6b7280)', price:0 },
      rare:   { id:'rare',   label:'희귀', mark:'R',  bg:'#2563EB', stage:'linear-gradient(180deg,#3b82f6,#1d4ed8)', price:300 },
      hero:   { id:'hero',   label:'영웅', mark:'SR', bg:'#7C3AED', stage:'linear-gradient(180deg,#9333ea,#5b21b6)', price:500 },
      legend: { id:'legend', label:'전설', mark:'S',  bg:'#EAB308', stage:'linear-gradient(180deg,#facc15,#ca8a04)', price:800 },
      mythic: { id:'mythic', label:'신화', mark:'SP', bg:'#DC2626', stage:'linear-gradient(180deg,#ef4444,#991b1b)', price:1500 },
    };

    const CATS = [
      // 기본 5 (#808080)
      { id:'ninja_nyang', name:'닌자냥', tier:'basic', fur:'#f3a652', fur2:'#c76c1b', belly:'#fff5e4', cape:'#1e3a8a', suit:'#1e293b', trim:'#facc15', acc:'#ef4444', eye:'#10b981', eye2:'#047857', wpn:'kunai', expr:'heroic_grin', concept:'정통 닌자 복면과 붉은 머리띠를 두른 패기 넘치는 치즈태비 닌자', guide:'굵은 전사 눈썹 · 반짝이는 에메랄드 눈 · 송곳니 웃음 · 남색 두건 · 강철 쿠나이' },
      { id:'alley_nyang', name:'골목냥', tier:'basic', fur:'#94a3b8', fur2:'#475569', belly:'#f1f5f9', cape:'#15803d', suit:'#334155', trim:'#cbd5e1', acc:'#22c55e', eye:'#f59e0b', eye2:'#b45309', wpn:'club_wood', expr:'cocky_smirk', concept:'콧등에 반창고를 붙이고 한쪽 귀가 찢어진 터프한 골목대장 고등어태비', guide:'치켜올린 터프 눈썹 · 호박색 눈 · 콧등 반창고 · 찢어진 귀 · 썩소' },
      { id:'swift_nyang', name:'날쌘냥', tier:'basic', fur:'#27303f', fur2:'#0f172a', belly:'#ffffff', cape:'#0d9488', suit:'#0f172a', trim:'#5eead4', acc:'#14b8a6', eye:'#38bdf8', eye2:'#0284c7', wpn:'shuriken', expr:'sharp_focus', concept:'바람을 가르며 질주하는 날렵한 턱시도 고양이 닌자', guide:'매섭게 가늘어진 푸른 눈매 · 진지한 집중 표정 · 길게 휘날리는 청록 머플러' },
      { id:'foodie_nyang', name:'먹보냥', tier:'basic', fur:'#f6c896', fur2:'#b46528', belly:'#fffbeb', cape:'#f59e0b', suit:'#78350f', trim:'#fde047', acc:'#facc15', eye:'#141722', eye2:'#141722', wpn:'onigiri', expr:'happy_eat', concept:'김 삼각주먹밥을 꼭 끌어안은 통통하고 행복한 삼색 고양이', guide:'초승달 눈웃음 · 통통한 발그레 볼 · 입가 밥풀 · 노란 턱받이 · 삼각주먹밥' },
      { id:'timid_nyang', name:'쫄보냥', tier:'basic', fur:'#f6e7cb', fur2:'#d4bc94', belly:'#fffdf7', cape:'#94a3b8', suit:'#475569', trim:'#cbd5e1', acc:'#38bdf8', eye:'#141722', eye2:'#141722', wpn:'none', expr:'timid_shut', concept:'작은 소리에도 화들짝 놀라 눈을 꼭 감고 웅크리는 겁쟁이 아기 고양이', guide:'질끈 감은 >< 눈 · 팔자 걱정 눈썹 · 바짝 쫑긋 선 귀 · 웅크린 포즈 · 식은땀' },
      // 희귀 5 (#2563EB)
      { id:'amhaeng_nyang', name:'암행냥', tier:'rare', fur:'#f1f5f9', fur2:'#94a3b8', belly:'#ffffff', cape:'#1e3a8a', suit:'#1d4ed8', trim:'#f59e0b', acc:'#dc2626', eye:'#d97706', eye2:'#78350f', wpn:'mapae', expr:'noble_stern', concept:'조선 암행어사 갓과 망토를 두르고 마패를 치켜든 위엄 있는 감찰 고양이', guide:'근엄한 굵은 눈썹 · 금갈색 눈 · 턱수염 털 · 검은 전통 갓·갓끈 · 구리 마패' },
      { id:'mummy_nyang', name:'미라냥', tier:'rare', fur:'#e9dec8', fur2:'#b5a488', belly:'#f6efe2', cape:'#cfc2aa', suit:'#9f917a', trim:'#fde047', acc:'#dc2626', eye:'#fde047', eye2:'#ca8a04', wpn:'talisman', expr:'mummy_peek', concept:'온몸에 고대 붕대를 둘둘 감고 노란 눈을 번뜩이는 미라 고양이', guide:'붕대 틈새 짝눈 발광 황금 눈 · 이마 붉은 부적 · 흩날리는 붕대 끝자락' },
      { id:'thief_nyang', name:'도둑냥', tier:'rare', fur:'#232733', fur2:'#0b0d14', belly:'#475569', cape:'#15803d', suit:'#111827', trim:'#facc15', acc:'#22c55e', eye:'#a3e635', eye2:'#4d7c0f', wpn:'sack', expr:'sly_bandit', concept:'엽전 보따리를 어깨에 메고 능글맞게 웃는 괴도 흑묘', guide:'검은 도둑 안대 · 능글맞은 라임색 반눈 · 치켜올린 눈썹 · 엽전 보따리' },
      { id:'doggy_nyang', name:'개냥이', tier:'rare', fur:'#e3b784', fur2:'#a67038', belly:'#fff7ed', cape:'#ef4444', suit:'#92400e', trim:'#fde047', acc:'#f472b6', eye:'#3b2416', eye2:'#1c1008', wpn:'bone', expr:'puppy_joy', concept:'강아지 귀 후드를 쓰고 혀를 빼꼼 내민 초롱초롱 해맑은 개냥이', guide:'별빛 초롱초롱 강아지 눈 · 순한 둥근 눈썹 · 내민 분홍 혀 · 처진 강아지 귀' },
      { id:'pirate_nyang', name:'해적냥', tier:'rare', fur:'#df7728', fur2:'#9a430b', belly:'#ffedd5', cape:'#b91c1c', suit:'#1f2937', trim:'#facc15', acc:'#ef4444', eye:'#facc15', eye2:'#b45309', wpn:'cutlass', expr:'pirate_roar', concept:'생선뼈 선장 모자와 안대를 쓰고 호탕하게 웃는 거친 해적 고양이', guide:'검은 안대 · 호쾌한 황금 외눈 · 송곳니 호탕 웃음 · 생선뼈 모자 · 해적검' },
      // 영웅 7 (#7C3AED)
      { id:'shadow_nyang', name:'그림자냥', tier:'hero', fur:'#18181f', fur2:'#09090d', belly:'#2c2c38', cape:'#6d28d9', suit:'#1e1b4b', trim:'#c084fc', acc:'#e879f9', eye:'#f43f5e', eye2:'#9f1239', wpn:'dual_dagger', expr:'assassin_glare', concept:'어둠 속 연기처럼 스며드는 칠흑 그림자 쌍단검 암살 고양이', guide:'날카롭게 찢어진 진홍·자주 발광 눈 · 복면 마스크 · 쌍그림자 단검' },
      { id:'wind_nyang', name:'풍운냥', tier:'hero', fur:'#9aa8ba', fur2:'#5b6a7d', belly:'#eef2f6', cape:'#0891b2', suit:'#164e63', trim:'#e0f2fe', acc:'#22d3ee', eye:'#2dd4bf', eye2:'#0f766e', wpn:'katana', expr:'cool_ronin', concept:'기울여 쓴 대나무 삿갓 아래로 바람을 가르는 방랑 검객 고양이', guide:'여유로운 카리스마 반눈 · 입에 문 대나무 잎 · 대나무 삿갓 · 발도 일본도' },
      { id:'arcane_nyang', name:'비술냥', tier:'hero', fur:'#f3e4cd', fur2:'#5d3a21', belly:'#fff8ee', cape:'#7c3aed', suit:'#3b0764', trim:'#fde047', acc:'#ef4444', eye:'#38bdf8', eye2:'#1d4ed8', wpn:'talisman3', expr:'mystic_serene', concept:'부적 3장과 붉은 염주로 고대 비술을 펼치는 신비한 샴 주술사 고양이', guide:'샴 고양이 짙은 얼굴 마스크 · 신비로운 푸른 아몬드 눈 · 인술 손동작 · 부적 3장' },
      { id:'sphinx_nyang', name:'스핑크스냥', tier:'hero', fur:'#e9c6b0', fur2:'#ba8f76', belly:'#f8e6da', cape:'#1d4ed8', suit:'#1e3a8a', trim:'#facc15', acc:'#38bdf8', eye:'#facc15', eye2:'#a16207', wpn:'ankh', expr:'regal_eyeliner', concept:'황금 파라오 네메스 두건과 이집트 아이라인을 두른 고귀한 사막 고양이', guide:'이집트 윙 아이라인 · 도도한 금빛 눈 · 큰 뾰족 귀 · 파라오 두건 · 앙크 지팡이' },
      { id:'guardian_nyang', name:'수호냥', tier:'hero', fur:'#e2e8f0', fur2:'#8d9eb3', belly:'#ffffff', cape:'#1d4ed8', suit:'#334155', trim:'#facc15', acc:'#3b82f6', eye:'#38bdf8', eye2:'#1e40af', wpn:'shield', expr:'brave_knight', concept:'동양 경갑옷과 발바닥 문양 팔각 방패를 든 듬직한 천수각 수호 기사', guide:'굳건한 일자 영웅 눈썹 · 용맹한 청안 · 동양 갑옷 · 황금 발바닥 방패' },
      { id:'devil_nyang', name:'악마냥', tier:'hero', fur:'#4c1d95', fur2:'#270c54', belly:'#7c3aed', cape:'#991b1b', suit:'#1f1629', trim:'#f43f5e', acc:'#ef4444', eye:'#fb7185', eye2:'#be123c', wpn:'trident', expr:'wicked_fang', concept:'붉은 뿔과 박쥐 날개, 화살표 꼬리로 장난을 치는 소악마 고양이', guide:'세로 동공 진홍 악마 눈 · 뾰족한 악동 눈썹 · 쌍송곳니 · 박쥐 날개 · 삼지창' },
      { id:'angel_nyang', name:'천사냥', tier:'hero', fur:'#ffffff', fur2:'#dbeafe', belly:'#ffffff', cape:'#7dd3fc', suit:'#e0f2fe', trim:'#fde047', acc:'#38bdf8', eye:'#38bdf8', eye2:'#0284c7', wpn:'star_wand', expr:'gentle_angel', concept:'황금 광륜과 보송한 흰 깃털 날개를 달고 미소 짓는 순백 천사 고양이', guide:'긴 속눈썹 별빛 하늘 눈 · 온화한 미소 · 황금 광륜 · 흰 깃털 날개 · 별 지팡이' },
      // 전설 5 (#EAB308)
      { id:'white_tiger_nyang', name:'백호냥', tier:'legend', fur:'#f8fafc', fur2:'#cbd5e1', belly:'#ffffff', cape:'#dc2626', suit:'#1e293b', trim:'#facc15', acc:'#38bdf8', eye:'#facc15', eye2:'#b45309', wpn:'tiger_claw', expr:'fierce_roar', concept:'동양 신수 백호의 위엄과 청백 영기를 품은 포효하는 백호 대장군', guide:'이마 王 무늬 · 굵은 백호 눈썹 · 포효하는 송곳니 입 · 검은 호랑이 줄무늬 · 황금 견갑' },
      { id:'illusion_nyang', name:'환영냥', tier:'legend', fur:'#fce7f3', fur2:'#f472b6', belly:'#ffffff', cape:'#be185d', suit:'#831843', trim:'#fde047', acc:'#f43f5e', eye:'#facc15', eye2:'#a855f7', wpn:'fan', expr:'odd_allure', concept:'여우 가면과 황금 벚꽃 부채, 오드아이로 상대를 홀리는 환술 고양이', guide:'금·보라 오드아이 · 붉은 눈꼬리 화장 · 비스듬한 여우 가면 · 황금 벚꽃 부채' },
      { id:'chrono_nyang', name:'시공냥', tier:'legend', fur:'#1e3a8a', fur2:'#132252', belly:'#fef3c7', cape:'#0284c7', suit:'#0f172a', trim:'#fde047', acc:'#38bdf8', eye:'#38bdf8', eye2:'#facc15', wpn:'hourglass', expr:'clever_time', concept:'황금 모래시계·회전 시계 바늘·시간 포탈을 다루는 시간여행 고양이', guide:'총명한 시계문양 청금 눈 · 황동 고글 · 황금 모래시계 · 등 뒤 시계 바늘 포탈' },
      { id:'dracula_nyang', name:'드라쿨라냥', tier:'legend', fur:'#e2e8f0', fur2:'#94a3b8', belly:'#ffffff', cape:'#991b1b', suit:'#111827', trim:'#ef4444', acc:'#dc2626', eye:'#ef4444', eye2:'#7f1d1d', wpn:'vamp_rose', expr:'vamp_smirk', concept:'높은 깃 검붉은 백작 망토와 쌍송곳니를 지닌 고귀한 흡혈귀 고양이', guide:'고혹적인 반눈 진홍 눈 · 넘긴 검은 앞머리 · 쌍송곳니 · 높은 깃 망토 · 미니 박쥐' },
      { id:'phoenix_nyang', name:'불사조냥', tier:'legend', fur:'#fb923c', fur2:'#c2410c', belly:'#fef3c7', cape:'#dc2626', suit:'#7c2d12', trim:'#fde047', acc:'#f97316', eye:'#fde047', eye2:'#ea580c', wpn:'flame_blade', expr:'blazing_hero', concept:'타오르는 황금·주홍 깃털 날개를 활짝 펼친 영원한 불꽃 고양이', guide:'불타오르는 황금 눈 · 불꽃 눈썹 · 머리 위 불꽃 깃털 · 활짝 펼친 불꽃 날개' },
      // 신화 3 (#DC2626)
      { id:'primordial_nyang', name:'태초냥', tier:'mythic', fur:'#fffbeb', fur2:'#fcd34d', belly:'#ffffff', cape:'#f59e0b', suit:'#451a03', trim:'#fef08a', acc:'#fde047', eye:'#fde047', eye2:'#f59e0b', wpn:'divine_staff', expr:'divine_star', concept:'세상의 시작을 품은 최상위 신화 등급 창세 신성 고양이', guide:'별빛·성운 눈동자 · 신성한 황금 오라 · 태양·초승달 왕관 · 성운 문양 천의' },
      { id:'thunder_punish_nyang', name:'천벌냥', tier:'mythic', fur:'#27303f', fur2:'#0f172a', belly:'#64748b', cape:'#b91c1c', suit:'#0f172a', trim:'#facc15', acc:'#fde047', eye:'#fde047', eye2:'#f59e0b', wpn:'thunder_club', expr:'thunder_fury', concept:'등 뒤 뇌신 북 5개와 번개를 휘감고 천벌을 내리는 뇌신 대장군 고양이', guide:'전격 번뜩이는 황금 포효 눈 · 뇌신 북 5개 · 황금 뿔 투구 · 번개 철퇴·아크' },
      { id:'dimension_nyang', name:'차원이동냥', tier:'mythic', fur:'#1e1b4b', fur2:'#0c0a26', belly:'#3730a3', cape:'#6d28d9', suit:'#09081a', trim:'#f472b6', acc:'#38bdf8', eye:'#e879f9', eye2:'#38bdf8', wpn:'cosmos_orb', expr:'cosmic_gaze', concept:'시공간을 찢고 차원 균열 너머에서 등장하는 우주 망토 고양이', guide:'은하수 반짝이는 초월 눈 · 보라·적색 차원 균열 · 별자리 우주 망토 · 행성 링' },
    ];
    const getCat = (id) => CATS.find(c => c.id === id) || CATS[0];

    /* ============================================================================
       냥냥기사단급 고디테일 2D 고양이 영웅 일러스트 엔진 (160x160 viewBox)
       - 졸라맨·도장찍기 완전 탈피: 25종 전원 고유 눈매·눈썹·입·수염·볼털·귀솜털
       - 2.5등신 영웅 고양이 프로포션: 풍성한 꼬리 + 튼튼한 고양이 다리/부츠 + 귀엽고 역동적인 앞발
       - 3톤 셀 셰이딩 + 금속/보석 하이라이트 + 선명한 2D 잉크 외곽선
       - assets/images/cats/<id>.jpg|.png 실사 2D 일러스트가 있으면 자동 우선 로드!
       ============================================================================ */
    let _svgUid = 0;

    function nyangKnightSvg(catObj, size = 156, headshot = false) {
      const c = typeof catObj === 'string' ? getCat(catObj) : catObj;
      const id = c.id;
      const u = `ny${++_svgUid}_`;
      const crouch = id === 'timid_nyang';
      const dy = crouch ? 14 : 0;
      const vb = headshot ? '18 6 124 114' : '0 0 160 160';

      // 공통 그라데이션 & 광택 정의
      const defs = `<defs>
        <linearGradient id="${u}fur" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stop-color="${c.fur}"/>
          <stop offset="72%" stop-color="${c.fur}"/>
          <stop offset="100%" stop-color="${c.fur2}"/>
        </linearGradient>
        <linearGradient id="${u}suit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c.suit}"/>
          <stop offset="100%" stop-color="#0b0f1c"/>
        </linearGradient>
        <linearGradient id="${u}cape" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stop-color="${c.cape}"/>
          <stop offset="100%" stop-color="#111827"/>
        </linearGradient>
        <linearGradient id="${u}eye" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c.eye2}"/>
          <stop offset="55%" stop-color="${c.eye}"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
        <linearGradient id="${u}blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="48%" stop-color="#cbd5e1"/>
          <stop offset="52%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <linearGradient id="${u}gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <radialGradient id="${u}cosmos" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#7c3aed"/>
          <stop offset="55%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#090717"/>
        </radialGradient>
      </defs>`;

      // 1) 등 뒤 이펙트 & 날개 & 망토 레이어
      let backLayer = '';
      if (id === 'primordial_nyang') {
        backLayer += `
          <circle cx="80" cy="76" r="68" fill="rgba(254,240,138,0.26)"/>
          <circle cx="80" cy="76" r="58" fill="none" stroke="#fef08a" stroke-width="3.5" stroke-dasharray="10 6"/>
          <circle cx="80" cy="76" r="48" fill="none" stroke="#f59e0b" stroke-width="2" opacity="0.8"/>
          <path d="M12 102 Q42 52 80 76 Q118 100 148 56" fill="none" stroke="url(#${u}gold)" stroke-width="9" stroke-linecap="round" opacity="0.9"/>
          <path d="M12 102 Q42 52 80 76 Q118 100 148 56" fill="none" stroke="#fffbeb" stroke-width="3" stroke-linecap="round"/>
          <path d="M22 24 L25 32 L33 35 L25 38 L22 46 L19 38 L11 35 L19 32 Z" fill="#fff"/>
          <path d="M136 22 L139 30 L147 33 L139 36 L136 44 L133 36 L125 33 L133 30 Z" fill="#fef08a"/>`;
      } else if (id === 'dimension_nyang') {
        backLayer += `
          <polygon points="14,18 48,46 18,128 144,122 114,58 146,14 92,36" fill="url(#${u}cosmos)" stroke="#f472b6" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="24,28 52,52 30,118 132,112 106,60 134,26 90,44" fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.8"/>
          <path d="M20 82 Q80 146 140 82 L132 138 Q80 150 28 138 Z" fill="url(#${u}cosmos)" stroke="#141722" stroke-width="3.5"/>
          <circle cx="44" cy="112" r="2.6" fill="#fde047"/><circle cx="114" cy="108" r="2.8" fill="#fff"/><circle cx="80" cy="126" r="2.2" fill="#38bdf8"/>
          <line x1="44" y1="112" x2="80" y2="126" stroke="#c084fc" stroke-width="1.2" opacity="0.7"/>
          <line x1="80" y1="126" x2="114" y2="108" stroke="#c084fc" stroke-width="1.2" opacity="0.7"/>
          <ellipse cx="132" cy="34" rx="16" ry="5.5" fill="none" stroke="#38bdf8" stroke-width="3" transform="rotate(-22 132 34)"/>
          <circle cx="132" cy="34" r="6" fill="#f472b6" stroke="#141722" stroke-width="2"/>`;
      } else if (id === 'thunder_punish_nyang') {
        const drums = [[22,52],[42,22],[80,14],[118,22],[138,52]];
        backLayer += `
          <circle cx="80" cy="66" r="56" fill="none" stroke="#facc15" stroke-width="3.5"/>
          ${drums.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#b91c1c" stroke="#141722" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6.5" fill="#fef08a" stroke="#78350f" stroke-width="1.5"/><path d="M${x-2} ${y-2} Q${x+3} ${y} ${x} ${y+3}" stroke="#141722" stroke-width="2" fill="none"/>`).join('')}
          <polyline points="8,88 26,70 20,92 38,76" fill="none" stroke="#fef08a" stroke-width="4" stroke-linejoin="round"/>
          <polyline points="150,74 132,90 140,104 122,118" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linejoin="round"/>`;
      } else if (id === 'chrono_nyang') {
        backLayer += `
          <circle cx="80" cy="76" r="58" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="4.5"/>
          <circle cx="80" cy="76" r="46" fill="none" stroke="url(#${u}gold)" stroke-width="3" stroke-dasharray="6 6"/>
          <line x1="80" y1="76" x2="80" y2="24" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="80" y1="76" x2="122" y2="62" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="80" cy="76" r="6" fill="#fde047" stroke="#141722" stroke-width="2"/>`;
      } else if (id === 'phoenix_nyang') {
        backLayer += `
          <path d="M58 92 C14 48 6 72 18 96 C8 106 24 122 56 106 Z" fill="#dc2626" stroke="#141722" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M56 94 C24 64 20 82 28 98 C24 106 36 112 56 102 Z" fill="#f97316"/>
          <path d="M54 96 C34 78 32 90 42 102 Z" fill="#fde047"/>
          <path d="M102 92 C146 48 154 72 142 96 C152 106 136 122 104 106 Z" fill="#dc2626" stroke="#141722" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M104 94 C136 64 140 82 132 98 C136 106 124 112 104 102 Z" fill="#f97316"/>
          <path d="M106 96 C126 78 128 90 118 102 Z" fill="#fde047"/>`;
      } else if (id === 'angel_nyang') {
        backLayer += `
          <path d="M58 94 C16 56 10 88 26 102 C18 112 34 122 58 108 Z" fill="#ffffff" stroke="#141722" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M56 96 C28 74 26 94 46 104" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M102 94 C144 56 150 88 134 102 C142 112 126 122 102 108 Z" fill="#ffffff" stroke="#141722" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M104 96 C132 74 134 94 114 104" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/>`;
      } else if (id === 'devil_nyang') {
        backLayer += `
          <path d="M58 94 L12 56 L22 92 L34 86 L42 102 L58 104 Z" fill="#4c1d95" stroke="#141722" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M102 94 L148 56 L138 92 L126 86 L118 102 L102 104 Z" fill="#4c1d95" stroke="#141722" stroke-width="3.5" stroke-linejoin="round"/>`;
      } else if (id === 'dracula_nyang') {
        backLayer += `
          <path d="M26 52 L42 138 L118 138 L134 52 L102 76 L80 68 L58 76 Z" fill="#111827" stroke="#141722" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M34 58 L48 130 L112 130 L126 58 L100 80 L80 74 L60 80 Z" fill="#991b1b"/>
          <path d="M18 32 Q26 24 30 32 Q34 24 42 32 L30 38 Z" fill="#141722"/>
          <path d="M122 24 Q128 18 132 24 Q136 18 142 24 L132 30 Z" fill="#141722"/>`;
      } else if (id === 'white_tiger_nyang') {
        backLayer += `
          <circle cx="80" cy="86" r="54" fill="rgba(56,189,248,0.18)"/>
          <path d="M22 108 Q16 74 42 56" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
          <path d="M138 108 Q144 74 118 56" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`;
      } else if (id === 'thief_nyang') {
        backLayer += `
          <g transform="translate(114,96)">
            <ellipse cx="0" cy="0" rx="26" ry="24" fill="#15803d" stroke="#141722" stroke-width="3.5"/>
            <path d="M-12 -8 Q-4 -16 4 -8 M-8 8 Q0 0 10 8" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="-6" cy="-22" r="7" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.5"/>
            <rect x="-8" y="-24" width="4" height="4" fill="#78350f"/>
            <circle cx="8" cy="-19" r="6" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.5"/>
          </g>`;
      }

      // 풍성한 고양이 꼬리 (25종 캐릭터별 개성 꼬리!)
      let tailLayer = '';
      if (!headshot) {
        if (id === 'devil_nyang') {
          tailLayer = `<path d="M52 126 Q18 122 22 96" fill="none" stroke="#4c1d95" stroke-width="6.5" stroke-linecap="round"/><path d="M52 126 Q18 122 22 96" fill="none" stroke="#141722" stroke-width="2.2" stroke-linecap="round"/><polygon points="22,86 14,100 30,98" fill="#ef4444" stroke="#141722" stroke-width="2.5"/>`;
        } else if (crouch) {
          tailLayer = `<path d="M56 134 Q36 138 42 124" fill="none" stroke="#141722" stroke-width="11" stroke-linecap="round"/><path d="M56 134 Q36 138 42 124" fill="none" stroke="${c.fur}" stroke-width="6" stroke-linecap="round"/>`;
        } else {
          const tailCol = id === 'phoenix_nyang' ? '#f97316' : (id === 'dimension_nyang' ? '#4c1d95' : c.fur);
          tailLayer = `
            <path d="M54 124 C24 128 16 102 28 88 C36 80 42 94 34 104 C28 112 38 118 56 116" fill="none" stroke="#141722" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M54 124 C24 128 16 102 28 88 C36 80 42 94 34 104 C28 112 38 118 56 116" fill="none" stroke="${tailCol}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="28" cy="89" r="4" fill="${c.belly}"/>`;
        }
      }

      // 휘날리는 망토 / 머플러 끝자락
      const capeLayer = (!headshot && !['dracula_nyang','dimension_nyang','timid_nyang'].includes(id)) ? `
        <path d="M52 ${92+dy} Q26 ${108+dy} 18 ${128+dy} Q38 ${134+dy} 56 ${122+dy} Z" fill="url(#${u}cape)" stroke="#141722" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M108 ${92+dy} Q128 ${106+dy} 136 ${124+dy} Q118 ${130+dy} 104 ${118+dy} Z" fill="url(#${u}cape)" stroke="#141722" stroke-width="3.4" stroke-linejoin="round"/>` : '';

      // 2) 튼튼한 고양이 다리 & 발바닥 부츠 (졸라맨 발 완전 삭제!)
      const legsLayer = !headshot ? (crouch ? `
        <ellipse cx="64" cy="140" rx="14" ry="8" fill="${c.fur}" stroke="#141722" stroke-width="3.2"/>
        <ellipse cx="96" cy="140" rx="14" ry="8" fill="${c.fur}" stroke="#141722" stroke-width="3.2"/>
        <line x1="60" y1="142" x2="60" y2="146" stroke="#141722" stroke-width="2"/><line x1="66" y1="142" x2="66" y2="146" stroke="#141722" stroke-width="2"/>
        <line x1="94" y1="142" x2="94" y2="146" stroke="#141722" stroke-width="2"/><line x1="100" y1="142" x2="100" y2="146" stroke="#141722" stroke-width="2"/>` : `
        <!-- 왼쪽 다리 & 고양이 발 -->
        <path d="M58 124 L52 142 Q50 148 58 148 L70 148 Q75 148 74 140 L72 124 Z" fill="${c.suit}" stroke="#141722" stroke-width="3.4" stroke-linejoin="round"/>
        <ellipse cx="60" cy="146" rx="11" ry="6.5" fill="${c.belly}" stroke="#141722" stroke-width="3"/>
        <line x1="56" y1="145" x2="56" y2="150" stroke="#141722" stroke-width="2"/><line x1="62" y1="145" x2="62" y2="150" stroke="#141722" stroke-width="2"/>
        <!-- 오른쪽 다리 & 고양이 발 -->
        <path d="M88 124 L86 140 Q85 148 92 148 L104 148 Q110 148 108 142 L102 124 Z" fill="${c.suit}" stroke="#141722" stroke-width="3.4" stroke-linejoin="round"/>
        <ellipse cx="100" cy="146" rx="11" ry="6.5" fill="${c.belly}" stroke="#141722" stroke-width="3"/>
        <line x1="98" y1="145" x2="98" y2="150" stroke="#141722" stroke-width="2"/><line x1="104" y1="145" x2="104" y2="150" stroke="#141722" stroke-width="2"/>`) : '';

      // 3) 입체 의상·갑옷 몸통 (견갑, 도포 깃, 허리띠, 발바닥 버클!)
      const hasArmor = ['guardian_nyang','white_tiger_nyang','thunder_punish_nyang','ninja_nyang','primordial_nyang'].includes(id);
      const bodyLayer = `
        <path d="M48 ${90+dy} Q80 ${84+dy} 112 ${90+dy} L116 ${crouch?136:132} Q80 ${crouch?142:138} 44 ${crouch?136:132} Z" fill="url(#${u}suit)" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- 앞섶 V자 여밈 / 흉갑 -->
        <path d="M62 ${90+dy} L80 ${112+dy} L98 ${90+dy}" fill="${id==='foodie_nyang'?'#fde047':c.belly}" stroke="#141722" stroke-width="3" stroke-linejoin="round"/>
        <!-- 허리띠 & 발바닥 황금 버클 -->
        <rect x="46" y="${110+dy}" width="68" height="10" rx="4" fill="${c.acc}" stroke="#141722" stroke-width="2.8"/>
        <rect x="72" y="${108+dy}" width="16" height="14" rx="4" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.6"/>
        <circle cx="80" cy="${115+dy}" r="2.8" fill="#78350f"/>
        <!-- 앞자락 치맛단 -->
        <path d="M68 ${120+dy} L80 ${134+dy} L92 ${120+dy} Z" fill="${c.cape}" stroke="${c.trim}" stroke-width="2.4" stroke-linejoin="round"/>
        ${hasArmor ? `
          <!-- 영웅 견갑 (어깨 갑옷) -->
          <path d="M38 ${94+dy} Q46 ${80+dy} 60 ${90+dy} L54 ${104+dy} Q42 ${104+dy} 38 ${94+dy} Z" fill="url(#${u}gold)" stroke="#141722" stroke-width="3"/>
          <path d="M122 ${94+dy} Q114 ${80+dy} 100 ${90+dy} L106 ${104+dy} Q118 ${104+dy} 122 ${94+dy} Z" fill="url(#${u}gold)" stroke="#141722" stroke-width="3"/>` : ''}
        <!-- 목 머플러 / 염주 / 넥리본 -->
        ${id === 'arcane_nyang' ? [60,68,76,84,92,100].map(x=>`<circle cx="${x}" cy="${92+dy + Math.abs(x-80)*0.12}" r="4.5" fill="#dc2626" stroke="#141722" stroke-width="2"/>`).join('') :
          id === 'sphinx_nyang' ? `<path d="M54 90 Q80 108 106 90 L102 102 Q80 118 58 102 Z" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.5"/>` :
          `<path d="M52 ${88+dy} Q80 ${98+dy} 108 ${88+dy} L104 ${98+dy} Q80 ${108+dy} 56 ${98+dy} Z" fill="${c.acc}" stroke="#141722" stroke-width="2.8"/>`}`;

      // 4) 복슬복슬한 귀 + 볼털이 살아있는 고양이 두상!
      let ears = '';
      if (id === 'doggy_nyang') {
        ears = `
          <path d="M40 48 Q16 54 20 88 Q28 96 42 78 Z" fill="#92400e" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M120 48 Q144 54 140 88 Q132 96 118 78 Z" fill="#92400e" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>`;
      } else {
        const earTop = crouch ? 8 + dy : (id === 'sphinx_nyang' ? 6 : 16);
        const earOut = id === 'sphinx_nyang' ? 24 : 32;
        const notch = id === 'alley_nyang' ? `L44 ${earTop+12} L38 ${earTop+16}` : '';
        ears = `
          <!-- 왼쪽 귀 + 귀 솜털 -->
          <path d="M42 ${54+dy} L${earOut} ${earTop} ${notch} Q48 ${earTop+2} 66 ${36+dy} Z" fill="url(#${u}fur)" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M46 ${50+dy} L${earOut+8} ${earTop+10} L60 ${39+dy} Z" fill="#fda4af"/>
          <path d="M44 ${48+dy} L50 ${42+dy} L48 ${48+dy} L55 ${44+dy}" fill="none" stroke="${c.belly}" stroke-width="3.2" stroke-linecap="round"/>
          <!-- 오른쪽 귀 + 귀 솜털 -->
          <path d="M118 ${54+dy} L${160-earOut} ${earTop} Q112 ${earTop+2} 94 ${36+dy} Z" fill="url(#${u}fur)" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M114 ${50+dy} L${152-earOut} ${earTop+10} L100 ${39+dy} Z" fill="#fda4af"/>
          <path d="M116 ${48+dy} L110 ${42+dy} L112 ${48+dy} L105 ${44+dy}" fill="none" stroke="${c.belly}" stroke-width="3.2" stroke-linecap="round"/>`;
      }

      // 복슬복슬 볼털이 삐죽 나온 유기적 고양이 얼굴 실루엣 (네모 박스 탈피!)
      const headPath = `M42 ${44+dy} C48 ${28+dy} 112 ${28+dy} 118 ${44+dy} C124 ${54+dy} 126 ${60+dy} 131 ${66+dy} L123 ${71+dy} L129 ${78+dy} C122 ${86+dy} 106 ${94+dy} 80 ${94+dy} C54 ${94+dy} 38 ${86+dy} 31 ${78+dy} L37 ${71+dy} L29 ${66+dy} C34 ${60+dy} 36 ${54+dy} 42 ${44+dy} Z`;

      // 고양이 품종별 고유 털 패턴
      let furPattern = '';
      if (['ninja_nyang','alley_nyang','pirate_nyang'].includes(id)) {
        furPattern = `
          <path d="M72 ${33+dy} L74 ${44+dy} M80 ${32+dy} L80 ${46+dy} M88 ${33+dy} L86 ${44+dy}" stroke="${c.fur2}" stroke-width="4" stroke-linecap="round"/>
          <path d="M35 ${64+dy} L48 ${66+dy} M36 ${72+dy} L47 ${72+dy} M125 ${64+dy} L112 ${66+dy} M124 ${72+dy} L113 ${72+dy}" stroke="${c.fur2}" stroke-width="3.6" stroke-linecap="round"/>`;
      } else if (id === 'white_tiger_nyang') {
        furPattern = `
          <path d="M68 35 H92 M80 35 V47 M71 41 H89 M68 47 H92" stroke="#141722" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M34 62 L50 66 M34 72 L48 73 M126 62 L110 66 M126 72 L112 73" stroke="#141722" stroke-width="4.2" stroke-linecap="round"/>`;
      } else if (id === 'foodie_nyang') {
        furPattern = `<path d="M40 46 Q56 34 68 46 Q58 58 40 54 Z" fill="#b45309" opacity="0.85"/><path d="M96 38 Q114 40 120 56 Q104 58 96 46 Z" fill="#451a03" opacity="0.75"/>`;
      } else if (id === 'swift_nyang') {
        furPattern = `<path d="M38 66 Q58 56 80 68 Q102 56 122 66 L118 82 Q80 94 42 82 Z" fill="#ffffff"/>`;
      } else if (id === 'arcane_nyang') {
        furPattern = `<ellipse cx="80" cy="64" rx="28" ry="18" fill="#5d3a21" opacity="0.88"/>`;
      } else if (id === 'dimension_nyang') {
        furPattern = `<circle cx="48" cy="48" r="1.8" fill="#fde047"/><circle cx="112" cy="46" r="2" fill="#38bdf8"/><circle cx="106" cy="76" r="1.5" fill="#f472b6"/><circle cx="52" cy="76" r="1.6" fill="#fff"/>`;
      }

      const headLayer = `
        ${ears}
        <path d="${headPath}" fill="url(#${u}fur)" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- 입체 하관 밝은 털 배색 -->
        ${id !== 'arcane_nyang' && id !== 'shadow_nyang' && id !== 'dimension_nyang' ? `
          <path d="M40 ${68+dy} Q60 ${56+dy} 80 ${64+dy} Q100 ${56+dy} 120 ${68+dy} C116 ${84+dy} 102 ${92+dy} 80 ${92+dy} C58 ${92+dy} 44 ${84+dy} 40 ${68+dy} Z" fill="${c.belly}" opacity="0.92"/>` : ''}
        ${furPattern}
        <path d="${headPath}" fill="none" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>`;

      // 5) 25종 캐릭터 완전 차별화 표정 엔진 (눈매 + 홍채 그라데이션 + 눈썹 + 코 + 입 + 수염 + 볼터치!)
      function makeAnimeEye(cx, cy, style, colGrad, slit = false, star = false) {
        if (style === 'fierce') {
          return `
            <path d="M${cx-12} ${cy-4} Q${cx} ${cy-10} ${cx+12} ${cy-2} Q${cx+10} ${cy+10} ${cx} ${cy+10} Q${cx-10} ${cy+10} ${cx-12} ${cy-4} Z" fill="#ffffff" stroke="#141722" stroke-width="2.6"/>
            <ellipse cx="${cx}" cy="${cy+1}" rx="6.8" ry="8" fill="url(#${colGrad})"/>
            <ellipse cx="${cx}" cy="${cy+1}" rx="${slit?2.2:3.6}" ry="${slit?6.8:4.8}" fill="#141722"/>
            <circle cx="${cx-2.5}" cy="${cy-2.5}" r="2.6" fill="#ffffff"/><circle cx="${cx+2.5}" cy="${cy+3.5}" r="1.3" fill="#ffffff"/>
            <path d="M${cx-13} ${cy-5} Q${cx} ${cy-11} ${cx+13} ${cy-2}" fill="none" stroke="#141722" stroke-width="3.8" stroke-linecap="round"/>`;
        } else if (style === 'big_cute') {
          return `
            <ellipse cx="${cx}" cy="${cy}" rx="10.5" ry="11.5" fill="#ffffff" stroke="#141722" stroke-width="2.6"/>
            <ellipse cx="${cx}" cy="${cy+1}" rx="7.8" ry="9" fill="url(#${colGrad})"/>
            <circle cx="${cx}" cy="${cy+1.5}" r="4.4" fill="#141722"/>
            <circle cx="${cx-3}" cy="${cy-3}" r="3.2" fill="#ffffff"/><circle cx="${cx+3}" cy="${cy+4}" r="1.6" fill="#ffffff"/>
            ${star ? `<path d="M${cx} ${cy-4} L${cx+1.5} ${cy-1} L${cx+4.5} ${cy} L${cx+1.5} ${cy+1} L${cx} ${cy+4} L${cx-1.5} ${cy+1} L${cx-4.5} ${cy} L${cx-1.5} ${cy-1} Z" fill="#fef08a"/>` : ''}
            <path d="M${cx-11} ${cy-4} Q${cx} ${cy-13} ${cx+11} ${cy-4}" fill="none" stroke="#141722" stroke-width="3.4" stroke-linecap="round"/>`;
        } else if (style === 'half_cool') {
          return `
            <path d="M${cx-12} ${cy-2} L${cx+12} ${cy-2} Q${cx+10} ${cy+9} ${cx} ${cy+9} Q${cx-10} ${cy+9} ${cx-12} ${cy-2} Z" fill="#ffffff" stroke="#141722" stroke-width="2.5"/>
            <ellipse cx="${cx}" cy="${cy+2.5}" rx="6.2" ry="6" fill="url(#${colGrad})"/>
            <circle cx="${cx}" cy="${cy+2.5}" r="${slit?2:3.2}" fill="#141722"/>
            <circle cx="${cx-2}" cy="${cy+0.5}" r="2" fill="#ffffff"/>
            <line x1="${cx-13}" y1="${cy-2}" x2="${cx+13}" y2="${cy-2}" stroke="#141722" stroke-width="4" stroke-linecap="round"/>`;
        } else if (style === 'sharp_slit') {
          return `
            <polygon points="${cx-13},${cy-4} ${cx+12},${cy+1} ${cx+8},${cy+8} ${cx-9},${cy+6}" fill="url(#${colGrad})" stroke="#141722" stroke-width="2.6" stroke-linejoin="round"/>
            <ellipse cx="${cx}" cy="${cy+2}" rx="2" ry="5" fill="#141722"/>
            <circle cx="${cx-3}" cy="${cy}" r="1.8" fill="#ffffff"/>`;
        }
        return '';
      }

      const nose = `<polygon points="76,${69+dy} 84,${69+dy} 80,${74+dy}" fill="#fb7185" stroke="#141722" stroke-width="1.8" stroke-linejoin="round"/>`;
      let faceLayer = '';

      switch (c.expr) {
        case 'heroic_grin': // 닌자냥: 굵은 전사 눈썹 + 큰 에메랄드 눈 + 송곳니 환한 미소
          faceLayer = `
            ${makeAnimeEye(60, 61, 'big_cute', `${u}eye`)}
            ${makeAnimeEye(100, 61, 'big_cute', `${u}eye`)}
            <path d="M46 47 Q58 43 72 52 L68 56 Q56 50 45 53 Z" fill="#9a3412" stroke="#141722" stroke-width="2.2"/>
            <path d="M114 47 Q102 43 88 52 L92 56 Q104 50 115 53 Z" fill="#9a3412" stroke="#141722" stroke-width="2.2"/>
            ${nose}
            <path d="M70 76 Q80 90 90 76 Q80 78 70 76 Z" fill="#be123c" stroke="#141722" stroke-width="2.4"/>
            <ellipse cx="80" cy="83" rx="5.5" ry="3.5" fill="#fb7185"/>
            <polygon points="73,77 76,82 78,77" fill="#fff"/><polygon points="82,77 84,82 87,77" fill="#fff"/>`;
          break;
        case 'cocky_smirk': // 골목냥: 치켜올린 터프 눈썹 + 한쪽 썩소 + 콧등 반창고
          faceLayer = `
            ${makeAnimeEye(60, 61, 'fierce', `${u}eye`)}
            ${makeAnimeEye(100, 61, 'half_cool', `${u}eye`)}
            <path d="M46 50 Q58 45 71 53" fill="none" stroke="#141722" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M89 49 Q102 42 114 48" fill="none" stroke="#141722" stroke-width="4.2" stroke-linecap="round"/>
            ${nose}
            <path d="M70 79 Q82 83 94 74" fill="none" stroke="#141722" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="87,77 90,82 92,75" fill="#fff" stroke="#141722" stroke-width="1.4"/>
            <rect x="65" y="62" width="30" height="9" rx="3" fill="#ffffff" stroke="#141722" stroke-width="2.4" transform="rotate(-7 80 66)"/>
            <line x1="76" y1="63" x2="76" y2="70" stroke="#cbd5e1" stroke-width="2"/><line x1="84" y1="63" x2="84" y2="70" stroke="#cbd5e1" stroke-width="2"/>`;
          break;
        case 'sharp_focus': // 날쌘냥: 매서운 스피드 눈매 + 굳게 다문 입
          faceLayer = `
            ${makeAnimeEye(60, 61, 'sharp_slit', `${u}eye`)}
            <g transform="translate(160,0) scale(-1,1)">${makeAnimeEye(60, 61, 'sharp_slit', `${u}eye`)}</g>
            <path d="M46 49 L72 56 M114 49 L88 56" stroke="#141722" stroke-width="4" stroke-linecap="round"/>
            ${nose}
            <path d="M72 79 Q80 76 88 79" fill="none" stroke="#141722" stroke-width="3" stroke-linecap="round"/>`;
          break;
        case 'happy_eat': // 먹보냥: 행복한 초승달 눈웃음 + 발그레 볼 + 입가 밥풀
          faceLayer = `
            <path d="M48 63 Q60 49 72 63" fill="none" stroke="#141722" stroke-width="4.4" stroke-linecap="round"/>
            <path d="M88 63 Q100 49 112 63" fill="none" stroke="#141722" stroke-width="4.4" stroke-linecap="round"/>
            <path d="M52 48 Q60 44 68 48 M92 48 Q100 44 108 48" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="47" cy="72" rx="7" ry="4.5" fill="#fb7185" opacity="0.55"/>
            <ellipse cx="113" cy="72" rx="7" ry="4.5" fill="#fb7185" opacity="0.55"/>
            ${nose}
            <path d="M68 77 Q74 84 80 77 Q86 84 92 77" fill="none" stroke="#141722" stroke-width="3.2" stroke-linecap="round"/>
            <ellipse cx="94" cy="80" rx="3.2" ry="2" fill="#ffffff" stroke="#141722" stroke-width="1.6" transform="rotate(20 94 80)"/>`;
          break;
        case 'timid_shut': // 쫄보냥: 꼭 감은 >< 눈 + 팔자 걱정 눈썹 + 떨리는 입 + 큰 식은땀
          faceLayer = `
            <polyline points="48,${56+dy} 66,${63+dy} 48,${70+dy}" fill="none" stroke="#141722" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="112,${56+dy} 94,${63+dy} 112,${70+dy}" fill="none" stroke="#141722" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M48 ${49+dy} Q58 ${48+dy} 68 ${43+dy}" fill="none" stroke="#78716c" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M112 ${49+dy} Q102 ${48+dy} 92 ${43+dy}" fill="none" stroke="#78716c" stroke-width="3.2" stroke-linecap="round"/>
            ${nose}
            <path d="M70 ${80+dy} Q75 ${76+dy} 80 ${80+dy} Q85 ${76+dy} 90 ${80+dy}" fill="none" stroke="#141722" stroke-width="3" stroke-linecap="round"/>
            <path d="M126 ${36+dy} Q136 ${50+dy} 126 ${56+dy} Q116 ${50+dy} 126 ${36+dy} Z" fill="#38bdf8" stroke="#141722" stroke-width="2.6"/>
            <circle cx="123" cy="${49+dy}" r="2" fill="#ffffff"/>`;
          break;
        case 'noble_stern': // 암행냥: 이순신·세종대왕 냥이풍 근엄한 눈썹 + 금빛 눈 + 짧은 턱수염 털!
          faceLayer = `
            ${makeAnimeEye(60, 61, 'fierce', `${u}eye`)}
            ${makeAnimeEye(100, 61, 'fierce', `${u}eye`)}
            <path d="M44 48 Q58 44 73 53 L70 57 Q56 51 44 54 Z" fill="#475569" stroke="#141722" stroke-width="2.2"/>
            <path d="M116 48 Q102 44 87 53 L90 57 Q104 51 116 54 Z" fill="#475569" stroke="#141722" stroke-width="2.2"/>
            ${nose}
            <path d="M72 78 Q80 75 88 78" fill="none" stroke="#141722" stroke-width="3" stroke-linecap="round"/>
            <path d="M72 84 Q80 98 88 84 Q80 88 72 84 Z" fill="#cbd5e1" stroke="#141722" stroke-width="2.4"/>`;
          break;
        case 'mummy_peek': // 미라냥: 붕대 틈새 짝눈 황금 발광 눈
          faceLayer = `
            <path d="M36 52 L124 58 L122 72 L38 68 Z" fill="#1c1917"/>
            <circle cx="60" cy="62" r="8" fill="#fde047" stroke="#141722" stroke-width="2"/>
            <circle cx="60" cy="62" r="3" fill="#141722"/><circle cx="58" cy="59" r="2" fill="#fff"/>
            <ellipse cx="100" cy="63" rx="8" ry="4.5" fill="#fde047" stroke="#141722" stroke-width="2"/>
            <circle cx="100" cy="63" r="2.2" fill="#141722"/>
            <path d="M34 45 L126 52 M36 74 L124 68 M40 84 L120 80" stroke="#a89f91" stroke-width="6" stroke-linecap="round"/>
            <path d="M34 45 L126 52 M36 74 L124 68" stroke="#141722" stroke-width="1.6"/>`;
          break;
        case 'sly_bandit': // 도둑냥: 검은 안대 + 능글맞은 라임색 반눈 + 치켜올린 눈썹
          faceLayer = `
            <path d="M38 52 Q80 46 122 52 L118 70 Q98 73 80 65 Q62 73 42 70 Z" fill="#0f172a" stroke="#141722" stroke-width="2.8"/>
            ${makeAnimeEye(60, 61, 'half_cool', `${u}eye`, true)}
            ${makeAnimeEye(100, 61, 'half_cool', `${u}eye`, true)}
            <path d="M46 47 L72 52 M88 49 Q102 42 115 47" fill="none" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>
            ${nose}
            <path d="M70 79 Q82 85 95 75" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>`;
          break;
        case 'puppy_joy': // 개냥이: 초롱초롱 별빛 눈 + 둥근 순한 눈썹 + 내민 분홍 혀
          faceLayer = `
            ${makeAnimeEye(60, 61, 'big_cute', `${u}eye`, false, true)}
            ${makeAnimeEye(100, 61, 'big_cute', `${u}eye`, false, true)}
            <path d="M50 46 Q60 41 69 46 M91 46 Q100 41 110 46" fill="none" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
            <ellipse cx="46" cy="72" rx="6" ry="3.8" fill="#fb7185" opacity="0.5"/>
            <ellipse cx="114" cy="72" rx="6" ry="3.8" fill="#fb7185" opacity="0.5"/>
            ${nose}
            <path d="M69 75 Q74 82 80 76 Q86 82 91 75" fill="none" stroke="#141722" stroke-width="3" stroke-linecap="round"/>
            <path d="M74 79 Q80 94 86 79 Z" fill="#f472b6" stroke="#141722" stroke-width="2.4"/>
            <line x1="80" y1="80" x2="80" y2="87" stroke="#be185d" stroke-width="1.6"/>`;
          break;
        case 'pirate_roar': // 해적냥: 왼쪽 검은 안대 + 호탕한 금빛 외눈 + 송곳니 호쾌 웃음
          faceLayer = `
            ${makeAnimeEye(100, 61, 'fierce', `${u}eye`)}
            <line x1="36" y1="45" x2="114" y2="74" stroke="#141722" stroke-width="4.5"/>
            <ellipse cx="60" cy="61" rx="13" ry="11" fill="#141722" stroke="#475569" stroke-width="2"/>
            <path d="M88 51 Q102 44 116 50" fill="none" stroke="#7c2d12" stroke-width="4.5" stroke-linecap="round"/>
            ${nose}
            <path d="M67 76 Q80 91 95 75 Q80 78 67 76 Z" fill="#991b1b" stroke="#141722" stroke-width="2.6"/>
            <polygon points="71,77 74,83 77,77" fill="#fff"/><polygon points="85,77 88,83 91,77" fill="#fff"/>`;
          break;
        case 'assassin_glare': // 그림자냥: 날카로운 발광 진홍 눈 + 닌자 하관 복면 마스크
          faceLayer = `
            ${makeAnimeEye(60, 59, 'sharp_slit', `${u}eye`)}
            <g transform="translate(160,0) scale(-1,1)">${makeAnimeEye(60, 59, 'sharp_slit', `${u}eye`)}</g>
            <path d="M38 69 Q80 62 122 69 L116 86 Q80 96 44 86 Z" fill="#1e1b4b" stroke="#c084fc" stroke-width="2.4"/>
            <path d="M56 76 Q80 82 104 76" fill="none" stroke="#6d28d9" stroke-width="2.2"/>`;
          break;
        case 'cool_ronin': // 풍운냥: 여유로운 카리스마 반눈 + 입에 문 대나무 잎
          faceLayer = `
            ${makeAnimeEye(60, 62, 'half_cool', `${u}eye`)}
            ${makeAnimeEye(100, 62, 'half_cool', `${u}eye`)}
            <path d="M46 53 L72 56 M114 53 L88 56" stroke="#334155" stroke-width="3.6" stroke-linecap="round"/>
            ${nose}
            <path d="M72 79 Q80 81 88 77" fill="none" stroke="#141722" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M86 78 Q104 82 114 90 Q100 88 86 78 Z" fill="#22c55e" stroke="#141722" stroke-width="2"/>`;
          break;
        case 'mystic_serene': // 비술냥: 신비로운 사파이어 아몬드 눈 + 고요한 미소
          faceLayer = `
            ${makeAnimeEye(60, 61, 'big_cute', `${u}eye`, false, true)}
            ${makeAnimeEye(100, 61, 'big_cute', `${u}eye`, false, true)}
            <path d="M49 48 Q60 44 71 49 M89 49 Q100 44 111 48" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
            ${nose}
            <path d="M73 78 Q80 82 87 78" fill="none" stroke="#fff8ee" stroke-width="2.6" stroke-linecap="round"/>`;
          break;
        case 'regal_eyeliner': // 스핑크스냥: 이집트 윙 아이라인 + 도도한 금빛 눈
          faceLayer = `
            ${makeAnimeEye(60, 61, 'half_cool', `${u}eye`, true)}
            ${makeAnimeEye(100, 61, 'half_cool', `${u}eye`, true)}
            <path d="M47 59 L38 55 M113 59 L122 55" stroke="#141722" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M48 50 Q60 46 72 51 M88 51 Q100 46 112 50" fill="none" stroke="#141722" stroke-width="2.8" stroke-linecap="round"/>
            ${nose}
            <path d="M73 79 Q80 76 87 79" fill="none" stroke="#141722" stroke-width="2.8" stroke-linecap="round"/>`;
          break;
        case 'brave_knight': // 수호냥: 굵은 일자 영웅 눈썹 + 용맹한 청안
          faceLayer = `
            ${makeAnimeEye(60, 61, 'fierce', `${u}eye`)}
            ${makeAnimeEye(100, 61, 'fierce', `${u}eye`)}
            <path d="M44 47 L73 53 L71 58 L44 53 Z" fill="#475569" stroke="#141722" stroke-width="2.2"/>
            <path d="M116 47 L87 53 L89 58 L116 53 Z" fill="#475569" stroke="#141722" stroke-width="2.2"/>
            ${nose}
            <path d="M71 78 Q80 83 89 78" fill="none" stroke="#141722" stroke-width="3.2" stroke-linecap="round"/>`;
          break;
        case 'wicked_fang': // 악마냥: 세로 동공 악마 눈 + V자 악동 눈썹 + 삐죽 송곳니
          faceLayer = `
            ${makeAnimeEye(60, 61, 'fierce', `${u}eye`, true)}
            ${makeAnimeEye(100, 61, 'fierce', `${u}eye`, true)}
            <path d="M46 46 L72 55 M114 46 L88 55" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/>
            ${nose}
            <path d="M68 76 Q80 86 92 76" fill="none" stroke="#141722" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="72,78 75,85 78,79" fill="#ffffff" stroke="#141722" stroke-width="1.6"/>
            <polygon points="82,79 85,85 88,78" fill="#ffffff" stroke="#141722" stroke-width="1.6"/>`;
          break;
        case 'gentle_angel': // 천사냥: 별빛 하늘 눈 + 긴 속눈썹 + 발그레 볼 + 순수 미소
          faceLayer = `
            ${makeAnimeEye(60, 61, 'big_cute', `${u}eye`, false, true)}
            ${makeAnimeEye(100, 61, 'big_cute', `${u}eye`, false, true)}
            <path d="M48 55 L43 51 M112 55 L117 51" stroke="#141722" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M51 46 Q60 42 69 46 M91 46 Q100 42 109 46" fill="none" stroke="#93c5fd" stroke-width="2.8" stroke-linecap="round"/>
            <ellipse cx="46" cy="72" rx="6.5" ry="4" fill="#fda4af" opacity="0.55"/>
            <ellipse cx="114" cy="72" rx="6.5" ry="4" fill="#fda4af" opacity="0.55"/>
            ${nose}
            <path d="M71 77 Q75.5 82 80 77 Q84.5 82 89 77" fill="none" stroke="#141722" stroke-width="2.8" stroke-linecap="round"/>`;
          break;
        case 'fierce_roar': // 백호냥: 굵은 흰 호랑이 눈썹 + 포효하는 송곳니 입
          faceLayer = `
            ${makeAnimeEye(60, 60, 'fierce', `${u}eye`, true)}
            ${makeAnimeEye(100, 60, 'fierce', `${u}eye`, true)}
            <path d="M42 46 Q58 41 74 52 L70 57 Q56 49 42 52 Z" fill="#ffffff" stroke="#141722" stroke-width="2.4"/>
            <path d="M118 46 Q102 41 86 52 L90 57 Q104 49 118 52 Z" fill="#ffffff" stroke="#141722" stroke-width="2.4"/>
            ${nose}
            <path d="M66 76 Q80 94 94 76 Q80 72 66 76 Z" fill="#991b1b" stroke="#141722" stroke-width="2.6"/>
            <polygon points="70,76 73,83 76,76" fill="#fff"/><polygon points="84,76 87,83 90,76" fill="#fff"/>
            <polygon points="72,86 75,81 78,86" fill="#fff"/><polygon points="82,86 85,81 88,86" fill="#fff"/>`;
          break;
        case 'odd_allure': // 환영냥: 금·보라 오드아이 + 붉은 눈꼬리 화장 + 매혹적 미소
          faceLayer = `
            <defs><linearGradient id="${u}eyeR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6b21a8"/><stop offset="60%" stop-color="#c084fc"/><stop offset="100%" stop-color="#fff"/></linearGradient></defs>
            ${makeAnimeEye(60, 61, 'half_cool', `${u}eye`, true)}
            ${makeAnimeEye(100, 61, 'half_cool', `${u}eyeR`, true)}
            <path d="M47 59 L40 55 M113 59 L120 55" stroke="#e11d48" stroke-width="3.6" stroke-linecap="round"/>
            ${nose}
            <path d="M72 78 Q80 84 89 77" fill="none" stroke="#be185d" stroke-width="2.8" stroke-linecap="round"/>`;
          break;
        case 'clever_time': // 시공냥: 시계문양 청금 눈 + 총명한 자신감 미소
          faceLayer = `
            ${makeAnimeEye(60, 61, 'big_cute', `${u}eye`, false, true)}
            ${makeAnimeEye(100, 61, 'big_cute', `${u}eye`, false, true)}
            <path d="M48 47 Q60 44 72 50 M112 47 Q100 44 88 50" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            ${nose}
            <path d="M71 78 Q80 84 91 76" fill="none" stroke="#141722" stroke-width="3" stroke-linecap="round"/>`;
          break;
        case 'vamp_smirk': // 드라쿨라냥: 고혹적인 진홍 반눈 + 백작 쌍송곳니
          faceLayer = `
            ${makeAnimeEye(60, 61, 'half_cool', `${u}eye`, true)}
            ${makeAnimeEye(100, 61, 'half_cool', `${u}eye`, true)}
            <path d="M46 50 L72 54 M114 50 L88 54" stroke="#141722" stroke-width="3.6" stroke-linecap="round"/>
            ${nose}
            <path d="M68 78 Q80 84 92 78" fill="none" stroke="#141722" stroke-width="2.8" stroke-linecap="round"/>
            <polygon points="71,79 74,87 77,80" fill="#ffffff" stroke="#141722" stroke-width="1.6"/>
            <polygon points="83,80 86,87 89,79" fill="#ffffff" stroke="#141722" stroke-width="1.6"/>`;
          break;
        case 'blazing_hero': // 불사조냥: 불꽃 눈썹 + 타오르는 황금 눈 + 용맹 웃음
          faceLayer = `
            ${makeAnimeEye(60, 61, 'fierce', `${u}eye`, true)}
            ${makeAnimeEye(100, 61, 'fierce', `${u}eye`, true)}
            <path d="M42 46 Q56 42 72 53 L66 56 L52 50 L44 54 Z" fill="#fef08a" stroke="#b91c1c" stroke-width="2.2"/>
            <path d="M118 46 Q104 42 88 53 L94 56 L108 50 L116 54 Z" fill="#fef08a" stroke="#b91c1c" stroke-width="2.2"/>
            ${nose}
            <path d="M70 76 Q80 87 90 76 Z" fill="#991b1b" stroke="#141722" stroke-width="2.4"/>`;
          break;
        case 'divine_star': // 태초냥: 우주를 담은 별빛 황금 눈 + 온화한 창세 미소
          faceLayer = `
            ${makeAnimeEye(60, 61, 'big_cute', `${u}eye`, false, true)}
            ${makeAnimeEye(100, 61, 'big_cute', `${u}eye`, false, true)}
            <path d="M48 46 Q60 41 72 48 M112 46 Q100 41 88 48" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="80" cy="45" r="3.5" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
            ${nose}
            <path d="M72 78 Q80 83 88 78" fill="none" stroke="#78350f" stroke-width="2.8" stroke-linecap="round"/>`;
          break;
        case 'thunder_fury': // 천벌냥: 번개 눈썹 + 전격 발광 눈 + 포효
          faceLayer = `
            ${makeAnimeEye(60, 60, 'sharp_slit', `${u}eye`)}
            <g transform="translate(160,0) scale(-1,1)">${makeAnimeEye(60, 60, 'sharp_slit', `${u}eye`)}</g>
            <polyline points="42,46 56,48 62,44 74,54" fill="none" stroke="#fde047" stroke-width="4" stroke-linejoin="round"/>
            <polyline points="118,46 104,48 98,44 86,54" fill="none" stroke="#fde047" stroke-width="4" stroke-linejoin="round"/>
            ${nose}
            <path d="M66 76 Q80 94 94 76 Z" fill="#7f1d1d" stroke="#141722" stroke-width="2.6"/>
            <polygon points="71,77 74,83 77,77" fill="#fff"/><polygon points="83,77 86,83 89,77" fill="#fff"/>`;
          break;
        case 'cosmic_gaze': // 차원이동냥: 은하수 빛나는 초월 눈 + 신비로운 미소
          faceLayer = `
            ${makeAnimeEye(60, 61, 'big_cute', `${u}eye`, false, true)}
            ${makeAnimeEye(100, 61, 'big_cute', `${u}eye`, false, true)}
            <path d="M48 48 L72 52 M112 48 L88 52" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
            ${nose}
            <path d="M72 79 Q80 84 89 77" fill="none" stroke="#f472b6" stroke-width="2.8" stroke-linecap="round"/>`;
          break;
      }

      // 6) 캐릭터별 고디테일 모자 / 투구 / 왕관 / 가면 / 고글
      let headgear = '';
      if (id === 'amhaeng_nyang') {
        headgear = `
          <ellipse cx="80" cy="34" rx="58" ry="12" fill="rgba(17,24,39,0.92)" stroke="#141722" stroke-width="3.6"/>
          <path d="M56 34 L60 10 Q80 6 100 10 L104 34 Z" fill="#1f2937" stroke="#141722" stroke-width="3.5"/>
          <!-- 조선 갓끈 (호박 구슬) -->
          <path d="M54 38 Q56 84 80 96 Q104 84 106 38" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          ${[[56,56],[58,72],[66,86],[94,86],[102,72],[104,56]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#f59e0b" stroke="#141722" stroke-width="1.4"/>`).join('')}`;
      } else if (id === 'pirate_nyang') {
        headgear = `
          <path d="M22 42 Q80 4 138 42 L126 48 Q80 34 34 48 Z" fill="#111827" stroke="#141722" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M36 44 Q80 32 124 44" fill="none" stroke="#facc15" stroke-width="3.5"/>
          <!-- 생선뼈 해골 엠블럼 -->
          <line x1="64" y1="28" x2="96" y2="28" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <circle cx="64" cy="28" r="4" fill="#ffffff"/>
          <line x1="74" y1="23" x2="74" y2="33" stroke="#ffffff" stroke-width="2.5"/><line x1="82" y1="23" x2="82" y2="33" stroke="#ffffff" stroke-width="2.5"/>
          <polygon points="94,28 102,22 102,34" fill="#ffffff"/>`;
      } else if (id === 'wind_nyang') {
        headgear = `
          <path d="M12 45 Q80 6 148 45 Q80 56 12 45 Z" fill="#d9a05b" stroke="#141722" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M40 38 Q80 28 120 38 M26 44 Q80 38 134 44" fill="none" stroke="#92400e" stroke-width="2"/>`;
      } else if (id === 'sphinx_nyang') {
        headgear = `
          <path d="M26 88 L32 34 Q80 18 128 34 L134 88 L116 88 L112 46 Q80 36 48 46 L44 88 Z" fill="#1d4ed8" stroke="#141722" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M34 42 H48 M32 54 H46 M30 66 H45 M112 42 H126 M114 54 H128 M115 66 H130 M46 32 H114" stroke="#facc15" stroke-width="4"/>
          <path d="M80 20 Q86 28 80 34 Q74 28 80 20 Z" fill="url(#${u}gold)" stroke="#141722" stroke-width="2"/>`;
      } else if (id === 'angel_nyang') {
        headgear = `<ellipse cx="80" cy="14" rx="28" ry="8" fill="none" stroke="#fef08a" stroke-width="7"/><ellipse cx="80" cy="14" rx="28" ry="8" fill="none" stroke="#f59e0b" stroke-width="2.4"/>`;
      } else if (id === 'devil_nyang') {
        headgear = `
          <path d="M48 38 Q30 24 34 8 Q46 18 60 32 Z" fill="#dc2626" stroke="#141722" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M112 38 Q130 24 126 8 Q114 18 100 32 Z" fill="#dc2626" stroke="#141722" stroke-width="3.2" stroke-linejoin="round"/>`;
      } else if (id === 'primordial_nyang') {
        headgear = `
          <path d="M46 36 L52 14 L68 26 L80 6 L92 26 L108 14 L114 36 Z" fill="url(#${u}gold)" stroke="#141722" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="80" cy="22" r="6" fill="#ffffff" stroke="#f59e0b" stroke-width="2.5"/>
          <path d="M74 14 A8 8 0 1 0 86 14 A6 6 0 1 1 74 14 Z" fill="#fef08a"/>`;
      } else if (id === 'thunder_punish_nyang') {
        headgear = `
          <path d="M44 40 Q80 26 116 40 L112 32 Q80 18 48 32 Z" fill="#1f2937" stroke="#141722" stroke-width="3"/>
          <path d="M30 24 Q80 48 130 24 Q80 34 30 24 Z" fill="url(#${u}gold)" stroke="#141722" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="80" cy="34" r="5.5" fill="#ef4444" stroke="#141722" stroke-width="2"/>`;
      } else if (id === 'illusion_nyang') {
        headgear = `
          <g transform="translate(106,28) rotate(20)">
            <polygon points="-16,-14 16,-14 20,12 0,22 -20,12" fill="#ffffff" stroke="#141722" stroke-width="3" stroke-linejoin="round"/>
            <path d="M-10,-2 L-3,2 M10,-2 L3,2 M-6,10 L0,14 L6,10" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
          </g>`;
      } else if (id === 'ninja_nyang') {
        headgear = `
          <path d="M40 38 Q80 28 120 38 L122 47 Q80 38 38 47 Z" fill="#dc2626" stroke="#141722" stroke-width="3"/>
          <rect x="66" y="33" width="28" height="12" rx="3" fill="url(#${u}blade)" stroke="#141722" stroke-width="2.4"/>
          <path d="M120 42 Q138 36 148 48 Q134 50 120 46 Z" fill="#dc2626" stroke="#141722" stroke-width="2.6"/>`;
      } else if (id === 'guardian_nyang') {
        headgear = `
          <path d="M42 38 Q80 24 118 38 L116 46 Q80 35 44 46 Z" fill="#334155" stroke="#141722" stroke-width="3"/>
          <circle cx="80" cy="36" r="6" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.2"/>
          <path d="M80 14 Q92 22 86 32 L74 32 Q68 22 80 14 Z" fill="#ef4444" stroke="#141722" stroke-width="2.4"/>`;
      } else if (id === 'mummy_nyang') {
        headgear = `<rect x="72" y="24" width="16" height="26" rx="2" fill="#fde047" stroke="#b91c1c" stroke-width="2.6"/><path d="M76 31 H84 M80 31 V44 M76 39 H84" stroke="#b91c1c" stroke-width="2.2"/>`;
      } else if (id === 'chrono_nyang') {
        headgear = `
          <line x1="44" y1="36" x2="116" y2="36" stroke="#78350f" stroke-width="5"/>
          <circle cx="64" cy="35" r="10.5" fill="#38bdf8" stroke="#b45309" stroke-width="4"/>
          <circle cx="96" cy="35" r="10.5" fill="#38bdf8" stroke="#b45309" stroke-width="4"/>
          <circle cx="61" cy="32" r="3" fill="#ffffff"/><circle cx="93" cy="32" r="3" fill="#ffffff"/>`;
      } else if (id === 'dracula_nyang') {
        headgear = `<path d="M44 42 Q64 24 80 42 Q96 24 116 42 Q100 22 80 26 Q60 22 44 42 Z" fill="#111827" stroke="#141722" stroke-width="2.5"/>`;
      } else if (id === 'phoenix_nyang') {
        headgear = `<path d="M70 32 Q66 10 80 16 Q94 6 92 32 Z" fill="#f97316" stroke="#141722" stroke-width="2.8"/><path d="M76 30 Q80 16 86 28 Z" fill="#fde047"/>`;
      }

      // 7) 역동적인 고양이 앞발 + 빛나는 시그니처 무기/소품!
      let propLayer = '';
      if (!headshot) {
        const pawL = `<circle cx="48" cy="${112+dy}" r="9.5" fill="${c.belly}" stroke="#141722" stroke-width="3.2"/><line x1="45" y1="${114+dy}" x2="45" y2="${119+dy}" stroke="#141722" stroke-width="2"/><line x1="50" y1="${114+dy}" x2="50" y2="${119+dy}" stroke="#141722" stroke-width="2"/>`;
        const pawR = `<circle cx="114" cy="${108+dy}" r="9.5" fill="${c.belly}" stroke="#141722" stroke-width="3.2"/><line x1="111" y1="${110+dy}" x2="111" y2="${115+dy}" stroke="#141722" stroke-width="2"/><line x1="116" y1="${110+dy}" x2="116" y2="${115+dy}" stroke="#141722" stroke-width="2"/>`;

        if (c.wpn === 'none') {
          propLayer = `
            <ellipse cx="66" cy="${114+dy}" rx="10" ry="8" fill="${c.belly}" stroke="#141722" stroke-width="3"/>
            <ellipse cx="94" cy="${114+dy}" rx="10" ry="8" fill="${c.belly}" stroke="#141722" stroke-width="3"/>`;
        } else if (c.wpn === 'kunai') {
          propLayer = `${pawL}
            <g transform="translate(114,104) rotate(-38)">
              <circle cx="-12" cy="0" r="6" fill="none" stroke="#141722" stroke-width="3.5"/>
              <rect x="-6" y="-4" width="16" height="8" rx="2" fill="#dc2626" stroke="#141722" stroke-width="2.8"/>
              <polygon points="10,-12 52,0 10,12" fill="url(#${u}blade)" stroke="#141722" stroke-width="3.4" stroke-linejoin="round"/>
              <line x1="12" y1="0" x2="48" y2="0" stroke="#ffffff" stroke-width="1.8"/>
            </g>${pawR}`;
        } else if (c.wpn === 'katana' || c.wpn === 'cutlass' || c.wpn === 'flame_blade') {
          const isFlame = c.wpn === 'flame_blade';
          propLayer = `${pawL}
            <g transform="translate(116,108) rotate(-32)">
              <rect x="-12" y="-4" width="18" height="8" rx="2" fill="#78350f" stroke="#141722" stroke-width="2.6"/>
              <ellipse cx="7" cy="0" rx="4" ry="11" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.6"/>
              <path d="M10 -7 Q36 -11 60 -2 Q38 8 10 6 Z" fill="${isFlame?'#f97316':`url(#${u}blade)`}" stroke="#141722" stroke-width="3.2" stroke-linejoin="round"/>
              <path d="M14 -3 Q34 -5 50 -2" fill="none" stroke="${isFlame?'#fef08a':'#ffffff'}" stroke-width="2.2"/>
            </g>${pawR}`;
        } else if (c.wpn === 'dual_dagger') {
          propLayer = `
            <g transform="translate(46,112) rotate(145)"><polygon points="8,-8 38,0 8,8" fill="#c084fc" stroke="#141722" stroke-width="3"/></g>
            <g transform="translate(114,112) rotate(-35)"><polygon points="8,-8 38,0 8,8" fill="#c084fc" stroke="#141722" stroke-width="3"/></g>
            ${pawL}${pawR}`;
        } else if (c.wpn === 'shuriken') {
          propLayer = `${pawL}
            <g transform="translate(124,96)">
              <polygon points="0,-20 6,-6 20,0 6,6 0,20 -6,6 -20,0 -6,-6" fill="url(#${u}blade)" stroke="#141722" stroke-width="3" stroke-linejoin="round"/>
              <circle cx="0" cy="0" r="4.5" fill="#141722"/>
            </g>${pawR}`;
        } else if (c.wpn === 'onigiri') {
          propLayer = `
            <polygon points="80,94 56,128 104,128" fill="#ffffff" stroke="#141722" stroke-width="3.6" stroke-linejoin="round"/>
            <rect x="68" y="114" width="24" height="14" fill="#1e293b" stroke="#141722" stroke-width="2.4"/>
            <circle cx="58" cy="116" r="9.5" fill="${c.belly}" stroke="#141722" stroke-width="3"/>
            <circle cx="102" cy="116" r="9.5" fill="${c.belly}" stroke="#141722" stroke-width="3"/>`;
        } else if (c.wpn === 'mapae') {
          propLayer = `${pawL}
            <circle cx="122" cy="96" r="16" fill="url(#${u}gold)" stroke="#141722" stroke-width="3.4"/>
            <circle cx="122" cy="96" r="10" fill="none" stroke="#78350f" stroke-width="2"/>
            <circle cx="118" cy="94" r="2.2" fill="#78350f"/><circle cx="126" cy="94" r="2.2" fill="#78350f"/><circle cx="122" cy="100" r="2.2" fill="#78350f"/>
            <path d="M122 112 L116 128 M122 112 L128 128" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
            ${pawR}`;
        } else if (c.wpn === 'shield') {
          propLayer = `${pawL}
            <g transform="translate(114,108)">
              <polygon points="-16,-22 16,-22 24,-6 16,18 -16,18 -24,-6" fill="#0f766e" stroke="url(#${u}gold)" stroke-width="5" stroke-linejoin="round"/>
              <polygon points="-16,-22 16,-22 24,-6 16,18 -16,18 -24,-6" fill="none" stroke="#141722" stroke-width="2.4" stroke-linejoin="round"/>
              <!-- 발바닥 황금 문양 -->
              <ellipse cx="0" cy="4" rx="7" ry="5.5" fill="url(#${u}gold)"/>
              <circle cx="-8" cy="-6" r="3" fill="url(#${u}gold)"/><circle cx="0" cy="-9" r="3.2" fill="url(#${u}gold)"/><circle cx="8" cy="-6" r="3" fill="url(#${u}gold)"/>
            </g>`;
        } else if (c.wpn === 'hourglass') {
          propLayer = `${pawL}
            <g transform="translate(120,104)">
              <rect x="-14" y="-20" width="28" height="5" rx="2" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.6"/>
              <rect x="-14" y="15" width="28" height="5" rx="2" fill="url(#${u}gold)" stroke="#141722" stroke-width="2.6"/>
              <polygon points="-11,-15 11,-15 0,0 11,15 -11,15 0,0" fill="#bae6fd" stroke="#141722" stroke-width="2.8" stroke-linejoin="round"/>
              <polygon points="-6,-12 6,-12 0,-2" fill="#fde047"/><polygon points="-8,13 8,13 0,4" fill="#fde047"/>
            </g>${pawR}`;
        } else if (c.wpn === 'fan') {
          propLayer = `${pawL}
            <g transform="translate(112,108)">
              <path d="M0 10 L-26 -16 A38 38 0 0 1 26 -16 Z" fill="url(#${u}gold)" stroke="#141722" stroke-width="3.2" stroke-linejoin="round"/>
              <circle cx="0" cy="-12" r="5" fill="#f472b6"/><circle cx="-11" cy="-8" r="3.5" fill="#fda4af"/><circle cx="11" cy="-8" r="3.5" fill="#fda4af"/>
            </g>${pawR}`;
        } else if (c.wpn === 'trident') {
          propLayer = `${pawL}
            <line x1="122" y1="64" x2="112" y2="140" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round"/>
            <path d="M108 62 L110 80 L134 80 L136 62 M122 56 L122 80" fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            ${pawR}`;
        } else if (c.wpn === 'thunder_club' || c.wpn === 'club_wood') {
          const isTh = c.wpn === 'thunder_club';
          propLayer = `${pawL}
            <g transform="translate(120,98) rotate(18)">
              <rect x="-8" y="-36" width="16" height="54" rx="7" fill="${isTh?'#334155':'#92400e'}" stroke="${isTh?'#facc15':'#141722'}" stroke-width="3.4"/>
              ${isTh ? '<circle cx="-4" cy="-24" r="3" fill="#fde047"/><circle cx="4" cy="-12" r="3" fill="#fde047"/><circle cx="-4" cy="0" r="3" fill="#fde047"/>' : ''}
            </g>${pawR}`;
        } else if (c.wpn === 'talisman3' || c.wpn === 'talisman') {
          propLayer = `
            <circle cx="70" cy="112" r="9" fill="${c.belly}" stroke="#141722" stroke-width="3"/>
            <circle cx="90" cy="112" r="9" fill="${c.belly}" stroke="#141722" stroke-width="3"/>
            <rect x="114" y="68" width="16" height="26" rx="2" fill="#fde047" stroke="#b91c1c" stroke-width="2.8" transform="rotate(14 122 81)"/>
            <rect x="26" y="72" width="16" height="26" rx="2" fill="#fde047" stroke="#b91c1c" stroke-width="2.8" transform="rotate(-14 34 85)"/>`;
        } else if (c.wpn === 'star_wand' || c.wpn === 'divine_staff' || c.wpn === 'ankh') {
          propLayer = `${pawL}
            <line x1="120" y1="62" x2="112" y2="140" stroke="url(#${u}gold)" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="121" cy="58" r="13" fill="url(#${u}gold)" stroke="#141722" stroke-width="3"/>
            <path d="M121 48 L124 55 L131 58 L124 61 L121 68 L118 61 L111 58 L118 55 Z" fill="#ffffff"/>
            ${pawR}`;
        } else if (c.wpn === 'cosmos_orb') {
          propLayer = `${pawL}
            <circle cx="124" cy="96" r="14" fill="url(#${u}cosmos)" stroke="#f472b6" stroke-width="3.2"/>
            <ellipse cx="124" cy="96" rx="22" ry="6" fill="none" stroke="#38bdf8" stroke-width="2.6" transform="rotate(-20 124 96)"/>
            <circle cx="120" cy="92" r="3" fill="#ffffff"/>
            ${pawR}`;
        } else if (c.wpn === 'bone') {
          propLayer = `${pawL}
            <g transform="translate(120,104) rotate(-25)">
              <rect x="-12" y="-5" width="24" height="10" fill="#ffffff" stroke="#141722" stroke-width="3"/>
              <circle cx="-13" cy="-5" r="5" fill="#ffffff" stroke="#141722" stroke-width="2.6"/><circle cx="-13" cy="5" r="5" fill="#ffffff" stroke="#141722" stroke-width="2.6"/>
              <circle cx="13" cy="-5" r="5" fill="#ffffff" stroke="#141722" stroke-width="2.6"/><circle cx="13" cy="5" r="5" fill="#ffffff" stroke="#141722" stroke-width="2.6"/>
            </g>${pawR}`;
        } else {
          propLayer = `${pawL}${pawR}`;
        }
      }

      return `<svg width="${size}" height="${size}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${defs}${backLayer}${tailLayer}${capeLayer}${legsLayer}${bodyLayer}${headLayer}${faceLayer}${headgear}${propLayer}</svg>`;
    }
    const _catImgCache = {};
    const BATTLE_IDLE_OVERRIDES = {
      ninja_nyang: '../assets/images/cats_anim/ninja_nyang_idle.png',
    };
    const NINJA_RIG_ASSETS = {
      idle: '../assets/images/cats_anim/ninja_nyang_idle.png',
      torso: '../assets/images/cats_anim/ninja_nyang_torso.png',
      arm: '../assets/images/cats_anim/ninja_nyang_arm.png',
    };
    Object.values(NINJA_RIG_ASSETS).forEach((u) => { const im = new Image(); im.src = u; });

    function survivorCatSvg(catObj, size = 156, headshot = false, isBattleRoom = false) {
      const c = typeof catObj === 'string' ? getCat(catObj) : catObj;
      const svg = nyangKnightSvg(c, size, headshot);
      const useBattleIdle = Boolean(isBattleRoom && !headshot && BATTLE_IDLE_OVERRIDES[c.id]);
      const src = useBattleIdle ? BATTLE_IDLE_OVERRIDES[c.id] : `../assets/images/cats/${c.id}.png`;
      const cacheKey = useBattleIdle ? `${c.id}__battle` : c.id;
      if (_catImgCache[cacheKey] === false) return svg;
      const alreadyLoaded = _catImgCache[cacheKey] === true;
      const imgStyle = headshot
        ? `position:absolute;inset:0;width:${size}px;height:${size}px;object-fit:cover;object-position:50% 14%;display:block;pointer-events:none;opacity:${alreadyLoaded ? 1 : 0};transition:opacity 0.12s ease;`
        : `position:absolute;inset:0;width:${size}px;height:${size}px;object-fit:contain;object-position:50% 100%;display:block;pointer-events:none;opacity:${alreadyLoaded ? 1 : 0};transition:opacity 0.12s ease;`;
      return `<span class="cat-art-box" style="position:relative;display:inline-flex;align-items:flex-end;justify-content:center;width:${size}px;height:${size}px;overflow:hidden;vertical-align:bottom;"><img src="${src}" alt="${c.name}" style="${imgStyle}" onload="_catImgCache['${cacheKey}']=true;this.style.opacity='1';if(this.nextElementSibling)this.nextElementSibling.style.visibility='hidden';" onerror="_catImgCache['${cacheKey}']=false;this.remove();" /><span class="cat-svg-fb" style="display:inline-flex;width:${size}px;height:${size}px;${alreadyLoaded ? 'visibility:hidden;' : ''}">${svg}</span></span>`;
    }

    const ITEMS = {
      shield:       { id:'shield', name:'실드', iconKey:'shield', desc:'자신을 방어하는 실드 생성 (공격받을 때만 보임)', def:true, atk:false, eq:false, cont:true },
      moveBoost:    { id:'moveBoost', name:'이동증가', iconKey:'moveBoost', desc:'이동 시 이동 거리/횟수 증가', def:true, atk:false, eq:false, cont:true },
      teleport:     { id:'teleport', name:'텔레포트', iconKey:'teleport', desc:'어디로든 이동 가능 (고정공격 받을 때도 사용 가능)', def:true, atk:false, eq:false, cont:true },
      energy:       { id:'energy', name:'에너지', iconKey:'energy', desc:'자신의 에너지를 채움', def:true, atk:false, eq:false, cont:false },
      peek:         { id:'peek', name:'투시', iconKey:'eye', desc:'안 보이는 셀 1곳을 봄', def:false, atk:true, eq:false, cont:true },
      amplify:      { id:'amplify', name:'증폭', iconKey:'amplify', desc:'현재 공격력을 증폭시킴', def:false, atk:true, eq:false, cont:true },
      freeze:       { id:'freeze', name:'고정', iconKey:'freeze', desc:'상대방을 2턴 동안 움직이지 못하게 함', def:false, atk:true, eq:false, cont:true },
      doubleAttack: { id:'doubleAttack', name:'더블', iconKey:'doubleAttack', desc:'한 곳을 연속해서 2번 공격', def:false, atk:true, eq:true, cont:true },
      multiAttack:  { id:'multiAttack', name:'멀티', iconKey:'multiAttack', desc:'2곳을 한 번에 공격', def:false, atk:true, eq:true, cont:true },
      fullPeek:     { id:'fullPeek', name:'전체투시', iconKey:'fullPeek', desc:'전체 안 보이는 셀을 투시', def:false, atk:true, eq:false, cont:false },
    };
    const ITEM_LIST = Object.values(ITEMS);

    /* ======================== 캐릭터별 대기·이동·공격 모션 프로필 ======================== */
    const CAT_MOTIONS = {
      ninja_nyang:          { idle:'cat-idle-hero',    move:'mover-inner-sneak',   moveSound:'sneak',     moveMsg:'닌자냥이 은밀하게 발걸음을 옮기는 중...', atk:'shuriken',   atkLabel:'수리검 투척!' },
      alley_nyang:          { idle:'cat-idle-swagger', move:'mover-inner-swagger', moveSound:'move',      moveMsg:'골목냥이 어깨를 들썩이며 활보하는 중...', atk:'kick',       atkLabel:'제자리 발차기! 발도장 쾅!' },
      swift_nyang:          { idle:'cat-idle-agile',   move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'날쌘냥이 잔상을 남기며 질주하는 중!',     atk:'kunai3',     atkLabel:'표창 3연사!' },
      foodie_nyang:         { idle:'cat-idle-plump',   move:'mover-inner-waddle',  moveSound:'move',      moveMsg:'먹보냥이 포동포동 통통 뛰며 이동 중...',   atk:'onigiri3',   atkLabel:'삼각주먹밥 3연타!' },
      timid_nyang:          { idle:'cat-idle-timid',   move:'mover-inner-timid',   moveSound:'timidMove', moveMsg:'쫄보냥이 바들바들 떨며 종종걸음으로 이동 중...', atk:'timidAwaken', atkLabel:'외투 벗고 냥냥 할퀴기!' },
      amhaeng_nyang:        { idle:'cat-idle-noble',   move:'mover-inner-swagger', moveSound:'move',      moveMsg:'암행냥이 망토를 휘날리며 행차하는 중...', atk:'amhaeng',    atkLabel:'암행어사 출두! 병사냥 돌격!' },
      mummy_nyang:          { idle:'cat-idle-mummy',   move:'mover-inner-mummy',   moveSound:'sneak',     moveMsg:'미라냥이 어기적어기적 걸어가는 중...',    atk:'bandage',    atkLabel:'붕대 감싸기 파괴!' },
      thief_nyang:          { idle:'cat-idle-sneak',   move:'mover-inner-sneak',   moveSound:'sneak',     moveMsg:'도둑냥이 까치발로 살금살금 이동 중...',   atk:'coinThrow',  atkLabel:'황금 동전 연사!' },
      doggy_nyang:          { idle:'cat-idle-bouncy',  move:'mover-inner-bounce',  moveSound:'move',      moveMsg:'개냥이가 폴짝폴짝 신나게 뛰어가는 중!',   atk:'dogScratch', atkLabel:'파다닥 문 긁어 열기!' },
      pirate_nyang:         { idle:'cat-idle-swagger', move:'mover-inner-swagger', moveSound:'move',      moveMsg:'해적냥이 씩씩하게 갑판을 누비는 중!',     atk:'cannon',     atkLabel:'해적 대포알 발사!' },
      shadow_nyang:         { idle:'cat-idle-agile',   move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'그림자냥이 어둠 속으로 스며드는 중...',   atk:'kunai3',     atkLabel:'그림자 암살 연격!' },
      wind_nyang:           { idle:'cat-idle-agile',   move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'풍운냥이 바람을 타고 이동 중...',        atk:'shuriken',   atkLabel:'질풍 발도참!' },
      arcane_nyang:         { idle:'cat-idle-float',   move:'mover-inner-sneak',   moveSound:'sneak',     moveMsg:'비술냥이 부적과 함께 스르륵 이동 중...',  atk:'talisman3',  atkLabel:'비술 부적 3연폭!' },
      sphinx_nyang:         { idle:'cat-idle-noble',   move:'mover-inner-swagger', moveSound:'move',      moveMsg:'스핑크스냥이 도도하게 걸어가는 중...',    atk:'sunRay',     atkLabel:'파라오 태양광선!' },
      guardian_nyang:       { idle:'cat-idle-noble',   move:'mover-inner-swagger', moveSound:'move',      moveMsg:'수호냥이 묵직하게 전진하는 중...',       atk:'kick',       atkLabel:'팔각 방패 돌진!' },
      devil_nyang:          { idle:'cat-idle-bouncy',  move:'mover-inner-bounce',  moveSound:'dashMove',  moveMsg:'악마냥이 낄낄대며 날아가는 중!',          atk:'cannon',     atkLabel:'악마 삼지창 화구!' },
      angel_nyang:          { idle:'cat-idle-float',   move:'mover-inner-bounce',  moveSound:'move',      moveMsg:'천사냥이 날개를 펄럭이며 이동 중...',      atk:'starFall',   atkLabel:'별빛 성광 낙하!' },
      white_tiger_nyang:    { idle:'cat-idle-hero',    move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'백호냥이 신수의 기세로 도약 중!',         atk:'clawSlash',  atkLabel:'백호 발톱 3연참!' },
      illusion_nyang:       { idle:'cat-idle-float',   move:'mover-inner-sneak',   moveSound:'sneak',     moveMsg:'환영냥이 꽃잎과 함께 사라지는 중...',    atk:'petals',     atkLabel:'벚꽃 부채 회오리!' },
      chrono_nyang:         { idle:'cat-idle-float',   move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'시공냥이 시간 틈새로 이동 중...',        atk:'sunRay',     atkLabel:'시공 포탈 붕괴!' },
      dracula_nyang:        { idle:'cat-idle-float',   move:'mover-inner-dash',    moveSound:'sneak',     moveMsg:'드라쿨라냥이 망토를 펄럭이며 활강 중...', atk:'bats',       atkLabel:'흡혈 박쥐 떼 돌격!' },
      phoenix_nyang:        { idle:'cat-idle-float',   move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'불사조냥이 불꽃을 흩날리며 비행 중!',    atk:'cannon',     atkLabel:'불사조 화염 폭발!' },
      primordial_nyang:     { idle:'cat-idle-float',   move:'mover-inner-bounce',  moveSound:'move',      moveMsg:'태초냥이 별빛 오라와 함께 부유 중...',   atk:'starFall',   atkLabel:'창세 성운 폭발!' },
      thunder_punish_nyang: { idle:'cat-idle-hero',    move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'천벌냥이 번개를 두르고 질주 중!',         atk:'thunder',    atkLabel:'뇌신 천벌 낙뢰!' },
      dimension_nyang:      { idle:'cat-idle-float',   move:'mover-inner-dash',    moveSound:'dashMove',  moveMsg:'차원이동냥이 공간 균열을 건너는 중...',  atk:'clawSlash',  atkLabel:'차원 균열 절단!' },
    };
    function getCatMotion(id) {
      return CAT_MOTIONS[id] || CAT_MOTIONS.ninja_nyang;
    }
