/* Граф Аверин · Уютные дела — пять рисованных комнат: фон, беспорядок и уют. */
(function () {
  const ROOMS = {};

  /* ─────────────── Дело 1. Кабинет на Фонтанке ─────────────── */
  ROOMS[1] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="r1-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#45635c"/><stop offset="1" stop-color="#273f3c"/></linearGradient>
    <pattern id="r1-damask" width="68" height="68" patternUnits="userSpaceOnUse"><path d="M34 7c9 8 10 17 0 26-10-9-9-18 0-26zm0 28c9 8 10 17 0 26-10-9-9-18 0-26zM7 34c8-9 17-10 26 0-9 10-18 9-26 0zm30 0c8-9 17-10 26 0-9 10-18 9-26 0z" fill="none" stroke="#d3b479" stroke-width="1.1" opacity=".28"/></pattern>
    <linearGradient id="r1-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3450"/><stop offset=".55" stop-color="#786078"/><stop offset="1" stop-color="#e6a774"/></linearGradient>
    <linearGradient id="r1-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c3925"/><stop offset="1" stop-color="#2f1a11"/></linearGradient>
    <linearGradient id="r1-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3420"/><stop offset="1" stop-color="#341c12"/></linearGradient>
    <linearGradient id="r1-leather" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b2a38"/><stop offset="1" stop-color="#4d1722"/></linearGradient>
    <linearGradient id="r1-lamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5d189"/><stop offset="1" stop-color="#c88a44"/></linearGradient>
    <radialGradient id="r1-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd88c" stop-opacity=".75"/><stop offset="1" stop-color="#ffd88c" stop-opacity="0"/></radialGradient>
    <radialGradient id="r1-vig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#0e0a08" stop-opacity="0"/><stop offset="1" stop-color="#0e0a08" stop-opacity=".55"/></radialGradient>
    <clipPath id="r1-winclip"><path d="M88 506V200a130 130 0 0 1 260 0v306z"/></clipPath>
  </defs>
  <rect width="1200" height="616" fill="url(#r1-wall)"/><rect width="1200" height="616" fill="url(#r1-damask)"/>
  <rect width="1200" height="22" fill="#20140f"/><rect y="22" width="1200" height="9" fill="#8d7043"/><rect y="31" width="1200" height="4" fill="#1e130f" opacity=".55"/>
  <rect y="596" width="1200" height="20" fill="#231510"/><rect y="596" width="1200" height="4" fill="#a98b57" opacity=".75"/>
  <rect y="616" width="1200" height="224" fill="url(#r1-floor)"/>
  <g stroke="#23130c" stroke-width="2" opacity=".45"><path d="M0 664h1200M0 716h1200M0 772h1200M0 822h1200"/><path d="M110 616v48M310 664v52M170 716v56M420 772v50M60 772v68M570 664v52M770 716v56M690 772v50M930 664v52M1050 716v56M880 772v50M1150 616v48"/><path d="M310 664l110 52M420 772l150 50M770 716l160 56M930 664l120 52" opacity=".5"/></g>

  <!-- окно с вечерним Петербургом -->
  <g>
    <path d="M70 522V200a148 148 0 0 1 296 0v322z" fill="#22140f"/>
    <g clip-path="url(#r1-winclip)">
      <rect x="80" y="60" width="280" height="460" fill="url(#r1-sky)"/>
      <circle cx="296" cy="180" r="40" fill="#ffe2ac" opacity=".55"/><circle cx="296" cy="180" r="24" fill="#ffe9bf" opacity=".9"/>
      <g fill="#1d2938" opacity=".9"><path d="M88 420V338l34-24 25 22v84zM180 420V362l30-26 28 26v58zM238 420V310l20-15 26 22 14-10 26 24v89z"/><path d="M88 360h-10v-20h10zM288 322V302h8v20zM200 342v-30h8v30z"/></g>
      <g fill="#f9cf7f" opacity=".9"><rect x="106" y="354" width="9" height="13"/><rect x="128" y="372" width="9" height="13"/><rect x="196" y="378" width="9" height="12"/><rect x="256" y="336" width="8" height="12"/><rect x="282" y="360" width="9" height="13"/><rect x="312" y="384" width="9" height="12"/></g>
      <g fill="#d8b07a" opacity=".55"><rect x="88" y="424" width="280" height="82"/></g>
      <g stroke="#e8d4ba" stroke-width="1.6" opacity=".3"><path d="M100 90l-12 40M150 80l-14 48M210 76l-14 46M262 82l-12 42M320 96l-12 40M130 200l-14 44M236 190l-12 42M306 230l-12 46M176 300l-14 46M280 310l-12 40"/></g>
      <path d="M88 506V200a130 130 0 0 1 260 0v306" fill="none" stroke="#f0d29c" stroke-width="4" opacity=".55"/>
    </g>
    <path d="M218 72V506M88 272h260M88 394h260" stroke="#22140f" stroke-width="7" fill="none"/>
    <path d="M218 72V506M88 272h260M88 394h260" stroke="#b39359" stroke-width="2" fill="none" opacity=".8"/>
    <path d="M70 522V200a148 148 0 0 1 296 0v322" fill="none" stroke="#b39359" stroke-width="3" opacity=".7"/>
    <rect x="52" y="520" width="332" height="17" rx="3" fill="#2f1b12"/><rect x="52" y="520" width="332" height="5" fill="#b39359" opacity=".85"/>
  </g>
  <!-- шторы -->
  <g>
    <path d="M26 58h78c-14 92-32 192-16 270 10 46 2 168-14 286H18c8-120 8-248-2-336-8-74 6-144 10-220z" fill="url(#r1-leather)"/>
    <path d="M338 58h76c4 76 18 146 10 220-10 88-10 216-2 336h-56c-16-118-24-240-14-286 16-78-2-178-14-270z" fill="url(#r1-leather)"/>
    <path d="M48 68c6 96-4 186 2 260M70 68c-2 100-8 180-2 262M84 68c-8 86-12 170-4 260M350 68c-6 96 4 186-2 260M370 68c6 96 2 180-2 260M398 68c8 86 4 172-2 260" stroke="#3a111b" stroke-width="3" opacity=".8" fill="none"/>
    <path d="M92 322c12 10 24 12 34 8M310 322c-12 10-24 12-34 8" stroke="#d5ad63" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="12" y="48" width="400" height="12" rx="6" fill="#2a1710"/><rect x="12" y="48" width="400" height="4" rx="2" fill="#c3a163" opacity=".8"/><circle cx="14" cy="54" r="10" fill="#b39359"/><circle cx="410" cy="54" r="10" fill="#b39359"/>
  </g>

  <!-- книжный шкаф -->
  <g>
    <rect x="774" y="50" width="400" height="20" rx="3" fill="#24140e"/><rect x="774" y="50" width="400" height="6" fill="#a98b57" opacity=".8"/>
    <rect x="786" y="68" width="376" height="486" rx="4" fill="#2a1711"/>
    <rect x="800" y="82" width="348" height="456" fill="#3a2016"/>
    <g>
      <rect x="800" y="192" width="348" height="15" fill="#4f2d1c"/><rect x="800" y="192" width="348" height="4" fill="#9c7648" opacity=".7"/>
      <rect x="800" y="305" width="348" height="15" fill="#4f2d1c"/><rect x="800" y="305" width="348" height="4" fill="#9c7648" opacity=".7"/>
      <rect x="800" y="418" width="348" height="15" fill="#4f2d1c"/><rect x="800" y="418" width="348" height="4" fill="#9c7648" opacity=".7"/>
      <rect x="800" y="523" width="348" height="15" fill="#4f2d1c"/><rect x="800" y="523" width="348" height="4" fill="#9c7648" opacity=".7"/>
    </g>
    <!-- книги -->
    <g>
      <rect x="812" y="110" width="16" height="82" fill="#7b2c38"/><rect x="830" y="120" width="13" height="72" fill="#c59b57"/><rect x="845" y="104" width="19" height="88" fill="#2f5c60"/><rect x="866" y="116" width="12" height="76" fill="#d9c7a3"/><rect x="880" y="124" width="15" height="68" fill="#8d3d47"/><rect x="898" y="108" width="18" height="84" fill="#416a66"/><rect x="919" y="128" width="12" height="64" fill="#c9a05a"/><rect x="934" y="112" width="16" height="80" fill="#553148"/><rect x="952" y="122" width="22" height="70" fill="#7a4a2e" transform="rotate(12 952 192)"/><rect x="974" y="118" width="13" height="74" fill="#8d3d47"/><rect x="990" y="106" width="18" height="86" fill="#d9c7a3"/><rect x="1011" y="114" width="14" height="78" fill="#2f5c60"/><rect x="1028" y="120" width="20" height="72" fill="#a84a45"/><rect x="1052" y="108" width="15" height="84" fill="#c59b57"/><rect x="1070" y="126" width="14" height="66" fill="#5d3b64"/><rect x="1087" y="112" width="18" height="80" fill="#3e6662"/><rect x="1108" y="122" width="26" height="70" fill="#7f303b" transform="rotate(-8 1108 192)"/>
      <rect x="814" y="322" width="18" height="86" fill="#bf9250"/><rect x="835" y="334" width="12" height="74" fill="#74303c"/><rect x="850" y="318" width="16" height="90" fill="#31595d"/><rect x="869" y="328" width="20" height="80" fill="#d6c29a"/><rect x="893" y="340" width="13" height="68" fill="#8a3b44"/><rect x="909" y="316" width="17" height="92" fill="#51324f"/><rect x="929" y="330" width="14" height="78" fill="#c49a57"/><rect x="946" y="322" width="19" height="86" fill="#3e6662"/><rect x="1044" y="324" width="16" height="84" fill="#74303c"/><rect x="1063" y="332" width="13" height="76" fill="#c49a57"/><rect x="1079" y="318" width="18" height="90" fill="#31595d"/><rect x="1100" y="328" width="14" height="80" fill="#d6c29a"/><rect x="1117" y="336" width="18" height="72" fill="#8a3b44"/>
      <rect x="814" y="438" width="14" height="78" fill="#31595d"/><rect x="831" y="446" width="19" height="70" fill="#8a3b44"/><rect x="853" y="432" width="12" height="84" fill="#c49a57"/><rect x="868" y="444" width="16" height="72" fill="#d6c29a"/><rect x="887" y="436" width="17" height="80" fill="#51324f"/><rect x="907" y="450" width="12" height="66" fill="#7b2c38"/><rect x="922" y="440" width="18" height="76" fill="#3e6662"/><rect x="1060" y="442" width="15" height="74" fill="#c49a57"/><rect x="1078" y="434" width="18" height="82" fill="#74303c"/><rect x="1099" y="448" width="13" height="68" fill="#31595d"/><rect x="1115" y="438" width="18" height="78" fill="#d6c29a"/>
    </g>
    <!-- часы на полке -->
    <g><rect x="980" y="228" width="68" height="68" rx="6" fill="#6d4828"/><circle cx="1014" cy="262" r="24" fill="#efe0bf"/><circle cx="1014" cy="262" r="20" fill="none" stroke="#b39359" stroke-width="2"/><path d="M1014 248v15l10 7" stroke="#3b2a1e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="1014" cy="262" r="2.5" fill="#3b2a1e"/><path d="M984 220h60" stroke="#b39359" stroke-width="4"/></g>
    <!-- глобус -->
    <g><circle cx="900" cy="382" r="24" fill="#c7a268"/><path d="M878 374c12 5 30 5 44 0M889 362c6 14 10 27 8 40M911 362c-5 13-8 26-6 39" stroke="#7e633c" stroke-width="1.7" fill="none"/><path d="M900 406v12M886 420h28" stroke="#6d4828" stroke-width="4"/></g>
  </g>

  <!-- картины и бра -->
  <g>
    <rect x="476" y="146" width="184" height="140" fill="#2a1711"/><rect x="488" y="158" width="160" height="116" fill="#b39359"/><rect x="498" y="168" width="140" height="96" fill="#5c6f72"/><path d="M498 232c26-24 44-30 64-10 18-28 46-30 76-6v48H498z" fill="#344a51"/><path d="M498 246c30-12 56-8 78 8 20-6 40-2 62 6v4H498z" fill="#8d6f5d"/><circle cx="606" cy="190" r="10" fill="#e9d3a3"/>
    <rect x="520" y="344" width="112" height="88" fill="#2a1711"/><rect x="530" y="354" width="92" height="68" fill="#d9c8a7"/><path d="M544 406c10-20 20-30 32-18 12-20 26-18 38-2v30h-70z" fill="#6c8f8a"/><circle cx="552" cy="374" r="7" fill="#c49a57"/>
    <g><path d="M728 226c14-10 26-10 38 0M728 240h38" stroke="#b39359" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="736" y="210" width="22" height="34" rx="7" fill="#f4d28d"/><path d="M740 240l6 16 6-16" fill="#b39359"/><circle cx="747" cy="228" r="28" fill="url(#r1-glow)" opacity=".65"/></g>
  </g>

  <!-- ковёр -->
  <g>
    <path d="M250 706h760l70 134H180z" fill="#6d2733"/>
    <path d="M282 722h696l52 100H230z" fill="#8a3540"/>
    <path d="M316 736h628l38 72H278z" fill="none" stroke="#d5ad63" stroke-width="4" opacity=".8"/>
    <path d="M380 772h500M470 772l40 38M560 772l20 38M650 772l-20 38M740 772l-40 38" stroke="#d5ad63" stroke-width="2.5" opacity=".55" fill="none"/>
    <g fill="#2e5a5c" opacity=".75"><path d="M410 772l40-24 40 24-40 24zM610 772l40-24 40 24-40 24zM810 772l40-24 40 24-40 24z"/></g>
  </g>

  <!-- стол -->
  <g>
    <path d="M452 566h552l14 38H438z" fill="url(#r1-wood)"/><path d="M438 604h580v18H438z" fill="#28160f"/><path d="M452 566h552l6 18H446z" fill="#6b4028"/>
    <rect x="398" y="622" width="38" height="204" fill="#311a11"/><rect x="958" y="622" width="38" height="204" fill="#2a160f"/>
    <rect x="444" y="622" width="506" height="74" fill="#4a2a1b"/><rect x="444" y="622" width="506" height="5" fill="#9c7648" opacity=".65"/>
    <rect x="470" y="638" width="136" height="42" rx="3" fill="#3d2217" stroke="#8d6a43" stroke-width="2"/><rect x="624" y="638" width="136" height="42" rx="3" fill="#3d2217" stroke="#8d6a43" stroke-width="2"/><rect x="778" y="638" width="136" height="42" rx="3" fill="#3d2217" stroke="#8d6a43" stroke-width="2"/>
    <g fill="#d5ad63"><circle cx="538" cy="659" r="5"/><circle cx="692" cy="659" r="5"/><circle cx="846" cy="659" r="5"/></g>
    <!-- зелёная лампа -->
    <g><ellipse cx="548" cy="568" rx="46" ry="8" fill="#1e100c" opacity=".5"/><rect x="543" y="508" width="9" height="58" fill="#b39359"/><ellipse cx="548" cy="566" rx="30" ry="6" fill="#b39359"/><path d="M498 512c0-36 18-52 50-52s50 16 50 52z" fill="#2e6858"/><path d="M510 506c4-24 16-36 36-38" stroke="#8fc2a8" stroke-width="5" opacity=".5" fill="none"/><path d="M502 512h92" stroke="#d5ad63" stroke-width="4"/><ellipse cx="548" cy="530" rx="118" ry="72" fill="url(#r1-glow)" opacity=".55"/></g>
    <!-- чернильница и перо -->
    <g><rect x="892" y="540" width="34" height="26" rx="5" fill="#354e58"/><rect x="898" y="534" width="22" height="8" rx="3" fill="#b39359"/><path d="M916 536c12-28 28-42 48-48-2 22-14 42-34 54" fill="#d9c7a3"/><path d="M916 538c14-20 28-34 44-44" stroke="#7e633c" stroke-width="2" fill="none"/></g>
  </g>

  <!-- кресло -->
  <g>
    <ellipse cx="170" cy="828" rx="150" ry="22" fill="#120b08" opacity=".5"/>
    <path d="M36 824v-40c-8-94 10-168 74-192 35-12 78-12 112 0 56 22 76 92 68 180l-4 52h-42l-8-60H88l-6 60z" fill="url(#r1-leather)"/>
    <path d="M88 684c22-46 66-66 112-66 50 0 92 22 110 68v46H88z" fill="#822f3d"/>
    <g fill="#4b1520"><circle cx="128" cy="632" r="5"/><circle cx="168" cy="646" r="5"/><circle cx="206" cy="628" r="5"/><circle cx="148" cy="670" r="5"/><circle cx="190" cy="674" r="5"/></g>
    <path d="M50 742c24 6 38 20 42 52l-4 30H48z" fill="#5b1c28"/><path d="M310 742c-24 6-38 20-42 52l4 30h40z" fill="#5b1c28"/>
    <path d="M96 758h144c18 0 26 12 26 30v28H70v-28c0-18 8-30 26-30z" fill="#98414d"/>
    <path d="M64 738c12-10 28-10 40 0M270 738c-12-10-28-10-40 0" stroke="#b39359" stroke-width="3" fill="none"/>
    <g fill="#d5ad63"><circle cx="92" cy="804" r="3.5"/><circle cx="112" cy="808" r="3.5"/><circle cx="132" cy="810" r="3.5"/><circle cx="152" cy="811" r="3.5"/><circle cx="172" cy="811" r="3.5"/><circle cx="192" cy="810" r="3.5"/><circle cx="212" cy="808" r="3.5"/><circle cx="232" cy="804" r="3.5"/><circle cx="250" cy="798" r="3.5"/></g>
    <rect x="70" y="818" width="18" height="16" fill="#24130e"/><rect x="244" y="818" width="18" height="16" fill="#24130e"/>
  </g>
  <rect width="1200" height="840" fill="url(#r1-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <g fill="#f1e3c8" stroke="#a98b62" stroke-width="1.5">
    <path d="M286 792l46-12 10 26-46 12zM338 808l42-18 14 26-44 16zM784 780l44-8 4 28-44 8z"/>
    <path d="M150 802l40 8-6 24-40-8zM1004 794l40-14 10 26-40 14z"/>
  </g>
  <g stroke="#7e633c" stroke-width="2" fill="none" opacity=".7"><path d="M300 800l26-3M310 808l18-6M354 816l20-6M800 790l22-2"/></g>
  <g fill="#8c3743" stroke="#2c1c15" stroke-width="2"><rect x="594" y="790" width="48" height="12" rx="2" transform="rotate(-14 618 796)"/><rect x="712" y="798" width="52" height="12" rx="2" transform="rotate(9 738 804)"/></g>
  <g fill="#e3d2b5" stroke="#2c1c15" stroke-width="2"><rect x="606" y="800" width="46" height="10" rx="2" transform="rotate(8 629 805)"/></g>
  <g stroke="#c9b38f" stroke-width="2" fill="none" opacity=".8"><path d="M0 40C34 52 54 82 58 120M0 78c20 6 32 22 38 44M0 120c12 2 20 10 26 22M1200 48c-28 8-46 26-56 52"/></g>
  <g fill="#a08d74" opacity=".45"><circle cx="360" cy="772" r="12"/><circle cx="374" cy="780" r="7"/><circle cx="868" cy="760" r="10"/><circle cx="864" cy="748" r="5"/><circle cx="1102" cy="762" r="9"/></g>
  <g fill="none" stroke="#b9a384" stroke-width="2" opacity=".7"><path d="M240 770c18-18 42-18 60 0M900 760c14-14 32-14 46 0"/></g>
  <g transform="translate(640 110) rotate(7)"><rect x="-40" y="-50" width="80" height="100" fill="#2a1711"/><rect x="-32" y="-42" width="64" height="84" fill="#b39359"/><rect x="-25" y="-35" width="50" height="70" fill="#5c6f72"/><circle cx="0" cy="-8" r="11" fill="#e9d3a3"/><path d="M-25 20c12-10 24-10 38 0v15h-38z" fill="#344a51"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="r1-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd89b" stop-opacity=".5"/><stop offset="1" stop-color="#ffd89b" stop-opacity="0"/></linearGradient>
    <radialGradient id="r1-lampglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe1a2" stop-opacity=".8"/><stop offset="1" stop-color="#ffe1a2" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="M88 180 348 198 770 840H300z" fill="url(#r1-beam)" opacity=".55"/>
  <ellipse cx="548" cy="560" rx="170" ry="120" fill="url(#r1-lampglow)" opacity=".65"/>
  <!-- кот Кузя на кресле -->
  <g transform="translate(96 664)">
    <ellipse cx="72" cy="62" rx="72" ry="12" fill="#2a1016" opacity=".35"/>
    <path d="M14 54c0-26 22-44 58-44s58 18 58 44c0 12-18 14-58 14S14 66 14 54z" fill="#8a908d"/>
    <path d="M96 44c14-8 26 0 24 12-2 10-12 12-22 8" fill="#8a908d"/>
    <path d="M28 26 22 6l22 12zM112 26l8-20-22 12z" fill="#8a908d"/>
    <path d="M28 24 25 13l12 7zM112 24l4-11-11 7z" fill="#c99a9a"/>
    <path d="M40 28c12-10 28-12 44-8M34 40c10-2 18-2 26 0M108 38c-8-2-14-2-22 0" stroke="#4c5656" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M52 34c4 4 10 4 14 0M86 34c4 4 10 4 14 0" stroke="#263033" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="59" cy="37" r="2.4" fill="#56b3c7"/><circle cx="93" cy="37" r="2.4" fill="#77b86b"/>
    <path d="M70 42l4 3 4-3M74 45v4M68 50c4 3 8 3 12 0" stroke="#3a2222" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M26 52c22 8 62 8 92 0l6 14c-28 8-74 8-104 0z" fill="#9c3542"/>
  </g>
  <!-- аккуратные книги и ваза с цветами на столе -->
  <g>
    <rect x="778" y="548" width="122" height="15" rx="2" fill="#7b2c38"/><rect x="786" y="535" width="112" height="14" rx="2" fill="#2f5c60"/><rect x="772" y="523" width="122" height="13" rx="2" fill="#c49a57"/><path d="M792 548v15M884 548v15M798 535v14M888 535v14" stroke="#e6d3ad" stroke-width="3"/>
    <g transform="translate(966 494)"><path d="M8 22c-8 18 2 50 22 50s30-32 22-50z" fill="#d9c6a2"/><path d="M8 30c12 8 32 8 44 0" stroke="#31595d" stroke-width="4" fill="none"/><path d="M30 22C28 4 24-6 16-16M30 22c4-14 12-26 24-30M30 22c-2-10-8-20-18-24" stroke="#426a51" stroke-width="3" fill="none"/><g fill="#e9b45c"><circle cx="14" cy="-18" r="8"/><circle cx="54" cy="-10" r="8"/><circle cx="10" cy="-26" r="5"/><circle cx="58" cy="-18" r="5"/></g><circle cx="30" cy="2" r="7" fill="#c2585e"/></g>
  </g>
  <g fill="#ffe7b0">
    <path d="M420 176l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM680 372l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM612 104l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM868 642l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM292 566l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM744 238l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>
  </g>
  <g fill="#ffffff" opacity=".7"><circle cx="504" cy="230" r="2.4"/><circle cx="700" cy="310" r="2"/><circle cx="604" cy="414" r="2.4"/><circle cx="370" cy="420" r="2"/><circle cx="910" cy="390" r="2.2"/></g>
</svg>`
  };

  /* ─────────────── Дело 2. Кухня Смирнова ─────────────── */
  ROOMS[2] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="r2-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2cfa4"/><stop offset="1" stop-color="#c7ad7b"/></linearGradient>
    <linearGradient id="r2-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a35"/><stop offset="1" stop-color="#5a3820"/></linearGradient>
    <linearGradient id="r2-tile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fa9a4"/><stop offset="1" stop-color="#4e7f7d"/></linearGradient>
    <linearGradient id="r2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d4df"/><stop offset="1" stop-color="#f1e2c2"/></linearGradient>
    <linearGradient id="r2-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8673d"/><stop offset="1" stop-color="#754023"/></linearGradient>
    <linearGradient id="r2-fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd36e"/><stop offset="1" stop-color="#d7612f"/></linearGradient>
    <radialGradient id="r2-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7d" stop-opacity=".65"/><stop offset="1" stop-color="#ffcf7d" stop-opacity="0"/></radialGradient>
    <radialGradient id="r2-vig" cx=".5" cy=".48" r=".74"><stop offset=".58" stop-color="#1d110a" stop-opacity="0"/><stop offset="1" stop-color="#1d110a" stop-opacity=".48"/></radialGradient>
    <pattern id="r2-check" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="#f2e4c9"/><rect width="23" height="23" fill="#a33a42"/><rect x="23" y="23" width="23" height="23" fill="#a33a42"/><rect width="46" height="46" fill="none" stroke="#c9ae84" stroke-width="1" opacity=".35"/></pattern>
    <clipPath id="r2-winclip"><rect x="622" y="74" width="286" height="336" rx="6"/></clipPath>
  </defs>
  <rect width="1200" height="652" fill="url(#r2-wall)"/>
  <g opacity=".28" stroke="#8e6b40" stroke-width="2" fill="none"><path d="M80 70c40 16 70 16 96 2M190 92c30 10 58 8 82-4M360 60c34 14 62 14 88 0M940 100c32 12 62 10 88-4M1040 70c26 10 50 10 74 0"/></g>
  <!-- потолочные балки и травы -->
  <rect width="1200" height="17" fill="#3f2515"/><rect y="17" width="1200" height="18" fill="#5a3720"/><rect x="60" y="35" width="26" height="38" fill="#4b2c19"/><rect x="618" y="35" width="26" height="38" fill="#4b2c19"/><rect x="1112" y="35" width="26" height="38" fill="#4b2c19"/>
  <g stroke="#6d4d2d" stroke-width="3" fill="none"><path d="M500 35v30M520 35v24M540 35v34M690 35v28M712 35v36M734 35v24"/></g>
  <g><path d="M486 64c-8 26 0 46 16 56 18-10 28-30 20-56z" fill="#7d8b4b"/><path d="M746 64c-10 22-4 44 12 58 18-14 24-36 14-58z" fill="#8c9a55"/><g fill="#d7c49a"><circle cx="500" cy="82" r="9"/><circle cx="512" cy="98" r="8"/><circle cx="754" cy="82" r="9"/><circle cx="764" cy="100" r="8"/></g></g>
  <!-- окно -->
  <g>
    <rect x="608" y="60" width="314" height="364" rx="8" fill="#5b3820"/><rect x="618" y="70" width="294" height="344" rx="4" fill="#e9d8b6"/>
    <g clip-path="url(#r2-winclip)">
      <rect x="622" y="74" width="286" height="336" fill="url(#r2-sky)"/>
      <circle cx="820" cy="150" r="46" fill="#fff2c7" opacity=".85"/>
      <g fill="#f7f1e4"><path d="M560 400c14-72 88-108 152-92 34 8 56 26 70 50 44-6 78 12 94 42H560z"/><path d="M770 340c20-36 52-50 86-42 28 6 46 22 56 42z" opacity=".9"/></g>
      <g fill="#b8c6c4"><path d="M610 410c26-40 70-64 122-64 60 0 112 22 150 64z"/></g>
      <path d="M660 380c26-22 58-32 92-32 36 0 70 10 96 32" stroke="#8ba8ad" stroke-width="3" fill="none" opacity=".7"/>
      <g fill="#dbe7e7" opacity=".85"><circle cx="680" cy="112" r="3"/><circle cx="730" cy="150" r="2.4"/><circle cx="870" cy="220" r="3"/><circle cx="778" cy="98" r="2.5"/><circle cx="650" cy="240" r="2"/></g>
      <g stroke="#9a6a3e" stroke-width="6" opacity=".7" fill="none"><path d="M650 160h230M650 242h230M702 74v336M778 74v336M850 74v336"/></g>
      <path d="M622 74h286v336h-286z" fill="none" stroke="#f3e3c3" stroke-width="10" opacity=".65"/>
    </g>
    <!-- занавеска -->
    <path d="M604 62c36 24 78 34 128 34 40 0 86-6 122-22-4 58-20 92-42 102-28-20-64-28-104-28-34 0-68 8-100 26-4-42-8-76-4-112z" fill="#f4ead8" opacity=".9"/>
    <path d="M604 62c60 34 154 38 250 12" stroke="#c9b086" stroke-width="3" fill="none"/>
    <path d="M640 74c4 24 4 44 0 64M690 84c4 22 4 44 0 62M750 86c2 22 0 44-4 62M810 84c0 20-4 40-10 56M860 76c-2 20-8 38-16 52" stroke="#d5c4a6" stroke-width="2" fill="none"/>
    <rect x="594" y="420" width="348" height="22" rx="4" fill="#6d4529"/><rect x="594" y="420" width="348" height="7" fill="#e0b97e" opacity=".7"/>
  </g>
  <!-- полка справа -->
  <g>
    <rect x="938" y="66" width="230" height="430" rx="6" fill="#4e321d"/><rect x="950" y="78" width="206" height="406" fill="#6f4a2b"/>
    <rect x="950" y="206" width="206" height="14" fill="#9a6b3e"/><rect x="950" y="336" width="206" height="14" fill="#9a6b3e"/>
    <rect x="950" y="356" width="206" height="128" fill="url(#r2-tile)"/><rect x="964" y="370" width="86" height="100" rx="4" fill="#5c8d8a"/><rect x="1058" y="370" width="88" height="100" rx="4" fill="#5c8d8a"/><circle cx="1018" cy="420" r="4" fill="#d8b676"/><circle cx="1046" cy="420" r="4" fill="#d8b676"/><circle cx="1088" cy="420" r="4" fill="#d8b676"/><circle cx="1112" cy="420" r="4" fill="#d8b676"/>
    <!-- банки и тарелки -->
    <g><rect x="966" y="128" width="38" height="78" rx="4" fill="#d9b27a"/><rect x="970" y="140" width="30" height="56" rx="2" fill="#a33a42"/><rect x="964" y="120" width="42" height="10" rx="2" fill="#8f6229"/><rect x="1016" y="146" width="32" height="60" rx="4" fill="#e9d9b9"/><rect x="1016" y="136" width="32" height="12" rx="2" fill="#7d8b4b"/><rect x="1060" y="132" width="36" height="74" rx="4" fill="#c9a575"/><rect x="1064" y="144" width="28" height="50" rx="2" fill="#e3d3a9"/><circle cx="1118" cy="156" r="22" fill="#f0e3cb"/><circle cx="1118" cy="156" r="22" fill="none" stroke="#5c8d8a" stroke-width="4"/><circle cx="1118" cy="156" r="10" fill="#d9b27a"/></g>
    <g><circle cx="986" cy="262" r="28" fill="#f0e3cb"/><circle cx="986" cy="262" r="28" fill="none" stroke="#a33a42" stroke-width="3"/><circle cx="986" cy="262" r="10" fill="#c7a268"/><rect x="1030" y="248" width="34" height="60" rx="4" fill="#a7c5c0"/><rect x="1030" y="238" width="34" height="12" rx="2" fill="#6f4a2b"/><rect x="1076" y="254" width="40" height="54" rx="4" fill="#d9b27a"/><rect x="1080" y="266" width="32" height="34" rx="2" fill="#f2e4c9"/><path d="M1088 276h16M1088 284h10" stroke="#8a5a35" stroke-width="2.4"/><circle cx="1136" cy="282" r="16" fill="#e0b97e"/><circle cx="1136" cy="282" r="8" fill="#c7a268"/></g>
  </g>
  <!-- печь -->
  <g>
    <rect x="42" y="168" width="278" height="484" rx="4" fill="#e7d7b8"/>
    <rect x="42" y="168" width="278" height="26" rx="4" fill="#d5c29f"/><rect x="42" y="194" width="278" height="6" fill="#9a8969"/>
    <g stroke="#9bb5b8" stroke-width="3" fill="none" opacity=".8"><path d="M70 232h60v60h-60zM110 250c10 10 10 22 0 32M92 262c8-8 22-8 30 0M152 232c18-10 34 0 34 18s-16 30-34 18M78 326h180M78 336h180M120 310c20-26 60-26 80 0M158 310v26M70 372h110v70H70zM100 390c10 14 30 14 40 0M210 380h76v56h-76zM230 398h36M230 414h24"/></g>
    <path d="M50 652V168h262v484" fill="none" stroke="#f4ead8" stroke-width="4" opacity=".5"/>
    <rect x="166" y="486" width="166" height="160" rx="70" fill="#3a2116"/><path d="M184 588c0-46 28-88 66-88 34 0 64 40 64 88z" fill="#1f110c"/><path d="M202 588c10-34 24-54 48-66 22 26 34 46 42 66z" fill="url(#r2-fire)"/><path d="M234 588c6-24 12-34 22-44 12 16 18 28 22 44z" fill="#ffe08a"/>
    <path d="M150 646h198v16H150z" fill="#b79a6e"/><rect x="196" y="460" width="110" height="16" rx="6" fill="#b79a6e"/><circle cx="218" cy="468" r="9" fill="#8f7755"/><circle cx="284" cy="468" r="9" fill="#8f7755"/>
    <ellipse cx="250" cy="590" rx="150" ry="120" fill="url(#r2-glow)" opacity=".6"/>
  </g>
  <!-- медные кастрюли на стене -->
  <g><path d="M82 96v34M150 90v40M218 96v34" stroke="#5e3a21" stroke-width="5" stroke-linecap="round"/><g fill="#c77c3d"><rect x="62" y="126" width="42" height="44" rx="5"/><rect x="126" y="126" width="50" height="48" rx="5"/><rect x="198" y="126" width="40" height="40" rx="5"/></g><g fill="none" stroke="#f0c478" stroke-width="2.4" opacity=".8"><path d="M70 136c8-4 18-4 26 0M136 136c10-4 22-4 32 0M204 136c8-4 16-4 24 0"/></g><path d="M58 138c-8 0-8 16 0 18M108 138c8 0 8 16 0 18M120 138c-8 0-8 18 0 22M180 138c8 0 8 18 0 22M194 136c-8 0-8 16 0 18M242 136c8 0 8 16 0 18" stroke="#8f5a2c" stroke-width="3" fill="none"/></g>
  <!-- пол и коврик -->
  <rect y="652" width="1200" height="188" fill="url(#r2-floor)"/>
  <g stroke="#4e2a16" stroke-width="2" opacity=".55"><path d="M0 696h1200M0 746h1200M0 802h1200"/><path d="M130 652v44M430 696v50M760 652v44M1010 746v56M250 746v56M610 802v38M900 696v50"/></g>
  <rect y="644" width="1200" height="14" fill="#4e321d"/>
  <g><path d="M180 722h320l26 86H150z" fill="#7a3a3a"/><path d="M206 734h266l16 60H186z" fill="#a95a50"/><path d="M258 764h164M292 764l10 30M340 764l4 30M388 764l-4 30" stroke="#e6c28c" stroke-width="3" opacity=".7" fill="none"/><path d="M150 808l-18 8M170 808l-8 12M190 808l-4 14M822 810l6 12M842 810l12 12M862 810l18 8" stroke="#6d2733" stroke-width="4"/></g>

  <!-- стол с клетчатой скатертью -->
  <g>
    <path d="M332 574h584l28 52H310z" fill="#e8d6b4"/><path d="M310 626h628l-22 62H336z" fill="#8d3a44" opacity=".9"/>
    <path d="M334 592h580l18 34H314z" fill="url(#r2-check)"/>
    <path d="M328 626h594l-14 28H342z" fill="url(#r2-check)" opacity=".92"/><path d="M310 626h628l-6 16H316z" fill="#6d2733" opacity=".45"/>
    <rect x="352" y="666" width="30" height="166" fill="#5b3820"/><rect x="866" y="666" width="30" height="166" fill="#4a2c19"/>
    <rect x="300" y="558" width="640" height="18" rx="4" fill="#7a4f2c"/><rect x="300" y="558" width="640" height="6" fill="#d4a666" opacity=".7"/>
  </g>
  <!-- табуреты -->
  <g>
    <ellipse cx="150" cy="726" rx="92" ry="20" fill="#6b4124"/><ellipse cx="150" cy="720" rx="92" ry="20" fill="#a16c3d"/><ellipse cx="150" cy="720" rx="70" ry="13" fill="none" stroke="#d7aa6f" stroke-width="3" opacity=".6"/><path d="M86 732l-8 86M214 732l8 86M124 740l2 74M176 740l-2 74" stroke="#5b3820" stroke-width="13"/><path d="M96 782h108" stroke="#5b3820" stroke-width="10"/>
    <ellipse cx="1044" cy="748" rx="84" ry="18" fill="#4a2c19"/><ellipse cx="1044" cy="742" rx="84" ry="18" fill="#9a6538"/><path d="M986 754l-6 74M1102 754l6 74M1024 760v62M1064 760v62" stroke="#4a2c19" stroke-width="12"/>
  </g>
  <rect width="1200" height="840" fill="url(#r2-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <path d="M0 40c28 10 46 32 52 64M0 82c20 6 34 24 38 46" stroke="#c9b38f" stroke-width="2" fill="none" opacity=".65"/>
  <!-- рассыпанная мука -->
  <path d="M560 792c46-24 126-22 186 2 26 10 6 28-40 34-72 10-188 2-194-12-2-10 18-16 48-24z" fill="#f4ead7" opacity=".75"/>
  <g fill="#f4ead7" opacity=".7"><circle cx="520" cy="812" r="7"/><circle cx="760" cy="816" r="9"/><circle cx="796" cy="800" r="5"/></g>
  <!-- луковая шелуха и крошки -->
  <g fill="#d9a35b" stroke="#8c5a2a" stroke-width="1.5"><path d="M420 786c18-10 44-8 56 4-16 10-40 8-56-4zM840 774c14-8 32-6 40 2-12 8-28 8-40-2z"/><path d="M494 816c8-6 22-6 30 0-10 6-20 6-30 0z"/></g>
  <!-- упавшая кружка на боку (декор) и полотенце -->
  <g transform="translate(954 690) rotate(24)"><rect x="0" y="0" width="88" height="26" rx="8" fill="#7b3a3f"/><path d="M88 4c16 2 16 16 0 18" stroke="#7b3a3f" stroke-width="6" fill="none"/><path d="M8 6h56" stroke="#e6c8a8" stroke-width="3" opacity=".6"/></g>
  <g fill="none" stroke="#c9b38f" stroke-width="2" opacity=".7"><path d="M870 640c26 18 28 56 6 82M900 648c24 22 26 50 10 74"/></g>
  <g fill="#f1e3c8" stroke="#a98b62" stroke-width="1.5"><path d="M760 800l48-14 8 22-48 16zM700 822l38-8 4 18-38 8z"/></g>
  <g fill="#a08d74" opacity=".4"><circle cx="650" cy="780" r="10"/><circle cx="640" cy="790" r="6"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="r2-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c9" stop-opacity=".55"/><stop offset="1" stop-color="#fff1c9" stop-opacity="0"/></linearGradient>
  </defs>
  <path d="M622 90 908 90 760 780H330z" fill="url(#r2-beam)" opacity=".45"/>
  <!-- пирог на окне -->
  <g transform="translate(806 396)"><ellipse cx="0" cy="12" rx="56" ry="12" fill="#e9d8b6"/><circle cx="0" cy="0" r="44" fill="#c88d4a"/><circle cx="0" cy="0" r="34" fill="#e3b168"/><path d="M-26 -8c8 10 18 10 26 2 8 8 18 8 26-2M-22 12c8 8 16 8 22 2 6 6 14 6 22-2M-6 -28c4 10 4 18 0 26 8 4 12 10 12 18" stroke="#9c6a33" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-22 -32c10-8 26-10 38-4" stroke="#f0cf95" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <!-- букет в кувшине на столе -->
  <g transform="translate(690 466)"><path d="M-26 32c-8 28 2 58 26 58s34-30 26-58z" fill="#e9dcc6"/><path d="M-26 38c18 10 34 10 52 0" stroke="#5c8d8a" stroke-width="5" fill="none"/><path d="M0 32C-4 4-16-18-30-30M0 32C4 6 22-10 40-18M0 32C0 0 2-24 8-42M0 32C-10 12-26 2-40 2" stroke="#4c7250" stroke-width="3.4" fill="none"/><g><circle cx="-32" cy="-32" r="12" fill="#f3ede0"/><circle cx="-32" cy="-32" r="5" fill="#e0b35e"/><circle cx="42" cy="-20" r="12" fill="#f3ede0"/><circle cx="42" cy="-20" r="5" fill="#e0b35e"/><circle cx="10" cy="-46" r="12" fill="#f3ede0"/><circle cx="10" cy="-46" r="5" fill="#e0b35e"/><circle cx="-42" cy="0" r="10" fill="#e9b7a9"/><circle cx="-42" cy="0" r="4" fill="#b34a4f"/><circle cx="28" cy="8" r="9" fill="#e9b7a9"/><circle cx="28" cy="8" r="4" fill="#b34a4f"/></g></g>
  <!-- кот на табурете -->
  <g transform="translate(72 650)">
    <ellipse cx="76" cy="68" rx="74" ry="12" fill="#3f2515" opacity=".3"/>
    <path d="M16 60c0-28 22-48 58-48s58 20 58 48c0 10-18 14-58 14S16 70 16 60z" fill="#8a908d"/>
    <path d="M100 48c16-10 28 2 24 14-4 10-14 10-24 6" fill="#8a908d"/>
    <path d="M30 28 24 8l22 12zM114 28l8-20-22 12z" fill="#8a908d"/><path d="M30 26l-3-11 12 7zM114 26l4-11-11 7z" fill="#c99a9a"/>
    <path d="M42 30c12-10 28-12 44-8M36 42c10-2 18-2 26 0M110 40c-8-2-14-2-22 0" stroke="#4c5656" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M54 36c4 4 10 4 14 0M88 36c4 4 10 4 14 0" stroke="#263033" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="61" cy="39" r="2.4" fill="#56b3c7"/><circle cx="95" cy="39" r="2.4" fill="#77b86b"/>
    <path d="M72 44l4 3 4-3M76 47v4M70 52c4 3 8 3 12 0" stroke="#3a2222" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M28 56c22 8 62 8 92 0l6 14c-28 8-74 8-104 0z" fill="#9c3542"/>
  </g>
  <g fill="#ffe7b0"><path d="M660 300l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM820 220l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM744 540l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM420 482l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM982 292l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>
  <g fill="#ffffff" opacity=".7"><circle cx="700" cy="408" r="2.2"/><circle cx="916" cy="540" r="2"/><circle cx="470" cy="560" r="2.4"/><circle cx="1020" cy="420" r="2"/></g>
</svg>`
  };

  /* ─────────────── Дело 3. Бал у Сомовых ─────────────── */
  ROOMS[3] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="r3-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#431f32"/><stop offset="1" stop-color="#25111f"/></linearGradient>
    <pattern id="r3-damask" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M40 8c12 12 14 26 0 40-14-14-12-28 0-40zm0 42c12 12 14 24 0 36-14-12-12-24 0-36zM6 38c12-12 24-14 38 0-14 14-26 12-38 0zm42 0c12-12 24-14 38 0-14 14-26 12-38 0z" fill="none" stroke="#d7b06a" stroke-width="1.5" opacity=".3"/><circle cx="40" cy="40" r="4" fill="#d7b06a" opacity=".35"/></pattern>
    <linearGradient id="r3-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10233b"/><stop offset="1" stop-color="#3e3a67"/></linearGradient>
    <linearGradient id="r3-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d4329"/><stop offset="1" stop-color="#3e2416"/></linearGradient>
    <linearGradient id="r3-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d99b"/><stop offset=".5" stop-color="#cfa45c"/><stop offset="1" stop-color="#8f6837"/></linearGradient>
    <linearGradient id="r3-drape" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5c1b2c"/><stop offset=".5" stop-color="#843044"/><stop offset="1" stop-color="#4a1424"/></linearGradient>
    <linearGradient id="r3-mirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ab0c4"/><stop offset=".45" stop-color="#586b8e"/><stop offset="1" stop-color="#c5b2c7"/></linearGradient>
    <radialGradient id="r3-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe4a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe4a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="r3-vig" cx=".5" cy=".46" r=".72"><stop offset=".52" stop-color="#0c0610" stop-opacity="0"/><stop offset="1" stop-color="#0c0610" stop-opacity=".62"/></radialGradient>
    <clipPath id="r3-win1"><path d="M172 468V160c0-62 42-96 98-96s98 34 98 96v308z"/></clipPath>
    <clipPath id="r3-win2"><path d="M832 468V160c0-62 42-96 98-96s98 34 98 96v308z"/></clipPath>
  </defs>
  <rect width="1200" height="602" fill="url(#r3-wall)"/><rect width="1200" height="602" fill="url(#r3-damask)"/>
  <rect width="1200" height="26" fill="#160a13"/><rect y="26" width="1200" height="10" fill="#b48a4d"/><rect y="36" width="1200" height="5" fill="#140911"/>

  <!-- окна -->
  <g>
    <g clip-path="url(#r3-win1)"><rect x="160" y="50" width="226" height="430" fill="url(#r3-sky)"/>
      <g fill="#fff2cf"><circle cx="200" cy="110" r="2.5"/><circle cx="250" cy="80" r="2"/><circle cx="330" cy="120" r="2.6"/><circle cx="290" cy="180" r="2"/><circle cx="210" cy="210" r="1.8"/><circle cx="350" cy="230" r="2.2"/><circle cx="260" cy="270" r="1.8"/><circle cx="320" cy="320" r="2"/></g>
      <circle cx="326" cy="126" r="30" fill="#f6e3b8" opacity=".9"/><circle cx="326" cy="126" r="42" fill="#f6e3b8" opacity=".18"/>
      <g fill="#15223b"><path d="M160 468V356l40-30 34 28 30-42 42 34v122zM286 468V390l30-24 32 24v78z"/></g>
      <g fill="#f6ce84" opacity=".8"><rect x="190" y="378" width="8" height="12"/><rect x="226" y="392" width="8" height="12"/><rect x="304" y="406" width="7" height="10"/><rect x="252" y="346" width="7" height="10"/></g>
      <g fill="#e9eef2" opacity=".75"><circle cx="198" cy="156" r="2.4"/><circle cx="240" cy="140" r="2"/><circle cx="278" cy="112" r="2.2"/><circle cx="352" cy="176" r="2.4"/><circle cx="224" cy="250" r="2"/><circle cx="304" cy="250" r="2.2"/><circle cx="184" cy="300" r="2"/></g>
    </g>
    <g clip-path="url(#r3-win2)"><rect x="820" y="50" width="226" height="430" fill="url(#r3-sky)"/>
      <g fill="#fff2cf"><circle cx="860" cy="120" r="2.4"/><circle cx="920" cy="88" r="2"/><circle cx="1000" cy="140" r="2.6"/><circle cx="960" cy="200" r="2"/><circle cx="878" cy="220" r="1.8"/><circle cx="1010" cy="250" r="2.2"/><circle cx="930" cy="286" r="1.8"/></g>
      <circle cx="882" cy="130" r="26" fill="#f6e3b8" opacity=".85"/><circle cx="882" cy="130" r="38" fill="#f6e3b8" opacity=".16"/>
      <g fill="#15223b"><path d="M820 468V372l34-26 36 24 30-34 36 26v106zM958 468V384l30-26 38 26v84z"/></g>
      <g fill="#f6ce84" opacity=".8"><rect x="850" y="390" width="8" height="12"/><rect x="894" y="402" width="8" height="12"/><rect x="978" y="406" width="7" height="10"/></g>
      <g fill="#e9eef2" opacity=".75"><circle cx="900" cy="170" r="2.4"/><circle cx="950" cy="150" r="2"/><circle cx="988" cy="210" r="2.2"/><circle cx="870" cy="260" r="2"/><circle cx="1004" cy="300" r="2"/></g>
    </g>
    <path d="M150 492V160c0-76 48-114 120-114s120 38 120 114v332" fill="none" stroke="#160a13" stroke-width="22"/>
    <path d="M150 492V160c0-76 48-114 120-114s120 38 120 114v332" fill="none" stroke="url(#r3-gold)" stroke-width="6"/>
    <path d="M270 62v430M162 240h216M162 362h216" stroke="#160a13" stroke-width="7" fill="none"/><path d="M270 62v430M162 240h216M162 362h216" stroke="#d7b06a" stroke-width="2" fill="none" opacity=".8"/>
    <path d="M810 492V160c0-76 48-114 120-114s120 38 120 114v332" fill="none" stroke="#160a13" stroke-width="22"/>
    <path d="M810 492V160c0-76 48-114 120-114s120 38 120 114v332" fill="none" stroke="url(#r3-gold)" stroke-width="6"/>
    <path d="M930 62v430M822 240h216M822 362h216" stroke="#160a13" stroke-width="7" fill="none"/><path d="M930 62v430M822 240h216M822 362h216" stroke="#d7b06a" stroke-width="2" fill="none" opacity=".8"/>
  </g>

  <!-- шторы -->
  <g>
    <path d="M126 46c34 64 26 154 12 230-10 62-8 150 0 226h68c-16-84-14-170-2-240 16-86 10-160-10-216z" fill="url(#r3-drape)"/>
    <path d="M414 46c-34 64-26 154-12 230 10 62 8 150 0 226h-68c16-84 14-170 2-240-16-86-10-160 10-216z" fill="url(#r3-drape)"/>
    <path d="M786 46c34 64 26 154 12 230-10 62-8 150 0 226h68c-16-84-14-170-2-240 16-86 10-160-10-216z" fill="url(#r3-drape)"/>
    <path d="M1074 46c-34 64-26 154-12 230 10 62 8 150 0 226h-68c16-84 14-170 2-240-16-86-10-160 10-216z" fill="url(#r3-drape)"/>
    <path d="M154 56c10 88-2 164-8 230M176 56c4 94-6 166-10 230M386 56c-10 88 2 164 8 230M364 56c-4 94 6 166 10 230M814 56c10 88-2 164-8 230M836 56c4 94-6 166-10 230M1046 56c-10 88 2 164 8 230M1024 56c-4 94 6 166 10 230" stroke="#3a0e1b" stroke-width="3" fill="none" opacity=".8"/>
    <path d="M136 290c22 8 42 8 58 0M406 290c-22 8-42 8-58 0M796 290c22 8 42 8 58 0M1066 290c-22 8-42 8-58 0" stroke="#d7b06a" stroke-width="8" fill="none" stroke-linecap="round"/>
  </g>

  <!-- зеркало и консоль -->
  <g>
    <path d="M458 462V242c0-102 62-164 142-164s142 62 142 164v220z" fill="none" stroke="#1c0d17" stroke-width="34"/>
    <path d="M458 462V242c0-102 62-164 142-164s142 62 142 164v220z" fill="none" stroke="url(#r3-gold)" stroke-width="16"/>
    <path d="M478 446V242c0-88 54-144 122-144s122 56 122 144v204z" fill="url(#r3-mirror)"/>
    <path d="M500 430 604 110M532 430 648 140M572 430 684 196M494 330 548 200" stroke="#f1e6e0" stroke-width="12" opacity=".28" fill="none"/>
    <path d="M600 72c12 0 22-8 22-20-14 0-24 8-22 20z" fill="#d7b06a"/><path d="M600 72c-12 0-22-8-22-20 14 0 24 8 22 20z" fill="#d7b06a"/>
    <path d="M432 462h336l24 28H408z" fill="#3a1d14"/><path d="M432 462h336l10 12H422z" fill="url(#r3-gold)"/>
    <path d="M434 490h332v52H434z" fill="#2c1510"/><rect x="458" y="500" width="120" height="32" rx="3" fill="#47261b" stroke="#c59b57" stroke-width="2"/><rect x="624" y="500" width="120" height="32" rx="3" fill="#47261b" stroke="#c59b57" stroke-width="2"/><circle cx="518" cy="516" r="4" fill="#d7b06a"/><circle cx="684" cy="516" r="4" fill="#d7b06a"/>
    <path d="M418 560c16-18 26-40 24-70h316c-2 30 8 52 24 70z" fill="#24110e"/><path d="M470 560c10-22 12-42 6-64M730 560c-10-22-12-42-6-64M600 560v-62" stroke="#c59b57" stroke-width="5" fill="none"/>
  </g>
  <!-- колонны -->
  <g fill="#d9c7bd">
    <rect x="20" y="54" width="54" height="548" fill="#c8b4ab"/><rect x="12" y="54" width="70" height="28" rx="4" fill="#b48a4d"/><rect x="10" y="82" width="74" height="16" fill="#d7b06a"/><rect x="14" y="574" width="66" height="28" rx="4" fill="#b48a4d"/>
    <rect x="1126" y="54" width="54" height="548" fill="#c8b4ab"/><rect x="1118" y="54" width="70" height="28" rx="4" fill="#b48a4d"/><rect x="1116" y="82" width="74" height="16" fill="#d7b06a"/><rect x="1120" y="574" width="66" height="28" rx="4" fill="#b48a4d"/>
    <path d="M36 90v480M50 90v480M62 90v480M1140 90v480M1154 90v480M1166 90v480" stroke="#a78f88" stroke-width="3" opacity=".65" fill="none"/>
  </g>

  <!-- хрустальная люстра -->
  <g>
    <path d="M600 38V142" stroke="#b48a4d" stroke-width="7"/><ellipse cx="600" cy="148" rx="88" ry="22" fill="none" stroke="url(#r3-gold)" stroke-width="10"/><ellipse cx="600" cy="196" rx="62" ry="18" fill="none" stroke="url(#r3-gold)" stroke-width="8"/>
    <g fill="#f5d489"><path d="M512 148c0-30 168-30 168 0z"/><path d="M538 196c0-22 116-22 116 0z"/></g>
    <g><rect x="506" y="112" width="12" height="38" rx="4" fill="#f7ecd3"/><rect x="556" y="102" width="12" height="40" rx="4" fill="#f7ecd3"/><rect x="606" y="98" width="12" height="42" rx="4" fill="#f7ecd3"/><rect x="656" y="102" width="12" height="40" rx="4" fill="#f7ecd3"/><rect x="700" y="112" width="12" height="38" rx="4" fill="#f7ecd3"/><path d="M512 102c8 8 8 16 0 22-8-6-8-14 0-22zM562 92c8 8 8 16 0 22-8-6-8-14 0-22zM612 88c8 8 8 16 0 22-8-6-8-14 0-22zM662 92c8 8 8 16 0 22-8-6-8-14 0-22zM706 102c8 8 8 16 0 22-8-6-8-14 0-22z" fill="#ffd87e"/></g>
    <g fill="#d9eef2" opacity=".8"><path d="M530 166l10 26-8 18-10-26zM558 174l10 32-8 22-10-32zM592 178l8 38-8 22-8-38zM626 176l-8 34 8 22 8-34zM660 170l-10 30 8 22 10-30zM690 160l-10 26 8 20 10-26zM544 214l8 22-6 14-8-22zM576 220l6 28-6 18-6-28zM612 224l4 30-4 20-4-30zM648 220l-6 28 6 18 6-28zM680 212l-8 24 6 16 8-24z"/></g>
    <ellipse cx="600" cy="190" rx="190" ry="130" fill="url(#r3-glow)" opacity=".5"/>
  </g>

  <!-- пол, паркет, ковровая дорожка -->
  <rect y="602" width="1200" height="238" fill="url(#r3-floor)"/>
  <g stroke="#2a150d" stroke-width="2" opacity=".45"><path d="M0 648h1200M0 706h1200M0 774h1200M0 832h1200"/><path d="M120 602l90 46M360 602l90 46M600 602l90 46M840 602l90 46M1080 602l90 46M60 648l100 58M300 648l100 58M540 648l100 58M780 648l100 58M1020 648l100 58M150 706l120 68M390 706l120 68M630 706l120 68M870 706l120 68M40 774l140 58M280 774l140 58M520 774l140 58M760 774l140 58M1000 774l140 58" opacity=".55"/></g>
  <path d="M348 604h504l92 236H256z" fill="#6d1d2d"/><path d="M386 620h428l68 204H318z" fill="#8f2d3c"/><path d="M412 636h376l52 172H360z" fill="none" stroke="#d7b06a" stroke-width="5"/><path d="M446 654h308l38 138H408z" fill="none" stroke="#d7b06a" stroke-width="2.5" opacity=".65"/><path d="M520 684l80-18 80 18-80 18zM502 724l98-22 98 22-98 22zM510 764l90-20 90 20-90 20z" fill="none" stroke="#d7b06a" stroke-width="2.5" opacity=".6"/>

  <!-- кушетка слева -->
  <g>
    <ellipse cx="150" cy="812" rx="150" ry="20" fill="#0f070b" opacity=".5"/>
    <path d="M14 800V708c0-46 26-74 76-84l22-34c16-22 60-22 78 0 14 22 16 44 12 66l112 34c26 10 38 34 38 66v44z" fill="#2f5a60"/>
    <path d="M80 630c10-22 42-26 60-6 12 14 14 34 10 50H72c-4-18-2-34 8-44z" fill="#3f757a"/>
    <path d="M128 696h172c34 0 52 22 52 54v50H94v-58c0-28 12-46 34-46z" fill="#3f757a"/>
    <g fill="none" stroke="#d7b06a" stroke-width="5"><path d="M14 800V708c0-40 22-68 60-78M44 800v-92c0-30 14-52 38-62"/><path d="M124 800v-52c0-20 8-34 24-44"/></g>
    <g fill="#d7b06a"><circle cx="44" cy="724" r="4"/><circle cx="44" cy="748" r="4"/><circle cx="44" cy="772" r="4"/><circle cx="44" cy="796" r="4"/></g>
    <path d="M72 712c30-16 62-18 94-10l36 32c-44 6-88 4-130-6z" fill="#c59b57"/><path d="M86 716c24-10 50-12 74-8" stroke="#f3d99b" stroke-width="4" fill="none"/>
  </g>
  <rect width="1200" height="840" fill="url(#r3-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <g stroke="#d7b06a" stroke-width="2" fill="none" opacity=".55"><path d="M0 46c30 10 48 34 54 68M0 92c20 8 34 26 38 50M1200 54c-30 8-48 28-58 54M1200 108c-18 6-30 18-38 36"/></g>
  <!-- паутина -->
  <g stroke="#b9c0c8" stroke-width="1.6" fill="none" opacity=".55"><path d="M0 30 92 0M0 62 62 0M0 98 34 0M0 132 0 0M22 24c28 10 48 26 60 48M52 22c18 8 30 20 38 36M8 62c20 6 34 16 44 30"/></g>
  <!-- упавшие лепестки и конфетти -->
  <g fill="#d7b06a" opacity=".7"><circle cx="442" cy="808" r="3"/><circle cx="476" cy="796" r="2.4"/><circle cx="680" cy="812" r="3"/><circle cx="722" cy="796" r="2.2"/><circle cx="560" cy="822" r="2.4"/><circle cx="790" cy="814" r="2.6"/></g>
  <!-- рассыпанные карты и обрывки -->
  <g transform="translate(820 790) rotate(14)"><rect x="0" y="0" width="28" height="40" rx="3" fill="#f0e3cb" stroke="#8f6b43" stroke-width="1.5"/><path d="M14 8l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#8f3340" opacity=".7"/></g>
  <g transform="translate(852 802) rotate(-18)"><rect x="0" y="0" width="28" height="40" rx="3" fill="#ede0c6" stroke="#8f6b43" stroke-width="1.5"/><path d="M6 10h16M6 16h12M6 22h16" stroke="#b49872" stroke-width="1.6"/></g>
  <!-- клочья паутины на люстре и колоннах -->
  <g stroke="#d9d9df" stroke-width="1.5" fill="none" opacity=".45"><path d="M520 150c30 26 70 34 110 22M690 162c-18 26-44 40-74 46M590 230c20 18 50 22 80 8"/></g>
  <g opacity=".55" fill="#3a2a35"><path d="M970 724c22-12 50-8 72 4-20 14-50 12-72-4zM1010 776c18-10 40-8 54 2-18 10-38 10-54-2z"/></g>
  <!-- пыльные вихри -->
  <g fill="#c8b8c9" opacity=".22"><circle cx="340" cy="620" r="14"/><circle cx="326" cy="638" r="8"/><circle cx="890" cy="640" r="16"/><circle cx="906" cy="660" r="9"/><circle cx="680" cy="760" r="12"/><circle cx="692" cy="776" r="7"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="r3-burst" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe6ae" stop-opacity=".55"/><stop offset="1" stop-color="#ffe6ae" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="600" cy="250" rx="380" ry="300" fill="url(#r3-burst)" opacity=".65"/>
  <!-- цветы на консоли -->
  <g transform="translate(588 458)"><path d="M-20 46c-6 16 0 38 20 38s26-22 20-38z" fill="#e8d9c0"/><path d="M-20 52c14 8 26 8 40 0" stroke="#d7b06a" stroke-width="4" fill="none"/><path d="M0 46C-8 22-24 8-38 2M0 46C4 20 18 6 34 2M0 46C0 20 4 0 10-16M0 46C-12 28-28 22-44 22" stroke="#3e6a52" stroke-width="3.2" fill="none"/><g fill="#b34050"><circle cx="-40" cy="0" r="12"/><circle cx="36" cy="0" r="12"/><circle cx="10" cy="-18" r="12"/><circle cx="-44" cy="22" r="10"/></g><g fill="#f1d6c8"><circle cx="-34" cy="-4" r="4"/><circle cx="42" cy="-4" r="4"/><circle cx="15" cy="-22" r="4"/><circle cx="-39" cy="18" r="3"/></g></g>
  <!-- два бокала на консоли -->
  <g fill="#d9edf0" stroke="#e7b9be" stroke-width="1.2"><path d="M506 436h26l-3 18c-2 6-5 9-10 10s-8-4-10-10z"/><path d="M515 464v22M507 488h18" stroke="#f1e6e0" stroke-width="2.4" fill="none"/><path d="M666 436h26l-3 18c-2 6-5 9-10 10s-8-4-10-10z"/><path d="M675 464v22M667 488h18" stroke="#f1e6e0" stroke-width="2.4" fill="none"/></g>
  <!-- золотое конфетти -->
  <g fill="#ffe4a8"><path d="M420 160l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM790 190l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM496 96l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM742 366l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM292 540l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM930 560l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/></g>
  <g fill="#f7c9cf"><circle cx="356" cy="250" r="4"/><circle cx="842" cy="272" r="4"/><circle cx="468" cy="404" r="3"/><circle cx="728" cy="432" r="3.4"/><circle cx="286" cy="456" r="3"/><circle cx="954" cy="388" r="3.4"/><circle cx="642" cy="610" r="4"/></g>
  <g fill="#d7b06a" opacity=".7"><path d="M420 730l6 14 14 6-14 6-6 14-6-14-14-6 14-6zM760 704l5 11 11 5-11 5-5 11-5-11-11-5 11-5zM560 760l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/></g>
</svg>`
  };

  /* ─────────────── Дело 4. Ночной Петербург ─────────────── */
  ROOMS[4] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="r4-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3348"/><stop offset="1" stop-color="#111d2e"/></linearGradient>
    <pattern id="r4-brick" width="92" height="46" patternUnits="userSpaceOnUse"><rect width="92" height="46" fill="none"/><path d="M0 0h92M0 23h92M0 0v23M46 0v23M23 23v23M69 23v23" stroke="#0b1320" stroke-width="2.5" opacity=".45" fill="none"/><path d="M2 3h42M48 3h42M25 26h42M71 26h19" stroke="#3a5570" stroke-width="1.2" opacity=".35"/></pattern>
    <linearGradient id="r4-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1535"/><stop offset=".6" stop-color="#2e2a61"/><stop offset="1" stop-color="#6b4a7a"/></linearGradient>
    <linearGradient id="r4-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#30241f"/><stop offset="1" stop-color="#191110"/></linearGradient>
    <linearGradient id="r4-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#213257"/><stop offset="1" stop-color="#101a32"/></linearGradient>
    <linearGradient id="r4-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3b27"/><stop offset="1" stop-color="#332014"/></linearGradient>
    <radialGradient id="r4-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27d" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27d" stop-opacity="0"/></radialGradient>
    <radialGradient id="r4-moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3cf" stop-opacity=".85"/><stop offset=".35" stop-color="#ffe6a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="r4-vig" cx=".5" cy=".46" r=".74"><stop offset=".5" stop-color="#04070e" stop-opacity="0"/><stop offset="1" stop-color="#04070e" stop-opacity=".62"/></radialGradient>
    <pattern id="r4-rug" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#3f2a44"/><path d="M22 4 40 22 22 40 4 22z" fill="none" stroke="#c59b57" stroke-width="2" opacity=".55"/><circle cx="22" cy="22" r="4" fill="#c59b57" opacity=".5"/></pattern>
    <clipPath id="r4-winclip"><path d="M342 492V192c0-98 66-146 166-146s166 48 166 146v300z"/></clipPath>
  </defs>
  <rect width="1200" height="642" fill="url(#r4-wall)"/><rect width="1200" height="642" fill="url(#r4-brick)"/>
  <!-- скошенный потолок и балки -->
  <path d="M0 0h1200v74L0 152z" fill="#131e2e"/><path d="M0 152 1200 74" stroke="#5a3b27" stroke-width="18"/><path d="M0 152 1200 74" stroke="#8a603c" stroke-width="4" opacity=".6"/>
  <path d="M0 46h1200M0 92h1200M0 130h1200" stroke="#0a111d" stroke-width="5" opacity=".7"/>
  <g fill="#4a2f20" stroke="#20130d" stroke-width="2"><path d="M92 142 60 642h30l28-502z"/><path d="M862 94l24 548h30L892 84z"/></g>

  <!-- окно с ночным городом -->
  <g>
    <g clip-path="url(#r4-winclip)">
      <rect x="330" y="36" width="356" height="470" fill="url(#r4-sky)"/>
      <g fill="#fff2cf"><circle cx="396" cy="100" r="2.6"/><circle cx="450" cy="72" r="2"/><circle cx="502" cy="128" r="2.2"/><circle cx="558" cy="86" r="2.6"/><circle cx="618" cy="132" r="2"/><circle cx="650" cy="80" r="2.2"/><circle cx="380" cy="180" r="2"/><circle cx="612" cy="204" r="2.2"/><circle cx="468" cy="176" r="1.8"/><circle cx="540" cy="228" r="2"/></g>
      <circle cx="628" cy="132" r="80" fill="url(#r4-moon)"/><circle cx="628" cy="132" r="38" fill="#f7e8c2"/><circle cx="614" cy="122" r="8" fill="#e4d3a9" opacity=".6"/><circle cx="642" cy="146" r="5" fill="#e4d3a9" opacity=".6"/>
      <g fill="#0e1830"><path d="M330 492V352l42-36 36 28 28-46 48 40 30-20 36 30v144zM528 492V390l34-28 30 24 34-28 36 30v104z"/><path d="M354 310v-34h8v34zM434 302v-46l10-14 10 14v46zM590 360v-26h8v26z"/></g>
      <g fill="#f6ce84" opacity=".9"><rect x="364" y="384" width="8" height="12"/><rect x="400" y="398" width="8" height="12"/><rect x="444" y="368" width="8" height="12"/><rect x="472" y="402" width="8" height="12"/><rect x="552" y="410" width="8" height="12"/><rect x="598" y="420" width="8" height="12"/><rect x="626" y="400" width="8" height="12"/></g>
      <rect x="330" y="430" width="356" height="64" fill="url(#r4-sea)"/>
      <g stroke="#f6ce84" stroke-width="3" opacity=".55"><path d="M366 442h12M400 452h16M446 438h10M470 460h18M556 448h12M600 458h16M632 444h8"/></g>
      <g fill="#0e1830"><path d="M330 448h56l12-8h38l-4 8h44l10-6h30v10H330z"/><path d="M520 456h54l30-32h14l-22 32h44v8H520z"/></g>
      <g stroke="#0c162b" stroke-width="7" fill="none"><path d="M504 36v470M330 250h356M330 372h356"/></g>
      <g stroke="#7a8da8" stroke-width="1.6" fill="none" opacity=".6"><path d="M504 56v440M346 250h330M346 372h330"/></g>
    </g>
    <path d="M322 506V190c0-108 72-162 186-162s186 54 186 162v316" fill="none" stroke="#0d0b12" stroke-width="24"/>
    <path d="M322 506V190c0-108 72-162 186-162s186 54 186 162v316" fill="none" stroke="#6f4d2d" stroke-width="6"/>
    <rect x="300" y="500" width="416" height="20" rx="4" fill="#2a1911"/><rect x="300" y="500" width="416" height="6" fill="#b08a5e" opacity=".7"/>
  </g>
  <!-- шторы -->
  <g>
    <path d="M286 52c30 56 26 132 14 200-10 62-8 150 0 238h52c-14-86-12-170-2-242 14-78 10-144-8-196z" fill="#53203f"/>
    <path d="M746 52c-30 56-26 132-14 200 10 62 8 150 0 238h-52c14-86 12-170 2-242-14-78-10-144 8-196z" fill="#53203f"/>
    <path d="M308 62c8 80-2 150-6 212M328 62c2 84-6 152-8 212M724 62c-8 80 2 150 6 212M704 62c-2 84 6 152 8 212" stroke="#321027" stroke-width="3" fill="none" opacity=".8"/>
    <path d="M292 296c16 8 32 8 46 0M742 296c-16 8-32 8-46 0" stroke="#c59b57" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="272" y="42" width="490" height="10" rx="5" fill="#2a1710"/><rect x="272" y="42" width="490" height="3" rx="2" fill="#c59b57" opacity=".7"/>
  </g>

  <!-- карта расследования справа -->
  <g>
    <rect x="876" y="118" width="274" height="322" rx="6" fill="#2a1911"/><rect x="888" y="130" width="250" height="298" fill="#e1cfa8"/>
    <g opacity=".65" fill="none" stroke="#9b8763" stroke-width="2"><path d="M900 180c30 20 60 14 88 34 26 18 42 8 64 28 20 18 42 10 66 28M900 262c30-16 54 6 86 2 32-4 46 22 76 10 26-10 42 8 58 18M900 336c26 10 52-8 78 6 26 14 54-4 78 8 22 10 38 2 58 8"/><path d="M948 130c10 38 4 74-10 112M1040 130c-14 42-6 88 8 132 8 26 4 58-6 86M990 260c20 36 24 86 14 130"/></g>
    <g stroke="#9c3542" stroke-width="2.6" fill="none"><path d="M934 178 1012 210M1012 210l54 88M1066 298l34 64M934 178l96 120M1012 210l40 114"/></g>
    <g fill="#9c3542" stroke="#2c1c15" stroke-width="1.8"><circle cx="934" cy="178" r="7"/><circle cx="1012" cy="210" r="7"/><circle cx="1066" cy="298" r="7"/><circle cx="1100" cy="362" r="7"/><circle cx="1030" cy="298" r="7"/><circle cx="1052" cy="324" r="7"/></g>
    <g fill="#f2e6cc" stroke="#a98b62" stroke-width="1.4"><rect x="896" y="148" width="54" height="42" transform="rotate(-6 923 169)"/><rect x="1096" y="176" width="38" height="48" transform="rotate(7 1115 200)"/><rect x="896" y="384" width="58" height="34" transform="rotate(3 925 401)"/></g>
    <g stroke="#8a6a42" stroke-width="2"><path d="M904 160h34M904 168h28M1104 188h20M1104 196h16M904 396h38M904 404h28"/></g>
    <g fill="#c59b57"><circle cx="884" cy="126" r="5"/><circle cx="1142" cy="126" r="5"/><circle cx="884" cy="432" r="5"/><circle cx="1142" cy="432" r="5"/></g>
  </g>

  <!-- книжная полка слева -->
  <g>
    <rect x="58" y="232" width="188" height="14" fill="#3d2618"/><rect x="58" y="354" width="188" height="14" fill="#3d2618"/><rect x="58" y="476" width="212" height="14" fill="#3d2618"/>
    <g><rect x="70" y="268" width="16" height="84" fill="#7b2c38"/><rect x="88" y="282" width="12" height="70" fill="#c49a57"/><rect x="102" y="260" width="18" height="92" fill="#31595d"/><rect x="122" y="276" width="13" height="76" fill="#d6c29a"/><rect x="137" y="288" width="16" height="64" fill="#8a3b44"/><rect x="155" y="266" width="19" height="86" fill="#5c466b"/><rect x="176" y="278" width="14" height="74" fill="#c49a57"/><rect x="192" y="262" width="18" height="90" fill="#3e6662"/><rect x="212" y="280" width="20" height="72" fill="#7b2c38" transform="rotate(8 212 352)"/></g>
    <g><rect x="72" y="394" width="18" height="80" fill="#31595d"/><rect x="92" y="386" width="13" height="88" fill="#c49a57"/><rect x="107" y="402" width="17" height="72" fill="#7b2c38"/><rect x="126" y="388" width="14" height="86" fill="#d6c29a"/><rect x="142" y="398" width="20" height="76" fill="#5c466b"/><rect x="164" y="382" width="13" height="92" fill="#8a3b44"/><rect x="180" y="400" width="18" height="74" fill="#3e6662"/><rect x="202" y="390" width="16" height="84" fill="#c49a57"/></g>
    <!-- подзорная труба и шляпа -->
    <g transform="rotate(-12 100 530)"><rect x="66" y="518" width="86" height="20" rx="6" fill="#b98743"/><rect x="140" y="512" width="24" height="32" rx="4" fill="#c59b57"/><rect x="160" y="504" width="20" height="48" rx="4" fill="#8f6229"/></g>
    <g transform="translate(830 470)"><ellipse cx="0" cy="22" rx="72" ry="18" fill="#3a2417"/><path d="M-42 14c0-44 18-62 42-62s42 18 42 62z" fill="#4b2f1f"/><path d="M-42 14c18 12 66 12 84 0" stroke="#c59b57" stroke-width="6" fill="none"/><path d="M-22 4c8-28 36-36 52-16" stroke="#8a603c" stroke-width="4" fill="none"/></g>
  </g>

  <!-- письменный стол под окном -->
  <g>
    <path d="M272 566h576l20 40H252z" fill="url(#r4-wood)"/><path d="M252 606h616v16H252z" fill="#1d110b"/><path d="M312 622h30v150h-30zM782 622h30v150h-30z" fill="#2a1911"/>
    <rect x="272" y="622" width="502" height="70" fill="#3f291b"/><rect x="272" y="622" width="502" height="5" fill="#8a603c" opacity=".65"/>
    <rect x="296" y="638" width="136" height="38" rx="3" fill="#332015" stroke="#8a603c" stroke-width="2"/><rect x="456" y="638" width="136" height="38" rx="3" fill="#332015" stroke="#8a603c" stroke-width="2"/><rect x="616" y="638" width="136" height="38" rx="3" fill="#332015" stroke="#8a603c" stroke-width="2"/><g fill="#c59b57"><circle cx="364" cy="657" r="4.5"/><circle cx="524" cy="657" r="4.5"/><circle cx="684" cy="657" r="4.5"/></g>
    <!-- лампа -->
    <g><ellipse cx="326" cy="566" rx="38" ry="7" fill="#0d0a08" opacity=".55"/><rect x="322" y="508" width="8" height="58" fill="#b39359"/><ellipse cx="326" cy="564" rx="26" ry="6" fill="#b39359"/><path d="M286 512c0-32 16-46 40-46s40 14 40 46z" fill="#2d6857"/><path d="M296 506c4-20 14-30 30-32" stroke="#8fc2a8" stroke-width="4.5" opacity=".5" fill="none"/><path d="M290 512h72" stroke="#d5ad63" stroke-width="4"/><ellipse cx="326" cy="530" rx="130" ry="100" fill="url(#r4-glow)" opacity=".7"/></g>
    <!-- стопка бумаг и чернильница -->
    <g><rect x="668" y="548" width="100" height="10" fill="#e6d4b1"/><rect x="672" y="539" width="100" height="9" fill="#f1e4cb"/><rect x="662" y="551" width="8" height="8" fill="#a98b62"/><rect x="760" y="548" width="8" height="10" fill="#a98b62"/></g>
    <g><rect x="810" y="540" width="32" height="26" rx="5" fill="#3b5a64"/><rect x="816" y="534" width="20" height="8" rx="3" fill="#b39359"/></g>
  </g>

  <!-- пол, коврик, сундук и стул -->
  <rect y="642" width="1200" height="198" fill="url(#r4-floor)"/>
  <g stroke="#0c0808" stroke-width="2" opacity=".55"><path d="M0 692h1200M0 752h1200M0 812h1200M190 642v50M520 692v60M870 752v60M70 752v60M1060 692v50M680 812v28"/></g>
  <rect y="634" width="1200" height="14" fill="#1c110c"/>
  <path d="M430 700h390l44 112H386z" fill="url(#r4-rug)"/><path d="M462 714h326l26 82H436z" fill="none" stroke="#c59b57" stroke-width="4" opacity=".7"/>
  <!-- сундук справа внизу -->
  <g>
    <path d="M870 740h220v92H870z" fill="#5a3820"/><path d="M862 714c26-38 206-38 234 0v28H862z" fill="#7a4f2c"/><path d="M870 742h220M862 714h234" stroke="#c59b57" stroke-width="4"/><rect x="954" y="708" width="44" height="46" rx="4" fill="#b98743"/><circle cx="976" cy="728" r="5" fill="#5a3820"/><rect x="900" y="740" width="16" height="92" fill="#3a2417"/><rect x="1038" y="740" width="16" height="92" fill="#3a2417"/>
  </g>
  <!-- табурет слева -->
  <g><ellipse cx="160" cy="752" rx="74" ry="16" fill="#4a2f20"/><ellipse cx="160" cy="746" rx="74" ry="16" fill="#7a4f2c"/><path d="M104 758l-8 68M216 758l8 68M132 764l-2 56M188 764l2 56" stroke="#3a2417" stroke-width="11"/><path d="M110 804h100" stroke="#3a2417" stroke-width="9"/></g>
  <rect width="1200" height="840" fill="url(#r4-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <!-- разбросанные бумаги -->
  <g fill="#ecdfc5" stroke="#a98b62" stroke-width="1.5">
    <path d="M300 776l58-10 6 30-58 12zM352 800l50-16 10 28-50 16zM514 764l54-6 2 28-54 6zM574 792l44-10 6 26-44 10zM744 784l56-10 6 28-56 10z"/>
    <path d="M190 792l42 8-6 24-42-8zM1080 700l48 10-6 26-48-10z"/>
  </g>
  <g stroke="#7d6c56" stroke-width="2" fill="none" opacity=".75"><path d="M312 784l32-5M320 792l20-4M366 808l28-8M528 772l30-3M584 800l22-4M756 794l30-4M1090 712l24 5"/></g>
  <!-- упавший стул/смятая ткань (декор) -->
  <g transform="translate(1010 758)"><path d="M0 20c24-30 64-34 96-14l32 34c-40 18-90 14-128-20z" fill="#53203f" opacity=".85"/><path d="M14 22c22-16 48-18 72-8" stroke="#a06a8a" stroke-width="3" fill="none" opacity=".7"/></g>
  <!-- паутина -->
  <g stroke="#b9c7d6" stroke-width="1.6" fill="none" opacity=".5"><path d="M0 34 84 0M0 68 56 0M0 102 30 0M0 136 0 0M22 26c26 10 46 26 58 46M50 22c18 8 30 22 36 38M6 64c18 6 32 16 42 30"/><path d="M1200 160c-34 12-52 38-60 70M1200 202c-22 8-36 26-42 50"/></g>
  <!-- ветер из окна: листки и пыль -->
  <g fill="#cbd6e4" opacity=".3"><circle cx="460" cy="540" r="14"/><circle cx="448" cy="560" r="8"/><circle cx="620" cy="552" r="12"/><circle cx="880" cy="610" r="15"/><circle cx="896" cy="632" r="9"/></g>
  <g fill="#e7d8b8" opacity=".6"><path d="M462 470c18-10 34-10 48 0-14 12-30 12-48 0zM596 510c14-8 28-8 38 0-12 8-26 8-38 0z"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="r4-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7b3" stop-opacity=".42"/><stop offset="1" stop-color="#ffe7b3" stop-opacity="0"/></linearGradient>
    <radialGradient id="r4-lampglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffdb95" stop-opacity=".7"/><stop offset="1" stop-color="#ffdb95" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="M352 150 628 84 790 760H360z" fill="url(#r4-beam)" opacity=".6"/>
  <ellipse cx="326" cy="544" rx="170" ry="130" fill="url(#r4-lampglow)" opacity=".7"/>
  <!-- кот на подоконнике -->
  <g transform="translate(650 426)">
    <path d="M14 44c0-18 14-32 32-32s32 14 32 32c0 22-12 34-32 34S14 66 14 44z" fill="#7c8988"/>
    <circle cx="46" cy="22" r="21" fill="#879492"/>
    <path d="M28 12 22-8l20 11zM64 12 70-8 50 3z" fill="#7c8988"/><path d="M28 10l-3-10 10 6zM64 10l3-10-10 6z" fill="#c49494"/>
    <path d="M38 14c5-3 11-3 16 0M32 24c4-2 8-2 12 0M58 24c-4-2-8-2-12 0" stroke="#465252" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M40 28c3 3 9 3 12 0" stroke="#223035" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="27" r="2.2" fill="#5bb7cf"/><circle cx="52" cy="27" r="2.2" fill="#79bc6f"/>
    <path d="M46 32l3 2 3-2M49 34v3M43 38c4 2 8 2 12 0" stroke="#2c2222" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M72 64c16 2 24-10 18-22" stroke="#7c8988" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M22 52c16 6 34 6 48 0l4 12c-18 6-38 6-56 0z" fill="#9c3542"/>
  </g>
  <!-- аккуратные записки на столе и чай -->
  <g><rect x="664" y="546" width="100" height="10" fill="#e6d4b1"/><rect x="670" y="537" width="100" height="9" fill="#f1e4cb"/><rect x="676" y="528" width="100" height="9" fill="#faf0dd"/></g>
  <g transform="translate(498 545)"><ellipse cx="0" cy="16" rx="32" ry="8" fill="#3a2417" opacity=".5"/><path d="M-20 0h40c-2 12-8 18-20 18S-18 12-20 0z" fill="#f1e2c8"/><path d="M20 3c10-2 12 8 2 10" stroke="#f1e2c8" stroke-width="5" fill="none"/><path d="M-10 2c3-4 7-4 10 0s6 4 10 0" stroke="#8a3340" stroke-width="2" fill="none"/><path d="M-8-8c-3-4 3-6 0-10M4-8c-3-4 3-6 0-10" stroke="#d8c8b2" stroke-width="2" fill="none"/></g>
  <g fill="#ffe7b0"><path d="M416 128l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM700 210l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM566 332l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM980 290l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM828 620l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM282 456l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g>
  <g fill="#ffffff" opacity=".7"><circle cx="460" cy="350" r="2.2"/><circle cx="640" cy="440" r="2.4"/><circle cx="560" cy="260" r="2"/><circle cx="760" cy="380" r="2"/><circle cx="270" cy="392" r="2.2"/></g>
</svg>`
  };

  /* ─────────────── Дело 5. Логово в Пустоши ─────────────── */
  ROOMS[5] = {
    bg: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <radialGradient id="r5-bg" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#4d387c"/><stop offset=".5" stop-color="#261a4c"/><stop offset="1" stop-color="#0d0920"/></radialGradient>
    <linearGradient id="r5-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4590"/><stop offset=".5" stop-color="#35265f"/><stop offset="1" stop-color="#16102e"/></linearGradient>
    <linearGradient id="r5-portal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#251a50"/><stop offset=".5" stop-color="#3a2a70"/><stop offset="1" stop-color="#5e4a9a"/></linearGradient>
    <radialGradient id="r5-core" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8f7ae0" stop-opacity=".65"/><stop offset=".55" stop-color="#5d4aa5" stop-opacity=".3"/><stop offset="1" stop-color="#5d4aa5" stop-opacity="0"/></radialGradient>
    <linearGradient id="r5-crystal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8f4f6"/><stop offset=".5" stop-color="#8ecbdb"/><stop offset="1" stop-color="#7a63b6"/></linearGradient>
    <radialGradient id="r5-vig" cx=".5" cy=".46" r=".72"><stop offset=".48" stop-color="#05030d" stop-opacity="0"/><stop offset="1" stop-color="#05030d" stop-opacity=".7"/></radialGradient>
    <radialGradient id="r5-orb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#b7a1ff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="840" fill="url(#r5-bg)"/>
  <!-- звёзды и туманности -->
  <g fill="#e7ddff"><circle cx="90" cy="80" r="2.4"/><circle cx="160" cy="140" r="1.8"/><circle cx="250" cy="60" r="2"/><circle cx="360" cy="116" r="1.6"/><circle cx="470" cy="58" r="2.2"/><circle cx="560" cy="96" r="1.8"/><circle cx="688" cy="50" r="2"/><circle cx="800" cy="104" r="1.8"/><circle cx="900" cy="60" r="2.4"/><circle cx="1020" cy="128" r="1.8"/><circle cx="1110" cy="76" r="2.2"/><circle cx="1150" cy="200" r="1.6"/><circle cx="60" cy="240" r="1.8"/><circle cx="170" cy="320" r="1.6"/><circle cx="1040" cy="260" r="1.8"/><circle cx="960" cy="340" r="1.6"/><circle cx="240" cy="470" r="2"/><circle cx="1140" cy="460" r="1.8"/><circle cx="1110" cy="590" r="2"/><circle cx="80" cy="560" r="2"/><circle cx="620" cy="136" r="1.6"/><circle cx="330" cy="220" r="1.6"/><circle cx="880" cy="190" r="1.6"/></g>
  <g fill="none" opacity=".3"><path d="M-40 300C180 140 420 210 560 330 700 450 920 460 1240 280" stroke="#a27de0" stroke-width="46" stroke-linecap="round"/><path d="M60 520c260-190 520-140 700 20 150 130 340 110 480 10" stroke="#5cc4d6" stroke-width="26" stroke-linecap="round"/></g>
  <!-- камни пещеры -->
  <g fill="#130d27">
    <path d="M0 0h260l-34 76-54 24-36 84-46 44-28 110L0 480z"/><path d="M1200 0H950l30 84 58 18 30 96 56 30 26 134 50 46z"/>
    <path d="M280 0h640l-40 46-64-6-50 30-60-10-56 26-70-16-64 24-68-30-64 12z"/>
  </g>
  <g fill="none" stroke="#4a3980" stroke-width="3" opacity=".5"><path d="M50 40l52 50 36 82 46 42M170 60l24 64 48 30M1140 50l-42 58-34 86-46 38M1030 70l-22 62-48 26M380 26l30 40 52-10M820 26l-30 44-52-12"/></g>

  <!-- портал в центре -->
  <g>
    <ellipse cx="600" cy="620" rx="330" ry="54" fill="#090615" opacity=".55"/>
    <path d="M392 606V332c0-128 84-216 208-216s208 88 208 216v274h-72V330c0-88-56-148-136-148s-136 60-136 148v276z" fill="#2a1e4a"/>
    <path d="M392 606V332c0-128 84-216 208-216s208 88 208 216v274" fill="none" stroke="#6e5aa9" stroke-width="6" opacity=".75"/>
    <path d="M442 590V336c0-96 64-158 158-158s158 62 158 158v254z" fill="url(#r5-portal)"/>
    <ellipse cx="600" cy="370" rx="240" ry="270" fill="url(#r5-core)" opacity=".7"/>
    <g fill="none" stroke="#a895f0" stroke-width="5" opacity=".55"><path d="M600 250c64 0 112 46 112 104s-48 96-112 96-112-38-112-96 48-104 112-104z"/><path d="M600 286c38 0 68 30 68 68s-30 62-68 62-68-24-68-62 30-68 68-68z"/></g>
    <circle cx="600" cy="354" r="28" fill="#d9ccff" opacity=".55"/><circle cx="600" cy="354" r="70" fill="url(#r5-orb)" opacity=".6"/>
    <!-- руны на арке -->
    <g stroke="#b8a5ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"><path d="M420 360v-26l18 14M420 392h18M420 420v26l18-14M442 470h-18M780 360v-26l-18 14M780 392h-18M780 420v26l-18-14M758 470h18M480 200l14-18M540 152l8 22M600 136v24M660 152l-8 22M720 200l-14-18"/></g>
  </g>

  <!-- ледяной пол -->
  <path d="M0 592c180-36 376-32 600-8 240 26 420 22 600-18v274H0z" fill="url(#r5-floor)"/>
  <g stroke="#b79df0" stroke-width="2" fill="none" opacity=".38"><path d="M60 650c160-20 300 6 420 40 130 36 320 44 660 4M180 760l170-84 120 46 150-72 190 76 130-54M330 640l60 56 80-38 62 72 96-58 68 44 96-64M500 760l40-40 60 26M820 716l94-40 70 46"/></g>
  <g fill="#c9b6ff" opacity=".5"><circle cx="220" cy="700" r="3"/><circle cx="420" cy="740" r="2.4"/><circle cx="760" cy="700" r="3"/><circle cx="980" cy="720" r="2.4"/><circle cx="640" cy="766" r="2"/></g>

  <!-- кристаллы and колонны -->
  <g fill="url(#r5-crystal)" stroke="#2c1f5a" stroke-width="3" stroke-linejoin="round">
    <path d="M76 600 108 434l40 64 24-96 34 132 30-52 26 118z"/><path d="M84 436 108 434l20 96-28-20zM170 402l22 96-20 30-18-104z" fill="#d9f5f5" opacity=".65"/>
    <path d="M964 600 992 462l34 52 30-124 30 110 28-42 32 142z"/><path d="M1056 390l24 102-24 34-14-112z" fill="#d9f5f5" opacity=".65"/>
    <path d="M286 600V376l32-28 30 28v224z" fill="#3a2b67"/><path d="M846 600V404l34-24 30 24v196z" fill="#3a2b67"/><path d="M278 376h80l-8-18h-64zM838 404h84l-10-18h-64z" fill="#6e5aa9"/>
  </g>
  <g fill="#5b4894" stroke="#2c1f5a" stroke-width="2"><path d="M250 140l42-18 20 28-40 22zM900 118l46 10-6 34-44-14zM820 240l34-8 8 24-34 10zM340 268l28 8-6 24-28-10z"/></g>
  <rect width="1200" height="840" fill="url(#r5-vig)"/>
</svg>`,
    clutter: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <!-- трещины и разломы -->
  <g stroke="#160f32" stroke-width="3" fill="none" opacity=".7"><path d="M420 760l46-24 32 16 28-30M712 786l34-30 42 8 26-22M540 792l20-26M880 790l40-22 40 12"/></g>
  <!-- тёмные сгустки тумана -->
  <g fill="#160f32" opacity=".5"><path d="M130 700c40-44 110-48 156-10 34 30 22 60-30 62-64 4-156-12-126-52zM780 682c44-40 124-34 158 8 26 32 0 58-56 54-64-4-134-24-102-62zM450 640c30-24 74-22 92 4 14 22-10 38-48 34-34-4-62-18-44-38z"/></g>
  <!-- паутина между колоннами -->
  <g stroke="#c5b8ef" stroke-width="1.6" fill="none" opacity=".5"><path d="M286 400c50 20 90 62 108 122M286 444c38 16 68 48 82 94M310 406c34 24 56 60 64 106M846 430c-44 18-78 56-92 108M846 470c-32 16-56 44-66 84M824 436c-28 22-46 54-52 94"/></g>
  <!-- опавшие осколки -->
  <g fill="#9c85dd" stroke="#2c1f5a" stroke-width="2"><path d="M282 772l22-38 18 18-10 34zM874 794l28-30 18 24-22 24zM660 816l16-26 18 14-10 26zM754 732l16-24 14 16-12 20z"/></g>
  <!-- разорванная цепь -->
  <g fill="none" stroke="#9a8fb8" stroke-width="5"><ellipse cx="386" cy="692" rx="16" ry="10"/><ellipse cx="416" cy="706" rx="16" ry="10"/><ellipse cx="444" cy="722" rx="16" ry="10"/><path d="M370 684l-14-12M456 730l16 14"/></g>
  <!-- тёмная дымка у пола -->
  <g fill="#100a25" opacity=".38"><ellipse cx="240" cy="808" rx="220" ry="34"/><ellipse cx="960" cy="814" rx="230" ry="30"/></g>
</svg>`,
    tidy: `
<svg viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <radialGradient id="r5-burst2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d8" stop-opacity=".85"/><stop offset=".35" stop-color="#bca8ff" stop-opacity=".5"/><stop offset="1" stop-color="#8c78e0" stop-opacity="0"/></radialGradient>
    <radialGradient id="r5-glow2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c8b8ff" stop-opacity=".65"/><stop offset="1" stop-color="#c8b8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="r5-aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7de3dd" stop-opacity="0"/><stop offset=".5" stop-color="#c9b5ff" stop-opacity=".6"/><stop offset="1" stop-color="#7de3dd" stop-opacity="0"/></linearGradient>
  </defs>
  <ellipse cx="600" cy="370" rx="420" ry="430" fill="url(#r5-burst2)" opacity=".8"/>
  <path d="M40 360c220-130 380-110 560 0s340 140 560 10" stroke="url(#r5-aur)" stroke-width="34" fill="none" opacity=".45" stroke-linecap="round"/>
  <path d="M180 250c180-80 330-70 480 20s250 80 380-20" stroke="url(#r5-aur)" stroke-width="16" fill="none" opacity=".5" stroke-linecap="round"/>
  <!-- светящийся портал -->
  <path d="M442 590V336c0-96 64-158 158-158s158 62 158 158v254z" fill="#8a75d8" opacity=".55"/>
  <path d="M458 578V340c0-86 58-142 142-142s142 56 142 142v238z" fill="#c1adf4" opacity=".38"/>
  <g fill="none" stroke="#f5ecff" stroke-width="5" opacity=".7"><path d="M600 230c74 0 130 54 130 124s-56 112-130 112-130-42-130-112 56-124 130-124z"/><path d="M600 280c46 0 80 34 80 78s-34 72-80 72-80-28-80-72 34-78 80-78z"/><path d="M600 330c24 0 42 14 42 32s-18 28-42 28-42-10-42-28 18-32 42-32z"/></g>
  <circle cx="600" cy="360" r="150" fill="url(#r5-glow2)"/>
  <!-- руны на полу -->
  <g fill="none" stroke="#9df1e9" stroke-width="4" opacity=".65"><ellipse cx="600" cy="720" rx="310" ry="72"/><ellipse cx="600" cy="720" rx="240" ry="52" stroke-dasharray="18 14"/><path d="M340 720l20-18v36zM430 694l14-12v26zM520 752l12-10v22zM670 752l-12-10v22zM762 694l-14-12v26zM846 720l-20-18v36z"/></g>
  <!-- спящий белый барс Кузя -->
  <g transform="translate(120 652)">
    <ellipse cx="190" cy="118" rx="190" ry="22" fill="#090615" opacity=".45"/>
    <path d="M24 92c0-38 44-64 116-64 80 0 150 26 172 60 14 22 4 44-38 50-52 8-146 8-198 0-34-6-52-22-52-46z" fill="#e4def4"/>
    <path d="M270 78c26-12 50 2 44 26-6 22-38 28-64 16" fill="none" stroke="#e4def4" stroke-width="26" stroke-linecap="round"/>
    <path d="M262 70c16-8 30 0 28 14" stroke="#b7a9d9" stroke-width="5" fill="none" stroke-linecap="round"/>
    <!-- голова -->
    <path d="M60 64c-4-28 2-48 22-56 16 16 38 24 56 24s34-6 44-20c16 14 18 36 12 58-10 24-36 36-72 36-34 0-56-16-62-42z" fill="#eee9f8"/>
    <path d="M80 10 74-12l24 12zM166 10l8-20-24 12z" fill="#eee9f8"/><path d="M80 8l-3-11 12 7zM166 8l4-10-11 6z" fill="#c3b3e3"/>
    <path d="M92 34c8 6 16 6 24 0M140 34c8 6 16 6 24 0" stroke="#3a2f5a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M114 54c6-4 14-4 20 0l-4 8h-12z" fill="#9b7b9c"/><path d="M124 62v6M112 72c8 6 16 6 24 0" stroke="#3a2f5a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g fill="none" stroke="#6f6590" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M122 86c6 0 8 0 12 0M102 98c6 2 10 2 14 4M150 90c4 4 4 8 2 12M188 78c8 4 10 10 8 16M226 84c6 2 8 8 6 14M86 90c8-2 14-2 20-4"/></g>
    <circle cx="106" cy="48" r="7" fill="#8edcd8" opacity=".9"/><circle cx="144" cy="48" r="7" fill="#8edcd8" opacity=".9"/>
    <path d="M58 68c14 26 42 38 76 38s58-12 68-34" stroke="#cfc3e9" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M64 92c14 10 32 14 52 14l-6 14c-20-2-36-10-46-28z" fill="#9c3542"/>
  </g>
  <g fill="#fff2c7"><path d="M420 200l6 14 14 6-14 6-6 14-6-14-14-6 14-6zM800 180l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM500 116l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM718 108l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM900 420l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM280 470l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM770 520l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g>
  <g fill="#c6b8ff" opacity=".8"><circle cx="360" cy="300" r="3"/><circle cx="450" cy="140" r="2.4"/><circle cx="840" cy="290" r="2.6"/><circle cx="760" cy="170" r="2.2"/><circle cx="640" cy="88" r="2.4"/><circle cx="560" cy="470" r="2.2"/><circle cx="940" cy="580" r="2.6"/><circle cx="240" cy="600" r="2.2"/></g>
</svg>`
  };

  window.ROOMS = ROOMS;
})();
