/* Граф Аверин · Уютные дела — пять новых рисованных комнат (дела 2, 4, 6, 8, 9). */
(function () {
  const R = (window.ROOMS = window.ROOMS || {});
  const sparkles = (pts, color = '#ffe1a2') =>
    pts.map(([x, y, r = 5]) => `<path d="M${x} ${y - r}l${r * .32} ${r * .68} ${r * .68} ${r * .32}-${r * .68} ${r * .32}-${r * .32} ${r * .68}-${r * .32}-${r * .68}-${r * .68}-${r * .32} ${r * .68}-${r * .32}z" fill="${color}" opacity=".9"/>`).join('');

  /* ─────────────── Дело 2. Гостиная Синицыных ─────────────── */
  R[6] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x6-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e303a"/><stop offset="1" stop-color="#3c1a21"/></linearGradient>
    <pattern id="x6-pat" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M36 8 64 36 36 64 8 36zM36 24 48 36 36 48 24 36z" fill="none" stroke="#e0b565" stroke-width="1.2" opacity=".3"/><circle cx="36" cy="8" r="2" fill="#e0b565" opacity=".4"/></pattern>
    <linearGradient id="x6-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a4a"/><stop offset=".6" stop-color="#4a4268"/><stop offset="1" stop-color="#c27a63"/></linearGradient>
    <linearGradient id="x6-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3220"/><stop offset="1" stop-color="#2c1710"/></linearGradient>
    <linearGradient id="x6-sofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a3a48"/><stop offset="1" stop-color="#63212d"/></linearGradient>
    <radialGradient id="x6-lant" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd48a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></radialGradient>
    <radialGradient id="x6-vig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#0e0808" stop-opacity="0"/><stop offset="1" stop-color="#0e0808" stop-opacity=".55"/></radialGradient>
    <clipPath id="x6-win"><path d="M118 500V220a142 142 0 0 1 284 0v280z"/></clipPath>
  </defs>
  <rect width="1200" height="616" fill="url(#x6-wall)"/><rect width="1200" height="616" fill="url(#x6-pat)"/>
  <rect width="1200" height="22" fill="#26110f"/><rect y="22" width="1200" height="8" fill="#c9a154"/>
  <rect y="360" width="1200" height="8" fill="#2a1214" opacity=".6"/>
  <rect y="592" width="1200" height="24" fill="#2b1315"/><rect y="592" width="1200" height="4" fill="#c9a154" opacity=".7"/>
  <rect y="616" width="1200" height="224" fill="url(#x6-floor)"/>
  <g stroke="#1f0f0a" stroke-width="2" opacity=".45"><path d="M0 664h1200M0 724h1200M0 792h1200"/><path d="M120 616l-70 56M340 664l-90 60M620 616l30 60M840 664l80 60M1040 616l110 56M180 724l-90 68M520 724l-40 68M900 724l70 68"/></g>

  <!-- окно с вечерним городом -->
  <g>
    <path d="M100 514V220a160 160 0 0 1 320 0v294z" fill="#2a1412"/>
    <g clip-path="url(#x6-win)">
      <rect x="110" y="70" width="300" height="440" fill="url(#x6-sky)"/>
      <circle cx="336" cy="152" r="26" fill="#f8e4b0"/><circle cx="336" cy="152" r="42" fill="#f8e4b0" opacity=".14"/>
      <g fill="#151b2c"><path d="M110 500V384h30v-24h22v20h26v-42h20v30h26v42h30v-34h24v34h26v-52h28v52h34v-22h24v40z"/></g>
      <g fill="#f2c66d" opacity=".85"><rect x="136" y="408" width="8" height="10"/><rect x="168" y="396" width="8" height="10"/><rect x="238" y="378" width="8" height="10"/><rect x="270" y="410" width="8" height="10"/><rect x="330" y="376" width="8" height="10"/><rect x="358" y="396" width="8" height="10"/></g>
      <path d="M120 470c40-14 80-16 130-8s90 2 140-10v60H120z" fill="#2a3048" opacity=".8"/>
      <g fill="#fff" opacity=".7"><circle cx="180" cy="132" r="2"/><circle cx="252" cy="176" r="1.6"/><circle cx="292" cy="124" r="2.2"/><circle cx="142" cy="208" r="1.6"/></g>
    </g>
    <path d="M258 78v436M110 300h300" stroke="#2a1412" stroke-width="10"/>
    <path d="M258 78v436M110 300h300" stroke="#b08a52" stroke-width="2.4" opacity=".7"/>
    <path d="M64 530c26-8 46-30 52-64h18c-4 40-22 64-46 80zM402 530c-26-8-46-30-52-64h-18c4 40 22 64 46 80z" fill="#c9a154"/>
    <path d="M56 184c14 60 22 150 30 232l34 10c-8-92-12-170 12-246z" fill="#7d2a36"/>
    <path d="M424 184c-14 60-22 150-30 232l-34 10c8-92 12-170-12-246z" fill="#7d2a36"/>
    <path d="M64 200c14 34 20 80 28 120M416 200c-14 34-20 80-28 120" stroke="#d9a85c" stroke-width="5" fill="none"/>
  </g>

  <!-- китайская ширма -->
  <g>
    <path d="M854 586V236h74v350zM928 586V212h74v374zM1002 586V236h74v350z" fill="#7c2b34"/>
    <path d="M866 586V248h50v338zM940 586V224h50v362zM1014 586V248h50v338z" fill="#a3404a"/>
    <path d="M866 300c16 18 34 18 50 0M866 380c16 18 34 18 50 0M940 284c16 18 34 18 50 0M940 366c16 18 34 18 50 0M1014 300c16 18 34 18 50 0M1014 380c16 18 34 18 50 0" stroke="#e3ba6e" stroke-width="4" fill="none"/>
    <g fill="#e3ba6e"><circle cx="890" cy="270" r="6"/><circle cx="962" cy="250" r="6"/><circle cx="1038" cy="270" r="6"/></g>
    <path d="M854 236h74M928 212h74M1002 236h74M854 586h74M928 586h74M1002 586h74" stroke="#3a171b" stroke-width="8"/>
    <path d="M858 236h66M932 212h66M1006 236h66" stroke="#e3ba6e" stroke-width="3"/>
  </g>

  <!-- фарфоровые вазы -->
  <g>
    <path d="M66 586V430c0-22 14-32 22-56h24c8 24 22 34 22 56v156z" fill="#e8eef0"/>
    <path d="M84 374h32M66 470c22-24 40 24 62 0M66 520c22-24 40 24 62 0M66 560c22-20 40 20 62 0" stroke="#3e6d9b" stroke-width="5" fill="none"/>
    <path d="M74 586h52" stroke="#3e6d9b" stroke-width="8"/>
    <path d="M752 586V452c0-20 12-28 18-48h20c6 20 18 28 18 48v134z" fill="#dfe9ec"/>
    <path d="M766 404h28M752 482c18-20 34 20 54 0M752 528c18-20 34 20 54 0" stroke="#a0464e" stroke-width="4" fill="none"/>
  </g>

  <!-- подвесные фонари -->
  <g>
    <path d="M540 24v56M706 24v40" stroke="#c9a154" stroke-width="3"/>
    <ellipse cx="540" cy="112" rx="42" ry="34" fill="#c14a52"/><ellipse cx="540" cy="112" rx="42" ry="34" fill="none" stroke="#f0c97a" stroke-width="3"/>
    <path d="M520 82c-4 20-4 40 0 60M560 82c4 20 4 40 0 60M500 112h80" stroke="#f0c97a" stroke-width="2.4" fill="none"/>
    <rect x="526" y="74" width="28" height="8" rx="3" fill="#e3ba6e"/><rect x="526" y="142" width="28" height="8" rx="3" fill="#e3ba6e"/><path d="M534 150v26M540 150v34M546 150v26" stroke="#e3ba6e" stroke-width="3"/>
    <ellipse cx="706" cy="94" rx="30" ry="25" fill="#c14a52"/><ellipse cx="706" cy="94" rx="30" ry="25" fill="none" stroke="#f0c97a" stroke-width="2.6"/>
    <path d="M690 70c-3 15-3 30 0 46M722 70c3 15 3 30 0 46M676 94h60" stroke="#f0c97a" stroke-width="2" fill="none"/>
    <rect x="696" y="64" width="20" height="6" rx="2" fill="#e3ba6e"/><path d="M700 119v20M706 119v26M712 119v20" stroke="#e3ba6e" stroke-width="2.4"/>
    <circle cx="540" cy="112" r="92" fill="url(#x6-lant)" opacity=".55"/>
  </g>

  <!-- ковёр -->
  <g>
    <path d="M250 704h700l80 136H170z" fill="#264a50"/>
    <path d="M286 720h628l58 104H228z" fill="#33626a"/>
    <path d="M322 736h556l42 72H280z" fill="none" stroke="#e0b565" stroke-width="4" opacity=".8"/>
    <path d="M380 772h440M470 772l36 36M560 772l18 36M650 772l-18 36M740 772l-36 36" stroke="#e0b565" stroke-width="2.4" opacity=".55" fill="none"/>
    <g fill="#a53d49" opacity=".85"><path d="M380 733l40 20-40 20-40-20zM820 733l40 20-40 20-40-20z"/></g>
  </g>

  <!-- диван -->
  <g>
    <path d="M432 624V462c0-26 22-42 54-42h236c32 0 54 16 54 42v162z" fill="url(#x6-sofa)"/>
    <path d="M444 462c0-20 18-32 44-32h228c26 0 44 12 44 32v84H444z" fill="#a84654"/>
    <path d="M490 462c30 16 56 16 86 0s58-16 88 0" stroke="#6b202b" stroke-width="4" fill="none" opacity=".6"/>
    <g fill="#e0b565"><circle cx="500" cy="500" r="4"/><circle cx="576" cy="486" r="4"/><circle cx="652" cy="500" r="4"/><circle cx="704" cy="486" r="4"/></g>
    <rect x="404" y="510" width="58" height="122" rx="24" fill="#7d2a36"/><rect x="746" y="510" width="58" height="122" rx="24" fill="#7d2a36"/>
    <path d="M448 624v28M762 624v28" stroke="#2c1214" stroke-width="12" stroke-linecap="round"/>
    <g transform="rotate(-10 492 566)"><rect x="460" y="540" width="66" height="60" rx="12" fill="#e0b565"/><path d="M470 560c10 10 26 10 46 0M470 578c10 8 26 8 46 0" stroke="#a35238" stroke-width="3.4" fill="none"/></g>
    <g transform="rotate(9 704 566)"><rect x="670" y="540" width="66" height="60" rx="12" fill="#2f6468"/><path d="M682 560c10 10 26 10 42 0M682 578c10 8 26 8 42 0" stroke="#d7b16a" stroke-width="3.4" fill="none"/></g>
    <path d="M470 628h316v20H470z" fill="#5a1e29"/>
  </g>

  <!-- чайный столик -->
  <g>
    <path d="M478 632h332l22 30H456z" fill="#3a1c12"/><path d="M478 632h332l6 14H472z" fill="#8f5d38"/>
    <path d="M500 662l-10 62M788 662l10 62M560 662l-4 44M728 662l4 44" stroke="#2c130d" stroke-width="10" stroke-linecap="round"/>
    <path d="M540 640h150l8 11H532z" fill="#a83e4a"/><path d="M556 640c10-10 26-10 36 0M636 640c8-10 22-10 32 0" stroke="#e0b565" stroke-width="3" fill="none"/>
  </g>
  <rect width="1200" height="840" fill="url(#x6-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <g fill="#f3e7cd" stroke="#a98b62" stroke-width="1.5">
    <path d="M300 772l50-10 8 26-50 10zM356 792l44-16 12 26-46 14zM820 782l46-10 6 28-48 8z"/>
  </g>
  <g stroke="#7e633c" stroke-width="2" fill="none" opacity=".7"><path d="M314 782l30-4M370 798l20-6M834 792l22-4"/></g>
  <g transform="translate(640 158) rotate(-7)"><rect x="-56" y="-42" width="112" height="84" fill="#2a1711"/><rect x="-48" y="-34" width="96" height="68" fill="#e6c88e"/><path d="M-48 16c22-30 40-36 58-18 10 10 24 12 38 4v14z" fill="#3e6d9b"/></g>
  <g fill="#a53d49" opacity=".85"><path d="M686 742l38 14-26 26-30-22zM774 770l34 8-16 28-34-14z"/></g>
  <g fill="#e3ba6e" opacity=".8"><path d="M690 760l16 8-12 10-12-10zM986 760l20 6-12 16-18-8z"/></g>
  <g stroke="#c9b38f" stroke-width="2" fill="none" opacity=".8"><path d="M0 44c34 12 54 42 58 80M0 92c20 6 32 22 38 44M1200 48c-28 8-46 26-56 52"/></g>
  <g transform="translate(980 690)"><path d="M0 0c26 12 44 34 48 68-30 2-54-8-70-32z" fill="#dfe9ec"/><path d="M8 12c14 14 24 30 28 48" stroke="#3e6d9b" stroke-width="4" fill="none"/></g>
  <g fill="#a08d74" opacity=".4"><circle cx="410" cy="760" r="12"/><circle cx="424" cy="768" r="7"/><circle cx="910" cy="770" r="9"/><circle cx="902" cy="758" r="5"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x6-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd89b" stop-opacity=".48"/><stop offset="1" stop-color="#ffd89b" stop-opacity="0"/></linearGradient>
    <radialGradient id="x6-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".8"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="M118 170 402 190 780 840H320z" fill="url(#x6-beam)" opacity=".55"/>
  <ellipse cx="540" cy="130" rx="190" ry="150" fill="url(#x6-lamp)" opacity=".5"/>
  <!-- Кузя на диване -->
  <g transform="translate(596 488)">
    <ellipse cx="64" cy="90" rx="76" ry="12" fill="#3a1016" opacity=".4"/>
    <path d="M10 84c-2-28 18-48 54-48 24 0 44 10 54 28 6 10 6 20 0 22-24 8-84 8-108-2z" fill="#8b9491"/>
    <path d="M102 74c22-16 40-4 34 18-4 16-22 22-38 12" fill="#8b9491"/>
    <path d="M22 48 14 24l24 14zM66 40l-4-26 22 18z" fill="#8b9491"/>
    <path d="M24 44 21 34l11 7zM64 38l-3-13 10 10z" fill="#d3a3a3"/>
    <path d="M30 52c12-8 28-10 42-4M26 62c10 4 22 4 34 0" stroke="#4c5656" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M36 52c3 3 8 3 11 0M64 48c3 3 8 3 11 0" stroke="#26343a" stroke-width="3" fill="none"/>
    <circle cx="42" cy="54" r="2.2" fill="#63bfd0"/><circle cx="69" cy="50" r="2.2" fill="#86c76c"/>
    <path d="M54 60v4M48 68c5 5 12 5 16 0" stroke="#394444" stroke-width="2.4" fill="none"/>
  </g>
  <!-- ваза с цветущей веткой -->
  <g transform="translate(600 632)">
    <path d="M-18-4h36l10 18c6 14-2 24-14 24h-28c-12 0-20-10-14-24z" fill="#e8eef0"/>
    <path d="M0-4c0-38 6-70 22-104M8-42c14-10 28-28 34-48M14-68c-10-4-18-12-24-24" stroke="#5b4630" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="#e7b2b8"><circle cx="22" cy="-108" r="11"/><circle cx="42" cy="-90" r="10"/><circle cx="-10" cy="-92" r="9"/><circle cx="30" cy="-122" r="7"/></g>
    <g fill="#f6d58a"><circle cx="22" cy="-108" r="3"/><circle cx="42" cy="-90" r="3"/><circle cx="-10" cy="-92" r="3"/></g>
    <path d="M-12 14h24" stroke="#3e6d9b" stroke-width="4"/>
  </g>
  ${sparkles([[360, 330, 7], [470, 250, 5], [760, 340, 6], [820, 560, 5], [300, 600, 6], [648, 540, 5], [180, 540, 5], [920, 200, 4]], '#ffe8b4')}
</svg>`
  };

  /* ─────────────── Дело 4. Особняк баронессы Перовой ─────────────── */
  R[7] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x7-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d4a4a"/><stop offset="1" stop-color="#12302f"/></linearGradient>
    <linearGradient id="x7-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#142447"/><stop offset=".6" stop-color="#3d547c"/><stop offset="1" stop-color="#9a8fae"/></linearGradient>
    <linearGradient id="x7-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#284c47"/><stop offset="1" stop-color="#142826"/></linearGradient>
    <linearGradient id="x7-wicker" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c59a62"/><stop offset="1" stop-color="#8e653c"/></linearGradient>
    <radialGradient id="x7-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd992" stop-opacity=".85"/><stop offset="1" stop-color="#ffd992" stop-opacity="0"/></radialGradient>
    <radialGradient id="x7-vig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#07100f" stop-opacity="0"/><stop offset="1" stop-color="#07100f" stop-opacity=".58"/></radialGradient>
    <pattern id="x7-frost" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13 4v18M4 13h18M7 7l12 12M19 7 7 19" stroke="#cfe0ee" stroke-width="1" opacity=".25"/></pattern>
    <clipPath id="x7-glass"><path d="M250 558V260c0-90 54-150 118-150s118 60 118 150v298zM714 558V260c0-90 54-150 118-150s118 60 118 150v298z"/></clipPath>
  </defs>
  <rect width="1200" height="616" fill="url(#x7-wall)"/>
  <rect width="1200" height="616" fill="url(#x7-frost)"/>
  <rect y="0" width="1200" height="20" fill="#0d1e1d"/><rect y="20" width="1200" height="6" fill="#8a7a54"/>
  <rect y="590" width="1200" height="26" fill="#0c1c1b"/><rect y="590" width="1200" height="4" fill="#8a7a54" opacity=".7"/>
  <rect y="616" width="1200" height="224" fill="url(#x7-floor)"/>
  <g stroke="#0b1a18" stroke-width="2" opacity=".5"><path d="M0 660h1200M0 712h1200M0 772h1200M0 826h1200"/><path d="M120 660l110 52M300 616l170 44M640 660l120 52M820 712l130 60M1020 660l160 52M500 712l-90 60M920 616l200 44"/></g>
  <g fill="none" stroke="#3e706a" stroke-width="2" opacity=".35"><path d="M180 760h120v60H180zM460 740h120v80H460zM760 760h120v60H760zM1040 740h100v80h-100z"/></g>

  <!-- застеклённый зимний сад -->
  <g>
    <g clip-path="url(#x7-glass)">
      <rect x="230" y="80" width="640" height="480" fill="url(#x7-sky)"/>
      <circle cx="490" cy="180" r="26" fill="#f4e7c2"/><circle cx="490" cy="180" r="46" fill="#f4e7c2" opacity=".12"/>
      <g fill="#1c3042"><path d="M230 558V430l30-56 30 56v40l34-70 34 70v30l30-50 30 50v58zM830 558V420l34-64 34 64v40l30-56 30 56v30l26-44 26 44v58z"/></g>
      <g fill="#fff" opacity=".85"><circle cx="300" cy="160" r="3"/><circle cx="360" cy="240" r="2"/><circle cx="420" cy="120" r="2.4"/><circle cx="580" cy="200" r="2.6"/><circle cx="660" cy="140" r="2"/><circle cx="780" cy="240" r="3"/><circle cx="880" cy="130" r="2.2"/><circle cx="940" cy="280" r="2"/><circle cx="720" cy="300" r="1.8"/><circle cx="270" cy="320" r="1.8"/><circle cx="610" cy="90" r="2"/><circle cx="340" cy="420" r="1.6"/><circle cx="980" cy="380" r="1.6"/></g>
      <g fill="#cfe0ee" opacity=".55"><path d="M230 520h640v40H230z"/><circle cx="300" cy="520" r="26"/><circle cx="420" cy="520" r="18"/><circle cx="820" cy="520" r="22"/><circle cx="930" cy="520" r="28"/></g>
    </g>
    <g fill="none" stroke="#2a2118" stroke-width="10">
      <path d="M486 110v448M368 558V220c0-64 38-110 86-140M604 558V220c0-64-38-110-86-140M250 380h236M714 380h236M832 558V220c0-64 38-110 86-140M950 558V220c0-64-38-110-86-140M714 380h236"/>
      <path d="M232 558V260c0-88 56-150 136-150s136 62 136 150v298zM714 558V260c0-88 56-150 136-150s136 62 136 150v298z" stroke-width="14" stroke="#1f1811"/>
    </g>
    <g fill="none" stroke="#8f7a56" stroke-width="3" opacity=".7"><path d="M232 558V260c0-88 56-150 136-150s136 62 136 150v298zM714 558V260c0-88 56-150 136-150s136 62 136 150v298z"/></g>
    <path d="M180 558h600M660 558h390" stroke="#223c38" stroke-width="16"/>
  </g>

  <!-- пальмы и растения -->
  <g>
    <path d="M98 606h92l-12 68H110z" fill="#8a4a34"/><path d="M100 620h88" stroke="#d9a05c" stroke-width="5"/>
    <path d="M144 606c-6-86-2-160 10-224M150 430c-36-22-64-52-78-92M152 402c38-18 68-46 88-86M148 480c-38-8-68-24-92-52M154 470c36-4 68-18 94-44" stroke="#2f6b52" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M72 338c-4 26 8 44 30 54M240 316c-18 28-44 48-86 62M56 428c26 8 48 10 68 12M248 426c-26 10-50 24-72 40" stroke="#4f8a6a" stroke-width="4" fill="none"/>
    <path d="M1112 606h-86l10 68h64z" fill="#8a4a34"/>
    <path d="M1068 606c0-72 4-134 14-184M1082 452c-30-16-54-42-64-78M1082 440c30-14 54-38 68-72M1080 500c28-2 52-12 72-32" stroke="#2f6b52" stroke-width="10" fill="none" stroke-linecap="round"/>
  </g>

  <!-- подвесной фонарь и клетка -->
  <g>
    <path d="M612 20v92M912 20v58" stroke="#8a7a54" stroke-width="3"/>
    <path d="M572 112h80l-14-22h-52z" fill="#c59a62"/><rect x="580" y="126" width="64" height="46" rx="8" fill="#f6d48d"/><path d="M596 126v46M612 126v46M628 126v46" stroke="#8a6a3a" stroke-width="3"/><path d="M588 126c0 20 8 34 24 46M636 126c0 20-8 34-24 46" stroke="#8a6a3a" stroke-width="3" fill="none"/>
    <circle cx="612" cy="150" r="118" fill="url(#x7-glow)" opacity=".5"/>
    <path d="M914 78v26" stroke="#8a7a54" stroke-width="3"/>
    <path d="M884 104h60l-8 14h-44zM888 118h52v56c0 12-10 22-26 22s-26-10-26-22z" fill="none" stroke="#e0b565" stroke-width="4"/>
    <path d="M900 118v74M914 118v76M928 118v74M888 140h52M888 166h52" stroke="#e0b565" stroke-width="2.4" opacity=".8"/>
  </g>

  <!-- плетёный диван -->
  <g>
    <path d="M636 618V486c0-26 22-44 50-44h220c28 0 50 18 50 44v132z" fill="url(#x7-wicker)"/>
    <path d="M650 486c0-18 16-30 40-30h212c24 0 40 12 40 30v86H650z" fill="#b98b54"/>
    <g stroke="#7e5a32" stroke-width="3" opacity=".7" fill="none"><path d="M660 500h272M660 530h272M660 560h272M700 456v162M748 456v162M796 456v162M844 456v162M892 456v162M940 456v162"/></g>
    <rect x="612" y="514" width="56" height="126" rx="24" fill="#a37545"/><rect x="924" y="514" width="56" height="126" rx="24" fill="#a37545"/>
    <path d="M654 618v30M942 618v30" stroke="#2f2114" stroke-width="12" stroke-linecap="round"/>
    <g transform="rotate(-8 722 574)"><rect x="690" y="548" width="64" height="58" rx="12" fill="#2f6468"/><path d="M702 566c8 10 24 10 40 0M702 584c8 8 24 8 40 0" stroke="#e0c07a" stroke-width="3.2" fill="none"/></g>
    <g transform="rotate(7 844 574)"><rect x="814" y="548" width="62" height="58" rx="12" fill="#9a3d48"/><path d="M824 568c10 8 24 8 42 0M824 586c10 8 24 8 42 0" stroke="#f0c97a" stroke-width="3.2" fill="none"/></g>
    <path d="M670 624h270v18H670z" fill="#7c5a34"/>
  </g>

  <!-- круглый столик -->
  <g>
    <ellipse cx="452" cy="640" rx="148" ry="32" fill="#3a2818"/><ellipse cx="452" cy="632" rx="148" ry="32" fill="#8f6a3e"/>
    <path d="M452 660v68M404 730c26-14 70-14 96 0" stroke="#2f2114" stroke-width="10" fill="none" stroke-linecap="round"/>
    <ellipse cx="452" cy="632" rx="128" ry="24" fill="none" stroke="#c59a62" stroke-width="3" opacity=".8"/>
  </g>
  <rect width="1200" height="840" fill="url(#x7-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <g fill="#f3e7cd" stroke="#a98b62" stroke-width="1.5"><path d="M310 780l46-12 10 26-46 12zM786 792l44-14 10 26-44 14z"/></g>
  <g stroke="#7e633c" stroke-width="2" fill="none" opacity=".7"><path d="M322 790l26-4M798 802l20-6"/></g>
  <!-- перья -->
  <g fill="#ece6d8" opacity=".9"><path d="M552 716c18-18 42-18 58-4-14 22-38 28-58 4zM600 742c14-22 36-28 56-20-6 24-28 36-56 20zM470 700c22-10 42-4 52 12-20 14-44 10-52-12zM690 742c20-14 42-10 54 6-18 16-42 14-54-6z"/></g>
  <g stroke="#b8b09c" stroke-width="2" fill="none"><path d="M560 712l38-4M606 740l40-18M480 706l38 4M700 746l38-6"/></g>
  <!-- рассыпанные листья -->
  <g fill="#3e7a5c"><path d="M220 760c22-16 44-14 58 2-20 16-42 14-58-2zM340 708c20-12 40-8 50 6-18 12-38 10-50-6zM1050 722c20-14 42-12 54 2-18 16-40 14-54-2zM964 792c18-12 38-8 48 4-16 12-36 10-48-4z"/></g>
  <!-- опрокинутый горшок и земля -->
  <g transform="rotate(-72 236 704)"><path d="M196 690h80l-10 34h-60z" fill="#8a4a34"/><path d="M198 696h76" stroke="#d9a05c" stroke-width="4"/></g>
  <g fill="#3a281c"><circle cx="310" cy="720" r="10"/><circle cx="330" cy="730" r="6"/><circle cx="290" cy="734" r="7"/><circle cx="346" cy="712" r="5"/></g>
  <!-- кошачьи следы на полу -->
  <g fill="#e8dcc4" opacity=".45"><g transform="translate(800 700)"><ellipse cx="0" cy="0" rx="9" ry="7"/><circle cx="-8" cy="-8" r="3"/><circle cx="0" cy="-11" r="3"/><circle cx="8" cy="-8" r="3"/></g><g transform="translate(848 738) rotate(20)"><ellipse cx="0" cy="0" rx="9" ry="7"/><circle cx="-8" cy="-8" r="3"/><circle cx="0" cy="-11" r="3"/><circle cx="8" cy="-8" r="3"/></g><g transform="translate(906 770) rotate(10)"><ellipse cx="0" cy="0" rx="9" ry="7"/><circle cx="-8" cy="-8" r="3"/><circle cx="0" cy="-11" r="3"/><circle cx="8" cy="-8" r="3"/></g></g>
  <g fill="#cfe0ee" opacity=".35"><path d="M552 612l40 0-20 28zM930 620l30 0-14 22z"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x7-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".42"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></linearGradient>
    <radialGradient id="x7-lamp2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".75"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="M612 150 840 200 1030 780H620z" fill="url(#x7-beam)" opacity=".55"/>
  <ellipse cx="612" cy="150" rx="200" ry="170" fill="url(#x7-lamp2)" opacity=".55"/>
  <!-- гирлянда огоньков -->
  <path d="M250 280c110 70 240 84 362 40M832 240c90 50 180 62 270 30" stroke="#8a7a54" stroke-width="2" fill="none"/>
  <g fill="#ffe3a3"><circle cx="292" cy="306" r="5"/><circle cx="350" cy="328" r="5"/><circle cx="414" cy="338" r="5"/><circle cx="480" cy="336" r="5"/><circle cx="548" cy="322" r="5"/><circle cx="870" cy="272" r="5"/><circle cx="930" cy="292" r="5"/><circle cx="996" cy="300" r="5"/><circle cx="1058" cy="292" r="5"/></g>
  <!-- Кузя на плетёном диване -->
  <g transform="translate(760 496)">
    <ellipse cx="54" cy="66" rx="80" ry="12" fill="#2a1a0f" opacity=".4"/>
    <path d="M6 62c-2-26 20-46 52-46 22 0 42 10 52 28 6 10 4 20-2 22-22 8-80 8-102-4z" fill="#9aa29f"/>
    <path d="M92 56c22-18 40-6 32 16-6 16-24 20-38 10" fill="#9aa29f"/>
    <path d="M20 36 10 12l24 14zM62 28l-4-26 22 18z" fill="#9aa29f"/>
    <path d="M22 32 19 22l11 7zM60 26l-3-13 10 10z" fill="#d3a3a3"/>
    <path d="M28 40c12-8 28-10 42-4M24 50c10 4 22 4 34 0" stroke="#4c5656" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M34 40c3 3 8 3 11 0M62 36c3 3 8 3 11 0" stroke="#26343a" stroke-width="3" fill="none"/>
    <circle cx="40" cy="42" r="2.2" fill="#63bfd0"/><circle cx="67" cy="38" r="2.2" fill="#86c76c"/>
    <path d="M52 48v4M46 56c5 5 12 5 16 0" stroke="#394444" stroke-width="2.4" fill="none"/>
  </g>
  <!-- чай на столике -->
  <g transform="translate(410 626)"><ellipse cx="0" cy="4" rx="34" ry="9" fill="#e8e0cf"/><path d="M-18-2h36l-5 14h-26z" fill="#f3e7cd"/><path d="M18 2c10 0 10 10 0 10" stroke="#f3e7cd" stroke-width="4" fill="none"/><path d="M-6-12c-4-8 4-10 0-18M6-12c-4-8 4-10 0-18" stroke="#fff" stroke-width="2.6" opacity=".55" fill="none" stroke-linecap="round"/></g>
  ${sparkles([[360, 270, 6], [470, 200, 4], [700, 360, 6], [900, 410, 5], [280, 560, 5], [1010, 520, 5], [690, 660, 5], [820, 250, 4]], '#ffe8b4')}
</svg>`
  };

  /* ─────────────── Дело 6. Усадьба Авериных ─────────────── */
  R[8] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x8-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#77826a"/><stop offset="1" stop-color="#4d5847"/></linearGradient>
    <pattern id="x8-stripe" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="23" height="46" fill="#ffffff" opacity=".045"/></pattern>
    <linearGradient id="x8-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f86a8"/><stop offset=".5" stop-color="#e7b07c"/><stop offset="1" stop-color="#f6d79c"/></linearGradient>
    <linearGradient id="x8-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4f2e"/><stop offset="1" stop-color="#3d2414"/></linearGradient>
    <linearGradient id="x8-cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f0de"/><stop offset="1" stop-color="#d8c8a8"/></linearGradient>
    <radialGradient id="x8-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7b0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7b0" stop-opacity="0"/></radialGradient>
    <radialGradient id="x8-vig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#0f0d08" stop-opacity="0"/><stop offset="1" stop-color="#0f0d08" stop-opacity=".5"/></radialGradient>
    <clipPath id="x8-vista"><rect x="196" y="96" width="600" height="400" rx="6"/></clipPath>
  </defs>
  <rect width="1200" height="616" fill="url(#x8-wall)"/><rect width="1200" height="616" fill="url(#x8-stripe)"/>
  <rect width="1200" height="22" fill="#2c2016"/><rect y="22" width="1200" height="8" fill="#c9a154"/>
  <rect y="562" width="1200" height="6" fill="#2c2016" opacity=".5"/>
  <rect y="592" width="1200" height="24" fill="#3b2a1a"/><rect y="592" width="1200" height="4" fill="#d9b878" opacity=".7"/>
  <rect y="616" width="1200" height="224" fill="url(#x8-floor)"/>
  <g stroke="#2a170c" stroke-width="2" opacity=".4"><path d="M0 664h1200M0 724h1200M0 792h1200"/><path d="M160 616l-90 56M420 664l-70 56M700 616l10 48M940 664l70 56M1080 616l90 56M520 724l-50 68M860 724l60 68"/></g>

  <!-- панорамное окно в сад -->
  <g>
    <rect x="178" y="78" width="636" height="436" rx="10" fill="#3b2a1a"/>
    <rect x="190" y="90" width="612" height="412" rx="6" fill="#2a1c10"/>
    <g clip-path="url(#x8-vista)">
      <rect x="196" y="96" width="600" height="400" fill="url(#x8-sky)"/>
      <circle cx="620" cy="196" r="34" fill="#ffe6ac" opacity=".9"/><circle cx="620" cy="196" r="70" fill="#ffe6ac" opacity=".18"/>
      <path d="M196 420c70-40 150-46 230-16 88-40 186-34 260 6 40-18 76-20 110-8v94H196z" fill="#7c9a62"/>
      <path d="M196 450c110-18 220-12 310 14 96-18 190-16 290-2v34H196z" fill="#5d8050"/>
      <g fill="#3f6144"><circle cx="250" cy="360" r="54"/><circle cx="300" cy="336" r="46"/><circle cx="770" cy="360" r="50"/><circle cx="820" cy="346" r="42"/><circle cx="706" cy="392" r="30"/><circle cx="360" cy="412" r="26"/></g>
      <path d="M250 404v44M300 372v62M770 400v48M820 380v60" stroke="#4a3524" stroke-width="8"/>
      <g fill="#f8eed8" opacity=".85"><ellipse cx="480" cy="220" rx="54" ry="16"/><ellipse cx="530" cy="210" rx="34" ry="14"/><ellipse cx="700" cy="268" rx="44" ry="12"/></g>
      <path d="M470 450c40-18 70-18 110-4M600 466c30-10 62-10 90 0" stroke="#c9b28a" stroke-width="4" fill="none" opacity=".7"/>
    </g>
    <path d="M396 96v400M596 96v400M796 96v400M196 262h600" stroke="#3b2a1a" stroke-width="12"/>
    <path d="M396 96v400M596 96v400M796 96v400M196 262h600" stroke="#b39359" stroke-width="2" opacity=".6"/>
    <path d="M150 520c24 2 40-10 46-34h12c2 28 16 48 40 54zM842 520c24 2 40-10 46-34h12c2 28 16 48 40 54z" fill="#e6d5b2"/>
    <path d="M146 106c14 4 28 0 38-12h14c8 16 20 22 36 22v24c-24 2-42-6-54-24-10 10-22 14-34 14zM846 106c-14 4-28 0-38-12h-14c-8 16-20 22-36 22v24c24 2 42-6 54-24 10 10 22 14 34 14z" fill="#e6d5b2"/>
  </g>

  <!-- фамильные портреты -->
  <g>
    <rect x="38" y="190" width="112" height="144" rx="4" fill="#b98d4f"/><rect x="48" y="200" width="92" height="124" fill="#3c2f3f"/>
    <path d="M68 308c2-30 14-46 26-46s24 16 26 46z" fill="#7b2c3a"/><circle cx="94" cy="242" r="17" fill="#e6c7a4"/><path d="M76 240c2-16 10-24 18-24s16 8 18 24c-8-10-28-10-36 0z" fill="#5a3e2b"/>
    <rect x="1044" y="190" width="112" height="144" rx="4" fill="#b98d4f"/><rect x="1054" y="200" width="92" height="124" fill="#35414a"/>
    <path d="M1072 308c2-30 14-46 26-46s24 16 26 46z" fill="#2f5c60"/><circle cx="1098" cy="242" r="17" fill="#e6c7a4"/><path d="M1080 238c4-14 10-22 18-22s14 8 18 22c-4 8-32 8-36 0z" fill="#b9b2a4"/>
  </g>

  <!-- люстра -->
  <g>
    <path d="M600 22v42" stroke="#8a6a3a" stroke-width="5"/>
    <path d="M556 76c10-14 78-14 88 0M540 104c16-18 104-18 120 0" stroke="#c9a154" stroke-width="4" fill="none"/>
    <path d="M548 76v38M588 66v48M612 66v48M652 76v38" stroke="#c9a154" stroke-width="3"/>
    <g fill="#ffe1a2"><ellipse cx="548" cy="80" rx="7" ry="12"/><ellipse cx="588" cy="70" rx="7" ry="12"/><ellipse cx="612" cy="70" rx="7" ry="12"/><ellipse cx="652" cy="80" rx="7" ry="12"/></g>
    <circle cx="600" cy="96" r="110" fill="url(#x8-glow)" opacity=".5"/>
    <g fill="#f6ead2"><circle cx="560" cy="128" r="5"/><circle cx="600" cy="140" r="6"/><circle cx="640" cy="128" r="5"/><circle cx="580" cy="150" r="4"/><circle cx="620" cy="150" r="4"/></g>
  </g>

  <!-- сервант с самоваром -->
  <g>
    <rect x="1000" y="420" width="166" height="200" rx="4" fill="#4a2f1c"/><rect x="1008" y="428" width="150" height="80" fill="#2b1a10"/>
    <path d="M1040 470c0-20 10-34 28-34h22c18 0 28 14 28 34v18h-78z" fill="#d9ad5c"/><path d="M1068 436v-18h22v18" fill="none" stroke="#b98d4f" stroke-width="6"/>
    <path d="M1036 480h86" stroke="#8f6229" stroke-width="6"/><path d="M1030 470h-8v14h8M1136 470h8v14h-8" fill="#b98d4f"/>
    <path d="M1040 510v84M1128 510v84" stroke="#2f1c10" stroke-width="8"/>
    <g fill="#e0d6c0"><ellipse cx="1080" cy="532" rx="22" ry="7"/><ellipse cx="1080" cy="528" rx="14" ry="5"/><ellipse cx="1038" cy="548" rx="16" ry="5"/><ellipse cx="1118" cy="560" rx="18" ry="6"/></g>
  </g>

  <!-- обеденный стол -->
  <g>
    <path d="M214 556h772l28 34H186z" fill="#5a3820"/><path d="M214 556h772l8 16H206z" fill="#9c6c3e"/>
    <path d="M214 590h772v86c0 10-10 14-26 14H240c-16 0-26-4-26-14z" fill="url(#x8-cloth)"/>
    <path d="M214 610h772" stroke="#c9b18a" stroke-width="3" opacity=".7"/>
    <path d="M506 590h188l14 100H492z" fill="#2f6468"/><path d="M520 606h160M514 646h172" stroke="#e0b565" stroke-width="3" opacity=".8"/>
    <path d="M240 690v44M960 690v44" stroke="#3b2414" stroke-width="16" stroke-linecap="round"/>
    <g fill="#7b2c36"><path d="M146 470h74v176c0 14-16 22-37 22s-37-8-37-22z"/></g>
    <path d="M162 470v-72c0-18 12-32 21-32s21 14 21 32v72" fill="none" stroke="#7b2c36" stroke-width="12"/>
    <path d="M1040 646c20-14 40-14 60 0M1040 648v20c0 14 12 22 30 22s30-8 30-22v-20" fill="none" stroke="#7b2c36" stroke-width="10"/>
    <path d="M170 606h26M170 650h26M170 700h26" stroke="#e0b565" stroke-width="3" opacity=".7"/>
  </g>
  <rect width="1200" height="840" fill="url(#x8-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <!-- упавший стул -->
  <g transform="rotate(66 190 716)"><path d="M150 676h80v22h-80zM158 698v58M232 698v58M164 712h62" stroke="#5a3820" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M154 700h72v30h-72z" fill="#9a3d48"/></g>
  <!-- рассыпанные листья и лепестки -->
  <g fill="#d98b45"><path d="M320 706c20-12 40-8 50 6-18 12-38 10-50-6zM420 770c18-10 36-8 46 4-16 10-34 8-46-4zM760 728c18-12 38-10 48 4-16 12-34 10-48-4zM1020 760c18-12 38-10 48 4-16 12-34 10-48-4z"/></g>
  <g fill="#8f2f3b"><path d="M560 748c16-10 32-8 42 2-14 12-30 10-42-2zM880 792c16-10 32-8 42 2-14 12-30 10-42-2z"/></g>
  <g fill="#f3e7cd" stroke="#a98b62" stroke-width="1.5"><path d="M382 692l46-10 6 26-46 10zM688 700l44-14 10 26-46 12zM860 672l42-8 4 26-42 8z"/></g>
  <g stroke="#7e633c" stroke-width="2" fill="none" opacity=".7"><path d="M394 702l28-4M700 712l22-6M872 684l20-4"/></g>
  <g fill="none" stroke="#cf9a5c" stroke-width="3" opacity=".8"><path d="M470 690c-8-4-14-2-18 4M490 696c6 6 14 6 20 0M930 706c-8-2-14 0-16 6"/></g>
  <!-- перевёрнутая чашка на полу -->
  <g transform="translate(1088 764) rotate(24)"><path d="M-24 0h48l-6 20h-36z" fill="#f3e7cd"/><path d="M24 6c12 0 12 12 0 12" stroke="#f3e7cd" stroke-width="4" fill="none"/><path d="M-24 0h48" stroke="#3e6d9b" stroke-width="4"/></g>
  <g fill="#8a6a42" opacity=".5"><ellipse cx="1080" cy="808" rx="44" ry="12"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x8-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe3a8" stop-opacity="0"/></linearGradient>
    <radialGradient id="x8-lamp2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".72"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="M396 110 796 110 1010 840H520z" fill="url(#x8-beam)" opacity=".5"/>
  <ellipse cx="600" cy="96" rx="230" ry="170" fill="url(#x8-lamp2)" opacity=".45"/>
  <!-- Кузя на подоконнике -->
  <g transform="translate(650 392)">
    <ellipse cx="54" cy="66" rx="62" ry="10" fill="#2a1a0f" opacity=".35"/>
    <path d="M4 62c-2-26 20-46 50-46 22 0 40 10 50 27 6 10 4 20-2 22-20 8-76 8-98-3z" fill="#8b9491"/>
    <path d="M86 56c20-18 38-6 30 16-6 14-22 18-36 10" fill="#8b9491"/>
    <path d="M18 36 8 12l24 14zM58 28l-4-26 22 18z" fill="#8b9491"/>
    <path d="M20 32 17 22l11 7zM56 26l-3-13 10 10z" fill="#d3a3a3"/>
    <path d="M26 40c12-8 28-10 42-4M22 50c10 4 22 4 34 0" stroke="#4c5656" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M32 40c3 3 8 3 11 0M60 36c3 3 8 3 11 0" stroke="#26343a" stroke-width="3" fill="none"/>
    <circle cx="38" cy="42" r="2.2" fill="#63bfd0"/><circle cx="65" cy="38" r="2.2" fill="#86c76c"/>
    <path d="M50 48v4M44 56c5 5 12 5 16 0" stroke="#394444" stroke-width="2.4" fill="none"/>
  </g>
  <!-- ваза с полевыми цветами на столе -->
  <g transform="translate(470 606)">
    <path d="M-16 0h32l10 24c4 12-4 20-14 20h-24c-10 0-18-8-14-20z" fill="#2f6468"/>
    <path d="M0 0c0-34 4-64 16-96M4-34c12-8 26-24 30-42M12-62c-8-2-16-8-20-18" stroke="#4f7a4c" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="#f4e3b0"><circle cx="16" cy="-100" r="10"/><circle cx="36" cy="-80" r="9"/><circle cx="-10" cy="-84" r="8"/></g>
    <g fill="#c9782f"><circle cx="16" cy="-100" r="4"/><circle cx="36" cy="-80" r="3.5"/><circle cx="-10" cy="-84" r="3"/></g>
  </g>
  ${sparkles([[330, 260, 6], [460, 330, 5], [720, 260, 5], [880, 430, 6], [300, 620, 5], [700, 560, 5], [960, 300, 4], [560, 180, 4]], '#fff0c8')}
</svg>`
  };

  /* ─────────────── Дело 8. Особняк Дубковых ─────────────── */
  R[9] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x9-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#552b3f"/><stop offset="1" stop-color="#2f1624"/></linearGradient>
    <pattern id="x9-pat" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M30 6c12 12 12 24 0 36-12-12-12-24 0-36zM30 42c6 6 6 12 0 18-6-6-6-12 0-18z" fill="none" stroke="#e0b565" stroke-width="1.1" opacity=".24"/></pattern>
    <linearGradient id="x9-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c2a1c"/><stop offset="1" stop-color="#24120c"/></linearGradient>
    <linearGradient id="x9-sofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f3648"/><stop offset="1" stop-color="#571c2b"/></linearGradient>
    <linearGradient id="x9-marble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6dccb"/><stop offset="1" stop-color="#9b8e7a"/></linearGradient>
    <radialGradient id="x9-fire" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#ffb04a" stop-opacity=".95"/><stop offset=".5" stop-color="#e05c2a" stop-opacity=".5"/><stop offset="1" stop-color="#e05c2a" stop-opacity="0"/></radialGradient>
    <radialGradient id="x9-vig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#0e0709" stop-opacity="0"/><stop offset="1" stop-color="#0e0709" stop-opacity=".55"/></radialGradient>
  </defs>
  <rect width="1200" height="616" fill="url(#x9-wall)"/><rect width="1200" height="616" fill="url(#x9-pat)"/>
  <rect width="1200" height="22" fill="#1d0e15"/><rect y="22" width="1200" height="8" fill="#c9a154"/>
  <rect y="592" width="1200" height="24" fill="#1d0e15"/><rect y="592" width="1200" height="4" fill="#c9a154" opacity=".7"/>
  <rect y="616" width="1200" height="224" fill="url(#x9-floor)"/>
  <g stroke="#170b07" stroke-width="2" opacity=".45"><path d="M0 664h1200M0 724h1200M0 792h1200"/><path d="M180 616l-110 48M420 664l-80 60M700 616l40 48M920 664l90 60M1080 616l110 48M540 724l-50 68M860 724l70 68"/></g>

  <!-- тяжёлые шторы и окно -->
  <g>
    <rect x="36" y="86" width="250" height="430" rx="6" fill="#24120d"/>
    <rect x="50" y="100" width="222" height="402" fill="#1d2b45"/>
    <path d="M50 420c50-30 130-30 222-4v86H50z" fill="#141d31"/><circle cx="228" cy="160" r="26" fill="#f8e4b0" opacity=".85"/>
    <path d="M161 100v402M50 290h222" stroke="#24120d" stroke-width="10"/>
    <path d="M30 92h268v26c-40 20-88 20-126 2-42 20-92 18-142-2z" fill="#7b2030"/>
    <path d="M60 118c-10 120-8 260 8 388h44c-16-130-18-270-6-392z" fill="#8f2a3b"/>
    <path d="M320 118c10 120 8 260-8 388h-44c16-130 18-270 6-392z" fill="#8f2a3b"/>
    <path d="M74 160c-6 90-4 200 6 300M306 160c6 90 4 200-6 300" stroke="#d9a85c" stroke-width="5" fill="none"/>
    <path d="M352 96c-10 130-4 280 30 386h-50c-16-126-12-270 20-386z" fill="#6b1a29"/>
  </g>

  <!-- лестница с перилами -->
  <g>
    <path d="M36 616h250l-190-122H36z" fill="#5a3820"/><path d="M36 616h250v-8H44z" fill="#2a170c"/>
    <path d="M96 494 318 336M60 530 282 372" stroke="#b98d4f" stroke-width="9" stroke-linecap="round"/>
    <path d="M100 492l18 34M160 448l18 34M220 404l18 34M280 362l18 34M64 528l18 36M124 484l18 36M184 440l18 36M244 396l18 36" stroke="#8f6229" stroke-width="5"/>
    <path d="M330 344v-92c0-40 36-64 70-46 20 10 26 30 26 54v44" fill="none" stroke="#8f6229" stroke-width="10"/>
    <path d="M300 330h44v-26h-44z" fill="#b98d4f"/><path d="M70 536h44v-26H70z" fill="#b98d4f"/>
  </g>

  <!-- камин -->
  <g>
    <rect x="786" y="208" width="320" height="48" rx="4" fill="url(#x9-marble)"/>
    <rect x="802" y="256" width="288" height="360" fill="#3a2016"/>
    <path d="M842 616V420c0-70 38-118 104-118s104 48 104 118v196z" fill="#140b08"/>
    <path d="M862 616V426c0-58 32-100 84-100s84 42 84 100v190z" fill="#22120d"/>
    <g><path d="M900 616c-20-44 4-76 26-108 8 22 26 26 38 10 16 24 28 58 10 98z" fill="#e8642a"/><path d="M926 616c-10-28 8-46 22-68 8 18 20 22 26 10 10 18 16 40 4 58z" fill="#ffc24f"/><path d="M956 616c-4-16 6-26 14-38 6 14 12 20 16 12 6 10 8 18 2 26z" fill="#fff0b0"/></g>
    <circle cx="946" cy="560" r="180" fill="url(#x9-fire)" opacity=".7"/>
    <g fill="#5a3820"><rect x="878" y="610" width="136" height="16" rx="4"/></g>
    <rect x="770" y="614" width="352" height="16" fill="url(#x9-marble)"/>
    <rect x="768" y="630" width="356" height="30" fill="#2a170c"/>
    <!-- зеркало над камином -->
    <path d="M846 62c0-32 24-50 52-50h98c28 0 52 18 52 50v122H846z" fill="#b98d4f"/>
    <path d="M862 76c0-24 18-38 40-38h90c22 0 40 14 40 38v94H862z" fill="#60798a"/>
    <path d="M884 130c30-24 70-26 130-8M874 112c22-22 44-28 68-22" stroke="#a9c0cd" stroke-width="4" fill="none" opacity=".6"/>
    <g transform="translate(954 188)"><rect x="-18" y="0" width="14" height="34" fill="#f0cf95"/><rect x="4" y="0" width="14" height="34" fill="#f0cf95"/><path d="M-11 0v-8a6 6 0 0 1 12 0v8M11 0v-8a6 6 0 0 1 12 0v8" fill="none" stroke="#f0cf95" stroke-width="3"/></g>
  </g>

  <!-- граммофон на каминной полке -->
  <g transform="translate(828 196)">
    <rect x="0" y="0" width="54" height="32" rx="4" fill="#4a2a18"/><circle cx="24" cy="20" r="10" fill="#221a16"/><circle cx="24" cy="20" r="3" fill="#a53d49"/>
    <path d="M32 16C46 6 56-10 64-30c8 6 10 24 4 32-8 8-22 6-32 2z" fill="#d9a84f"/>
  </g>

  <!-- кожаный диван честерфилд -->
  <g>
    <path d="M366 628V480c0-28 24-44 56-44h252c32 0 56 16 56 44v148z" fill="url(#x9-sofa)"/>
    <path d="M380 480c0-20 18-32 46-32h244c28 0 46 12 46 32v92H380z" fill="#9d3f51"/>
    <g fill="#5a1b2a"><circle cx="430" cy="490" r="4"/><circle cx="502" cy="474" r="4"/><circle cx="574" cy="490" r="4"/><circle cx="646" cy="474" r="4"/><circle cx="702" cy="490" r="4"/></g>
    <path d="M424 476c10 10 20 10 30 0M496 460c10 10 20 10 30 0M568 476c10 10 20 10 30 0M640 460c10 10 20 10 30 0" stroke="#6e2435" stroke-width="3" fill="none"/>
    <rect x="338" y="520" width="58" height="114" rx="24" fill="#7c2c3d"/><rect x="692" y="520" width="58" height="114" rx="24" fill="#7c2c3d"/>
    <path d="M388 628v28M700 628v28" stroke="#24110e" stroke-width="12" stroke-linecap="round"/>
    <path d="M380 628h328v22H380z" fill="#5b1e2d"/>
    <g transform="rotate(-7 432 570)"><rect x="402" y="546" width="60" height="54" rx="12" fill="#d9a84f"/><path d="M412 562h40M412 576h40" stroke="#8f2a3b" stroke-width="4"/></g>
  </g>

  <!-- ковёр -->
  <g>
    <path d="M268 700h668l90 140H188z" fill="#5b1e2d"/>
    <path d="M304 716h596l66 108H242z" fill="#7d2a3b"/>
    <path d="M340 732h526l48 76H296z" fill="none" stroke="#e0b565" stroke-width="4" opacity=".8"/>
    <path d="M400 770h400M520 770l80 38M620 770l-30 38" stroke="#e0b565" stroke-width="2.4" opacity=".55" fill="none"/>
    <g fill="#2e5a5c"><path d="M420 730l40 18-40 18-40-18zM760 730l40 18-40 18-40-18z"/></g>
  </g>
  <rect width="1200" height="840" fill="url(#x9-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <!-- рассыпанные купюры -->
  <g fill="#c9d4a8" stroke="#5f6b48" stroke-width="1.6"><rect x="292" y="724" width="64" height="32" rx="3" transform="rotate(-16 324 740)"/><rect x="352" y="746" width="64" height="32" rx="3" transform="rotate(10 384 762)"/><rect x="756" y="770" width="64" height="32" rx="3" transform="rotate(-8 788 786)"/><rect x="820" y="742" width="64" height="32" rx="3" transform="rotate(22 852 758)"/></g>
  <g fill="none" stroke="#5f6b48" stroke-width="2"><ellipse cx="316" cy="740" rx="12" ry="9" transform="rotate(-16 324 740)"/><ellipse cx="386" cy="762" rx="12" ry="9" transform="rotate(10 384 762)"/><ellipse cx="786" cy="784" rx="12" ry="9" transform="rotate(-8 788 786)"/><ellipse cx="854" cy="756" rx="12" ry="9" transform="rotate(22 852 758)"/></g>
  <!-- игральные карты -->
  <g fill="#f6ecd7" stroke="#9a7d55" stroke-width="1.6"><rect x="470" y="738" width="36" height="50" rx="4" transform="rotate(-18 488 763)"/><rect x="500" y="752" width="36" height="50" rx="4" transform="rotate(12 518 777)"/><rect x="536" y="742" width="36" height="50" rx="4" transform="rotate(-4 554 767)"/></g>
  <g fill="#a53d49"><path d="M486 768c-8-8-2-14 2-10 4-4 10 2 2 10l-2 4zM556 766c-8-8-2-14 2-10 4-4 10 2 2 10l-2 4z"/></g>
  <!-- разбитая ваза и осколки -->
  <g transform="translate(1010 780)"><path d="M-36 0c4-30 20-42 36-42s32 12 36 42z" fill="#7b2c3c"/><path d="M-18 8l12-8 6 10-12 10zM22 10l10-12 10 8-10 14zM-2 22l10-8 8 8-10 12z" fill="#9a3d50"/></g>
  <g fill="#d9a84f"><path d="M270 786l16 6-10 14-14-8zM640 802l14-6 6 14-14 6zM920 806l16-4 2 16-16 2z"/></g>
  <!-- упавшая рамка -->
  <g transform="translate(650 690) rotate(14)"><rect x="-44" y="-30" width="88" height="60" fill="#b98d4f"/><rect x="-36" y="-22" width="72" height="44" fill="#3c2f3f"/><path d="M-16 12c2-16 8-26 16-26s14 10 16 26z" fill="#7b2c3a"/><circle cx="0" cy="-4" r="8" fill="#e6c7a4"/></g>
  <!-- бумаги -->
  <g fill="#f3e7cd" stroke="#a98b62" stroke-width="1.5"><path d="M790 690l46-10 8 26-46 10zM566 798l44-12 10 26-44 12z"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <radialGradient id="x9-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb65c" stop-opacity=".55"/><stop offset="1" stop-color="#ffb65c" stop-opacity="0"/></radialGradient>
    <radialGradient id="x9-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".65"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="946" cy="540" rx="300" ry="230" fill="url(#x9-glow)" opacity=".75"/>
  <ellipse cx="500" cy="240" rx="240" ry="190" fill="url(#x9-lamp)" opacity=".4"/>
  <!-- Кузя на диване -->
  <g transform="translate(482 512)">
    <ellipse cx="60" cy="96" rx="78" ry="12" fill="#2a0e13" opacity=".45"/>
    <path d="M8 92c-2-28 20-48 56-48 24 0 46 10 56 28 6 10 6 20 0 22-24 8-88 8-112-2z" fill="#7d8784"/>
    <path d="M104 82c22-18 40-4 32 18-6 16-24 22-40 12" fill="#7d8784"/>
    <path d="M24 52 14 28l24 14zM68 44l-4-26 22 18z" fill="#7d8784"/>
    <path d="M26 48 23 38l11 7zM66 42l-3-13 10 10z" fill="#d3a3a3"/>
    <path d="M32 56c12-8 28-10 42-4M28 66c10 4 22 4 34 0" stroke="#414c4d" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M38 56c3 3 8 3 11 0M66 52c3 3 8 3 11 0" stroke="#1f2c30" stroke-width="3" fill="none"/>
    <circle cx="44" cy="58" r="2.2" fill="#63bfd0"/><circle cx="71" cy="54" r="2.2" fill="#86c76c"/>
    <path d="M56 64v4M50 72c5 5 12 5 16 0" stroke="#394444" stroke-width="2.4" fill="none"/>
  </g>
  <!-- букет на камине -->
  <g transform="translate(1080 206)">
    <path d="M-16 0h32l8 26c2 12-6 20-16 20h-16c-10 0-18-8-16-20z" fill="#e6dccb"/>
    <path d="M0 0c0-26 4-48 14-70M-4-24c-12-8-22-20-26-36M10-44c12-8 20-20 24-34" stroke="#5d8050" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="#c15764"><circle cx="14" cy="-74" r="11"/><circle cx="-30" cy="-62" r="10"/><circle cx="34" cy="-80" r="9"/></g>
    <g fill="#f6d58a"><circle cx="14" cy="-74" r="3.5"/><circle cx="-30" cy="-62" r="3.5"/><circle cx="34" cy="-80" r="3"/></g>
  </g>
  ${sparkles([[340, 320, 6], [470, 220, 5], [680, 300, 5], [860, 420, 6], [300, 600, 5], [760, 620, 5], [1060, 420, 5], [610, 150, 4]], '#ffe3a8')}
</svg>`
  };

  /* ─────────────── Дело 9. Участок на Петроградке ─────────────── */
  R[10] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x10-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4057"/><stop offset="1" stop-color="#1a2839"/></linearGradient>
    <linearGradient id="x10-oak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4728"/><stop offset="1" stop-color="#3a2414"/></linearGradient>
    <linearGradient id="x10-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101d33"/><stop offset=".6" stop-color="#2a3c5a"/><stop offset="1" stop-color="#6c5b6e"/></linearGradient>
    <linearGradient id="x10-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55321d"/><stop offset="1" stop-color="#2a170e"/></linearGradient>
    <radialGradient id="x10-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".85"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></radialGradient>
    <radialGradient id="x10-vig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#070b12" stop-opacity="0"/><stop offset="1" stop-color="#070b12" stop-opacity=".55"/></radialGradient>
    <clipPath id="x10-win"><rect x="86" y="110" width="330" height="340" rx="6"/></clipPath>
  </defs>
  <rect width="1200" height="616" fill="url(#x10-wall)"/>
  <rect y="392" width="1200" height="224" fill="url(#x10-oak)"/>
  <g stroke="#2a170c" stroke-width="2" opacity=".5"><path d="M0 440h1200M0 510h1200M0 570h1200M150 392v224M450 392v224M760 392v224M1040 392v224"/></g>
  <rect width="1200" height="20" fill="#111a26"/><rect y="20" width="1200" height="6" fill="#b39359"/>
  <rect y="384" width="1200" height="14" fill="#2a170c"/><rect y="384" width="1200" height="4" fill="#c9a154" opacity=".7"/>
  <rect y="592" width="1200" height="24" fill="#1a0f09"/><rect y="592" width="1200" height="4" fill="#c9a154" opacity=".6"/>
  <rect y="616" width="1200" height="224" fill="url(#x10-floor)"/>
  <g stroke="#1d1009" stroke-width="2" opacity=".45"><path d="M0 664h1200M0 724h1200M0 792h1200"/><path d="M150 616l-100 48M380 664l-80 60M660 616l20 48M900 664l80 60M1080 616l100 48M500 724l-40 68M840 724l70 68"/></g>

  <!-- окно с дождливой улицей -->
  <g>
    <rect x="68" y="92" width="366" height="376" rx="10" fill="#23150d"/>
    <rect x="80" y="104" width="342" height="352" rx="6" fill="#3d2817"/>
    <g clip-path="url(#x10-win)">
      <rect x="86" y="110" width="330" height="340" fill="url(#x10-sky)"/>
      <g fill="#121b2c"><path d="M86 450V330h44v-40h40v24h36v-58h34v42h44v34h40v-52h36v52h56v118z"/></g>
      <g fill="#efc26a" opacity=".9"><rect x="126" y="350" width="9" height="12"/><rect x="164" y="318" width="9" height="12"/><rect x="242" y="290" width="9" height="12"/><rect x="276" y="344" width="9" height="12"/><rect x="344" y="326" width="9" height="12"/><rect x="378" y="360" width="9" height="12"/></g>
      <g><path d="M286 448V268" stroke="#0e1626" stroke-width="7"/><path d="M262 270c0-12 10-22 24-22s24 10 24 22c0 6-8 8-24 8s-24-2-24-8z" fill="#f5cf7c"/><circle cx="286" cy="272" r="58" fill="#f5cf7c" opacity=".16"/></g>
      <g stroke="#9fb2cc" stroke-width="2" opacity=".36"><path d="M120 150l-14 30M180 190l-14 30M250 140l-14 30M320 200l-14 30M380 160l-14 30M150 260l-14 30M226 250l-14 30M350 280l-14 30M290 190l-14 30M390 270l-14 30"/></g>
      <g fill="#0d1522" opacity=".8"><path d="M86 448c40-22 80-26 120-10 50-20 100-18 150 2 20-8 40-8 60 0v10z"/></g>
    </g>
    <path d="M251 104v352M86 282h330" stroke="#23150d" stroke-width="12"/>
    <path d="M251 104v352M86 282h330" stroke="#b39359" stroke-width="2" opacity=".6"/>
    <path d="M54 470c30 0 50-10 60-32h12c2 24 20 40 50 46zM446 470c-30 0-50-10-60-32h-12c-2 24-20 40-50 46z" fill="#2a472f"/>
    <path d="M54 112h18c8 22 22 32 40 34v26c-24 0-44-10-58-30zM446 112h-18c-8 22-22 32-40 34v26c24 0 44-10 58-30z" fill="#2a472f"/>
  </g>

  <!-- доска с бумагами -->
  <g>
    <rect x="512" y="108" width="290" height="212" rx="6" fill="#3a2414"/><rect x="522" y="118" width="270" height="192" rx="3" fill="#b98d4f"/>
    <g fill="#f3e7cd" stroke="#9a7d55" stroke-width="1.5"><rect x="544" y="140" width="66" height="84" transform="rotate(-4 577 182)"/><rect x="626" y="134" width="62" height="78" transform="rotate(5 657 173)"/><rect x="704" y="150" width="66" height="70" transform="rotate(-3 737 185)"/><rect x="560" y="238" width="94" height="52" transform="rotate(2 607 264)"/><rect x="676" y="234" width="86" height="56" transform="rotate(-4 719 262)"/></g>
    <g stroke="#8a6a42" stroke-width="2" fill="none" opacity=".7"><path d="M554 160h44M554 172h40M554 184h46M554 196h30M636 152h40M636 164h34M636 176h38M714 166h44M714 178h34M572 252h66M572 264h48M688 248h58M688 260h44"/></g>
    <g fill="#b83c45"><circle cx="577" cy="142" r="4"/><circle cx="657" cy="136" r="4"/><circle cx="737" cy="152" r="4"/><circle cx="607" cy="240" r="4"/><circle cx="719" cy="236" r="4"/></g>
    <path d="M548 202c20-8 34-22 40-42M648 206c-8 10-18 14-30 12" stroke="#b83c45" stroke-width="2.4" fill="none" stroke-dasharray="4 4"/>
  </g>

  <!-- портрет и часы -->
  <g>
    <rect x="836" y="104" width="150" height="190" rx="4" fill="#b98d4f"/><rect x="848" y="116" width="126" height="166" fill="#31414f"/>
    <path d="M876 282c2-42 18-64 36-64s34 22 36 64z" fill="#273d5b"/><circle cx="912" cy="190" r="24" fill="#e6c7a4"/>
    <path d="M884 188c2-22 12-34 28-34s26 12 28 34c-8 8-48 8-56 0z" fill="#e9e2d0"/><path d="M886 188c18-10 34-10 52 0" stroke="#6b5a45" stroke-width="3" fill="none"/>
    <rect x="878" y="140" width="66" height="12" rx="2" fill="#e0b565"/>
  </g>

  <!-- книжный шкаф -->
  <g>
    <rect x="1000" y="100" width="176" height="500" rx="6" fill="#3a2414"/>
    <rect x="1012" y="112" width="152" height="476" fill="#2a170c"/>
    <g fill="#5a3820"><rect x="1008" y="232" width="160" height="12"/><rect x="1008" y="354" width="160" height="12"/><rect x="1008" y="476" width="160" height="12"/></g>
    <g><rect x="1022" y="150" width="22" height="82" fill="#8f3b32"/><rect x="1046" y="160" width="18" height="72" fill="#c59b57"/><rect x="1066" y="144" width="24" height="88" fill="#2f6468"/><rect x="1092" y="156" width="18" height="76" fill="#7c2c3d"/><rect x="1112" y="148" width="22" height="84" fill="#d0a657"/><rect x="1136" y="162" width="18" height="70" fill="#4c6a58"/></g>
    <g><rect x="1022" y="276" width="24" height="78" fill="#2f6468"/><rect x="1048" y="266" width="20" height="88" fill="#8f3b32"/><rect x="1070" y="284" width="24" height="70" fill="#c59b57"/><rect x="1096" y="270" width="20" height="84" fill="#4c6a58"/><rect x="1120" y="280" width="20" height="74" fill="#7c2c3d"/></g>
    <g fill="#d9c8a7"><rect x="1024" y="400" width="50" height="76" rx="3"/><rect x="1082" y="392" width="60" height="84" rx="3" fill="#c9b28a"/></g>
    <g stroke="#8a6a42" stroke-width="2" fill="none"><path d="M1034 416h30M1034 430h24M1092 408h40M1092 422h32"/></g>
    <g><rect x="1024" y="512" width="22" height="76" fill="#c59b57"/><rect x="1048" y="520" width="20" height="68" fill="#2f6468"/><rect x="1070" y="506" width="26" height="82" fill="#8f3b32"/><rect x="1098" y="524" width="18" height="64" fill="#d0a657"/><rect x="1118" y="510" width="24" height="78" fill="#7c2c3d"/></g>
    <path d="M1000 100h176v20H1000z" fill="#4a2f1c"/>
  </g>

  <!-- стол с зелёной лампой -->
  <g>
    <path d="M336 562h560l26 36H310z" fill="#6b4426"/><path d="M336 562h560l8 16H328z" fill="#a5743f"/>
    <path d="M332 598h568v34H332z" fill="#3d2615"/>
    <rect x="364" y="612" width="96" height="80" rx="4" fill="#4a2f1c"/><circle cx="412" cy="652" r="7" fill="#d9ad5c"/>
    <rect x="772" y="632" width="90" height="90" rx="4" fill="#4a2f1c"/><rect x="782" y="642" width="70" height="24" fill="#2a170c"/>
    <path d="M330 632v42M902 632v42" stroke="#2a170c" stroke-width="14" stroke-linecap="round"/>
    <!-- лампа -->
    <g transform="translate(398 474)">
      <ellipse cx="0" cy="90" rx="36" ry="9" fill="#b98d4f"/><path d="M-5 86c0-20 4-32 5-46 1 14 5 26 5 46z" fill="#8f6229"/>
      <path d="M-46 40c0-26 18-44 46-44s46 18 46 44z" fill="#2f6f5c"/><path d="M-46 40h92" stroke="#173d33" stroke-width="6"/>
      <path d="M-34 22c8-14 20-20 34-20" stroke="#7fc7a8" stroke-width="5" fill="none" opacity=".6"/>
      <circle cx="0" cy="50" r="92" fill="url(#x10-lamp)" opacity=".7"/>
    </g>
    <!-- стул за столом -->
    <path d="M560 420h120c20 0 34 14 34 34v140H540V454c0-20 10-34 20-34z" fill="#6b4028"/>
    <path d="M576 440h88v118h-88z" fill="#8f2f3b"/><path d="M576 480h88M576 520h88" stroke="#5b1e2d" stroke-width="4"/>
  </g>
  <!-- вешалка -->
  <g>
    <path d="M930 460v-170M930 290c-14 0-24-8-24-22 0-12 10-20 20-20M930 288c12-4 20-14 18-28" stroke="#8f6229" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M884 330c12-22 38-28 60-12l22 22-20 24c-14-18-36-24-62-14z" fill="#4c607a"/>
    <path d="M884 330c-10 30-10 64 2 96l18-4c-8-28-8-54-2-78z" fill="#3c5069"/>
    <path d="M902 260c28 2 48 12 58 26l-14 16c-14-14-30-20-48-20z" fill="#29394f"/>
    <path d="M946 252c10 4 22 4 30 0l-4 14h-24z" fill="#29394f"/>
  </g>
  <rect width="1200" height="840" fill="url(#x10-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <!-- скомканные бумаги -->
  <g fill="#f3e7cd" stroke="#a98b62" stroke-width="1.6"><path d="M300 776l18-18 24 6 8 24-18 16-26-6zM772 742l16-16 22 6 6 22-16 14-24-6zM960 790l20-18 24 8 6 24-20 14-26-6zM424 706l14-14 20 4 6 20-14 14-22-6z"/></g>
  <g stroke="#a98b62" stroke-width="2" fill="none" opacity=".8"><path d="M306 776l14 4 16-10M778 742l12 4 14-8M966 790l14 6 16-10"/></g>
  <!-- рассыпанные листы -->
  <g fill="#f3e7cd" stroke="#a98b62" stroke-width="1.5"><path d="M492 772l54-8 6 34-54 8zM556 790l48-14 10 32-50 14zM640 764l50-6 4 32-50 6z"/></g>
  <g stroke="#8a6a42" stroke-width="2" fill="none" opacity=".65"><path d="M504 782l32-4M506 792l26-4M566 798l26-8M650 776l32-4M652 786l24-2"/></g>
  <!-- опрокинутая чернильница и клякса -->
  <g transform="translate(884 760) rotate(-24)"><rect x="-18" y="-16" width="36" height="32" rx="5" fill="#2c3f58"/><rect x="-12" y="-24" width="24" height="10" rx="3" fill="#1c2b3e"/><path d="M-10 4h20" stroke="#d9ad5c" stroke-width="4"/></g>
  <path d="M872 782c26-10 58-2 74 16 12 16-8 28-34 24-24-4-52-18-40-40z" fill="#1e2b44" opacity=".75"/>
  <!-- упавшая папка -->
  <g transform="translate(704 692) rotate(-10)"><rect x="-50" y="-36" width="100" height="72" rx="4" fill="#8f3b32"/><rect x="-42" y="-28" width="84" height="56" fill="#b98d4f"/><text x="0" y="6" font-size="16" font-family="Georgia,serif" fill="#3a2414" text-anchor="middle">Дело</text></g>
  <!-- зонт -->
  <g transform="translate(236 690) rotate(78)"><path d="M-60 0c6-26 28-42 60-42s54 16 60 42c-10-8-20-8-30 0-10-8-20-8-30 0-10-8-20-8-30 0-10-8-20-8-30 0z" fill="#3a4a6b"/><path d="M0-42v72c0 12 14 14 18 4" fill="none" stroke="#b98d4f" stroke-width="5"/></g>
  <!-- чайные следы -->
  <g fill="none" stroke="#6b4426" stroke-width="3" opacity=".45"><circle cx="620" cy="742" r="18"/><circle cx="660" cy="756" r="18"/><path d="M602 736c2-10 10-16 20-16"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="x10-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".4"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></linearGradient>
  </defs>
  <path d="M398 482 520 500 800 840H520z" fill="url(#x10-beam)" opacity=".55"/>
  <!-- Кузя на столе рядом с лампой -->
  <g transform="translate(624 494)">
    <ellipse cx="54" cy="66" rx="72" ry="11" fill="#1a0e08" opacity=".45"/>
    <path d="M2 62c-2-26 20-46 52-46 24 0 44 10 54 28 6 10 4 20-2 22-22 8-82 8-104-4z" fill="#8b9491"/>
    <path d="M96 56c22-18 40-6 32 16-6 14-24 20-38 10" fill="#8b9491"/>
    <path d="M18 36 8 12l24 14zM60 28l-4-26 22 18z" fill="#8b9491"/>
    <path d="M20 32 17 22l11 7zM58 26l-3-13 10 10z" fill="#d3a3a3"/>
    <path d="M26 40c12-8 28-10 42-4M22 50c10 4 22 4 34 0" stroke="#4c5656" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M32 40c3 3 8 3 11 0M62 36c3 3 8 3 11 0" stroke="#26343a" stroke-width="3" fill="none"/>
    <circle cx="38" cy="42" r="2.2" fill="#63bfd0"/><circle cx="67" cy="38" r="2.2" fill="#86c76c"/>
    <path d="M52 48v4M46 56c5 5 12 5 16 0" stroke="#394444" stroke-width="2.4" fill="none"/>
  </g>
  <!-- кружка с паром -->
  <g transform="translate(800 548)">
    <path d="M-20 0h40l-4 30h-32z" fill="#e8e0cf"/><path d="M20 6c14 0 14 18 0 18" fill="none" stroke="#e8e0cf" stroke-width="5"/><path d="M-20 4h40" stroke="#3e6d9b" stroke-width="5"/>
    <path d="M-8-10c-6-10 6-14 0-26M8-10c-6-10 6-14 0-26" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>
  </g>
  ${sparkles([[350, 300, 6], [480, 240, 5], [700, 250, 5], [910, 340, 6], [300, 560, 5], [600, 700, 5], [960, 580, 5], [760, 400, 4]], '#ffe8b4')}
</svg>`
  };
})();
