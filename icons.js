/* Граф Аверин · Уютные дела — рисованный набор предметов (80 SVG-иконок). */
(function () {
  const wrap = (inner) =>
    `<svg class="icon-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g fill="none" stroke="#2c1c15" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;

  const ICONS = {
    /* ── Улики и кабинет ── */
    magnifier: wrap(`
      <path d="M37.5 37.5 54 54" stroke="#6b3d1f" stroke-width="7"/>
      <path d="M37.5 37.5 54 54" stroke="#b77b3c" stroke-width="3.2"/>
      <circle cx="25" cy="25" r="14.5" fill="#a9d2d3"/>
      <path d="M16 24c1-5 5-9 10-10" stroke="#fff8e8" stroke-width="2.6" opacity=".9"/>
      <circle cx="25" cy="25" r="14.5"/>
      <path d="M36.5 27.5c1-2 1.5-4 1.5-6" stroke="#e7c987" stroke-width="3.6"/>
    `),
    photo: wrap(`
      <rect x="12" y="9" width="40" height="46" rx="2" fill="#f8efd9" transform="rotate(-4 32 32)"/>
      <rect x="17" y="14" width="30" height="27" fill="#2b5255" transform="rotate(-4 32 32)"/>
      <circle cx="33" cy="25" r="6.5" fill="#e8c6a1" transform="rotate(-4 32 32)"/>
      <path d="M21 42c3-8 8-10 13-8 4 1 8 4 10 8" fill="#8e3b3a" transform="rotate(-4 32 32)"/>
      <path d="M26 23c2-3 5-5 8-5" stroke="#f3dfba" stroke-width="2" opacity=".7"/>
      <path d="M21 48h15" stroke="#c8a36e" stroke-width="2"/>
    `),
    key: wrap(`
      <circle cx="18" cy="20" r="10" fill="#d9ad5c"/>
      <circle cx="18" cy="20" r="4.2" fill="#f6e3b6"/>
      <path d="M25 27 52 52M39 42l5-5M45 48l5-5" stroke="#8f6229" stroke-width="7"/>
      <path d="M25 27 52 52" stroke="#e0b766" stroke-width="3"/>
      <path d="M39 42l5-5M45 48l5-5" stroke="#e0b766" stroke-width="3"/>
      <path d="M12 16c2-4 5-6 9-7" stroke="#fff3d2" stroke-width="2" opacity=".8"/>
    `),
    notebook: wrap(`
      <rect x="14" y="9" width="36" height="47" rx="3" fill="#74303a"/>
      <rect x="19" y="9" width="5" height="47" fill="#4f1e27"/>
      <rect x="29" y="19" width="16" height="12" rx="1.5" fill="#f3e3c2"/>
      <path d="M32.5 23h9M32.5 27h6" stroke="#8a6a42" stroke-width="1.8"/>
      <path d="M42 9v23l3-3 3 3V9" fill="#e1b866"/>
      <path d="M14 14h5M14 22h5M14 30h5M14 38h5M14 46h5" stroke="#c5904e" stroke-width="2"/>
    `),
    orb: wrap(`
      <ellipse cx="32" cy="53" rx="18" ry="7" fill="#5b2f2e"/>
      <path d="M17 51c2-5 8-7 15-7s13 2 15 7" fill="#8d4b3e"/>
      <circle cx="32" cy="29" r="18" fill="#83c6cb"/>
      <path d="M20 33c4 7 12 9 19 4 4-3 6-7 5-11" stroke="#e8fbf8" stroke-width="2.4" opacity=".9"/>
      <path d="M23 20c4-4 10-6 15-4" stroke="#ffffff" stroke-width="3" opacity=".75"/>
      <path d="m32 21 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#f2d07d" stroke-width="1.6"/>
      <circle cx="43" cy="19" r="1.8" fill="#fff6d6" stroke="none"/>
      <circle cx="18" cy="42" r="1.6" fill="#fff6d6" stroke="none"/>
    `),
    candle: wrap(`
      <path d="M24 48h16l3 9H21z" fill="#c99a4d"/>
      <path d="M28 41h8v8h-8z" fill="#e5bd74"/>
      <rect x="26" y="19" width="12" height="24" rx="3" fill="#f6e9cb"/>
      <path d="M26 24c2 3 1 6 3 8" stroke="#e8d3a8" stroke-width="2.5"/>
      <path d="M32 7c5 6 5 10 0 13-5-3-5-7 0-13z" fill="#f39a3d"/>
      <path d="M32 11c2.5 3 2.5 5.5 0 7.5-2.5-2-2.5-4.5 0-7.5z" fill="#ffe17b" stroke="none"/>
      <path d="M32 19v3" stroke="#3a2418"/>
      <path d="M20 57h24" stroke="#8f6229" stroke-width="2"/>
    `),
    cards: wrap(`
      <rect x="11" y="15" width="24" height="36" rx="3" fill="#5a2638" transform="rotate(-14 23 33)"/>
      <rect x="28" y="13" width="24" height="36" rx="3" fill="#ede0c6" transform="rotate(12 40 31)"/>
      <rect x="31" y="18" width="18" height="26" rx="1.5" fill="#77303e" transform="rotate(12 40 31)"/>
      <path d="m40 25 2.3 4.7 5.2.8-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.8z" fill="#e4bb6c" transform="rotate(12 40 31)"/>
      <circle cx="20" cy="33" r="3" fill="#e4bb6c"/>
    `),
    amulet: wrap(`
      <path d="M10 11c8 12 14 16 22 19M54 11c-8 12-14 16-22 19" stroke="#b8894a" stroke-width="2.2" stroke-dasharray="3 3"/>
      <circle cx="32" cy="35" r="16" fill="#d7ab5c"/>
      <circle cx="32" cy="35" r="11" fill="#8f3340"/>
      <path d="m32 27 4 5-4 9-4-9z" fill="#f3cd7e" stroke-width="1.6"/>
      <path d="M32 19v5M32 46v5M16 35h5M43 35h5M21 24l4 4M43 24l-4 4M21 46l4-4M43 46l-4-4" stroke="#a17336" stroke-width="1.8"/>
      <circle cx="32" cy="35" r="16"/>
    `),
    cup: wrap(`
      <path d="M13 50h38c-1 6-8 8-19 8s-18-2-19-8z" fill="#eee1c8"/>
      <path d="M11 50h42" stroke="#bd8f4d" stroke-width="3"/>
      <path d="M17 27h28v13c0 7-6 11-14 11s-14-4-14-11z" fill="#f7ecd6"/>
      <path d="M45 30c8-1 11 4 9 9-2 5-7 6-11 4" />
      <path d="M18 28h26" stroke="#bd8f4d" stroke-width="2.2"/>
      <path d="M27 36c2-2 5-2 6 1 1 3 4 4 6 2" stroke="#8a3340" stroke-width="2.2"/>
      <circle cx="32" cy="35" r="2.2" fill="#c5904e" stroke="none"/>
      <path d="M28 20c-2-3 2-4 0-7M36 20c-2-3 2-4 0-7" stroke="#b8a894" stroke-width="1.8"/>
    `),
    pirozhok: wrap(`
      <path d="M9 40c0-9 10-18 23-18s23 9 23 18c0 7-9 10-23 10S9 47 9 40z" fill="#d6964b"/>
      <path d="M15 36c4-6 12-10 18-10" stroke="#f2c783" stroke-width="2.8"/>
      <path d="M11 38c4 3 8 2 12 5M22 29c3 4 3 8 8 10M34 25c1 5 0 10 4 14M45 28c-2 4-2 8-6 11M53 38c-4 2-7 4-11 4" stroke="#8e5c2b" stroke-width="2"/>
      <path d="M28 19c-2-3 2-4 0-7M38 19c-2-3 2-4 0-7" stroke="#b8a894" stroke-width="1.8"/>
    `),
    jam: wrap(`
      <path d="M19 24h26l2 27c0 4-3 6-7 6H24c-4 0-7-2-7-6z" fill="#f1dcc0"/>
      <path d="M21 31h22l1 21c0 2-2 3-4 3H24c-2 0-4-1-4-3z" fill="#9a303d"/>
      <path d="M23 34c3-2 7-1 9 0" stroke="#d76d69" stroke-width="2.4"/>
      <rect x="17" y="18" width="30" height="8" rx="2" fill="#e8d1a9"/>
      <path d="M18 13c5-3 23-3 28 0l1 6H17z" fill="#d9b27a"/>
      <path d="M18 15c8 2 20 2 28 0" stroke="#8a3340" stroke-width="2.2" stroke-dasharray="3 2"/>
      <rect x="26" y="37" width="13" height="11" rx="2" fill="#f4e5c8" stroke-width="1.6"/>
      <path d="M29 41h7M29 44h4" stroke="#8a3340" stroke-width="1.5"/>
      <path d="M42 22c4-2 7-1 9 1" stroke="#6b3a25" stroke-width="2"/>
    `),
    lemon: wrap(`
      <path d="M9 36c0-9 8-16 19-16 12 0 22 6 27 12 2 2 2 6-1 8-9 6-18 9-28 8C15 47 9 43 9 36z" fill="#efcf58"/>
      <path d="M15 32c4-4 10-6 16-5" stroke="#fff3a8" stroke-width="2.8"/>
      <path d="M52 31c3 1 5 3 5 5" stroke="#b59a36" stroke-width="2"/>
      <path d="M30 22c1-5 5-8 10-9-1 5-4 9-10 9z" fill="#6c8c4b"/>
      <path d="M12 36c-2 0-4 1-5 3M40 43c2 1 5 1 8-1" stroke="#c2a23d" stroke-width="1.8"/>
      <circle cx="24" cy="39" r="1.2" fill="#b89632" stroke="none"/><circle cx="33" cy="36" r="1.2" fill="#b89632" stroke="none"/><circle cx="41" cy="39" r="1.2" fill="#b89632" stroke="none"/>
    `),
    fish: wrap(`
      <path d="M8 32c7-11 20-16 32-12 5 2 9 6 12 12-3 6-7 10-12 12-12 4-25-1-32-12z" fill="#9fc9cf"/>
      <path d="M52 32c4-5 7-9 10-11-1 5 0 8 0 11 0 3-1 6 0 11-3-2-6-6-10-11z" fill="#6a9aa6"/>
      <path d="M26 21c-3-5-8-7-12-7 2 4 4 7 4 10M27 43c-3 5-8 7-12 7 2-4 4-7 4-10" fill="#7fb0b8"/>
      <circle cx="17" cy="29" r="2.6" fill="#f7f1dd"/><circle cx="17" cy="29" r="1.2" fill="#2c1c15" stroke="none"/>
      <path d="M26 27c4 3 4 7 0 10M33 25c4 4 4 10 0 14M40 27c3 3 3 7 0 10" stroke="#4f7c88" stroke-width="1.8"/>
      <path d="M13 39c4 3 9 4 14 4" stroke="#d9eff0" stroke-width="2.4"/>
    `),
    yarn: wrap(`
      <circle cx="31" cy="31" r="21" fill="#8c3743"/>
      <path d="M14 22c9 5 21 6 34 2M11 34c10 6 25 6 40-1M17 47c7-10 17-19 31-29M24 11c3 12 11 24 24 34M44 19c-7 10-17 20-29 26" stroke="#d78a8a" stroke-width="2" opacity=".85"/>
      <path d="M48 47c7 2 9 6 5 9-4 3-11 0-15-6" stroke="#8c3743" stroke-width="2.6"/>
      <path d="M50 55c2 0 4 1 6 3" stroke="#6b2a34" stroke-width="2.2"/>
    `),
    feather: wrap(`
      <path d="M53 9C31 12 15 25 12 45c8 1 22-1 33-15 5-6 7-14 8-21z" fill="#344a57"/>
      <path d="M53 9C40 19 26 35 14 51" stroke="#d8c7a6" stroke-width="2.2"/>
      <path d="M45 17c-7 1-13 4-18 9M37 27c-6 1-11 5-15 10M29 38c-4 1-8 3-11 6" stroke="#7693a0" stroke-width="1.8"/>
      <path d="M12 45c-3 3-5 7-4 12 4-1 8-4 10-8" fill="#4c6b78"/>
    `),
    mouse: wrap(`
      <path d="M13 39c-3-10 4-20 15-21 10-1 18 6 20 15 1 6-1 11-5 14-6 4-16 5-23 0-3-2-6-5-7-8z" fill="#9a9590"/>
      <circle cx="20" cy="21" r="7" fill="#b8a9a3"/><circle cx="20" cy="21" r="3.6" fill="#dba0a0"/>
      <circle cx="32" cy="17" r="6" fill="#b8a9a3"/><circle cx="32" cy="17" r="3" fill="#dba0a0"/>
      <path d="M47 40c7 1 9 6 6 10-3 3-8 2-10 0" stroke="#b9879a" stroke-width="2.4"/>
      <circle cx="39" cy="31" r="2.1" fill="#2c1c15" stroke="none"/>
      <circle cx="34" cy="38" r="3" fill="#6b3a3a" stroke-width="1.8"/>
      <path d="M31 39c-7 1-12 0-17-2M38 38c5 1 8 3 10 6" stroke="#4f4844" stroke-width="1.7"/>
      <path d="M18 44c8 3 18 2 25-2" stroke="#cfc4bb" stroke-width="2"/>
    `),

    /* ── Кухня Смирнова ── */
    vatrushka: wrap(`
      <ellipse cx="32" cy="37" rx="25" ry="19" fill="#d59549"/>
      <ellipse cx="32" cy="34" rx="16" ry="12" fill="#f6e7c8"/>
      <circle cx="32" cy="33" r="5" fill="#a6373f"/>
      <path d="M21 37c3 3 7 4 11 4s8-1 11-4" stroke="#d9b27a" stroke-width="2"/>
      <path d="M14 35c3-5 8-8 12-8" stroke="#f3c57d" stroke-width="2.6"/>
      <path d="M28 9c-2-2 2-3 0-6M37 10c-2-2 2-3 0-6" stroke="#b8a894" stroke-width="1.8"/>
    `),
    sushki: wrap(`
      <circle cx="22" cy="30" r="13" fill="#d29a50"/><circle cx="22" cy="30" r="5.5" fill="#f6e8cc"/>
      <circle cx="42" cy="28" r="13" fill="#dca75d"/><circle cx="42" cy="28" r="5.5" fill="#f6e8cc"/>
      <circle cx="32" cy="44" r="13" fill="#c98e45"/><circle cx="32" cy="44" r="5.5" fill="#f6e8cc"/>
      <path d="M14 27c2 5 6 9 11 10M35 24c2 5 5 8 10 9M25 41c2 4 5 7 9 9" stroke="#8e5c2b" stroke-width="1.8"/>
      <path d="M14 22c2-3 5-5 8-6M35 20c2-3 5-5 8-5" stroke="#f6d391" stroke-width="2.2"/>
    `),
    plyushka: wrap(`
      <path d="M32 50C19 44 8 34 10 22c2-10 14-10 22-2 8-8 20-8 22 2 2 12-9 22-22 28z" fill="#c88840"/>
      <path d="M32 20c6 0 11 6 11 11 0 7-5 12-11 15-6-3-11-8-11-15 0-5 5-11 11-11z" fill="#e9b66d"/>
      <path d="M22 25c3-4 8-5 11-2 3-3 8-1 9 3M25 34c4 3 10 4 16 0" stroke="#f9e6c5" stroke-width="2.4"/>
      <path d="M32 16c0 4 1 7 0 11" stroke="#8e5c2b" stroke-width="1.8"/>
      <circle cx="21" cy="43" r="1.4" fill="#fff1d6" stroke="none"/><circle cx="43" cy="42" r="1.4" fill="#fff1d6" stroke="none"/>
    `),
    samovar: wrap(`
      <path d="M22 44h20l3 10H19z" fill="#b98743"/>
      <path d="M18 22h28c8 5 8 17 0 22H18c-8-5-8-17 0-22z" fill="#d9ad5c"/>
      <path d="M25 26c-3 5-3 11 0 15" stroke="#f6dfa7" stroke-width="2.6"/>
      <path d="M22 22c0-6 5-8 10-8s10 2 10 8" fill="#c6954b"/>
      <rect x="27" y="6" width="10" height="9" rx="2" fill="#e4bc70"/>
      <circle cx="32" cy="5" r="3" fill="#a17336"/>
      <path d="M12 26c-7 2-7 12 0 14M52 26c7 2 7 12 0 14" stroke="#8f6229" stroke-width="2.8"/>
      <path d="M49 39h9v5h-6" stroke="#8f6229" stroke-width="2.4"/>
      <path d="M14 54h36" stroke="#5b3b22" stroke-width="3"/>
      <path d="M27 14c-2-2 2-3 0-6M36 14c-2-2 2-3 0-6" stroke="#b8a894" stroke-width="1.8"/>
      <circle cx="32" cy="34" r="5" fill="#f2cd7c"/>
      <path d="m32 30 1.4 2.8 3 .4-2.2 2.1.5 3-2.7-1.4-2.7 1.4.5-3-2.2-2.1 3-.4z" fill="#8f3340" stroke="none"/>
    `),
    teapot: wrap(`
      <path d="M28 15h12l2 8H26z" fill="#efe2c9"/>
      <circle cx="34" cy="11" r="3.4" fill="#b98743"/>
      <path d="M21 25h26c8 6 9 17 2 25H21c-9-7-9-19 0-25z" fill="#f4e8d2"/>
      <path d="M47 29c10 0 13 9 8 15-2 2-6 3-9 2" stroke="#b98743" stroke-width="3.6"/>
      <path d="M20 33c-12 1-13 10-6 16 3 2 6 2 8 1" fill="#ebe0c8"/>
      <path d="M22 30h24" stroke="#7d3a3e" stroke-width="2.6"/>
      <path d="M26 40c3-2 6 0 7 3 1 3 4 4 6 2 2-1 4-1 5 1" stroke="#7d3a3e" stroke-width="2.2"/>
      <circle cx="34" cy="38" r="2.2" fill="#c5904e" stroke="none"/>
    `),
    sugar_bowl: wrap(`
      <path d="M13 31h38c-1 12-8 21-19 21s-18-9-19-21z" fill="#f1e4cc"/>
      <path d="M11 31h42" stroke="#b98743" stroke-width="3"/>
      <rect x="21" y="16" width="10" height="10" rx="1.5" fill="#fbf5e8" transform="rotate(-9 26 21)"/>
      <rect x="31" y="13" width="10" height="10" rx="1.5" fill="#f7eedb" transform="rotate(8 36 18)"/>
      <rect x="27" y="21" width="10" height="9" rx="1.5" fill="#fffaf0"/>
      <path d="M22 39c5 3 13 4 21 0M25 46c3 2 8 3 13 2" stroke="#c9a069" stroke-width="1.8"/>
      <path d="m41 30 8-8 2 2-8 8-3 1z" fill="#c9a069"/>
    `),
    cap: wrap(`
      <path d="M10 35c1-12 10-20 23-20 14 0 22 8 22 20-13-5-31-5-45 0z" fill="#25545b"/>
      <path d="M11 36c14-6 33-6 44-1l-2 7c-12-5-28-5-40 0z" fill="#b7343f"/>
      <path d="M10 42c15-5 31-5 46 0-2 7-10 10-23 10S12 49 10 42z" fill="#1a2c34"/>
      <circle cx="34" cy="26" r="6" fill="#d9ad5c"/>
      <circle cx="34" cy="26" r="2.4" fill="#8f3340"/>
      <path d="M31 37c1 2 3 3 6 3" stroke="#f0c36f" stroke-width="2"/>
    `),
    whistle: wrap(`
      <path d="M12 29h30c9 0 14 6 14 12s-6 11-14 11H26c-8 0-14-5-14-12z" fill="#d9ad5c"/>
      <rect x="18" y="22" width="10" height="8" rx="2" fill="#c6954b"/>
      <circle cx="41" cy="36" r="5.5" fill="#f6e3b6"/>
      <circle cx="41" cy="36" r="2.2" fill="#6b4a2a"/>
      <path d="M28 47c5 2 11 2 15 0" stroke="#a17336" stroke-width="2"/>
      <path d="M15 22c0-6 4-10 10-12" stroke="#7d3a3e" stroke-width="2.2"/>
      <circle cx="13" cy="23" r="4" fill="#8c3743"/>
      <path d="M24 29c3 0 6 1 7 4" stroke="#f6dfa7" stroke-width="2.2"/>
    `),
    handcuffs: wrap(`
      <circle cx="21" cy="34" r="14" fill="none" stroke="#7f8e98" stroke-width="6"/>
      <circle cx="21" cy="34" r="14" fill="none" stroke="#c8d4d8" stroke-width="2.8"/>
      <circle cx="45" cy="30" r="14" fill="none" stroke="#7f8e98" stroke-width="6"/>
      <circle cx="45" cy="30" r="14" fill="none" stroke="#c8d4d8" stroke-width="2.8"/>
      <path d="M32 33h4M28 38l4-3M36 30l4-1" stroke="#c8d4d8" stroke-width="2.8"/>
      <rect x="30" y="30" width="9" height="7" rx="2" fill="#d9ad5c" stroke-width="1.8" transform="rotate(-12 34 33)"/>
      <path d="M12 27c2-4 5-7 9-9M37 22c2-4 5-6 9-7" stroke="#f3f7f5" stroke-width="2.2"/>
    `),
    folder: wrap(`
      <path d="M8 19h20l5 6h23v27c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="#d2a25c"/>
      <path d="M13 15h17l5 6h18c3 0 5 2 5 5v4H10v-10c0-3 2-5 3-5z" fill="#e3bd77"/>
      <rect x="17" y="32" width="30" height="17" rx="2" fill="#f3e6ca"/>
      <path d="M22 38h20M22 43h13" stroke="#8e5c2b" stroke-width="1.8"/>
      <path d="M10 30c15 3 30 3 46 0" stroke="#8c3743" stroke-width="2.6"/>
      <circle cx="32" cy="31" r="4.6" fill="#a33a42"/>
      <path d="M29 31c2-2 4-2 6 0" stroke="#f1c1a8" stroke-width="1.4"/>
    `),

    /* ── Бал у Сомовых ── */
    candelabra: wrap(`
      <path d="M32 57c-3-13-3-25 0-36" stroke="#b98743" stroke-width="4.5"/>
      <path d="M14 26c0 11 7 16 18 16s18-5 18-16" stroke="#b98743" stroke-width="4"/>
      <path d="M32 46c-8 0-13 4-17 10h34c-4-6-9-10-17-10z" fill="#b98743"/>
      <rect x="9" y="19" width="10" height="11" rx="2" fill="#f6e9cb"/><rect x="27" y="14" width="10" height="12" rx="2" fill="#f6e9cb"/><rect x="45" y="19" width="10" height="11" rx="2" fill="#f6e9cb"/>
      <path d="M14 10c4 4 4 7 0 9-4-2-4-5 0-9zM32 4c4 4 4 7 0 10-4-3-4-6 0-10zM50 10c4 4 4 7 0 9-4-2-4-5 0-9z" fill="#f39a3d"/>
      <path d="M14 12c1.6 2 1.6 4 0 5.5-1.6-1.5-1.6-3.5 0-5.5zM32 7c1.6 2 1.6 4 0 5.5-1.6-1.5-1.6-3.5 0-5.5zM50 12c1.6 2 1.6 4 0 5.5-1.6-1.5-1.6-3.5 0-5.5z" fill="#ffe17b" stroke="none"/>
      <path d="M24 45c5-3 11-3 16 0" stroke="#f6dfa7" stroke-width="2"/>
    `),
    lantern: wrap(`
      <path d="M26 9h12l3 8H23z" fill="#26464d"/>
      <path d="M20 17h24l3 27c0 4-3 6-7 6H24c-4 0-7-2-7-6z" fill="#2f5a5e"/>
      <path d="M25 22h14l1.5 20c0 2-1.5 3-3.5 3H27c-2 0-3.5-1-3.5-3z" fill="#f7cf72"/>
      <path d="M32 25c4 5 4 9 0 13-4-4-4-8 0-13z" fill="#fff2b0" stroke="none"/>
      <path d="M32 17v5M32 47v5M23 50h18" stroke="#1c3338" stroke-width="2.4"/>
      <path d="M18 45h28" stroke="#d9ad5c" stroke-width="2.4"/>
      <path d="M32 6c3 0 5-2 5-4" stroke="#26464d" stroke-width="2.6"/>
    `),
    matches: wrap(`
      <rect x="10" y="22" width="38" height="30" rx="2" fill="#efe1c6"/>
      <path d="M10 22h38v11H10z" fill="#9a303d"/>
      <rect x="27" y="24" width="20" height="27" fill="#e3bd77" stroke-width="1.7" transform="rotate(9 37 38)"/>
      <path d="M31 31h11M31 36h8" stroke="#8e5c2b" stroke-width="1.8" transform="rotate(9 37 38)"/>
      <path d="M18 45 47 37" stroke="#c9a069" stroke-width="3"/>
      <circle cx="48" cy="36.5" r="3.6" fill="#a33a42"/>
      <path d="M52 17c5 5 5 10 0 14-5-4-5-9 0-14z" fill="#f39a3d"/>
      <path d="M52 22c2 2.5 2 5 0 7-2-2-2-4.5 0-7z" fill="#ffe17b" stroke="none"/>
      <path d="M49 44c1-2 3-3 4-3" stroke="#c9a069" stroke-width="1.8"/>
    `),
    fan: wrap(`
      <path d="M31 53C13 42 7 29 12 17c14 4 27 13 35 31-5 1-11 3-16 5z" fill="#d9a0a0"/>
      <path d="M31 53C23 35 16 24 12 17M31 53C29 33 25 22 23 13M31 53C17 42 9 31 12 17" stroke="#b98743" stroke-width="2.2"/>
      <path d="M31 53c7-12 16-20 28-24 2 10-2 19-12 25-5 2-10 2-16-1z" fill="#f0d8c4"/>
      <path d="M31 53c7-12 16-20 28-24M31 53c10-8 19-12 28-14M31 53c3-9 7-15 13-20" stroke="#b98743" stroke-width="2.2"/>
      <path d="M28 53c2-3 5-4 8-1" stroke="#b98743" stroke-width="4"/>
      <circle cx="31" cy="34" r="2.2" fill="#f3d391" stroke="none"/><circle cx="38" cy="28" r="2.2" fill="#f3d391" stroke="none"/><circle cx="23" cy="36" r="2.2" fill="#f3d391" stroke="none"/>
      <path d="M31 55c0 4-2 6-5 6" stroke="#8f3340" stroke-width="2.2"/>
    `),
    gloves: wrap(`
      <path d="M18 57c-3-8-4-16-3-24 1-5 4-8 7-8 3 0 5 2 5 6V17c0-4 3-6 6-6s6 2 6 6v9l8-13c2-3 6-2 7 1 1 2 0 4-1 6l-7 14c-1 7-4 17-9 23z" fill="#f1e5d3"/>
      <path d="M27 31c1 7 1 14 1 20M37 32c0 6-1 13-3 19M44 33c-2 6-4 12-7 17" stroke="#c5ad8e" stroke-width="1.8"/>
      <path d="M18 51c7 3 15 3 24 0" stroke="#c5ad8e" stroke-width="1.8"/>
      <path d="M17 52c3 3 7 3 10 2" stroke="#d9ad5c" stroke-width="2.2"/>
    `),
    brooch: wrap(`
      <ellipse cx="32" cy="29" rx="18" ry="21" fill="#d9ad5c"/>
      <ellipse cx="32" cy="29" rx="13" ry="16" fill="#6f3a7a"/>
      <ellipse cx="32" cy="29" rx="8" ry="10.5" fill="#a66bb3"/>
      <path d="M25 23c3-3 7-4 11-3" stroke="#f4e0fb" stroke-width="2.2"/>
      <circle cx="19" cy="17" r="3" fill="#f8efd9"/><circle cx="45" cy="17" r="3" fill="#f8efd9"/><circle cx="22" cy="46" r="3" fill="#f8efd9"/><circle cx="42" cy="46" r="3" fill="#f8efd9"/>
      <path d="M28 51v7M32 51v9M36 51v7" stroke="#b98743" stroke-width="2.2"/>
    `),
    mirror: wrap(`
      <ellipse cx="32" cy="26" rx="18" ry="21" fill="#d9ad5c"/>
      <ellipse cx="32" cy="26" rx="13" ry="16" fill="#b9d9dc"/>
      <path d="M23 23c2-6 7-9 12-9" stroke="#ffffff" stroke-width="2.6" opacity=".8"/>
      <path d="m37 24 1.4 3 3.2.4-2.4 2.3.6 3.2-2.8-1.5-2.8 1.5.6-3.2-2.4-2.3 3.2-.4z" fill="#f8eac8" stroke-width="1.2"/>
      <path d="M32 47v8c0 4-4 6-8 6" stroke="#b98743" stroke-width="4"/>
      <path d="M19 51c4 3 8 4 12 4" stroke="#f6dfa7" stroke-width="2"/>
    `),
    glass: wrap(`
      <path d="M16 5h32l-3 18c-1 6-6 10-11 12v15h8v5H22v-5h8V35c-5-2-10-6-11-12z" fill="#d9edf0"/>
      <path d="M18 14h28l-2 11c-2 5-5 8-9 10H29c-4-2-7-5-9-10z" fill="#8f2f42"/>
      <path d="M20 16h24" stroke="#e7b9be" stroke-width="2"/>
      <path d="M22 10c5 2 14 2 20 0" stroke="#ffffff" stroke-width="2.4" opacity=".85"/>
      <path d="M23 17c-1 5 0 8 3 11" stroke="#d9788b" stroke-width="2" opacity=".8"/>
      <path d="M22 54h20" stroke="#b98743" stroke-width="2.4"/>
    `),
    cake: wrap(`
      <path d="M10 46 32 34l22 12v7c-3 3-7 4-11 3-3 2-7 2-11 0-4 2-8 2-11 0-4 1-8 0-11-3z" fill="#d8a363"/>
      <path d="M10 42 32 30l22 12v5c-3 3-7 4-11 3-3 2-7 2-11 0-4 2-8 2-11 0-4 1-8 0-11-3z" fill="#f3dcc2"/>
      <path d="M10 33 32 21l22 12v8c-3 3-7 4-11 3-3 2-7 2-11 0-4 2-8 2-11 0-4 1-8 0-11-3z" fill="#9c3d49"/>
      <path d="M10 33 32 21l22 12" stroke="#7d2a36" stroke-width="2.8"/>
      <path d="M15 28c2 5 5 6 8 7M30 20c1 5 4 8 8 9M44 24c-2 4-5 6-9 8" stroke="#f6ebd8" stroke-width="2.6"/>
      <circle cx="32" cy="16" r="5" fill="#a93848"/><path d="M32 11c1-3 4-4 6-3" stroke="#4f6b3b" stroke-width="2.2"/>
      <path d="M28 14c2-2 5-2 7 0" stroke="#f6b8bd" stroke-width="1.8"/>
    `),
    bottle: wrap(`
      <path d="M27 6h10v9c0 3 5 6 5 12v27c0 3-2 5-5 5H27c-3 0-5-2-5-5V27c0-6 5-9 5-12z" fill="#315e50"/>
      <path d="M22 28h20v20H22z" fill="#f1e4c9" stroke-width="1.8"/>
      <path d="M26 34h12M26 39h8" stroke="#8a6a42" stroke-width="1.8"/>
      <path d="M25 10h14v7H25z" fill="#d9ad5c"/>
      <path d="M27 6h10v5H27z" fill="#e8c47d"/>
      <path d="M26 24c1-3 3-5 5-6" stroke="#8dc0a5" stroke-width="2.4"/>
      <path d="M45 18c4 2 5 6 4 9" stroke="#d9ad5c" stroke-width="2.2"/>
    `),
    apple: wrap(`
      <path d="M32 18c-5-5-14-7-20-2-7 6-7 19-1 28 4 7 10 12 15 9 2-1 4-1 6 0 5 3 11-2 15-9 6-9 6-22-1-28-6-5-15-3-20 2z" fill="#b53844"/>
      <path d="M23 22c-5 1-8 6-8 12" stroke="#f19a9a" stroke-width="2.8"/>
      <path d="M32 18c1-6 4-10 9-12 1 6-2 11-9 12z" fill="#6c8c4b"/>
      <path d="M32 18c0-4-1-8-3-11" stroke="#5b3b22" stroke-width="3"/>
      <path d="M44 36c0 7-3 13-7 16" stroke="#7f2530" stroke-width="2" opacity=".7"/>
    `),
    mask: wrap(`
      <path d="M7 22c8-7 17-8 25-3 8-5 17-4 25 3-1 13-8 23-18 24-4 1-6-2-7-5-1 3-3 6-7 5C15 45 8 35 7 22z" fill="#5c2b54"/>
      <path d="M13 24c5-4 11-4 16-1M35 23c5-3 11-3 16 1" stroke="#f0c775" stroke-width="2.2"/>
      <path d="M13 29c4-2 8-1 11 2-3 4-7 4-10 2-1-1-1-3-1-4zM51 29c-4-2-8-1-11 2 3 4 7 4 10 2 1-1 1-3 1-4z" fill="#1e1418"/>
      <path d="M28 37c2-2 6-2 8 0" stroke="#f0c775" stroke-width="2.2"/>
      <path d="M48 17c4-8 10-12 15-13-1 6-4 11-9 15" fill="#8c3743"/><path d="M48 17c4-8 10-12 15-13-1 6-4 11-9 15" fill="#d9a0a0" opacity=".65"/>
      <circle cx="32" cy="14" r="4" fill="#d9ad5c"/><circle cx="32" cy="14" r="1.8" fill="#8f3340"/>
    `),
    letter: wrap(`
      <rect x="8" y="18" width="48" height="34" rx="2" fill="#f3e7ce" transform="rotate(-5 32 35)"/>
      <path d="M9 20 32 37l23-19" stroke="#c5a271" stroke-width="2"/>
      <path d="M10 50l16-13M54 49 38 37" stroke="#c5a271" stroke-width="2"/>
      <circle cx="32" cy="35" r="6.5" fill="#9a303d"/>
      <circle cx="32" cy="35" r="3" fill="#c6525a" stroke-width="1.5"/>
      <path d="M28 39c2 2 5 2 8 0l2 6-5-1-5 1z" fill="#7d2532" stroke-width="1.6"/>
    `),
    casket: wrap(`
      <path d="M10 26 32 14l22 12v23c0 3-2 5-5 5H15c-3 0-5-2-5-5z" fill="#7c3d2e"/>
      <path d="M10 26c9 5 16 8 22 8s13-3 22-8c0-2-2-4-4-5L32 12 14 21c-2 1-4 3-4 5z" fill="#a45a3f"/>
      <path d="M10 28c8 4 15 6 22 6s14-2 22-6" stroke="#d9ad5c" stroke-width="2.4"/>
      <rect x="27" y="32" width="10" height="11" rx="2" fill="#d9ad5c"/>
      <circle cx="32" cy="37" r="2" fill="#5b2f23" stroke="none"/>
      <path d="M15 29v27M49 29v27" stroke="#d9ad5c" stroke-width="2"/>
      <path d="M22 22c3-1 6-2 8-4" stroke="#e0b27a" stroke-width="2"/>
    `),

    /* ── Ночной Петербург ── */
    flashlight: wrap(`
      <path d="M41 19 55 8l4 5-14 11z" fill="#f6cf72" opacity=".9"/>
      <path d="M22 28 43 15l8 13-21 13z" fill="#3b5f64"/>
      <path d="M12 43 22 28l8 5-10 15z" fill="#26464d"/>
      <path d="M18 36c4-4 10-8 17-11" stroke="#94b9b8" stroke-width="2.4"/>
      <path d="M29 26c4-4 10-8 16-11" stroke="#d9ad5c" stroke-width="3"/>
      <path d="M22 28c3 2 6 5 8 8" stroke="#d9ad5c" stroke-width="2.6"/>
      <ellipse cx="48" cy="21" rx="6" ry="8" fill="#f6cf72" transform="rotate(-32 48 21)"/>
      <path d="M11 51c4 1 7 0 9-2" stroke="#6b3a25" stroke-width="2.4"/>
    `),
    paw: wrap(`
      <path d="M10 12h44v40H10z" fill="#f3e7ce" transform="rotate(-6 32 32)"/>
      <path d="M24 38c-6 0-10 4-9 8 1 4 7 4 11 2 3-1 5 1 8 1 4 0 7-3 5-7-2-4-9-4-15-4z" fill="#2f3a4a"/>
      <ellipse cx="20" cy="29" rx="4" ry="5.5" fill="#2f3a4a" transform="rotate(-20 20 29)"/>
      <ellipse cx="29" cy="23" rx="4" ry="5.8" fill="#2f3a4a" transform="rotate(-6 29 23)"/>
      <ellipse cx="39" cy="24" rx="4" ry="5.8" fill="#2f3a4a" transform="rotate(8 39 24)"/>
      <ellipse cx="47" cy="31" rx="4" ry="5.5" fill="#2f3a4a" transform="rotate(22 47 31)"/>
      <path d="M15 16c8-2 21-2 32 0" stroke="#c5a271" stroke-width="2"/>
    `),
    note: wrap(`
      <path d="M14 12h31l7 8v33H14z" fill="#f5ead2"/>
      <path d="M45 12v9h7" fill="#d9c19a"/>
      <path d="M22 21c6-3 13-2 18 0-5 2-12 3-18 1z" fill="#c5a271" opacity=".7"/>
      <path d="M21 30c8-2 15-2 23 0M21 37c6-2 12-2 18 0M21 44c5-2 9-2 13 0" stroke="#6f5a44" stroke-width="2"/>
      <path d="m42 43 7-7 3 3-7 7-4 1z" fill="#d9ad5c"/>
      <path d="m49 36 3 3" stroke="#8f6229" stroke-width="2"/>
    `),
    bandage: wrap(`
      <path d="M14 36c0-10 8-18 18-18s18 8 18 18-8 18-18 18c-4 0-8-1-11-3" fill="#f4ead7"/>
      <circle cx="32" cy="36" r="9" fill="#e3d4bc"/>
      <circle cx="32" cy="36" r="4" fill="#b9a688"/>
      <path d="M11 42c4 1 7 4 8 9l-9 2c1-4 0-8-2-10z" fill="#f4ead7"/>
      <path d="M18 27c3-4 8-6 12-6M22 48l3-4M42 48l-3-4" stroke="#c9b899" stroke-width="1.8"/>
      <path d="M32 34v4M30 36h4" stroke="#a33a42" stroke-width="2.2"/>
    `),
    potion: wrap(`
      <rect x="26" y="6" width="12" height="8" rx="2" fill="#c9a069"/>
      <path d="M26 14h12v10l8 11c5 8 1 22-14 22s-19-14-14-22l8-11z" fill="#cfe6e6"/>
      <path d="M18 37c5 4 23 4 28 0 4 8 0 15-14 15s-18-7-14-15z" fill="#5aa6a0"/>
      <path d="M22 20h20v5H22z" fill="#f1e4cc" stroke-width="1.8"/>
      <path d="M32 26c5 5 5 11 0 15-5-4-5-10 0-15z" fill="#e8fbf8" stroke="none" opacity=".85"/>
      <path d="M32 55v5M22 61h20" stroke="#7d8e89" stroke-width="2.4"/>
      <path d="M20 38c3 2 6 3 9 3" stroke="#b8f0e8" stroke-width="2"/>
      <path d="M24 28c-2-3 2-4 0-7M40 28c-2-3 2-4 0-7" stroke="#b8a894" stroke-width="1.8"/>
    `),
    scarf: wrap(`
      <path d="M12 14c13-6 28-6 40 0l-2 11c-10-5-24-5-36 0z" fill="#9c3542"/>
      <path d="M36 26c2 10 2 19 0 27l-10 3c3-9 3-18 1-28z" fill="#b94754"/>
      <path d="M14 25c8-4 19-5 28-1M20 34c9-4 19-4 28-1M22 42c8-4 17-4 26-1" stroke="#e0a6a0" stroke-width="2.2"/>
      <path d="M27 55v6M31 54v6M35 53v6M39 52v6" stroke="#9c3542" stroke-width="2.2"/>
      <path d="M15 22c9-4 22-4 32 0" stroke="#e7b9be" stroke-width="2"/>
    `),
    hotwater: wrap(`
      <path d="M20 16h24c3 0 5 2 5 5v26c0 8-7 12-17 12s-17-4-17-12V21c0-3 2-5 5-5z" fill="#b94754"/>
      <path d="M20 29h24M25 20v39M39 20v39" stroke="#e0a6a0" stroke-width="2" opacity=".8"/>
      <path d="M27 10h10l2 6H25z" fill="#d9ad5c"/>
      <circle cx="32" cy="8" r="3.4" fill="#8f6229"/>
      <path d="M15 40c0 9 6 15 17 15s17-6 17-15" stroke="#7d2532" stroke-width="2.2"/>
      <path d="M26 6c-2-3 2-4 0-7M38 6c-2-3 2-4 0-7" stroke="#b8a894" stroke-width="1.8"/>
    `),

    /* ── Пустошь ── */
    rune: wrap(`
      <path d="M32 6c11 0 19 9 19 22 0 15-9 28-19 30-10-2-19-15-19-30C13 15 21 6 32 6z" fill="#6b7f94"/>
      <path d="M23 15c-5 5-7 12-7 19" stroke="#b9d3de" stroke-width="2.6"/>
      <path d="M25 19v27M25 19l14 12M25 32l14 14M39 19v27M25 33l14-9" stroke="#96f2e4" stroke-width="3.6"/>
      <path d="M25 19v27M25 19l14 12M25 32l14 14M39 19v27M25 33l14-9" stroke="#e8fff9" stroke-width="1.3"/>
      <circle cx="25" cy="38" r="4.5" fill="none" stroke="#96f2e4" stroke-width="1.8" opacity=".55"/>
      <circle cx="39" cy="30" r="5" fill="none" stroke="#96f2e4" stroke-width="1.8" opacity=".55"/>
    `),
    crystal: wrap(`
      <path d="M32 5 46 22l-4 28-10 9-10-9-4-28z" fill="#9bd6e6"/>
      <path d="M32 5 38 22l-2 28-4 9-4-9-2-28z" fill="#c8eef2"/>
      <path d="m32 5 6 17-6 7-6-7z" fill="#e9fbfb"/>
      <path d="M18 22h28M22 50h20M27 22l-2 28M37 22l2 28" stroke="#4b8fa8" stroke-width="2"/>
      <path d="M23 16c-3 4-4 8-4 12" stroke="#ffffff" stroke-width="2.4" opacity=".85"/>
      <path d="M10 48l7-5 5 8-8 4zM47 43l8 5-4 7-8-4z" fill="#a98bd0"/>
      <path d="m11 30 2 2-2 2-2-2zM54 22l2 2-2 2-2-2z" fill="#f6e3a2" stroke="none"/>
    `),
    shard: wrap(`
      <path d="M18 53 10 28l15-12 8 26-6 14z" fill="#b49bd8"/>
      <path d="M36 56 39 19 55 8l-2 31-9 15z" fill="#8ed3df"/>
      <path d="M40 20 48 15l-3 23-7 11z" fill="#d6f3f4"/>
      <path d="m10 28 15 5 8-17M39 19l8 9 8-20M39 49l9-9 5-21" stroke="#5c6f9a" stroke-width="2"/>
      <path d="M14 27c2-5 5-8 9-10" stroke="#ffffff" stroke-width="2.2" opacity=".8"/>
      <path d="m27 10 2 2-2 2-2-2zM56 45l2 2-2 2-2-2zM12 41l1.5 1.5L12 44l-1.5-1.5z" fill="#f6e3a2" stroke="none"/>
    `),
    stardust: wrap(`
      <rect x="25" y="5" width="14" height="9" rx="3" fill="#c9a069"/>
      <path d="M26 14h12l5 15c5 4 7 10 6 16-2 8-9 13-17 13s-15-5-17-13c-1-6 1-12 6-16z" fill="#dfe9f2"/>
      <path d="M20 38c2-4 6-6 12-6s10 2 12 6c1 9-5 15-12 15s-13-6-12-15z" fill="#7b5fa8"/>
      <path d="m30 34 1.8 3.8 4.2.6-3 2.9.7 4.2-3.7-2-3.7 2 .7-4.2-3-2.9 4.2-.6z" fill="#f6dc8d" stroke-width="1.2"/>
      <path d="m42 33 1.2 2.5 2.8.4-2 1.9.4 2.8-2.4-1.3-2.4 1.3.4-2.8-2-1.9 2.8-.4z" fill="#e8d3ff" stroke-width="1"/>
      <circle cx="25" cy="45" r="1.5" fill="#f6dc8d" stroke="none"/><circle cx="39" cy="49" r="1.3" fill="#f6dc8d" stroke="none"/>
      <path d="M23 24c2-2 5-4 8-4" stroke="#ffffff" stroke-width="2.4" opacity=".8"/>
    `),
    blanket: wrap(`
      <rect x="9" y="19" width="46" height="34" rx="5" fill="#2e5f65"/>
      <path d="M9 31c8 4 15-4 23 0s15 4 23 0M9 43c8 4 15-4 23 0s15 4 23 0" stroke="#e8d4ad" stroke-width="3"/>
      <path d="M25 19c3 5 3 10 0 15M40 19c3 5 3 10 0 15M25 36c3 5 3 8 0 11M40 36c3 5 3 8 0 11" stroke="#9bc0bd" stroke-width="2"/>
      <path d="M14 53v7M20 53v7M26 53v7M32 53v7M38 53v7M44 53v7M50 53v7" stroke="#e8d4ad" stroke-width="2.2"/>
      <path d="M15 24c4-2 8-2 12-1" stroke="#6d9a9c" stroke-width="2.2"/>
    `),
    /* ── Новые находки: гостиные, усадьба, участок ── */
    vase: wrap(`
      <path d="M24 8h16v8c0 4 10 8 10 20 0 12-8 18-18 18s-18-6-18-18c0-12 10-16 10-20z" fill="#dfeaf0"/>
      <path d="M20 8h24M21 16c6 3 16 3 22 0" stroke="#3f6d9b" stroke-width="2.6"/>
      <path d="M17 34c5-5 10 5 15 0s10 5 15 0M20 44c4-4 8 4 12 0s8 4 12 0" stroke="#3f6d9b" stroke-width="2.6"/>
      <path d="M19 54h26" stroke="#3f6d9b" stroke-width="3"/>
      <circle cx="32" cy="27" r="3" fill="#c9853b" stroke="none"/>
    `),
    screen: wrap(`
      <path d="M9 12h14v44H9zM25 10h14v46H25zM41 12h14v44H41z" fill="#7b2c33"/>
      <path d="M12 18h8v12h-8zM28 16h8v12h-8zM44 18h8v12h-8z" fill="#e6c88e"/>
      <path d="M12 36c3 5 5 5 8 0M28 34c3 5 5 5 8 0M44 36c3 5 5 5 8 0" stroke="#e0b565" stroke-width="2"/>
      <path d="M9 56h14M25 56h14M41 56h14" stroke="#d9a84f" stroke-width="3.2"/>
    `),
    ring: wrap(`
      <circle cx="32" cy="36" r="17" fill="none" stroke="#c9933e" stroke-width="7"/>
      <circle cx="32" cy="36" r="17" fill="none" stroke="#f3d282" stroke-width="2.4"/>
      <path d="M25 17 32 8l7 9-7 8z" fill="#b83548"/>
      <path d="M25 17h14M32 8v17" stroke="#f6dca1" stroke-width="2"/>
      <path d="M18 33c2-8 7-13 14-15" stroke="#fff2cc" stroke-width="2.4"/>
    `),
    spoon: wrap(`
      <ellipse cx="21" cy="17" rx="11" ry="14" fill="#cfd6d5" transform="rotate(-32 21 17)"/>
      <ellipse cx="21" cy="17" rx="7" ry="9.5" fill="#9aa7a7" transform="rotate(-32 21 17)"/>
      <path d="M28 26 52 54" stroke="#8d9999" stroke-width="7"/>
      <path d="M28 26 52 54" stroke="#e3e9e7" stroke-width="3.2"/>
      <path d="M15 10c2-4 5-6 9-7" stroke="#ffffff" stroke-width="2.2" opacity=".8"/>
    `),
    book: wrap(`
      <rect x="12" y="9" width="40" height="47" rx="3" fill="#2b6064"/>
      <path d="M18 9v47" stroke="#163a3d" stroke-width="4"/>
      <path d="M14 51h38v6H15a3 3 0 0 1-1-6z" fill="#e6d2a8"/>
      <path d="M26 20h20v20H26z" fill="none" stroke="#e1b866" stroke-width="2"/>
      <path d="M36 24 32 32l-4-8M28 32h8M36 32v5M32 37v-5" stroke="#e1b866" stroke-width="2"/>
      <path d="M18 50h34" stroke="#e1b866" stroke-width="1.6"/>
    `),
    glasses: wrap(`
      <circle cx="19" cy="34" r="12" fill="#b9dde0" fill-opacity=".55" stroke="#c9963f" stroke-width="4"/>
      <circle cx="45" cy="34" r="12" fill="#b9dde0" fill-opacity=".55" stroke="#c9963f" stroke-width="4"/>
      <path d="M31 32c1-3 2-3 3 0M7 28 12 20M57 28 52 20" stroke="#c9963f" stroke-width="4"/>
      <path d="M13 28c3-4 7-5 11-3M39 28c3-4 7-5 11-3" stroke="#fff" stroke-width="2.4" opacity=".85"/>
    `),
    typewriter: wrap(`
      <path d="M14 30h36l8 22H6z" fill="#4c6a58"/>
      <rect x="12" y="20" width="40" height="12" rx="4" fill="#2f473b"/>
      <path d="M22 20V8h22l4 12z" fill="#f8efd9"/>
      <path d="M28 13h13M28 17h10" stroke="#9b8a6a" stroke-width="2"/>
      <g fill="#f1e3c2"><circle cx="17" cy="42" r="2.6"/><circle cx="25" cy="43" r="2.6"/><circle cx="33" cy="43" r="2.6"/><circle cx="41" cy="43" r="2.6"/><circle cx="48" cy="42" r="2.6"/><circle cx="21" cy="49" r="2.6"/><circle cx="30" cy="50" r="2.6"/><circle cx="39" cy="50" r="2.6"/><circle cx="47" cy="49" r="2.6"/></g>
    `),
    stamp: wrap(`
      <path d="M27 32c-2-6-4-10 0-16 5-6 14-4 15 2 2 7-3 10-4 14z" fill="#8b5a2b"/>
      <rect x="18" y="32" width="28" height="8" rx="3" fill="#c9963f"/>
      <rect x="12" y="40" width="40" height="14" rx="4" fill="#8f2f3b"/>
      <path d="M18 47h28" stroke="#f0cf95" stroke-width="3" stroke-dasharray="3 4"/>
      <circle cx="32" cy="47" r="3" fill="#f0cf95" stroke="none"/>
    `),
    gramophone: wrap(`
      <rect x="10" y="42" width="30" height="14" rx="3" fill="#6b3d27"/>
      <circle cx="25" cy="40" r="9" fill="#2b2624"/>
      <circle cx="25" cy="40" r="3" fill="#c94a4a"/>
      <path d="M30 36c8-6 16-16 22-26 4 4 5 16-2 20-6 4-12 3-16 2z" fill="#d9a84f"/>
      <path d="M36 34c6-5 11-12 14-19M41 35c3-2 6-6 8-11" stroke="#8f6229" stroke-width="2"/>
      <path d="M40 44 54 38" stroke="#8f6229" stroke-width="4"/>
    `),
    umbrella: wrap(`
      <path d="M8 32c2-14 12-22 24-22s22 8 24 22c-4-4-8-4-12 0-4-4-8-4-12 0-4-4-8-4-12 0-4-4-8-4-12 0z" fill="#8f2f3b"/>
      <path d="M32 10v24M32 6v6" stroke="#e0b565" stroke-width="3"/>
      <path d="M32 34v14c0 8-10 10-12 3" fill="none" stroke="#6b3d27" stroke-width="4"/>
      <path d="M14 24c4-7 10-11 18-12" stroke="#d67482" stroke-width="2.4"/>
    `),
    lynx: wrap(`
      <path d="M14 22 10 7l15 9zM50 22l4-15-15 9z" fill="#a87945"/>
      <path d="M15 19 13 11l9 5zM49 19l2-8-9 5z" fill="#39281d"/>
      <path d="M10 34c0-13 10-22 22-22s22 9 22 22c0 14-10 23-22 23S10 48 10 34z" fill="#c7965c"/>
      <path d="M20 24c4-4 8-4 12-2M32 22c4-2 8-2 12 2" stroke="#7a5836" stroke-width="3" fill="none"/>
      <path d="M22 36c3-3 7-3 10 0M32 36c3-3 7-3 10 0" stroke="#47311f" stroke-width="2.6" fill="none"/>
      <circle cx="27" cy="37" r="2.4" fill="#e8c34d"/><circle cx="37" cy="37" r="2.4" fill="#e8c34d"/>
      <path d="m29 45 3-3 3 3-3 3z" fill="#39281d"/>
      <path d="M16 42 9 41M17 46l-7 2M48 42l7-1M47 46l7 2" stroke="#f1e4cf" stroke-width="1.6"/>
      <path d="M24 50c3 4 13 4 16 0" stroke="#f1e4cf" stroke-width="5" stroke-linecap="round"/>
    `),
    owl: wrap(`
      <path d="M14 18 11 8l10 6zM50 18l3-10-10 6z" fill="#6b4a30"/>
      <path d="M8 34c0-15 11-25 24-25s24 10 24 25c0 15-11 24-24 24S8 49 8 34z" fill="#8a6748"/>
      <path d="M17 42c3 8 10 13 15 13s12-5 15-13c-6 2-10 2-15-2-5 4-9 4-15 2z" fill="#e8d4ad"/>
      <circle cx="22" cy="30" r="9" fill="#f1e3c2"/><circle cx="42" cy="30" r="9" fill="#f1e3c2"/>
      <circle cx="23" cy="30" r="4" fill="#e3a52f"/><circle cx="41" cy="30" r="4" fill="#e3a52f"/>
      <circle cx="23" cy="30" r="1.8" fill="#1e1712"/><circle cx="41" cy="30" r="1.8" fill="#1e1712"/>
      <path d="m29 37 3 4 3-4z" fill="#d98a35"/>
      <path d="M20 50c3 2 5 2 7 0M37 50c2 2 4 2 7 0" stroke="#8a6748" stroke-width="2"/>
    `),
    fox: wrap(`
      <path d="M9 12 15 34 10 38c2 12 10 20 22 20s20-8 22-20l-5-4 6-22-16 12c-4-2-10-2-14 0z" fill="#cf7432"/>
      <path d="M10 38c5 11 12 18 22 18s17-7 22-18c-5 3-9 4-14 1-3 3-11 3-16-1-5 3-9 2-14 0z" fill="#f6ead4"/>
      <path d="M20 34c3-3 7-3 10 0M34 34c3-3 7-3 10 0" stroke="#4a2b18" stroke-width="2.6" fill="none"/>
      <circle cx="25" cy="35" r="2.2" fill="#2c1c15"/><circle cx="39" cy="35" r="2.2" fill="#2c1c15"/>
      <path d="m28 43 4-3 4 3-4 3z" fill="#2c1c15"/>
      <path d="M14 21 11 14l5 10zM50 21l3-7-5 10z" fill="#7b2c2c" stroke="none"/>
    `),
    snake: wrap(`
      <path d="M12 48c0-10 10-12 22-12s22-2 22-10c0-7-8-9-14-4-5 4-3 11 4 11 9 0 12-10 5-16" fill="none" stroke="#3f7a4a" stroke-width="10" stroke-linecap="round"/>
      <path d="M12 48c0-10 10-12 22-12s22-2 22-10" fill="none" stroke="#8fbf6a" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/>
      <ellipse cx="40" cy="20" rx="11" ry="8" fill="#3f7a4a" transform="rotate(-14 40 20)"/>
      <circle cx="36" cy="18" r="2.4" fill="#f2d35a"/><circle cx="47" cy="17" r="2.4" fill="#f2d35a"/>
      <path d="M31 23c2 3 6 3 8 1M50 19l3 1" stroke="#b83c45" stroke-width="2" fill="none"/>
      <path d="M45 24v6l4 2M45 30l-4 2" stroke="#b83c45" stroke-width="2" fill="none"/>
    `),
    gingerbread: wrap(`
      <path d="M32 9c5 0 8 4 8 8l10 2c4 1 6 5 5 9-1 3-4 5-8 5l-6 2 3 15c1 4-2 7-5 7-3 0-5-2-6-5l-2-11-2 11c-1 3-3 5-6 5-3 0-6-3-5-7l3-15-6-2c-4 0-7-2-8-5-1-4 1-8 5-9l10-2c0-4 3-8 8-8z" fill="#b9783b"/>
      <circle cx="28" cy="17" r="1.8" fill="#3a2415"/><circle cx="36" cy="17" r="1.8" fill="#3a2415"/>
      <path d="M28 23c2 2 6 2 8 0" fill="none"/>
      <path d="M22 33c4 3 16 3 20 0M25 42c3 2 11 2 14 0M29 48h6" stroke="#fff4df" stroke-width="2.2" fill="none"/>
      <circle cx="32" cy="35" r="2.2" fill="#c43d3d"/><circle cx="32" cy="44" r="2.2" fill="#3d8a5c"/>
    `),
    honey: wrap(`
      <path d="M18 26c0-5 5-8 14-8s14 3 14 8v22c0 5-6 8-14 8s-14-3-14-8z" fill="#e3a83d"/>
      <path d="M18 32c5 4 23 4 28 0" fill="none" stroke="#f7d47a" stroke-width="3"/>
      <path d="M19 23c2-3 7-5 13-5s11 2 13 5" fill="#fff0c2" stroke="none"/>
      <path d="M46 14c5 3 8 8 8 15M54 29c0 5-4 8-8 8" fill="none" stroke="#8f6229" stroke-width="3"/>
      <path d="M25 38c2 2 5 2 7 0M36 44c2 2 5 2 7 0" stroke="#8f6229" stroke-width="2" fill="none"/>
      <rect x="14" y="20" width="36" height="6" rx="3" fill="#c98c3a"/>
    `),
    creamer: wrap(`
      <path d="M20 22h22l4 27c1 5-3 8-8 8H24c-5 0-9-3-8-8z" fill="#eef2ee"/>
      <path d="M42 28c8 0 12 5 12 11s-5 10-12 10" fill="none" stroke="#7b9aa0" stroke-width="4"/>
      <path d="M20 22c3-5 19-5 22 0" fill="#cfe2e0"/>
      <path d="M18 36h27" stroke="#7b9aa0" stroke-width="2.4" fill="none"/>
      <path d="M27 44c2 5 9 5 11 0" fill="#f6faf7" stroke="#7b9aa0" stroke-width="2"/>
      <path d="M26 29c2-2 5-3 8-3" stroke="#fff" stroke-width="2.2" fill="none"/>
    `),
    bowl: wrap(`
      <path d="M10 30h44c0 14-8 23-22 23S10 44 10 30z" fill="#c9554b"/>
      <path d="M13 37h38" stroke="#f3d6a2" stroke-width="2.4" fill="none"/>
      <ellipse cx="32" cy="30" rx="22" ry="6" fill="#f0dfb9"/>
      <ellipse cx="32" cy="30" rx="16" ry="3.4" fill="#7a4c2c"/>
      <path d="M22 45c4 4 16 4 20 0" stroke="#8f2f2f" stroke-width="2.4" fill="none"/>
      <circle cx="27" cy="30" r="1.7" fill="#e8b05c"/><circle cx="35" cy="29" r="1.7" fill="#e8b05c"/>
    `),
    bell: wrap(`
      <path d="M22 14c0-8 20-8 20 0" fill="none" stroke="#b8404a" stroke-width="3.4"/>
      <path d="M26 18c0-4 12-4 12 0" fill="none" stroke="#b8404a" stroke-width="3"/>
      <circle cx="32" cy="38" r="17" fill="#e8b84f"/>
      <path d="M16 38c5 3 27 3 32 0M32 21v34" stroke="#9a6a25" stroke-width="2.4" fill="none"/>
      <circle cx="32" cy="38" r="4" fill="#6b451c"/>
      <path d="M32 55v4" stroke="#6b451c" stroke-width="3"/>
      <circle cx="32" cy="60" r="3" fill="#9a6a25"/>
    `),
    slipper: wrap(`
      <path d="M9 43c0-7 6-11 14-11 7 0 10-4 13-9 3-6 9-8 14-5 5 4 6 12 5 20-1 6-5 10-12 10H16c-4 0-7-2-7-5z" fill="#6f8fb0"/>
      <path d="M9 45c9 4 34 4 46-2" stroke="#3e566f" stroke-width="3" fill="none"/>
      <path d="M27 34c7 3 15 3 22-1" stroke="#f1dfba" stroke-width="4" fill="none"/>
      <circle cx="38" cy="25" r="3" fill="#f1dfba"/>
      <path d="M14 43c7 2 30 2 38-1" stroke="#91b0cc" stroke-width="2" fill="none"/>
    `),
    catnip: wrap(`
      <path d="M32 54V22" stroke="#3f7a4a" stroke-width="3.4" fill="none"/>
      <path d="M32 36c-9 0-15-5-16-13 9 0 15 5 16 13zM32 30c7-2 11-7 12-14-8 1-12 6-12 14zM32 46c-7 0-12-4-14-10 7 0 12 4 14 10zM32 42c6-1 10-5 11-11-6 1-10 5-11 11z" fill="#7fb069"/>
      <path d="M22 53h20l-3 5H25z" fill="#b5763d"/>
      <path d="M25 53h14" stroke="#8f5626" stroke-width="2"/>
    `),
    ribbon: wrap(`
      <path d="M30 28C20 18 8 17 8 27s10 13 22 6zM34 28c10-10 22-11 22-1s-10 13-22 6z" fill="#c84a5a"/>
      <path d="M29 34 19 54M35 34l10 20" stroke="#c84a5a" stroke-width="6" fill="none"/>
      <path d="M19 54l-5-5M45 54l5-5" stroke="#8f2f3d" stroke-width="2.4" fill="none"/>
      <circle cx="32" cy="32" r="8" fill="#e06b79"/>
      <circle cx="32" cy="32" r="3" fill="#f6d38a"/>
    `),
    cushion: wrap(`
      <path d="M14 22c8-5 28-5 36 0 5 8 5 22 0 30-8 5-28 5-36 0-5-8-5-22 0-30z" fill="#b06a7a"/>
      <path d="M19 26c7-3 19-3 26 0 3 7 3 17 0 24-7 3-19 3-26 0-3-7-3-17 0-24z" fill="#c98695"/>
      <path d="M22 23l-5-5M42 23l5-5M22 51l-5 5M42 51l5 5" stroke="#e3b96c" stroke-width="3"/>
      <circle cx="32" cy="38" r="4" fill="#e3b96c"/>
    `),
    badger: wrap(`
      <path d="M10 34c0-15 10-24 22-24s22 9 22 24c0 12-10 22-22 22S10 46 10 34z" fill="#8d8d86"/>
      <path d="M32 10c-7 0-10 8-10 16 0 8 3 14 10 14s10-6 10-14c0-8-3-16-10-16z" fill="#f4efe2"/>
      <path d="M18 14c-2 8-1 18 4 26-7-4-11-11-11-20zM46 14c2 8 1 18-4 26 7-4 11-11 11-20z" fill="#2e2c2a"/>
      <path d="M21 34c3-3 7-3 10 0M33 34c3-3 7-3 10 0" stroke="#2e2c2a" stroke-width="2.8" fill="none"/>
      <circle cx="26" cy="35" r="2.2" fill="#1e1c1a"/><circle cx="38" cy="35" r="2.2" fill="#1e1c1a"/>
      <path d="m29 42 3-2 3 2-3 3z" fill="#2e2c2a"/>
    `),
    collar: wrap(`
      <path d="M13 38c2-17 36-17 38 0" fill="none" stroke="#7b4a27" stroke-width="7" stroke-linecap="round"/>
      <path d="M13 38c2-17 36-17 38 0" fill="none" stroke="#c79a55" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 5"/>
      <circle cx="32" cy="45" r="11" fill="#e3b653"/>
      <circle cx="32" cy="45" r="7.4" fill="none" stroke="#8f6229" stroke-width="2"/>
      <path d="M27 43c2-3 8-3 10 0M27 47c2 3 8 3 10 0M32 40v10" stroke="#8f6229" stroke-width="1.8" fill="none"/>
      <circle cx="32" cy="21" r="3.4" fill="#d9ad5c"/>
    `),
    lantern_cn: wrap(`
      <path d="M32 4v8" stroke="#6b3d27" stroke-width="3"/>
      <ellipse cx="32" cy="30" rx="20" ry="18" fill="#b83548"/>
      <path d="M18 18c8 8 20 8 28 0M16 30h32M18 42c8-8 20-8 28 0" stroke="#e8b85c" stroke-width="2.4" fill="none"/>
      <path d="M25 12c-2 12-2 24 0 36M39 12c2 12 2 24 0 36" stroke="#7d1f2e" stroke-width="2" fill="none" opacity=".6"/>
      <rect x="23" y="11" width="18" height="5" rx="2" fill="#e1b866"/>
      <rect x="23" y="44" width="18" height="5" rx="2" fill="#e1b866"/>
      <path d="M28 49v7M32 49v11M36 49v7" stroke="#e1b866" stroke-width="2.4"/>
    `),
    portrait: wrap(`
      <rect x="11" y="7" width="42" height="50" rx="2" fill="#b98d4f"/>
      <rect x="16" y="12" width="32" height="40" fill="#3c2f3f"/>
      <path d="M24 44c0-8 4-13 8-13s8 5 8 13z" fill="#7b2c3a"/>
      <circle cx="32" cy="26" r="7" fill="#e6c7a4"/>
      <path d="M25 25c0-6 4-9 7-9s7 3 7 9c-3-4-11-4-14 0z" fill="#4a2f22"/>
      <path d="M16 12h10M38 12h10" stroke="#6b4a24" stroke-width="2"/>
    `),
    clock: wrap(`
      <path d="M22 8h20M32 8v8" stroke="#8f6229" stroke-width="5" stroke-linecap="round"/>
      <circle cx="32" cy="36" r="21" fill="#b98d4f"/>
      <circle cx="32" cy="36" r="16" fill="#f6ecd3"/>
      <path d="M32 25v12l8 5" stroke="#3b2a1c" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M32 20v3M48 36h-3M32 52v-3M16 36h3" stroke="#6b4a24" stroke-width="2.4"/>
      <path d="M21 55l-5 5M43 55l5 5" stroke="#8f6229" stroke-width="4" stroke-linecap="round"/>
    `),
  };

  window.ICONS = ICONS;
})();
