/* Граф Аверин · Уютные дела — логика игры */
(function () {
  'use strict';

  const LEVELS = window.LEVELS || [];
  const PARTS = window.PARTS || {};
  const CAT_FULL = window.CAT_FULL || '';
  const CAT_AVATAR = window.CAT_AVATAR || '';
  const ROOMS = window.ROOMS || {};
  const iconSvg = (name) => (window.iconSvg ? window.iconSvg(name) : '');
  const SAVE_KEY = 'grafin-tidy-v2';
  const TOTAL_ITEMS = LEVELS.reduce((sum, l) => sum + l.items.length, 0);
  const STARS_MAX = LEVELS.length * 3;
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_STANDALONE = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  /* ─────────────── Telegram Mini App ─────────────── */

  const tgApp = () => (window.Telegram && window.Telegram.WebApp) || null;
  const isTg = () => {
    const t = tgApp();
    return !!(t && t.initData !== undefined && (t.initData || (t.platform && t.platform !== 'unknown')));
  };
  function tgHaptic(kind) {
    if (!isTg()) return;
    const t = tgApp();
    const h = t && t.HapticFeedback;
    if (!h) return;
    try {
      if (kind === 'success' || kind === 'error' || kind === 'warning') h.notificationOccurred(kind);
      else if (kind === 'selection') h.selectionChanged();
      else h.impactOccurred(kind);
    } catch (err) { /* старые версии Telegram */ }
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  /* ─────────────── Иконки интерфейса ─────────────── */

  const line = (paths) => `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
  const solid = (paths) => `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">${paths}</svg>`;

  const UI = {
    soundOn: line('<path d="M4 9.2v5.6h3.6L13 18.6V5.4L7.6 9.2H4z" fill="currentColor" stroke="none"/><path d="M16.2 8.8a4.6 4.6 0 0 1 0 6.4M18.9 6.2a8.3 8.3 0 0 1 0 11.6"/>'),
    soundOff: line('<path d="M4 9.2v5.6h3.6L13 18.6V5.4L7.6 9.2H4z" fill="currentColor" stroke="none"/><path d="m16.5 9.2 5 5.6m0-5.6-5 5.6"/>'),
    check: line('<path d="m5 12.6 4.4 4.4L19.2 7.2"/>'),
    close: line('<path d="M6.2 6.2l11.6 11.6M17.8 6.2 6.2 17.8"/>'),
    arrowLeft: line('<path d="M19 12H5m0 0 6-6m-6 6 6 6"/>'),
    arrowRight: line('<path d="M5 12h14m0 0-6-6m6 6-6 6"/>'),
    lock: line('<rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/><circle cx="12" cy="15.4" r="1.15" fill="currentColor" stroke="none"/>'),
    search: line('<circle cx="10.6" cy="10.6" r="6.1"/><path d="m15.2 15.2 5 5"/>'),
    hint: line('<path d="M9.2 18.2h5.6M10.2 21h3.6"/><path d="M8.4 14.6a5.8 5.8 0 1 1 7.2 0c-.9.8-1.5 1.7-1.6 2.6h-4c-.1-.9-.7-1.8-1.6-2.6z"/>'),
    sparkle: solid('<path d="M11 2.6c.65 4.4 2.2 5.95 6.6 6.6-4.4.65-5.95 2.2-6.6 6.6-.65-4.4-2.2-5.95-6.6-6.6 4.4-.65 5.95-2.2 6.6-6.6z"/><path d="M18.3 14.6c.32 1.9 1.02 2.6 2.9 2.9-1.88.32-2.58 1.02-2.9 2.9-.32-1.88-1.02-2.58-2.9-2.9 1.88-.3 2.58-1 2.9-2.9z"/>'),
    book: line('<path d="M4 5.4c2.7-1 5.4-1 8 .7 2.6-1.7 5.3-1.7 8-.7v13.2c-2.7-1-5.4-1-8 .7-2.6-1.7-5.3-1.7-8-.7V5.4z"/><path d="M12 6.1v13.2"/>'),
    box: line('<path d="M3.6 8 12 3.8 20.4 8v8L12 20.2 3.6 16V8z"/><path d="M3.6 8 12 12.2 20.4 8M12 12.2v8"/><path d="m7.8 5.9 8.4 4.2"/>'),
    paw: solid('<circle cx="5.8" cy="10.2" r="1.8"/><circle cx="9.8" cy="6.4" r="1.8"/><circle cx="14.2" cy="6.4" r="1.8"/><circle cx="18.2" cy="10.2" r="1.8"/><path d="M12 11c-2.5 0-5 2.3-5 4.8 0 1.8 1.5 2.5 3 2.5 1.1 0 1.4-.45 2-.45s.9.45 2 .45c1.5 0 3-.7 3-2.5 0-2.5-2.5-4.8-5-4.8z"/>'),
    scales: line('<path d="M12 3.2v17.6M7 20.8h10M5 7.2h14"/><path d="m5 7.2-3 6.1a3.1 3.1 0 0 0 6 0l-3-6.1zM19 7.2l-3 6.1a3.1 3.1 0 0 0 6 0l-3-6.1z"/><circle cx="12" cy="4.6" r="1" fill="currentColor" stroke="none"/>'),
    replay: line('<path d="M4 4.2v5.6h5.6"/><path d="M4.9 9.8a7.8 7.8 0 1 1 1.3 6.5"/>'),
    alert: line('<path d="M12 4 3.2 20h17.6L12 4z"/><path d="M12 10v4.2"/><circle cx="12" cy="17" r=".95" fill="currentColor" stroke="none"/>'),
    info: line('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.2"/><circle cx="12" cy="7.6" r=".95" fill="currentColor" stroke="none"/>'),
    home: line('<path d="M4 11.2 12 4.4l8 6.8"/><path d="M6.2 9.8v9.6h11.6V9.8"/><path d="M10 19.4v-5.2h4v5.2"/>'),
  };

  function svgClass(svg, cls) {
    if (!svg) return '';
    if (/<svg[^>]*\bclass="/.test(svg)) {
      return svg.replace(/<svg([^>]*?)\bclass="/, `<svg$1class="${cls} `);
    }
    return svg.replace('<svg', `<svg class="${cls}"`);
  }

  const STAR_PATH = 'M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.45 6.19 20.5 7.3 14.03 2.6 9.45l6.5-.95L12 2.6z';
  function starSvg(on, extra = '', style = '') {
    return `<svg class="star${on ? ' is-on' : ''}${extra ? ' ' + extra : ''}" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"${style ? ` style="${style}"` : ''}><path d="${STAR_PATH}"/></svg>`;
  }

  /* ─────────────── Состояние и сохранение ─────────────── */

  function freshState() {
    return { sound: true, results: {}, secrets: {}, attempts: {}, ts: 0 };
  }
  function freshAttempt() {
    return { placed: [], errors: 0, hints: 0, kuzia: 0 };
  }

  function sanitizeState(d) {
    const base = freshState();
    if (!d || typeof d !== 'object') return base;
    base.ts = Math.max(0, Number(d.ts) || 0);
    base.sound = d.sound !== false;
      if (d.results && typeof d.results === 'object') {
        LEVELS.forEach((L) => {
          const r = d.results[L.id];
          if (!r) return;
          const dd = r.deduction && typeof r.deduction === 'object' ? r.deduction : {};
          base.results[L.id] = {
            stars: Math.min(3, Math.max(1, Math.floor(Number(r.stars)) || 1)),
            errors: Math.max(0, Math.floor(Number(r.errors)) || 0),
            hints: Math.max(0, Math.min(3, Math.floor(Number(r.hints)) || 0)),
            kuzia: r.kuzia ? 1 : 0,
            completedAt: Number(r.completedAt) || Date.now(),
            deduction: {
              choice: Number.isInteger(dd.choice) ? dd.choice : null,
              attempts: Math.max(0, Math.floor(Number(dd.attempts)) || 0),
              correct: !!dd.correct,
            },
          };
        });
      }
      if (d.secrets && typeof d.secrets === 'object') {
        LEVELS.forEach((L) => { if (d.secrets[L.id]) base.secrets[L.id] = true; });
      }
      if (d.attempts && typeof d.attempts === 'object') {
        LEVELS.forEach((L) => {
          const a = d.attempts[L.id];
          if (!a) return;
          const valid = new Set(L.items.map((it) => it.id));
          const placed = Array.isArray(a.placed) ? [...new Set(a.placed.filter((id) => valid.has(id)))] : [];
          base.attempts[L.id] = {
            placed,
            errors: Math.max(0, Math.floor(Number(a.errors)) || 0),
            hints: Math.max(0, Math.min(3, Math.floor(Number(a.hints)) || 0)),
            kuzia: a.kuzia ? 1 : 0,
          };
        });
      }
    return base;
  }

  function loadState() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (err) { /* localStorage недоступен — играем без сохранения */ }
    return sanitizeState(d);
  }

  let state = loadState();
  function save() {
    state.ts = Date.now();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (err) { /* ignore */ }
    scheduleTgCloudSave();
  }

  /* ─────────────── Облачное сохранение Telegram ─────────────── */

  const TG_CHUNK = 3800;
  let tgCloudReady = false;
  let tgCloudBusy = false;
  let tgCloudQueued = false;
  let tgCloudTimer = 0;

  function scheduleTgCloudSave() {
    if (!isTg() || !tgCloudReady) return;
    clearTimeout(tgCloudTimer);
    tgCloudTimer = setTimeout(tgCloudSave, 600);
  }

  function tgCloudSave() {
    const t = tgApp();
    if (!tgCloudReady || !isTg() || !t || !t.CloudStorage || tgCloudBusy) {
      if (tgCloudBusy) tgCloudQueued = true;
      return;
    }
    const raw = JSON.stringify(state);
    const chunks = raw.match(new RegExp('[\\s\\S]{1,' + TG_CHUNK + '}', 'g')) || [];
    const items = chunks.map((chunk, i) => ['gt_state_' + i, chunk]);
    items.push(['gt_state_n', String(chunks.length)]);
    let left = items.length;
    tgCloudBusy = true;
    items.forEach(([key, value]) => {
      try {
        t.CloudStorage.setItem(key, value, () => {
          left -= 1;
          if (left > 0) return;
          tgCloudBusy = false;
          if (tgCloudQueued) { tgCloudQueued = false; tgCloudSave(); }
        });
      } catch (err) {
        left -= 1;
        if (left === 0) tgCloudBusy = false;
      }
    });
  }

  function tgCloudLoad(done) {
    const t = tgApp();
    if (!isTg() || !t || !t.CloudStorage) { done(null); return; }
    try {
      t.CloudStorage.getItem('gt_state_n', (err, nVal) => {
        if (err || !nVal) { done(null); return; }
        const n = Math.max(0, Math.min(128, parseInt(nVal, 10) || 0));
        if (!n) { done(null); return; }
        const keys = Array.from({ length: n }, (_, i) => 'gt_state_' + i);
        t.CloudStorage.getItems(keys, (err2, vals) => {
          if (err2 || !vals) { done(null); return; }
          let raw = '';
          for (let i = 0; i < n; i += 1) {
            const chunk = vals['gt_state_' + i];
            if (typeof chunk !== 'string') { done(null); return; }
            raw += chunk;
          }
          try { done(JSON.parse(raw)); } catch (e) { done(null); }
        });
      });
    } catch (err) { done(null); }
  }

  function tgInit() {
    if (!isTg()) return;
    const t = tgApp();
    try {
      t.ready();
      t.expand();
      if (typeof t.setHeaderColor === 'function') t.setHeaderColor('#111a19');
      if (typeof t.setBackgroundColor === 'function') t.setBackgroundColor('#111817');
      if (typeof t.disableVerticalSwipes === 'function') t.disableVerticalSwipes();
      if (t.BackButton && typeof t.BackButton.onClick === 'function') t.BackButton.onClick(onTgBack);
    } catch (err) { /* старые версии Telegram */ }
  }

  function onTgBack() {
    if (modal) { closeModal(); return; }
    if (currentRoute.name !== 'home') {
      location.hash = '#home';
      return;
    }
    syncTgBack();
  }

  function syncTgBack() {
    if (!isTg()) return;
    const t = tgApp();
    if (!t || !t.BackButton || typeof t.BackButton.show !== 'function') return;
    try {
      const show = !!modal || currentRoute.name !== 'home';
      if (show) t.BackButton.show(); else t.BackButton.hide();
    } catch (err) { /* ignore */ }
  }

  const isClosed = (id) => !!(state.results[id] && state.results[id].deduction && state.results[id].deduction.correct);
  function isUnlocked(level) {
    if (level.id === 1) return true;
    return isClosed(level.id - 1);
  }
  const secretsFoundCount = () => LEVELS.filter((L) => state.secrets[L.id]).length;
  const closedCount = () => LEVELS.filter((L) => isClosed(L.id)).length;
  const starsTotal = () => LEVELS.reduce((sum, L) => sum + (state.results[L.id] ? state.results[L.id].stars : 0), 0);
  const starsFor = (attempt) => {
    const penalty = (attempt.errors || 0) + (attempt.hints || 0);
    return penalty <= 1 ? 3 : penalty <= 4 ? 2 : 1;
  };

  /* ─────────────── Звук ─────────────── */

  let actx = null;
  function getAudio() {
    if (!state.sound) return null;
    try {
      if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        actx = new AC();
      }
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (err) { return null; }
  }
  function note(freq, at = 0, dur = 0.12, type = 'sine', vol = 0.05, freqEnd = null) {
    const c = getAudio();
    if (!c) return;
    try {
      const t0 = c.currentTime + at;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t0);
      if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.03);
    } catch (err) { /* ignore */ }
  }
  const sfx = {
    click() { note(520, 0, 0.05, 'triangle', 0.028); tgHaptic('selection'); },
    select() { note(660, 0, 0.07, 'sine', 0.034); note(880, 0.055, 0.08, 'sine', 0.028); tgHaptic('light'); },
    place() { note(523, 0, 0.1, 'triangle', 0.05); note(784, 0.06, 0.14, 'triangle', 0.042); tgHaptic('medium'); },
    boxDone() { [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.075, 0.16, 'triangle', 0.052)); tgHaptic('success'); },
    error() { note(196, 0, 0.2, 'sawtooth', 0.028, 130); note(147, 0.02, 0.22, 'triangle', 0.032, 110); tgHaptic('error'); },
    hint() { [880, 1175, 1568].forEach((f, i) => note(f, i * 0.07, 0.16, 'sine', 0.038)); tgHaptic('soft'); },
    sniff() { note(320, 0, 0.11, 'sine', 0.05, 520); note(420, 0.12, 0.09, 'sine', 0.042, 620); note(360, 0.22, 0.14, 'sine', 0.04, 560); tgHaptic('soft'); },
    secret() { [784, 988, 1175, 1568, 1976].forEach((f, i) => note(f, i * 0.085, 0.22, 'sine', 0.042)); tgHaptic('light'); },
    complete() {
      [392, 523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.24, 'triangle', 0.05));
      [523, 659, 784].forEach((f) => note(f, 0.62, 0.55, 'sine', 0.03));
      tgHaptic('success');
    },
    win() {
      [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.1, 0.22, 'triangle', 0.048));
      [523, 659, 784, 1047].forEach((f) => note(f, 0.46, 0.6, 'sine', 0.03));
      tgHaptic('success');
    },
  };

  /* ─────────────── Тосты ─────────────── */

  function clearToasts() {
    const root = document.getElementById('toast-root');
    if (root) root.innerHTML = '';
  }

  function toast(msg, kind = '') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    while (root.children.length >= 3) root.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast' + (kind ? ' is-' + kind : '');
    const ico = kind === 'bad' ? UI.alert : kind === 'good' ? UI.check : UI.info;
    el.innerHTML = `${svgClass(ico, 'toast-ico')}<span>${msg}</span>`;
    root.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-show'));
    setTimeout(() => {
      el.classList.remove('is-show');
      setTimeout(() => el.remove(), 280);
    }, 3300);
  }

  /* ─────────────── Модальные окна ─────────────── */

  let modal = null;
  let modalCloseTimer = 0;
  let drag = null;
  let selectedId = null;
  let play = null;
  let currentRoute = { name: 'home' };

  function clearModalDOM() {
    clearTimeout(modalCloseTimer);
    modal = null;
    const root = document.getElementById('modal-root');
    if (root) { root.innerHTML = ''; root.classList.remove('is-open'); }
    document.body.classList.remove('modal-open');
  }

  function closeModal(immediate = false) {
    if (!modal) return;
    const m = modal;
    modal = null;
    const root = document.getElementById('modal-root');
    m.backdrop.classList.remove('is-visible');
    const finish = () => {
      if (modal) return;
      clearTimeout(modalCloseTimer);
      if (root) { root.innerHTML = ''; root.classList.remove('is-open'); }
      document.body.classList.remove('modal-open');
      const pf = m.prevFocus;
      if (pf && pf.isConnected && typeof pf.focus === 'function') {
        try { pf.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
      }
      if (typeof m.onClose === 'function') m.onClose();
      syncTgBack();
    };
    if (immediate) finish();
    else modalCloseTimer = setTimeout(finish, 215);
  }

  function openModal(inner, opts = {}) {
    const had = !!modal;
    const prevFocus = had ? modal.prevFocus : document.activeElement;
    clearModalDOM();
    const root = document.getElementById('modal-root');
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `<div class="modal${opts.className ? ' ' + opts.className : ''}" role="dialog" aria-modal="true" tabindex="-1"${opts.labelledBy ? ` aria-labelledby="${opts.labelledBy}"` : ''}>${inner}</div>`;
    root.appendChild(wrap);
    root.classList.add('is-open');
    document.body.classList.add('modal-open');
    const dialog = wrap.firstElementChild;
    modal = {
      backdrop: wrap,
      dialog,
      prevFocus,
      dismissible: opts.dismissible !== false,
      onClose: typeof opts.onClose === 'function' ? opts.onClose : null,
    };
    const show = () => { if (modal && modal.backdrop === wrap) wrap.classList.add('is-visible'); };
    if (had || opts.instant) show();
    else { void wrap.offsetWidth; requestAnimationFrame(show); }
    requestAnimationFrame(() => {
      if (!modal || modal.backdrop !== wrap) return;
      const af = dialog.querySelector('[data-autofocus]');
      try { (af || dialog).focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    });
    syncTgBack();
  }

  function trapFocus(e) {
    if (!modal) return;
    const focusables = $$('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])', modal.dialog)
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) { e.preventDefault(); modal.dialog.focus(); return; }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || active === modal.dialog || !modal.dialog.contains(active)) { e.preventDefault(); last.focus(); }
    } else if (active === last) { e.preventDefault(); first.focus(); }
  }

  /* ─────────────── Модалки: находка, памятка, сброс ─────────────── */

  function openLore(level, onClose) {
    const s = level.secret;
    const html = `
      <div class="modal-head">
        <span class="modal-kicker">Находка Кузи · Дело № ${level.id}</span>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="lore-modal">
        <div class="lore-big-star" aria-hidden="true">${UI.sparkle}</div>
        <h2 id="lore-title">${s.title}</h2>
        <p>${s.text}</p>
        <cite>${s.source}</cite>
        <div class="modal-actions">
          <button class="btn btn-primary" type="button" data-action="close-modal" data-autofocus>Запомнить</button>
        </div>
      </div>`;
    openModal(html, { labelledBy: 'lore-title', onClose });
  }

  function openHelp() {
    const steps = [
      ['Найдите предметы', 'В комнате спрятаны 16 вещей: они перемешаны с мебелью, книгами и чашками. Присматривайтесь к столам, полкам и тёмным углам.'],
      ['Разложите по коробкам', 'Нажмите на предмет, затем на подходящую коробку — или перетащите его мышью. Ошиблись коробкой? Мы подскажем правильную категорию.'],
      ['Зовите Кузю', 'Раз за попытку демон обнюхает комнату и подсветит один предмет бесплатно. Кнопка «Подсказка» работает трижды, но каждая подсказка влияет на звёзды.'],
      ['Ищите тайники', 'В каждой комнате мерцает звёздочка. Найдите её — и в дневник сыщика попадёт новая находка Кузи.'],
      ['Сделайте вывод', 'Когда комната убрана, ответьте на вопрос по делу. Верный вывод закрывает дело и открывает следующее, а неверные версии можно отбрасывать без ограничений.'],
      ['Собирайте звёзды', 'До одной ошибки или подсказки — три звезды, до четырёх — две, иначе одна. Лучший результат сохраняется при переигровке.'],
    ];
    const html = `
      <div class="modal-head">
        <div>
          <span class="modal-kicker">Памятка сыщика</span>
          <h2 class="modal-title" id="help-title">Как играть</h2>
        </div>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="modal-scroll">
        <div class="help-steps">
          ${steps.map((s, i) => `<div class="help-step"><span class="help-num">${i + 1}</span><div><h4>${s[0]}</h4><p>${s[1]}</p></div></div>`).join('')}
        </div>
        <p class="help-foot"><b>Сохранение.</b> Звёзды, находки и незавершённые попытки хранятся в этом браузере. Закрыть комнату снова или переиграть дело можно в любой момент.</p>
        <div class="help-actions">
          <button class="btn btn-primary" type="button" data-action="close-modal" data-autofocus>Понятно</button>
        </div>
      </div>`;
    openModal(html, { className: 'is-help', labelledBy: 'help-title' });
  }

  function openConfirmReset() {
    const html = `
      <div class="modal-head">
        <span class="modal-kicker">Дневник сыщика</span>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="confirm-box">
        <h2 id="confirm-title">Сбросить прогресс?</h2>
        <p>Все звёзды, закрытые дела, находки Кузи и незавершённые попытки исчезнут. Вернуть их будет нельзя.</p>
        <div class="confirm-actions">
          <button class="btn btn-ghost" type="button" data-action="close-modal" data-autofocus>Отмена</button>
          <button class="btn btn-primary" type="button" data-action="confirm-reset">Сбросить всё</button>
        </div>
      </div>`;
    openModal(html, { className: 'in-confirm', labelledBy: 'confirm-title' });
  }

  /* ─────────────── Модалка завершения и вывод сыщика ─────────────── */

  function nextActionHTML(level) {
    const next = LEVELS.find((x) => x.id > level.id && isUnlocked(x) && !isClosed(x.id));
    if (next) {
      const isNext = next.id === level.id + 1;
      return `<a class="btn btn-primary" href="#play/${next.id}" data-autofocus>${isNext ? 'Следующее дело' : 'К делу № ' + next.id} ${UI.arrowRight}</a>`;
    }
    return `<a class="btn btn-primary" href="#archive" data-autofocus>${UI.book} В дневник сыщика</a>`;
  }

  function completionHTML(level, result, animateStars, prevStars) {
    const closed = !!result.deduction.correct;
    const v = level.verdict;
    const stars = result.stars;
    const starHtml = [0, 1, 2].map((i) => {
      const on = i < stars;
      if (on && animateStars && i >= prevStars) {
        return starSvg(true, 'is-new', `--d:${(0.12 + (i - prevStars) * 0.16).toFixed(2)}s`);
      }
      return starSvg(on);
    }).join('');

    const secretFound = !!state.secrets[level.id];
    const deduction = closed
      ? `<div class="verdict-result">
          <div class="deduct-ok">${UI.check} Вывод верен</div>
          <div class="deduct-answer">${v.options[v.answer].t}</div>
          <p class="verdict-explain">${v.explain}</p>
          <blockquote class="deduct-quote">«${v.quote}»<cite>${v.quoteSource}</cite></blockquote>
        </div>`
      : `<div class="deduct" id="deduct">
          <div class="deduct-head"><span class="deduct-ico" aria-hidden="true">?</span><h3>Вывод сыщика</h3></div>
          <p class="deduct-q" id="deduct-q">${v.question}</p>
          <div class="options" role="group" aria-labelledby="deduct-q">
            ${v.options.map((o, i) => `<button class="option" type="button" data-action="verdict" data-idx="${i}"${i === 0 ? ' data-autofocus' : ''}><span class="option-letter">${'АБВ'[i]}</span><span class="option-text">${o.t}</span></button>`).join('')}
          </div>
        </div>`;

    const actions = closed
      ? `${nextActionHTML(level)}
         <button class="btn btn-ghost" type="button" data-action="replay">${UI.replay} Переиграть</button>
         <a class="btn btn-ghost" href="#cases">К делам</a>`
      : `<p class="deduct-note">Верный вывод закроет дело и откроет следующее. Неверные версии можно отбрасывать — попытки не ограничены.</p>
         <a class="btn btn-ghost" href="#cases">К делам</a>
         <button class="btn btn-ghost" type="button" data-action="replay">${UI.replay} Переиграть</button>
         <button class="btn btn-primary" type="button" data-action="close-modal">Подумать ещё</button>`;

    return `
      <div class="modal-scroll">
        <div class="modal-head">
          <span class="modal-kicker">Дело № ${level.id} · ${level.title}</span>
          <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
        </div>
        <div class="complete-top">
          <span class="seal-badge ${closed ? 'is-gold' : 'is-pending'}">${closed ? UI.check : UI.sparkle} ${closed ? 'Дело № ' + level.id + ' закрыто' : 'Порядок наведён'}</span>
          <div class="complete-title" id="complete-title">${closed ? 'Дело закрыто!' : 'Комната убрана'}</div>
          <div class="complete-stars" role="img" aria-label="Звёзды: ${stars} из 3">${starHtml}</div>
          <p class="complete-sub">${closed ? level.cleanHelper : 'Осталось сделать вывод сыщика — и дело закроется.'}</p>
          <div class="stat-row">
            <span>Ошибки: <b>${result.errors}</b></span>
            <span>Подсказки: <b>${result.hints}</b></span>
            <span>Кузя: ${result.kuzia ? '<span class="ok">помог</span>' : 'отдыхал'}</span>
            <span>Тайник: ${secretFound ? '<span class="ok">найден</span>' : 'не найден'}</span>
          </div>
        </div>
        ${deduction}
        <div class="complete-actions">${actions}</div>
      </div>`;
  }

  function openCompletion(animateStars = false, prevStars = 0) {
    if (!play) return;
    const level = play.L;
    const result = state.results[level.id];
    if (!result) return;
    clearToasts();
    const html = completionHTML(level, result, animateStars, prevStars);
    openModal(html, { className: 'is-wide', labelledBy: 'complete-title', instant: !!modal });
  }

  function handleVerdict(idx, btn) {
    if (!play) return;
    const level = play.L;
    const result = state.results[level.id];
    if (!result || result.deduction.correct) return;
    const v = level.verdict;
    const d = result.deduction;
    d.attempts = (d.attempts || 0) + 1;
    if (idx === v.answer) {
      d.correct = true;
      d.choice = idx;
      save();
      play.result = result;
      sfx.win();
      const noteEl = $('.play-progress-note');
      if (noteEl) noteEl.innerHTML = `${starSvg(true)} Дело закрыто · ${result.stars} из 3`;
      openCompletion(false);
      toast(`Вывод верен! Дело № ${level.id} закрыто.`, 'good');
      return;
    }
    save();
    sfx.error();
    btn.classList.add('is-wrong');
    btn.disabled = true;
    const why = v.options[idx] && v.options[idx].why;
    if (why && !(btn.nextElementSibling && btn.nextElementSibling.classList.contains('option-why'))) {
      btn.insertAdjacentHTML('afterend', `<p class="option-why">${why}</p>`);
    }
    const nextOpt = btn.closest('.options') ? btn.closest('.options').querySelector('.option:not(:disabled)') : null;
    if (nextOpt) nextOpt.focus({ preventScroll: true });
  }

  function startReplay() {
    if (!play) return;
    const level = play.L;
    state.attempts[level.id] = freshAttempt();
    save();
    sfx.click();
    if (currentRoute.name === 'play' && currentRoute.id === level.id) render();
    else location.hash = `#play/${level.id}`;
  }

  function confirmReset() {
    const sound = state.sound;
    state = freshState();
    state.sound = sound;
    save();
    sfx.click();
    clearModalDOM();
    if (currentRoute.name === 'archive') render();
    else location.hash = '#archive';
    toast('Прогресс сброшен. Новое расследование!', 'good');
  }

  /* ─────────────── Разметка: шапка, подвал, главная ─────────────── */

  function footerHTML(light) {
    return `<footer class="site-footer${light ? ' is-light' : ''}">
      <p style="margin:0 0 4px">Граф Аверин · Уютные дела — любительская игра по мотивам романа Виктора Дашкевича.</p>
      <p style="margin:0;opacity:.8">Прогресс хранится только в вашем браузере.</p>
    </footer>`;
  }

  function headerHTML(active) {
    const nav = (route, label, ico) => `<a class="nav-link${route === 'home' ? ' nav-home' : ''}${active === route ? ' is-active' : ''}" href="#${route}"${active === route ? ' aria-current="page"' : ''}>${svgClass(ico, 'nav-ico')}${label}</a>`;
    return `<header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#home" aria-label="Граф Аверин — на главную">
          <span class="brand-crest">${CAT_AVATAR}</span>
          <span class="brand-text"><span class="brand-name">Граф Аверин</span><span class="brand-sub">Уютные дела</span></span>
        </a>
        <nav class="site-nav" aria-label="Разделы игры">
          ${nav('home', 'Главная', UI.home)}
          ${nav('cases', 'Дела', UI.search)}
          ${nav('archive', 'Дневник', UI.book)}
        </nav>
        <div class="header-tools">
          <button class="sound-btn" type="button" data-action="toggle-sound" aria-pressed="${state.sound}" aria-label="${state.sound ? 'Выключить звук' : 'Включить звук'}" title="Звук">
            ${svgClass(UI.soundOn, 'is-on')}${svgClass(UI.soundOff, 'is-off')}
          </button>
        </div>
      </div>
    </header>`;
  }

  function homeCta() {
    const next = LEVELS.find((L) => isUnlocked(L) && !isClosed(L.id));
    if (!next) return { href: '#cases', label: 'Все дела закрыты' };
    const res = state.results[next.id];
    const att = state.attempts[next.id];
    if (res) return { href: `#play/${next.id}`, label: 'Сделать вывод' };
    if (att && att.placed.length > 0) return { href: `#play/${next.id}`, label: `Продолжить дело № ${next.id}` };
    return { href: `#play/${next.id}`, label: 'Начать расследование' };
  }

  function homeHTML() {
    const cta = homeCta();
    const features = [
      [UI.search, 'Поиск предметов', 'В каждой комнате спрятаны 16 вещей. Они перемешаны с обстановкой — присматривайтесь к полкам, столам и тёмным углам.'],
      [UI.box, 'Коробки-категории', 'Нажмите на находку и выберите коробку или перетащите её мышью. Ошиблись? Кузя подскажет, к какой категории относится вещь.'],
      [UI.paw, 'Кузя-помощник', 'Раз за попытку демон обнюхает комнату и подсветит один предмет бесплатно. Ещё три подсказки — в запасе, но они влияют на звёзды.'],
      [UI.scales, 'Вывод сыщика', 'Убрать комнату мало: ответьте на вопрос по делу. Верный вывод закроет дело, откроет следующее и пополнит дневник цитатой из романа.'],
    ];
    return `<div class="page page-home">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Уютный детектив по мотивам «Графа Аверина»</p>
          <h1 class="hero-title"><span class="line-1">Граф</span><span class="line-2">Аверин</span></h1>
          <div class="hero-script">Уютные дела</div>
          <p class="hero-lead">В Петербурге снова неспокойно, а на столе остывает чай. <strong>${LEVELS.length} дел</strong>, <strong>${TOTAL_ITEMS} предметов</strong> и один очень голодный демон Кузя: находите улики, раскладывайте их по коробкам и делайте выводы сыщика.</p>
          <div class="hero-actions">
            <a class="btn btn-gold" href="${cta.href}">${UI.search} ${cta.label}</a>
            <button class="btn btn-light" type="button" data-action="open-help">${UI.hint} Как играть</button>
          </div>
          <div class="hero-stats">
            <div class="stat"><b>${LEVELS.length}</b><span>дел в папке</span></div>
            <div class="stat"><b>${TOTAL_ITEMS}</b><span>предметов</span></div>
            <div class="stat"><b>${secretsFoundCount()}/${LEVELS.length}</b><span>находок Кузи</span></div>
          </div>
          ${IS_IOS && !IS_STANDALONE && !isTg() ? `<p class="ios-tip">${UI.sparkle}<span>Хотите как приложение? Нажмите <b>«Поделиться»</b> → <b>«На экран „Домой“»</b> — игра появится на домашнем экране с иконкой и запустится во весь экран.</span></p>` : ''}
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-frame"><img class="hero-cover" src="assets/cover.webp" alt="" fetchpriority="high"></div>
          <div class="hero-badge">${LEVELS.length} дел</div>
          <div class="chip-float c1">${iconSvg('magnifier')}</div>
          <div class="chip-float c2">${iconSvg('key')}</div>
          <div class="chip-float c3">${iconSvg('orb')}</div>
          <div class="chip-float c4">${iconSvg('vatrushka')}</div>
          <div class="hero-cat">${CAT_FULL}</div>
        </div>
      </section>
      <section class="home-features" aria-label="Как устроена игра">
        <div class="feature-grid">
          ${features.map((f) => `<div class="feature"><div class="feature-ico">${f[0]}</div><div><h3>${f[1]}</h3><p>${f[2]}</p></div></div>`).join('')}
        </div>
      </section>
      <section class="home-quote">
        <blockquote>«Дома вкусно пахло тушеным мясом и какой-то выпечкой.»</blockquote>
        <cite>Виктор Дашкевич · «Граф Аверин»</cite>
      </section>
      ${footerHTML(false)}
    </div>`;
  }

  /* ─────────────── Разметка: дела ─────────────── */

  function dossierHTML(level) {
    const unlocked = isUnlocked(level);
    const res = state.results[level.id] || null;
    const att = state.attempts[level.id] || null;
    const closed = !!(res && res.deduction.correct);
    const pending = !!(res && !closed);
    const stars = res ? res.stars : 0;
    const partShort = String(PARTS[level.part] || 'Часть').split(' · ')[0];
    const theme = level.tagline.replace(new RegExp('^Дело\\s*№\\s*' + level.id + '\\s*·\\s*'), '');
    const chips = level.categories.map((c) => `<span class="chip" style="--c:${c.color};--soft:${c.soft}">${c.name}</span>`).join('');
    const starsHtml = [0, 1, 2].map((i) => starSvg(i < stars)).join('');

    let tag = 'div';
    let cls = ' is-locked';
    let attrs = '';
    let seal = 'Под замком';
    let cta = `${UI.lock} Нужно закрыть дело № ${level.id - 1}`;
    let ctaCls = 'card-cta is-lock';

    if (unlocked) {
      tag = 'a';
      attrs = ` href="#play/${level.id}"`;
      if (att) {
        cls = closed ? ' is-solved' : '';
        seal = res ? 'Переигровка' : att.placed.length > 0 ? 'В работе' : 'Новое дело';
        cta = res || att.placed.length > 0 ? `Продолжить ${UI.arrowRight}` : `Взять дело ${UI.arrowRight}`;
        ctaCls = 'card-cta';
      } else if (closed) {
        cls = ' is-solved';
        seal = 'Дело закрыто';
        cta = `Открыть дело ${UI.arrowRight}`;
        ctaCls = 'card-cta';
      } else if (pending) {
        cls = ' is-pending';
        seal = 'Остался вывод';
        cta = `Сделать вывод ${UI.arrowRight}`;
        ctaCls = 'card-cta is-pending';
      } else {
        cls = '';
        seal = 'Новое дело';
        cta = `Взять дело ${UI.arrowRight}`;
        ctaCls = 'card-cta';
      }
    }

    return `<${tag} class="dossier${cls}"${attrs}>
      <div class="dossier-art">
        <img src="${level.art}" alt="" loading="lazy" style="object-position:${level.bgPos}">
        <span class="dossier-no">№ ${level.id}</span>
        <span class="dossier-seal">${seal}</span>
      </div>
      <div class="dossier-body">
        <div class="dossier-meta"><span>${partShort}</span><span class="dot"></span><span>${theme}</span></div>
        <h3 class="dossier-title">${level.title}</h3>
        <p class="dossier-desc">${level.desc}</p>
        <div class="chips">${chips}</div>
        <div class="dossier-foot">
          <span class="stars" role="img" aria-label="${stars ? `Звёзды: ${stars} из 3` : 'Звёзд пока нет'}">${starsHtml}</span>
          <span class="${ctaCls}">${cta}</span>
        </div>
      </div>
    </${tag}>`;
  }

  function casesHTML() {
    const closed = closedCount();
    const pct = Math.round((closed / LEVELS.length) * 100);
    return `<div class="page page-cases">
      <div class="cases">
        <div class="cases-head">
          <div>
            <p class="eyebrow">Папка сыщика</p>
            <h1 class="cases-title">Дела графа Аверина</h1>
            <p class="cases-lead">${LEVELS.length} историй от Фонтанки до Пустоши. Наведите порядок в комнате, разложите вещи по коробкам, сделайте вывод — и следующее дело само попросится в работу.</p>
          </div>
          <div class="progress-card" aria-label="Прогресс расследования">
            <div class="progress-top"><span>Закрыто дел</span><b>${closed} / ${LEVELS.length}</b></div>
            <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${LEVELS.length}" aria-valuenow="${closed}"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="progress-meta">
              <span>Звёзды: <b>${starsTotal()} / ${STARS_MAX}</b></span>
              <span>Находки Кузи: <b>${secretsFoundCount()} / ${LEVELS.length}</b></span>
            </div>
          </div>
        </div>
        <div class="cases-grid">${LEVELS.map(dossierHTML).join('')}</div>
      </div>
      ${footerHTML(false)}
    </div>`;
  }

  /* ─────────────── Разметка: дневник ─────────────── */

  function archiveHTML() {
    const closed = closedCount();
    const stars = starsTotal();
    const secrets = secretsFoundCount();
    const errors = LEVELS.reduce((sum, L) => sum + (state.results[L.id] ? state.results[L.id].errors : 0), 0);
    const stats = [
      [stars, 'звёзды'],
      [`${closed}/${LEVELS.length}`, 'дела'],
      [`${secrets}/${LEVELS.length}`, 'находки'],
      [errors, 'промахи'],
    ];

    const loreCards = LEVELS.map((L) => {
      const s = L.secret;
      if (state.secrets[L.id]) {
        return `<article class="lore-card">
          <div class="lore-kicker"><span>Находка Кузи · Дело № ${L.id}</span><b>В дневнике</b></div>
          <h3 class="lore-title">${s.title}</h3>
          <p class="lore-text">${s.text}</p>
          <div class="lore-source">${s.source}</div>
        </article>`;
      }
      return `<article class="lore-card is-locked">
        <div class="lore-kicker"><span>Тайник · Дело № ${L.id}</span><span>не найден</span></div>
        <h3 class="lore-title">${L.title}</h3>
        <p class="lore-text" style="padding-right:44px">Тайник ещё не найден. Загляните в тёмные углы комнаты — там мерцает звёздочка.</p>
        <div class="lore-source">Награда: заметка в дневнике сыщика</div>
        <span class="lore-seal" aria-hidden="true">?</span>
      </article>`;
    }).join('');

    const verdictCards = LEVELS.map((L) => {
      const res = state.results[L.id];
      const v = L.verdict;
      if (!res) {
        return `<article class="verdict-card is-locked">
          <div class="verdict-top"><span class="verdict-no">№ ${L.id}</span><span class="verdict-case">${L.title}</span><span class="verdict-status is-empty">Нет данных</span></div>
          <p class="verdict-locked-text">Сначала наведите порядок в комнате — и здесь появится вопрос сыщика с верным выводом и цитатой из романа.</p>
        </article>`;
      }
      if (!res.deduction.correct) {
        const replaying = !!state.attempts[L.id];
        const action = replaying
          ? `<a class="btn btn-ghost btn-sm" href="#play/${L.id}">Продолжить переигровку ${UI.arrowRight}</a>`
          : `<a class="btn btn-primary btn-sm" href="#play/${L.id}">Сделать вывод ${UI.arrowRight}</a>`;
        return `<article class="verdict-card is-locked">
          <div class="verdict-top"><span class="verdict-no">№ ${L.id}</span><span class="verdict-case">${L.title}</span><span class="verdict-status is-wait">Остался вывод</span></div>
          <p class="verdict-q">${v.question}</p>
          <p class="verdict-locked-text">${replaying ? 'Комната убрана, но вы начали переигровку. Завершите её, чтобы вернуться к выводу сыщика.' : 'Комната убрана, но вывод ещё не сделан. Вернитесь к делу и выберите верную версию.'}</p>
          ${action}
        </article>`;
      }
      return `<article class="verdict-card">
        <div class="verdict-top"><span class="verdict-no">№ ${L.id}</span><span class="verdict-case">${L.title}</span><span class="verdict-status is-good">Дело закрыто</span></div>
        <p class="verdict-q">${v.question}</p>
        <div class="verdict-answer">${UI.check}<span>${v.options[v.answer].t}</span></div>
        <p class="verdict-explain">${v.explain}</p>
        <blockquote class="verdict-quote">«${v.quote}»<cite>${v.quoteSource}</cite></blockquote>
      </article>`;
    }).join('');

    return `<div class="page page-archive">
      <div class="archive">
        <div class="archive-head">
          <div>
            <p class="eyebrow" style="color:#8a6432">Дневник сыщика</p>
            <h1 class="archive-title">Записки о делах</h1>
            <p class="archive-lead">Здесь остаются находки Кузи, верные выводы и цитаты из романа. Заглядывайте в тайники в комнатах, чтобы заполнить дневник до последней страницы.</p>
          </div>
          <div class="archive-stats">
            ${stats.map((s) => `<div class="archive-stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}
          </div>
        </div>
        <section class="archive-section" aria-label="Находки Кузи">
          <div class="section-head"><h2>Находки Кузи</h2><p>Тайники, спрятанные в комнатах: ${secrets} из ${LEVELS.length} найдено</p></div>
          <div class="lore-grid">${loreCards}</div>
        </section>
        <section class="archive-section" aria-label="Выводы сыщика">
          <div class="section-head"><h2>Выводы сыщика</h2><p>Верные версии и цитаты из романа: ${closed} из ${LEVELS.length} дел закрыто</p></div>
          <div class="verdict-list">${verdictCards}</div>
        </section>
        <div class="archive-reset">
          <p>Хотите пройти все дела заново?</p>
          <button class="link-btn" type="button" data-action="reset-progress">Сбросить прогресс</button>
        </div>
      </div>
      ${footerHTML(true)}
    </div>`;
  }

  /* ─────────────── Разметка: игровой экран ─────────────── */

  function itemMarkup(item, placed) {
    return `<button class="item${placed ? ' is-placed' : ''}" type="button" data-id="${item.id}" style="--x:${item.x}%;--y:${item.y}%;--r:${item.r || 0}deg;--s:${item.s || 1}" aria-label="${item.name}" title="${item.name}" aria-pressed="false" draggable="false"${placed ? ' tabindex="-1" aria-hidden="true"' : ''}>${iconSvg(item.icon)}</button>`;
  }

  function boxMarkup(cat, level, placedSet) {
    const items = level.items.filter((it) => it.cat === cat.id);
    const done = items.every((it) => placedSet.has(it.id));
    const count = items.filter((it) => placedSet.has(it.id)).length;
    return `<button class="box${done ? ' is-done' : ''}" type="button" data-cat="${cat.id}" style="--c:${cat.color};--soft:${cat.soft}" aria-label="Коробка «${cat.name}»: ${count} из ${items.length}">
      <span class="box-head"><span class="box-dot"></span><span class="box-name">${cat.name}</span>${svgClass(UI.check, 'box-check')}</span>
      <span class="box-slots">${items.map((it) => {
        const filled = placedSet.has(it.id);
        return `<span class="slot${filled ? ' is-filled' : ''}" data-slot="${it.id}">${filled ? iconSvg(it.icon) : `<span class="slot-ghost">${iconSvg(it.icon)}</span>`}</span>`;
      }).join('')}</span>
    </button>`;
  }

  function activeFootHTML(attempt) {
    const left = Math.max(0, 3 - attempt.hints);
    const lamps = [0, 1, 2].map((i) => `<span class="lamp${i < left ? '' : ' is-off'}"></span>`).join('');
    return `<button class="hint-btn" type="button" data-action="hint" ${left === 0 ? 'disabled' : ''} title="${left === 0 ? 'Подсказки на эту попытку закончились' : 'Подсветить один из оставшихся предметов'}">
      ${svgClass(UI.hint, 'hint-ico')}
      <span class="hint-label">${left === 0 ? 'Подсказки исчерпаны' : 'Подсказка'}</span>
      <span class="hint-lamps" aria-hidden="true">${lamps}</span>
    </button>`;
  }

  function doneFootHTML(result) {
    const closed = !!result.deduction.correct;
    return `<div class="tray-done-actions">
      <button class="btn btn-primary" type="button" data-action="open-completion">${closed ? UI.book : UI.scales} ${closed ? 'Итоги дела' : 'Сделать вывод'}</button>
      <button class="btn btn-ghost" type="button" data-action="replay">${UI.replay} Переиграть</button>
    </div>`;
  }

  function playNote(L, mode, attempt, result) {
    if (mode === 'done') {
      if (result && result.deduction.correct) return `Дело закрыто · ${result.stars} из 3`;
      return 'Остался вывод сыщика';
    }
    if (!attempt) return 'Новое дело';
    if (result && result.deduction.correct) return 'Переигровка дела';
    if (attempt.placed.length > 0) return `В работе · ${attempt.placed.length} из ${L.items.length}`;
    return 'Новое дело';
  }

  function playHTML(level, mode, attempt, result) {
    const room = ROOMS[level.room] || { bg: '', clutter: '', tidy: '' };
    const done = mode === 'done';
    const placedSet = new Set(done ? level.items.map((it) => it.id) : attempt.placed);
    const placedCount = placedSet.size;
    const secretFound = !!state.secrets[level.id];
    const kuziaUsed = !done && attempt.kuzia;
    const partShort = String(PARTS[level.part] || 'Часть').split(' · ')[0];

    const toolbar = done
      ? `<div class="pill is-done" id="pill">${UI.check} Комната убрана</div>`
      : `<div class="pill" id="pill">Разобрано <b>${placedCount}</b> из ${level.items.length}</div>
         <button class="cat-helper${kuziaUsed ? ' is-used' : ''}" type="button" data-action="sniff" ${kuziaUsed ? 'disabled' : ''} aria-label="Кузя, понюхай: бесплатно подсветить один оставшийся предмет">
           ${CAT_AVATAR}
           <span class="cat-helper-text"><b>Кузя, понюхай</b><small>${kuziaUsed ? 'след уже взят' : 'подсветит один предмет'}</small></span>
         </button>`;

    return `<div class="page page-play">
      <div class="play">
        <div class="play-top">
          <a class="back-link" href="#cases">${UI.arrowLeft} Все дела</a>
          <div class="play-title-wrap">
            <div class="play-kicker">${partShort} · Дело № ${level.id}</div>
            <h1 class="play-title">${level.title}</h1>
          </div>
          <div class="play-progress-note">${starSvg(true)} ${playNote(level, mode, attempt, result)}</div>
        </div>
        <div class="play-grid">
          <div class="stage-col">
            <div class="stage${done ? ' is-clean' : ''}" data-id="${level.id}">
              <div class="room-layer room-bg">${room.bg}</div>
              <div class="room-layer room-clutter">${room.clutter}</div>
              <div class="room-layer room-tidy">${room.tidy}</div>
              <div class="items-layer">${level.items.map((it) => itemMarkup(it, placedSet.has(it.id))).join('')}</div>
              <button class="secret${secretFound ? ' is-found' : ''}" type="button" data-action="secret" style="--x:${level.secret.x}%;--y:${level.secret.y}%" aria-label="${secretFound ? 'Тайник Кузи уже найден' : 'Тайник Кузи: мерцающая звёздочка'}"${secretFound ? ' disabled tabindex="-1"' : ''}>${UI.sparkle}</button>
              <div class="stage-toolbar">${toolbar}</div>
              <div class="stage-tip" id="stage-tip" role="status" aria-live="polite">${svgClass(CAT_AVATAR, 'tip-ico')}<span id="tip-text"></span></div>
            </div>
          </div>
          <aside class="tray-col" aria-label="Коробки и заметка сыщика">
            <div class="case-note">
              <div class="note-label">${UI.search}<span>Заметка сыщика</span></div>
              <p class="note-text" id="helper-text">${done ? level.cleanHelper : level.helper}</p>
              <div class="note-quote">«${level.note}»</div>
            </div>
            <div class="boxes" role="group" aria-label="Коробки для предметов">
              ${level.categories.map((cat) => boxMarkup(cat, level, placedSet)).join('')}
            </div>
            <div class="tray-foot" id="tray-foot">${done ? doneFootHTML(result) : activeFootHTML(attempt)}</div>
          </aside>
        </div>
      </div>
    </div>`;
  }

  /* ─────────────── Игровой процесс ─────────────── */

  function sizeStage(stage) {
    const w = stage.clientWidth;
    if (!w) return;
    const iw = w < 560 ? Math.max(27, w * 0.086) : Math.min(64, Math.max(38, w * 0.064));
    stage.style.setProperty('--iw', iw.toFixed(1) + 'px');
  }

  function cleanupPlay() {
    if (drag) {
      if (drag.ghost) drag.ghost.remove();
      if (drag.itemEl) drag.itemEl.classList.remove('is-dragging');
      if (drag.over) drag.over.classList.remove('is-over');
      drag = null;
    }
    if (play) {
      ['hintTimer', 'sniffTimer', 'tipTimer', 'completionTimer', 'firstTipTimer', 'autoTimer'].forEach((k) => clearTimeout(play[k]));
      if (play.ro) { try { play.ro.disconnect(); } catch (err) { /* ignore */ } }
      if (play.onResize) window.removeEventListener('resize', play.onResize);
    }
    play = null;
    selectedId = null;
  }

  function setupPlay(level) {
    selectedId = null;
    const stage = $('.stage');
    if (!stage) return;

    let attempt = state.attempts[level.id] || null;
    let result = state.results[level.id] || null;
    if (attempt) {
      const valid = new Set(level.items.map((it) => it.id));
      attempt.placed = (Array.isArray(attempt.placed) ? attempt.placed : []).filter((id, i, arr) => valid.has(id) && arr.indexOf(id) === i);
    }
    const mode = attempt ? 'active' : 'done';
    const itemEls = new Map();
    $$('.item', stage).forEach((el) => itemEls.set(el.dataset.id, el));

    play = {
      L: level,
      stage,
      mode,
      attempt,
      result,
      itemEls,
      itemById: new Map(level.items.map((it) => [it.id, it])),
      catById: new Map(level.categories.map((c) => [c.id, c])),
      catItems: new Map(level.categories.map((c) => [c.id, level.items.filter((it) => it.cat === c.id)])),
      hintTimer: 0, sniffTimer: 0, tipTimer: 0, completionTimer: 0, firstTipTimer: 0, autoTimer: 0,
      ro: null,
      onResize: null,
      prevStars: result ? result.stars : 0,
      animateStars: false,
    };

    sizeStage(stage);
    play.onResize = () => { if (play && play.stage === stage) sizeStage(stage); };
    window.addEventListener('resize', play.onResize);
    if (typeof ResizeObserver === 'function') {
      play.ro = new ResizeObserver(() => { if (play && play.stage === stage) sizeStage(stage); });
      play.ro.observe(stage);
    }

    if (mode === 'active') {
      if (attempt.placed.length >= level.items.length) { finishRoom(level); return; }
      if (attempt.placed.length === 0 && attempt.errors === 0 && attempt.hints === 0 && !attempt.kuzia) {
        play.firstTipTimer = setTimeout(() => {
          if (play && play.stage === stage && play.mode === 'active' && !modal) {
            showTip('Нажмите на предмет, затем на коробку — или перетащите его.');
          }
        }, 600);
      }
    } else {
      play.autoTimer = setTimeout(() => {
        if (play && play.stage === stage && play.mode === 'done' && !modal) openCompletion(false);
      }, 420);
    }
  }

  function setHelper(html) {
    const el = document.getElementById('helper-text');
    if (el) el.innerHTML = html;
  }

  function showTip(html, ms = 4200) {
    if (!play) return;
    const tip = document.getElementById('stage-tip');
    const txt = document.getElementById('tip-text');
    if (!tip || !txt) return;
    txt.innerHTML = html;
    tip.classList.add('is-show');
    clearTimeout(play.tipTimer);
    play.tipTimer = setTimeout(() => { if (tip.isConnected) tip.classList.remove('is-show'); }, ms);
  }

  function updatePillUI() {
    if (!play || play.mode !== 'active') return;
    const a = play.attempt;
    const pill = document.getElementById('pill');
    if (pill && !pill.classList.contains('is-done')) pill.innerHTML = `Разобрано <b>${a.placed.length}</b> из ${play.L.items.length}`;
  }

  function renderTrayFoot() {
    if (!play) return;
    const foot = document.getElementById('tray-foot');
    if (!foot) return;
    foot.innerHTML = play.mode === 'done' ? doneFootHTML(play.result) : activeFootHTML(play.attempt);
  }

  function deselect() {
    if (!selectedId || !play) { selectedId = null; return; }
    const el = play.itemEls.get(selectedId);
    if (el) { el.classList.remove('is-selected'); el.setAttribute('aria-pressed', 'false'); }
    selectedId = null;
  }

  function toggleSelection(id) {
    if (!play || play.mode !== 'active') return;
    const el = play.itemEls.get(id);
    if (!el || el.classList.contains('is-placed')) return;
    if (selectedId === id) { deselect(); return; }
    deselect();
    selectedId = id;
    el.classList.add('is-selected');
    el.setAttribute('aria-pressed', 'true');
    sfx.select();
  }

  function unplacedEls() {
    if (!play) return [];
    return Array.from(play.itemEls.values()).filter((el) => !el.classList.contains('is-placed'));
  }

  function markItemHint(el, cls, ms) {
    if (!play || !el) return;
    play.itemEls.forEach((itemEl) => itemEl.classList.remove(cls));
    el.classList.add(cls);
    const key = cls === 'is-hinted' ? 'hintTimer' : 'sniffTimer';
    clearTimeout(play[key]);
    play[key] = setTimeout(() => { if (el.isConnected) el.classList.remove(cls); }, ms);
  }

  function useHint() {
    if (!play || play.mode !== 'active') return;
    const a = play.attempt;
    if (a.hints >= 3) return;
    const pool = unplacedEls();
    if (!pool.length) return;
    const fresh = pool.filter((el) => !el.classList.contains('is-sniffed'));
    const list = fresh.length ? fresh : pool;
    const target = pick(list);
    a.hints = Math.min(3, a.hints + 1);
    save();
    if (selectedId === target.dataset.id) deselect();
    markItemHint(target, 'is-hinted', 5200);
    const item = play.itemById.get(target.dataset.id);
    setHelper(`Подсказка: ${item.name.toLowerCase()} — в комнате, обведён тёплым пунктиром.`);
    showTip(`<b>Подсказка:</b> ${item.name} — ищите тёплое свечение.`);
    sfx.hint();
    renderTrayFoot();
  }

  function useSniff() {
    if (!play || play.mode !== 'active') return;
    const a = play.attempt;
    if (a.kuzia) return;
    const pool = unplacedEls();
    if (!pool.length) return;
    const fresh = pool.filter((el) => !el.classList.contains('is-hinted'));
    const list = fresh.length ? fresh : pool;
    const target = pick(list);
    a.kuzia = 1;
    save();
    if (selectedId === target.dataset.id) deselect();
    const btn = play.stage.querySelector('.cat-helper');
    if (btn) {
      btn.classList.add('is-used', 'is-sniffing');
      btn.disabled = true;
      btn.setAttribute('aria-label', 'Кузя уже взял след');
      const small = btn.querySelector('small');
      if (small) small.textContent = 'след уже взят';
      setTimeout(() => { if (btn.isConnected) btn.classList.remove('is-sniffing'); }, 1100);
    }
    markItemHint(target, 'is-sniffed', 5200);
    const item = play.itemById.get(target.dataset.id);
    setHelper(`Кузя обнюхал комнату и взял след: ${item.name.toLowerCase()} где-то рядом. Ищите голубое свечение.`);
    showTip(`<b>Кузя принюхался:</b> ${item.name} — где-то здесь, рядом.`);
    sfx.sniff();
  }

  function sparkBurst(stage, xPct, yPct, colors, count) {
    if (!stage) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'spark';
      const px = xPct == null ? 9 + Math.random() * 82 : Math.max(4, Math.min(96, xPct + (Math.random() * 10 - 5)));
      const py = yPct == null ? 10 + Math.random() * 78 : Math.max(6, Math.min(94, yPct + (Math.random() * 10 - 5)));
      s.style.left = px + '%';
      s.style.top = py + '%';
      s.style.setProperty('--dx', (Math.random() * 150 - 75).toFixed(0) + 'px');
      s.style.setProperty('--dy', (-25 - Math.random() * 95).toFixed(0) + 'px');
      s.style.setProperty('--delay', (Math.random() * 0.25).toFixed(2) + 's');
      s.style.setProperty('--c', colors[i % colors.length]);
      stage.appendChild(s);
      setTimeout(() => s.remove(), 1700);
    }
  }

  function flyGhostToSlot(ghost, slot) {
    if (!ghost) return;
    if (!slot) { ghost.remove(); return; }
    const sr = slot.getBoundingClientRect();
    const w = ghost._w || sr.width;
    const h = ghost._h || sr.height;
    ghost.classList.add('is-fly');
    requestAnimationFrame(() => {
      ghost.style.transform = `translate3d(${sr.left + sr.width / 2 - w / 2}px, ${sr.top + sr.height / 2 - h / 2}px, 0) scale(.55) rotate(0deg)`;
      ghost.style.opacity = '0';
    });
    setTimeout(() => ghost.remove(), 400);
  }

  function tryPlace(itemId, boxEl, ghost, itemEl) {
    if (!play || play.mode !== 'active' || !boxEl) {
      if (ghost) ghost.remove();
      if (itemEl) itemEl.classList.remove('is-dragging');
      return;
    }
    const item = play.itemById.get(itemId);
    if (!item || play.attempt.placed.includes(itemId)) {
      if (ghost) ghost.remove();
      if (itemEl) itemEl.classList.remove('is-dragging');
      return;
    }
    if (boxEl.dataset.cat === item.cat) correctPlace(item, boxEl, ghost, itemEl);
    else wrongPlace(item, boxEl, ghost, itemEl);
  }

  function correctPlace(item, boxEl, ghost, itemEl) {
    const level = play.L;
    const a = play.attempt;
    const catId = boxEl.dataset.cat;
    a.placed.push(item.id);
    save();

    if (selectedId === item.id) deselect();
    if (itemEl) {
      itemEl.classList.remove('is-dragging', 'is-selected', 'is-hinted', 'is-sniffed', 'is-wrong');
      itemEl.classList.add('is-placed');
      itemEl.setAttribute('aria-pressed', 'false');
      itemEl.setAttribute('aria-hidden', 'true');
      itemEl.tabIndex = -1;
    }

    const slot = boxEl.querySelector(`.slot[data-slot="${item.id}"]`);
    if (slot) {
      slot.classList.remove('is-filled', 'is-pop');
      slot.innerHTML = iconSvg(item.icon);
      slot.classList.add('is-filled');
      void slot.offsetWidth;
      slot.classList.add('is-pop');
    }
    flyGhostToSlot(ghost, slot);

    const catItems = play.catItems.get(catId) || [];
    const done = catItems.every((it) => a.placed.includes(it.id));
    if (done && !boxEl.classList.contains('is-done')) {
      boxEl.classList.add('is-done');
      boxEl.setAttribute('aria-label', `Коробка «${play.catById.get(catId).name}»: ${catItems.length} из ${catItems.length}`);
      sfx.boxDone();
      if (a.placed.length < level.items.length) toast(`Коробка «${play.catById.get(catId).name}» заполнена.`, 'good');
    } else {
      const placedInBox = catItems.filter((it) => a.placed.includes(it.id)).length;
      boxEl.setAttribute('aria-label', `Коробка «${play.catById.get(catId).name}»: ${placedInBox} из ${catItems.length}`);
      sfx.place();
    }

    updatePillUI();
    if (a.placed.length >= level.items.length) finishRoom(level);
  }

  function wrongPlace(item, boxEl, ghost, itemEl) {
    const a = play.attempt;
    a.errors += 1;
    save();
    const boxName = play.catById.get(boxEl.dataset.cat).name;
    const rightCat = play.catById.get(item.cat);
    sfx.error();

    boxEl.classList.remove('is-wrong');
    void boxEl.offsetWidth;
    boxEl.classList.add('is-wrong');
    setTimeout(() => { if (boxEl.isConnected) boxEl.classList.remove('is-wrong'); }, 520);

    if (ghost) {
      ghost.style.transform = ghost.style.transform + ' scale(.92)';
      ghost.classList.add('is-fade');
      setTimeout(() => ghost.remove(), 240);
    }
    if (itemEl) {
      itemEl.classList.remove('is-dragging');
      itemEl.classList.remove('is-wrong');
      void itemEl.offsetWidth;
      itemEl.classList.add('is-wrong');
      setTimeout(() => { if (itemEl.isConnected) itemEl.classList.remove('is-wrong'); }, 500);
    }

    setHelper(`«${item.name}» — не из коробки «${boxName}». Эта вещь из «${rightCat.name}».`);
    toast(`«${item.name}» — не из «${boxName}». Положите в «${rightCat.name}».`, 'bad');
  }

  function finishRoom(level) {
    if (!play) return;
    const a = play.attempt;
    const old = state.results[level.id] || null;
    const prevBest = old ? old.stars : 0;
    const attemptStars = starsFor(a);
    const base = {
      stars: Math.max(prevBest, attemptStars),
      errors: old ? old.errors : a.errors,
      hints: old ? old.hints : a.hints,
      kuzia: old ? old.kuzia : a.kuzia,
      completedAt: old && old.completedAt ? old.completedAt : Date.now(),
      deduction: old && old.deduction ? { ...old.deduction } : { choice: null, attempts: 0, correct: false },
    };
    if (!old || attemptStars >= old.stars) {
      base.errors = a.errors;
      base.hints = a.hints;
      base.kuzia = a.kuzia;
    }
    state.results[level.id] = base;
    delete state.attempts[level.id];
    save();

    play.mode = 'done';
    play.result = base;
    play.prevStars = prevBest;
    play.animateStars = base.stars > prevBest;

    clearTimeout(play.hintTimer);
    clearTimeout(play.tipTimer);
    clearTimeout(play.firstTipTimer);
    clearTimeout(play.autoTimer);

    if (selectedId) deselect();
    play.itemEls.forEach((el) => el.classList.remove('is-selected', 'is-hinted', 'is-sniffed', 'is-dragging'));
    if (drag) { if (drag.ghost) drag.ghost.remove(); drag = null; }

    const stage = play.stage;
    stage.classList.add('is-clean');
    const tipEl = document.getElementById('stage-tip');
    if (tipEl) tipEl.classList.remove('is-show');
    const toolbar = stage.querySelector('.stage-toolbar');
    if (toolbar) {
      toolbar.innerHTML = `<div class="pill is-done" id="pill">${UI.check} Комната убрана</div>`;
    }
    setHelper(level.cleanHelper);
    const noteEl = $('.play-progress-note');
    if (noteEl) noteEl.innerHTML = `${starSvg(true)} ${playNote(level, 'done', null, base)}`;
    renderTrayFoot();
    sfx.complete();
    sparkBurst(stage, null, null, ['#ffe2a1', '#f3d28a', '#fff6e0', '#e9bfd2'], 20);

    play.completionTimer = setTimeout(() => {
      if (play && play.stage === stage && play.L.id === level.id && play.mode === 'done' && !modal) {
        openCompletion(play.animateStars, play.prevStars);
      }
    }, 1350);
  }

  function openSecret(btn) {
    if (!play) return;
    const level = play.L;
    if (state.secrets[level.id]) return;
    state.secrets[level.id] = true;
    save();
    btn.classList.add('is-found');
    btn.disabled = true;
    btn.setAttribute('aria-label', 'Тайник Кузи уже найден');
    btn.tabIndex = -1;
    sfx.secret();
    sparkBurst(play.stage, level.secret.x, level.secret.y, ['#ffe2a1', '#fff6e0', '#f3d28a', '#bfe6ef'], 14);
    openLore(level, () => {
      if (play && play.L.id === level.id && play.mode === 'done' && !modal) {
        play.autoTimer = setTimeout(() => {
          if (play && play.L.id === level.id && play.mode === 'done' && !modal) openCompletion(false);
        }, 260);
      }
    });
  }

  function handleBoxClick(boxEl) {
    if (!play || play.mode !== 'active') return;
    if (drag) return;
    if (!selectedId) {
      showTip('Сначала выберите предмет, затем коробку.');
      return;
    }
    const item = play.itemById.get(selectedId);
    if (!item) return;
    tryPlace(selectedId, boxEl, null, play.itemEls.get(selectedId));
  }

  /* ─────────────── Перетаскивание ─────────────── */

  function boxAt(x, y) {
    const el = document.elementFromPoint(x, y);
    return el ? el.closest('.box') : null;
  }

  function onPointerDown(e) {
    if (drag) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.button !== undefined && e.button > 0) return;
    const itemEl = e.target.closest ? e.target.closest('.item') : null;
    if (!itemEl || !play || play.mode !== 'active') return;
    const id = itemEl.dataset.id;
    if (play.attempt.placed.includes(id)) return;
    if (!play.itemEls.has(id)) return;
    e.preventDefault();
    drag = {
      id, itemEl, pointerId: e.pointerId,
      startX: e.clientX, startY: e.clientY,
      active: false, ghost: null, over: null, w: 0, h: 0,
    };
    try { itemEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }

  function beginDrag(e) {
    if (!drag || !play) return;
    deselect();
    const el = drag.itemEl;
    const w = el.offsetWidth || 56;
    const h = el.offsetHeight || 56;
    drag.w = w;
    drag.h = h;
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.style.width = w + 'px';
    ghost.style.height = h + 'px';
    ghost._w = w;
    ghost._h = h;
    ghost.innerHTML = iconSvg(play.itemById.get(drag.id).icon);
    ghost.style.transform = `translate3d(${e.clientX - w / 2}px, ${e.clientY - h / 2}px, 0) scale(1.1) rotate(-3deg)`;
    document.body.appendChild(ghost);
    drag.ghost = ghost;
    drag.active = true;
    el.classList.add('is-dragging');
    moveDrag(e.clientX, e.clientY);
  }

  function moveDrag(x, y) {
    if (!drag || !drag.ghost) return;
    drag.ghost.style.transform = `translate3d(${x - drag.w / 2}px, ${y - drag.h / 2}px, 0) scale(1.1) rotate(-3deg)`;
    const target = boxAt(x, y);
    if (target !== drag.over) {
      if (drag.over) drag.over.classList.remove('is-over');
      drag.over = target;
      if (target) target.classList.add('is-over');
    }
  }

  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    if (!drag.active) {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (Math.hypot(dx, dy) < 6) return;
      beginDrag(e);
    }
    if (drag && drag.active) {
      e.preventDefault();
      moveDrag(e.clientX, e.clientY);
    }
  }

  function onPointerUp(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const d = drag;
    if (!d.active) {
      drag = null;
      toggleSelection(d.id);
      return;
    }
    const box = boxAt(e.clientX, e.clientY) || d.over;
    drag = null;
    if (d.over) d.over.classList.remove('is-over');
    if (box) {
      tryPlace(d.id, box, d.ghost, d.itemEl);
    } else {
      d.itemEl.classList.remove('is-dragging');
      if (d.ghost) {
        d.ghost.classList.add('is-fade');
        setTimeout(() => d.ghost.remove(), 240);
      }
    }
  }

  function onPointerCancel(e) {
    if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.pointerId)) return;
    if (drag.ghost) drag.ghost.remove();
    if (drag.itemEl) drag.itemEl.classList.remove('is-dragging');
    if (drag.over) drag.over.classList.remove('is-over');
    drag = null;
  }

  /* ─────────────── Действия и маршрутизация ─────────────── */

  function toggleSound() {
    state.sound = !state.sound;
    save();
    $$('.sound-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(state.sound));
      btn.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
    });
    if (state.sound) {
      sfx.click();
      toast('Звук включён.', 'good');
    } else {
      toast('Звук выключен.');
    }
  }

  function handleAction(actEl) {
    const action = actEl.dataset.action;
    switch (action) {
      case 'toggle-sound': toggleSound(); break;
      case 'open-help': sfx.click(); openHelp(); break;
      case 'close-modal': closeModal(); break;
      case 'open-completion': openCompletion(false); break;
      case 'replay': startReplay(); break;
      case 'verdict': handleVerdict(Number(actEl.dataset.idx), actEl); break;
      case 'hint': useHint(); break;
      case 'sniff': useSniff(); break;
      case 'secret': openSecret(actEl); break;
      case 'reset-progress': openConfirmReset(); break;
      case 'confirm-reset': confirmReset(); break;
      default: break;
    }
  }

  function onClick(e) {
    if (e.target instanceof Element && e.target.classList.contains('modal-backdrop')) {
      if (modal && modal.dismissible) closeModal();
      return;
    }
    const actEl = e.target.closest ? e.target.closest('[data-action]') : null;
    if (actEl) {
      e.preventDefault();
      handleAction(actEl);
      return;
    }
    const boxEl = e.target.closest ? e.target.closest('.box') : null;
    if (boxEl) { handleBoxClick(boxEl); return; }
    const itemEl = e.target.closest ? e.target.closest('.item') : null;
    if (itemEl && e.detail === 0) toggleSelection(itemEl.dataset.id);
  }

  function onKeyDown(e) {
    if (modal) {
      if (e.key === 'Escape') {
        if (modal.dismissible) { e.preventDefault(); closeModal(); }
        return;
      }
      if (e.key === 'Tab') { trapFocus(e); return; }
    }
    if (e.key === 'Escape' && selectedId) { deselect(); }
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/');
    const name = parts[0];
    if (name === 'cases') return { name: 'cases' };
    if (name === 'archive') return { name: 'archive' };
    if (name === 'play') {
      const id = parseInt(parts[1], 10);
      if (id) return { name: 'play', id };
      return { name: 'cases' };
    }
    return { name: 'home' };
  }

  function render() {
    cleanupPlay();
    clearModalDOM();

    let route = parseRoute();
    const app = document.getElementById('app');
    if (!app) return;

    if (route.name === 'play') {
      const level = LEVELS.find((l) => l.id === route.id);
      if (!level) { location.replace('#cases'); return; }
      if (!isUnlocked(level)) {
        toast('Сначала закройте предыдущее дело — тогда откроется это.', 'bad');
        location.replace('#cases');
        return;
      }
      currentRoute = route;
      document.title = `${level.title} · Граф Аверин`;
      const result = state.results[level.id] || null;
      let attempt = state.attempts[level.id] || null;
      if (!attempt && !result) {
        attempt = freshAttempt();
        state.attempts[level.id] = attempt;
        save();
      }
      if (attempt) {
        const valid = new Set(level.items.map((it) => it.id));
        attempt.placed = (Array.isArray(attempt.placed) ? attempt.placed : []).filter((id) => valid.has(id));
      }
      const mode = attempt ? 'active' : 'done';
      app.innerHTML = headerHTML('cases') + `<main id="main" tabindex="-1">${playHTML(level, mode, attempt, result)}</main>`;
      setupPlay(level);
      window.scrollTo(0, 0);
      syncTgBack();
      return;
    }

    if (route.name === 'cases') {
      currentRoute = route;
      document.title = 'Дела · Граф Аверин';
      app.innerHTML = headerHTML('cases') + `<main id="main" tabindex="-1">${casesHTML()}</main>`;
    } else if (route.name === 'archive') {
      currentRoute = route;
      document.title = 'Дневник сыщика · Граф Аверин';
      app.innerHTML = headerHTML('archive') + `<main id="main" tabindex="-1">${archiveHTML()}</main>`;
    } else {
      currentRoute = { name: 'home' };
      if (location.hash !== '#home') history.replaceState(null, '', '#home');
      document.title = 'Граф Аверин · Уютные дела';
      app.innerHTML = headerHTML('home') + `<main id="main" tabindex="-1">${homeHTML()}</main>`;
    }
    window.scrollTo(0, 0);
    syncTgBack();
  }

  /* ─────────────── Слушатели и запуск ─────────────── */

  document.addEventListener('click', onClick);
  document.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: false });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerCancel);
  window.addEventListener('blur', () => { if (drag) onPointerCancel(); });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('hashchange', render);

  if (!location.hash) history.replaceState(null, '', '#home');

  function startApp() {
    if (isTg()) tgInit();
    render();
  }

  // В Telegram сначала подтягиваем облачное сохранение, затем рисуем экран
  if (isTg() && tgApp().CloudStorage) {
    let started = false;
    const start = () => { if (started) return; started = true; startApp(); };
    const fallback = setTimeout(() => { tgCloudReady = true; start(); }, 1800);
    tgCloudLoad((cloud) => {
      const cloudState = cloud && typeof cloud === 'object' ? sanitizeState(cloud) : null;
      if (cloudState && cloudState.ts > (Number(state.ts) || 0)) {
        state = cloudState;
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (err) { /* ignore */ }
      }
      tgCloudReady = true;
      clearTimeout(fallback);
      start();
      if (!cloudState || cloudState.ts < (Number(state.ts) || 0)) tgCloudSave();
    });
  } else {
    startApp();
  }

  // PWA: офлайн-кеш и запуск с экрана «Домой» (работает на HTTPS или localhost)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
