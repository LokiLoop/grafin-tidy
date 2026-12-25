/* Граф Аверин · Уютные дела — уникальные аниме-иллюстрации уровней.
   window.levelArt(level) возвращает inline-SVG, собранный детерминированно
   из id и текста дела: палитра, герой, причёска, глаза, наряд,фон и предмет
   меняются от уровня к уровню. Никакие внешние картинки не используются. */
(function () {
  'use strict';

  const N = (v) => Math.round(v * 10) / 10;

  function rngFor(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /* Уникальные аниме-палитры: небо, свечение, акцент, кожа, одежда */
  const PALETTES = [
    { sky: ['#102538', '#1d4b5c', '#071019'], glow: '#7fe3e0', accent: '#e8b25c', outfit: '#7c2635', outfitHi: '#c25a68', skin: '#ffe3d0', skinShade: '#efc0a8' },
    { sky: ['#2b1338', '#6b2452', '#140a1e'], glow: '#ffb3d1', accent: '#ffd27a', outfit: '#3d2b63', outfitHi: '#7f69b8', skin: '#ffe0cf', skinShade: '#eebca8' },
    { sky: ['#3a1622', '#8f3142', '#1c0b11'], glow: '#ffb7a0', accent: '#ffe0a3', outfit: '#1f3d3a', outfitHi: '#4f8a7c', skin: '#ffe5d4', skinShade: '#f1c1ab' },
    { sky: ['#132b26', '#2c6954', '#08140f'], glow: '#a8f0c8', accent: '#f2c66d', outfit: '#6e2a3d', outfitHi: '#b55c70', skin: '#ffe4d1', skinShade: '#eec1a7' },
    { sky: ['#1b2246', '#3c4f9a', '#0b1026'], glow: '#b9c8ff', accent: '#ffd88a', outfit: '#82304a', outfitHi: '#cd6a82', skin: '#ffe2ce', skinShade: '#edbea4' },
    { sky: ['#2f2413', '#7d5a24', '#1a1208'], glow: '#ffe1a0', accent: '#ffb86b', outfit: '#492f5c', outfitHi: '#8f6bb0', skin: '#ffe6d6', skinShade: '#f0c4af' },
    { sky: ['#0f2f3c', '#2b6f83', '#07161c'], glow: '#9be8ff', accent: '#ffd59b', outfit: '#8a2f4c', outfitHi: '#d06b86', skin: '#ffe3d3', skinShade: '#eec0ab' },
    { sky: ['#2a1b3f', '#5b3b8a', '#130c20'], glow: '#d9b8ff', accent: '#ffcf87', outfit: '#224f4b', outfitHi: '#5d9f95', skin: '#ffe4d5', skinShade: '#efc1ad' },
    { sky: ['#301a14', '#8a4a2c', '#1a0d09'], glow: '#ffd0a1', accent: '#ffecb8', outfit: '#26455f', outfitHi: '#5c8db3', skin: '#ffe5d3', skinShade: '#efc0a7' },
    { sky: ['#1d262e', '#516578', '#0c1116'], glow: '#e6f3ff', accent: '#ffcf80', outfit: '#8c2d3b', outfitHi: '#d0646d', skin: '#ffe4d4', skinShade: '#eec1ab' },
    { sky: ['#271c2f', '#6c4e82', '#130d18'], glow: '#ffc7e0', accent: '#ffe3a8', outfit: '#35416e', outfitHi: '#7283c2', skin: '#ffe2d2', skinShade: '#edbfaa' },
    { sky: ['#0d2a2f', '#1e5c5a', '#061416'], glow: '#8ff0d6', accent: '#ffd484', outfit: '#7a2740', outfitHi: '#c4627c', skin: '#ffe3d2', skinShade: '#eebfa9' },
    { sky: ['#2d1d18', '#7a4c3a', '#160c09'], glow: '#ffd2b5', accent: '#ffdf9a', outfit: '#2a3e55', outfitHi: '#6686ad', skin: '#ffe9db', skinShade: '#f2c8b3' },
    { sky: ['#172334', '#345b7c', '#0a101a'], glow: '#bfe4ff', accent: '#ffd18a', outfit: '#7d2a43', outfitHi: '#c8617c', skin: '#ffe3d1', skinShade: '#eebfa7' },
    { sky: ['#231b2e', '#55406b', '#100b17'], glow: '#ffd3a8', accent: '#ffe9b5', outfit: '#2f5750', outfitHi: '#6aa397', skin: '#ffe4d4', skinShade: '#eec0a9' },
    { sky: ['#10262a', '#2e5d50', '#071213'], glow: '#ffe7a8', accent: '#9fe6c9', outfit: '#5f2a58', outfitHi: '#a35d9c', skin: '#ffe2d0', skinShade: '#eebea6' },
  ];

  const HAIRS = [
    { base: '#2b2530', shade: '#17131c', hi: '#8d86a6' },
    { base: '#5c3a2e', shade: '#3a221a', hi: '#c98f6b' },
    { base: '#b0673a', shade: '#7c4220', hi: '#ffd09b' },
    { base: '#d9b26a', shade: '#a17c3a', hi: '#fff2c7' },
    { base: '#384a72', shade: '#202c48', hi: '#9fb8ee' },
    { base: '#6b3f7a', shade: '#41244e', hi: '#d0a0e4' },
    { base: '#8f2f44', shade: '#5e1b2c', hi: '#f08a9c' },
    { base: '#2f6b67', shade: '#1a413f', hi: '#99e0d6' },
    { base: '#cfd6e2', shade: '#93a0b5', hi: '#ffffff' },
    { base: '#7a4b2a', shade: '#4d2c15', hi: '#e2b077' },
    { base: '#3c3f48', shade: '#202228', hi: '#aab0c0' },
    { base: '#a44a63', shade: '#6d2a3e', hi: '#ffb7c8' },
  ];

  const EYES = ['#58d6e6', '#7fe08a', '#f2b24c', '#b98bff', '#ff7d8c', '#6cb6ff', '#f5df7a', '#f08bd0'];

  /* ── Фоновые узоры ── */
  function bgPattern(kind, P, uid, rng) {
    const A = P.accent, G = P.glow;
    if (kind === 0) {
      const cx = N(40 + rng() * 112), cy = N(36 + rng() * 54), r = N(26 + rng() * 22);
      return `<circle cx="${cx}" cy="${cy}" r="${r + 26}" fill="${G}" opacity=".12"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${G}" opacity=".55"/><circle cx="${cx - r * 0.25}" cy="${cy - r * 0.22}" r="${r * 0.72}" fill="#fff" opacity=".35"/>`;
    }
    if (kind === 1) {
      const a = N(18 + rng() * 24);
      return `<path d="M0 ${N(70 + rng() * 60)} L192 ${N(10 + rng() * 50)} L192 0 L0 0 Z" fill="${G}" opacity=".2"/><path d="M0 ${N(140 + rng() * 40)} L192 ${N(84 + rng() * 30)} L192 ${N(96 + rng() * 30)} L0 ${N(156 + rng() * 40)} Z" fill="${A}" opacity=".22"/>${Array.from({ length: 4 }, () => `<line x1="${N(rng() * 192)}" y1="${N(rng() * 90)}" x2="${N(rng() * 192)}" y2="${N(90 + rng() * 80)}" stroke="${G}" stroke-width="1.2" opacity=".28"/>`).join('')}<circle cx="${N(30 + rng() * 130)}" cy="${N(34 + rng() * 40)}" r="${N(10 + a * 0.5)}" fill="${A}" opacity=".35"/>`;
    }
    if (kind === 2) {
      return Array.from({ length: 6 }, (_, i) => {
        const cx = N(14 + rng() * 164), cy = N(16 + rng() * 120), r = N(6 + rng() * 18);
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i % 2 ? G : A}" opacity="${N(0.08 + rng() * 0.14)}"/>`;
      }).join('') + `<path d="M0 0 H192 V72 Q96 ${N(96 + rng() * 30)} 0 72 Z" fill="#000" opacity=".16"/>`;
    }
    return `<polygon points="0,${N(44 + rng() * 30)} 192,${N(18 + rng() * 30)} 192,${N(62 + rng() * 32)} 0,${N(92 + rng() * 34)}" fill="${G}" opacity=".16"/><path d="M-10 ${N(120 + rng() * 40)} Q60 ${N(78 + rng() * 30)} 110 ${N(112 + rng() * 20)} T210 ${N(96 + rng() * 30)}" fill="none" stroke="${A}" stroke-width="2" opacity=".28"/>`;
  }

  function stars(rng, count, color, hi) {
    let out = '';
    for (let i = 0; i < count; i += 1) {
      const x = N(rng() * 192), y = N(rng() * 160), r = N(0.8 + rng() * 1.8);
      if (i % 3 === 0) {
        const s = r * 3.4;
        out += `<path d="M${x} ${N(y - s)} L${N(x + s * 0.32)} ${N(y - s * 0.32)} L${N(x + s)} ${y} L${N(x + s * 0.32)} ${N(y + s * 0.32)} L${x} ${N(y + s)} L${N(x - s * 0.32)} ${N(y + s * 0.32)} L${N(x - s)} ${y} L${N(x - s * 0.32)} ${N(y - s * 0.32)} Z" fill="${hi}" opacity="${N(0.5 + rng() * 0.4)}"/>`;
      } else {
        out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? color : hi}" opacity="${N(0.35 + rng() * 0.5)}"/>`;
      }
    }
    return out;
  }

  /* ── Причёски: задний и передний слой ── */
  function hairBack(style, H) {
    if (style === 2) return `<path d="M48 132c-6-68 18-96 48-96s54 28 48 96l8 92c-22 16-40 18-56 18s-34-2-56-18z" fill="${H.shade}"/><path d="M56 150c-2 38-4 58 2 78M136 150c2 38 4 58-2 78" stroke="${H.base}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".85"/>`;
    if (style === 3) return `<path d="M54 122c-4-60 20-86 42-86s46 26 42 86z" fill="${H.base}"/><path d="M132 96c30-10 54 10 48 42-6 34-38 54-70 58 16-20 28-42 24-64-2-16-10-26-20-36z" fill="${H.shade}"/><path d="M136 108c22-4 36 12 30 34-5 18-22 34-44 42" stroke="${H.hi}" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".65"/>`;
    if (style === 4) return `<path d="M50 120c-10-58 16-88 46-88s56 30 46 88z" fill="${H.base}"/><path d="M52 104c-28 2-40 22-34 54 5 26 20 42 36 44 4-26 0-52-2-68z" fill="${H.shade}"/><path d="M140 104c28 2 40 22 34 54-5 26-20 42-36 44-4-26 0-52 2-68z" fill="${H.shade}"/><path d="M30 128c-8 14-8 36-2 52M162 128c8 14 8 36 2 52" stroke="${H.hi}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".6"/>`;
    if (style === 5) return `<path d="M54 126c-6-62 18-90 42-90s48 28 42 90z" fill="${H.base}"/><path d="M138 112c22 12 30 40 24 70-5 26-22 44-40 48 8-24 14-48 10-72-2-16-2-28-4-42 4-2 8-2 10-4z" fill="${H.shade}"/><path d="M132 132c16 22 20 50 10 78M142 128c16 20 20 48 12 72" stroke="${H.hi}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>`;
    if (style === 6) return `<path d="M46 130c-8-64 18-96 50-96s58 32 50 96l10 96c-26 14-46 16-60 16s-34-2-60-16z" fill="${H.shade}"/><path d="M44 160c8 14 0 32-8 46M148 160c-8 14 0 32 8 46M60 178c4 14 0 26-6 36M132 178c-4 14 0 26 6 36" stroke="${H.base}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
    return `<path d="M50 124c-4-56 20-86 46-86s50 30 46 86c-8-10-16-16-22-18-6 8-12 12-18 14-4-10-8-16-14-20-8 12-20 20-38 24z" fill="${H.shade}"/>`;
  }

  function hairFront(style, H) {
    const bang = `<path d="M52 118c-2-40 18-66 44-66s46 26 44 66c-6-16-14-28-22-34-4 12-10 22-18 28-2-12-6-22-12-30-6 16-20 28-36 36z" fill="${H.base}"/>`;
    const shine = `<path d="M66 82c8-14 22-22 38-22 10 0 18 4 24 10-12-2-28 0-40 8-8 5-14 10-18 16-2-4-3-8-4-12z" fill="${H.hi}" opacity=".72"/>`;
    let extra = '';
    if (style === 0) extra = `<path d="M58 92c-4-24 8-44 26-52-8 16-8 34 2 48-10 0-20 2-28 8z" fill="${H.base}"/><path d="M86 44c14-6 34 4 42 26-10-8-22-12-34-10-4-8-6-12-8-16z" fill="${H.base}"/>`;
    if (style === 1) extra = `<path d="M52 118c-2-42 18-66 44-66 24 0 42 20 44 56-12-6-18-16-22-28-6 12-16 20-28 24 2-8 2-14 0-20-8 16-22 28-38 34z" fill="${H.base}"/><path d="M46 126c4-12 2-24-2-34 8 2 14 10 16 22z" fill="${H.base}"/>`;
    if (style === 2) extra = `<path d="M56 112c4-32 20-54 44-58-14 16-22 38-22 64-8-4-15-6-22-6zM100 54c16 8 28 28 32 60-10-2-18-2-26 0 2-26-2-46-6-60z" fill="${H.shade}" opacity=".65"/>`;
    if (style === 3) extra = `<path d="M120 60c12 6 22 22 24 46-8-4-18-8-28-8 4-14 4-28 4-38z" fill="${H.base}"/><ellipse cx="146" cy="68" rx="9" ry="6" fill="${H.hi}" opacity=".8"/>`;
    if (style === 4) extra = `<path d="M60 92c2-12 6-22 12-30-4 14-4 30 2 44-6-4-10-8-14-14zM128 92c-2-12-6-22-12-30 4 14 4 30-2 44 6-4 10-8 14-14z" fill="${H.base}"/>`;
    if (style === 5) extra = `<path d="M58 104c6-28 20-48 42-52-10 14-16 34-16 56-10-2-18-2-26-4z" fill="${H.base}"/><circle cx="143" cy="100" r="6" fill="${H.hi}" opacity=".8"/>`;
    if (style === 6) extra = `<path d="M60 104c2-26 16-46 36-52-8 14-12 32-10 54-10-2-18-2-26-2zM118 80c8 12 12 28 12 46-6-10-12-18-20-24 4-8 6-16 8-22z" fill="${H.base}"/>`;
    return bang + extra + shine;
  }

  /* ── Лицо и плечи ── */
  function face(P, eye, style, mouth, uid) {
    const lash = '#2a1a22';
    const eyeL = `
      <ellipse cx="79" cy="132" rx="11" ry="12.5" fill="#fff"/>
      <ellipse cx="79" cy="133" rx="8.6" ry="10.6" fill="${eye}"/>
      <ellipse cx="79" cy="135" rx="7.2" ry="9" fill="url(#${uid}eye)"/>
      <ellipse cx="79" cy="134" rx="3.6" ry="5.4" fill="#1c1420"/>
      <circle cx="75.8" cy="128.4" r="3.2" fill="#fff"/><circle cx="82.2" cy="137" r="1.6" fill="#fff" opacity=".85"/>
      <path d="M67 128c3-8 10-12 18-11 5 .6 8 3 10 6" fill="none" stroke="${lash}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M70 143c5 3 12 3 17 0" fill="none" stroke="${lash}" stroke-width="2" stroke-linecap="round" opacity=".65"/>`;
    const eyeR = `
      <ellipse cx="113" cy="132" rx="11" ry="12.5" fill="#fff"/>
      <ellipse cx="113" cy="133" rx="8.6" ry="10.6" fill="${eye}"/>
      <ellipse cx="113" cy="135" rx="7.2" ry="9" fill="url(#${uid}eye)"/>
      <ellipse cx="113" cy="134" rx="3.6" ry="5.4" fill="#1c1420"/>
      <circle cx="109.8" cy="128.4" r="3.2" fill="#fff"/><circle cx="116.2" cy="137" r="1.6" fill="#fff" opacity=".85"/>
      <path d="M125 128c-3-8-10-12-18-11-5 .6-8 3-10 6" fill="none" stroke="${lash}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M122 143c-5 3-12 3-17 0" fill="none" stroke="${lash}" stroke-width="2" stroke-linecap="round" opacity=".65"/>`;
    const lashesColor = '#7a3a3a';
    let mouthSvg = `<path d="M89 154c4 4 10 4 14 0" fill="none" stroke="${lashesColor}" stroke-width="2.4" stroke-linecap="round"/>`;
    if (mouth === 1) mouthSvg = `<path d="M89 153c4 6 10 6 14 0z" fill="#b4485a" stroke="${lashesColor}" stroke-width="1.8" stroke-linejoin="round"/><path d="M92 158c2 2 6 2 8 0" stroke="#ff9aa6" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    else if (mouth === 2) mouthSvg = `<path d="M88 154c4-3 12-3 16 0" fill="none" stroke="${lashesColor}" stroke-width="2.4" stroke-linecap="round"/><path d="M90 157c3 2 9 2 12 0" stroke="${lashesColor}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>`;
    else if (mouth === 3) mouthSvg = `<path d="M92 152c2 4 6 4 8 0" fill="none" stroke="${lashesColor}" stroke-width="2.4" stroke-linecap="round"/><path d="M90 156c4 3 8 3 12 0" fill="none" stroke="${lashesColor}" stroke-width="2" stroke-linecap="round"/>`;
    const collar = style % 3 === 0
      ? `<path d="M72 186l24 18 24-18-6-8H78z" fill="#fff" opacity=".9"/><path d="M96 202l-7 16h14z" fill="${P.accent}"/>`
      : style % 3 === 1
        ? `<path d="M66 188c10 10 20 14 30 14s20-4 30-14l8 10c-12 14-24 18-38 18s-26-4-38-18z" fill="${P.outfitHi}"/><circle cx="96" cy="212" r="4.4" fill="${P.accent}"/>`
        : `<path d="M74 186c6 8 14 12 22 12s16-4 22-12l6 8c-8 10-18 16-28 16s-20-6-28-16z" fill="#f5ecdd"/><path d="M96 202l-4 22h8z" fill="${P.outfit}"/>`;
    return `
      <path d="M52 240c2-30 20-46 44-50 24 4 42 20 44 50z" fill="url(#${uid}body)"/>
      <path d="M52 240c2-26 16-42 36-48l8 12-10 36z" fill="${P.outfitHi}" opacity=".55"/>
      <path d="M86 174h20v18c-4 6-16 6-20 0z" fill="${P.skinShade}"/>
      ${collar}
      <path d="M63 120c0-28 14-46 33-46s33 18 33 46c0 26-13 46-33 52-20-6-33-26-33-52z" fill="${P.skin}"/>
      <path d="M63 132c2 20 12 36 26 42-16-2-28-18-30-42z" fill="${P.skinShade}" opacity=".55"/>
      <ellipse cx="70" cy="146" rx="6" ry="3.4" fill="#ff9aa2" opacity=".45"/><ellipse cx="122" cy="146" rx="6" ry="3.4" fill="#ff9aa2" opacity=".45"/>
      ${eyeL}${eyeR}
      <path d="M72 116c4-3 9-4 14-2M120 116c-4-3-9-4-14-2" stroke="${lash}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M97 140l-1.8 3.2h3.4z" fill="${P.skinShade}"/>
      ${mouthSvg}
    `;
  }

  /* ── Кузя-тиби в углу ── */
  function kuziaMini(P, flip) {
    const scarf = P.accent;
    return `<g transform="translate(${flip ? 164 : 28} 208) scale(${flip ? -0.74 : 0.74})" opacity=".98">
      <ellipse cx="0" cy="30" rx="30" ry="7" fill="#000" opacity=".25"/>
      <path d="M-26-6L-30-30-12-20zM26-6L30-30 12-20z" fill="#8b9491"/><path d="M-23-10-25-23-15-17zM23-10 25-23 15-17z" fill="#d3a3a3"/>
      <path d="M-27 0c0-17 12-28 27-28S27-17 27 0 15 25 0 25-27 17-27 0z" fill="#9aa29f"/>
      <path d="M-23 3c-8 0-13 3-15 8 7 1 13-1 18-5zM23 3c8 0 13 3 15 8-7 1-13-1-18-5z" fill="#e3e6e0"/>
      <ellipse cx="-10" cy="-4" rx="6.4" ry="7" fill="#a7dce2"/><ellipse cx="10" cy="-4" rx="6.4" ry="7" fill="#a6d784"/>
      <ellipse cx="-10" cy="-4" rx="1.8" ry="4.6" fill="#152b31"/><ellipse cx="10" cy="-4" rx="1.8" ry="4.6" fill="#1d3418"/>
      <circle cx="-11.6" cy="-6.4" r="1.6" fill="#fff"/><circle cx="8.4" cy="-6.4" r="1.6" fill="#fff"/>
      <path d="M-3 4c2-2 4-2 6 0l-3 3z" fill="#c9868e"/>
      <path d="M0 7v3M-5 11c3 2 7 2 10 0" stroke="#394444" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M-13 9c-7 0-12-1-16-3M13 9c7 0 12-1 16-3" stroke="#eef0e9" stroke-width="1.2" stroke-linecap="round" opacity=".85"/>
      <path d="M-24 21c14 6 34 6 48 0l3 8c-18 7-36 7-54 0z" fill="${scarf}"/><path d="M-22 24c14 5 30 5 44 0" stroke="#fff" stroke-width="1.3" fill="none" opacity=".5"/>
    </g>`;
  }

  /* ── Предметы-эмблемы ── */
  const PROP_SVG = {
    clock: (a, h) => `<circle r="12" fill="none" stroke="${h}" stroke-width="2.6"/><path d="M0-7V0l5 3" stroke="${h}" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M-5-16h10M0-16v3" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/><circle r="1.6" fill="${a}"/>`,
    letter: (a, h) => `<rect x="-13" y="-9" width="26" height="18" rx="2.4" fill="none" stroke="${h}" stroke-width="2.4"/><path d="M-13-8 0 2 13-8" fill="none" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="0" cy="5" r="2.4" fill="${a}"/>`,
    key: (a, h) => `<circle cx="-8" cy="-6" r="6" fill="none" stroke="${h}" stroke-width="2.6"/><path d="M-3.5-1.5 10 12M5 7l4-4M8 10l3-3" stroke="${h}" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="-8" cy="-6" r="1.8" fill="${a}"/>`,
    magnifier: (a, h) => `<circle cx="-4" cy="-4" r="9" fill="none" stroke="${h}" stroke-width="2.8"/><path d="M3 3 12 12" stroke="${a}" stroke-width="3.4" stroke-linecap="round"/><path d="M-8-7c1.5-2 4-2.5 6-2" stroke="${a}" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    teacup: (a, h) => `<path d="M-13-3h22v7c0 6-5 10-11 10S-13 10-13 4z" fill="none" stroke="${h}" stroke-width="2.5"/><path d="M9 1c6 0 7 8 0 9" fill="none" stroke="${h}" stroke-width="2.4"/><path d="M-15 16h28" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/><path d="M-5-8c-2-2 2-4 0-6M3-8c-2-2 2-4 0-6" stroke="${a}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/>`,
    book: (a, h) => `<path d="M0-11c-5-3-11-3-15-1v20c4-2 10-2 15 1 5-3 11-3 15-1V-12c-4-2-10-2-15 1z" fill="none" stroke="${h}" stroke-width="2.5" stroke-linejoin="round"/><path d="M0-11v20" stroke="${h}" stroke-width="2"/><path d="M-11-6c3-1 5-1 8 0M-11 0c3-1 5-1 8 0M3-6c3-1 5-1 8 0M3 0c3-1 5-1 8 0" stroke="${a}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`,
    moon: (a, h) => `<path d="M5-14c-8 2-13 9-11 17 2 7 9 11 16 9-8-2-12-9-10-16 1-4 3-7 5-10z" fill="${h}"/><path d="M9-9l1.6 4 4 1.6-4 1.6L9 2 7.4-2 3.4-3.6l4-1.6z" fill="${a}"/>`,
    snow: (a, h) => `<g stroke="${h}" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M0-15V15M-13-7.5 13 7.5M-13 7.5 13-7.5"/><path d="M0-15l-4 4M0-15l4 4M0 15l-4-4M0 15l4-4M-13-7.5l5 1M-13-7.5l1-5M13 7.5l-5-1M13 7.5l-1 5M-13 7.5l1 5M-13 7.5l-5-1M13-7.5l-1-5M13-7.5l5 1"/></g><circle r="3" fill="${a}"/>`,
    ring: (a, h) => `<circle cx="0" cy="5" r="9" fill="none" stroke="${h}" stroke-width="3"/><path d="M-7-4-4-11 0-15 4-11 7-4 0 2z" fill="${a}" stroke="${h}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-4-11 0-7l4-4" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/>`,
    lamp: (a, h) => `<path d="M-10-13h20l6 13H-16z" fill="none" stroke="${h}" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 0v10M-8 15h16M-4 12h8" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/><path d="M-20-16l3 3M20-16l-3 3M0-19v4" stroke="${a}" stroke-width="2" stroke-linecap="round"/>`,
    hat: (a, h) => `<path d="M-11 3c0-13 3-20 11-20S11-10 11 3z" fill="none" stroke="${h}" stroke-width="2.5"/><path d="M-19 4c8 4 30 4 38 0 2 4-4 8-19 8S-21 8-19 4z" fill="${h}"/><path d="M-11 1h22" stroke="${a}" stroke-width="3"/>`,
    bell: (a, h) => `<path d="M-12 8c3-2 4-6 4-11 0-6 3-10 8-10s8 4 8 10c0 5 1 9 4 11z" fill="none" stroke="${h}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="12" r="2.8" fill="${a}"/><path d="M0-16v3" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/>`,
    mirror: (a, h) => `<ellipse cx="0" cy="-3" rx="9" ry="12" fill="none" stroke="${h}" stroke-width="2.6"/><path d="M0 9v8M-4 17h8" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/><path d="M-4-8c1-3 4-4 6-3" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"/>`,
    flower: (a, h) => `<g fill="${a}" stroke="${h}" stroke-width="1.6"><ellipse cx="0" cy="-9" rx="4.4" ry="7"/><ellipse cx="9" cy="-3" rx="4.4" ry="7" transform="rotate(72 9 -3)"/><ellipse cx="6" cy="8" rx="4.4" ry="7" transform="rotate(144 6 8)"/><ellipse cx="-6" cy="8" rx="4.4" ry="7" transform="rotate(-144 -6 8)"/><ellipse cx="-9" cy="-3" rx="4.4" ry="7" transform="rotate(-72 -9 -3)"/></g><circle r="4" fill="${h}"/>`,
    cat: (a, h) => `<path d="M-12-3-14-14-5-9zM12-3 14-14 5-9z" fill="${h}"/><path d="M-13 0c0-8 6-13 13-13S13-8 13 0 7 12 0 12-13 8-13 0z" fill="none" stroke="${h}" stroke-width="2.4"/><circle cx="-5" cy="-1" r="1.7" fill="${a}"/><circle cx="5" cy="-1" r="1.7" fill="${a}"/><path d="M-2 4 0 6l2-2M0 6v3M-11 3l-5-1M11 3l5-1" stroke="${a}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    feather: (a, h) => `<path d="M-11 12C-7 0 2-10 13-14 10-2 2 8-9 13z" fill="none" stroke="${h}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-11 12 9-10M-5 5l6 1M0 0l6 1M-8 8l-1-5M-2 2l-1-5" stroke="${a}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`,
    mask: (a, h) => `<path d="M-15-4c0-6 7-9 15-9s15 3 15 9c0 6-5 8-10 6-2-1-3-3-5-3s-3 2-5 3c-5 2-10 0-10-6z" fill="none" stroke="${h}" stroke-width="2.4"/><ellipse cx="-7" cy="-4" rx="3.6" ry="2.4" fill="${a}"/><ellipse cx="7" cy="-4" rx="3.6" ry="2.4" fill="${a}"/><path d="M0 2v5M-4 9h8" stroke="${a}" stroke-width="2" stroke-linecap="round"/>`,
    note: (a, h) => `<path d="M-3 8V-11l13-3v17" fill="none" stroke="${h}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="-8" cy="9" rx="6" ry="4.4" fill="${h}"/><ellipse cx="8" cy="5" rx="6" ry="4.4" fill="${a}"/>`,
    bottle: (a, h) => `<path d="M-4-14h8v5l5 7v11h-18V-2l5-7z" fill="none" stroke="${h}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-8 5h16" stroke="${a}" stroke-width="2.4"/><circle cx="-2" cy="9" r="1.6" fill="${a}"/><circle cx="3" cy="11" r="1.2" fill="${a}"/><rect x="-6" y="-17" width="12" height="4" rx="1.4" fill="${a}"/>`,
    case: (a, h) => `<rect x="-15" y="-7" width="30" height="17" rx="3" fill="none" stroke="${h}" stroke-width="2.4"/><path d="M-15 0h30M-3 0h6" stroke="${a}" stroke-width="2.4"/><path d="M-9-7v17M9-7v17" stroke="${h}" stroke-width="1.6" opacity=".5"/>`,
    ribbon: (a, h) => `<path d="M0 0c-7-9-17-9-17-2s10 8 17 2zM0 0c7-9 17-9 17-2S7 8 0 0z" fill="${h}" stroke="${a}" stroke-width="1.8"/><path d="M-2 3c-3 5-8 6-11 10M2 3c3 5 8 6 11 10" fill="none" stroke="${h}" stroke-width="2.6" stroke-linecap="round"/><circle r="3" fill="${a}"/>`,
  };

  const PROP_RULES = [
    [/час|полуноч|будильник|минут/i, 'clock'],
    [/письм|записк|почт|конверт|послан|без подписи/i, 'letter'],
    [/ключ|замок|двер|клетк/i, 'key'],
    [/луп|след|сыщик|поиск|тайна|секрет|загадк/i, 'magnifier'],
    [/чай|самовар|пирог|кухн|уют|ватрушк|фарфор/i, 'teacup'],
    [/книг|библиот|роман|пересказ|дневник|бумаг|рукопис|рецепт/i, 'book'],
    [/лун|ночь|ночн|тень|окн|сумерк/i, 'moon'],
    [/кольц|брош|медальон|украш|ожерел|перст/i, 'ring'],
    [/ламп|свет|фонар|свеч|зар|рассвет/i, 'lamp'],
    [/шляп|плащ|незнаком|гость|постоял/i, 'hat'],
    [/колокол|звон|бубен/i, 'bell'],
    [/зеркал|портрет|рам|отраж/i, 'mirror'],
    [/цвет|сирен|ваз|букет|сад|весн/i, 'flower'],
    [/кот|кошк|кузя|фарфоров/i, 'cat'],
    [/перо|птиц|галк|ворон|письмен/i, 'feather'],
    [/маск|бал|карнавал|маскарад/i, 'mask'],
    [/музык|песн|нот|роял|граммофон/i, 'note'],
    [/зель|аптек|яд|склян|лекарств|яд/i, 'bottle'],
    [/портсигар|табак|шкатул|ящик/i, 'case'],
    [/шарф|лент|бант|ткань|плать/i, 'ribbon'],
    [/снег|зим|мороз|новогод/i, 'snow'],
  ];
  const PROP_LIST = Object.keys(PROP_SVG);

  function pickProp(level, seed) {
    const text = `${level.title || ''} ${level.tagline || ''} ${level.desc || ''}`;
    for (let i = 0; i < PROP_RULES.length; i += 1) {
      if (PROP_RULES[i][0].test(text)) return PROP_RULES[i][1];
    }
    return PROP_LIST[seed % PROP_LIST.length];
  }

  function levelArt(level) {
    if (!level) return '';
    const id = Number(level.id) || 1;
    const text = `${level.title || ''}|${level.tagline || ''}|${level.desc || ''}`;
    const seed = (Math.imul(id, 2654435761) ^ hashStr(text)) >>> 0;
    const rng = rngFor(seed);
    const P = PALETTES[(seed + id) % PALETTES.length];
    const H = HAIRS[(Math.floor(seed / 7) + id * 3) % HAIRS.length];
    const eye = EYES[(Math.floor(seed / 11) + id) % EYES.length];
    const hairStyle = (Math.floor(seed / 13) + id) % 7;
    const mouth = (Math.floor(seed / 17) + id) % 4;
    const bgKind = (Math.floor(seed / 19) + id) % 4;
    const flip = ((seed >>> 3) + id) % 2 === 0;
    const propKind = pickProp(level, Math.floor(seed / 23));
    const eyeL = EYES[(seed + 3) % EYES.length];
    const propX = flip ? 42 : 150;
    const propY = 44;
    const propRot = N(-12 + rng() * 24);
    const tilt = N(-5 + rng() * 10);
    const uid = `la${id}`;

    const svg = `<svg class="level-art-svg" viewBox="0 0 192 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" data-art="${id}">
  <defs>
    <linearGradient id="${uid}bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${P.sky[0]}"/><stop offset=".58" stop-color="${P.sky[1]}"/><stop offset="1" stop-color="${P.sky[2]}"/>
    </linearGradient>
    <radialGradient id="${uid}glow" cx=".72" cy=".2" r=".85">
      <stop offset="0" stop-color="${P.glow}" stop-opacity=".55"/><stop offset=".55" stop-color="${P.glow}" stop-opacity=".12"/><stop offset="1" stop-color="${P.sky[2]}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${uid}hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${H.hi}"/><stop offset=".35" stop-color="${H.base}"/><stop offset="1" stop-color="${H.shade}"/>
    </linearGradient>
    <linearGradient id="${uid}eye" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${eye}"/><stop offset=".55" stop-color="${eye}"/><stop offset="1" stop-color="#fff" stop-opacity=".85"/>
    </linearGradient>
    <linearGradient id="${uid}body" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${P.outfitHi}"/><stop offset="1" stop-color="${P.outfit}"/>
    </linearGradient>
    <linearGradient id="${uid}vig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05070b" stop-opacity=".62"/>
    </linearGradient>
    <clipPath id="${uid}clip"><rect width="192" height="240" rx="0"/></clipPath>
    <pattern id="${uid}dots" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(${N(18 + rng() * 30)})">
      <circle cx="2" cy="2" r="1" fill="${P.glow}" opacity=".3"/>
    </pattern>
  </defs>
  <g clip-path="url(#${uid}clip)">
    <rect width="192" height="240" fill="url(#${uid}bg)"/>
    <rect width="192" height="240" fill="url(#${uid}dots)" opacity=".55"/>
    ${bgPattern(bgKind, P, uid, rng)}
    <rect width="192" height="240" fill="url(#${uid}glow)"/>
    ${stars(rng, 16 + (id % 9), P.glow, P.accent)}
    <g opacity=".22" fill="none" stroke="${P.glow}" stroke-width="1.2">
      <circle cx="96" cy="126" r="${N(70 + rng() * 16)}"/><circle cx="96" cy="126" r="${N(84 + rng() * 18)}" stroke-dasharray="3 7"/>
    </g>
    <g transform="rotate(${tilt} 96 150)">
      ${hairBack(hairStyle, H)}
      ${face(P, eye, hairStyle, mouth, uid)}
      ${hairFront(hairStyle, H)}
      <path d="M58 116c2-36 18-60 38-62" fill="none" stroke="${H.hi}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
    </g>
    <rect width="192" height="240" fill="url(#${uid}vig)"/>
    ${kuziaMini(P, flip)}
    <g transform="translate(${propX} ${propY}) rotate(${propRot})">
      <circle r="24" fill="${P.sky[2]}" opacity=".6"/>
      <circle r="24" fill="none" stroke="${P.accent}" stroke-width="1.6" opacity=".85"/>
      <circle r="20.5" fill="none" stroke="${P.glow}" stroke-width="1" stroke-dasharray="2 4" opacity=".6"/>
      <g transform="scale(1.05)">${(PROP_SVG[propKind] || PROP_SVG.key)(P.accent, '#fff6e6')}</g>
    </g>
    <g opacity=".9">
      <path d="M12 14c5 0 9-4 9-9 0 5 4 9 9 9-5 0-9 4-9 9 0-5-4-9-9-9z" fill="${P.accent}" opacity=".75"/>
      <path d="M172 198c3.4 0 6-2.6 6-6 0 3.4 2.6 6 6 6-3.4 0-6 2.6-6 6 0-3.4-2.6-6-6-6z" fill="${P.glow}" opacity=".6"/>
    </g>
  </g>
</svg>`;
    return svg;
  }

  window.levelArt = levelArt;
})();
