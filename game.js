/* Граф Аверин · Уютные дела — логика игры */
(function () {
  'use strict';

  const LEVELS = window.LEVELS || [];
  const PARTS = window.PARTS || {};
  const CAT_FULL = window.CAT_FULL || '';
  const CAT_AVATAR = window.CAT_AVATAR || '';
  const ROOMS = window.ROOMS || {};
  const iconSvg = (name) => (window.iconSvg ? window.iconSvg(name) : '');
  const BONUSES = window.CAT_BONUSES || [];
  const BONUS_ART = window.CAT_BONUS_ART || {};
  const BONUS_BY_LEVEL = new Map(BONUSES.map((b) => [b.level, b]));
  const LEVEL_BY_ID = new Map(LEVELS.map((L) => [L.id, L]));
  const KUZIA_STORIES = Array.isArray(window.KUZIA_STORIES) ? window.KUZIA_STORIES : [];
  const BOOK_STORIES = Array.isArray(window.BOOK_RETELLINGS) ? window.BOOK_RETELLINGS : [];
  const BOOK_QUIZ = Array.isArray(window.BOOK_QUIZ) ? window.BOOK_QUIZ : [];
  const NY_CHAPTERS = Array.isArray(window.NEW_YEAR_CHAPTERS) ? window.NEW_YEAR_CHAPTERS.slice().sort((a, b) => a.n - b.n) : [];
  const NY_LEVELS = Array.isArray(window.NY_LEVELS) ? window.NY_LEVELS.slice().sort((a, b) => a.n - b.n) : [];
  const NY_BY_N = new Map(NY_LEVELS.map((L) => [L.n, L]));
  const NY_BY_ID = new Map(NY_LEVELS.map((L) => [L.id, L]));
  const LEVEL_BY_ID_ALL = new Map(LEVELS.concat(NY_LEVELS).map((L) => [L.id, L]));
  const findLevel = (id) => LEVEL_BY_ID_ALL.get(Number(id)) || null;
  const isNy = (L) => {
    if (L == null) return false;
    if (typeof L === 'object') return !!(NY_BY_ID.has(L.id) && L.ny !== false);
    return NY_BY_ID.has(Number(L));
  };
  const bagOf = (L) => (isNy(L) ? state.ny : state);
  const ARCHIVE_TABS = [
    { id: 'lore', label: 'Находки Кузи' },
    { id: 'secrets', label: '20 секретов Сеи и Фриды' },
    { id: 'verdict', label: 'Выводы сыщика' },
    { id: 'kuzia', label: 'Кузины расследования' },
    { id: 'book', label: 'Книга за 300 рассказов' },
    { id: 'cards', label: 'Карточки дел' },
    { id: 'daily', label: 'След дня' },
    { id: 'trophies', label: 'Награды сыщика' },
    { id: 'dossier', label: 'Досье сыщика' },
    { id: 'rating', label: 'Рейтинг сыщиков' },
  ];
  const LEVEL_ART = typeof window.levelArt === 'function' ? window.levelArt : null;
  const KZ_TYPES = [
    { id: 'fish', name: 'Рыбка', icon: 'fish', soft: '#d7eef1', deep: '#3f8593' },
    { id: 'yarn', name: 'Клубок', icon: 'yarn', soft: '#f6dfe5', deep: '#9a4055' },
    { id: 'vatrushka', name: 'Ватрушка', icon: 'vatrushka', soft: '#f8e8cd', deep: '#b4762d' },
    { id: 'notebook', name: 'Блокнот', icon: 'notebook', soft: '#e1ead9', deep: '#536b4f' },
    { id: 'key', name: 'Ключ', icon: 'key', soft: '#f3e6c4', deep: '#8e6b2c' },
    { id: 'candle', name: 'Свеча', icon: 'candle', soft: '#fbe6d2', deep: '#a85a2b' },
  ];
  const SAVE_BASE = 'grafin-tidy-v2';
  const TOTAL_ITEMS = LEVELS.reduce((sum, l) => sum + l.items.length, 0);
  const UNIQUE_ITEMS = window.ICONS ? Object.keys(window.ICONS).length : TOTAL_ITEMS;
  const STARS_MAX = LEVELS.length * 3;
  const MOTES = [[14, 30, 0.0, 5.2], [26, 62, 1.1, 6.4], [41, 24, 2.2, 4.8], [55, 70, 0.7, 7.0], [68, 34, 1.8, 5.6], [79, 58, 2.9, 6.1], [88, 26, 0.4, 5.0], [33, 82, 2.4, 6.8], [61, 16, 1.5, 5.4], [9, 74, 3.1, 6.6]];
  const LIST_BATCH = 12;
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_STANDALONE = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  /* ─────────────── Telegram Mini App ─────────────── */

  const tgApp = () => (window.Telegram && window.Telegram.WebApp) || null;
  const isTg = () => {
    const t = tgApp();
    return !!(t && t.initData !== undefined && (t.initData || (t.platform && t.platform !== 'unknown')));
  };
  function tgUser() {
    const t = tgApp();
    if (!t) return null;
    try {
      if (t.initDataUnsafe && t.initDataUnsafe.user && t.initDataUnsafe.user.id != null) return t.initDataUnsafe.user;
      if (typeof t.initData === 'string' && t.initData) {
        const part = t.initData.split('&').find((p) => p.indexOf('user=') === 0);
        if (part) return JSON.parse(decodeURIComponent(part.slice(5)));
      }
    } catch (err) { /* ignore */ }
    return null;
  }
  const tgUid = () => {
    const u = tgUser();
    return u && u.id != null ? String(u.id) : '';
  };
  const saveKey = () => (tgUid() ? SAVE_BASE + ':tg:' + tgUid() : SAVE_BASE);

  /* Telegram Serverless: проверенный initData платформа добавляет к вызовам сама.
     Если endpoint недоступен (браузер, старая версия клиента), возвращаем null —
     игра продолжает работать на localStorage и CloudStorage. */
  const tgServerless = () => {
    const t = tgApp();
    return t && t.Serverless && typeof t.Serverless.call === 'function' ? t.Serverless : null;
  };
  function serverCall(name, payload, timeout = 5000) {
    const s = tgServerless();
    if (!s) return Promise.resolve(null);
    return new Promise((resolve) => {
      let settled = false;
      let timer = 0;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      };
      timer = setTimeout(() => finish(null), timeout);
      try {
        s.call(name, payload || {}, (err, result) => {
          if (err) { finish(null); return; }
          finish(result && typeof result === 'object' ? result : null);
        });
      } catch (err) { finish(null); }
    });
  }
  const escHtml = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
  const catName = (cat) => (cat === 'seya' ? 'Сея' : 'Фрида');
  const catGen = (cat) => (cat === 'seya' ? 'Сеи' : 'Фриды');
  const catFull = (cat) => (cat === 'seya' ? 'Сея, рыжая кошка' : 'Фрида, чёрная кошка');
  const catSub = (cat) => (cat === 'seya'
    ? 'Рыжая кошка семьи Дьяченко · любит уют, выпечку и солнце'
    : 'Чёрная кошка семьи Дьяченко · хранит тишину, сны и ночной покой');

  const DIFFICULTIES = {
    easy: {
      id: 'easy', name: 'Уютная', tag: 'Легко',
      desc: '16 предметов в 4 коробках, 5 подсказок. «Три в ряд»: 6×6, 4 фишки, 22 хода, 2 нюха.',
      item: 1.12, hints: 5, three: 2, two: 5, items: 16, extraBox: 0,
      kz: { board: 6, types: 4, moves: 22, targetMul: 0.7, clueDelta: -1, nose: 2 },
    },
    normal: {
      id: 'normal', name: 'Сыщик', tag: 'Средне',
      desc: '36 предметов, 4 коробки и временная коробка для 5 вещей, 3 подсказки. «Три в ряд»: 6×6, 5 фишек, 17 ходов.',
      item: 1, hints: 3, three: 1, two: 4, items: 36, extraBox: 5,
      kz: { board: 6, types: 5, moves: 17, targetMul: 1, clueDelta: 0, nose: 1 },
    },
    hard: {
      id: 'hard', name: 'Туман', tag: 'Сложно',
      desc: '72 уникальных предмета, 4 коробки и временная коробка для 5 вещей, 2 подсказки. «Три в ряд»: 7×7, 6 фишек, 15 ходов.',
      item: 0.88, hints: 2, three: 0, two: 2, items: 72, extraBox: 5,
      kz: { board: 7, types: 6, moves: 15, targetMul: 1, clueDelta: 1, nose: 1 },
    },
  };
  const diffCfg = () => DIFFICULTIES[state.difficulty] || DIFFICULTIES.normal;

  /* ─────────────── Главы расследования: 10 глав по 30 дел ─────────────── */
  const CHAPTERS = [
    {
      n: 1, roman: 'I', title: 'Утро на Фонтанке', seal: 'Печать Фонтанки',
      letter: 'Доброе утро, юный сыщик. Фонтанка просыпается раньше города: чайник свистит, Кузя потягивается, а на столе уже лежит первое дело. Начните с малого — внимательность важнее спешки.',
      kuzia: 'Я проверил все коробки. Две. Ну, почти проверил.',
    },
    {
      n: 2, roman: 'II', title: 'Тени Летнего сада', seal: 'Печать Летнего сада',
      letter: 'Летний сад прячет тени за мраморными статуями. Не всякая тень — преступление, но каждая стоит взгляда. Ищите то, что выбивается из узора.',
      kuzia: 'Там пахнет сыростью и приключениями. И немного воробьями.',
    },
    {
      n: 3, roman: 'III', title: 'Тайны Невского проспекта', seal: 'Печать Невского',
      letter: 'Невский шумит, торгуется и спешит. В этом потоке легко потерять и вещь, и мысль. Запоминайте детали: проспект сам подскажет, где спрятано лишнее.',
      kuzia: 'Сколько вывесок! Я чуть не заблудился между булочной и булочной.',
    },
    {
      n: 4, roman: 'IV', title: 'Полночь на Мойке', seal: 'Печать Мойки',
      letter: 'На Мойке время будто замедляется, и ночью здесь слышно больше, чем днём. Самое запутанное дело раскрывается, если не бояться темноты.',
      kuzia: 'Я не боюсь темноты. Я просто громко мяукаю в её сторону.',
    },
    {
      n: 5, roman: 'V', title: 'Письма с Васильевского острова', seal: 'Печать Васильевского острова',
      letter: 'С Васильевского острова приходят письма, которые хранят больше секретов, чем строчки на бумаге. Учитесь читать между строк — и смотреть по сторонам.',
      kuzia: 'Письма пахнут чернилами. И, кажется, котлетами.',
    },
    {
      n: 6, roman: 'VI', title: 'Туманы Петроградской стороны', seal: 'Печать Петроградской стороны',
      letter: 'Туман на Петроградской стороне скрывает дома, но не скрывает порядка. Если сомневаетесь — вернитесь к началу и посмотрите ещё раз.',
      kuzia: 'В туман я выхожу только по важным делам. И за рыбой.',
    },
    {
      n: 7, roman: 'VII', title: 'Огни Кронштадта', seal: 'Печать Кронштадта',
      letter: 'В Кронштадте огни маяков указывают путь кораблям, а внимательному сыщику — дорогу к разгадке. Держите курс и не отпускайте мелочей.',
      kuzia: 'Море! Ветер! Я гордый морской кот. Почти.',
    },
    {
      n: 8, roman: 'VIII', title: 'Легенды старого Петербурга', seal: 'Печать старых легенд',
      letter: 'Старый город помнит то, о чём молчат архивы. Легенды — не выдумка, а подсказка для тех, кто умеет слушать.',
      kuzia: 'Тут даже мыши рассказывают истории. Я слушаю, но с осторожностью.',
    },
    {
      n: 9, roman: 'IX', title: 'Сумерки над Пустошью', seal: 'Печать Пустоши',
      letter: 'За городом, где тени удлиняются, а звук уходит в траву, проверяется настоящий сыщик. Будьте собранны: в сумерках решает каждая деталь.',
      kuzia: 'Пустошь — это место без дивана. Я взял с собой валерьянку.',
    },
    {
      n: 10, roman: 'X', title: 'Последнее дело графа', seal: 'Печать графа Аверина',
      letter: 'Это последнее дело в нашей папке, но не последнее в вашей практике. Спасибо, что дошли со мной до конца. Теперь ваш черёд вести расследование.',
      kuzia: 'Я всегда знал, что вы справитесь. Даже когда делал вид, что сплю.',
    },
  ];
  const CHAPTER_SIZE = 30;
  CHAPTERS.forEach((ch) => { ch.from = (ch.n - 1) * CHAPTER_SIZE + 1; ch.to = ch.n * CHAPTER_SIZE; });

  /* ─────────────── Комнаты по сложности: 16 / 36 / 72 предмета ─────────────── */

  const ROOM_FULL_CACHE = new Map();
  const ROOM_CACHE = new Map();
  let ROOM_CAT_POOLS = null;
  let ROOM_ICON_POOL = null;
  const ROOM_NEW_ITEMS = [
    { icon: 'gingerbread', name: 'Пряник' },
    { icon: 'honey', name: 'Медок' },
    { icon: 'creamer', name: 'Сливки' },
    { icon: 'bowl', name: 'Миска' },
    { icon: 'bell', name: 'Бубенчик' },
    { icon: 'slipper', name: 'Тапок' },
    { icon: 'catnip', name: 'Кошачья мята' },
    { icon: 'ribbon', name: 'Ленточка' },
    { icon: 'cushion', name: 'Подушечка' },
  ];
  const ROOM_CAT_THEMES = {
    evidence: ['detective'], clues: ['detective'], clues8: ['detective'], clues9: ['detective'], evidence10: ['detective'], traces: ['detective'], service: ['detective'],
    papers: ['detective', 'home'], money: ['detective', 'home'], office: ['detective', 'home'], secrets: ['magic', 'detective'],
    magic: ['magic'], magic5: ['magic'], magic6: ['magic'], light: ['magic', 'home'], light4: ['magic', 'home'], waste: ['magic'],
    tea: ['food'], baking: ['food'], dishes: ['food'], snack: ['food'], table3: ['food'], table6: ['food'], feast: ['food', 'holiday'], warm: ['food', 'home'], warmth: ['food', 'home', 'pets'],
    kuzia: ['pets'], kuzia2: ['pets'], beasts: ['pets'], pets: ['pets'], garden: ['home', 'pets'], care: ['pets', 'home'],
    china: ['home', 'magic'], boy: ['home', 'detective'], estate: ['home', 'detective'], luxury: ['home', 'detective'], toilet: ['home', 'fashion'], beauty: ['fashion', 'home'], wardrobe: ['fashion', 'home'], decor: ['home', 'holiday'], gifts: ['holiday', 'home'], winter: ['home', 'holiday'], help: ['home', 'care'], medicine: ['home', 'care'],
  };
  const ROOM_ICON_THEMES = {
    magnifier: ['detective'], photo: ['detective'], key: ['detective', 'home'], notebook: ['detective'], orb: ['magic'], candle: ['magic', 'home'], cards: ['magic'], amulet: ['magic'],
    cup: ['food'], pirozhok: ['food'], jam: ['food'], lemon: ['food'], fish: ['food', 'pets'], yarn: ['pets', 'home'], feather: ['pets', 'home'], mouse: ['pets'],
    vatrushka: ['food'], sushki: ['food'], plyushka: ['food'], samovar: ['food'], teapot: ['food'], sugar_bowl: ['food'],
    cap: ['detective', 'fashion'], whistle: ['detective'], handcuffs: ['detective'], folder: ['detective', 'home'], candelabra: ['magic', 'home'], lantern: ['magic', 'home'], matches: ['magic', 'home'],
    fan: ['fashion', 'home'], gloves: ['fashion', 'home'], brooch: ['fashion', 'magic'], mirror: ['magic', 'fashion', 'home'], glass: ['food'], cake: ['food', 'holiday'], bottle: ['food'], apple: ['food'], mask: ['detective', 'magic', 'holiday'],
    letter: ['detective'], casket: ['magic', 'home'], flashlight: ['detective', 'home'], paw: ['pets', 'detective'], note: ['detective'], bandage: ['home', 'care'], potion: ['magic', 'home'], scarf: ['fashion', 'home'], hotwater: ['home', 'care'],
    rune: ['magic'], crystal: ['magic'], shard: ['magic'], stardust: ['magic'], blanket: ['pets', 'home'], vase: ['home', 'magic'], screen: ['home'], ring: ['magic', 'fashion'], spoon: ['food'], book: ['detective', 'home'], glasses: ['detective'], typewriter: ['detective'], stamp: ['detective'], gramophone: ['home'], umbrella: ['home', 'fashion'],
    lynx: ['pets'], owl: ['pets', 'home'], fox: ['pets', 'detective'], snake: ['pets'], badger: ['pets'], collar: ['pets', 'detective'], lantern_cn: ['home', 'magic'], portrait: ['detective', 'home'], clock: ['detective', 'home'],
    gingerbread: ['food', 'holiday'], honey: ['food'], creamer: ['food'], bowl: ['pets', 'food'], bell: ['pets', 'holiday'], slipper: ['pets', 'home'], catnip: ['pets'], ribbon: ['pets', 'fashion', 'holiday'], cushion: ['pets', 'home'],
  };

  function roomRng(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function roomHash(text) {
    let h = 2166136261;
    const str = String(text);
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function roomShuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function roomCategoryPools() {
    if (ROOM_CAT_POOLS) return ROOM_CAT_POOLS;
    const map = new Map();
    const add = (it) => {
      if (!it || !it.icon || !it.name || !it.cat) return;
      if (window.ICONS && !window.ICONS[it.icon]) return;
      if (!map.has(it.cat)) map.set(it.cat, []);
      const arr = map.get(it.cat);
      if (!arr.some((x) => x.icon === it.icon && x.name === it.name)) arr.push({ icon: it.icon, name: it.name });
    };
    LEVELS.forEach((L) => (L.items || []).forEach(add));
    NY_LEVELS.forEach((L) => (L.items || []).forEach(add));
    ROOM_CAT_POOLS = map;
    return map;
  }

  function roomIconPool() {
    if (ROOM_ICON_POOL) return ROOM_ICON_POOL;
    const map = new Map();
    const add = (icon, name) => {
      if (!icon || !name || map.has(icon)) return;
      if (window.ICONS && !window.ICONS[icon]) return;
      map.set(icon, { icon, name });
    };
    LEVELS.forEach((L) => (L.items || []).forEach((it) => add(it.icon, it.name)));
    NY_LEVELS.forEach((L) => (L.items || []).forEach((it) => add(it.icon, it.name)));
    ROOM_NEW_ITEMS.forEach((it) => add(it.icon, it.name));
    ROOM_ICON_POOL = Array.from(map.values());
    return ROOM_ICON_POOL;
  }

  function fullRoomItemsFor(level) {
    if (ROOM_FULL_CACHE.has(level.id)) return ROOM_FULL_CACHE.get(level.id);
    const pools = roomCategoryPools();
    const iconPool = roomIconPool();
    const canonical = new Map(iconPool.map((p) => [p.icon, p]));
    const usedIcons = new Set();
    const usedNames = new Set();
    const lists = [];
    const addItem = (entry, icon, name) => {
      if (entry.list.length >= 18 || usedIcons.has(icon) || usedNames.has(name)) return false;
      const idx = entry.list.length;
      entry.list.push({
        icon, name, cat: entry.cat.id, category: entry.cat, levelId: level.id,
        id: `${level.id}-${entry.cat.id}-${idx}`, x: 0, y: 0, r: 0, s: 1,
      });
      usedIcons.add(icon);
      usedNames.add(name);
      return true;
    };
    level.categories.forEach((cat) => {
      const entry = { cat, list: [] };
      lists.push(entry);
      (level.items || []).filter((it) => it.cat === cat.id).forEach((it) => {
        if (usedIcons.has(it.icon) || usedNames.has(it.name)) return;
        entry.list.push({ ...it });
        usedIcons.add(it.icon);
        usedNames.add(it.name);
      });
      const rng = roomRng(roomHash(`${level.id}:${cat.id}:pool`));
      const ownPool = roomShuffle((pools.get(cat.id) || []).map((p) => canonical.get(p.icon) || p), rng);
      ownPool.forEach((p) => addItem(entry, p.icon, p.name));
    });
    const remaining = roomShuffle(iconPool.filter((p) => !usedIcons.has(p.icon) && !usedNames.has(p.name)), roomRng(roomHash(`${level.id}:global`)));
    while (remaining.length && lists.some((entry) => entry.list.length < 18)) {
      let added = false;
      lists.forEach((entry) => {
        if (entry.list.length >= 18 || !remaining.length) return;
        const themes = ROOM_CAT_THEMES[entry.cat.id] || [];
        let bestIdx = 0;
        let bestScore = -1;
        for (let i = 0; i < remaining.length; i += 1) {
          const iconThemes = ROOM_ICON_THEMES[remaining[i].icon] || [];
          const score = iconThemes.reduce((n, t) => n + (themes.indexOf(t) >= 0 ? 1 : 0), 0);
          if (score > bestScore) { bestScore = score; bestIdx = i; }
        }
        const pick = remaining.splice(bestIdx, 1)[0];
        if (addItem(entry, pick.icon, pick.name)) added = true;
      });
      if (!added) break;
    }
    const result = [];
    lists.forEach((entry) => result.push(...entry.list));
    ROOM_FULL_CACHE.set(level.id, result);
    return result;
  }

  function placeRoomItems(level, items, modeId) {
    const rng = roomRng(roomHash(`${level.id}:${modeId}:place`));
    const n = items.length;
    if (modeId === 'easy') {
      items.forEach((it, i) => {
        it.x = Number.isFinite(Number(it.x)) ? Number(it.x) : 50;
        it.y = Number.isFinite(Number(it.y)) ? Number(it.y) : 50;
        it.r = Number(it.r) || 0;
        it.s = Number(it.s) || 1;
        it.z = 2 + i;
      });
      return;
    }
    // Россыпь по всему полю: предметы случайно распределяются по ячейкам
    // без привязки к категориям, со случайным поворотом, масштабом и слоем.
    const xMin = 8;
    const xMax = 92;
    const yMin = 15;
    const yMax = 92;
    const cols = Math.max(1, Math.ceil(Math.sqrt(n * 1.15)));
    const rows = Math.max(1, Math.ceil(n / cols));
    const cellW = (xMax - xMin) / cols;
    const cellH = (yMax - yMin) / rows;
    const cells = roomShuffle(Array.from({ length: cols * rows }, (_, i) => i), rng).slice(0, n);
    const order = roomShuffle(items.map((_, i) => i), rng);
    const zOrder = roomShuffle(items.map((_, i) => i), rng);
    const zOf = new Map(zOrder.map((idx, pos) => [idx, 2 + pos]));
    const avoid = [];
    if (level.secret && Number.isFinite(Number(level.secret.x))) avoid.push([Number(level.secret.x), Number(level.secret.y)]);
    const bonus = BONUS_BY_LEVEL.get(level.id);
    if (bonus) avoid.push([bonus.x, bonus.y]);
    order.forEach((idx, k) => {
      const it = items[idx];
      const cell = cells[k];
      const col = cell % cols;
      const row = Math.floor(cell / cols);
      let x = 50;
      let y = 50;
      for (let attempt = 0; attempt < 12; attempt += 1) {
        x = xMin + (col + 0.5 + (rng() - 0.5) * 0.96) * cellW;
        y = yMin + (row + 0.5 + (rng() - 0.5) * 0.96) * cellH;
        const blocked = avoid.some(([ax, ay]) => Math.abs(x - ax) < 9 && Math.abs(y - ay) < 11);
        if (!blocked) break;
      }
      it.x = Math.round(Math.max(xMin, Math.min(xMax, x)) * 10) / 10;
      it.y = Math.round(Math.max(yMin, Math.min(yMax, y)) * 10) / 10;
      it.r = Math.round(rng() * 42 - 21);
      it.s = Math.round((0.97 + rng() * 0.08) * 100) / 100;
      it.z = zOf.get(idx) || (2 + idx);
    });
  }

  function roomFor(level, diffId) {
    let modeId = DIFFICULTIES[diffId] ? diffId : '';
    if (!modeId) {
      const cur = (typeof state !== 'undefined' && state && DIFFICULTIES[state.difficulty]) ? state.difficulty : 'normal';
      modeId = cur;
    }
    const key = `${level.id}:${modeId}`;
    if (ROOM_CACHE.has(key)) return ROOM_CACHE.get(key);
    const cfg = DIFFICULTIES[modeId];
    const full = fullRoomItemsFor(level);
    const catCount = Math.max(1, level.categories.length);
    const perCat = Math.round(cfg.items / catCount);
    const items = [];
    level.categories.forEach((cat) => {
      const list = full.filter((it) => it.cat === cat.id);
      items.push(...list.slice(0, perCat).map((it) => ({ ...it })));
    });
    placeRoomItems(level, items, modeId);
    const categories = level.categories.map((c) => ({
      id: c.id, name: c.name, color: c.color, soft: c.soft,
    }));
    if (cfg.extraBox) {
      categories.push({
        id: 'bonus', name: 'Любые 5 вещей', color: '#a8772e', soft: '#f5e8cf',
        wildcard: true, capacity: cfg.extraBox,
      });
    }
    const room = {
      L: level, difficulty: modeId, items, categories,
      wildcard: !!cfg.extraBox, itemCount: items.length,
    };
    ROOM_CACHE.set(key, room);
    return room;
  }

  function reconcileAttempt(level, attempt, room) {
    if (!attempt) return attempt;
    if (!attempt.assign || typeof attempt.assign !== 'object') attempt.assign = {};
    const itemMap = new Map(room.items.map((it) => [it.id, it]));
    const validCats = new Set(room.categories.map((c) => c.id));
    const wild = room.categories.find((c) => c.wildcard);
    const arr = Array.isArray(attempt.placed) ? attempt.placed : [];
    const placed = [];
    const assign = {};
    let bonusCount = 0;
    arr.forEach((id) => {
      if (placed.indexOf(id) >= 0) return;
      const it = itemMap.get(id);
      if (!it) return;
      placed.push(id);
      let cat = attempt.assign[id];
      if (cat === 'bonus') {
        if (!wild || bonusCount >= (wild.capacity || 5)) cat = it.cat;
        else bonusCount += 1;
      } else if (cat !== it.cat) {
        cat = it.cat;
      }
      if (!validCats.has(cat)) cat = it.cat;
      assign[id] = cat;
    });
    attempt.placed = placed;
    attempt.assign = assign;
    return attempt;
  }

  function cleanAttempt(level, a) {
    const tmp = {
      placed: Array.isArray(a.placed) ? a.placed : [],
      assign: a.assign && typeof a.assign === 'object' ? { ...a.assign } : {},
      errors: Math.max(0, Math.floor(Number(a.errors)) || 0),
      hints: Math.max(0, Math.min(5, Math.floor(Number(a.hints)) || 0)),
      kuzia: a.kuzia ? 1 : 0,
    };
    return reconcileAttempt(level, tmp, roomFor(level, 'hard'));
  }

  const SNIFF_MAX = 3;
  const SNIFF_REGEN = 4 * 60 * 1000;
  const KUZIA_REFUSALS = [
    'Фух! Нос перегрелся. Дай хвосту отдохнуть — ещё {time}, и я снова в деле.',
    'Кузя не может нюхать: усы требуют чая с ватрушкой. Возвращайся через {time}.',
    'Я не упрямый, я экономный! Нос в отпуске ещё {time}.',
    'Ой-ой, лапы устали бегать за уликами. Передохну {time} — и снова помогу.',
    'Демон на перекуре: унюхал что-то вкусное и отвлёкся. Ждать {time}.',
    'Нюх-то есть, да сил нет! Дай мне {time} на сон у камина.',
    'Кузя объявляет технический перерыв: {time} тишины и никакого перца.',
  ];
  function sniffState(levelId, now) {
    const t = now || Date.now();
    const bag = bagOf(levelId);
    const cur = bag.sniff[levelId];
    let charges = cur ? Math.max(0, Math.min(SNIFF_MAX, cur.charges | 0)) : SNIFF_MAX;
    let nextAt = cur ? Math.max(0, Number(cur.nextAt) || 0) : 0;
    let grew = false;
    if (charges >= SNIFF_MAX) {
      nextAt = 0;
    } else {
      if (!nextAt) nextAt = t + SNIFF_REGEN;
      if (t >= nextAt) {
        const add = Math.floor((t - nextAt) / SNIFF_REGEN) + 1;
        const next = Math.min(SNIFF_MAX, charges + add);
        grew = next > charges;
        charges = next;
        nextAt = charges >= SNIFF_MAX ? 0 : nextAt + add * SNIFF_REGEN;
      }
    }
    if (!cur || cur.charges !== charges || cur.nextAt !== nextAt) {
      bag.sniff[levelId] = { charges, nextAt };
      if (grew) save();
    }
    return { charges, nextAt, grew };
  }
  const fmtWait = (ms) => {
    const sec = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  };
  const sniffTitle = (st) => (st.charges <= 0
    ? 'Кузя · ' + fmtWait(st.nextAt - Date.now())
    : 'Кузя · ' + st.charges + '/' + SNIFF_MAX);
  const sniffSub = (st) => (st.charges <= 0
    ? 'отдыхает · след'
    : 'подсветит предмет');

  function tgHaptic(kind) {
    if (!isTg() || state.vibration === false) return;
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
    share: line('<path d="M12 15.4V4.2m0 0L7.8 8.4M12 4.2l4.2 4.2"/><path d="M5.2 13.6v4.4a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2v-4.4"/>'),
    bot: line('<path d="M20.6 3.8 3.4 10.7l5.4 2.2 2.2 5.4 9.6-14.5z"/><path d="m8.8 12.9 11.8-9.1"/>'),
    crown: solid('<path d="M3 7.5l4.7 3L12 4.5l4.3 6 4.7-3-1.6 9.1a1 1 0 0 1-1 .8H5.6a1 1 0 0 1-1-.8L3 7.5z"/>'),
    alert: line('<path d="M12 4 3.2 20h17.6L12 4z"/><path d="M12 10v4.2"/><circle cx="12" cy="17" r=".95" fill="currentColor" stroke="none"/>'),
    info: line('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.2"/><circle cx="12" cy="7.6" r=".95" fill="currentColor" stroke="none"/>'),
    home: line('<path d="M4 11.2 12 4.4l8 6.8"/><path d="M6.2 9.8v9.6h11.6V9.8"/><path d="M10 19.4v-5.2h4v5.2"/>'),
    fullscreen: line('<path d="M4.5 9V4.5H9M15 4.5h4.5V9M19.5 15v4.5H15M9 19.5H4.5V15"/>'),
    fullscreenExit: line('<path d="M9 4.5V9H4.5M19.5 9H15V4.5M15 19.5V15h4.5M4.5 15H9v4.5"/>'),
    settings: line('<circle cx="12" cy="12" r="3.2"/><path d="M12 3.2v2.4M12 18.4v2.4M3.2 12h2.4M18.4 12h2.4M5.8 5.8l1.7 1.7M16.5 16.5l1.7 1.7M18.2 5.8l-1.7 1.7M7.5 16.5l-1.7 1.7"/>'),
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

  function pageWord(n) {
    const a = Math.abs(n) % 100, b = a % 10;
    const word = a > 10 && a < 20 ? 'страниц' : b === 1 ? 'страница' : b >= 2 && b <= 4 ? 'страницы' : 'страниц';
    return n + ' ' + word;
  }

  function partWord(n) {
    return n + ' ' + pluralWord(n, 'часть', 'части', 'частей');
  }

  function pluralWord(n, one, few, many) {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b === 1) return one;
    if (b >= 2 && b <= 4) return few;
    return many;
  }

  function bookStory(id) {
    const s = BOOK_STORIES[id - 1];
    if (!s) return null;
    const short = typeof s === 'string'
      ? { title: 'Рассказ ' + id, text: s }
      : { title: s.title || ('Рассказ ' + id), text: s.text || '' };
    let pages = null;
    try {
      if (typeof window.BOOK_STORY_PAGES === 'function') pages = window.BOOK_STORY_PAGES(id);
    } catch (err) { pages = null; }
    if (!Array.isArray(pages) || !pages.length) pages = [[short.text]];
    return { title: short.title, text: short.text, pages, pageCount: pages.length };
  }

  function kuziaStory(level) {
    if (isNy(level) && level.kuziaStory) return { title: level.kuziaStory.title, text: level.kuziaStory.text };
    const s = KUZIA_STORIES.length
      ? KUZIA_STORIES[(level.id - 1) % KUZIA_STORIES.length]
      : { title: 'Кузина заметка', text: 'Кузя обнюхал «{title}» и остался доволен: «{theme}» — дело раскрыто.' };
    const theme = level.tagline.replace(new RegExp('^Дело\\s*№\\s*' + level.id + '\\s*·\\s*'), '');
    return {
      title: s.title || 'Кузина история',
      text: String(s.text || '').replace(/\{title\}/g, level.title).replace(/\{theme\}/g, theme),
    };
  }

  /* Арты для карточек дел — иллюстрации из Pinterest (по кругу на 300 дел). */
  const LEVEL_ART_SOURCES = [
    'assets/cards/card-averin.webp',
    'assets/cards/card-kuzia.webp',
    'assets/pinterest/art-red-hair.webp',
    'assets/cards/card-cabinet.webp',
    'assets/pinterest/art-red-coat.webp',
    'assets/cards/card-averin-kuzia.webp',
    'assets/pinterest/art-cat-man.webp',
    'assets/cards/card-tea.webp',
    'assets/pinterest/art-white-cat-mage.webp',
    'assets/cards/card-magic.webp',
    'assets/pinterest/art-white-dragon.webp',
    'assets/cards/card-dark.webp',
    'assets/pinterest/art-book-tower.webp',
    'assets/cards/card-night.webp',
    'assets/pinterest/art-cozy-desk.webp',
    'assets/cards/card-art-card.webp',
    'assets/pinterest/art-flower-book.webp',
    'assets/cards/card-trap.webp',
    'assets/cards/card-tarot.webp',
    'assets/cards/card-petersburg.webp',
  ];

  function levelArtHTML(level) {
    const id = Math.max(1, Number(level.id) || 1);
    const src = LEVEL_ART_SOURCES[(id - 1) % LEVEL_ART_SOURCES.length];
    return `<img src="${src}" alt="" loading="lazy" decoding="async">`;
  }

  /* ─────────────── Карточки за пройденные дела ─────────────── */
  const CASE_CARDS = [
    { id: 'averin', kind: 'character', name: 'Граф Аверин', role: 'Сыщик', img: 'assets/cards/card-averin.webp', quote: 'Порядок в вещах — первый шаг к порядку в мыслях.' },
    { id: 'kuzia', kind: 'character', name: 'Кузя', role: 'Демон-помощник', img: 'assets/cards/card-kuzia.webp', quote: 'Обнюхаю комнату — все улики будут на виду.' },
    { id: 'cabinet', kind: 'art', name: 'Кабинет на Фонтанке', role: 'Арт из Pinterest', img: 'assets/cards/card-cabinet.webp', quote: 'Чай, книги и верный кот — всё, что нужно сыщику.' },
    { id: 'averin-kuzia', kind: 'character', name: 'Аверин и Кузя', role: 'Сыщик и демон', img: 'assets/cards/card-averin-kuzia.webp', quote: 'Вместе раскроем любое дело.' },
    { id: 'tea', kind: 'art', name: 'Чаепитие', role: 'Арт из Pinterest', img: 'assets/cards/card-tea.webp', quote: 'За чашкой чая дело спорится веселее.' },
    { id: 'magic', kind: 'art', name: 'Магический ритуал', role: 'Арт из Pinterest', img: 'assets/cards/card-magic.webp', quote: 'Магия любит тишину и свечи.' },
    { id: 'dark', kind: 'art', name: 'Тёмные улики', role: 'Арт из Pinterest', img: 'assets/cards/card-dark.webp', quote: 'В Петербурге ночью оживает даже тень.' },
    { id: 'night', kind: 'art', name: 'Ночной дозор', role: 'Арт из Pinterest', img: 'assets/cards/card-night.webp', quote: 'Улики не ждут до утра.' },
    { id: 'art-card', kind: 'art', name: 'Граф Аверин', role: 'Арт из Pinterest', img: 'assets/cards/card-art-card.webp', quote: 'Каждое дело — новая глава.' },
    { id: 'trap', kind: 'art', name: 'Как поймать кота', role: 'Арт из Pinterest', img: 'assets/cards/card-trap.webp', quote: 'Коробка, плед и немного хитрости.' },
    { id: 'tarot', kind: 'art', name: 'Тайны старого дома', role: 'Арт из Pinterest', img: 'assets/cards/card-tarot.webp', quote: 'У каждой тени есть своя история.' },
    { id: 'petersburg', kind: 'art', name: 'Тень над Петербургом', role: 'Арт из Pinterest', img: 'assets/cards/card-petersburg.webp', quote: 'Город хранит больше тайн, чем кажется.' },
  ];
  const cardFor = (level) => CASE_CARDS[(Math.max(1, Number(level.id) || 1) - 1) % CASE_CARDS.length];
  const cardsUnlocked = () => LEVELS.reduce((n, L) => n + (roomDone(L.id) ? 1 : 0), 0);

  function cardHTML(level, card) {
    const kind = card.kind === 'character' ? 'Карточка персонажа' : 'Арт из Pinterest';
    return `<div class="case-card is-${card.kind}">
      <div class="case-card-art"><span class="case-card-kind">${kind}</span><img src="${card.img}" alt="${card.name}" loading="lazy" decoding="async"></div>
      <div class="case-card-body">
        <b class="case-card-name">${card.name}</b>
        <span class="case-card-role">${card.role}</span>
        <span class="case-card-case">Дело № ${level.id} · ${level.title}</span>
      </div>
    </div>`;
  }

  function cardRewardHTML(level, isNew) {
    const card = cardFor(level);
    const kicker = card.kind === 'character' ? 'Карточка персонажа' : 'Арт из Pinterest';
    return `<div class="card-reward">
      ${cardHTML(level, card)}
      <div class="card-reward-text">
        <span class="card-reward-kicker">${UI.sparkle} ${kicker} · Дело № ${level.id}</span>
        <h3 class="card-reward-title" id="card-reward-title">${card.name}</h3>
        <p class="card-reward-quote">«${card.quote}»</p>
        <p class="card-reward-note">${isNew ? 'Новая карточка в коллекции!' : 'Карточка уже в коллекции.'} Все открытые карточки — в дневнике, раздел «Карточки дел».</p>
      </div>
    </div>`;
  }

  function cardTileHTML(L) {
    const card = cardFor(L);
    return `<button class="case-card-tile is-open" type="button" data-action="card-open" data-level="${L.id}" aria-label="Карточка дела № ${L.id}: ${card.name}">${cardHTML(L, card)}</button>`;
  }

  function cardsMoreHTML(shown, total) {
    if (shown >= total) return '';
    return `<div class="list-more" data-more="cards">
      <span aria-live="polite">Показано ${shown} из ${total}</span>
      <button class="btn btn-ghost btn-sm" type="button" data-action="more" data-list="cards">Показать ещё</button>
    </div>`;
  }

  function openCardModal(levelId) {
    const level = findLevel(Number(levelId));
    if (!level || !roomDone(level.id)) return;
    const card = cardFor(level);
    sfx.click();
    openModal(`<div class="modal-scroll">
      <div class="modal-head">
        <span class="modal-kicker">Карточка дела № ${level.id} · ${level.title}</span>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="card-zoom">${cardHTML(level, card)}</div>
      <h2 class="card-zoom-title" id="card-zoom-title">${card.name}</h2>
      <p class="card-zoom-quote">«${card.quote}»</p>
      <p class="card-reward-note">${card.kind === 'character' ? 'Карточка персонажа' : 'Арт из Pinterest'} · открыта за комнату дела № ${level.id}.</p>
      <div class="complete-actions">
        <a class="btn btn-primary" href="#play/${level.id}" data-autofocus>К делу № ${level.id}</a>
        <button class="btn btn-ghost" type="button" data-action="close-modal">Закрыть</button>
      </div>
    </div>`, { className: 'is-card', labelledBy: 'card-zoom-title', instant: !!modal });
  }

  /* ─────────────── Состояние и сохранение ─────────────── */

  function freshNyBag() {
    return { attempts: {}, results: {}, secrets: {}, sniff: {}, kuzia: {}, memory: {} };
  }
  function freshState() {
    return { sound: true, vibration: true, results: {}, secrets: {}, bonuses: {}, trophies: {}, daily: { days: {} }, quests: { days: {}, claimed: 0 }, sniff: {}, kuzia: {}, newyear: {}, ny: freshNyBag(), difficulty: 'normal', attempts: {}, ts: 0, uid: '' };
  }
  function freshAttempt() {
    return { placed: [], assign: {}, errors: 0, hints: 0, kuzia: 0 };
  }

  function sanitizeNyBag(d) {
    const base = freshNyBag();
    if (!d || typeof d !== 'object') return base;
    NY_LEVELS.forEach((L) => {
      const r = d.results && d.results[L.id];
      if (r && typeof r === 'object') {
        base.results[L.id] = {
          stars: Math.min(3, Math.max(1, Math.floor(Number(r.stars)) || 1)),
          errors: Math.max(0, Math.floor(Number(r.errors)) || 0),
          hints: Math.max(0, Math.min(5, Math.floor(Number(r.hints)) || 0)),
          kuzia: r.kuzia ? 1 : 0,
          completedAt: Number(r.completedAt) || Date.now(),
          done: !!r.done,
        };
      }
      if (d.secrets && d.secrets[L.id]) base.secrets[L.id] = true;
      const sn = d.sniff && d.sniff[L.id];
      if (sn && typeof sn === 'object') {
        const rawCharges = Number(sn.charges);
        if (Number.isFinite(rawCharges)) {
          const charges = Math.max(0, Math.min(SNIFF_MAX, Math.floor(rawCharges)));
          const nextAt = Math.max(0, Number(sn.nextAt) || 0);
          base.sniff[L.id] = { charges, nextAt: charges >= SNIFF_MAX ? 0 : nextAt };
        }
      }
      const a = d.attempts && d.attempts[L.id];
      if (a && typeof a === 'object') base.attempts[L.id] = cleanAttempt(L, a);
      const k = d.kuzia && d.kuzia[L.id];
      if (k && typeof k === 'object') {
        const wins = Math.max(0, Math.min(9999, Math.floor(Number(k.wins)) || 0));
        const best = Math.max(0, Math.min(9999999, Math.floor(Number(k.best)) || 0));
        const stars = Math.max(0, Math.min(3, Math.floor(Number(k.stars)) || 0));
        if (wins || best || stars) base.kuzia[L.id] = { wins, best, stars, reward: k.reward ? 1 : 0 };
      }
      const m = d.memory && d.memory[L.id];
      if (m && typeof m === 'object') {
        const wins = Math.max(0, Math.min(9999, Math.floor(Number(m.wins)) || 0));
        const best = Math.max(0, Math.min(9999, Math.floor(Number(m.best)) || 0));
        if (wins || best) base.memory[L.id] = { wins, best };
      }
    });
    return base;
  }

  /* ─────────────── Поручения Кузи: три ежедневных задания ─────────────── */

  const QUEST_DAYS_KEEP = 14;
  const QUEST_POOL = [
    { id: 'case', icon: 'magnifier', title: 'Закрыть дело', text: 'Верно ответить на вопрос по книге и закрыть любое дело', target: 1 },
    { id: 'three', icon: 'orb', title: 'Три звезды', text: 'Убрать комнату любого дела на три звезды', target: 1 },
    { id: 'tri', icon: 'fish', title: 'Партия Кузи', text: 'Выиграть партию в «Три в ряд» за Кузю', target: 1 },
    { id: 'secret', icon: 'casket', title: 'Тайник Кузи', text: 'Найти тайник Кузи в комнате любого дела', target: 1 },
  ];
  const questDef = (id) => QUEST_POOL.find((q) => q.id === id) || null;

  function sanitizeState(d) {
    const base = freshState();
    if (!d || typeof d !== 'object') return base;
    base.ts = Math.max(0, Number(d.ts) || 0);
    base.sound = d.sound !== false;
    base.vibration = d.vibration !== false;
    base.uid = typeof d.uid === 'string' ? d.uid.slice(0, 32) : '';
    base.difficulty = DIFFICULTIES[d.difficulty] ? d.difficulty : 'normal';
      if (d.results && typeof d.results === 'object') {
        LEVELS.forEach((L) => {
          const r = d.results[L.id];
          if (!r) return;
          const dd = r.deduction && typeof r.deduction === 'object' ? r.deduction : {};
          base.results[L.id] = {
            stars: Math.min(3, Math.max(1, Math.floor(Number(r.stars)) || 1)),
            errors: Math.max(0, Math.floor(Number(r.errors)) || 0),
            hints: Math.max(0, Math.min(5, Math.floor(Number(r.hints)) || 0)),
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
      if (d.bonuses && typeof d.bonuses === 'object') {
        BONUSES.forEach((b) => { if (d.bonuses[b.level]) base.bonuses[b.level] = true; });
      }
      if (d.daily && typeof d.daily === 'object' && d.daily.days && typeof d.daily.days === 'object') {
        Object.keys(d.daily.days).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-90).forEach((k) => {
          const e = d.daily.days[k];
          if (!e || typeof e !== 'object') return;
          const c = Number(e.c);
          if (!Number.isInteger(c) || c < 0 || c > 3) return;
          base.daily.days[k] = { c, ok: e.ok ? 1 : 0 };
        });
      }
      if (d.quests && typeof d.quests === 'object') {
        base.quests.claimed = Math.max(0, Math.min(100000, Math.floor(Number(d.quests.claimed)) || 0));
        const qd = d.quests.days && typeof d.quests.days === 'object' ? d.quests.days : {};
        Object.keys(qd).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-QUEST_DAYS_KEEP).forEach((k) => {
          const e = qd[k];
          if (!e || typeof e !== 'object') return;
          const day = { c: {}, claimed: {} };
          const counts = e.c && typeof e.c === 'object' ? e.c : {};
          Object.keys(counts).forEach((id) => {
            if (!questDef(id)) return;
            const n = Math.max(0, Math.min(9, Math.floor(Number(counts[id])) || 0));
            if (n) day.c[id] = n;
          });
          const claims = e.claimed && typeof e.claimed === 'object' ? e.claimed : {};
          Object.keys(claims).forEach((id) => {
            if (questDef(id) && claims[id]) day.claimed[id] = 1;
          });
          base.quests.days[k] = day;
        });
      }
      if (d.trophies && typeof d.trophies === 'object') {
        Object.keys(d.trophies).slice(0, 64).forEach((id) => {
          if (/^[a-z0-9-]{1,24}$/.test(id) && d.trophies[id]) base.trophies[id] = Math.max(1, Math.floor(Number(d.trophies[id])) || 1);
        });
      }
      if (d.sniff && typeof d.sniff === 'object') {
        LEVELS.forEach((L) => {
          const sn = d.sniff[L.id];
          if (!sn || typeof sn !== 'object') return;
          const rawCharges = Number(sn.charges);
          if (!Number.isFinite(rawCharges)) return;
          const charges = Math.max(0, Math.min(3, Math.floor(rawCharges)));
          const nextAt = Math.max(0, Number(sn.nextAt) || 0);
          base.sniff[L.id] = { charges, nextAt: charges >= 3 ? 0 : nextAt };
        });
      }
      if (d.attempts && typeof d.attempts === 'object') {
        LEVELS.forEach((L) => {
          const a = d.attempts[L.id];
          if (!a || typeof a !== 'object') return;
          base.attempts[L.id] = cleanAttempt(L, a);
        });
      }
      if (d.kuzia && typeof d.kuzia === 'object') {
        LEVELS.forEach((L) => {
          const k = d.kuzia[L.id];
          if (!k || typeof k !== 'object') return;
          const wins = Math.max(0, Math.min(9999, Math.floor(Number(k.wins)) || 0));
          const best = Math.max(0, Math.min(9999999, Math.floor(Number(k.best)) || 0));
          const stars = Math.max(0, Math.min(3, Math.floor(Number(k.stars)) || 0));
          if (!wins && !best && !stars) return;
          base.kuzia[L.id] = { wins, best, stars, reward: k.reward ? 1 : 0 };
        });
      }
      if (d.newyear && typeof d.newyear === 'object') {
        NY_CHAPTERS.forEach((c) => { if (d.newyear[c.n]) base.newyear[c.n] = true; });
      }
      base.ny = sanitizeNyBag(d.ny);
      return base;
  }

  function loadState() {
    const uid = tgUid();
    let raw = null;
    try {
      raw = localStorage.getItem(saveKey());
      if (!raw && uid) raw = localStorage.getItem(SAVE_BASE); // перенос старого сохранения в профиль Telegram
    } catch (err) { /* localStorage недоступен — играем без сохранения */ }
    let d = null;
    try { d = raw ? JSON.parse(raw) : null; } catch (err) { d = null; }
    const st = sanitizeState(d);
    if (uid) {
      if (st.uid && st.uid !== uid) return freshState();
      st.uid = uid;
    }
    return st;
  }

  let state = loadState();
  function save() {
    try { syncTrophies(true); } catch (err) { /* ignore */ }
    state.ts = Date.now();
    const uid = tgUid();
    if (uid) state.uid = uid;
    try { localStorage.setItem(saveKey(), JSON.stringify(state)); } catch (err) { /* ignore */ }
    scheduleTgCloudSave();
    scheduleServerSave();
  }

  /* ─────────────── Облачное сохранение Telegram ─────────────── */

  const TG_CHUNK = 3800;
  let tgCloudReady = false;
  let tgCloudBusy = false;
  let tgCloudQueued = false;
  let tgCloudTimer = 0;

  function scheduleTgCloudSave(delay = 600) {
    if (!isTg() || !tgCloudReady) return;
    clearTimeout(tgCloudTimer);
    tgCloudTimer = setTimeout(tgCloudSave, delay);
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
    const doneOne = () => {
      left -= 1;
      if (left > 0) return;
      tgCloudBusy = false;
      if (tgCloudQueued) { tgCloudQueued = false; tgCloudTimer = setTimeout(tgCloudSave, 1200); }
    };
    items.forEach(([key, value]) => {
      let called = false;
      try {
        t.CloudStorage.setItem(key, value, () => { if (called) return; called = true; doneOne(); });
      } catch (err) { if (!called) { called = true; doneOne(); } }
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

  /* ─────────────── Серверная копия прогресса (Telegram Serverless KV) ─────────────── */

  let serverReady = false;
  let serverBusy = false;
  let serverQueued = false;
  let serverTimer = 0;
  let serverRetry = 0;
  let serverRetryTimer = 0;

  function scheduleServerSave(delay = 900) {
    if (!isTg() || !serverReady || !tgServerless()) return;
    clearTimeout(serverTimer);
    serverTimer = setTimeout(serverSave, delay);
  }

  function serverSave() {
    if (!isTg() || !serverReady || !tgServerless()) return;
    if (serverBusy) { serverQueued = true; return; }
    clearTimeout(serverRetryTimer);
    serverBusy = true;
    const payload = { op: 'save', state };
    serverCall('progress', payload, 7000).then((res) => {
      serverBusy = false;
      if (res && res.saved) {
        serverRetry = 0;
      } else if (!res && serverRetry < 4) {
        // Сеть или сервер не ответили — повторяем с нарастающей паузой (2, 4, 8, 16 с).
        const delay = 2000 * Math.pow(2, serverRetry);
        serverRetry += 1;
        clearTimeout(serverRetryTimer);
        serverRetryTimer = setTimeout(serverSave, delay);
      }
      if (serverQueued) { serverQueued = false; serverSave(); }
    });
  }

  function flushRemoteSaves() {
    if (tgCloudReady && isTg() && tgApp() && tgApp().CloudStorage) {
      clearTimeout(tgCloudTimer);
      if (!tgCloudBusy) tgCloudSave();
    }
    if (serverReady && isTg() && tgServerless()) {
      clearTimeout(serverTimer);
      if (!serverBusy) serverSave();
    }
  }

  const tgVer = (v) => {
    const t = tgApp();
    if (!t) return false;
    try {
      if (typeof t.isVersionAtLeast === 'function') return t.isVersionAtLeast(v);
      return parseFloat(t.version || '0') >= parseFloat(v);
    } catch (err) { return false; }
  };

  /* Не даём Telegram свернуть игру вертикальным свайпом.
     Вызываем повторно после входа/выхода из полноэкранного режима, возврата
     из фона и на каждом переходе: клиент может сбросить настройку свайпов. */
  function tgLockSwipes() {
    if (!isTg()) return;
    const t = tgApp();
    if (!t) return;
    try {
      if (typeof t.disableVerticalSwipes === 'function') t.disableVerticalSwipes();
    } catch (err) { /* старые версии Telegram */ }
  }

  function tgApplyTheme() {
    if (!isTg()) return;
    const t = tgApp();
    const p = (t && t.themeParams) || {};
    const root = document.documentElement;
    root.dataset.tgScheme = t && t.colorScheme === 'light' ? 'light' : 'dark';
    const set = (name, val) => { if (val) root.style.setProperty(name, val); };
    set('--tg-bg', p.bg_color);
    set('--tg-secondary-bg', p.secondary_bg_color);
    set('--tg-text', p.text_color);
    set('--tg-hint', p.hint_color);
    set('--tg-button', p.button_color);
    set('--tg-button-text', p.button_text_color);
  }

  function tgSafeArea() {
    if (!isTg()) return;
    const t = tgApp();
    const sa = (t && t.safeAreaInset) || {};
    const ca = (t && t.contentSafeAreaInset) || {};
    const root = document.documentElement;
    ['top', 'right', 'bottom', 'left'].forEach((side) => {
      const px = Math.max(0, Number(sa[side]) || 0) + Math.max(0, Number(ca[side]) || 0);
      root.style.setProperty('--tg-safe-' + side, px + 'px');
    });
  }

  function syncViewport() {
    const vv = window.visualViewport;
    if (!vv) return;
    document.documentElement.style.setProperty('--vvh', Math.round(vv.height) + 'px');
    scheduleBookRelayout();
  }

  function nextOpenLevel() {
    return LEVELS.find((L) => isUnlocked(L) && !isClosed(L.id)) || null;
  }

  let pendingRatingScope = '';
  let pendingRef = '';
  let pendingQuestsFocus = false;

  function startParamRoute() {
    const t = tgApp();
    let raw = '';
    try {
      raw = String((t && t.initDataUnsafe && t.initDataUnsafe.start_param) || '');
      if (!raw && typeof URLSearchParams === 'function') {
        raw = new URLSearchParams(location.search).get('tgWebAppStartParam') || '';
      }
    } catch (err) { /* ignore */ }
    if (!raw) return '';
    const mr = /^ref_(\d{1,20})$/.exec(raw);
    if (mr) { pendingRef = mr[1]; return ''; }
    const m = /^play_(\d+)$/.exec(raw);
    if (m) {
      const level = LEVEL_BY_ID.get(parseInt(m[1], 10));
      if (level && isUnlocked(level)) return '#play/' + level.id;
    }
    const mk = /^kuzia_(\d+)$/.exec(raw);
    if (mk) {
      const level = LEVEL_BY_ID.get(parseInt(mk[1], 10));
      if (level && isUnlocked(level)) return '#kuzia/' + level.id;
    }
    if (raw === 'cases' || raw === 'archive') return '#' + raw;
    const cs = /^case_(\d+)$/.exec(raw);
    if (cs) {
      const level = LEVEL_BY_ID.get(parseInt(cs[1], 10));
      if (level) { casesQuery = '№ ' + level.id; return '#cases'; }
    }
    if (raw === 'dossier') return '#archive/dossier';
    if (raw === 'quests') { pendingQuestsFocus = true; return '#archive/dossier'; }
    if (raw === 'daily') return '#archive/daily';
    if (raw === 'trophies') return '#archive/trophies';
    if (raw === 'rating' || raw === 'rating_week' || raw === 'rating_friends') {
      pendingRatingScope = raw === 'rating_week' ? 'week' : raw === 'rating_friends' ? 'friends' : 'all';
      return '#archive/rating';
    }
    if (raw === 'newyear') return '#newyear';
    const ny = /^ny_(\d+)$/.exec(raw);
    if (ny) {
      const level = NY_BY_N.get(parseInt(ny[1], 10));
      if (level && isUnlocked(level)) return '#newyear/' + level.n;
    }
    return '';
  }

  function launchHash() {
    if (!isTg()) return '#home';
    const fromParam = startParamRoute();
    if (fromParam) return fromParam;
    const next = nextOpenLevel();
    return next ? '#play/' + next.id : '#cases';
  }

  function onTgBack() {
    if (modal) { closeModal(); return; }
    if (currentRoute.name === 'play') { location.hash = '#cases'; return; }
    if (currentRoute.name === 'kuzia') { location.hash = '#play/' + currentRoute.id; return; }
    if (currentRoute.name === 'book') {
      const page = currentRoute.page || 1;
      location.hash = page > 1 ? `#book/${currentRoute.id}/${page - 1}` : '#archive/book';
      return;
    }
    if (currentRoute.name === 'newyear') {
      const n = currentRoute.n;
      if (!n) { location.hash = '#home'; return; }
      const st = currentRoute.stage || 'room';
      if (st === 'memory') { location.hash = `#newyear/${n}/kuzia`; return; }
      if (st === 'kuzia') { location.hash = `#newyear/${n}`; return; }
      location.hash = '#newyear';
      return;
    }
    if (currentRoute.name === 'cases' || currentRoute.name === 'archive') { location.hash = '#home'; return; }
    const t = tgApp();
    try { if (t && t.BackButton && typeof t.BackButton.hide === 'function') t.BackButton.hide(); } catch (err) { /* ignore */ }
  }

  function onTgMain() {
    if (modal) return;
    if (currentRoute.name !== 'home' && currentRoute.name !== 'cases') return;
    const next = nextOpenLevel();
    location.hash = next ? `#play/${next.id}` : '#archive';
  }

  function syncTgChrome() {
    if (!isTg()) return;
    const t = tgApp();
    if (!t) return;
    const route = currentRoute.name;
    try {
      if (t.BackButton && typeof t.BackButton.show === 'function') {
        if (route === 'home' && !modal) {
          if (typeof t.BackButton.hide === 'function') t.BackButton.hide();
        } else {
          t.BackButton.show();
        }
      }
    } catch (err) { /* ignore */ }
    try {
      if (t.MainButton && typeof t.MainButton.show === 'function') {
        const show = !modal && route === 'cases';
        if (show) {
          const next = nextOpenLevel();
          let label = 'Дневник сыщика';
          if (next) {
            const res = state.results[next.id];
            const att = state.attempts[next.id];
            label = res ? (kuziaWon(next.id) ? 'Ответить по книге' : 'Кузя: три в ряд') : (att && att.placed.length ? `Продолжить · дело № ${next.id}` : 'Начать расследование');
          }
          if (typeof t.MainButton.setText === 'function') t.MainButton.setText(label);
          if (typeof t.MainButton.setParams === 'function') t.MainButton.setParams({ color: '#c9a154', text_color: '#2b1b12', is_active: true, is_visible: true });
          t.MainButton.show();
        } else if (typeof t.MainButton.hide === 'function') {
          t.MainButton.hide();
        }
      }
    } catch (err) { /* ignore */ }
    tgLockSwipes();
    try {
      if (typeof t.enableClosingConfirmation === 'function') t.enableClosingConfirmation();
    } catch (err) { /* ignore */ }
  }

  function tgInit() {
    if (!isTg()) return;
    const t = tgApp();
    document.documentElement.classList.add('is-tg');
    try {
      t.ready();
      t.expand();
      tgLockSwipes();
      if (typeof t.setHeaderColor === 'function') t.setHeaderColor('#111a19');
      if (typeof t.setBackgroundColor === 'function') t.setBackgroundColor('#111817');
      tgSafeArea();
      tgApplyTheme();
      syncViewport();
      if (typeof t.onEvent === 'function') {
        t.onEvent('themeChanged', tgApplyTheme);
        t.onEvent('safeAreaChanged', tgSafeArea);
        t.onEvent('contentSafeAreaChanged', tgSafeArea);
        t.onEvent('fullscreenChanged', () => { tgSafeArea(); updateFsButtons(); tgLockSwipes(); });
        t.onEvent('fullscreenFailed', tgLockSwipes);
        t.onEvent('viewportChanged', () => { tgSafeArea(); syncViewport(); tgLockSwipes(); });
        t.onEvent('activated', () => { tgSafeArea(); syncViewport(); tgLockSwipes(); });
      }
      if (t.BackButton && typeof t.BackButton.onClick === 'function') t.BackButton.onClick(onTgBack);
      if (t.MainButton && typeof t.MainButton.onClick === 'function') t.MainButton.onClick(onTgMain);
      ensureTgFullscreen();
      tgLockSwipes();
      setTimeout(() => { tgSafeArea(); tgLockSwipes(); }, 250);
      setTimeout(() => { tgSafeArea(); tgLockSwipes(); }, 900);
    } catch (err) { /* старые версии Telegram */ }
    document.documentElement.classList.toggle('no-fs', !fullscreenAvailable());
    updateFsButtons();
    syncTgChrome();
  }

  const isClosed = (id) => {
    const bag = bagOf(id);
    const r = bag.results[id];
    if (!r) return false;
    return isNy(NY_BY_ID.get(Number(id))) ? !!r.done : !!(r.deduction && r.deduction.correct);
  };
  const roomDone = (id) => !!bagOf(id).results[id];
  const kuziaWon = (id) => !!(bagOf(id).kuzia[id] && bagOf(id).kuzia[id].wins > 0);
  const memoryWon = (id) => !!(bagOf(id).memory[id] && bagOf(id).memory[id].wins > 0);
  const nyDone = (id) => !!(bagOf(id).results[id] && bagOf(id).results[id].done);
  const nyUnlocked = (level) => {
    if (!level) return false;
    if (level.n === 1) return true;
    const prev = NY_BY_N.get(level.n - 1);
    return !!prev && nyDone(prev.id);
  };
  const quizFor = (level) => (level ? BOOK_QUIZ[level.id - 1] || null : null);
  function isUnlocked(level) {
    if (isNy(level)) return nyUnlocked(NY_BY_N.get(level.n) || level);
    if (level.id === 1) return true;
    return isClosed(level.id - 1);
  }
  const secretsFoundCount = () => LEVELS.filter((L) => state.secrets[L.id]).length;
  const bonusesFoundCount = () => BONUSES.filter((b) => state.bonuses[b.level]).length;
  const closedCount = () => LEVELS.filter((L) => isClosed(L.id)).length;
  const kuziaWinsCount = () => LEVELS.filter((L) => state.kuzia[L.id] && state.kuzia[L.id].wins > 0).length;
  const nyClosedCount = () => NY_LEVELS.filter((L) => isClosed(L.id)).length;
  const starsTotal = () => LEVELS.reduce((sum, L) => sum + (state.results[L.id] ? state.results[L.id].stars : 0), 0);
  const hasFlawless = () => LEVELS.some((L) => {
    const r = state.results[L.id];
    return !!r && (Number(r.errors) || 0) === 0;
  });
  const hasThreeStars = () => LEVELS.some((L) => {
    const r = state.results[L.id];
    return !!r && (Number(r.stars) || 0) >= 3;
  });

  // «След дня»: загадка выбирается по московской дате и одна для всех сыщиков.
  const DAILY_RIDDLES = Array.isArray(window.DAILY_RIDDLES) ? window.DAILY_RIDDLES : [];
  const DAY_MS = 24 * 60 * 60 * 1000;
  const MSK_OFFSET = 3 * 60 * 60 * 1000;
  const WEEKDAY_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  function mskDateKey(now = Date.now()) { return new Date(now + MSK_OFFSET).toISOString().slice(0, 10); }
  function dayNumberFromKey(key) {
    if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return NaN;
    return Math.floor(Date.parse(key + 'T00:00:00Z') / DAY_MS);
  }
  function dateKeyFromDayNumber(n) { return new Date(n * DAY_MS).toISOString().slice(0, 10); }
  function dailyToday() {
    const key = mskDateKey();
    const n = dayNumberFromKey(key);
    const idx = DAILY_RIDDLES.length ? ((n % DAILY_RIDDLES.length) + DAILY_RIDDLES.length) % DAILY_RIDDLES.length : 0;
    return { key, n, idx, riddle: DAILY_RIDDLES[idx] || null };
  }
  function ensureDailyDays() {
    if (!state || typeof state !== 'object') return {};
    if (!state.daily || typeof state.daily !== 'object') state.daily = { days: {} };
    if (!state.daily.days || typeof state.daily.days !== 'object') state.daily.days = {};
    return state.daily.days;
  }
  function trimDailyDays() {
    const days = ensureDailyDays();
    const keys = Object.keys(days).sort();
    while (keys.length > 90) { const k = keys.shift(); delete days[k]; }
  }
  function dailyEntry(key) {
    const days = state && state.daily && state.daily.days;
    const e = days && typeof days === 'object' ? days[key] : null;
    return e && typeof e === 'object' ? e : null;
  }
  function dailySolvedCount() {
    const days = state && state.daily && state.daily.days;
    if (!days || typeof days !== 'object') return 0;
    return Object.keys(days).filter((k) => days[k] && days[k].ok === 1).length;
  }
  function dailyBestStreak() {
    const days = state && state.daily && state.daily.days;
    if (!days || typeof days !== 'object') return 0;
    const nums = Object.keys(days).filter((k) => days[k] && days[k].ok === 1).map(dayNumberFromKey).filter(Number.isFinite).sort((a, b) => a - b);
    let best = 0;
    let cur = 0;
    let prev = null;
    nums.forEach((n) => {
      cur = prev != null && n === prev + 1 ? cur + 1 : 1;
      if (cur > best) best = cur;
      prev = n;
    });
    return best;
  }
  function dailyCurrentStreak(todayKey, todayNum) {
    let n = todayNum;
    const today = dailyEntry(todayKey);
    if (today) {
      if (today.ok !== 1) return 0;
    } else {
      n -= 1;
    }
    let streak = 0;
    while (streak < 400) {
      const e = dailyEntry(dateKeyFromDayNumber(n));
      if (!e || e.ok !== 1) break;
      streak += 1;
      n -= 1;
    }
    return streak;
  }
  function dailyDayLabel(key) {
    const n = dayNumberFromKey(key);
    if (!Number.isFinite(n)) return '';
    const d = new Date(n * DAY_MS);
    return `${d.getUTCDate()} ${MONTHS_GEN[d.getUTCMonth()]}`;
  }
  function dailyWeekdayLabel(key) {
    const n = dayNumberFromKey(key);
    if (!Number.isFinite(n)) return '';
    return ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][new Date(n * DAY_MS).getUTCDay()];
  }

  // «Поручения Кузи»: каждый день по МСК активны 3 поручения из 4 (пропускается одно по номеру дня).
  const questsClaimed = () => Math.max(0, Math.floor(Number(state.quests && state.quests.claimed) || 0));

  function questsToday(now = Date.now()) {
    const key = mskDateKey(now);
    const num = dayNumberFromKey(key);
    const pool = QUEST_POOL;
    if (!Number.isFinite(num)) return { key, active: pool.slice(0, 3) };
    const skip = ((num % pool.length) + pool.length) % pool.length;
    return { key, active: pool.filter((q, i) => i !== skip) };
  }

  function msUntilQuestReset(now = Date.now()) {
    const mod = (((now + MSK_OFFSET) % DAY_MS) + DAY_MS) % DAY_MS;
    return DAY_MS - mod;
  }

  function questResetTime(now = Date.now()) {
    const sec = Math.max(0, Math.ceil(msUntilQuestReset(now) / 1000));
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function questDay(key) {
    if (!state.quests || typeof state.quests !== 'object') state.quests = { days: {}, claimed: 0 };
    if (!state.quests.days || typeof state.quests.days !== 'object') state.quests.days = {};
    let day = state.quests.days[key];
    if (!day || typeof day !== 'object') { day = { c: {}, claimed: {} }; state.quests.days[key] = day; }
    if (!day.c || typeof day.c !== 'object') day.c = {};
    if (!day.claimed || typeof day.claimed !== 'object') day.claimed = {};
    return day;
  }

  function trimQuestDays() {
    if (!state.quests || !state.quests.days) return;
    const keys = Object.keys(state.quests.days).sort();
    while (keys.length > QUEST_DAYS_KEEP) delete state.quests.days[keys.shift()];
  }

  function questCount(key, id) {
    const day = state.quests && state.quests.days && state.quests.days[key];
    const n = day && day.c ? Number(day.c[id]) : 0;
    return Number.isFinite(n) && n > 0 ? Math.min(9, Math.floor(n)) : 0;
  }

  function questIsClaimed(key, id) {
    const day = state.quests && state.quests.days && state.quests.days[key];
    return !!(day && day.claimed && day.claimed[id]);
  }

  function bumpQuest(id, now = Date.now()) {
    const def = questDef(id);
    if (!def) return false;
    const today = questsToday(now);
    if (!today.active.some((q) => q.id === id)) return false;
    const day = questDay(today.key);
    if (day.claimed[id]) return false;
    const cur = Math.max(0, Math.floor(Number(day.c[id]) || 0));
    if (cur >= 9) return false;
    day.c[id] = cur + 1;
    trimQuestDays();
    return true;
  }

  // Награды сыщика: открываются сами по мере прохождения, дата получения хранится в state.trophies.
  const TROPHY_DEFS = [
    { id: 'first', icon: 'magnifier', title: 'Первое дело', text: 'Закрыть первое дело', target: 1, value: () => closedCount() },
    { id: 'ten', icon: 'notebook', title: 'Десять раскрытий', text: 'Закрыть 10 дел', target: 10, value: () => closedCount() },
    { id: 'fifty', icon: 'folder', title: 'Пятьдесят дел', text: 'Закрыть 50 дел', target: 50, value: () => closedCount() },
    { id: 'hundred', icon: 'key', title: 'Сотня дел', text: 'Закрыть 100 дел', target: 100, value: () => closedCount() },
    { id: 'all', icon: 'cup', title: 'Легенда Петербурга', text: 'Закрыть все 300 дел', target: LEVELS.length, value: () => closedCount() },
    { id: 'flawless', icon: 'feather', title: 'Без единой ошибки', text: 'Собрать комнату без единого промаха', target: 1, value: () => (hasFlawless() ? 1 : 0) },
    { id: 'three-stars', icon: 'orb', title: 'Сияние трёх звёзд', text: 'Собрать комнату на три звезды', target: 1, value: () => (hasThreeStars() ? 1 : 0) },
    { id: 'stars-100', icon: 'stardust', title: 'Звёздный сыщик', text: 'Собрать 100 звёзд', target: 100, value: () => starsTotal() },
    { id: 'stars-300', icon: 'crystal', title: 'Сияющее созвездие', text: 'Собрать 300 звёзд', target: 300, value: () => starsTotal() },
    { id: 'secrets-10', icon: 'casket', title: 'Находчивый', text: 'Найти 10 тайников Кузи', target: 10, value: () => secretsFoundCount() },
    { id: 'secrets-50', icon: 'lantern', title: 'Хранитель тайн', text: 'Найти 50 тайников Кузи', target: 50, value: () => secretsFoundCount() },
    { id: 'cats-5', icon: 'paw', title: 'Друг Сеи и Фриды', text: 'Открыть 5 кошачьих секретов', target: 5, value: () => bonusesFoundCount() },
    { id: 'cats-20', icon: 'collar', title: 'Кошачий поверенный', text: 'Открыть все 20 секретов Сеи и Фриды', target: 20, value: () => bonusesFoundCount() },
    { id: 'kuzia-10', icon: 'fish', title: 'Кузин талант', text: 'Выиграть 10 партий в «Три в ряд»', target: 10, value: () => kuziaWinsCount() },
    { id: 'ny-10', icon: 'scarf', title: 'Новогодний сыщик', text: 'Пройти 10 зимних дел', target: 10, value: () => nyClosedCount() },
    { id: 'ny-30', icon: 'bell', title: 'Покоритель зимы', text: 'Пройти все 30 зимних дел', target: 30, value: () => nyClosedCount() },
    { id: 'daily-1', icon: 'note', title: 'Первый след', text: 'Разгадать загадку дня', target: 1, value: () => dailySolvedCount() },
    { id: 'daily-7', icon: 'candle', title: 'Неделя наблюдений', text: 'Разгадать загадки дня 7 дней подряд', target: 7, value: () => dailyBestStreak() },
    { id: 'quests-10', icon: 'stamp', title: 'Кузин помощник', text: 'Выполнить 10 поручений Кузи', target: 10, value: () => questsClaimed() },
    { id: 'quests-30', icon: 'paw', title: 'Правая лапа Кузи', text: 'Выполнить 30 поручений Кузи', target: 30, value: () => questsClaimed() },
  ];
  const trophyValue = (t) => {
    let v = 0;
    try { v = Math.max(0, Math.floor(Number(t.value()) || 0)); } catch (err) { v = 0; }
    return Math.min(t.target, v);
  };
  const trophyUnlocked = (t) => !!(state.trophies && state.trophies[t.id]) || trophyValue(t) >= t.target;
  function syncTrophies(notify) {
    if (!state.trophies || typeof state.trophies !== 'object') state.trophies = {};
    const fresh = [];
    TROPHY_DEFS.forEach((t) => {
      if (state.trophies[t.id]) return;
      if (trophyValue(t) < t.target) return;
      state.trophies[t.id] = Date.now();
      fresh.push(t);
    });
    if (notify && fresh.length) {
      const head = fresh.length > 1 ? `Новые награды: «${fresh[0].title}» и ещё ${fresh.length - 1}` : `Новая награда: «${fresh[0].title}»`;
      toast(head, 'good', { action: { label: 'Награды', onClick: () => { location.hash = '#archive/trophies'; } } });
    }
    return fresh;
  }
  const starsFor = (attempt) => {
    const d = diffCfg();
    const penalty = (attempt.errors || 0) + (attempt.hints || 0);
    return penalty <= d.three ? 3 : penalty <= d.two ? 2 : 1;
  };

  /* ─────────────── Звук и музыка ─────────────── */

  let actx = null;
  let audioNodes = null;
  let noiseBuf = null;
  const MUSIC = { timer: 0, step: 0, next: 0, on: false };

  function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function reduceMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  const lowFxOn = () => document.documentElement.classList.contains('low-fx');
  const LOW_FX_FPS = 24;
  const OK_FX_FPS = 40;
  const FPS_WINDOW_MS = 1600;
  function initPerfGuard() {
    const html = document.documentElement;
    const base = lowFxOn();
    let conn = null;
    try {
      conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    } catch (err) { conn = null; }
    const slowConn = () => !!(conn && (conn.saveData || conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g'));
    let lowConn = slowConn();
    let lowFps = false;
    const sync = () => {
      const on = base || lowConn || lowFps;
      if (on === html.classList.contains('low-fx')) return;
      html.classList.toggle('low-fx', on);
      try { window.dispatchEvent(new CustomEvent('grafin:lowfx', { detail: { lowFx: on } })); } catch (err) { /* ignore */ }
    };
    let winStart = 0;
    let frames = 0;
    let slowWindows = 0;
    let okWindows = 0;
    const reset = () => { winStart = 0; frames = 0; slowWindows = 0; okWindows = 0; };
    const onConn = () => {
      lowConn = slowConn();
      reset();
      sync();
    };
    if (conn && typeof conn.addEventListener === 'function') {
      try { conn.addEventListener('change', onConn); } catch (err) { /* ignore */ }
    }
    const onVis = () => { reset(); };
    document.addEventListener('visibilitychange', onVis);
    sync();
    if (typeof requestAnimationFrame !== 'function') return;
    if (lowConn) return;
    const sample = (t) => {
      requestAnimationFrame(sample);
      if (document.hidden) { winStart = 0; frames = 0; return; }
      if (!winStart) { winStart = t; frames = 0; }
      frames += 1;
      const elapsed = t - winStart;
      if (elapsed < FPS_WINDOW_MS) return;
      const fps = (frames * 1000) / elapsed;
      winStart = t;
      frames = 0;
      if (slowConn()) { slowWindows = 0; okWindows = 0; return; }
      if (fps < LOW_FX_FPS) {
        okWindows = 0;
        slowWindows += 1;
        if (slowWindows >= 2 && !lowFps) { lowFps = true; sync(); }
      } else if (lowFps && fps >= OK_FX_FPS) {
        slowWindows = 0;
        okWindows += 1;
        if (okWindows >= 4) { lowFps = false; sync(); }
      } else {
        slowWindows = 0;
        okWindows = 0;
      }
    };
    requestAnimationFrame(sample);
  }

  function makeReverbIR(ctx, seconds, decay) {
    const rate = ctx.sampleRate;
    const len = Math.max(1, Math.floor(rate * seconds));
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function getAudio() {
    if (!state.sound) return null;
    try {
      if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        actx = new AC();
        const master = actx.createGain();
        master.gain.value = 0.9;
        const comp = actx.createDynamicsCompressor();
        comp.threshold.value = -18;
        comp.knee.value = 22;
        comp.ratio.value = 5;
        comp.attack.value = 0.004;
        comp.release.value = 0.22;
        master.connect(comp).connect(actx.destination);

        const conv = actx.createConvolver();
        conv.buffer = makeReverbIR(actx, 2.1, 2.6);
        const sfxBus = actx.createGain();
        sfxBus.gain.value = 0.95;
        sfxBus.connect(master);
        const sfxWet = actx.createGain();
        sfxWet.gain.value = 0.26;
        sfxBus.connect(sfxWet).connect(conv);
        conv.connect(master);

        const mBus = actx.createGain();
        mBus.gain.value = 0.42;
        mBus.connect(master);
        const mWet = actx.createGain();
        mWet.gain.value = 0.42;
        mBus.connect(mWet).connect(conv);

        const nb = actx.createBuffer(1, Math.floor(actx.sampleRate * 1.2), actx.sampleRate);
        const nd = nb.getChannelData(0);
        for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
        noiseBuf = nb;
        audioNodes = { master, sfxBus, musicBus: mBus };
      }
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (err) { return null; }
  }

  function voice(freq, at = 0, dur = 0.15, opts = {}) {
    const c = getAudio();
    if (!c || !audioNodes) return;
    try {
      const t0 = c.currentTime + Math.max(0, at);
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = opts.type || 'sine';
      osc.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (opts.freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), t0 + dur);
      if (opts.detune) osc.detune.value = opts.detune;
      const attack = Math.max(0.004, Math.min(dur * 0.45, opts.attack == null ? 0.012 : opts.attack));
      const vol = Math.max(0.0003, opts.vol == null ? 0.05 : opts.vol);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      let node = osc;
      if (opts.filter) {
        const f = c.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(opts.filter, t0);
        if (opts.filterEnd) f.frequency.exponentialRampToValueAtTime(opts.filterEnd, t0 + dur);
        f.Q.value = opts.q || 0.8;
        node.connect(f);
        node = f;
      }
      node.connect(g).connect(opts.bus === 'music' ? audioNodes.musicBus : audioNodes.sfxBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    } catch (err) { /* ignore */ }
  }

  function noiseHit(at = 0, dur = 0.15, opts = {}) {
    const c = getAudio();
    if (!c || !noiseBuf || !audioNodes) return;
    try {
      const t0 = c.currentTime + Math.max(0, at);
      const src = c.createBufferSource();
      src.buffer = noiseBuf;
      const f = c.createBiquadFilter();
      f.type = opts.type || 'bandpass';
      f.frequency.setValueAtTime(opts.freq || 1800, t0);
      if (opts.freqEnd) f.frequency.exponentialRampToValueAtTime(opts.freqEnd, t0 + dur);
      f.Q.value = opts.q || 1.2;
      const g = c.createGain();
      const vol = Math.max(0.0003, opts.vol == null ? 0.03 : opts.vol);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + (opts.attack || 0.01));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f).connect(g).connect(opts.bus === 'music' ? audioNodes.musicBus : audioNodes.sfxBus);
      src.start(t0);
      src.stop(t0 + dur + 0.03);
    } catch (err) { /* ignore */ }
  }

  function bell(freq, at = 0, dur = 0.5, vol = 0.04, bus = 'sfx') {
    voice(freq, at, dur, { type: 'sine', vol, bus, attack: 0.006 });
    voice(freq * 2.01, at, dur * 0.72, { type: 'sine', vol: vol * 0.34, bus, attack: 0.004 });
    voice(freq * 3.02, at, dur * 0.45, { type: 'sine', vol: vol * 0.13, bus, attack: 0.004 });
  }

  function pluck(freq, at = 0, dur = 0.3, vol = 0.04, bus = 'sfx', type = 'triangle') {
    voice(freq, at, dur, {
      type, vol, bus, attack: 0.005,
      filter: Math.min(5200, freq * 6), filterEnd: Math.max(320, freq * 1.4), q: 1.1,
    });
  }

  function pulseTone(freq, at, dur, vol, type = 'triangle', freqEnd = null) {
    voice(freq, at, dur, { type, vol, freqEnd, attack: 0.006 });
  }

  const sfx = {
    click() {
      pulseTone(540, 0, 0.06, 0.03, 'triangle');
      noiseHit(0, 0.045, { freq: 2600, q: 2, vol: 0.012 });
      tgHaptic('selection');
    },
    select() {
      pulseTone(660, 0, 0.07, 0.034, 'sine');
      pulseTone(990, 0.05, 0.09, 0.026, 'sine');
      noiseHit(0.03, 0.05, { freq: 4200, q: 1.6, vol: 0.008 });
      tgHaptic('light');
    },
    place(combo = 1) {
      const shift = Math.min(7, Math.max(0, combo - 1)) * 2;
      pluck(midiHz(72 + shift), 0, 0.22, 0.055);
      pluck(midiHz(79 + shift), 0.045, 0.26, 0.04);
      if (combo >= 2) bell(midiHz(84 + shift), 0.08, 0.42, 0.024);
      if (combo >= 4) bell(midiHz(91 + shift), 0.14, 0.46, 0.018);
      noiseHit(0, 0.05, { freq: 3400, q: 1.6, vol: 0.012 });
      tgHaptic('medium');
    },
    boxDone() {
      [72, 76, 79, 84, 88].forEach((m, i) => bell(midiHz(m), i * 0.07, 0.55, 0.04));
      [60, 64, 67, 72].forEach((m) => voice(midiHz(m), 0.26, 0.95, { type: 'triangle', vol: 0.028, attack: 0.06 }));
      noiseHit(0.2, 0.55, { freq: 5200, q: 0.9, vol: 0.014 });
      tgHaptic('success');
    },
    error() {
      voice(185, 0, 0.22, { type: 'sawtooth', vol: 0.032, freqEnd: 120, filter: 950, filterEnd: 360, attack: 0.005 });
      voice(138, 0.03, 0.24, { type: 'triangle', vol: 0.038, freqEnd: 100, attack: 0.006 });
      noiseHit(0, 0.12, { freq: 420, q: 0.8, vol: 0.024 });
      tgHaptic('error');
    },
    verdictWrong() {
      pluck(midiHz(64), 0, 0.18, 0.035, 'sfx', 'triangle');
      pluck(midiHz(60), 0.09, 0.22, 0.032, 'sfx', 'triangle');
      noiseHit(0, 0.08, { freq: 520, q: 0.9, vol: 0.018 });
      tgHaptic('error');
    },
    hint() {
      [84, 88, 91, 96].forEach((m, i) => bell(midiHz(m), i * 0.065, 0.48, 0.03));
      noiseHit(0, 0.35, { freq: 6000, freqEnd: 9000, q: 0.7, vol: 0.011 });
      tgHaptic('soft');
    },
    sniff() {
      noiseHit(0, 0.08, { freq: 900, freqEnd: 1500, q: 1.4, vol: 0.05 });
      noiseHit(0.13, 0.09, { freq: 1100, freqEnd: 1900, q: 1.4, vol: 0.045 });
      voice(420, 0.26, 0.15, { type: 'sine', vol: 0.03, freqEnd: 720 });
      tgHaptic('soft');
    },
    secret() {
      [79, 84, 88, 91, 96, 100].forEach((m, i) => bell(midiHz(m), i * 0.075, 0.65, 0.032));
      noiseHit(0.1, 0.7, { freq: 4200, freqEnd: 7800, q: 0.8, vol: 0.015 });
      tgHaptic('light');
    },
    complete() {
      [67, 72, 76, 79, 84, 88].forEach((m, i) => pluck(midiHz(m), i * 0.095, 0.48, 0.048));
      [72, 76, 79].forEach((m) => voice(midiHz(m), 0.62, 1.3, { type: 'sine', vol: 0.03, attack: 0.08 }));
      bell(midiHz(84), 0.72, 1.0, 0.034);
      noiseHit(0.55, 0.8, { freq: 5600, q: 0.7, vol: 0.012 });
      tgHaptic('success');
    },
    win() {
      [60, 64, 67, 72].forEach((m, i) => pluck(midiHz(m), i * 0.08, 0.5, 0.044));
      [67, 72, 76, 79, 84, 88].forEach((m, i) => bell(midiHz(m), 0.3 + i * 0.08, 0.85, 0.036));
      [60, 64, 67, 72, 76].forEach((m) => voice(midiHz(m), 0.7, 1.5, { type: 'triangle', vol: 0.026, attack: 0.1 }));
      noiseHit(0.5, 0.9, { freq: 6200, q: 0.7, vol: 0.013 });
      tgHaptic('success');
    },
    gift() {
      bell(midiHz(76), 0, 0.55, 0.04);
      bell(midiHz(81), 0.09, 0.55, 0.036);
      bell(midiHz(88), 0.18, 0.72, 0.032);
      pluck(midiHz(72), 0, 0.4, 0.04);
      pluck(midiHz(79), 0.08, 0.45, 0.035);
      noiseHit(0.1, 0.5, { freq: 4200, freqEnd: 7600, q: 0.8, vol: 0.014 });
      tgHaptic('success');
    },
    star(i = 0) { bell(midiHz(86 + i * 4), 0, 0.5, 0.028); },
    modal(isOpen = true) {
      if (isOpen) noiseHit(0, 0.28, { freq: 500, freqEnd: 1600, q: 0.8, vol: 0.016 });
      else noiseHit(0, 0.22, { freq: 1400, freqEnd: 480, q: 0.8, vol: 0.013 });
    },
    page() {
      noiseHit(0, 0.3, { freq: 700, freqEnd: 1900, q: 0.9, vol: 0.011 });
      pluck(midiHz(67), 0.02, 0.3, 0.02);
      pluck(midiHz(74), 0.09, 0.35, 0.016);
    },
    start() {
      [64, 67, 71, 74].forEach((m, i) => pluck(midiHz(m), i * 0.06, 0.42, 0.03));
      noiseHit(0, 0.3, { freq: 3200, q: 0.8, vol: 0.008 });
    },
  };

  /* ─────────────── Фоновая музыка (уютный вальс-детектив) ─────────────── */

  const MUSIC_PROG = [
    { bass: 50, chord: [50, 53, 57, 62] }, // Dm
    { bass: 46, chord: [46, 50, 53, 58] }, // Bb
    { bass: 41, chord: [41, 45, 48, 53] }, // F
    { bass: 48, chord: [48, 52, 55, 60] }, // C
    { bass: 50, chord: [50, 53, 57, 62] }, // Dm
    { bass: 43, chord: [43, 46, 50, 55] }, // Gm
    { bass: 45, chord: [45, 49, 52, 57] }, // A
    { bass: 50, chord: [50, 53, 57, 62] }, // Dm
  ];
  const MUSIC_ARP = [0, 2, 1, 3, 4, 2, 3, 1];
  const MUSIC_STEP = 0.34;

  function scheduleMusicStep(step, at) {
    const bar = MUSIC_PROG[Math.floor(step / 8) % MUSIC_PROG.length];
    const inBar = step % 8;
    if (inBar === 0) {
      bar.chord.forEach((m) => voice(midiHz(m), at, 3.2, { type: 'sine', vol: 0.02, attack: 0.6, bus: 'music' }));
      voice(midiHz(bar.bass - 12), at, 2.9, { type: 'sine', vol: 0.065, attack: 0.08, bus: 'music' });
      voice(midiHz(bar.bass) * 0.5, at, 2.4, { type: 'triangle', vol: 0.024, attack: 0.06, bus: 'music', filter: 620 });
    }
    if (inBar === 4) {
      voice(midiHz(bar.bass - 5), at, 1.5, { type: 'sine', vol: 0.042, attack: 0.06, bus: 'music' });
    }
    if (inBar !== 6) {
      const arp = [bar.chord[0] + 12, bar.chord[1] + 12, bar.chord[2] + 12, bar.chord[3] + 12, bar.chord[0] + 24, bar.chord[1] + 24];
      const m = arp[MUSIC_ARP[inBar] % arp.length];
      const vel = inBar === 0 ? 0.032 : inBar === 4 ? 0.027 : 0.019;
      pluck(midiHz(m), at, 0.6, vel, 'music');
      if (inBar === 0) bell(midiHz(m + 12), at + 0.02, 0.65, 0.011, 'music');
    }
    if (inBar === 5 && step % 16 === 5) bell(midiHz(bar.chord[2] + 24), at, 0.95, 0.016, 'music');
    if (inBar === 2 && step % 32 === 18) bell(midiHz(bar.chord[1] + 24), at, 0.85, 0.013, 'music');
  }

  function musicTick() {
    if (!MUSIC.on) return;
    const c = getAudio();
    if (!c) return;
    if (document.hidden) { MUSIC.next = c.currentTime + 0.15; return; }
    const now = c.currentTime;
    if (MUSIC.next < now - 0.05) MUSIC.next = now + 0.06;
    let offset = Math.max(0, MUSIC.next - now);
    while (MUSIC.next < now + 0.55) {
      scheduleMusicStep(MUSIC.step, offset);
      MUSIC.step = (MUSIC.step + 1) % (MUSIC_PROG.length * 8);
      MUSIC.next += MUSIC_STEP;
      offset += MUSIC_STEP;
    }
  }

  function startMusic() {
    if (!state.sound || MUSIC.on) return;
    const c = getAudio();
    if (!c) return;
    try { if (audioNodes && audioNodes.musicBus) audioNodes.musicBus.gain.setTargetAtTime(0.42, c.currentTime, 0.5); } catch (err) { /* ignore */ }
    MUSIC.on = true;
    MUSIC.step = 0;
    MUSIC.next = c.currentTime + 0.25;
    clearInterval(MUSIC.timer);
    MUSIC.timer = setInterval(musicTick, 180);
    musicTick();
  }

  function stopMusic() {
    MUSIC.on = false;
    clearInterval(MUSIC.timer);
    MUSIC.timer = 0;
    if (actx && audioNodes && audioNodes.musicBus) {
      try { audioNodes.musicBus.gain.setTargetAtTime(0.0001, actx.currentTime, 0.1); } catch (err) { /* ignore */ }
    }
  }

  function ensureMusic() {
    if (!state.sound || MUSIC.on || document.hidden) return;
    startMusic();
  }

  function unlockAudio() {
    ensureTgFullscreen();
    if (!state.sound) return;
    getAudio();
    ensureMusic();
  }

  /* ─────────────── Визуальные эффекты ─────────────── */

  function fxRoot() {
    let root = document.getElementById('fx-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'fx-root';
      root.setAttribute('aria-hidden', 'true');
      document.body.appendChild(root);
    }
    return root;
  }

  function fxBurstAt(x, y, colors, count = 8, spread = 42) {
    if (reduceMotion()) return;
    if (lowFxOn()) count = Math.min(count, 6);
    const root = fxRoot();
    for (let i = 0; i < count; i += 1) {
      const s = document.createElement('span');
      s.className = 'fx-spark';
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.6;
      const dist = spread * (0.55 + Math.random() * 0.7);
      s.style.left = x.toFixed(1) + 'px';
      s.style.top = y.toFixed(1) + 'px';
      s.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(0) + 'px');
      s.style.setProperty('--dy', (Math.sin(ang) * dist - 10).toFixed(0) + 'px');
      s.style.setProperty('--c', colors[i % colors.length]);
      s.style.setProperty('--sz', (4 + Math.random() * 5).toFixed(1) + 'px');
      s.style.animationDelay = (Math.random() * 0.06).toFixed(2) + 's';
      root.appendChild(s);
      setTimeout(() => s.remove(), 1000);
    }
  }

  function fxFloatText(x, y, text) {
    if (reduceMotion()) return;
    const el = document.createElement('span');
    el.className = 'fx-float';
    el.textContent = text;
    el.style.left = x.toFixed(1) + 'px';
    el.style.top = y.toFixed(1) + 'px';
    fxRoot().appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  function fxConfetti(count = 40) {
    if (reduceMotion()) return;
    if (lowFxOn()) count = Math.min(count, 20);
    const root = fxRoot();
    const colors = ['#e8c583', '#c7974c', '#8d3140', '#2f6a54', '#bfe6ef', '#fbf4e6', '#e9bfd2'];
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement('span');
      p.className = 'fx-confetti' + (i % 4 === 0 ? ' is-round' : '');
      p.style.left = (Math.random() * 100).toFixed(1) + 'vw';
      p.style.setProperty('--c', colors[i % colors.length]);
      p.style.setProperty('--dur', (2.1 + Math.random() * 1.4).toFixed(2) + 's');
      p.style.setProperty('--delay', (Math.random() * 0.35).toFixed(2) + 's');
      p.style.setProperty('--drift', (Math.random() * 160 - 80).toFixed(0) + 'px');
      p.style.setProperty('--rot', (Math.random() * 900 - 450).toFixed(0) + 'deg');
      root.appendChild(p);
      setTimeout(() => p.remove(), 4000);
    }
  }

  function stageScan(cool = false) {
    if (!play || !play.stage || reduceMotion()) return;
    const el = document.createElement('div');
    el.className = 'stage-scan' + (cool ? ' is-cool' : '');
    play.stage.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  function showCombo(n) {
    if (!play || n < 2) return;
    const el = document.getElementById('combo-pop');
    if (!el) return;
    el.textContent = `Серия ×${n}`;
    el.classList.remove('is-show');
    void el.offsetWidth;
    el.classList.add('is-show');
    clearTimeout(play.comboTimer);
    play.comboTimer = setTimeout(() => { if (el.isConnected) el.classList.remove('is-show'); }, 1250);
  }

  /* ─────────────── Тосты ─────────────── */

  function clearToasts() {
    const root = document.getElementById('toast-root');
    if (root) root.innerHTML = '';
  }

  function toast(msg, kind = '', opts = {}) {
    const root = document.getElementById('toast-root');
    if (!root) return null;
    while (root.children.length >= 3) root.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast' + (kind ? ' is-' + kind : '') + (opts.action ? ' has-action' : '');
    const ico = kind === 'bad' ? UI.alert : kind === 'good' ? UI.check : UI.info;
    const action = opts.action && opts.action.label
      ? `<button class="toast-action" type="button">${escHtml(opts.action.label)}</button>`
      : '';
    el.innerHTML = `${svgClass(ico, 'toast-ico')}<span class="toast-msg">${msg}</span>${action}`;
    root.appendChild(el);
    let ttl = 0;
    const dismiss = () => {
      clearTimeout(ttl);
      el.classList.remove('is-show');
      setTimeout(() => el.remove(), 280);
    };
    if (opts.action && action) {
      el.querySelector('.toast-action').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dismiss();
        try { opts.action.onClick(); } catch (err) { /* ignore */ }
      });
    }
    requestAnimationFrame(() => el.classList.add('is-show'));
    if (!opts.sticky) ttl = setTimeout(dismiss, opts.duration || 3300);
    return { dismiss, el };
  }

  /* ─────────────── Модальные окна ─────────────── */

  let modal = null;
  let modalCloseTimer = 0;
  let drag = null;
  let selectedId = null;
  let selectedWildId = null;
  let play = null;
  let currentRoute = { name: 'home' };
  let listObs = null;
  let casesFilter = 'all';
  let casesQuery = '';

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
    sfx.modal(false);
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
      syncTgChrome();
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
    syncTgChrome();
    sfx.modal(true);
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
    const loreKicker = isNy(level) ? `Находка Кузи · Новогоднее дело № ${level.n}` : `Находка Кузи · Дело № ${level.id}`;
    const html = `
      <div class="modal-head">
        <span class="modal-kicker">${loreKicker}</span>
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
      ['Найдите предметы', 'В комнате спрятано 16, 36 или 72 предмета — в зависимости от сложности. Они перемешаны с мебелью, книгами и чашками. Присматривайтесь к столам, полкам и тёмным углам.'],
      ['Разложите по коробкам', 'Нажмите на предмет, затем на подходящую коробку — или перетащите его (пальцем на телефоне, мышью на компьютере). Предметы лежат слоями: сначала уберите верхние. На средней и сложной есть временная коробка для любых 5 вещей: положите туда предмет, а потом переложите в его коробку — нажмите на вещь в коробке и выберите нужную коробку. В зачёт идут только вещи в своих коробках. Ошиблись коробкой? Мы подскажем правильную категорию.'],
      ['Зовите Кузю', 'В каждом деле Кузя берёт след до 3 раз: обнюхает комнату и подсветит один предмет. Каждые 4 минуты запас пополняется на один нюх. Когда Кузя устал, он смешно откажет и покажет, сколько ждать.'],
      ['Ищите тайники и следы', 'В каждой комнате мерцает звёздочка с находкой Кузи. А в двадцати делах рыжая Сея и чёрная Фрида из семьи Дьяченко оставили кошачьи следы: по подсказке найдите лапку и получите подарок от создателя игры.'],
      ['Сыграйте за Кузю', 'Когда комната убрана, откроется кнопка «Кузя»: в «Трёх в ряд» соберите улики и наберите нужные очки. Победа даёт +1 нюх Кузе и открывает вопрос по книге.'],
      ['Ответьте по книге', 'После победы Кузи прочитайте рассказ и выберите верный вариант. Верный ответ закрывает дело и открывает следующий рассказ и следующее дело; неверные варианты можно отбрасывать без ограничений.'],
      ['Собирайте звёзды', 'Число подсказок и строгость звёзд зависят от сложности в настройках. Лучший результат сохраняется при переигровке.'],
      ['Новогодняя игра', 'На главной есть отдельная «Новогодняя игра»: 30 зимних дел. В каждом — поиск предметов (16, 36 или 72 по сложности) по коробкам, «Три в ряд» за Кузю и «Мемори Сеи и Фриды»: 12 карточек и 6 пар. Пройдите все три этапа, чтобы открыть следующее дело.'],
      ['След дня', 'В дневнике во вкладке «След дня» каждый день по Москве появляется новая короткая загадка на внимание и логику — одна для всех сыщиков. Попытка одна, после ответа показываются разбор и статистика. Верные ответы подряд собирают серию и награды «Первый след» и «Неделя наблюдений».'],
      ['Поручения Кузи', 'В «Досье сыщика» каждый день по Москве — три поручения из четырёх: закрыть дело вопросом по книге, убрать комнату на три звезды, выиграть в «Три в ряд» и найти тайник Кузи. Выполненное забирайте кнопкой «Забрать»: печать остаётся в досье, а за 10 и 30 поручений дают награды «Кузин помощник» и «Правая лапа Кузи».'],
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
        <p class="help-foot"><b>Сохранение.</b> В Telegram прогресс привязан к вашему ID и синхронизируется через облако Telegram — играть можно с любого устройства. В браузере звёзды, находки, кошачьи подарки и незавершённые попытки хранятся локально.</p>
        <div class="help-actions">
          <button class="btn btn-primary" type="button" data-action="close-modal" data-autofocus>Понятно</button>
        </div>
      </div>`;
    openModal(html, { className: 'is-help', labelledBy: 'help-title' });
  }

  function toggleRowHTML(action, on, label, sub, icon) {
    return `<button class="toggle-row${on ? ' is-on' : ''}" type="button" data-action="${action}" role="switch" aria-checked="${on}">
      <span class="toggle-ico" aria-hidden="true">${icon}</span>
      <span class="toggle-body"><b>${label}</b><small>${sub}</small></span>
      <span class="switch" aria-hidden="true"><i></i></span>
    </button>`;
  }

  function settingsHTML() {
    const cur = diffCfg().id;
    const opts = Object.values(DIFFICULTIES).map((d) => `<button class="diff-opt${d.id === cur ? ' is-active' : ''}" type="button" data-action="set-difficulty" data-diff="${d.id}" aria-pressed="${d.id === cur}">
      <span class="diff-radio" aria-hidden="true">${d.id === cur ? UI.check : ''}</span>
      <span class="diff-body"><span class="diff-name">${d.name}<em>${d.tag}</em></span><span class="diff-desc">${d.desc}</span></span>
    </button>`).join('');
    const fsOn = tgIsFullscreen() || !!fsElement();
    const rows = [
      toggleRowHTML('toggle-sound', state.sound, 'Звук и музыка',
        state.sound ? 'Тихие эффекты и фоновая мелодия' : 'Выключено — нажмите, чтобы включить',
        state.sound ? UI.soundOn : UI.soundOff),
      isTg() ? toggleRowHTML('toggle-vibration', state.vibration !== false, 'Вибрация', 'Лёгкий отклик при выборе и находках', UI.paw) : '',
      !isTg() && fullscreenAvailable() ? toggleRowHTML('toggle-fullscreen', fsOn, 'Во весь экран', fsOn ? 'Игра занимает весь экран' : 'Развернуть на весь экран', UI.fullscreen) : '',
    ].join('');
    return `
      <div class="modal-head">
        <div>
          <span class="modal-kicker">Игра</span>
          <h2 class="modal-title" id="settings-title">Настройки</h2>
        </div>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="modal-scroll">
        <h3 class="set-title">Звук и отклик</h3>
        <div class="toggle-list">${rows}</div>
        <h3 class="set-title">Сложность</h3>
        <p class="settings-lead">Сложность меняет число предметов в комнате (16, 36 или 72), временную коробку для любых 5 вещей, запас подсказок, строгость звёзд и правила «Три в ряд». Переключать можно в любой момент — комната и партия пересоберутся сразу.</p>
        <div class="diff-list" role="group" aria-label="Уровень сложности">${opts}</div>
        <p class="help-foot" id="diff-now"><b>Сейчас:</b> ${diffCfg().name} · ${diffCfg().tag.toLowerCase()}. Комната: ${diffCfg().items} предметов, «Три в ряд»: ${diffCfg().kz.board}×${diffCfg().kz.board}, ${diffCfg().kz.moves} ходов.</p>
        <div class="help-actions">
          <button class="btn btn-primary" type="button" data-action="close-modal" data-autofocus>Готово</button>
        </div>
      </div>`;
  }

  function openSettings() {
    openModal(settingsHTML(), { className: 'is-settings', labelledBy: 'settings-title' });
  }

  function setDifficulty(id) {
    if (!DIFFICULTIES[id] || state.difficulty === id) return;
    const hadSettings = !!(modal && modal.dialog && modal.dialog.classList.contains('is-settings'));
    const r = currentRoute || {};
    const dynamicPage = r.name === 'play' || r.name === 'kuzia'
      || (r.name === 'newyear' && (r.stage === 'room' || r.stage === 'kuzia'));
    state.difficulty = id;
    save();
    sfx.select();
    if (hadSettings || dynamicPage) {
      render();
      if (dynamicPage) save();
      if (hadSettings) openSettings();
    }
    const now = document.getElementById('diff-now');
    if (now) now.innerHTML = `<b>Сейчас:</b> ${diffCfg().name} · ${diffCfg().tag.toLowerCase()}. Комната: ${diffCfg().items} предметов, «Три в ряд»: ${diffCfg().kz.board}×${diffCfg().kz.board}, ${diffCfg().kz.moves} ходов.`;
    toast(`Сложность: ${diffCfg().name}`, 'good');
  }

  function openConfirmReset() {
    const html = `
      <div class="modal-head">
        <span class="modal-kicker">Дневник сыщика</span>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="confirm-box">
        <h2 id="confirm-title">Сбросить прогресс?</h2>
        <p>Все звёзды, закрытые дела, находки Кузи, кошачьи подарки и незавершённые попытки исчезнут. Вернуть их будет нельзя.</p>
        <div class="confirm-actions">
          <button class="btn btn-ghost" type="button" data-action="close-modal" data-autofocus>Отмена</button>
          <button class="btn btn-primary" type="button" data-action="confirm-reset">Сбросить всё</button>
        </div>
      </div>`;
    openModal(html, { className: 'in-confirm', labelledBy: 'confirm-title' });
  }

  /* ─────────────── Модалка завершения и вопрос по книге ─────────────── */

  function nextActionHTML(level) {
    const next = LEVELS.find((x) => x.id > level.id && isUnlocked(x) && !isClosed(x.id));
    if (next) {
      const isNext = next.id === level.id + 1;
      return `<a class="btn btn-primary" href="#play/${next.id}" data-autofocus>${isNext ? 'Следующее дело' : 'К делу № ' + next.id} ${UI.arrowRight}</a>`;
    }
    return `<a class="btn btn-primary" href="#archive" data-autofocus>${UI.book} В дневник сыщика</a>`;
  }

  function completionHTML(level, result, animateStars, prevStars, isNew) {
    const closed = !!result.deduction.correct;
    const q = quizFor(level);
    const won = kuziaWon(level.id);
    const stars = result.stars;
    const starHtml = [0, 1, 2].map((i) => {
      const on = i < stars;
      if (on && animateStars && i >= prevStars) {
        return starSvg(true, 'is-new', `--d:${(0.12 + (i - prevStars) * 0.16).toFixed(2)}s`);
      }
      return starSvg(on);
    }).join('');

    const secretFound = !!state.secrets[level.id];
    const ret = closed ? bookStory(level.id) : null;
    const lastStory = level.id === LEVELS.length;
    const retelling = ret
      ? `<div class="book-unlock${lastStory ? ' is-finale' : ''}">
          <div class="book-unlock-top"><span class="book-unlock-kicker">${UI.book} Книга · Рассказ ${level.id} из ${LEVELS.length} · ${partWord(ret.pageCount)}</span><span class="book-unlock-part">${String(PARTS[level.part] || 'Часть').split(' · ')[0]}${lastStory ? ' · Финал' : ''}</span></div>
          <h3 class="book-unlock-title">${ret.title}</h3>
          <p class="book-unlock-text">${ret.text}</p>
          <a class="btn btn-ghost btn-sm book-unlock-read" href="#book/${level.id}/1">${UI.book} Читать рассказ полностью ${UI.arrowRight}</a>
          ${lastStory ? '<p class="book-finale-note">На этом книга заканчивается — все 300 рассказов собраны.</p>' : '<p class="book-unlock-note">Следующий рассказ откроется после закрытия дела № ' + (level.id + 1) + '.</p>'}
        </div>`
      : '';
    const deduction = closed && q
      ? `<div class="verdict-result">
          <div class="deduct-ok">${UI.check} Ответ по книге верен</div>
          <div class="deduct-answer">${q.options[q.answer].t}</div>
          <p class="verdict-explain">${q.explain}</p>
        </div>`
      : '';

    let seal;
    let title;
    let sub;
    let actions;
    if (closed) {
      seal = `${UI.check} Дело № ${level.id} закрыто`;
      title = 'Дело закрыто!';
      sub = `Комната убрана, Кузя выиграл партию, ответ по книге верен. Рассказ № ${level.id} открыт в дневнике.`;
      actions = `${nextActionHTML(level)}
         <button class="btn btn-ghost" type="button" data-action="share-case" data-level="${level.id}">${UI.share || ''}<span>Поделиться делом</span></button>
         <button class="btn btn-ghost" type="button" data-action="replay" data-level="${level.id}">${UI.replay} Переиграть</button>
         <a class="btn btn-ghost" href="#cases">К делам</a>`;
    } else if (won) {
      seal = `${UI.paw} Комната убрана · Кузя победил`;
      title = 'Остался вопрос по книге';
      sub = 'Кузя уже выиграл партию. Прочитайте рассказ и ответьте на вопрос — верный ответ закроет дело.';
      actions = `<button class="btn btn-primary" type="button" data-action="open-book-quiz" data-level="${level.id}" data-autofocus>${UI.book} Ответить по книге</button>
         <a class="btn btn-ghost" href="#kuzia/${level.id}">${UI.replay} Ещё партия</a>
         <button class="btn btn-ghost" type="button" data-action="replay" data-level="${level.id}">${UI.replay} Переиграть комнату</button>
         <a class="btn btn-ghost" href="#cases">К делам</a>`;
    } else {
      seal = `${UI.sparkle} Порядок наведён`;
      title = 'Комната убрана';
      sub = 'Теперь сыграйте партию в «Три в ряд» за Кузю, а затем ответьте на вопрос по книге — это закроет дело.';
      actions = `<a class="btn btn-primary" href="#kuzia/${level.id}" data-autofocus>${UI.paw} Играть в «Три в ряд»</a>
         <button class="btn btn-ghost" type="button" data-action="replay" data-level="${level.id}">${UI.replay} Переиграть комнату</button>
         <a class="btn btn-ghost" href="#cases">К делам</a>
         <button class="btn btn-ghost" type="button" data-action="close-modal">Подумать ещё</button>`;
    }

    return `
      <div class="modal-scroll">
        <div class="modal-head">
          <span class="modal-kicker">Дело № ${level.id} · ${level.title}</span>
          <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
        </div>
        <div class="complete-top">
          <span class="seal-badge ${closed ? 'is-gold' : 'is-pending'}">${seal}</span>
          <div class="complete-title" id="complete-title">${title}</div>
          <div class="complete-stars" role="img" aria-label="Звёзды: ${stars} из 3">${starHtml}</div>
          <p class="complete-sub">${sub}</p>
          <div class="stat-row">
            <span>Ошибки: <b>${result.errors}</b></span>
            <span>Подсказки: <b>${result.hints}</b></span>
            <span>Кузя: ${result.kuzia ? '<span class="ok">помог</span>' : 'отдыхал'}</span>
            <span>Тайник: ${secretFound ? '<span class="ok">найден</span>' : 'не найден'}</span>
          </div>
        </div>
        ${closed ? chapterBannerHTML(level) : ''}
        ${cardRewardHTML(level, isNew)}
        ${deduction}
        ${retelling}
        <div class="complete-actions">${actions}</div>
      </div>`;
  }

  function openCompletionFor(levelId, opts = {}) {
    const level = findLevel(levelId);
    if (!level) return;
    if (isNy(level)) {
      if (nyDone(level.id)) openNyCompletion(level.n);
      else openNyRoomModal(level, !!opts.animateStars, Number(opts.prevStars) || 0);
      return;
    }
    const result = state.results[level.id];
    if (!result) return;
    clearToasts();
    const animateStars = !!opts.animateStars;
    const prevStars = Number(opts.prevStars) || 0;
    openModal(completionHTML(level, result, animateStars, prevStars, !!opts.isNew), { className: 'is-wide', labelledBy: 'complete-title', instant: !!modal });
    if (animateStars && result.stars > prevStars) {
      for (let i = prevStars; i < result.stars; i += 1) {
        setTimeout(() => { if (state.sound) sfx.star(i); }, 140 + (i - prevStars) * 170);
      }
    }
  }

  function openCompletion(animateStars = false, prevStars = 0) {
    if (!play) return;
    openCompletionFor(play.L.id, { animateStars, prevStars, isNew: !!play.cardNew });
    play.cardNew = false;
  }

  function openBookQuiz(levelId) {
    const level = LEVEL_BY_ID.get(Number(levelId));
    if (!level) return;
    if (!roomDone(level.id)) {
      sfx.error();
      toast(`Сначала наведите порядок в комнате дела № ${level.id}.`, '');
      return;
    }
    if (isClosed(level.id)) { openCompletionFor(level.id); return; }
    if (!kuziaWon(level.id)) {
      sfx.error();
      toast('Вопрос по книге откроется после победы в «Три в ряд» за Кузю.', '');
      return;
    }
    const q = quizFor(level);
    if (!q) return;
    const story = bookStory(level.id);
    const res = state.results[level.id];
    const attempts = (res && res.deduction && res.deduction.attempts) || 0;
    const html = `<div class="modal-scroll">
        <div class="modal-head">
          <div>
            <span class="modal-kicker">Вопрос по книге · Дело № ${level.id}</span>
            <h2 class="modal-title" id="quiz-title">Ответьте по книге</h2>
          </div>
          <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
        </div>
        <div class="quiz-read">
          <div class="quiz-read-top"><span>${UI.book} Рассказ № ${level.id}</span><b>${q.title}</b></div>
          <p>${story ? story.text : ''}</p>
          <a class="quiz-read-more" href="#book/${level.id}/1">${UI.book} Читать рассказ полностью${story && story.pageCount ? ` · ${partWord(story.pageCount)}` : ''} ${UI.arrowRight}</a>
        </div>
        <div class="deduct quiz" id="quiz">
          <div class="deduct-head"><span class="deduct-ico" aria-hidden="true">?</span><h3>Вопрос по книге</h3></div>
          <p class="deduct-q" id="quiz-q">${q.question}</p>
          <div class="options" role="group" aria-labelledby="quiz-q">
            ${q.options.map((o, i) => `<button class="option" type="button" data-action="book-answer" data-idx="${i}" data-level="${level.id}"${i === 0 ? ' data-autofocus' : ''}><span class="option-letter">${'АБВГ'[i]}</span><span class="option-text">${o.t}</span></button>`).join('')}
          </div>
        </div>
        <p class="deduct-note">Верный ответ закроет дело № ${level.id} и откроет следующий рассказ. Неверные варианты можно отбрасывать — попытки не ограничены.${attempts ? ` Уже попыток: ${attempts}.` : ''}</p>
        <div class="complete-actions">
          <button class="btn btn-ghost" type="button" data-action="close-modal">Подумать ещё</button>
        </div>
      </div>`;
    openModal(html, { className: 'is-wide is-quiz', labelledBy: 'quiz-title' });
  }

  function handleBookAnswer(idx, btn, levelId) {
    const level = LEVEL_BY_ID.get(Number(levelId));
    const q = level ? quizFor(level) : null;
    const result = level ? state.results[level.id] : null;
    if (!level || !q || !result || result.deduction.correct || !kuziaWon(level.id)) return;
    const d = result.deduction;
    d.attempts = (d.attempts || 0) + 1;
    if (idx === q.answer) {
      d.correct = true;
      d.choice = idx;
      bumpQuest('case');
      save();
      if (play && play.L.id === level.id) {
        play.result = result;
        const noteEl = $('.play-progress-note');
        if (noteEl) noteEl.innerHTML = `${starSvg(true)} ${playNote(level, 'done', null, result)}`;
      }
      sfx.win();
      fxConfetti(64);
      openCompletionFor(level.id);
      toast(`Ответ по книге верен! Дело № ${level.id} закрыто.`, 'good');
      return;
    }
    save();
    sfx.verdictWrong();
    btn.classList.add('is-wrong');
    btn.disabled = true;
    const why = q.options[idx] && q.options[idx].why;
    if (why && !(btn.nextElementSibling && btn.nextElementSibling.classList.contains('option-why'))) {
      btn.insertAdjacentHTML('afterend', `<p class="option-why">${why}</p>`);
    }
    const nextOpt = btn.closest('.options') ? btn.closest('.options').querySelector('.option:not(:disabled)') : null;
    if (nextOpt) nextOpt.focus({ preventScroll: true });
  }

  function startReplay(levelId) {
    const fallbackNy = currentRoute.name === 'newyear' && currentRoute.n ? NY_BY_N.get(currentRoute.n) : null;
    const fallbackId = (fallbackNy && fallbackNy.id) || (play && play.L.id) || (currentRoute.name === 'play' || currentRoute.name === 'kuzia' ? currentRoute.id : 0);
    const id = Number(levelId) || fallbackId;
    const level = findLevel(id);
    if (!level) return;
    bagOf(level).attempts[level.id] = freshAttempt();
    save();
    sfx.click();
    if (modal) closeModal(true);
    if (isNy(level)) {
      if (currentRoute.name === 'newyear' && currentRoute.n === level.n && (currentRoute.stage || 'room') === 'room') render();
      else location.hash = `#newyear/${level.n}`;
      return;
    }
    if (currentRoute.name === 'play' && currentRoute.id === id) render();
    else location.hash = `#play/${id}`;
  }

  function confirmReset() {
    const sound = state.sound;
    const vibration = state.vibration !== false;
    state = freshState();
    state.sound = sound;
    state.vibration = vibration;
    save();
    sfx.click();
    clearModalDOM();
    if (currentRoute.name === 'archive') render();
    else location.hash = '#archive';
    toast('Прогресс сброшен. Новое расследование!', 'good');
  }

  /* ─────────────── Разметка: шапка, подвал, главная ─────────────── */

  function footerHTML(light) {
    const saved = isTg() && tgUid()
      ? 'Прогресс привязан к вашему Telegram ID и синхронизируется между устройствами.'
      : 'Прогресс хранится только в вашем браузере.';
    return `<footer class="site-footer${light ? ' is-light' : ''}">
      <p style="margin:0 0 4px">Граф Аверин · Уютные дела — любительская игра по мотивам романа Виктора Дашкевича.</p>
      <p style="margin:0;opacity:.8">${saved}</p>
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
          <span class="music-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <button class="fs-btn" type="button" data-action="toggle-fullscreen" data-fs="off" aria-pressed="false" aria-label="Открыть во весь экран" title="Во весь экран">
            <span class="fs-enter">${UI.fullscreen}</span><span class="fs-exit">${UI.fullscreenExit}</span>
          </button>
          <button class="settings-btn" type="button" data-action="open-settings" aria-label="Настройки игры" title="Настройки игры">${UI.settings}</button>
          <button class="sound-btn" type="button" data-action="toggle-sound" aria-pressed="${state.sound}" aria-label="${state.sound ? 'Выключить звук' : 'Включить звук'}" title="Звук и музыка">
            ${svgClass(UI.soundOn, 'is-on')}${svgClass(UI.soundOff, 'is-off')}
          </button>
        </div>
      </div>
      <span class="header-progress" aria-hidden="true"></span>
    </header>`;
  }

  function homeCta() {
    const next = LEVELS.find((L) => isUnlocked(L) && !isClosed(L.id));
    if (!next) return { href: '#cases', label: 'Все дела закрыты' };
    const res = state.results[next.id];
    const att = state.attempts[next.id];
    if (res) return kuziaWon(next.id)
      ? { href: `#play/${next.id}`, label: 'Ответить по книге' }
      : { href: `#kuzia/${next.id}`, label: 'Кузя: три в ряд' };
    if (att && att.placed.length > 0) return { href: `#play/${next.id}`, label: `Продолжить дело № ${next.id}` };
    return { href: `#play/${next.id}`, label: 'Начать расследование' };
  }

  const DECOR = {
    spark: UI.sparkle,
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.45 6.19 20.5 7.3 14.03 2.6 9.45l6.5-.95L12 2.6z"/></svg>',
    paw: UI.paw,
    book: UI.book,
    search: UI.search,
    feather: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.7 3.3c-5.9.4-11.2 3.7-13.5 9.3-.8 1.9-1 4-.8 5.8L4.1 20.9l1.4 1.2 2.3-2.4c1.9.2 4-.1 5.8-1 5.6-2.4 8.8-7.6 9.1-13.4.04-.9-.3-2-2-2z"/><path d="M6.6 19.3c1.2-4.6 4.2-8.6 8.8-11.2-3.5 2.9-5.9 6.5-7.1 10.8l-1.7.4z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" opacity=".65"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.4" cy="16" r="3.6"/><path d="m10 13.4 8.6-8.6M16.1 7.3l2.5 2.5M13.6 9.8l2.2 2.2"/></svg>',
    letter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.6" width="18" height="12.8" rx="2.2"/><path d="m3.9 7.2 8.1 5.9 8.1-5.9"/></svg>',
    cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.2h11.6v5.2a4.4 4.4 0 0 1-4.4 4.4H8.4A4.4 4.4 0 0 1 4 14.4V9.2z"/><path d="M15.6 10.7h1.6a2.6 2.6 0 0 1 0 5.2h-1.6M7.6 6.3c-.7.9.7 1.4 0 2.4M10.8 6.3c-.7.9.7 1.4 0 2.4"/></svg>',
    yarn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="11.6" r="7.4"/><path d="M5.4 7.1c3.4 2.7 7.1 6 9.1 11.2M4.2 13c3.9-.9 8.5-2.7 12.3-2.5M8.6 4.8c1 3.4 4.1 6.5 7.8 7.9"/><path d="M17.4 17.2c2 1.2 2.4 2.4 1.6 3.5"/></svg>',
    bauble: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 2.6v2.6"/><rect x="9.8" y="4.7" width="4.4" height="2.3" rx=".8" fill="currentColor" stroke="none"/><circle cx="12" cy="14" r="6.1"/><path d="M8.8 11.9c1.3-1.2 3.3-1.6 5.5-.7M9.1 16.3c1.8.8 4.1.6 5.7-.9" opacity=".6"/></svg>',
    snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.4v19.2M3.7 7.2l16.6 9.6M20.3 7.2 3.7 16.8"/><path d="M9.4 4.1 12 6.6l2.6-2.5M9.4 19.9 12 17.4l2.6 2.5M4.7 9.8l.4-3.7 3.6.3M19.3 14.2l-.4 3.7-3.6-.3M19.3 9.8 18.9 6.1l-3.6.3M4.7 14.2l.4 3.7 3.6-.3"/></svg>',
  };

  /* [иконка, x%, y%, размер, dx, dy, длительность, задержка, поворот0, поворот2, поворот3, прозрачность, второй цвет] */
  const MOTIFS = {
    home: [
      ['cup', 6, 68, 46, 18, -20, 30, -8, -6, 5, -3, .2],
      ['paw', 88, 20, 34, -16, 24, 26, -12, 16, -8, 22, .24, 1],
      ['spark', 78, 68, 26, 14, -20, 22, -4, 0, 20, 40, .3],
      ['key', 14, 22, 38, 20, 16, 34, -18, -20, 8, -10, .18, 1],
      ['letter', 72, 12, 40, -14, 22, 32, -6, 8, -6, -14, .17],
      ['book', 90, 78, 40, -18, -16, 36, -22, -10, 6, 10, .18, 1],
      ['glow', 22, 36, 14, 26, -22, 14, -2, 0, 0, 0, .5],
      ['glow', 62, 52, 10, -22, -30, 17, -9, 0, 0, 0, .45, 1],
      ['glow', 84, 40, 12, 18, 20, 19, -5, 0, 0, 0, .4],
      ['glow', 44, 78, 9, -16, -24, 16, -11, 0, 0, 0, .4, 1],
    ],
    cases: [
      ['search', 64, 11, 44, -16, 20, 32, -10, 14, -10, 4, .3, 1],
      ['paw', 89, 5, 34, -12, 18, 28, -6, 18, -8, 20, .28, 1],
      ['spark', 60, 23, 26, 14, -16, 24, -8, 0, 24, 48, .34],
      ['key', 2, 18, 38, 14, 18, 32, -14, -18, 10, 24, .26],
      ['feather', 1, 46, 46, 16, -20, 36, -20, 18, -12, 6, .22],
      ['letter', 96, 38, 36, -14, 16, 34, -16, -8, 6, 12, .24, 1],
      ['paw', 97, 72, 32, -12, -16, 30, -4, 14, -8, -18, .24],
      ['glow', 22, 20, 12, 24, -22, 15, -3, 0, 0, 0, .48],
      ['glow', 72, 16, 10, -20, 18, 18, -8, 0, 0, 0, .44, 1],
      ['glow', 94, 52, 13, 16, -24, 16, -12, 0, 0, 0, .42],
    ],
    archive: [
      ['feather', 57, 12, 46, 18, 20, 34, -9, -16, 8, 18, .26],
      ['book', 93, 17, 44, -16, 18, 38, -15, 10, -6, -12, .24, 1],
      ['key', 3, 24, 40, 16, 16, 32, -4, 16, -10, 6, .24],
      ['letter', 88, 6, 38, -14, 16, 36, -22, -8, 8, 14, .22, 1],
      ['spark', 71, 9, 26, 12, -14, 24, -7, 0, 20, 40, .32],
      ['paw', 3, 78, 32, 14, -18, 30, -11, 18, -10, 4, .24, 1],
      ['feather', 96, 82, 42, -14, -18, 40, -18, 24, -14, 4, .22, 1],
      ['cup', 63, 92, 36, 12, -14, 36, -16, -6, 6, -2, .2],
      ['glow', 30, 14, 22, 26, -20, 20, -4, 0, 0, 0, .34],
      ['glow', 85, 10, 16, -20, 18, 24, -10, 0, 0, 0, .32, 1],
      ['glow', 8, 58, 14, 16, -20, 17, -6, 0, 0, 0, .3],
    ],
    book: [
      ['feather', 7, 20, 46, 16, 20, 34, -8, -14, 8, 16, .24],
      ['feather', 91, 76, 42, -16, -18, 38, -20, 18, -10, -2, .22, 1],
      ['book', 90, 14, 40, -14, 18, 36, -14, 10, -6, -10, .2, 1],
      ['spark', 82, 48, 24, 12, -18, 24, -5, 0, 20, 40, .3],
      ['letter', 6, 80, 38, 16, -16, 34, -16, -8, 6, 12, .22, 1],
      ['glow', 24, 32, 26, 24, -20, 24, -6, 0, 0, 0, .28],
      ['glow', 72, 66, 20, -18, -22, 22, -12, 0, 0, 0, .26, 1],
    ],
    play: [
      ['paw', 36, 4, 32, 14, 18, 30, -9, -16, 8, 20, .24, 1],
      ['search', 74, 3, 38, -14, 16, 34, -6, 14, -8, 4, .22],
      ['spark', 96, 8, 26, 10, -14, 24, -4, 0, 20, 40, .28],
      ['key', 2, 24, 36, 14, 16, 32, -12, -16, 10, 24, .22],
      ['feather', 97, 74, 44, -14, -16, 38, -19, 16, -10, 4, .2, 1],
      ['paw', 2, 84, 32, 12, -16, 30, -4, -18, 10, -4, .22, 1],
      ['cup', 2, 54, 30, 12, -14, 36, -15, -6, 6, -2, .18],
      ['glow', 42, 5, 10, 18, -16, 16, -3, 0, 0, 0, .42],
      ['glow', 97, 40, 12, -14, -18, 19, -9, 0, 0, 0, .42, 1],
      ['glow', 40, 88, 10, 14, -22, 18, -13, 0, 0, 0, .36],
    ],
    kuzia: [
      ['yarn', 88, 4, 42, -14, 16, 32, -7, -12, 10, 22, .26],
      ['paw', 62, 8, 30, -12, 16, 28, -12, 16, -8, 22, .24, 1],
      ['star', 3, 6, 28, 12, 16, 26, -8, 0, 18, 34, .3, 1],
      ['yarn', 97, 68, 42, -14, -14, 36, -20, 14, -10, -18, .22, 1],
      ['paw', 2, 74, 34, 12, -18, 30, -4, -18, 10, -4, .22],
      ['spark', 96, 42, 24, 10, -14, 22, -10, 0, 24, 44, .28],
      ['cup', 93, 48, 30, -10, 14, 38, -16, 6, -6, 8, .16],
      ['star', 78, 92, 24, 10, -14, 24, -6, 0, 18, 34, .26],
      ['glow', 40, 4, 10, 16, -14, 16, -2, 0, 0, 0, .42],
      ['glow', 97, 34, 12, -14, 18, 19, -8, 0, 0, 0, .42, 1],
      ['glow', 6, 58, 9, 12, -18, 17, -11, 0, 0, 0, .36],
    ],
    newyear: [
      ['bauble', 5, 14, 52, 16, 20, 34, -8, -10, 8, 16, .38],
      ['star', 89, 10, 34, -14, 16, 26, -12, 10, -8, -18, .4, 1],
      ['bauble', 94, 66, 44, -16, -16, 38, -18, 12, -8, -16, .34, 1],
      ['star', 7, 74, 30, 14, -18, 28, -5, -8, 14, 26, .38],
      ['spark', 80, 48, 26, 12, -16, 22, -7, 0, 20, 40, .42, 1],
      ['bauble', 34, 7, 38, 12, 16, 36, -14, 8, -6, -12, .28],
      ['star', 56, 12, 26, 10, 14, 30, -16, 0, 18, 32, .34, 1],
      ['paw', 20, 88, 32, 14, -16, 32, -20, -14, 8, 18, .26, 1],
      ['glow', 18, 36, 20, 22, -20, 18, -4, 0, 0, 0, .45],
      ['glow', 76, 30, 16, -18, 20, 22, -10, 0, 0, 0, .4, 1],
      ['glow', 58, 82, 18, 14, -24, 20, -6, 0, 0, 0, .38],
    ],
    memory: [
      ['paw', 6, 20, 40, 16, 20, 30, -8, -14, 8, 18, .26],
      ['paw', 92, 74, 36, -14, -18, 34, -18, 14, -8, -16, .24, 1],
      ['bauble', 92, 16, 44, -16, 18, 36, -12, 10, -8, -14, .3],
      ['star', 7, 76, 32, 14, -16, 26, -5, -8, 14, 28, .34, 1],
      ['spark', 82, 50, 24, 12, -16, 24, -7, 0, 20, 40, .36],
      ['bauble', 30, 86, 36, 12, -16, 34, -16, 8, -6, -10, .24, 1],
      ['star', 52, 8, 26, 10, 14, 28, -10, 0, 18, 32, .32],
      ['glow', 20, 40, 20, 20, -22, 20, -5, 0, 0, 0, .38],
      ['glow', 74, 32, 16, -16, 18, 22, -11, 0, 0, 0, .36, 1],
    ],
  };

  function ambientMotifsHTML(kind) {
    const out = (MOTIFS[kind] || []).map((m) => {
      const [n, x, y, s, dx, dy, du, d, r0, r2, r3, o, alt] = m;
      if (n === 'glow') {
        return `<span class="amb-glow${alt ? ' is-b' : ''}" style="--x:${x}%;--y:${y}%;--s:${s}px;--dx:${dx}px;--dy:${dy}px;--du:${du}s;--d:${d}s;--o:${o}"></span>`;
      }
      return `<span class="amb-motif${alt ? ' is-b' : ''}" style="--x:${x}%;--y:${y}%;--s:${s}px;--dx:${dx}px;--dy:${dy}px;--du:${du}s;--d:${d}s;--r0:${r0}deg;--r2:${r2}deg;--r3:${r3}deg;--o:${o}">${DECOR[n]}</span>`;
    });
    if (kind === 'newyear' || kind === 'memory') {
      const count = kind === 'newyear' ? 15 : 12;
      for (let i = 0; i < count; i++) {
        const x = (i * 29 + 5) % 94 + 2, sz = 12 + (i % 4) * 6;
        const d = (i * 7) % 22, du = 15 + (i * 5) % 13;
        const dx = (i % 2 ? 1 : -1) * (18 + (i * 11) % 40);
        const o = .42 + (i % 3) * .14;
        const gold = i % 4 === 0 ? ' is-gold' : '';
        if (i % 2) {
          const y = 8 + (i * 23 + 11) % 80;
          out.push(`<span class="amb-snow is-drift${gold}" style="--x:${x}%;--y:${y}%;--s:${Math.max(10, sz - 4)}px;--dx:${dx}px;--du:${10 + (i * 3) % 9}s;--d:-${d}s;--o:${o}">${DECOR.snow}</span>`);
        } else {
          out.push(`<span class="amb-snow${gold}" style="--x:${x}%;--s:${sz}px;--dx:${dx}px;--du:${du}s;--d:-${d}s;--o:${o}">${DECOR.snow}</span>`);
        }
      }
    }
    return out.join('');
  }

  function ambientGarlandHTML() {
    const bulbs = [];
    const count = 11;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = 4 + t * 92, y = 9 + Math.sin(Math.PI * t) * 30;
      const du = 2.4 + (i % 4) * .55, d = (i * .63).toFixed(1);
      const tone = i % 3 === 1 ? ' is-b' : i % 3 === 2 ? ' is-c' : '';
      bulbs.push(`<span class="amb-bulb${tone}" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}px;--du:${du}s;--d:-${d}s"></span>`);
    }
    return `<span class="amb-garland"><span class="amb-garland-cord"></span>${bulbs.join('')}</span>`;
  }

  function ambientHTML(kind) {
    if (lowFxOn()) return '';
    const dark = kind === 'home' || kind === 'cases';
    const calm = kind === 'play' || kind === 'kuzia' || kind === 'book';
    const winter = kind === 'newyear' || kind === 'memory';
    const dust = [];
    for (let i = 0; i < (dark ? 12 : 8); i++) {
      const x = (i * 37 + 9) % 100, sz = 3 + (i % 4), d = (i * 53) % 20;
      const du = dark ? 17 + (i * 5) % 12 : 20 + (i * 7) % 12;
      const dx = (i % 2 ? 1 : -1) * (14 + (i * 9) % 30);
      dust.push(`<span class="amb-dot" style="--x:${x}%;--s:${sz}px;--d:-${d}s;--du:${du}s;--dx:${dx}px"></span>`);
    }
    const shoot = dark
      ? '<span class="amb-shoot" style="--x:52%;--y:7%;--du:11s;--d:-3s"></span><span class="amb-shoot" style="--x:74%;--y:22%;--du:17s;--d:-11s"></span>'
      : '';
    const twinkles = [];
    const lightCount = calm ? 12 : 18;
    for (let i = 0; i < lightCount; i++) {
      const x = (i * 47 + 13) % 94 + 3, y = (i * 31 + 9) % 88 + 4;
      const s = 2.4 + (i % 3) * 1.3, du = 2.8 + ((i * 7) % 15) * .36, d = -((i * 11) % 9);
      const o = .5 + (i % 3) * .16;
      twinkles.push(`<span class="amb-twinkle${i % 4 === 0 ? ' is-b' : ''}" style="--x:${x}%;--y:${y}%;--s:${s.toFixed(1)}px;--du:${du.toFixed(2)}s;--d:${d}s;--o:${o.toFixed(2)}"></span>`);
    }
    const flarePos = [[11, 15, 34], [86, 26, 28], [70, 78, 32], [32, 62, 24]];
    const flares = flarePos.slice(0, calm ? 2 : 4).map(([x, y, sz], i) =>
      `<span class="amb-flare${i % 2 ? ' is-b' : ''}" style="--x:${x}%;--y:${y}%;--s:${sz}px;--du:${6 + i * 1.7}s;--d:-${2 + i * 2.1}s;--o:${(.72 + i * .06).toFixed(2)}">${DECOR.spark}</span>`
    );
    const aurora = '<span class="amb-aurora"><span class="amb-aur a1"></span><span class="amb-aur a2"></span><span class="amb-aur a3"></span></span><span class="amb-halo"></span><span class="amb-halo h2"></span>';
    return `<div class="ambient amb-${kind}" aria-hidden="true">${aurora}<span class="amb a1"></span><span class="amb a2"></span><span class="amb a3"></span><span class="amb-dust">${dust.join('')}</span>${shoot}${ambientMotifsHTML(kind)}${twinkles.join('')}${flares.join('')}${winter ? ambientGarlandHTML() : ''}</div>`;
  }

  function homeHTML() {
    const cta = homeCta();
    const features = [
      { ico: UI.search, title: 'Поиск и коробки', text: '16, 36 или 72 предмета в комнате.', href: '#cases' },
      { ico: UI.paw, title: 'Кузя-помощник', text: 'Обнюхает комнату и найдёт предмет.', href: '#archive/kuzia' },
      { ico: UI.scales, title: 'Вопрос по книге', text: 'Ответьте на вопрос и закройте дело.', href: '#archive/book' },
      { ico: UI.sparkle, title: 'Новогодняя игра', text: '30 зимних дел: поиск, «Три в ряд» и мемори.', href: '#newyear' },
    ];
    const stars = [[8, 16, 0, 3.2], [15, 74, 1.4, 2.7], [27, 34, 2.1, 3.8], [43, 11, 0.8, 2.9], [57, 66, 2.6, 3.4], [69, 21, 1.9, 3.0], [81, 49, 0.4, 3.6], [91, 79, 2.8, 2.6], [36, 89, 1.2, 3.3], [63, 87, 2.4, 2.5]];
    return `<div class="page page-home">
      ${ambientHTML('home')}
      ${lowFxOn() ? '' : `<div class="home-stars" aria-hidden="true">${stars.map(([x, y, d, du]) => `<span style="left:${x}%;top:${y}%;--d:-${d}s;--du:${du}s"></span>`).join('')}</div>`}
      <div class="home-wrap">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Уютный детектив по мотивам «Графа Аверина»</p>
          <h1 class="hero-title"><span class="line-1">Граф</span><span class="line-2">Аверин</span></h1>
          <div class="hero-script">Уютные дела</div>
          <p class="hero-lead"><strong>${LEVELS.length} дел</strong>, <strong>${UNIQUE_ITEMS} уникальных предметов</strong> и один голодный демон Кузя. Улики, коробки и вопрос по книге.</p>
        </div>
        <div class="hero-actions">
          <a class="btn btn-gold" href="${cta.href}">${UI.search} ${cta.label}</a>
          <button class="btn btn-light" type="button" data-action="open-help">${UI.hint} Как играть</button>
        </div>
        <div class="hero-stats">
          <div class="stat"><b>${LEVELS.length}</b><span>дел в папке</span></div>
          <div class="stat"><b>${UNIQUE_ITEMS}</b><span>предметов</span></div>
          <div class="stat"><b>${secretsFoundCount()}/${LEVELS.length}</b><span>находок Кузи</span></div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <span class="hero-twinkle t1">${UI.sparkle}</span>
          <span class="hero-twinkle t2">${UI.sparkle}</span>
          <span class="hero-twinkle t3">${UI.sparkle}</span>
          <span class="hero-twinkle t4">${UI.sparkle}</span>
          <div class="hero-frame"><img class="hero-cover" src="assets/cover.webp" alt="" fetchpriority="high"></div>
          <div class="hero-badge">${LEVELS.length} дел</div>
          <div class="chip-float c1">${iconSvg('magnifier')}</div>
          <div class="chip-float c2">${iconSvg('key')}</div>
          <div class="chip-float c3">${iconSvg('orb')}</div>
          <div class="chip-float c4">${iconSvg('vatrushka')}</div>
          <div class="hero-cat">${CAT_FULL}</div>
        </div>
      </section>
      ${IS_IOS && !IS_STANDALONE && !isTg() ? `<p class="ios-tip">${UI.sparkle}<span>Как приложение: <b>«Поделиться»</b> → <b>«На экран „Домой“»</b>.</span></p>` : ''}
      <section class="home-features" aria-label="Как устроена игра">
        <div class="feature-grid">
          ${features.map((f, i) => {
            const inner = `<span class="feature-step" aria-hidden="true">0${i + 1}</span><div class="feature-ico">${f.ico}</div><div><h3>${f.title}</h3><p>${f.text}</p></div>`;
            const cls = `feature${i === 3 ? ' feature-ny' : ''}`;
            return `<a class="${cls}" href="${f.href}">${inner}</a>`;
          }).join('')}
        </div>
      </section>
      <section class="home-quote">
        <blockquote>«Дома вкусно пахло тушеным мясом и какой-то выпечкой.»</blockquote>
        <cite>Виктор Дашкевич · «Граф Аверин»</cite>
      </section>
      ${footerHTML(false)}
      </div>
    </div>`;
  }

  /* ─────────────── Разметка: дела ─────────────── */

  const CASES_FILTERS = [
    { id: 'all', label: 'Все', test: () => true },
    { id: 'work', label: 'В работе', test: (L) => !state.results[L.id] && !!(state.attempts[L.id] && state.attempts[L.id].placed.length) },
    { id: 'kuzia', label: 'Ждут Кузю', test: (L) => !!state.results[L.id] && !isClosed(L.id) && !kuziaWon(L.id) },
    { id: 'quiz', label: 'Ждут ответа', test: (L) => !!state.results[L.id] && !isClosed(L.id) && kuziaWon(L.id) },
    { id: 'closed', label: 'Закрыты', test: (L) => isClosed(L.id) },
    { id: 'stars3', label: 'На три звезды', test: (L) => isClosed(L.id) && !!(state.results[L.id] && state.results[L.id].stars >= 3) },
  ];
  const casesNorm = (v) => String(v == null ? '' : v).toLowerCase().replace(/ё/g, 'е');
  const casesFilterDef = (id = casesFilter) => CASES_FILTERS.find((f) => f.id === id) || CASES_FILTERS[0];
  function casesQueryTokens() {
    const q = casesNorm(casesQuery).trim();
    if (!q) return null;
    const num = q.match(/^№\s*(\d+)$/);
    if (num) return { id: Number(num[1]) };
    return { tokens: q.split(/\s+/).filter(Boolean) };
  }
  function caseMatchesQuery(L, spec) {
    if (!spec) return true;
    if (spec.id != null) return L.id === spec.id;
    const hay = casesNorm(`№ ${L.id} ${L.id} ${L.title} ${L.desc} ${L.tagline} ${L.categories.map((c) => c.name).join(' ')}`);
    return spec.tokens.every((t) => hay.includes(t));
  }
  function chapterByN(n) {
    return CHAPTERS.find((c) => c.n === n) || null;
  }
  function chapterOf(id) {
    const n = Math.min(CHAPTERS.length, Math.max(1, Math.floor((Number(id) - 1) / CHAPTER_SIZE) + 1));
    return CHAPTERS[n - 1];
  }
  function chapterLevels(ch) {
    return LEVELS.filter((L) => L.id >= ch.from && L.id <= ch.to);
  }
  function chapterStats(ch) {
    const levels = chapterLevels(ch);
    const total = levels.length || CHAPTER_SIZE;
    let closed = 0;
    let stars = 0;
    levels.forEach((L) => {
      const r = state.results[L.id];
      if (r && r.deduction && r.deduction.correct) closed += 1;
      if (r) stars += r.stars || 0;
    });
    return { total, closed, stars, maxStars: total * 3, pct: Math.round((closed / total) * 100), sealed: closed >= total };
  }
  function currentChapter() {
    const next = LEVELS.find((L) => isUnlocked(L) && !isClosed(L.id));
    return next ? chapterOf(next.id) : CHAPTERS[CHAPTERS.length - 1];
  }
  function chapterCardHTML(ch) {
    const st = chapterStats(ch);
    const cur = currentChapter().n === ch.n;
    const first = chapterLevels(ch)[0] || null;
    const open = !!(first && isUnlocked(first));
    const sealed = st.sealed;
    const cls = `chapter-card${sealed ? ' is-sealed' : ''}${cur && !sealed ? ' is-current' : ''}${open ? '' : ' is-locked'}`;
    const status = sealed ? 'Глава закрыта' : cur && !sealed ? 'Идёт расследование' : open ? 'Глава открыта' : 'Глава под замком';
    const sealLabel = sealed ? ch.seal : open ? 'Печать ждёт' : 'Печать скрыта';
    const cta = open && !sealed && first
      ? `<a class="chapter-cta" href="#play/${first.id}">${st.closed || state.attempts[first.id] ? 'Продолжить главу' : 'Начать главу'} ${UI.arrowRight}</a>`
      : '';
    return `<li class="${cls}" data-chapter="${ch.n}">
      <div class="chapter-top"><span class="chapter-no">Глава ${ch.roman}</span><span class="chapter-range">Дела № ${ch.from}–${ch.to}</span></div>
      <h3 class="chapter-title">${ch.title}</h3>
      <div class="chapter-bar" role="progressbar" aria-label="Закрыто дел в главе: ${st.closed} из ${st.total}" aria-valuemin="0" aria-valuemax="${st.total}" aria-valuenow="${st.closed}"><i style="width:${st.pct}%"></i></div>
      <div class="chapter-meta"><span>${st.closed} / ${st.total} дел · ${UI.sparkle} ${st.stars}</span><span class="chapter-seal">${sealed ? UI.check : UI.lock} ${sealLabel}</span></div>
      <div class="chapter-status"><span>${status}</span>${cta}</div>
      <details class="chapter-letter"><summary>Письмо из главы</summary><div class="chapter-letter-body"><p>${ch.letter}</p><p class="chapter-letter-sign">Граф Аверин</p><p class="chapter-letter-kuzia">${UI.paw} Кузя: «${ch.kuzia}»</p></div></details>
    </li>`;
  }
  function chaptersHTML() {
    const cur = currentChapter();
    return `<section class="chapters" id="chapters" aria-label="Главы расследования">
      <div class="chapters-head">
        <div>
          <p class="eyebrow">Главы города</p>
          <h2 class="chapters-title">От Фонтанки до Пустоши</h2>
        </div>
        <p class="chapters-lead">Десять глав по 30 дел. Закройте все дела главы — и граф Аверин заверит её печатью. Сейчас идёт глава ${cur.roman} «${cur.title}».</p>
      </div>
      <ol class="chapters-map" role="list">${CHAPTERS.map(chapterCardHTML).join('')}</ol>
    </section>`;
  }
  function chapterBannerHTML(level) {
    if (!level || level.id % CHAPTER_SIZE !== 0) return '';
    const ch = chapterOf(level.id);
    if (!chapterStats(ch).sealed) return '';
    return `<div class="chapter-banner" role="status">
      <span class="chapter-banner-ico" aria-hidden="true">${UI.check}</span>
      <p><b>Глава ${ch.roman} закрыта: ${ch.title}</b><span>Граф Аверин заверил ${ch.seal}. Все ${CHAPTER_SIZE} дел главы закрыты — впереди новые улицы Петербурга.</span></p>
    </div>`;
  }
  function casesPool() {
    const f = casesFilterDef();
    const tokens = casesQueryTokens();
    return LEVELS.filter((L) => f.test(L) && caseMatchesQuery(L, tokens));
  }
  function casesChipsHTML() {
    const tokens = casesQueryTokens();
    return CASES_FILTERS.map((f) => {
      const n = LEVELS.filter((L) => f.test(L) && caseMatchesQuery(L, tokens)).length;
      const on = f.id === casesFilterDef().id;
      return `<button class="cases-chip${on ? ' is-on' : ''}" type="button" data-action="cases-filter" data-filter="${f.id}" aria-pressed="${on}"><span>${f.label}</span><b>${n}</b></button>`;
    }).join('');
  }
  function casesResultText(total) {
    return total ? `Найдено дел: ${total} из ${LEVELS.length}` : 'Ничего не найдено';
  }
  function casesEmptyText() {
    const q = casesQuery.trim();
    const f = casesFilterDef();
    if (q && f.id !== 'all') return `По запросу «${q}» в подборке «${f.label}» ничего не нашлось. Попробуйте изменить запрос или сбросить фильтр.`;
    if (q) return `По запросу «${q}» ничего не нашлось. Попробуйте изменить запрос или номер дела.`;
    return `В подборке «${f.label}» пока пусто. Загляните в другие разделы или покажите все дела.`;
  }
  function updateCasesTools(pool = casesPool()) {
    const chips = document.getElementById('cases-chips');
    if (chips) chips.innerHTML = casesChipsHTML();
    const clear = $('.cases-search-clear');
    if (clear) clear.hidden = !casesQuery;
    const active = casesFilterDef().id !== 'all' || !!casesQuery.trim();
    const result = document.getElementById('cases-result');
    if (result) {
      result.hidden = !active;
      result.textContent = active ? casesResultText(pool.length) : '';
    }
    const empty = document.getElementById('cases-empty');
    if (empty) {
      empty.hidden = pool.length > 0;
      const t = empty.querySelector('[data-cases-empty-text]');
      if (t) t.textContent = casesEmptyText();
    }
  }
  function refreshCasesList() {
    const grid = $('[data-list="cases"]');
    if (!grid) return;
    const pool = casesPool();
    const shown = Math.min(LIST_BATCH, pool.length);
    grid.innerHTML = pool.slice(0, shown).map(dossierHTML).join('');
    grid.dataset.shown = String(shown);
    grid.hidden = !pool.length;
    const more = document.getElementById('cases-more');
    if (more) more.innerHTML = listMoreHTML('cases', shown, pool.length);
    updateCasesTools(pool);
    const main = document.getElementById('main');
    if (main && main.scrollTop) main.scrollTop = 0;
    setupLists();
  }
  function clearCasesSearch() {
    casesQuery = '';
    const input = document.getElementById('cases-search');
    if (input) input.value = '';
  }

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
        const won = kuziaWon(level.id);
        seal = won ? 'Остался вопрос' : 'Ждёт Кузю';
        cta = won ? `Ответить по книге ${UI.arrowRight}` : `Играть в «Три в ряд» ${UI.arrowRight}`;
        ctaCls = 'card-cta is-pending';
        if (!won) attrs = ` href="#kuzia/${level.id}"`;
      } else {
        cls = '';
        seal = 'Новое дело';
        cta = `Взять дело ${UI.arrowRight}`;
        ctaCls = 'card-cta';
      }
    }

    return `<${tag} class="dossier${cls}"${attrs}>
      <div class="dossier-art">
        ${roomDone(level.id) ? levelArtHTML(level) : `<div class="dossier-art-locked" aria-hidden="true">${UI.lock}</div>`}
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
    const pool = casesPool();
    const shown = Math.min(LIST_BATCH, pool.length);
    const active = casesFilterDef().id !== 'all' || !!casesQuery.trim();
    return `<div class="page page-cases">
      ${ambientHTML('cases')}
      <div class="cases">
        <div class="cases-head">
          <div>
            <p class="eyebrow">Папка сыщика</p>
            <h1 class="cases-title">Дела графа Аверина</h1>
            <p class="cases-lead">${LEVELS.length} историй от Фонтанки до Пустоши. Наведите порядок в комнате, разложите вещи по коробкам, сыграйте за Кузю в «Три в ряд», ответьте на вопрос по книге — и следующее дело само попросится в работу.</p>
          </div>
          <div class="progress-card" aria-label="Прогресс расследования">
            <div class="progress-top"><span>Закрыто дел</span><b>${closed} / ${LEVELS.length}</b></div>
            <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${LEVELS.length}" aria-valuenow="${closed}"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="progress-meta">
              <span>Звёзды: <b>${starsTotal()} / ${STARS_MAX}</b></span>
              <span>Находки Кузи: <b>${secretsFoundCount()} / ${LEVELS.length}</b></span>
              <span>Подарки кошек: <b>${bonusesFoundCount()} / ${BONUSES.length}</b></span>
            </div>
          </div>
        </div>
        ${chaptersHTML()}
        <div class="cases-tools">
          <div class="cases-search">
            <span class="cases-search-ico" aria-hidden="true">${UI.search}</span>
            <input id="cases-search" class="cases-search-input" type="search" placeholder="Поиск: номер, название, описание" aria-label="Поиск по делам" autocomplete="off" spellcheck="false" maxlength="80" value="${escHtml(casesQuery)}">
            <button class="cases-search-clear" type="button" data-action="cases-clear" aria-label="Очистить поиск"${casesQuery ? '' : ' hidden'}>${UI.close}</button>
          </div>
          <div class="cases-chips" id="cases-chips" role="group" aria-label="Фильтр по статусу дела">${casesChipsHTML()}</div>
          <p class="cases-result" id="cases-result" role="status" aria-live="polite"${active ? '' : ' hidden'}>${active ? casesResultText(pool.length) : ''}</p>
        </div>
        <div class="cases-grid" data-list="cases" data-shown="${shown}"${pool.length ? '' : ' hidden'}>${pool.slice(0, shown).map(dossierHTML).join('')}</div>
        <div class="cases-empty" id="cases-empty"${pool.length ? ' hidden' : ''}>
          <span class="cases-empty-ico" aria-hidden="true">${UI.search}</span>
          <h2>Ничего не нашлось</h2>
          <p data-cases-empty-text>${escHtml(casesEmptyText())}</p>
          <button class="btn btn-primary btn-sm" type="button" data-action="cases-reset">Сбросить поиск и фильтр</button>
        </div>
        <div id="cases-more">${listMoreHTML('cases', shown, pool.length)}</div>
      </div>
      ${footerHTML(false)}
    </div>`;
  }

  /* ─────────────── Разметка: дневник ─────────────── */

  function loreCardHTML(L) {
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
  }

  function verdictCardHTML(L) {
    const res = state.results[L.id];
    const q = quizFor(L);
    if (!q) return '';
    if (!res) {
      return `<article class="verdict-card is-locked">
        <div class="verdict-top"><span class="verdict-no">№ ${L.id}</span><span class="verdict-case">${L.title}</span><span class="verdict-status is-empty">Ждёт комнаты</span></div>
        <p class="verdict-locked-text">Сначала наведите порядок в комнате дела № ${L.id}. Затем сыграйте в «Три в ряд» за Кузю и ответьте на вопрос по книге — верный ответ закроет дело.</p>
      </article>`;
    }
    if (!isClosed(L.id)) {
      const replaying = !!state.attempts[L.id];
      if (!kuziaWon(L.id)) {
        const action = replaying
          ? `<a class="btn btn-ghost btn-sm" href="#play/${L.id}">Продолжить переигровку ${UI.arrowRight}</a>`
          : `<a class="btn btn-primary btn-sm" href="#kuzia/${L.id}">${UI.paw} Играть в «Три в ряд» ${UI.arrowRight}</a>`;
        return `<article class="verdict-card is-locked">
          <div class="verdict-top"><span class="verdict-no">№ ${L.id}</span><span class="verdict-case">${L.title}</span><span class="verdict-status is-wait">Ждёт победы Кузи</span></div>
          <p class="verdict-q">Комната убрана — вопрос по книге откроется после победы в «Три в ряд».</p>
          <p class="verdict-locked-text">${replaying ? 'Вы начали переигровку комнаты. Её можно продолжить, а партия за Кузю уже доступна.' : `Победа Кузи в деле № ${L.id} даёт +1 нюх и открывает вопрос по книге.`}</p>
          ${action}
        </article>`;
      }
      return `<article class="verdict-card is-locked">
        <div class="verdict-top"><span class="verdict-no">№ ${L.id}</span><span class="verdict-case">${L.title}</span><span class="verdict-status is-wait">Остался вопрос</span></div>
        <p class="verdict-q">${q.question}</p>
        <p class="verdict-locked-text">Кузя выиграл партию. Прочитайте рассказ № ${L.id} и выберите верный ответ — попытки не ограничены.</p>
        <button class="btn btn-primary btn-sm" type="button" data-action="open-book-quiz" data-level="${L.id}">${UI.book} Ответить по книге ${UI.arrowRight}</button>
      </article>`;
    }
    return `<article class="verdict-card">
      <div class="verdict-top"><span class="verdict-no">№ ${L.id}</span><span class="verdict-case">${L.title}</span><span class="verdict-status is-good">Дело закрыто</span></div>
      <p class="verdict-q">${q.question}</p>
      <div class="verdict-answer">${UI.check}<span>${q.options[q.answer].t}</span></div>
      <p class="verdict-explain">${q.explain}</p>
    </article>`;
  }

  function kuziaCardHTML(L) {
    const unlocked = isUnlocked(L);
    const room = roomDone(L.id);
    const rec = state.kuzia[L.id] || null;
    const won = kuziaWon(L.id);
    const story = kuziaStory(L);
    const stars = rec ? [0, 1, 2].map((i) => starSvg(i < rec.stars)).join('') : '';
    if (unlocked && !room) {
      return `<article class="kuzia-story-card is-locked">
        <div class="kuzia-card-top"><span class="kuzia-card-no">Дело № ${L.id}</span><span class="kuzia-card-status">${UI.lock} Сначала комната</span></div>
        <h3 class="kuzia-card-title">${L.title}</h3>
        <p class="kuzia-card-text">«Три в ряд» за Кузю и его рассказ откроются после того, как вы наведёте порядок в комнате дела № ${L.id}.</p>
        <div class="kuzia-card-foot"><span>${L.tagline.replace(/^Дело № \d+ · /, '')}</span><a class="btn btn-ghost btn-sm" href="#play/${L.id}">К делу ${UI.arrowRight}</a></div>
      </article>`;
    }
    if (unlocked && won) {
      return `<article class="kuzia-story-card is-won">
        <div class="kuzia-card-top"><span class="kuzia-card-no">Дело № ${L.id}</span><span class="kuzia-card-stars" aria-label="Звёзды: ${rec.stars} из 3">${stars}</span></div>
        <h3 class="kuzia-card-title">${story.title}</h3>
        <p class="kuzia-card-text">${story.text}</p>
        <div class="kuzia-card-foot"><span>Побед: ${rec.wins} · рекорд ${rec.best}</span><a class="btn btn-ghost btn-sm" href="#kuzia/${L.id}">Ещё партия ${UI.arrowRight}</a></div>
      </article>`;
    }
    if (unlocked) {
      return `<article class="kuzia-story-card">
        <div class="kuzia-card-top"><span class="kuzia-card-no">Дело № ${L.id}</span><span class="kuzia-card-status">${UI.paw} Ждёт сыщика</span></div>
        <h3 class="kuzia-card-title">${L.title}</h3>
        <p class="kuzia-card-text">Сыграйте в «Три в ряд» за Кузю: соберите улики, откройте его рассказ, получите +1 нюх и вопрос по книге для закрытия дела.</p>
        <div class="kuzia-card-foot"><span>${L.tagline.replace(/^Дело № \d+ · /, '')}</span><a class="btn btn-primary btn-sm" href="#kuzia/${L.id}">Играть ${UI.arrowRight}</a></div>
      </article>`;
    }
    return `<article class="kuzia-story-card is-locked">
      <div class="kuzia-card-top"><span class="kuzia-card-no">Дело № ${L.id}</span><span class="kuzia-card-status">${UI.lock} Закрыто</span></div>
      <h3 class="kuzia-card-title">${L.title}</h3>
      <p class="kuzia-card-text">Мини-игра и рассказ Кузи откроются вместе с делом № ${L.id}.</p>
    </article>`;
  }

  function bookCardHTML(L) {
    const open = isClosed(L.id);
    const total = LEVELS.length;
    const finale = L.id === total;
    if (!open) {
      return `<article class="book-card is-locked">
        <div class="book-card-top"><span class="book-no">Рассказ ${L.id} из ${total}</span><span class="book-lock" aria-hidden="true">${UI.lock}</span></div>
        <h3 class="book-title">Закрыто до дела № ${L.id}</h3>
        <p class="book-text">Рассказ откроется, когда дело № ${L.id} будет закрыто верным ответом на вопрос по книге.</p>
      </article>`;
    }
    const story = bookStory(L.id);
    const partShort = String(PARTS[L.part] || 'Часть').split(' · ')[0];
    return `<article class="book-card${finale ? ' is-finale' : ''}"${finale ? ' id="book-finale"' : ''}>
      <div class="book-card-top"><span class="book-no">Рассказ ${L.id} из ${total}</span><span class="book-part">${partShort}${finale ? ' · Финал' : ''}</span></div>
      <h3 class="book-title">${story ? story.title : 'Рассказ ' + L.id}</h3>
      <p class="book-text">${story ? story.text : ''}</p>
      <div class="book-meta">${story ? partWord(story.pageCount) : ''} · многостраничный рассказ</div>
      <div class="book-foot"><span class="book-foot-case">${UI.book} Дело № ${L.id} · ${L.title}</span><a class="btn btn-primary btn-sm book-read-btn" href="#book/${L.id}/1">Читать ${UI.arrowRight}</a></div>
      ${finale ? '<p class="book-finale-note">Книга завершена: все 300 рассказов открыты.</p>' : ''}
    </article>`;
  }

  function listMoreHTML(kind, shown, total = LEVELS.length) {
    if (shown >= total) return '';
    return `<div class="list-more" data-more="${kind}">
      <span aria-live="polite">Показано ${shown} из ${total}</span>
      <button class="btn btn-ghost btn-sm" type="button" data-action="more" data-list="${kind}">Показать ещё</button>
    </div>`;
  }

  function nyReadCount() {
    return NY_CHAPTERS.reduce((sum, c) => sum + (state.newyear[c.n] ? 1 : 0), 0);
  }

  function nyStageOf(level) {
    if (isClosed(level.id)) return 'done';
    if (!roomDone(level.id)) return 'search';
    if (!kuziaWon(level.id)) return 'kuzia';
    return 'memory';
  }

  function nyStageHref(level) {
    if (!isUnlocked(level)) return '';
    if (nyDone(level.id)) return `#newyear/${level.n}`;
    const st = nyStageOf(level);
    if (st === 'kuzia') return `#newyear/${level.n}/kuzia`;
    if (st === 'memory') return `#newyear/${level.n}/memory`;
    return `#newyear/${level.n}`;
  }

  function nyStageChip(label, state) {
    return `<span class="ny-stage is-${state}">${state === 'done' ? UI.check : state === 'now' ? UI.sparkle : UI.lock}${label}</span>`;
  }

  function nyHubCardHTML(level) {
    const unlocked = isUnlocked(level);
    const closed = isClosed(level.id);
    const room = roomDone(level.id);
    const kz = kuziaWon(level.id);
    const st = nyStageOf(level);
    const chips = [
      nyStageChip('Поиск', room ? 'done' : st === 'search' ? 'now' : 'lock'),
      nyStageChip('Три в ряд', kz ? 'done' : st === 'kuzia' ? 'now' : 'lock'),
      nyStageChip('Мемори', closed ? 'done' : st === 'memory' ? 'now' : 'lock'),
    ].join('');
    if (!unlocked) {
      return `<li><div class="ny-deal is-locked" aria-disabled="true">
        <div class="ny-deal-top"><span class="ny-no">Дело № ${level.n}</span><span class="ny-deal-status">${UI.lock} Под замком</span></div>
        <h2 class="ny-deal-title">${level.title}</h2>
        <p class="ny-deal-short">${level.short}</p>
        <div class="ny-stages" aria-label="Этапы дела">${chips}</div>
        <span class="ny-deal-cta">Откроется после дела № ${level.n - 1}</span>
      </div></li>`;
    }
    const status = closed ? `${UI.check} Дело закрыто`
      : st === 'search' ? 'Поиск предметов'
      : st === 'kuzia' ? 'Ждёт Кузю'
      : 'Ждёт Сейю и Фриду';
    const cta = closed ? 'Открыть итоги'
      : st === 'search' ? 'Искать предметы'
      : st === 'kuzia' ? 'Играть в «Три в ряд»'
      : 'Играть в Мемори';
    return `<li><a class="ny-deal${closed ? ' is-done' : ''}${st === 'memory' ? ' is-memory' : ''}" href="${nyStageHref(level)}">
      <div class="ny-deal-top"><span class="ny-no">Дело № ${level.n}</span><span class="ny-deal-status">${status}</span></div>
      <h2 class="ny-deal-title">${level.title}</h2>
      <p class="ny-deal-short">${level.short}</p>
      <div class="ny-stages" aria-label="Этапы дела">${chips}</div>
      <span class="ny-deal-cta">${cta} ${UI.arrowRight}</span>
    </a></li>`;
  }

  function newyearHubHTML() {
    const total = NY_LEVELS.length;
    const done = nyClosedCount();
    const next = NY_LEVELS.find((L) => isUnlocked(L) && !isClosed(L.id));
    let ctaHref = '#newyear/1';
    let ctaLabel = 'Переиграть дело № 1';
    if (next) {
      ctaHref = nyStageHref(next);
      const st = nyStageOf(next);
      ctaLabel = st === 'search' ? `Дело № ${next.n}: поиск предметов`
        : st === 'kuzia' ? `Дело № ${next.n}: «Три в ряд»`
        : `Дело № ${next.n}: Мемори Сеи и Фриды`;
    } else if (!total) {
      ctaLabel = 'Новогодние дела скоро появятся';
    }
    return `<div class="page page-newyear page-nyhub">
      ${ambientHTML('newyear')}
      <div class="ny-wrap ny-hub-wrap">
        <div class="ny-top">
          <a class="btn btn-ghost btn-sm" href="#home">${UI.arrowLeft} На главную</a>
          <span class="ny-progress">Пройдено ${done} из ${total}</span>
        </div>
        <div class="ny-head ny-hub-head">
          <p class="eyebrow" style="color:#8a6432">Зимняя игра · 30 дел</p>
          <h1 class="ny-title">Новогодняя игра</h1>
          <p class="ny-lead">Каждое зимнее дело — три этапа, как в основной игре: найдите предметы (16, 36 или 72 по сложности) и разложите по коробкам, сыграйте в «Три в ряд» за Кузю, а потом соберите пары в «Мемори Сеи и Фриды». Пройдите все три этапа, чтобы открыть следующее дело.</p>
          <div class="ny-head-row">
            <a class="btn btn-primary" href="${ctaHref}">${UI.sparkle} ${ctaLabel} ${UI.arrowRight}</a>
            <span class="ny-progress">${done} из ${total} дел закрыто</span>
          </div>
        </div>
        <ol class="ny-deal-grid">${NY_LEVELS.map(nyHubCardHTML).join('')}</ol>
      </div>
    </div>`;
  }

  /* ─────────────── Мемори Сеи и Фриды ─────────────── */

  let mem = null;

  function memoryHTML(level) {
    const cfg = level.memory || { title: 'Мемори Сеи и Фриды', intro: '', hint: '', win: '', pairs: [] };
    const rec = bagOf(level).memory[level.id] || { wins: 0, best: 0 };
    const won = nyDone(level.id);
    const pairs = Array.isArray(cfg.pairs) ? cfg.pairs : [];
    return `<div class="page page-newyear page-memory">
      ${ambientHTML('memory')}
      <div class="mem-wrap">
        <div class="ny-top">
          <a class="back-link" href="#newyear/${level.n}/kuzia">${UI.arrowLeft} К «Трём в ряд»</a>
          <a class="back-link" href="#newyear">Новогодние дела</a>
        </div>
        <div class="mem-head">
          <div class="mem-head-copy">
            <p class="eyebrow" style="color:#8a6432">Мемори Сеи и Фриды · Дело № ${level.n} из ${NY_LEVELS.length}</p>
            <h1 class="mem-title">${cfg.title}</h1>
            <p class="mem-intro">${cfg.intro}</p>
            <div class="mem-cats"><span class="mem-cat is-seya">${UI.paw} Сея</span><span class="mem-cat is-frida">${UI.paw} Фрида</span><span class="mem-cat-note">12 карточек · 6 пар</span></div>
          </div>
          <div class="mem-stats" aria-label="Статистика мемори">
            <div class="mem-stat"><b id="mem-moves">0</b><span>ходов</span></div>
            <div class="mem-stat"><b id="mem-pairs">0/${pairs.length}</b><span>пар</span></div>
            <div class="mem-stat"><b id="mem-best">${rec.best || '—'}</b><span>рекорд</span></div>
          </div>
        </div>
        <div class="mem-layout">
          <div class="mem-board" id="mem-board" role="group" aria-label="Игровое поле мемори: 12 карточек, 6 пар"></div>
          <aside class="mem-side">
            <div class="mem-hint"><div class="mem-side-head">${UI.paw}<b>Подсказка Сеи и Фриды</b></div><p>${cfg.hint}</p></div>
            <div class="mem-notes"><div class="mem-side-head">${UI.check}<b>Собранные пары</b></div><ul id="mem-notes" class="mem-notes-list"><li class="is-empty">Открывайте по две карточки — найденные пары появятся здесь.</li></ul></div>
            <div class="mem-actions">
              <button class="btn btn-ghost" type="button" data-action="ny-restart-memory">${UI.replay} Перемешать заново</button>
              ${won ? `<button class="btn btn-primary" type="button" data-action="open-ny-completion" data-n="${level.n}">${UI.book} Итоги дела</button>` : ''}
            </div>
          </aside>
        </div>
      </div>
    </div>`;
  }

  function cleanupMemory() {
    if (mem) {
      clearTimeout(mem.timer);
      mem.timer = 0;
      mem = null;
    }
  }

  function setupMemory(level) {
    cleanupMemory();
    const cfg = level.memory || {};
    const pairs = Array.isArray(cfg.pairs) ? cfg.pairs : [];
    const deck = [];
    pairs.forEach((p, pi) => {
      for (let k = 0; k < 2; k += 1) {
        deck.push({ pair: pi, icon: p.icon, label: p.label || '', name: p.name || '', open: false, matched: false });
      }
    });
    let seed = (Math.imul(level.id, 1664525) ^ (Date.now() & 0xffffffff)) >>> 0;
    for (let i = deck.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      const tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    mem = { L: level, deck, open: [], matchedOrder: [], moves: 0, busy: false, won: false, timer: 0, els: [] };
    const board = document.getElementById('mem-board');
    if (!board) return;
    board.innerHTML = deck.map((card, i) => {
      const seya = card.pair % 2 === 0;
      return `<button class="mem-card ${seya ? 'is-seya' : 'is-frida'}" type="button" data-action="memory-card" data-idx="${i}" aria-label="Закрытая карточка ${i + 1}" aria-pressed="false">
        <span class="mem-inner">
          <span class="mem-face mem-front" aria-hidden="true"><i>${seya ? 'С' : 'Ф'}</i>${UI.paw}</span>
          <span class="mem-face mem-back" aria-hidden="true">${iconSvg(card.icon)}<b>${card.label}</b></span>
        </span>
      </button>`;
    }).join('');
    mem.els = Array.from(board.querySelectorAll('.mem-card'));
    memSync();
  }

  function memSync() {
    if (!mem) return;
    const level = mem.L;
    let matched = 0;
    mem.deck.forEach((card, i) => {
      const el = mem.els[i];
      if (!el) return;
      if (card.matched) matched += 1;
      el.classList.toggle('is-open', !!card.open);
      el.classList.toggle('is-matched', !!card.matched);
      el.disabled = !!card.matched;
      el.setAttribute('aria-pressed', card.open ? 'true' : 'false');
      el.setAttribute('aria-label', card.open ? `Карточка: ${card.name}` : `Закрытая карточка ${i + 1}`);
    });
    const movesEl = document.getElementById('mem-moves');
    if (movesEl) movesEl.textContent = String(mem.moves);
    const pairsEl = document.getElementById('mem-pairs');
    if (pairsEl) pairsEl.textContent = `${matched / 2}/${mem.deck.length / 2}`;
    const rec = bagOf(level).memory[level.id] || { wins: 0, best: 0 };
    const bestEl = document.getElementById('mem-best');
    if (bestEl) bestEl.textContent = rec.best ? String(rec.best) : '—';
    const notes = document.getElementById('mem-notes');
    if (notes) {
      const cfgPairs = (level.memory && level.memory.pairs) || [];
      notes.innerHTML = mem.matchedOrder.length
        ? mem.matchedOrder.map((pi) => {
          const p = cfgPairs[pi];
          return p ? `<li><b>${p.name}</b><span>${p.hint}</span></li>` : '';
        }).join('')
        : '<li class="is-empty">Открывайте по две карточки — найденные пары появятся здесь.</li>';
    }
    const side = document.querySelector('.mem-side');
    if (side) side.classList.toggle('is-won', mem.won);
  }

  function memFlip(idx) {
    if (!mem || mem.busy || mem.won) return;
    const card = mem.deck[idx];
    if (!card || card.matched || card.open) return;
    card.open = true;
    mem.open.push(idx);
    if (mem.open.length === 1) {
      sfx.select();
      memSync();
      return;
    }
    mem.moves += 1;
    const [a, b] = mem.open;
    if (mem.deck[a].pair === mem.deck[b].pair) {
      mem.deck[a].matched = true;
      mem.deck[b].matched = true;
      mem.matchedOrder.push(mem.deck[a].pair);
      mem.open = [];
      sfx.place(2);
      memSync();
      if (mem.deck.every((c) => c.matched)) {
        mem.won = true;
        memSync();
        memFinishWin();
      }
      return;
    }
    mem.busy = true;
    sfx.click();
    memSync();
    mem.timer = setTimeout(() => {
      if (!mem) return;
      const x = mem.deck[a];
      const y = mem.deck[b];
      if (x && !x.matched) x.open = false;
      if (y && !y.matched) y.open = false;
      mem.open = [];
      mem.busy = false;
      mem.timer = 0;
      memSync();
    }, reduceMotion() ? 140 : 820);
  }

  function memFinishWin() {
    if (!mem) return;
    const level = mem.L;
    const bag = bagOf(level);
    const old = bag.memory[level.id] || { wins: 0, best: 0 };
    const best = old.best > 0 ? Math.min(old.best, mem.moves) : mem.moves;
    bag.memory[level.id] = { wins: (old.wins || 0) + 1, best };
    const res = bag.results[level.id] || { stars: 1, errors: 0, hints: 0, kuzia: 0, completedAt: Date.now(), done: false };
    res.done = true;
    bag.results[level.id] = res;
    state.newyear[level.n] = true;
    bumpQuest('case');
    save();
    sfx.win();
    fxConfetti(36);
    toast(`Мемори собран за ${mem.moves} ${mem.moves === 1 ? 'ход' : 'ходов'}! Новогоднее дело № ${level.n} закрыто.`, 'good');
    memSync();
    const game = mem;
    mem.timer = setTimeout(() => {
      if (mem === game) openNyCompletion(level.n);
    }, reduceMotion() ? 140 : 820);
  }

  function restartMemory() {
    if (currentRoute.name === 'newyear' && (currentRoute.stage || '') === 'memory') render();
  }

  /* ─────────────── Новогодние модалки ─────────────── */

  function openNyRoomModal(level, animateStars, prevStars) {
    const result = bagOf(level).results[level.id];
    if (!result) return;
    clearToasts();
    const won = kuziaWon(level.id);
    const prev = Number(prevStars) || 0;
    const stars = [0, 1, 2].map((i) => {
      const on = i < (result.stars || 1);
      if (on && animateStars && i >= prev) return starSvg(true, 'is-new', `--d:${(0.12 + (i - prev) * 0.16).toFixed(2)}s`);
      return starSvg(on);
    }).join('');
    const actions = won
      ? `<a class="btn btn-primary" href="#newyear/${level.n}/memory" data-autofocus>${UI.paw} Мемори Сеи и Фриды ${UI.arrowRight}</a>`
      : `<a class="btn btn-primary" href="#newyear/${level.n}/kuzia" data-autofocus>${UI.paw} Играть в «Три в ряд» ${UI.arrowRight}</a>`;
    const html = `<div class="modal-scroll">
      <div class="modal-head">
        <span class="modal-kicker">Новогоднее дело № ${level.n} · ${level.title}</span>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="complete-top kz-result">
        <span class="seal-badge ${won ? 'is-gold' : 'is-pending'}">${UI.sparkle} Комната убрана</span>
        <div class="complete-title" id="ny-room-title">${won ? 'Остался «Мемори Сеи и Фриды»' : 'Комната убрана'}</div>
        <div class="complete-stars" role="img" aria-label="Звёзды: ${result.stars || 1} из 3">${stars}</div>
        <p class="complete-sub">${won ? 'Кузя уже выиграл партию. Сея и Фрида перепутали любимые вещицы — соберите шесть пар, чтобы закрыть новогоднее дело.' : 'Теперь сыграйте за Кузю в «Три в ряд», а после победы соберите пары в «Мемори Сеи и Фриды».'}</p>
        <div class="stat-row">
          <span>Ошибки: <b>${result.errors || 0}</b></span>
          <span>Подсказки: <b>${result.hints || 0}</b></span>
          <span>Кузя: ${result.kuzia ? '<span class="ok">помог</span>' : 'отдыхал'}</span>
          <span>Тайник: ${bagOf(level).secrets[level.id] ? '<span class="ok">найден</span>' : 'не найден'}</span>
        </div>
      </div>
      <div class="complete-actions">
        ${actions}
        <button class="btn btn-ghost" type="button" data-action="replay" data-level="${level.id}">${UI.replay} Переиграть комнату</button>
        <a class="btn btn-ghost" href="#newyear">К новогодним делам</a>
        <button class="btn btn-ghost" type="button" data-action="close-modal">Подумать ещё</button>
      </div>
    </div>`;
    openModal(html, { className: 'is-wide', labelledBy: 'ny-room-title', instant: !!modal });
    if (animateStars && (result.stars || 1) > prev) {
      for (let i = prev; i < (result.stars || 1); i += 1) {
        setTimeout(() => { if (state.sound) sfx.star(i); }, 140 + (i - prev) * 170);
      }
    }
  }

  function openNyCompletion(n) {
    const level = NY_BY_N.get(Number(n));
    if (!level) return;
    clearToasts();
    const bag = bagOf(level);
    const res = bag.results[level.id] || { stars: 1, errors: 0, hints: 0, kuzia: 0 };
    const chapter = NY_CHAPTERS.find((c) => c.n === level.n) || { title: level.title, text: [level.short || ''] };
    const paras = (Array.isArray(chapter.text) ? chapter.text : [String(chapter.text || '')]).filter(Boolean).map((p) => `<p>${p}</p>`).join('');
    const secretFound = !!bag.secrets[level.id];
    const secret = level.secret || { title: 'Тайник Кузи', text: '', source: '' };
    const memRec = bag.memory[level.id] || { wins: 0, best: 0 };
    const next = NY_BY_N.get(level.n + 1);
    const nextAction = next
      ? `<a class="btn btn-primary" href="#newyear/${next.n}" data-autofocus>Следующее дело № ${next.n} ${UI.arrowRight}</a>`
      : `<a class="btn btn-primary" href="#newyear" data-autofocus>${UI.check} Все новогодние дела пройдены</a>`;
    const secretHtml = secretFound
      ? `<div class="ny-secret-note is-found"><div class="ny-secret-kicker">${UI.sparkle} Находка Кузи</div><b>${secret.title}</b><p>${secret.text}</p><cite>${secret.source || ''}</cite></div>`
      : `<div class="ny-secret-note is-locked"><div class="ny-secret-kicker">${UI.sparkle} Тайник Кузи не найден</div><b>Тайник ждёт в комнате</b><p>${level.startHint || 'Вернитесь в комнату и поищите мерцающую звёздочку.'}</p></div>`;
    const html = `<div class="modal-scroll">
      <div class="modal-head">
        <span class="modal-kicker">Новогоднее дело № ${level.n} из ${NY_LEVELS.length} · ${level.title}</span>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="complete-top ny-complete">
        <span class="seal-badge is-gold">${UI.check} Новогоднее дело закрыто</span>
        <div class="complete-title" id="ny-complete-title">Дело № ${level.n} закрыто!</div>
        <div class="complete-stars" role="img" aria-label="Звёзды: ${res.stars || 1} из 3">${[0, 1, 2].map((i) => starSvg(i < (res.stars || 1))).join('')}</div>
        <p class="complete-sub">Комната убрана, Кузя выиграл партию, а Сея и Фрида собрали все пары. Глава «${chapter.title}» открыта в дневнике новогодней игры.</p>
        <div class="stat-row">
          <span>Ошибки: <b>${res.errors || 0}</b></span>
          <span>Подсказки: <b>${res.hints || 0}</b></span>
          <span>Кузя: ${res.kuzia ? '<span class="ok">помог</span>' : 'отдыхал'}</span>
          <span>Мемори: <b>${memRec.best || '—'}</b> ходов</span>
        </div>
      </div>
      <div class="ny-chapter-story">
        <div class="book-unlock-top"><span class="book-unlock-kicker">${UI.book} Новогодние приключения · Глава ${level.n}</span><span class="book-unlock-part">Зимняя история</span></div>
        <h3 class="book-unlock-title">${chapter.title}</h3>
        <div class="ny-complete-text">${paras}</div>
      </div>
      ${secretHtml}
      <div class="complete-actions">
        ${nextAction}
        <button class="btn btn-ghost" type="button" data-action="replay" data-level="${level.id}">${UI.replay} Переиграть комнату</button>
        <a class="btn btn-ghost" href="#newyear">К списку дел</a>
      </div>
    </div>`;
    openModal(html, { className: 'is-wide', labelledBy: 'ny-complete-title', instant: !!modal });
  }

  /* ─────────────── Рейтинг сыщиков (Telegram Serverless + KV) ─────────────── */

  let ratingReq = 0;
  let ratingLast = null;
  let ratingScope = 'all';
  try {
    // Кнопка «Недельный рейтинг» из бота открывает игру с ?r=week#archive/rating.
    if (typeof URLSearchParams === 'function' && new URLSearchParams(location.search).get('r') === 'week') ratingScope = 'week';
  } catch (err) { /* ignore */ }

  function ratingScopeHTML(scope = ratingScope) {
    const btn = (id, label) => `<button class="rating-scope-btn${scope === id ? ' is-active' : ''}" type="button" data-action="rating-scope" data-scope="${id}" aria-pressed="${scope === id}">${label}</button>`;
    return `<div class="rating-scope" role="group" aria-label="Период рейтинга">${btn('all', 'За всё время')}${btn('week', 'За неделю')}${btn('friends', 'Друзья')}</div>`;
  }

  function ratingSkeletonHTML(scope = ratingScope) {
    return `<div class="rating-skeleton" role="status" aria-live="polite">
      <div class="rating-toolbar">${ratingScopeHTML(scope)}<span class="rating-skel-pill"></span></div>
      <div class="rating-skel-head"><span class="rating-skel-line is-short"></span><span class="rating-skel-pill"></span></div>
      ${[0, 1, 2, 3, 4].map(() => `<div class="rating-skel-row"><span class="rating-skel-dot"></span><span class="rating-skel-line"></span><span class="rating-skel-pill"></span></div>`).join('')}
      <span class="sr-only">Загружаем рейтинг сыщиков…</span>
    </div>`;
  }

  function ratingRowHTML(row, order, scope = ratingScope) {
    const raw = String(row.name || 'Сыщик');
    const name = escHtml(raw);
    const initial = escHtml((raw.trim().charAt(0) || 'С').toUpperCase());
    let tone = 0;
    for (const ch of raw) tone = (tone + ch.charCodeAt(0)) % 6;
    const top = row.rank <= 3 ? ` is-top is-top-${row.rank}` : '';
    const medal = row.rank === 1 ? UI.crown || '№ 1' : row.rank === 2 ? '№ 2' : row.rank === 3 ? '№ 3' : String(row.rank);
    const small = scope === 'week'
      ? `${row.stars} ${pluralWord(row.stars, 'звезда', 'звезды', 'звёзд')} за неделю`
      : `${row.stars} ${pluralWord(row.stars, 'звезда', 'звезды', 'звёзд')} · ${row.secrets} ${pluralWord(row.secrets, 'находка', 'находки', 'находок')}${row.ny ? ` · ${row.ny} новогодних` : ''}`;
    return `<li class="rating-row${row.me ? ' is-me' : ''}${top}" style="--i:${Math.min(order || 0, 12)}">
      <span class="rating-rank" aria-label="Место ${row.rank}">${medal}</span>
      <span class="rating-ava" aria-hidden="true" data-tone="${tone}">${initial}</span>
      <div class="rating-who">
        <b title="${name}">${name}${row.me ? '<em>вы</em>' : ''}</b>
        <small>${small}</small>
      </div>
      <div class="rating-score"><b>${row.closed}</b><span>${pluralWord(row.closed, 'дело', 'дела', 'дел')}</span></div>
    </li>`;
  }

  // Диапазон недели по московскому времени: «21–27 декабря» или «29 декабря — 4 января».
  function weekRangeLabel(start) {
    try {
      const n = Number(start);
      if (!n) return '';
      const opts = { day: 'numeric', month: 'long', timeZone: 'Europe/Moscow' };
      const a = new Date(n), b = new Date(n + 6 * 24 * 60 * 60 * 1000);
      const sa = a.toLocaleDateString('ru-RU', opts);
      const sb = b.toLocaleDateString('ru-RU', opts);
      const ma = a.toLocaleDateString('ru-RU', { month: 'long', timeZone: 'Europe/Moscow' });
      const mb = b.toLocaleDateString('ru-RU', { month: 'long', timeZone: 'Europe/Moscow' });
      if (ma === mb) return `${a.toLocaleDateString('ru-RU', { day: 'numeric', timeZone: 'Europe/Moscow' })}–${sb}`;
      return `${sa} — ${sb}`;
    } catch (err) { return ''; }
  }

  // Личная сводка за неделю: место, дела, звёзды и сколько не хватает до следующего места.
  function ratingWeekMeHTML(me, rows, players) {
    const deals = (n) => `${n} ${pluralWord(n, 'дело', 'дела', 'дел')}`;
    const stars = (n) => `${n} ${pluralWord(n, 'звезда', 'звезды', 'звёзд')}`;
    const gapFrom = (me, rows, players) => {
      if (me.rank === 1) return 'вы лидер недели';
      const prev = rows[me.rank - 2];
      if (prev) {
        if (prev.closed > me.closed) {
          const d = prev.closed - me.closed;
          return `до ${prev.rank}-го места — ${deals(d)}`;
        }
        if (prev.stars > me.stars) {
          const d = prev.stars - me.stars;
          return `до ${prev.rank}-го места — ${stars(d)}`;
        }
        return `столько же, сколько у ${prev.rank}-го места`;
      }
      return players ? `место ${me.rank} из ${players}` : `место ${me.rank}`;
    };
    if (!me) {
      return `<div class="rating-week-me is-zero">
        <span class="rating-week-rank" aria-hidden="true">0</span>
        <div class="rating-week-body">
          <b>Ваша неделя</b>
          <span>На этой неделе вы ещё не закрыли ни одного дела. Закройте первое — и место появится в таблице.</span>
        </div>
      </div>`;
    }
    return `<div class="rating-week-me${me.rank === 1 ? ' is-first' : ''}">
      <span class="rating-week-rank" aria-label="Ваше место: ${me.rank}"><i>#</i>${me.rank}</span>
      <div class="rating-week-body">
        <b>Ваша неделя</b>
        <span>${deals(me.closed)} · ${stars(me.stars)} · ${gapFrom(me, rows, players)}</span>
      </div>
    </div>`;
  }

  // Итоги прошлой недели: топ-3, число участников и результат игрока.
  function ratingLastWeekHTML(lw) {
    const range = weekRangeLabel(lw.start);
    const head = `<div class="rating-last-head"><b>Итоги прошлой недели</b>${range ? `<span>${range}</span>` : ''}</div>`;
    const players = Math.max(0, Math.floor(Number(lw.players)) || 0);
    const top = Array.isArray(lw.top) ? lw.top.filter((r) => r && typeof r === 'object').slice(0, 3) : [];
    if (!players || !top.length) {
      return `<div class="rating-last-week is-empty">${head}<p class="rating-last-empty">На прошлой неделе никто не закрыл ни одного дела.</p></div>`;
    }
    const lwMe = lw.me && typeof lw.me === 'object' ? lw.me : null;
    const myRank = lwMe ? Math.max(0, Math.floor(Number(lwMe.rank)) || 0) : 0;
    const deals = (n) => `${n} ${pluralWord(n, 'дело', 'дела', 'дел')}`;
    const stars = (n) => `${n} ${pluralWord(n, 'звезда', 'звезды', 'звёзд')}`;
    const rows = top.map((row, i) => {
      const rank = i + 1;
      const raw = String(row.name || 'Сыщик');
      const name = escHtml(raw);
      const isMe = !!row.me || myRank === rank;
      const closed = Math.max(0, Math.floor(Number(row.closed)) || 0);
      const starsN = Math.max(0, Math.floor(Number(row.stars)) || 0);
      const medal = rank === 1 ? (UI.crown || '★') : '№ ' + rank;
      return `<li class="rating-last-row${rank === 1 ? ' is-winner' : ''}${isMe ? ' is-me' : ''}">
        <span class="rating-last-medal" aria-label="Место ${rank}">${medal}</span>
        <div class="rating-last-body">
          <b title="${name}">${name}${isMe ? '<em>вы</em>' : ''}</b>
          <span>${deals(closed)} · ${stars(starsN)}</span>
        </div>
      </li>`;
    }).join('');
    const parts = [];
    const others = Math.max(0, players - top.length);
    if (others > 0) parts.push(`ещё ${others} ${pluralWord(others, 'сыщик', 'сыщика', 'сыщиков')}`);
    if (myRank > top.length) {
      const mc = Math.max(0, Math.floor(Number(lwMe && lwMe.closed)) || 0);
      const ms = Math.max(0, Math.floor(Number(lwMe && lwMe.stars)) || 0);
      parts.push(`вы на ${myRank}-м месте — ${deals(mc)} · ${stars(ms)}`);
    }
    const foot = parts.length
      ? `<p class="rating-last-foot">${parts.map((part, i) => `${i ? ' · ' : ''}<span>${part}</span>`).join('')}</p>`
      : '';
    return `<div class="rating-last-week">
      ${head}
      <ol class="rating-last-list">${rows}</ol>
      ${foot}
    </div>`;
  }

  function ratingBoardHTML(data, scope = ratingScope) {
    const weekly = scope === 'week';
    const friends = scope === 'friends';
    const rows = Array.isArray(data.top) ? data.top : [];
    const me = data.me;
    const inTop = me && rows.some((r) => r.me);
    const meRow = me && !inTop ? `<li class="rating-me-sep" aria-hidden="true"><span>ваше место</span></li>${ratingRowHTML(me, 0, scope)}` : '';
    let stamp = '';
    try {
      if (data.updatedAt) stamp = ' · обновлено ' + new Date(data.updatedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    } catch (err) { stamp = ''; }
    const weekLabel = weekRangeLabel(data.weekStart);
    const invitedN = Math.max(0, Math.floor(Number(data.invited)) || 0);
    const note = weekly
      ? `Рейтинг обновляется после каждого сохранения${stamp}. Неделя${weekLabel ? ' ' + weekLabel : ''} по московскому времени; в таблице — первые 50 сыщиков недели по закрытым делам и звёздам.`
      : friends
        ? `Круг друзей: вы, те, кто пригласил вас, и те, кого пригласили вы. Рейтинг обновляется после каждого сохранения${stamp}.${invitedN ? ` Вы пригласили: ${invitedN}.` : ''}`
        : `Рейтинг обновляется после каждого сохранения${stamp}. В таблице — первые 50 сыщиков по числу закрытых дел, звёздам и находкам.`;
    const emptyText = weekly
      ? '<b>На этой неделе пока пусто</b><p>Закройте дело — и ваше имя появится в недельной таблице сыщиков.</p>'
      : friends
        ? (data.hasInviter || invitedN
          ? '<b>В круге друзей пока пусто</b><p>Закройте первое дело — и ваше имя появится в таблице друзей.</p>'
          : '<b>Здесь пока только вы</b><p>Позовите друга по кнопке «Пригласить друга» — и он появится в вашем круге сыщиков.</p>')
        : '<b>Рейтинг пока пуст</b><p>Закройте первое дело — и ваше имя появится в таблице сыщиков.</p>';
    return `<div class="rating-toolbar">
        ${ratingScopeHTML(scope)}
        <div class="rating-actions">
          <button class="btn btn-sm btn-primary rating-invite" type="button" data-action="invite-friend">${UI.share || ''} Пригласить друга</button>
          <button class="btn btn-sm btn-ghost rating-share" type="button" data-action="share-rating">${UI.share || ''} Позвать друга</button>
          <button class="btn btn-sm btn-ghost rating-refresh" type="button" data-action="refresh-rating">${UI.replay || ''} Обновить</button>
        </div>
      </div>
      <div class="rating-pills">
        <span class="rating-pill"><b>${data.players || 0}</b> ${pluralWord(data.players || 0, 'сыщик', 'сыщика', 'сыщиков')}</span>
        <span class="rating-pill"><b>${data.totalClosed || 0}</b> ${pluralWord(data.totalClosed || 0, 'дело', 'дела', 'дел')}</span>
        <span class="rating-pill"><b>${data.totalStars || 0}</b> ${pluralWord(data.totalStars || 0, 'звезда', 'звезды', 'звёзд')}</span>
        ${friends ? `<span class="rating-pill"><b>${invitedN}</b> ${pluralWord(invitedN, 'приглашённый', 'приглашённых', 'приглашённых')}</span>` : ''}
      </div>
      ${weekly && rows.length ? ratingWeekMeHTML(me, rows, data.players || 0) : ''}
      ${rows.length
        ? `<ol class="rating-list">${rows.map((r, i) => ratingRowHTML(r, i, scope)).join('')}${meRow}</ol>`
        : `<div class="rating-empty"><span class="rating-empty-star" aria-hidden="true">${UI.sparkle}</span>${emptyText}</div>`}
      ${weekly && data.lastWeek && data.lastWeek.start ? ratingLastWeekHTML(data.lastWeek) : ''}
      <p class="rating-note">${UI.sparkle || ''} ${note}</p>`;
  }

  function shareRating() {
    const weekly = ratingScope === 'week';
    const weekMe = weekly && ratingLast && ratingLast.scope === 'week' && ratingLast.data ? ratingLast.data.me : null;
    const closed = weekly && weekMe ? weekMe.closed : closedCount();
    const stars = weekly && weekMe ? weekMe.stars : starsTotal();
    const link = 'https://t.me/Averin_Game_bot?startapp=' + (weekly ? 'rating_week' : 'rating');
    const text = weekly
      ? `За эту неделю в «Граф Аверин · Уютные дела» у меня ${closed} ${pluralWord(closed, 'закрытое дело', 'закрытых дела', 'закрытых дел')} и ${stars} ${pluralWord(stars, 'звезда', 'звезды', 'звёзд')}. Присоединяйтесь к недельному рейтингу сыщиков!`
      : `В «Граф Аверин · Уютные дела» у меня ${closed} ${pluralWord(closed, 'закрытое дело', 'закрытых дела', 'закрытых дел')} и ${stars} ${pluralWord(stars, 'звезда', 'звезды', 'звёзд')}. Присоединяйтесь к рейтингу сыщиков!`;
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
    const t = tgApp();
    try {
      if (t && typeof t.openTelegramLink === 'function') { t.openTelegramLink(url); return; }
      if (t && typeof t.openLink === 'function') { t.openLink(url); return; }
    } catch (err) { /* ignore */ }
    window.open(url, '_blank', 'noopener');
  }

  function shareInvite() {
    const uid = tgUid();
    const link = 'https://t.me/Averin_Game_bot?startapp=' + (uid ? 'ref_' + uid : 'rating');
    const text = 'Играю в «Граф Аверин · Уютные дела»: уютные поиски предметов, «Три в ряд» и загадки по книге. Присоединяйтесь к расследованию!';
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
    const t = tgApp();
    try {
      if (t && typeof t.openTelegramLink === 'function') { t.openTelegramLink(url); return; }
      if (t && typeof t.openLink === 'function') { t.openLink(url); return; }
    } catch (err) { /* ignore */ }
    window.open(url, '_blank', 'noopener');
  }

  function ratingFallbackHTML() {
    const closed = closedCount();
    const stars = starsTotal();
    const secrets = secretsFoundCount();
    const bonuses = bonusesFoundCount();
    return `<div class="rating-offline">
      <span class="rating-offline-ico" aria-hidden="true">${UI.lock || ''}</span>
      <div>
        <b>Рейтинг доступен в Telegram Mini App</b>
        <p>Откройте игру через бота <b>@Averin_Game_bot</b>: сервер проверит Telegram ID и добавит ваши дела в общую таблицу.</p>
        <div class="rating-pills is-local">
          <span class="rating-pill"><b>${closed}</b> ${pluralWord(closed, 'дело', 'дела', 'дел')}</span>
          <span class="rating-pill"><b>${stars}</b> ${pluralWord(stars, 'звезда', 'звезды', 'звёзд')}</span>
          <span class="rating-pill"><b>${secrets}</b> ${pluralWord(secrets, 'находка', 'находки', 'находок')}</span>
          <span class="rating-pill"><b>${bonuses}</b> ${pluralWord(bonuses, 'секрет', 'секрета', 'секретов')}</span>
        </div>
        <a class="btn btn-sm btn-primary rating-open-bot" href="https://t.me/Averin_Game_bot" target="_blank" rel="noopener">Открыть бота</a>
      </div>
    </div>`;
  }

  function ratingErrorHTML(scope = ratingScope) {
    return `<div class="rating-toolbar">${ratingScopeHTML(scope)}</div>
      <div class="rating-empty is-error">
      <span class="rating-empty-star" aria-hidden="true">${UI.sparkle}</span>
      <b>Не удалось получить рейтинг</b>
      <p>Сервер не ответил. Проверьте соединение и попробуйте ещё раз.</p>
      <button class="btn btn-sm btn-primary" type="button" data-action="refresh-rating">Повторить</button>
    </div>`;
  }

  function loadRating(soft = false) {
    const board = document.querySelector('[data-rating]');
    if (!board) return;
    const panel = board.closest('.archive-panel');
    if (panel && panel.hidden) return;
    if (!isTg() || !tgServerless()) { board.innerHTML = ratingFallbackHTML(); return; }
    if (pendingRatingScope) {
      ratingScope = pendingRatingScope === 'week' ? 'week' : pendingRatingScope === 'friends' ? 'friends' : 'all';
      pendingRatingScope = '';
    }
    const token = ++ratingReq;
    const scope = ratingScope;
    const hasBoard = !!board.querySelector('.rating-list, .rating-empty:not(.is-error)');
    if (soft && hasBoard) {
      const btn = board.querySelector('.rating-refresh');
      if (btn) { btn.classList.add('is-loading'); btn.disabled = true; }
    } else {
      board.innerHTML = ratingSkeletonHTML(scope);
    }
    const boardPayload = scope === 'week' ? { scope: 'week' } : scope === 'friends' ? { scope: 'friends' } : {};
    serverCall('leaderboard', boardPayload, 7000).then((res) => {
      if (token !== ratingReq) return;
      const ok = !!(res && Array.isArray(res.top));
      ratingLast = ok ? { scope, data: res } : null;
      const cur = document.querySelector('[data-rating]');
      if (!cur) return;
      cur.innerHTML = ok ? ratingBoardHTML(res, scope) : ratingErrorHTML(scope);
    });
  }

  function trophyPanelHTML() {
    const total = TROPHY_DEFS.length;
    const unlocked = TROPHY_DEFS.filter(trophyUnlocked).length;
    const percent = total ? Math.round((unlocked / total) * 100) : 0;
    const cards = TROPHY_DEFS.map((t) => {
      const on = trophyUnlocked(t);
      const value = trophyValue(t);
      const pct = t.target > 1 ? Math.round((value / t.target) * 100) : 0;
      return `<article class="trophy-card${on ? ' is-on' : ''}">
        <span class="trophy-medal">${iconSvg(t.icon)}</span>
        <div class="trophy-content">
          <div class="trophy-top">
            <h3>${t.title}</h3>
            ${on ? `<span class="trophy-chip">${UI.check} получено</span>` : ''}
          </div>
          <p>${t.text}</p>
          ${t.target > 1 ? `<div class="trophy-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${t.target}" aria-valuenow="${value}" aria-label="${t.title}"><span class="trophy-bar"><i style="width:${pct}%"></i></span><span class="trophy-num">${value} / ${t.target}</span></div>` : ''}
        </div>
      </article>`;
    }).join('');
    return `<div class="section-head"><h2>Награды сыщика</h2><p>Награды открываются сами по мере прохождения: ${unlocked} из ${total} получено. Загляните сюда после закрытого дела, новой победы за Кузю или разгаданного следа дня.</p></div>
      <div class="trophy-tools">
        <button class="btn btn-sm btn-primary trophy-share-btn" type="button" data-action="share-trophies">${UI.share || ''}<span>Поделиться наградами</span></button>
        <a class="btn btn-sm btn-ghost trophy-bot-link" href="https://t.me/Averin_Game_bot?start=trophies" target="_blank" rel="noopener">${UI.bot || ''}<span>Награды в боте</span></a>
      </div>
      <div class="trophy-hero">
        <span class="trophy-hero-medal" aria-hidden="true">${iconSvg('cup')}</span>
        <div class="trophy-hero-body">
          <b>${unlocked} из ${total} наград</b>
          <span>${percent}% коллекции сыщика</span>
          <div class="trophy-hero-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${unlocked}" aria-label="Получено наград"><i style="width:${percent}%"></i></div>
        </div>
      </div>
      <div class="trophy-grid">${cards}</div>`;
  }

  // ── «След дня»: отображение, ответ и общая статистика из serverless-KV ──
  const dailyRemote = { key: '', total: 0, counts: null, loaded: false, loading: false, yourChoice: null };
  const DAILY_LETTERS = ['А', 'Б', 'В', 'Г'];

  function dailyCountsFor(key) {
    if (dailyRemote.key !== key) return null;
    return Array.isArray(dailyRemote.counts) && dailyRemote.counts.length === 4 ? dailyRemote.counts : null;
  }

  function dailyStatsHTML(info, r) {
    const counts = dailyCountsFor(info.key);
    if (!counts) {
      if (!tgServerless()) return `<p class="daily-stats-note">Общая статистика ответов доступна в Telegram.</p>`;
      return `<p class="daily-stats-note">${dailyRemote.key === info.key && dailyRemote.loading ? 'Считаем ответы сыщиков…' : 'Статистика появится чуть позже.'}</p>`;
    }
    const total = counts.reduce((sum, n) => sum + n, 0);
    if (!total) return `<p class="daily-stats-note">Сегодня вы первый сыщик, который оставил ответ.</p>`;
    const rows = r.opts.map((text, i) => {
      const pct = Math.round((counts[i] / total) * 100);
      const word = pluralWord(counts[i], 'ответ', 'ответа', 'ответов');
      return `<div class="daily-stat-row${i === r.a ? ' is-correct' : ''}">
        <span class="daily-stat-letter">${DAILY_LETTERS[i]}</span>
        <div class="daily-stat-body">
          <div class="daily-stat-top"><span class="daily-stat-text">${escHtml(text)}</span><span class="daily-stat-num">${counts[i]} ${word} · ${pct}%</span></div>
          <div class="daily-stat-bar"><i style="width:${pct}%"></i></div>
        </div>
      </div>`;
    }).join('');
    return `<div class="daily-stats" aria-label="Как ответили сыщики">
      <div class="daily-stats-head"><b>Как ответили сыщики</b><span>${total} ${pluralWord(total, 'ответ', 'ответа', 'ответов')} за сегодня</span></div>
      ${rows}
    </div>`;
  }

  function dailyResultHTML(info, entry, r) {
    const ok = entry.ok === 1;
    const picked = entry.c;
    const correctText = r.opts[r.a];
    return `<div class="daily-result ${ok ? 'is-ok' : 'is-wrong'}">
      <div class="daily-result-head">
        <span class="daily-result-ico" aria-hidden="true">${ok ? UI.check : UI.alert}</span>
        <div><b>${ok ? 'Верно!' : 'Не в этот раз'}</b><span>${ok ? 'След раскрыт.' : `Правильный ответ: «${escHtml(correctText)}»`}</span></div>
      </div>
      <p class="daily-why">${escHtml(r.why)}</p>
      ${dailyStatsHTML(info, r)}
      <div class="daily-result-actions">
        <button class="btn btn-sm btn-ghost daily-share" type="button" data-action="share-daily">${UI.share || ''}<span>Поделиться следом</span></button>
      </div>
    </div>`;
  }

  function dailyWeekHTML(todayKey, todayNum) {
    return Array.from({ length: 7 }, (_, i) => {
      const num = todayNum - 6 + i;
      const key = dateKeyFromDayNumber(num);
      const e = dailyEntry(key);
      const cls = 'daily-day' + (e && e.ok === 1 ? ' is-ok' : e ? ' is-wrong' : '') + (key === todayKey ? ' is-today' : '');
      const label = e && e.ok === 1 ? 'верно' : e ? 'неверно' : 'нет ответа';
      return `<span class="${cls}" title="${escHtml(key)}: ${label}" aria-label="${escHtml(key)}: ${label}"><i aria-hidden="true">${e && e.ok === 1 ? UI.check : e ? UI.close : ''}</i><span>${WEEKDAY_SHORT[new Date(num * DAY_MS).getUTCDay()]}</span></span>`;
    }).join('');
  }

  function dailyLiveHTML() {
    const info = dailyToday();
    if (!info.riddle) return '';
    const r = info.riddle;
    const entry = dailyEntry(info.key);
    const answered = !!entry;
    const ok = answered && entry.ok === 1;
    const current = dailyCurrentStreak(info.key, info.n);
    const best = dailyBestStreak();
    const solved = dailySolvedCount();
    const options = r.opts.map((text, i) => {
      let cls = 'daily-option';
      if (answered) {
        if (i === r.a) cls += ' is-correct';
        else if (i === entry.c) cls += ' is-wrong is-picked';
        else cls += ' is-dim';
        if (i === entry.c && i === r.a) cls += ' is-picked';
      }
      const mark = answered && i === r.a ? `<span class="daily-option-mark" aria-hidden="true">${UI.check}</span>`
        : answered && i === entry.c ? `<span class="daily-option-mark" aria-hidden="true">${UI.close}</span>` : '';
      return `<button class="${cls}" type="button" data-action="daily-choice" data-choice="${i}"${answered ? ' disabled' : ''}${answered && i === entry.c ? ' aria-pressed="true"' : ''}>
        <span class="daily-option-letter">${DAILY_LETTERS[i]}</span>
        <span class="daily-option-text">${escHtml(text)}</span>${mark}
      </button>`;
    }).join('');
    const statusChip = answered
      ? `<span class="daily-chip ${ok ? 'is-ok' : 'is-wrong'}">${ok ? UI.check : UI.close} ${ok ? 'Верно' : 'Будет в следующий раз'}</span>`
      : `<span class="daily-chip">${UI.paw} Ждёт ответа</span>`;
    return `<div class="daily-layout">
      <article class="daily-card${answered ? ' is-answered' : ''}">
        <div class="daily-card-head">
          <span class="daily-card-medal" aria-hidden="true">${iconSvg(r.icon)}</span>
          <div class="daily-card-titles">
            <span class="daily-kicker">Загадка № ${info.idx + 1} из ${DAILY_RIDDLES.length} · ${dailyDayLabel(info.key)}</span>
            <h3>${escHtml(r.title)}</h3>
          </div>
          ${statusChip}
        </div>
        <p class="daily-question">${escHtml(r.q)}</p>
        <div class="daily-options" role="group" aria-label="Варианты ответа">${options}</div>
        ${answered
          ? dailyResultHTML(info, entry, r)
          : `<p class="daily-rule">${UI.paw} Одна попытка. После ответа Кузя покажет разбор и то, как ответили другие сыщики.</p>`}
      </article>
      <aside class="daily-side" aria-label="Серия наблюдений">
        <div class="daily-streak-card">
          <span class="daily-side-kicker">Серия наблюдений</span>
          <div class="daily-streak"><b>${current}</b><span>${pluralWord(current, 'день', 'дня', 'дней')} подряд</span></div>
          <p class="daily-streak-text">${current > 0
            ? (answered && ok ? 'След раскрыт — серия продолжается.' : 'Сегодняшний след ещё ждёт разгадки.')
            : (answered ? 'Ошибка обнулила серию — завтра начнём заново.' : 'Разгадайте сегодняшний след, чтобы начать серию.')}</p>
          <div class="daily-week" aria-label="Последние семь дней">${dailyWeekHTML(info.key, info.n)}</div>
          <div class="daily-side-foot"><span>Лучшая серия: <b>${best}</b></span><span>Разгадано: <b>${solved}</b></span></div>
        </div>
        <div class="daily-note">
          <span class="daily-note-ico" aria-hidden="true">${iconSvg('candle')}</span>
          <div class="daily-note-body">
            <p><b>Как это работает.</b> Каждый день по московскому времени появляется одна новая загадка. Верные ответы подряд копят серию, а в наградах сыщика ждут «Первый след» и «Неделя наблюдений».</p>
            <a class="daily-remind-link" href="https://t.me/Averin_Game_bot?start=remind" target="_blank" rel="noopener">${UI.bot || ''}<span>Напоминать в боте</span></a>
          </div>
        </div>
      </aside>
    </div>`;
  }

  function dailyPanelHTML() {
    return `<div class="section-head"><h2>След дня</h2><p>Короткая загадка на внимание и логику — одна для всех сыщиков, с разбором и живой статистикой ответов.</p></div>
      <div data-daily-live>${dailyLiveHTML()}</div>`;
  }

  function repaintDaily() {
    const boxes = $$('[data-daily-live]');
    if (!boxes.length) return;
    const html = dailyLiveHTML();
    boxes.forEach((box) => { box.innerHTML = html; });
  }

  function applyDailyRemote(info, res) {
    if (!res || res.stale || res.date !== info.key) return false;
    dailyRemote.key = info.key;
    dailyRemote.loaded = true;
    dailyRemote.loading = false;
    dailyRemote.total = Math.max(0, Math.floor(Number(res.total)) || 0);
    if (Array.isArray(res.counts) && res.counts.length === 4) {
      dailyRemote.counts = res.counts.map((n) => Math.max(0, Math.floor(Number(n)) || 0));
    }
    if (Number.isInteger(res.yourChoice) && res.yourChoice >= 0 && res.yourChoice <= 3) {
      dailyRemote.yourChoice = res.yourChoice;
      const days = ensureDailyDays();
      const local = days[info.key];
      const ok = res.yourChoice === info.riddle.a ? 1 : 0;
      if (!local || local.c !== res.yourChoice || local.ok !== ok) {
        days[info.key] = { c: res.yourChoice, ok };
        trimDailyDays();
        save();
      }
    }
    return true;
  }

  function submitDailyAnswer(info, choice) {
    return serverCall('daily', { op: 'answer', date: info.key, choice }, 8000).then((res) => {
      if (dailyRemote.key !== info.key) return null;
      if (res && res.stale) {
        loadDailyRemote(true);
        repaintDaily();
        return res;
      }
      if (res) applyDailyRemote(info, res);
      repaintDaily();
      return res;
    });
  }

  function loadDailyRemote(force) {
    const info = dailyToday();
    if (!info.riddle || !tgServerless()) return;
    if (!force && dailyRemote.key === info.key && (dailyRemote.loading || dailyRemote.loaded)) return;
    dailyRemote.key = info.key;
    dailyRemote.loading = true;
    dailyRemote.loaded = false;
    dailyRemote.counts = null;
    dailyRemote.yourChoice = null;
    serverCall('daily', { op: 'get', date: info.key }, 7000).then((res) => {
      if (dailyRemote.key !== info.key) return;
      dailyRemote.loading = false;
      if (!res || res.stale || res.date !== info.key) { repaintDaily(); return; }
      dailyRemote.loaded = true;
      dailyRemote.total = Math.max(0, Math.floor(Number(res.total)) || 0);
      if (res.yourChoice == null) {
        const local = dailyEntry(info.key);
        if (local && Number.isInteger(local.c) && local.c >= 0 && local.c <= 3) {
          submitDailyAnswer(info, local.c);
          return;
        }
      } else {
        applyDailyRemote(info, res);
      }
      repaintDaily();
    });
  }

  function answerDaily(choice) {
    const info = dailyToday();
    if (!info.riddle || !Number.isInteger(choice) || choice < 0 || choice > 3) return;
    const days = ensureDailyDays();
    if (days[info.key]) return;
    const ok = choice === info.riddle.a;
    days[info.key] = { c: choice, ok: ok ? 1 : 0 };
    trimDailyDays();
    dailyRemote.counts = null;
    if (ok) sfx.hint(); else sfx.verdictWrong();
    save();
    repaintDaily();
    if (!tgServerless()) return;
    submitDailyAnswer(info, choice);
  }

  function dailyShareText(info, entry) {
    const ok = entry && entry.ok === 1;
    const current = dailyCurrentStreak(info.key, info.n);
    const grid = Array.from({ length: 7 }, (_, i) => {
      const e = dailyEntry(dateKeyFromDayNumber(info.n - 6 + i));
      return e ? (e.ok === 1 ? '🟩' : '🟥') : '⬜';
    }).join('');
    const lines = [
      '«След дня» в «Граф Аверин · Уютные дела»',
      ok ? 'Сегодня разгадано ✅' : 'Сегодня не угадано ❌',
      `${grid} — последние 7 дней`,
    ];
    if (current > 0) lines.push(`Серия: ${current} ${pluralWord(current, 'день', 'дня', 'дней')} подряд.`);
    lines.push('Попробуйте разгадать сегодняшний след!');
    return lines.join('\n');
  }

  function shareDaily() {
    const info = dailyToday();
    const entry = info.riddle ? dailyEntry(info.key) : null;
    if (!entry) return;
    const link = 'https://t.me/Averin_Game_bot?startapp=daily';
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(dailyShareText(info, entry));
    const t = tgApp();
    try {
      if (t && typeof t.openTelegramLink === 'function') { t.openTelegramLink(url); return; }
      if (t && typeof t.openLink === 'function') { t.openLink(url); return; }
    } catch (err) { /* ignore */ }
    window.open(url, '_blank', 'noopener');
  }

  // ── «Досье сыщика»: звание, прогресс, живые места в рейтинге и награды ──
  const DOSSIER_RANKS = [
    { at: 0, title: 'Начинающий сыщик' },
    { at: 10, title: 'Стажёр сыска' },
    { at: 30, title: 'Младший сыщик' },
    { at: 60, title: 'Сыщик' },
    { at: 100, title: 'Старший сыщик' },
    { at: 150, title: 'Инспектор сыска' },
    { at: 220, title: 'Мастер сыска' },
    { at: 300, title: 'Легенда Петербурга' },
  ];
  const dossierRemote = { loading: false, loaded: false, failed: false, data: null };

  function dossierRankFor(closed) {
    let idx = 0;
    for (let i = 0; i < DOSSIER_RANKS.length; i += 1) {
      if (closed >= DOSSIER_RANKS[i].at) idx = i;
    }
    const current = DOSSIER_RANKS[idx];
    const next = DOSSIER_RANKS[idx + 1] || null;
    const span = next ? next.at - current.at : 1;
    const done = next ? Math.min(span, Math.max(0, closed - current.at)) : 1;
    return {
      idx,
      current,
      next,
      remaining: next ? Math.max(0, next.at - closed) : 0,
      pct: next ? Math.round((done / span) * 100) : 100,
    };
  }

  function dossierName() {
    const u = tgUser();
    return u && u.first_name ? String(u.first_name).trim().slice(0, 16) : '';
  }

  function dossierDateLabel(ts) {
    const d = new Date(ts);
    if (!Number.isFinite(d.getTime())) return '';
    const base = `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
    return d.getFullYear() === new Date().getFullYear() ? base : `${base} ${d.getFullYear()}`;
  }

  function dossierLiveHTML() {
    if (!isTg() || !tgServerless()) {
      return `<div class="dossier-live-card is-offline">
        <span class="dossier-live-kicker">Живой рейтинг</span>
        <p>Место в общем зачёте доступно в Telegram Mini App — в браузере прогресс хранится только на этом устройстве.</p>
        <div class="dossier-live-actions"><button class="dossier-link-btn" type="button" data-action="archive-tab" data-tab="rating">Открыть рейтинг</button></div>
      </div>`;
    }
    if (dossierRemote.loaded && dossierRemote.data && Array.isArray(dossierRemote.data.top)) {
      const data = dossierRemote.data;
      const me = data.me;
      const actions = `<div class="dossier-live-actions">
        <button class="dossier-link-btn" type="button" data-action="refresh-dossier">Обновить</button>
        <button class="dossier-link-btn" type="button" data-action="archive-tab" data-tab="rating">Весь рейтинг</button>
      </div>`;
      if (!me) {
        return `<div class="dossier-live-card">
          <span class="dossier-live-kicker">Живой рейтинг</span>
          <p><b>Пока нет места в общем зачёте.</b> Закройте первое дело — и оно появится в общей таблице сыщиков.</p>
          ${actions}
        </div>`;
      }
      const players = Math.max(0, Math.floor(Number(data.players)) || 0);
      const closedMe = Math.max(0, Math.floor(Number(me.closed)) || 0);
      const starsMe = Math.max(0, Math.floor(Number(me.stars)) || 0);
      const note = me.rank === 1
        ? 'Вы возглавляете общий зачёт сыщиков.'
        : me.rank <= 3 ? 'Вы в тройке лучших сыщиков.' : 'Каждое закрытое дело поднимает вас выше.';
      return `<div class="dossier-live-card is-ok">
        <span class="dossier-live-kicker">Живой рейтинг</span>
        <div class="dossier-place"><b>#${me.rank}</b><span>из ${players} ${pluralWord(players, 'сыщика', 'сыщиков', 'сыщиков')}</span></div>
        <p>${closedMe} ${pluralWord(closedMe, 'дело', 'дела', 'дел')} · ${starsMe} ${pluralWord(starsMe, 'звезда', 'звезды', 'звёзд')}. ${note}</p>
        ${actions}
      </div>`;
    }
    if (dossierRemote.failed) {
      return `<div class="dossier-live-card is-error">
        <span class="dossier-live-kicker">Живой рейтинг</span>
        <p>Сервер не ответил — место в зачёте пока не получено.</p>
        <div class="dossier-live-actions"><button class="dossier-link-btn" type="button" data-action="refresh-dossier">Повторить</button></div>
      </div>`;
    }
    return `<div class="dossier-live-card is-loading">
      <span class="dossier-live-kicker">Живой рейтинг</span>
      <p>Смотрим ваше место в общем зачёте…</p>
    </div>`;
  }

  function loadDossierRemote(force) {
    if (!document.querySelector('[data-dossier-live]')) return;
    if (!isTg() || !tgServerless()) return;
    if (!force && (dossierRemote.loading || dossierRemote.loaded)) return;
    const paint = () => {
      const box = document.querySelector('[data-dossier-live]');
      if (box) box.innerHTML = dossierLiveHTML();
    };
    dossierRemote.loading = true;
    dossierRemote.loaded = false;
    dossierRemote.failed = false;
    paint();
    serverCall('leaderboard', {}, 7000).then((res) => {
      dossierRemote.loading = false;
      const ok = !!(res && Array.isArray(res.top));
      dossierRemote.loaded = ok;
      dossierRemote.failed = !ok;
      dossierRemote.data = ok ? res : null;
      paint();
    });
  }

  function shareCase(levelId) {
    const level = findLevel(levelId);
    const res = level && state.results ? state.results[level.id] : null;
    if (!level || !res || !res.deduction || res.deduction.correct !== true) return;
    const errRaw = Number(res.errors);
    const errors = Number.isFinite(errRaw) ? Math.max(0, Math.floor(errRaw)) : 0;
    const secret = !!state.secrets[level.id];
    const link = 'https://t.me/Averin_Game_bot?startapp=case_' + level.id;
    const text = `Дело № ${level.id} «${level.title}» закрыто в «Граф Аверин · Уютные дела»: ⭐ ${res.stars} из 3 · ошибок: ${errors} · тайник: ${secret ? 'найден' : 'не найден'}. Присоединяйтесь к расследованиям!`;
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
    const t = tgApp();
    try {
      if (t && typeof t.openTelegramLink === 'function') { t.openTelegramLink(url); return; }
      if (t && typeof t.openLink === 'function') { t.openLink(url); return; }
    } catch (err) { /* ignore */ }
    window.open(url, '_blank', 'noopener');
  }

  function shareQuests() {
    const today = questsToday();
    const items = today.active.map((q) => {
      const have = Math.min(q.target, questCount(today.key, q.id));
      const claimed = questIsClaimed(today.key, q.id);
      return { ...q, have, claimed, ready: !claimed && have >= q.target };
    });
    const lines = ['Поручения Кузи в «Граф Аверин · Уютные дела»', ''];
    items.forEach((q) => {
      if (q.claimed) lines.push(`• ✅ ${q.title} — получено`);
      else if (q.ready) lines.push(`• 🎁 ${q.title} — выполнено, заберите печать в игре`);
      else lines.push(`• ◻️ ${q.title} — ${q.have} / ${q.target}`);
    });
    lines.push('', `Печатей Кузи: ${questsClaimed()} · сегодня получено ${items.filter((q) => q.claimed).length} из ${items.length}.`, 'Присоединяйтесь к расследованиям!');
    const link = 'https://t.me/Averin_Game_bot?startapp=quests';
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(lines.join('\n'));
    const t = tgApp();
    try {
      if (t && typeof t.openTelegramLink === 'function') { t.openTelegramLink(url); return; }
      if (t && typeof t.openLink === 'function') { t.openLink(url); return; }
    } catch (err) { /* ignore */ }
    window.open(url, '_blank', 'noopener');
  }

  function shareTrophies() {
    const total = TROPHY_DEFS.length;
    const unlocked = TROPHY_DEFS.filter(trophyUnlocked).length;
    const percent = total ? Math.round((unlocked / total) * 100) : 0;
    const link = 'https://t.me/Averin_Game_bot?startapp=trophies';
    const text = `Мои награды в «Граф Аверин · Уютные дела»: ${unlocked} из ${total} наград · ${percent}% коллекции. Присоединяйтесь к расследованиям!`;
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
    const t = tgApp();
    try {
      if (t && typeof t.openTelegramLink === 'function') { t.openTelegramLink(url); return; }
      if (t && typeof t.openLink === 'function') { t.openLink(url); return; }
    } catch (err) { /* ignore */ }
    window.open(url, '_blank', 'noopener');
  }

  function shareDossier() {
    const closed = closedCount();
    const stars = starsTotal();
    const unlocked = TROPHY_DEFS.filter(trophyUnlocked).length;
    const rank = dossierRankFor(closed).current.title;
    const link = 'https://t.me/Averin_Game_bot?startapp=dossier';
    const text = `Моё досье в «Граф Аверин · Уютные дела»: звание «${rank}», ${closed} ${pluralWord(closed, 'закрытое дело', 'закрытых дела', 'закрытых дел')}, ${stars} ${pluralWord(stars, 'звезда', 'звезды', 'звёзд')} и ${unlocked} ${pluralWord(unlocked, 'награда', 'награды', 'наград')}. Присоединяйтесь к расследованиям!`;
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
    const t = tgApp();
    try {
      if (t && typeof t.openTelegramLink === 'function') { t.openTelegramLink(url); return; }
      if (t && typeof t.openLink === 'function') { t.openLink(url); return; }
    } catch (err) { /* ignore */ }
    window.open(url, '_blank', 'noopener');
  }

  function chronicleCounts() {
    const map = new Map();
    const bump = (key, field) => {
      if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
      let rec = map.get(key);
      if (!rec) { rec = { cases: 0, ny: 0, daily: 0, total: 0 }; map.set(key, rec); }
      rec[field] += 1;
      rec.total += 1;
    };
    LEVELS.forEach((L) => {
      if (!isClosed(L.id)) return;
      const r = state.results && state.results[L.id];
      const ts = r ? Number(r.completedAt) : 0;
      if (ts > 0) bump(mskDateKey(ts), 'cases');
    });
    NY_LEVELS.forEach((L) => {
      const r = state.ny && state.ny.results && state.ny.results[L.id];
      if (!r || !r.done) return;
      const ts = Number(r.completedAt);
      if (ts > 0) bump(mskDateKey(ts), 'ny');
    });
    const days = state.daily && state.daily.days;
    if (days && typeof days === 'object') {
      Object.keys(days).forEach((key) => { if (days[key] && days[key].ok === 1) bump(key, 'daily'); });
    }
    return map;
  }

  function chronicleDayLabel(key) {
    const n = dayNumberFromKey(key);
    if (!Number.isFinite(n)) return '';
    const d = new Date(n * DAY_MS);
    const base = `${d.getUTCDate()} ${MONTHS_GEN[d.getUTCMonth()]}`;
    return String(d.getUTCFullYear()) === mskDateKey().slice(0, 4) ? base : `${base} ${d.getUTCFullYear()}`;
  }

  function chronicleDetailHTML(key, map) {
    const rec = (map || chronicleCounts()).get(key);
    const parts = [];
    if (rec) {
      if (rec.cases) parts.push(`${rec.cases} ${pluralWord(rec.cases, 'дело', 'дела', 'дел')}`);
      if (rec.ny) parts.push(`${rec.ny} ${pluralWord(rec.ny, 'зимнее дело', 'зимних дела', 'зимних дел')}`);
      if (rec.daily) parts.push(`${rec.daily} ${pluralWord(rec.daily, 'загадка', 'загадки', 'загадок')}`);
    }
    const label = (key === mskDateKey() ? 'Сегодня, ' : '') + chronicleDayLabel(key);
    const text = parts.length ? parts.join(', ') : 'пока без событий — закройте дело или разгадайте след дня';
    return `<span>${escHtml(label)}</span><b>${escHtml(text)}</b>`;
  }

  const CHRONICLE_WEEKS = 10;
  let chronicleSelected = '';

  function chronicleStreak(map, todayNum) {
    let n = todayNum;
    if (!map.has(dateKeyFromDayNumber(n))) n -= 1;
    let streak = 0;
    while (streak < 400 && map.has(dateKeyFromDayNumber(n))) { streak += 1; n -= 1; }
    return streak;
  }

  function chronicleHTML() {
    const map = chronicleCounts();
    const todayKey = mskDateKey();
    const todayNum = dayNumberFromKey(todayKey);
    const todayDow = (new Date(todayNum * DAY_MS).getUTCDay() + 6) % 7;
    const startNum = todayNum - todayDow - (CHRONICLE_WEEKS - 1) * 7;
    const endNum = startNum + CHRONICLE_WEEKS * 7 - 1;
    const selNum = dayNumberFromKey(chronicleSelected);
    if (!Number.isFinite(selNum) || selNum < startNum || selNum > todayNum) chronicleSelected = todayKey;
    let activeWindow = 0;
    let bestKey = '';
    let bestCount = 0;
    const cells = [];
    for (let n = startNum; n <= endNum; n += 1) {
      const key = dateKeyFromDayNumber(n);
      if (n > todayNum) {
        cells.push('<span class="chronicle-cell is-future" aria-hidden="true"></span>');
        continue;
      }
      const rec = map.get(key);
      const total = rec ? rec.total : 0;
      if (total > 0) {
        activeWindow += 1;
        if (total > bestCount) { bestCount = total; bestKey = key; }
      }
      const isToday = key === todayKey;
      const isSel = key === chronicleSelected;
      const label = `${chronicleDayLabel(key)}: ${total ? `${total} ${pluralWord(total, 'событие', 'события', 'событий')}` : 'без событий'}`;
      cells.push(`<button class="chronicle-cell is-l${Math.min(4, total)}${isToday ? ' is-today' : ''}${isSel ? ' is-selected' : ''}" type="button" data-action="chronicle-day" data-day="${key}" aria-label="${escHtml(label)}" aria-pressed="${isSel}"></button>`);
    }
    const streak = chronicleStreak(map, todayNum);
    const bestFact = bestKey
      ? `<b>${bestCount}</b><span>${pluralWord(bestCount, 'событие', 'события', 'событий')} · лучший день ${escHtml(chronicleDayLabel(bestKey))}</span>`
      : '<b>0</b><span>лучший день впереди</span>';
    return `<section class="dossier-card chronicle-card">
      <div class="chronicle-head">
        <div>
          <h4>Хроника сыщика</h4>
          <p class="chronicle-sub">Закрытые дела, зимние дела и «След дня» за последние ${CHRONICLE_WEEKS} недель. Нажмите на день, чтобы увидеть подробности.</p>
        </div>
        <div class="chronicle-legend" aria-hidden="true"><span>меньше</span><i class="chronicle-swatch is-l0"></i><i class="chronicle-swatch is-l1"></i><i class="chronicle-swatch is-l2"></i><i class="chronicle-swatch is-l3"></i><i class="chronicle-swatch is-l4"></i><span>больше</span></div>
      </div>
      <div class="chronicle-body">
        <div class="chronicle-grid-wrap">
          <div class="chronicle-grid" role="group" aria-label="Активность по дням за ${CHRONICLE_WEEKS} недель">${cells.join('')}</div>
        </div>
        <div class="chronicle-side">
          <div class="chronicle-facts">
            <div class="chronicle-fact"><b>${activeWindow}</b><span>активных ${pluralWord(activeWindow, 'день', 'дня', 'дней')} из ${CHRONICLE_WEEKS * 7}</span></div>
            <div class="chronicle-fact"><b>${streak}</b><span>${pluralWord(streak, 'день', 'дня', 'дней')} подряд</span></div>
            <div class="chronicle-fact is-best">${bestFact}</div>
          </div>
          <div class="chronicle-detail" data-chronicle-detail aria-live="polite">${chronicleDetailHTML(chronicleSelected, map)}</div>
        </div>
      </div>
    </section>`;
  }

  function selectChronicleDay(key) {
    const n = dayNumberFromKey(key);
    if (!Number.isFinite(n) || n > dayNumberFromKey(mskDateKey())) return;
    const cell = Array.from(document.querySelectorAll('.chronicle-cell[data-day]')).find((el) => el.dataset.day === key);
    if (!cell) return;
    chronicleSelected = key;
    document.querySelectorAll('.chronicle-cell.is-selected').forEach((el) => {
      el.classList.remove('is-selected');
      el.setAttribute('aria-pressed', 'false');
    });
    cell.classList.add('is-selected');
    cell.setAttribute('aria-pressed', 'true');
    const detail = document.querySelector('[data-chronicle-detail]');
    if (detail) detail.innerHTML = chronicleDetailHTML(key);
  }

  /* ─────────────── Поручения Кузи: отображение и получение печатей ─────────────── */

  function questTrophyHint(total) {
    const next = TROPHY_DEFS.find((t) => (t.id === 'quests-10' || t.id === 'quests-30') && total < t.target);
    if (!next) return 'Все награды за поручения получены.';
    const left = next.target - total;
    return `До награды «${next.title}» осталось ${left} ${pluralWord(left, 'поручение', 'поручения', 'поручений')}.`;
  }

  function questsInnerHTML() {
    const today = questsToday();
    questsClockKey = today.key;
    const total = questsClaimed();
    const rows = today.active.map((q) => {
      const have = Math.min(q.target, questCount(today.key, q.id));
      const claimed = questIsClaimed(today.key, q.id);
      const ready = !claimed && have >= q.target;
      const pct = Math.round((have / Math.max(1, q.target)) * 100);
      const cls = `quest-row${claimed ? ' is-claimed' : ready ? ' is-ready' : ''}`;
      let action;
      if (claimed) action = `<span class="quest-done">${UI.check || ''}<span>Получено</span></span>`;
      else if (ready) action = `<button class="btn btn-sm btn-primary quest-claim" type="button" data-action="quest-claim" data-id="${q.id}">Забрать</button>`;
      else action = `<button class="btn btn-sm btn-ghost quest-claim" type="button" disabled>Забрать</button>`;
      return `<div class="${cls}" data-quest="${q.id}" tabindex="-1">
        <span class="quest-ico" aria-hidden="true">${iconSvg(q.icon)}</span>
        <div class="quest-body">
          <div class="quest-top"><b>${escHtml(q.title)}</b><span class="quest-count">${have} / ${q.target}</span></div>
          <p>${escHtml(q.text)}</p>
          <div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${q.target}" aria-valuenow="${have}" aria-label="Поручение «${escHtml(q.title)}»"><i style="width:${pct}%"></i></div>
        </div>
        <div class="quest-action">${action}</div>
      </div>`;
    }).join('');
    return `<div class="quests-head">
        <div class="quests-head-main">
          <h4>Поручения Кузи</h4>
          <p class="quests-sub">Три дела на сегодня — они одинаковы для всех сыщиков и сменяются в полночь по Москве. Выполните поручение и заберите печать Кузи.</p>
          <span class="quests-reset" title="Новые поручения появятся в полночь по Москве">${iconSvg('clock')}<span>Новые через</span> <b data-quests-reset-time>${questResetTime()}</b></span>
        </div>
        <div class="quests-stamps" aria-live="polite">
          <span class="quests-stamp-ico" aria-hidden="true">${iconSvg('stamp')}</span>
          <div class="quests-stamps-body"><b>${total}</b><span>${pluralWord(total, 'печать', 'печати', 'печатей')} Кузи</span></div>
          <em>${escHtml(questTrophyHint(total))}</em>
        </div>
      </div>
      <div class="quests-tools">
        <button class="btn btn-sm btn-ghost quests-share" type="button" data-action="share-quests">${UI.share || ''}<span>Поделиться поручениями</span></button>
        <a class="btn btn-sm btn-ghost quests-bot-link" href="https://t.me/Averin_Game_bot?start=quests" target="_blank" rel="noopener">${UI.bot || ''}<span>Поручения в боте</span></a>
      </div>
      <div class="quests-list">${rows}</div>`;
  }

  function repaintQuests(focusId) {
    const panel = document.getElementById('arch-panel-dossier');
    const live = document.querySelector('[data-quests-live]');
    if (panel) panel.innerHTML = dossierPanelHTML();
    else if (live) live.innerHTML = questsInnerHTML();
    const root = document.getElementById('arch-panel-dossier');
    if (!root || !focusId) return;
    const target = root.querySelector('.quest-claim:not([disabled])')
      || root.querySelector(`.quest-row[data-quest="${focusId}"]`)
      || root.querySelector('.quest-row');
    if (target) { try { target.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
  }

  let questsClockKey = '';
  let questsClockTimer = 0;

  function questsClockTick() {
    const el = document.querySelector('[data-quests-reset-time]');
    if (!el) return;
    const now = Date.now();
    const key = questsToday(now).key;
    if (questsClockKey && questsClockKey !== key) {
      repaintQuests();
      toast('Новые поручения Кузи!', 'good');
      return;
    }
    questsClockKey = key;
    const left = questResetTime(now);
    if (el.textContent !== left) el.textContent = left;
  }

  function claimQuest(id) {
    const q = questDef(id);
    if (!q) return false;
    const today = questsToday();
    if (!today.active.some((x) => x.id === id)) return false;
    if (questIsClaimed(today.key, id)) return false;
    if (questCount(today.key, id) < q.target) return false;
    const day = questDay(today.key);
    day.claimed[id] = 1;
    if (!state.quests || typeof state.quests !== 'object') state.quests = { days: {}, claimed: 0 };
    state.quests.claimed = Math.min(100000, Math.max(0, Math.floor(Number(state.quests.claimed) || 0)) + 1);
    const fresh = syncTrophies(false);
    save();
    sfx.win();
    repaintQuests(id);
    if (fresh.length) {
      const head = fresh.length > 1 ? `Новые награды: «${fresh[0].title}» и ещё ${fresh.length - 1}` : `Новая награда: «${fresh[0].title}»`;
      toast(head, 'good', { action: { label: 'Награды', onClick: () => { location.hash = '#archive/trophies'; } } });
    } else {
      toast(`Поручение выполнено! Печать Кузи: всего ${state.quests.claimed}.`, 'good');
    }
    return true;
  }

  function dossierPanelHTML() {
    const closed = closedCount();
    const stars = starsTotal();
    const secrets = secretsFoundCount();
    const bonuses = bonusesFoundCount();
    const kuzia = kuziaWinsCount();
    const ny = nyClosedCount();
    const solved = dailySolvedCount();
    const today = dailyToday();
    const streak = dailyCurrentStreak(today.key, today.n);
    const totalTrophies = TROPHY_DEFS.length;
    const unlocked = TROPHY_DEFS.filter(trophyUnlocked).length;
    const rank = dossierRankFor(closed);
    const ringPct = Math.max(0, Math.min(100, Math.round((closed / Math.max(1, LEVELS.length)) * 100)));
    const name = dossierName();
    const pctOf = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

    const lockedTrophies = TROPHY_DEFS.map((t) => ({ t, v: trophyValue(t) }))
      .filter((x) => !trophyUnlocked(x.t))
      .sort((a, b) => (a.t.target - a.v) / a.t.target - (b.t.target - b.v) / b.t.target)
      .slice(0, 3);
    const nearestHTML = lockedTrophies.length
      ? lockedTrophies.map(({ t, v }) => `<li class="dossier-goal">
          <span class="dossier-goal-ico" aria-hidden="true">${iconSvg(t.icon)}</span>
          <div class="dossier-goal-body">
            <div class="dossier-goal-top"><b>${escHtml(t.title)}</b><span>${v} / ${t.target}</span></div>
            <div class="dossier-goal-bar" aria-hidden="true"><i style="width:${pctOf(v, t.target)}%"></i></div>
            <p>${escHtml(t.text)}</p>
          </div>
        </li>`).join('')
      : `<li class="dossier-empty is-done">${UI.crown || ''}<span>Все ${totalTrophies} наград собраны — коллекция полна.</span></li>`;

    const recent = Object.keys(state.trophies || {})
      .map((id) => ({ def: TROPHY_DEFS.find((x) => x.id === id), at: Number(state.trophies[id]) || 0 }))
      .filter((x) => x.def)
      .sort((a, b) => b.at - a.at)
      .slice(0, 5);
    const recentHTML = recent.length
      ? recent.map((x) => `<li class="dossier-award">
          <span class="dossier-award-ico" aria-hidden="true">${iconSvg(x.def.icon)}</span>
          <div class="dossier-award-body"><b>${escHtml(x.def.title)}</b><span>${escHtml(x.def.text)}</span></div>
          <span class="dossier-award-date">${escHtml(dossierDateLabel(x.at))}</span>
        </li>`).join('')
      : `<li class="dossier-empty">${UI.sparkle || ''}<span>Пока ни одной награды — закройте первое дело, и первая медаль появится здесь.</span></li>`;

    const tile = (icon, label, value, sub) => `<div class="dossier-stat">
      <span class="dossier-stat-ico" aria-hidden="true">${iconSvg(icon)}</span>
      <div class="dossier-stat-body"><b>${value}</b><span>${label}</span><em>${sub}</em></div>
    </div>`;
    const stats = [
      tile('magnifier', 'дел закрыто', `${closed} / ${LEVELS.length}`, `${pctOf(closed, LEVELS.length)}%`),
      tile('orb', 'звёзд собрано', `${stars} / ${LEVELS.length * 3}`, `${pctOf(stars, LEVELS.length * 3)}%`),
      tile('casket', 'находок Кузи', `${secrets} / ${LEVELS.length}`, `${pctOf(secrets, LEVELS.length)}%`),
      tile('paw', 'секретов кошек', `${bonuses} / ${BONUSES.length}`, `${pctOf(bonuses, BONUSES.length)}%`),
      tile('fish', 'побед в «Три в ряд»', `${kuzia} / ${LEVELS.length}`, `${pctOf(kuzia, LEVELS.length)}%`),
      tile('bell', 'зимних дел', `${ny} / ${NY_LEVELS.length}`, `${pctOf(ny, NY_LEVELS.length)}%`),
      tile('candle', 'след дня', `${solved}`, `серия ${streak} ${pluralWord(streak, 'день', 'дня', 'дней')}`),
      tile('cup', 'наград открыто', `${unlocked} / ${totalTrophies}`, `${pctOf(unlocked, totalTrophies)}%`),
    ].join('');

    return `<div class="section-head"><h2>Досье сыщика</h2><p>Личное дело, звание и прогресс одним взглядом: дела, звёзды, находки, награды и место в общем зачёте.</p></div>
      <div class="dossier-layout">
        <article class="dossier-hero-card">
          <div class="dossier-hero-main">
            <div class="dossier-ring" style="--p:${ringPct}%" role="img" aria-label="Закрыто ${closed} из ${LEVELS.length} дел">
              <div class="dossier-ring-in"><b>${closed}</b><span>из ${LEVELS.length} дел</span></div>
            </div>
            <div class="dossier-hero-body">
              <span class="dossier-kicker">Личное досье${name ? ` · ${escHtml(name)}` : ''}</span>
              <h3>${escHtml(rank.current.title)}</h3>
              <p class="dossier-rank-line">${rank.next
                ? `До звания «${escHtml(rank.next.title)}» осталось ${rank.remaining} ${pluralWord(rank.remaining, 'дело', 'дела', 'дел')}.`
                : 'Высшее звание: все 300 дел закрыты.'}</p>
              <div class="dossier-rank-bar" aria-hidden="true"><i style="width:${rank.pct}%"></i></div>
              <div class="dossier-rank-ends"><span>${escHtml(rank.current.title)}</span><span>${rank.next ? escHtml(rank.next.title) : 'Вершина'}</span></div>
              <div class="dossier-hero-actions">
                <button class="btn btn-sm btn-primary" type="button" data-action="share-dossier">${UI.share || ''}<span>Поделиться досье</span></button>
                <a class="btn btn-sm btn-ghost dossier-bot-link" href="https://t.me/Averin_Game_bot?start=dossier" target="_blank" rel="noopener">${UI.bot || ''}<span>Досье в боте</span></a>
                <button class="btn btn-sm btn-ghost" type="button" data-action="archive-tab" data-tab="trophies">${UI.crown || ''}<span>Награды</span></button>
              </div>
            </div>
          </div>
          <div class="dossier-live" data-dossier-live>${dossierLiveHTML()}</div>
        </article>
        <div class="dossier-stats">${stats}</div>
        <section class="dossier-card quests-card">
          <div class="quests-live" data-quests-live>${questsInnerHTML()}</div>
        </section>
        ${chronicleHTML()}
        <div class="dossier-cols">
          <section class="dossier-card">
            <h4>Последние победы</h4>
            <ul class="dossier-awards">${recentHTML}</ul>
          </section>
          <section class="dossier-card">
            <h4>Ближайшие награды</h4>
            <ul class="dossier-goals">${nearestHTML}</ul>
          </section>
        </div>
      </div>`;
  }

  function archiveHTML(tab) {
    const active = ARCHIVE_TABS.some((t) => t.id === tab) ? tab : 'lore';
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

    const bonusFound = bonusesFoundCount();
    const bonusCards = BONUSES.map((b) => {
      const L = LEVEL_BY_ID.get(b.level);
      const art = BONUS_ART[b.cat] || '';
      if (state.bonuses[b.level]) {
        return `<article class="bonus-card is-found is-${b.cat}">
          <div class="bonus-card-top"><span class="bonus-level">Дело № ${b.level}</span><span class="bonus-done">${UI.check} секрет открыт</span></div>
          <div class="bonus-card-main">
            <div class="bonus-portrait is-${b.cat} is-small">${art}</div>
            <div>
              <div class="bonus-cat-name">${catFull(b.cat)}</div>
              <h3 class="bonus-gift-title">${b.gift}</h3>
            </div>
          </div>
          <p class="bonus-hint">${UI.paw}<span>${b.hint}</span></p>
          <p class="bonus-story">${b.story}</p>
          <div class="bonus-gift is-compact"><span class="bonus-gift-ico">${iconSvg(b.icon)}</span><p>${b.giftText}</p></div>
          <div class="bonus-card-foot">${UI.paw} Подарок от создателя игры${L ? ' · ' + L.title : ''}</div>
        </article>`;
      }
      return `<article class="bonus-card is-locked is-${b.cat}">
        <div class="bonus-card-top"><span class="bonus-level">Дело № ${b.level}</span><span class="bonus-lock" aria-hidden="true">${UI.lock}</span></div>
        <div class="bonus-locked-art">${art}</div>
        <div class="bonus-cat-name">${catFull(b.cat)}</div>
        <h3 class="bonus-gift-title is-locked">Секрет не найден</h3>
        <p class="bonus-hint">${UI.paw}<span>${b.hint}</span></p>
        <div class="bonus-card-foot">${L ? `Дело № ${b.level} · ${L.title}` : ''}</div>
      </article>`;
    }).join('');

    const shown = Math.min(LIST_BATCH, LEVELS.length);
    const loreCards = LEVELS.slice(0, shown).map(loreCardHTML).join('');
    const verdictCards = LEVELS.slice(0, shown).map(verdictCardHTML).join('');
    const kuziaCards = LEVELS.slice(0, shown).map(kuziaCardHTML).join('');
    const bookCards = LEVELS.slice(0, shown).map(bookCardHTML).join('');
    const unlockedForCards = LEVELS.filter((L) => roomDone(L.id));
    const cardsShown = Math.min(LIST_BATCH, unlockedForCards.length);
    const cardTiles = unlockedForCards.slice(0, cardsShown).map(cardTileHTML).join('');
    const tabs = ARCHIVE_TABS.map((t) => {
      const on = t.id === active;
      return `<button class="archive-tab${on ? ' is-active' : ''}" type="button" role="tab" id="arch-tab-${t.id}" aria-selected="${on}" aria-controls="arch-panel-${t.id}" tabindex="${on ? '0' : '-1'}" data-action="archive-tab" data-tab="${t.id}">${t.label}</button>`;
    }).join('');
    const panel = (id, label, inner) => `<section class="archive-section archive-panel" id="arch-panel-${id}" role="tabpanel" aria-labelledby="arch-tab-${id}" aria-label="${label}"${active === id ? '' : ' hidden'}>${inner}</section>`;

    return `<div class="page page-archive">
      ${ambientHTML('archive')}
      <div class="archive">
        <div class="archive-head">
          <div>
            <p class="eyebrow" style="color:#8a6432">Дневник сыщика</p>
            <h1 class="archive-title">Записки о делах</h1>
            <p class="archive-lead">Десять разделов дневника: находки Кузи, 20 секретов Сеи и Фриды, выводы сыщика по книге, партии в «Кузины расследования», роман в 300 многостраничных рассказах, карточки дел, след дня, награды сыщика, личное досье и живой рейтинг. Переключайте вкладки — всё, что найдено, собрано и разгадано, остаётся под рукой.</p>
          </div>
          <div class="archive-stats">
            ${stats.map((s) => `<div class="archive-stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}
          </div>
        </div>
        <nav class="archive-tabs" role="tablist" aria-label="Разделы дневника">${tabs}</nav>
        ${panel('lore', 'Находки Кузи', `
          <div class="section-head"><h2>Находки Кузи</h2><p>Тайники, спрятанные в комнатах: ${secrets} из ${LEVELS.length} найдено</p></div>
          <div class="lore-grid" data-list="lore" data-shown="${shown}">${loreCards}</div>
          ${listMoreHTML('lore', shown)}`)}
        ${panel('secrets', 'Секреты Сеи и Фриды', `
          <div class="section-head"><h2>20 секретов Сеи и Фриды</h2><p>Рыжая Сея и чёрная Фрида из семьи Дьяченко спрятали 20 секретов с подсказками: ${bonusFound} из ${BONUSES.length} открыто</p></div>
          <div class="bonus-grid">${bonusCards}</div>`)}
        ${panel('verdict', 'Выводы сыщика', `
          <div class="section-head"><h2>Выводы сыщика</h2><p>Ответы по книге, которые закрыли дела: ${closed} из ${LEVELS.length} дел закрыто</p></div>
          <div class="verdict-list" data-list="verdict" data-shown="${shown}">${verdictCards}</div>
          ${listMoreHTML('verdict', shown)}`)}
        ${panel('kuzia', 'Кузины расследования', `
          <div class="section-head"><h2>Кузины расследования</h2><p>«Три в ряд» с бонусами Кузи и его рассказами: ${kuziaWinsCount()} из ${LEVELS.length} партий выиграно. Победа даёт +1 нюх Кузе и открывает вопрос по книге.</p></div>
          <div class="kuzia-story-grid" data-list="kuzia" data-shown="${shown}">${kuziaCards}</div>
          ${listMoreHTML('kuzia', shown)}`)}
        ${panel('book', 'Книга за 300 рассказов', `
          <div class="section-head"><h2>Книга за 300 рассказов</h2><p>Роман в 300 многостраничных рассказах — по 4 части каждый — открывается последовательно, по одному рассказу за каждое закрытое дело: ${closed} из ${LEVELS.length} открыто. На 300-м рассказе история заканчивается.</p></div>
          <div class="book-grid" data-list="book" data-shown="${shown}">${bookCards}</div>
          ${listMoreHTML('book', shown)}`)}
        ${panel('cards', 'Карточки дел', `
          <div class="section-head"><h2>Карточки дел</h2><p>Карточка персонажа или арт из Pinterest открывается после прохождения комнаты: ${cardsUnlocked()} из ${LEVELS.length} открыто. Нажмите на карточку, чтобы рассмотреть.</p></div>
          ${unlockedForCards.length
            ? `<div class="case-card-grid" data-list="cards" data-shown="${cardsShown}">${cardTiles}</div>${cardsMoreHTML(cardsShown, unlockedForCards.length)}`
            : `<div class="case-card-empty"><span class="case-card-empty-ico">${UI.lock}</span><p><b>Карточек пока нет.</b> Пройдите комнату первого дела — и карточка появится здесь.</p></div>`}`)}
        ${panel('daily', 'След дня', dailyPanelHTML())}
        ${panel('trophies', 'Награды сыщика', trophyPanelHTML())}
        ${panel('dossier', 'Досье сыщика', dossierPanelHTML())}
        ${panel('rating', 'Рейтинг сыщиков', `
          <div class="section-head"><h2>Рейтинг сыщиков</h2><p>Живая таблица Telegram-игроков: закрытые дела, звёзды и находки. Сводка хранится в защищённом serverless-хранилище (KV) и привязана к проверенному Telegram ID.</p></div>
          <div class="rating-board" data-rating>${ratingSkeletonHTML()}</div>`)}
        <div class="archive-reset">
          <p>Хотите пройти все дела заново?</p>
          <button class="link-btn" type="button" data-action="reset-progress">Сбросить прогресс</button>
        </div>
      </div>
      ${footerHTML(true)}
    </div>`;
  }

  /* ─────────────── Читалка: страница по размеру экрана ─────────────── */
  let bookView = null;
  let bookResizeTimer = 0;
  let bookFontsHooked = false;
  let bookSwipe = null;

  function bookFlow(story) {
    const out = [];
    story.pages.forEach((page) => {
      const list = Array.isArray(page) ? page : [String(page || '')];
      list.forEach((p) => { if (String(p || '').trim()) out.push(String(p)); });
    });
    return out;
  }

  function bookBlocksHTML(blocks) {
    return blocks.map((b) => `<p${b.cont ? ' class="is-cont"' : ''}>${b.text}</p>`).join('');
  }

  function paginateBook(flow, textEl) {
    const height = textEl.getBoundingClientRect().height;
    if (!(height > 0)) return [];
    const fits = () => textEl.scrollHeight <= height + 1;
    const pages = [];
    let cur = [];
    const flush = () => { if (cur.length) { pages.push(cur); cur = []; } };
    const blockOf = (pi, start, text, cont) => ({ pi, start, end: start + text.length, text, cont });
    for (let pi = 0; pi < flow.length; pi += 1) {
      let words = flow[pi].split(/\s+/).filter(Boolean);
      let offset = 0;
      let first = true;
      while (words.length) {
        const whole = blockOf(pi, offset, words.join(' '), !first);
        textEl.innerHTML = bookBlocksHTML(cur.concat([whole]));
        if (fits()) { cur.push(whole); break; }
        let lo = 1, hi = words.length, best = 0;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          const b = blockOf(pi, offset, words.slice(0, mid).join(' '), !first);
          textEl.innerHTML = bookBlocksHTML(cur.concat([b]));
          if (fits()) { best = mid; lo = mid + 1; } else { hi = mid - 1; }
        }
        if (best <= 0) {
          if (cur.length) { flush(); continue; }
          const one = words[0];
          cur.push(blockOf(pi, offset, one, !first));
          flush();
          offset += one.length + 1;
          words = words.slice(1);
          first = false;
          continue;
        }
        const piece = words.slice(0, best).join(' ');
        cur.push(blockOf(pi, offset, piece, !first));
        flush();
        offset += piece.length + 1;
        words = words.slice(best);
        first = false;
      }
    }
    flush();
    return pages;
  }

  function bookReaderHTML(level, story) {
    const partShort = String(PARTS[level.part] || 'Часть').split(' · ')[0];
    return `<div class="page page-book">
      ${ambientHTML('book')}
      <div class="book-reader">
        <div class="book-reader-bar">
          <a class="book-reader-back" href="#archive/book">${UI.arrowLeft}<span>${UI.book} К книге</span></a>
          <span class="book-reader-count">Рассказ ${level.id} из ${LEVELS.length} · ${partWord(story.pageCount)}</span>
        </div>
        <article class="book-reader-card" aria-labelledby="book-reader-title">
          <div class="book-reader-top"><span>${partShort}${level.id === LEVELS.length ? ' · Финал' : ''}</span><span class="book-reader-place">Страница 1</span></div>
          <h1 class="book-reader-title" id="book-reader-title">${story.title}</h1>
          <div class="book-reader-case">${UI.book} Дело № ${level.id} · ${level.title}</div>
          <div class="book-reader-text"></div>
          <nav class="book-reader-pager" aria-label="Страницы рассказа">
            <a class="btn btn-ghost btn-sm book-nav-btn" rel="prev" href="#archive/book">${UI.arrowLeft} К книге</a>
            <span class="book-reader-pos" aria-live="polite">1 / 1</span>
            <a class="btn btn-primary btn-sm book-nav-btn" rel="next" href="#archive/book">К книге ${UI.arrowRight}</a>
          </nav>
        </article>
      </div>
    </div>`;
  }

  function paintBookPage() {
    if (!bookView) return;
    const { level, pages, page } = bookView;
    const total = pages.length;
    const textEl = document.querySelector('.book-reader-text');
    const pagerEl = document.querySelector('.book-reader-pager');
    const placeEl = document.querySelector('.book-reader-place');
    if (!textEl || !pagerEl) return;
    const blocks = pages[page] || [];
    textEl.innerHTML = bookBlocksHTML(blocks);
    textEl.scrollTop = 0;
    if (placeEl) placeEl.textContent = `Страница ${page + 1} из ${total}`;
    const prev = page > 0
      ? `<a class="btn btn-ghost btn-sm book-nav-btn" rel="prev" href="#book/${level.id}/${page}">${UI.arrowLeft} Назад</a>`
      : `<a class="btn btn-ghost btn-sm book-nav-btn" href="#archive/book">${UI.arrowLeft} К книге</a>`;
    const next = page < total - 1
      ? `<a class="btn btn-primary btn-sm book-nav-btn" rel="next" href="#book/${level.id}/${page + 2}">Дальше ${UI.arrowRight}</a>`
      : `<a class="btn btn-primary btn-sm book-nav-btn" href="#archive/book">К книге ${UI.arrowRight}</a>`;
    pagerEl.innerHTML = `${prev}<span class="book-reader-pos" aria-live="polite">${page + 1} / ${total}</span>${next}`;
  }

  function findBookPage(pages, anchor) {
    if (!anchor) return -1;
    for (let p = 0; p < pages.length; p += 1) {
      for (const b of pages[p]) {
        if (b.pi === anchor.pi && anchor.start >= b.start && anchor.start < b.end) return p;
      }
    }
    return -1;
  }

  function setupBookReader(level, story, wantedPage, anchor) {
    const textEl = document.querySelector('.book-reader-text');
    if (!textEl) { bookView = null; return; }
    textEl.innerHTML = '';
    const flow = bookFlow(story);
    let pages = paginateBook(flow, textEl);
    if (!pages.length) pages = [[{ pi: 0, start: 0, end: (flow[0] || '').length, text: flow[0] || '', cont: false }]];
    let idx = anchor ? findBookPage(pages, anchor) : -1;
    if (idx < 0) idx = Math.max(0, Math.min(pages.length - 1, (wantedPage || 1) - 1));
    bookView = { level, story, pages, page: idx };
    paintBookPage();
    // if the painted pager changed available height, repaginate once keeping the same text position
    if (textEl.scrollHeight > textEl.clientHeight + 1) {
      const first = (pages[idx] || [])[0];
      const keep = first ? { pi: first.pi, start: first.start } : null;
      textEl.innerHTML = '';
      pages = paginateBook(flow, textEl);
      if (!pages.length) pages = [[{ pi: 0, start: 0, end: (flow[0] || '').length, text: flow[0] || '', cont: false }]];
      idx = keep ? findBookPage(pages, keep) : -1;
      if (idx < 0) idx = Math.max(0, Math.min(pages.length - 1, (wantedPage || 1) - 1));
      bookView = { level, story, pages, page: idx };
      paintBookPage();
    }
    const canon = `#book/${level.id}/${idx + 1}`;
    if (location.hash !== canon) history.replaceState(null, '', canon);
    currentRoute = { name: 'book', id: level.id, page: idx + 1 };
    if (!bookFontsHooked && document.fonts && document.fonts.ready) {
      bookFontsHooked = true;
      document.fonts.ready.then(() => {
        if (bookView && currentRoute.name === 'book') relayoutBook();
      }).catch(() => {});
    }
  }

  function relayoutBook() {
    if (!bookView || currentRoute.name !== 'book') return;
    const page = bookView.pages[bookView.page] || [];
    const first = page[0];
    const anchor = first ? { pi: first.pi, start: first.start } : null;
    setupBookReader(bookView.level, bookView.story, bookView.page + 1, anchor);
  }

  function scheduleBookRelayout() {
    if (!bookView || currentRoute.name !== 'book') return;
    clearTimeout(bookResizeTimer);
    bookResizeTimer = setTimeout(() => { bookResizeTimer = 0; relayoutBook(); }, 110);
  }

  function bookTurn(delta) {
    if (!bookView || currentRoute.name !== 'book' || modal) return;
    const next = bookView.page + delta;
    if (next < 0 || next >= bookView.pages.length) return;
    location.hash = `#book/${bookView.level.id}/${next + 1}`;
  }

  function onBookPointerDown(e) {
    if (currentRoute.name !== 'book' || !bookView || modal) return;
    if (e.isPrimary === false) return;
    if (e.target && e.target.closest && e.target.closest('a,button,input,textarea,select')) return;
    bookSwipe = { x: e.clientX, y: e.clientY, id: e.pointerId, t: Date.now() };
  }

  function onBookPointerUp(e) {
    if (!bookSwipe || e.pointerId !== bookSwipe.id) return;
    const s = bookSwipe;
    bookSwipe = null;
    if (currentRoute.name !== 'book' || !bookView) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    const dt = Date.now() - s.t;
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.25 || dt > 900) return;
    bookTurn(dx < 0 ? 1 : -1);
  }

  function cleanupBook() {
    clearTimeout(bookResizeTimer);
    bookResizeTimer = 0;
    bookSwipe = null;
    bookView = null;
  }

  function centerActiveArchiveTab() {
    const activeTab = document.querySelector('.archive-tab.is-active');
    const tabNav = activeTab && activeTab.parentElement;
    if (!tabNav || tabNav.scrollWidth <= tabNav.clientWidth + 1) return;
    const nl = tabNav.getBoundingClientRect().left;
    const bl = activeTab.getBoundingClientRect().left;
    tabNav.scrollLeft += (bl - nl) - (tabNav.clientWidth - activeTab.offsetWidth) / 2;
  }

  function scrollToQuestsCard() {
    const main = document.getElementById('main');
    const card = document.querySelector('#arch-panel-dossier .quests-card');
    if (!main || !card || card.offsetParent === null) return;
    const top = card.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop;
    const max = Math.max(0, main.scrollHeight - main.clientHeight);
    main.scrollTop = Math.max(0, Math.min(max, top - 12));
  }

  function openArchiveTab(tab) {
    if (!ARCHIVE_TABS.some((t) => t.id === tab)) return;
    const main = document.getElementById('main');
    if (!main) return;
    $$('.archive-tab').forEach((btn) => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
    });
    ARCHIVE_TABS.forEach((t) => {
      const p = document.getElementById(`arch-panel-${t.id}`);
      if (p) p.hidden = t.id !== tab;
    });
    centerActiveArchiveTab();
    currentRoute = { name: 'archive', tab };
    const hash = tab === 'lore' ? '#archive' : `#archive/${tab}`;
    if (location.hash !== hash) history.replaceState(null, '', hash);
    main.scrollTop = 0;
    window.scrollTo(0, 0);
    setupLists();
    if (tab === 'daily') loadDailyRemote(false);
    if (tab === 'dossier') loadDossierRemote(false);
  }

  /* ─────────────── Ленивая подгрузка списков дел и дневника ─────────────── */

  function listCardHTML(kind, L) {
    if (kind === 'cases') return dossierHTML(L);
    if (kind === 'lore') return loreCardHTML(L);
    if (kind === 'kuzia') return kuziaCardHTML(L);
    if (kind === 'book') return bookCardHTML(L);
    if (kind === 'cards') return cardTileHTML(L);
    return verdictCardHTML(L);
  }

  function cleanupLists() {
    if (listObs) {
      try { listObs.disconnect(); } catch (err) { /* ignore */ }
      listObs = null;
    }
  }

  function listPool(kind) {
    if (kind === 'cases') return casesPool();
    if (kind === 'cards') return LEVELS.filter((L) => roomDone(L.id));
    return LEVELS;
  }

  function loadMoreList(kind) {
    const list = kind ? document.querySelector(`[data-list="${kind}"]`) : null;
    if (!list || !LEVELS.length) return false;
    const pool = listPool(kind);
    const start = Number(list.dataset.shown) || 0;
    if (start >= pool.length) return false;
    const end = Math.min(pool.length, start + LIST_BATCH);
    let html = '';
    for (let i = start; i < end; i += 1) html += listCardHTML(kind, pool[i]);
    list.insertAdjacentHTML('beforeend', html);
    list.dataset.shown = String(end);
    const more = document.querySelector(`[data-more="${kind}"]`);
    if (more) {
      const done = end >= pool.length;
      const count = more.querySelector('span');
      if (count) count.textContent = `Показано ${end} из ${pool.length}`;
      if (done) {
        more.classList.add('is-done');
        const btn = more.querySelector('button');
        if (btn) btn.remove();
        if (listObs) { try { listObs.unobserve(more); } catch (err) { /* ignore */ } }
      }
    }
    return end < pool.length;
  }

  function setupLists() {
    cleanupLists();
    loadRating();
    const moreEls = $$('[data-more]');
    if (!moreEls.length || typeof IntersectionObserver !== 'function') return;
    const root = document.getElementById('main');
    if (!root) return;
    listObs = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const more = entry.target;
        if (!loadMoreList(more.dataset.more) && listObs) {
          try { listObs.unobserve(more); } catch (err) { /* ignore */ }
        }
      }
    }, { root, rootMargin: '900px 0px' });
    moreEls.forEach((el) => listObs.observe(el));
  }

  /* ─────────────── Разметка: игровой экран ─────────────── */

  function itemMarkup(item, placed) {
    const mods = (Number(item.y) < 25 ? ' is-label-below' : '') + (Number(item.x) < 16 ? ' is-label-left' : Number(item.x) > 84 ? ' is-label-right' : '');
    return `<button class="item${placed ? ' is-placed' : ''}" type="button" data-id="${item.id}" data-z="${item.z || 2}" style="--x:${item.x}%;--y:${item.y}%;--r:${item.r || 0}deg;--s:${item.s || 1};--z:${item.z || 2}" aria-label="${item.name}" title="${item.name}" aria-pressed="false" draggable="false"${placed ? ' tabindex="-1" aria-hidden="true"' : ''}>${iconSvg(item.icon)}<span class="item-label${mods}" aria-hidden="true">${item.name}</span></button>`;
  }

  function finalPlacedCount(attempt) {
    if (!attempt || !Array.isArray(attempt.placed)) return 0;
    const assign = attempt.assign || {};
    return attempt.placed.filter((id) => assign[id] !== 'bonus').length;
  }

  function boxSlotsData(cat, room, attempt, doneMode) {
    const wild = !!cat.wildcard;
    const slots = [];
    if (wild) {
      const total = cat.capacity || 5;
      const placed = attempt && Array.isArray(attempt.placed) ? attempt.placed : [];
      const assign = (attempt && attempt.assign) || {};
      const ids = doneMode ? [] : placed.filter((id) => assign[id] === 'bonus');
      const items = ids.slice().reverse().map((id) => room.items.find((it) => it.id === id)).filter(Boolean).slice(0, total);
      for (let i = 0; i < total; i += 1) {
        const it = items[i];
        slots.push(it ? { item: it, filled: true, wild: true } : { filled: false, wild: true });
      }
      return { wild: true, count: ids.length, total, done: false, slots };
    }
    const catItems = room.items.filter((it) => it.cat === cat.id);
    const total = catItems.length;
    const placed = attempt && Array.isArray(attempt.placed) ? attempt.placed : [];
    const assign = (attempt && attempt.assign) || {};
    const placedIds = doneMode ? catItems.map((it) => it.id) : placed.filter((id) => assign[id] === cat.id);
    const placedSet = new Set(placedIds);
    const count = catItems.filter((it) => placedSet.has(it.id)).length;
    const done = total > 0 && count === total;
    const shown = [];
    if (doneMode) {
      shown.push(...catItems.slice(0, 4));
    } else {
      placedIds.slice().reverse().forEach((id) => {
        if (shown.length >= 4) return;
        const it = catItems.find((x) => x.id === id);
        if (it) shown.push(it);
      });
    }
    const ghosts = doneMode ? [] : catItems.filter((it) => !placedSet.has(it.id));
    for (let i = 0; i < 4; i += 1) {
      if (shown[i]) slots.push({ item: shown[i], filled: true });
      else if (!done && ghosts[i - shown.length]) slots.push({ item: ghosts[i - shown.length], filled: false, ghost: true });
      else slots.push({ filled: false });
    }
    return { wild: false, count, total, done, slots };
  }

  function boxSlotsHTML(state) {
    return state.slots.map((s) => {
      if (s.wild) {
        if (s.filled) {
          return `<button class="slot is-filled slot-wild" type="button" data-slot="${s.item.id}" data-wild-item="${s.item.id}" aria-pressed="false" aria-label="${s.item.name} в коробке «Любые 5 вещей». Нажмите, чтобы выбрать предмет" title="${s.item.name}">${iconSvg(s.item.icon)}</button>`;
        }
        return `<span class="slot slot-empty-wild" aria-hidden="true"><span class="slot-ghost slot-ghost-wild">${UI.paw}</span></span>`;
      }
      if (s.filled) return `<span class="slot is-filled" data-slot="${s.item.id}" title="${s.item.name}">${iconSvg(s.item.icon)}</span>`;
      if (s.ghost) return `<span class="slot slot-ghost-wrap"><span class="slot-ghost">${iconSvg(s.item.icon)}</span></span>`;
      return '<span class="slot"></span>';
    }).join('');
  }

  function boxMarkup(cat, room, placedSet, attempt, doneMode) {
    const st = boxSlotsData(cat, room, attempt, doneMode);
    const slots = boxSlotsHTML(st);
    if (st.wild) {
      return `<div class="box is-wild" data-cat="${cat.id}" data-capacity="${st.total}" data-wild="true" style="--c:${cat.color};--soft:${cat.soft}" role="group" aria-label="Коробка «${cat.name}»: ${st.count} из ${st.total}">
      <button class="box-head box-head-btn" type="button" data-wild-head="true"><span class="box-dot"></span><span class="box-name">${cat.name}</span><span class="box-count">${st.count}/${st.total}</span></button>
      <span class="box-slots is-five">${slots}</span>
    </div>`;
    }
    return `<button class="box${st.done ? ' is-done' : ''}" type="button" data-cat="${cat.id}" data-capacity="${st.total}" style="--c:${cat.color};--soft:${cat.soft}" aria-label="Коробка «${cat.name}»: ${st.count} из ${st.total}">
      <span class="box-head"><span class="box-dot"></span><span class="box-name">${cat.name}</span><span class="box-count">${st.count}/${st.total}</span>${svgClass(UI.check, 'box-check')}</span>
      <span class="box-slots">${slots}</span>
    </button>`;
  }

  function activeFootHTML(attempt, level) {
    const max = diffCfg().hints;
    const left = Math.max(0, max - attempt.hints);
    const lamps = Array.from({ length: max }, (_, i) => `<span class="lamp${i < left ? '' : ' is-off'}"></span>`).join('');
    const sniff = sniffState(level.id, Date.now());
    const empty = sniff.charges <= 0;
    const sniffAria = empty
      ? `Кузя отдыхает: сможет понюхать через ${fmtWait(sniff.nextAt - Date.now())}`
      : `Кузя, понюхай: осталось ${sniff.charges} из ${SNIFF_MAX}, подсветит один предмет`;
    return `<button class="hint-btn" type="button" data-action="hint" ${left === 0 ? 'disabled' : ''} title="${left === 0 ? 'Подсказки на эту попытку закончились' : 'Подсветить один из оставшихся предметов'}">
      ${svgClass(UI.hint, 'hint-ico')}
      <span class="hint-label">${left === 0 ? 'Подсказки исчерпаны' : 'Подсказка'}</span>
      <span class="hint-lamps" aria-hidden="true">${lamps}</span>
    </button>
    <button class="cat-helper${empty ? ' is-empty' : ''}${sniff.charges === 1 ? ' is-low' : ''}" type="button" data-action="sniff" aria-label="${sniffAria}">
      ${CAT_AVATAR}
      <span class="cat-helper-text"><b id="sniff-title">${sniffTitle(sniff)}</b><small id="sniff-note">${sniffSub(sniff)}</small></span>
    </button>`;
  }

  function doneFootHTML(result, level) {
    const won = !!(level && kuziaWon(level.id));
    const ny = !!(level && isNy(level));
    let primary;
    if (ny) {
      const done = isClosed(level.id);
      if (done) primary = `<button class="btn btn-primary" type="button" data-action="open-completion">${UI.book} Итоги дела</button>`;
      else if (won) primary = `<a class="btn btn-primary" href="#newyear/${level.n}/memory">${UI.paw} Мемори Сеи и Фриды</a>`;
      else primary = `<a class="btn btn-primary" href="#newyear/${level.n}/kuzia">${UI.paw} Играть в «Три в ряд»</a>`;
    } else if (result.deduction.correct) primary = `<button class="btn btn-primary" type="button" data-action="open-completion">${UI.book} Итоги дела</button>`;
    else if (won) primary = `<button class="btn btn-primary" type="button" data-action="open-book-quiz" data-level="${level.id}">${UI.book} Ответить по книге</button>`;
    else primary = `<a class="btn btn-primary" href="#kuzia/${level.id}">${UI.paw} Играть в «Три в ряд»</a>`;
    return `<div class="tray-done-actions">
      ${primary}
      <button class="btn btn-ghost" type="button" data-action="replay" data-level="${level ? level.id : ''}">${UI.replay} Переиграть</button>
    </div>`;
  }

  function playNote(L, mode, attempt, result) {
    const total = roomFor(L).items.length;
    if (mode === 'done') {
      if (isNy(L)) {
        if (result && result.done) return `Новогоднее дело закрыто · ${result.stars || 1} из 3`;
        if (kuziaWon(L.id)) return 'Остался «Мемори Сеи и Фриды»';
        return 'Комната убрана · дальше «Три в ряд»';
      }
      if (result && result.deduction.correct) return `Дело закрыто · ${result.stars} из 3`;
      if (kuziaWon(L.id)) return 'Остался вопрос по книге';
      return 'Комната убрана · дальше «Три в ряд»';
    }
    if (!attempt) return isNy(L) ? 'Новое новогоднее дело' : 'Новое дело';
    if (result && (isNy(L) ? result.done : result.deduction.correct)) return 'Переигровка дела';
    const doneCount = finalPlacedCount(attempt);
    if (doneCount > 0) return `В работе · ${doneCount} из ${total}`;
    return isNy(L) ? 'Новое новогоднее дело' : 'Новое дело';
  }

  function kuziaLinkHTML(level, unlocked) {
    const href = isNy(level) ? `#newyear/${level.n}/kuzia` : `#kuzia/${level.id}`;
    return unlocked
      ? `<a class="kuzia-link" href="${href}" aria-label="Играть в «Кузины расследования» — три в ряд">${UI.paw}<span>Кузя</span></a>`
      : `<button class="kuzia-link is-locked" type="button" data-action="kuzia-locked" aria-label="Кузя откроется после уборки комнаты" title="Сначала наведите порядок в комнате">${UI.lock}<span>Кузя</span></button>`;
  }

  function playHTML(level, mode, attempt, result) {
    const ny = isNy(level);
    const roomArt = ROOMS[level.room] || { bg: '', clutter: '', tidy: '' };
    const room = roomFor(level);
    if (attempt) reconcileAttempt(level, attempt, room);
    const done = mode === 'done';
    const placedSet = new Set(done ? room.items.map((it) => it.id) : (attempt ? attempt.placed : []));
    const placedCount = done ? room.items.length : finalPlacedCount(attempt);
    const totalItems = room.items.length;
    const helperRaw = done ? level.cleanHelper : level.helper;
    const helperText = helperRaw.replace(/\b16\b/g, String(totalItems));
    const bag = bagOf(level);
    const secretFound = !!bag.secrets[level.id];
    const bonus = ny ? null : (BONUS_BY_LEVEL.get(level.id) || null);
    const bonusFound = !!(bonus && state.bonuses[bonus.level]);
    const partShort = String(PARTS[level.part] || 'Часть').split(' · ')[0];
    const kicker = ny ? `Новогодняя игра · Дело № ${level.n} из ${NY_LEVELS.length}` : `${partShort} · Дело № ${level.id}`;
    const backLink = ny
      ? `<a class="back-link" href="#newyear">${UI.arrowLeft} Новогодние дела</a>`
      : `<a class="back-link" href="#cases">${UI.arrowLeft} Все дела</a>`;
    const kuziaLink = kuziaLinkHTML(level, done || !!result);

    const toolbar = done
      ? `<div class="pill is-done" id="pill">${UI.check} Комната убрана</div>`
      : `<div class="pill" id="pill">Разобрано <b>${placedCount}</b> из ${totalItems}</div>`;

    return `<div class="page page-play${ny ? ' page-nyplay' : ''}">
      ${ambientHTML(ny ? 'newyear' : 'play')}
      <div class="play">
        <div class="play-top">
          ${backLink}
          <div class="play-title-wrap">
            <div class="play-kicker">${kicker}</div>
            <h1 class="play-title">${level.title}</h1>
          </div>
          ${kuziaLink}
          <div class="play-progress-note">${starSvg(true)} ${playNote(level, mode, attempt, result)}</div>
        </div>
        <div class="play-grid">
          <div class="stage-col">
            <div class="stage${done ? ' is-clean' : ''}" data-id="${level.id}" data-diff="${room.difficulty}" data-count="${totalItems}">
              <div class="room-layer room-bg">${roomArt.bg}</div>
              <div class="room-layer room-clutter">${roomArt.clutter}</div>
              <div class="room-layer room-tidy">${roomArt.tidy}</div>
              <div class="room-fx" aria-hidden="true"><span class="room-glow"></span><span class="room-aura ra1"></span><span class="room-aura ra2"></span><span class="room-halo"></span><span class="room-fog rf1"></span><span class="room-fog rf2"></span>${MOTES.map(([x, y, d, du], i) => `<span class="mote${i % 3 === 0 ? ' is-big' : ''}" style="left:${x}%;top:${y}%;--d:-${d}s;--du:${du}s"></span>`).join('')}${Array.from({ length: 9 }, (_, i) => `<span class="room-star" style="left:${(i * 43 + 9) % 94}%;top:${(i * 31 + 13) % 88}%;--d:-${(i * 1.3).toFixed(1)}s;--du:${(2.8 + (i % 4) * .7).toFixed(1)}s;--s:${7 + (i % 3) * 3}px"></span>`).join('')}</div>
              <div class="items-layer">${room.items.map((it) => itemMarkup(it, placedSet.has(it.id))).join('')}</div>
              <button class="secret${secretFound ? ' is-found' : ''}" type="button" data-action="secret" style="--x:${level.secret.x}%;--y:${level.secret.y}%" aria-label="${secretFound ? 'Тайник Кузи уже найден' : 'Тайник Кузи: мерцающая звёздочка'}"${secretFound ? ' disabled tabindex="-1"' : ''}>${UI.sparkle}</button>
              ${bonus ? `<button class="cat-bonus is-${bonus.cat}${bonusFound ? ' is-found' : ''}" type="button" data-action="bonus" style="--x:${bonus.x}%;--y:${bonus.y}%" aria-label="${bonusFound ? `Подарок от ${catName(bonus.cat)} уже найден: ${bonus.gift}` : `Кошачий след: ${bonus.hint}`}" title="${bonusFound ? 'Открыть подарок и историю' : bonus.hint}">${UI.paw}</button>` : ''}
              <div class="stage-progress" aria-hidden="true"><i id="stage-progress-fill" style="transform:scaleX(${done ? 1 : placedCount / totalItems})"></i></div>
              <div class="stage-toolbar">${toolbar}</div>
              <div class="combo-pop" id="combo-pop" aria-hidden="true"></div>
              <div class="stage-tip" id="stage-tip" role="status" aria-live="polite">${svgClass(CAT_AVATAR, 'tip-ico')}<span id="tip-text"></span></div>
            </div>
          </div>
          <aside class="tray-col" aria-label="Коробки и заметка сыщика">
            <div class="case-note">
              <div class="note-label">${UI.search}<span>Заметка сыщика</span></div>
              <p class="note-text" id="helper-text">${helperText}</p>
              <div class="note-quote">«${level.note}»</div>
            </div>
            <div class="boxes${room.wildcard ? ' has-wild' : ''}" role="group" aria-label="Коробки для предметов">
              ${room.categories.map((cat) => boxMarkup(cat, room, placedSet, attempt, done)).join('')}
            </div>
            <div class="tray-foot" id="tray-foot">${done ? doneFootHTML(result, level) : activeFootHTML(attempt, level)}</div>
          </aside>
        </div>
      </div>
    </div>`;
  }

  /* ─────────────── Игровой процесс ─────────────── */

  function sizeStage(stage) {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    const factor = w < 560 ? 0.112 : 0.072;
    const iw = Math.max(w < 560 ? 30 : 42, Math.min(w * factor, h * 0.145)) * diffCfg().item;
    stage.style.setProperty('--iw', iw.toFixed(1) + 'px');
    if (play && play.stage === stage) refreshBlocked();
  }

  function cleanupPlay() {
    if (drag) {
      if (drag.ghost) drag.ghost.remove();
      if (drag.itemEl) drag.itemEl.classList.remove('is-dragging', 'is-pressed');
      if (drag.over) drag.over.classList.remove('is-over');
      drag = null;
    }
    if (play) {
      ['hintTimer', 'sniffTimer', 'tipTimer', 'completionTimer', 'firstTipTimer', 'autoTimer', 'comboTimer', 'labelTimer'].forEach((k) => clearTimeout(play[k]));
      if (play.sniffTicker) clearInterval(play.sniffTicker);
      if (play.ro) { try { play.ro.disconnect(); } catch (err) { /* ignore */ } }
      if (play.onResize) window.removeEventListener('resize', play.onResize);
    }
    play = null;
    selectedId = null;
    selectedWildId = null;
  }

  function setupPlay(level) {
    selectedId = null;
    selectedWildId = null;
    const stage = $('.stage');
    if (!stage) return;
    const bag = bagOf(level);
    if (level && !bag.attempts[level.id] && !bag.results[level.id]) sfx.start();

    const room = roomFor(level);
    let attempt = bag.attempts[level.id] || null;
    let result = bag.results[level.id] || null;
    if (attempt) reconcileAttempt(level, attempt, room);
    const mode = attempt ? 'active' : 'done';
    const itemEls = new Map();
    $$('.item', stage).forEach((el) => itemEls.set(el.dataset.id, el));

    play = {
      L: level,
      room,
      stage,
      mode,
      attempt,
      result,
      itemEls,
      itemById: new Map(room.items.map((it) => [it.id, it])),
      catById: new Map(room.categories.map((c) => [c.id, c])),
      catItems: new Map(room.categories.map((c) => [c.id, room.items.filter((it) => it.cat === c.id)])),
      blockers: new Map(), labeledId: null,
      hintTimer: 0, sniffTimer: 0, tipTimer: 0, completionTimer: 0, firstTipTimer: 0, autoTimer: 0, comboTimer: 0, sniffTicker: 0, labelTimer: 0,
      combo: 0, lastPlaceAt: 0,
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
      if (finalPlacedCount(attempt) >= room.items.length) { finishRoom(level); return; }
      play.sniffTicker = setInterval(updateSniffUI, 1000);
      if (attempt.placed.length === 0 && attempt.errors === 0 && attempt.hints === 0 && !attempt.kuzia) {
        const bonus = BONUS_BY_LEVEL.get(level.id);
        const startTip = bonus && !state.bonuses[bonus.level]
          ? `След ${catGen(bonus.cat)}: ${bonus.hint}`
          : 'Нажмите на предмет, затем на его коробку.';
        play.firstTipTimer = setTimeout(() => {
          if (play && play.stage === stage && play.mode === 'active' && !modal) {
            showTip(startTip);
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
    if (ms > 0) play.tipTimer = setTimeout(() => { if (tip.isConnected) tip.classList.remove('is-show'); }, ms);
  }

  function updatePillUI() {
    if (!play || play.mode !== 'active') return;
    const a = play.attempt;
    const pill = document.getElementById('pill');
    const total = play.room.items.length;
    const doneCount = finalPlacedCount(a);
    if (pill && !pill.classList.contains('is-done')) pill.innerHTML = `Разобрано <b>${doneCount}</b> из ${total}`;
    const fill = document.getElementById('stage-progress-fill');
    if (fill) fill.style.transform = `scaleX(${Math.min(1, doneCount / Math.max(1, total))})`;
  }

  function renderTrayFoot() {
    if (!play) return;
    const foot = document.getElementById('tray-foot');
    if (!foot) return;
    foot.innerHTML = play.mode === 'done' ? doneFootHTML(play.result, play.L) : activeFootHTML(play.attempt, play.L);
  }

  function updateSniffUI() {
    if (!play || play.mode !== 'active') return;
    const btn = document.querySelector('.cat-helper');
    if (!btn) return;
    const st = sniffState(play.L.id, Date.now());
    if (st.grew) save();
    const empty = st.charges <= 0;
    btn.classList.toggle('is-empty', empty);
    btn.classList.toggle('is-low', st.charges === 1);
    const title = btn.querySelector('#sniff-title');
    const note = btn.querySelector('#sniff-note');
    const titleText = sniffTitle(st);
    const noteText = sniffSub(st);
    if (title && title.textContent !== titleText) title.textContent = titleText;
    if (note && note.textContent !== noteText) note.textContent = noteText;
    const aria = empty
      ? `Кузя отдыхает: сможет понюхать через ${fmtWait(st.nextAt - Date.now())}`
      : `Кузя, понюхай: осталось ${st.charges} из ${SNIFF_MAX}, подсветит один предмет`;
    if (btn.getAttribute('aria-label') !== aria) btn.setAttribute('aria-label', aria);
  }

  function refreshBlocked() {
    if (!play || play.mode !== 'active') return;
    const stage = play.stage;
    const stageW = stage.clientWidth || 1;
    const stageH = stage.clientHeight || 1;
    const iw = parseFloat(stage.style.getPropertyValue('--iw')) || 48;
    const live = [];
    play.itemEls.forEach((el, id) => {
      if (el.classList.contains('is-placed')) return;
      const it = play.itemById.get(id);
      if (!it) return;
      const w = iw * (Number(it.s) || 1) * 1.24;
      const cx = stageW * (Number(it.x) || 0) / 100;
      const cy = stageH * (Number(it.y) || 0) / 100;
      live.push({ id, z: Number(it.z) || 0, l: cx - w / 2, r: cx + w / 2, t: cy - w / 2, b: cy + w / 2, area: w * w });
    });
    const blockers = new Map();
    live.forEach((a) => {
      const under = [];
      live.forEach((b) => {
        if (a === b || b.z <= a.z) return;
        const ox = Math.min(a.r, b.r) - Math.max(a.l, b.l);
        const oy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
        if (ox <= 0 || oy <= 0) return;
        if (ox * oy >= Math.min(a.area, b.area) * 0.14) under.push(b.id);
      });
      if (under.length) blockers.set(a.id, under);
    });
    play.blockers = blockers;
    live.forEach((a) => {
      const el = play.itemEls.get(a.id);
      if (!el) return;
      const under = blockers.get(a.id);
      const covered = !!(under && under.length);
      el.classList.toggle('is-covered', covered);
      if (covered) {
        el.setAttribute('aria-disabled', 'true');
        el.dataset.blockedBy = under.join(',');
      } else {
        el.removeAttribute('aria-disabled');
        delete el.dataset.blockedBy;
      }
    });
  }

  function showItemLabel(id) {
    if (!play) return;
    const el = play.itemEls.get(id);
    if (!el || !play.itemById.has(id)) return;
    if (play.labeledId && play.labeledId !== id) {
      const prev = play.itemEls.get(play.labeledId);
      if (prev) prev.classList.remove('is-labeled');
    }
    el.classList.add('is-labeled');
    play.labeledId = id;
    clearTimeout(play.labelTimer);
    play.labelTimer = setTimeout(() => {
      if (!play) return;
      if (el.isConnected) el.classList.remove('is-labeled');
      if (play.labeledId === id) play.labeledId = null;
    }, 1700);
  }

  function blockedTip(el) {
    if (!play || !el) return;
    const id = el.dataset.id;
    const under = (play.blockers && play.blockers.get(id)) || [];
    if (!under.length) return;
    const top = under.map((bid) => play.itemById.get(bid)).filter(Boolean).sort((a, b) => (Number(b.z) || 0) - (Number(a.z) || 0))[0];
    const item = play.itemById.get(id);
    if (!item || !top) return;
    const extra = under.length > 1 ? ` и ещё ${under.length - 1} ${pluralWord(under.length - 1, 'предмет', 'предмета', 'предметов')}` : '';
    showTip(`<b>${item.name}</b> лежит под «${top.name}»${extra}. Сначала уберите верхний предмет.`);
  }

  function deselect() {
    if (!play) { selectedId = null; selectedWildId = null; return; }
    const hadWild = !!selectedWildId;
    if (selectedId) {
      const el = play.itemEls.get(selectedId);
      if (el) { el.classList.remove('is-selected'); el.setAttribute('aria-pressed', 'false'); }
    }
    if (selectedWildId) {
      const wel = document.querySelector(`[data-wild-item="${selectedWildId}"]`);
      if (wel) { wel.classList.remove('is-selected'); wel.setAttribute('aria-pressed', 'false'); }
    }
    selectedId = null;
    selectedWildId = null;
    if (hadWild) {
      clearTimeout(play.tipTimer);
      const tip = document.getElementById('stage-tip');
      if (tip) tip.classList.remove('is-show');
    }
  }

  function toggleWildSelection(id) {
    if (!play || play.mode !== 'active') return;
    const a = play.attempt;
    if (!a.placed.includes(id) || !a.assign || a.assign[id] !== 'bonus') return;
    const item = play.itemById.get(id);
    if (!item) return;
    if (selectedWildId === id) { deselect(); return; }
    deselect();
    selectedWildId = id;
    const el = document.querySelector(`[data-wild-item="${id}"]`);
    if (el) { el.classList.add('is-selected'); el.setAttribute('aria-pressed', 'true'); }
    sfx.select();
    const right = play.catById.get(item.cat);
    const boxName = right ? right.name : '';
    setHelper(`«${item.name}» лежит в коробке «Любые 5 вещей». Нажмите на коробку «${boxName}» или перетащите предмет — там его место.`);
    showTip(`<b>${item.name}</b> — из «${boxName}». Нажмите на его коробку или перетащите.`, 0);
  }

  function toggleSelection(id) {
    if (!play || play.mode !== 'active') return;
    const el = play.itemEls.get(id);
    if (!el || el.classList.contains('is-placed')) return;
    showItemLabel(id);
    const under = play.blockers && play.blockers.get(id);
    if (under && under.length) {
      if (selectedId) deselect();
      blockedTip(el);
      return;
    }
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

  function accessibleUnplacedEls() {
    const all = unplacedEls();
    if (!play) return all;
    const top = all.filter((el) => !((play.blockers && play.blockers.get(el.dataset.id)) || []).length);
    return top.length ? top : all;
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
    const hintsMax = diffCfg().hints;
    if (a.hints >= hintsMax) return;
    const pool = accessibleUnplacedEls();
    if (!pool.length) return;
    const fresh = pool.filter((el) => !el.classList.contains('is-sniffed'));
    const list = fresh.length ? fresh : pool;
    const target = pick(list);
    a.hints = Math.min(hintsMax, a.hints + 1);
    save();
    if (selectedId === target.dataset.id) deselect();
    markItemHint(target, 'is-hinted', 5200);
    stageScan(false);
    const item = play.itemById.get(target.dataset.id);
    setHelper(`Подсказка: ${item.name.toLowerCase()} — в комнате, обведён тёплым пунктиром.`);
    showTip(`<b>Подсказка:</b> ${item.name} — ищите тёплое свечение.`);
    sfx.hint();
    renderTrayFoot();
  }

  function useSniff() {
    if (!play || play.mode !== 'active') return;
    const pool = accessibleUnplacedEls();
    if (!pool.length) return;
    const now = Date.now();
    const st = sniffState(play.L.id, now);
    const btn = document.querySelector('.cat-helper');
    if (st.charges <= 0) {
      const wait = fmtWait(st.nextAt - now);
      const line = pick(KUZIA_REFUSALS).replace('{time}', wait);
      showTip(`<b>Кузя:</b> ${line}`, 4600);
      setHelper(`Кузя отдыхает: ${line} Следующий нюх — через ${wait}.`);
      toast(`Кузя отдыхает · ещё ${wait}`, 'bad');
      sfx.error();
      tgHaptic('error');
      if (btn) {
        btn.classList.remove('is-sniffing');
        void btn.offsetWidth;
        btn.classList.add('is-sniffing');
        setTimeout(() => { if (btn.isConnected) btn.classList.remove('is-sniffing'); }, 1100);
      }
      return;
    }
    const fresh = pool.filter((el) => !el.classList.contains('is-hinted'));
    const list = fresh.length ? fresh : pool;
    const target = pick(list);
    st.charges -= 1;
    if (st.charges < SNIFF_MAX && !st.nextAt) st.nextAt = now + SNIFF_REGEN;
    bagOf(play.L).sniff[play.L.id] = { charges: st.charges, nextAt: st.nextAt };
    play.attempt.kuzia = 1;
    save();
    if (selectedId === target.dataset.id) deselect();
    if (btn) {
      btn.classList.add('is-sniffing');
      setTimeout(() => { if (btn.isConnected) btn.classList.remove('is-sniffing'); }, 1100);
    }
    updateSniffUI();
    markItemHint(target, 'is-sniffed', 5200);
    stageScan(true);
    const item = play.itemById.get(target.dataset.id);
    const left = st.charges;
    const tail = left > 0
      ? ` Осталось нюхов: ${left} из ${SNIFF_MAX}.`
      : ` Это был последний нюх — следующий через ${fmtWait(st.nextAt - Date.now())}.`;
    setHelper(`Кузя обнюхал комнату и взял след: ${item.name.toLowerCase()} где-то рядом. Ищите голубое свечение.${tail}`);
    showTip(`<b>Кузя принюхался:</b> ${item.name} — где-то здесь, рядом.${tail}`);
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
    const cleanup = () => {
      if (ghost) ghost.remove();
      if (itemEl) itemEl.classList.remove('is-dragging');
    };
    if (!play || play.mode !== 'active' || !boxEl) { cleanup(); return; }
    const item = play.itemById.get(itemId);
    if (!item) { cleanup(); return; }
    const boxCat = play.catById.get(boxEl.dataset.cat);
    if (!boxCat) { cleanup(); return; }
    const a = play.attempt;
    const placed = a.placed.includes(itemId);
    const inWild = placed && a.assign && a.assign[itemId] === 'bonus';
    if (placed && !inWild) { cleanup(); return; }
    if (inWild) {
      if (boxCat.wildcard) { cleanup(); return; }
      if (boxCat.id === item.cat) correctPlace(item, boxEl, ghost, itemEl);
      else wrongPlace(item, boxEl, ghost, itemEl);
      return;
    }
    if (boxCat.wildcard) {
      const used = a.placed.filter((id) => a.assign && a.assign[id] === boxCat.id).length;
      const cap = boxCat.capacity || 5;
      if (used >= cap) {
        showTip(`<b>Коробка «${boxCat.name}» уже заполнена.</b> В ней ${cap} предметов — в эту коробку больше положить нельзя.`);
        sfx.error();
        cleanup();
        return;
      }
      correctPlace(item, boxEl, ghost, itemEl);
      return;
    }
    if (boxCat.id === item.cat) correctPlace(item, boxEl, ghost, itemEl);
    else wrongPlace(item, boxEl, ghost, itemEl);
  }

  function updateBoxUI(boxEl, cat) {
    if (!play || !boxEl || !cat) return { done: false, count: 0, total: 0 };
    const st = boxSlotsData(cat, play.room, play.attempt, false);
    boxEl.classList.toggle('is-done', !st.wild && st.done);
    const cnt = boxEl.querySelector('.box-count');
    if (cnt) cnt.textContent = `${st.count}/${st.total}`;
    boxEl.setAttribute('aria-label', `Коробка «${cat.name}»: ${st.count} из ${st.total}`);
    const wrap = boxEl.querySelector('.box-slots');
    if (wrap) wrap.innerHTML = boxSlotsHTML(st);
    return st;
  }

  function correctPlace(item, boxEl, ghost, itemEl) {
    const level = play.L;
    const a = play.attempt;
    const catId = boxEl.dataset.cat;
    const cat = play.catById.get(catId);
    const wasWild = a.placed.includes(item.id) && a.assign && a.assign[item.id] === 'bonus';
    if (wasWild) {
      a.placed = a.placed.filter((id) => id !== item.id);
      if (a.assign) delete a.assign[item.id];
    } else if (a.placed.includes(item.id)) {
      if (ghost) ghost.remove();
      if (itemEl) itemEl.classList.remove('is-dragging');
      return;
    }
    a.placed.push(item.id);
    if (!a.assign || typeof a.assign !== 'object') a.assign = {};
    a.assign[item.id] = catId;
    const now = performance.now();
    play.combo = a.placed.length > 1 && now - (play.lastPlaceAt || 0) < 3000 ? (play.combo || 1) + 1 : 1;
    play.lastPlaceAt = now;
    save();

    if (selectedId === item.id || selectedWildId === item.id) deselect();
    if (itemEl) {
      itemEl.classList.remove('is-dragging', 'is-selected', 'is-hinted', 'is-sniffed', 'is-wrong', 'is-labeled');
      if (itemEl.classList.contains('item')) {
        itemEl.classList.add('is-placed');
        itemEl.setAttribute('aria-pressed', 'false');
        itemEl.setAttribute('aria-hidden', 'true');
        itemEl.tabIndex = -1;
      }
    }

    const info = updateBoxUI(boxEl, cat);
    if (wasWild) {
      const wildEl = document.querySelector('.box.is-wild');
      const wildCat = play.catById.get('bonus');
      if (wildEl && wildCat) updateBoxUI(wildEl, wildCat);
    }
    const slot = boxEl.querySelector('.slot.is-filled');
    if (slot) {
      slot.classList.remove('is-pop');
      void slot.offsetWidth;
      slot.classList.add('is-pop');
    }
    const target = slot || boxEl;
    flyGhostToSlot(ghost, target);
    showCombo(play.combo);
    const sr = target.getBoundingClientRect();
    const cx = sr.left + sr.width / 2;
    const cy = sr.top + sr.height / 2;
    fxBurstAt(cx, cy, [cat.color, '#ffe2a1', '#fff6e0'], 6 + Math.min(6, play.combo), 26);
    fxFloatText(cx, sr.top + sr.height * 0.2, play.combo >= 2 ? `+1 · ×${play.combo}` : '+1');

    if (info.done) {
      sfx.boxDone();
      const br = boxEl.getBoundingClientRect();
      fxBurstAt(br.left + br.width / 2, br.top + br.height / 2, [cat.color, '#ffe2a1', '#c7974c', '#fff6e0'], 18, 64);
      if (finalPlacedCount(a) < play.room.items.length) toast(`Коробка «${cat.name}» заполнена.`, 'good');
    } else {
      sfx.place(play.combo);
    }

    refreshBlocked();
    updatePillUI();
    if (catId === 'bonus' && !play.wildHinted) {
      play.wildHinted = true;
      showTip(`<b>«${cat.name}» — временная коробка.</b> Нажмите на вещь в ней и переложите в свою коробку.`, 6500);
    }
    if (finalPlacedCount(a) >= play.room.items.length) finishRoom(level);
  }

  function wrongPlace(item, boxEl, ghost, itemEl) {
    const a = play.attempt;
    a.errors += 1;
    save();
    const boxName = play.catById.get(boxEl.dataset.cat).name;
    const rightCat = play.catById.get(item.cat);
    sfx.error();
    if (play.stage) {
      play.stage.classList.remove('is-error');
      void play.stage.offsetWidth;
      play.stage.classList.add('is-error');
      setTimeout(() => { if (play && play.stage) play.stage.classList.remove('is-error'); }, 540);
    }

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
    const bag = bagOf(level);
    const a = play.attempt;
    const old = bag.results[level.id] || null;
    const prevBest = old ? old.stars : 0;
    const attemptStars = starsFor(a);
    const base = isNy(level)
      ? {
        stars: Math.max(prevBest, attemptStars),
        errors: old ? old.errors : a.errors,
        hints: old ? old.hints : a.hints,
        kuzia: old ? old.kuzia : a.kuzia,
        completedAt: old && old.completedAt ? old.completedAt : Date.now(),
        done: !!(old && old.done),
      }
      : {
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
    bag.results[level.id] = base;
    delete bag.attempts[level.id];
    if (base.stars >= 3) bumpQuest('three');
    save();
    play.cardNew = !old;

    play.mode = 'done';
    play.result = base;
    play.prevStars = prevBest;
    play.animateStars = base.stars > prevBest;

    clearTimeout(play.hintTimer);
    clearTimeout(play.tipTimer);
    clearTimeout(play.firstTipTimer);
    clearTimeout(play.autoTimer);
    clearTimeout(play.labelTimer);

    if (selectedId || selectedWildId) deselect();
    play.labeledId = null;
    play.blockers = new Map();
    play.itemEls.forEach((el) => el.classList.remove('is-selected', 'is-hinted', 'is-sniffed', 'is-dragging', 'is-labeled', 'is-covered'));
    play.itemEls.forEach((el) => { el.removeAttribute('aria-disabled'); delete el.dataset.blockedBy; });
    if (drag) { if (drag.ghost) drag.ghost.remove(); drag = null; }

    const stage = play.stage;
    stage.classList.add('is-clean');
    const tipEl = document.getElementById('stage-tip');
    if (tipEl) tipEl.classList.remove('is-show');
    const toolbar = stage.querySelector('.stage-toolbar');
    if (toolbar) {
      toolbar.innerHTML = `<div class="pill is-done" id="pill">${UI.check} Комната убрана</div>`;
    }
    const fill = document.getElementById('stage-progress-fill');
    if (fill) fill.style.transform = 'scaleX(1)';
    const oldLink = $('.kuzia-link');
    if (oldLink) oldLink.outerHTML = kuziaLinkHTML(level, true);
    const combo = document.getElementById('combo-pop');
    if (combo) combo.classList.remove('is-show');
    setHelper(level.cleanHelper);
    const noteEl = $('.play-progress-note');
    if (noteEl) noteEl.innerHTML = `${starSvg(true)} ${playNote(level, 'done', null, base)}`;
    renderTrayFoot();
    syncTgChrome();
    sfx.complete();
    sparkBurst(stage, null, null, ['#ffe2a1', '#f3d28a', '#fff6e0', '#e9bfd2'], 20);
    fxConfetti(30);

    play.completionTimer = setTimeout(() => {
      if (play && play.stage === stage && play.L.id === level.id && play.mode === 'done' && !modal) {
        openCompletion(play.animateStars, play.prevStars);
      }
    }, 1350);
  }

  function openBonusModal(level, bonus, isNew) {
    const art = BONUS_ART[bonus.cat] || '';
    const html = `
      <div class="modal-head">
        <span class="modal-kicker">Кошачий подарок · Дело № ${level.id}</span>
        <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
      </div>
      <div class="bonus-modal">
        <div class="bonus-portrait is-${bonus.cat}">${art}</div>
        <span class="bonus-badge">${isNew ? 'Новый подарок' : 'Подарок'} от создателя игры</span>
        <h2 id="bonus-title">${bonus.gift}</h2>
        <p class="bonus-story">${bonus.story}</p>
        <div class="bonus-gift">
          <span class="bonus-gift-ico">${iconSvg(bonus.icon)}</span>
          <div><b>${bonus.gift}</b><p>${bonus.giftText}</p></div>
        </div>
        <div class="bonus-sign"><b>${catFull(bonus.cat)}</b><span>${catSub(bonus.cat)}</span></div>
        <div class="modal-actions">
          <button class="btn btn-primary" type="button" data-action="close-modal" data-autofocus>Забрать подарок</button>
        </div>
      </div>`;
    openModal(html, { className: 'is-bonus', labelledBy: 'bonus-title' });
  }

  function openBonus(btn) {
    if (!play) return;
    const level = play.L;
    const bonus = BONUS_BY_LEVEL.get(level.id);
    if (!bonus) return;
    const first = !state.bonuses[bonus.level];
    if (first) {
      state.bonuses[bonus.level] = true;
      save();
      if (btn) {
        btn.classList.add('is-found');
        btn.title = 'Открыть подарок и историю';
        btn.setAttribute('aria-label', `Подарок от ${catName(bonus.cat)} уже найден: ${bonus.gift}`);
      }
      sfx.gift();
      fxConfetti(22);
      if (play.stage) {
        const sr = play.stage.getBoundingClientRect();
        fxBurstAt(sr.left + sr.width * bonus.x / 100, sr.top + sr.height * bonus.y / 100,
          bonus.cat === 'seya' ? ['#f3b25e', '#ffe2a1', '#fff6e0'] : ['#9a86e0', '#ffe2a1', '#d9d2ff'], 16, 58);
      }
      toast(`Подарок от ${catName(bonus.cat)}: «${bonus.gift}»`, 'good');
    } else {
      sfx.click();
    }
    openBonusModal(level, bonus, first);
  }

  function openSecret(btn) {
    if (!play) return;
    const level = play.L;
    const bag = bagOf(level);
    if (bag.secrets[level.id]) return;
    bag.secrets[level.id] = true;
    bumpQuest('secret');
    save();
    btn.classList.add('is-found');
    btn.disabled = true;
    btn.setAttribute('aria-label', 'Тайник Кузи уже найден');
    btn.tabIndex = -1;
    sfx.secret();
    sparkBurst(play.stage, level.secret.x, level.secret.y, ['#ffe2a1', '#fff6e0', '#f3d28a', '#bfe6ef'], 14);
    if (play.stage) {
      const sr = play.stage.getBoundingClientRect();
      fxBurstAt(sr.left + sr.width * level.secret.x / 100, sr.top + sr.height * level.secret.y / 100, ['#ffe2a1', '#fff6e0', '#bfe6ef'], 14, 54);
    }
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
    if (selectedWildId) {
      const item = play.itemById.get(selectedWildId);
      if (!item) { deselect(); return; }
      if (boxEl.dataset.cat === 'bonus') {
        showTip(`«${item.name}» уже в коробке «Любые 5 вещей». Выберите его коробку по категории.`);
        return;
      }
      const slotEl = document.querySelector(`[data-wild-item="${selectedWildId}"]`);
      tryPlace(selectedWildId, boxEl, null, slotEl);
      return;
    }
    if (!selectedId) {
      showTip('Сначала выберите предмет, затем коробку.');
      return;
    }
    const item = play.itemById.get(selectedId);
    if (!item) return;
    tryPlace(selectedId, boxEl, null, play.itemEls.get(selectedId));
  }

  /* ─────────────── Кузины расследования: три в ряд ─────────────── */

  let kz = null;

  function kzRng(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function kzCfg(level) {
    const id = level.id;
    const d = diffCfg();
    const k = d.kz;
    const types = Math.min(KZ_TYPES.length, k.types);
    const chapter = Math.min(10, Math.max(1, Math.floor((id - 1) / 30) + 1));
    const targetBase = 3600 + (id % 5) * 200;
    const ramp = 1 + (chapter - 1) * 0.02;
    const clueBase = 8 + (id % 3) + Math.floor((chapter - 1) / 4);
    return {
      board: k.board,
      types,
      target: Math.round((targetBase * k.targetMul * ramp) / 50) * 50,
      clueType: id % types,
      clueGoal: Math.max(3, clueBase + k.clueDelta),
      moves: k.moves,
      nose: k.nose,
    };
  }

  function kzNewBoard(rng, n, types) {
    const total = n * n;
    const typeCount = Math.min(KZ_TYPES.length, types || KZ_TYPES.length);
    for (let attempt = 0; attempt < 80; attempt += 1) {
      const b = new Array(total);
      for (let i = 0; i < total; i += 1) {
        const r = Math.floor(i / n);
        const c = i % n;
        const bad = new Set();
        if (c >= 2 && b[i - 1] === b[i - 2]) bad.add(b[i - 1]);
        if (r >= 2 && b[i - n] === b[i - 2 * n]) bad.add(b[i - n]);
        const opts = [];
        for (let t = 0; t < typeCount; t += 1) if (!bad.has(t)) opts.push(t);
        b[i] = opts[Math.floor(rng() * opts.length)];
      }
      if (!kzFindGroups(b).length && kzFindMove(b)) return b;
    }
    return Array.from({ length: total }, (_, i) => (i * 3 + Math.floor(i / n)) % typeCount);
  }

  function kzFindGroups(board) {
    const n = Math.round(Math.sqrt(board.length)) || 6;
    const runs = [];
    for (let r = 0; r < n; r += 1) {
      let c = 0;
      while (c < n) {
        let e = c + 1;
        while (e < n && board[r * n + e] === board[r * n + c]) e += 1;
        if (e - c >= 3 && board[r * n + c] >= 0) {
          const cells = [];
          for (let x = c; x < e; x += 1) cells.push(r * n + x);
          runs.push({ cells, dir: 'h', len: e - c });
        }
        c = e;
      }
    }
    for (let c = 0; c < n; c += 1) {
      let r = 0;
      while (r < n) {
        let e = r + 1;
        while (e < n && board[e * n + c] === board[r * n + c]) e += 1;
        if (e - r >= 3 && board[r * n + c] >= 0) {
          const cells = [];
          for (let y = r; y < e; y += 1) cells.push(y * n + c);
          runs.push({ cells, dir: 'v', len: e - r });
        }
        r = e;
      }
    }
    const groups = [];
    runs.forEach((run) => {
      const touching = groups.filter((g) => run.cells.some((i) => g.cells.has(i)));
      let g;
      if (!touching.length) {
        g = { cells: new Set(), type: board[run.cells[0]], maxRun: 0, hasH: false, hasV: false };
        groups.push(g);
      } else {
        g = touching[0];
        for (let k = 1; k < touching.length; k += 1) {
          const other = touching[k];
          other.cells.forEach((i) => g.cells.add(i));
          g.maxRun = Math.max(g.maxRun, other.maxRun);
          g.hasH = g.hasH || other.hasH;
          g.hasV = g.hasV || other.hasV;
          const idx = groups.indexOf(other);
          if (idx >= 0) groups.splice(idx, 1);
        }
      }
      run.cells.forEach((i) => g.cells.add(i));
      g.type = board[run.cells[0]];
      g.maxRun = Math.max(g.maxRun, run.len);
      if (run.dir === 'h') g.hasH = true;
      else g.hasV = true;
    });
    return groups.filter((g) => g.cells.size >= 3);
  }

  function kzFindMove(board) {
    const n = Math.round(Math.sqrt(board.length)) || 6;
    const dirs = [[1, 0], [0, 1]];
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        const a = r * n + c;
        for (let d = 0; d < 2; d += 1) {
          const nr = r + dirs[d][0];
          const nc = c + dirs[d][1];
          if (nr >= n || nc >= n) continue;
          const b = nr * n + nc;
          if (board[a] === board[b]) continue;
          const tmp = board[a];
          board[a] = board[b];
          board[b] = tmp;
          const ok = kzFindGroups(board).length > 0;
          const back = board[a];
          board[a] = board[b];
          board[b] = back;
          if (ok) return [a, b];
        }
      }
    }
    return null;
  }

  function kzGravity(board, rng, falls, types) {
    const n = Math.round(Math.sqrt(board.length)) || 6;
    const typeCount = Math.min(KZ_TYPES.length, types || KZ_TYPES.length);
    for (let c = 0; c < n; c += 1) {
      let write = n - 1;
      for (let r = n - 1; r >= 0; r -= 1) {
        const v = board[r * n + c];
        if (v >= 0) {
          board[write * n + c] = v;
          if (falls) falls[write * n + c] = write - r;
          write -= 1;
        }
      }
      for (let r = write; r >= 0; r -= 1) {
        board[r * n + c] = Math.floor(rng() * typeCount);
        if (falls) falls[r * n + c] = write - r + 1;
      }
    }
  }

  function kzShuffle() {
    if (!kz) return false;
    for (let attempt = 0; attempt < 60; attempt += 1) {
      const copy = kz.board.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(kz.rng() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      if (!kzFindGroups(copy).length && kzFindMove(copy)) {
        kz.board = copy;
        kz.selected = null;
        return true;
      }
    }
    kz.board = kzNewBoard(kz.rng, kz.cfg.board, kz.cfg.types);
    kz.selected = null;
    return true;
  }

  function kuziaHTML(level) {
    const cfg = kzCfg(level);
    const clue = KZ_TYPES[cfg.clueType];
    const diff = diffCfg();
    const ny = isNy(level);
    const bag = bagOf(level);
    const best = bag.kuzia[level.id] ? bag.kuzia[level.id].best : 0;
    const backHref = ny ? `#newyear/${level.n}` : `#play/${level.id}`;
    const backLabel = ny ? 'К комнате дела' : 'К делу';
    const kicker = ny ? `Новогодняя игра · Дело № ${level.n} из ${NY_LEVELS.length}` : `Кузины расследования · Дело № ${level.id}`;
    const modeBtns = Object.values(DIFFICULTIES).map((d) => `<button class="kz-mode${d.id === diff.id ? ' is-active' : ''}" type="button" data-action="set-difficulty" data-diff="${d.id}" aria-pressed="${d.id === diff.id}" title="${d.desc}">${d.tag}</button>`).join('');
    const noseWord = cfg.nose === 1 ? 'нюх' : 'нюха';
    return `<div class="page page-kuzia${ny ? ' page-nykuzia' : ''}">
      ${ambientHTML(ny ? 'newyear' : 'kuzia')}
      <div class="kuzia">
        <div class="kuzia-top">
          <a class="back-link" href="${backHref}">${UI.arrowLeft} ${backLabel}</a>
          <div class="kuzia-title-wrap">
            <div class="kuzia-kicker">${kicker}</div>
            <h1 class="kuzia-title">${level.title}</h1>
          </div>
          <div class="kuzia-best" id="kz-best">${starSvg(true)} Рекорд: <b>${best || 0}</b></div>
        </div>
        <div class="kuzia-grid">
          <div class="kuzia-board-col">
            <div class="kuzia-board" id="kz-board" role="group" style="--kz-n:${cfg.board}" aria-label="Игровое поле «три в ряд», ${cfg.board} на ${cfg.board}"></div>
            <p class="kuzia-msg" id="kz-msg" role="status" aria-live="polite"></p>
          </div>
          <aside class="kuzia-side" aria-label="Цели и бонусы Кузи">
            <div class="kz-modes-wrap">
              <div class="kz-modes" role="group" aria-label="Сложность «Три в ряд»">${modeBtns}</div>
              <p class="kz-modes-note">${cfg.board}×${cfg.board} · ${cfg.types} ${pluralWord(cfg.types, 'фишка', 'фишки', 'фишек')} · ${cfg.moves} ходов · ${cfg.nose} ${noseWord}</p>
            </div>
            <div class="kuzia-goals">
              <div class="kz-goal kz-goal-clue" id="kz-goal-clue" style="--c:${clue.deep};--soft:${clue.soft}">
                <span class="kz-goal-ico">${iconSvg(clue.icon)}</span>
                <div><span class="kz-goal-label">Улики · ${clue.name}</span><b class="kz-goal-val" id="kz-clue-count">0/${cfg.clueGoal}</b></div>
              </div>
              <div class="kz-goal" id="kz-goal-score">
                <span class="kz-goal-label">Очки</span>
                <b class="kz-goal-val" id="kz-score">0</b>
                <span class="kz-goal-sub">цель <span id="kz-target">${cfg.target}</span><span class="kz-meter"><i id="kz-score-fill"></i></span></span>
              </div>
              <div class="kz-goal">
                <span class="kz-goal-label">Ходы</span>
                <b class="kz-goal-val" id="kz-moves">${cfg.moves}</b>
                <span class="kz-goal-sub">каскад ×3 → +1 ход</span>
              </div>
            </div>
            <div class="kuzia-note">
              <div class="kuzia-note-head">${UI.paw} <b>Кузя подсказывает</b></div>
              <p>Собирайте <b>три в ряд</b> и улики «${clue.name}». <b>Четыре в ряд</b> — «Лупа Кузи»: чистит ряд и столбец. <b>Пять в ряд</b> или уголок — «Звезда Кузи»: собирает все такие фишки. Каскад из трёх серий возвращает один ход.</p>
            </div>
            <div class="kuzia-actions">
              <button class="btn btn-ghost kz-btn" type="button" id="kz-nose" data-action="kz-nose">${UI.paw} Кузин нюх <span id="kz-nose-count">${cfg.nose}</span></button>
              <button class="btn btn-ghost kz-btn" type="button" data-action="kz-restart">${UI.replay} Заново</button>
            </div>
          </aside>
        </div>
      </div>
    </div>`;
  }

  function setupKuzia(level) {
    const cfg = kzCfg(level);
    const seed = (Math.imul(level.id, 2654435761) ^ (Date.now() & 0xffffffff)) >>> 0;
    const rng = kzRng(seed);
    kz = {
      L: level, cfg, rng, board: kzNewBoard(rng, cfg.board, cfg.types),
      selected: null, nose: null, noseLeft: cfg.nose,
      score: 0, clue: 0, moves: cfg.moves,
      busy: false, over: false, timer: 0, timers: new Set(),
      msg: 'Соберите три в ряд — или доверьтесь нюху Кузи.',
      rewarded: false, rewardFull: false, clueDone: false, scoreDone: false,
    };
    kzRenderAll();
    kzDealIn();
  }

  function kzDealIn() {
    const game = kz;
    const boardEl = document.getElementById('kz-board');
    if (!game || !boardEl) return;
    const n = game.cfg.board;
    kzTileEls().forEach((el, i) => {
      el.style.setProperty('--di', String((i % n) + Math.floor(i / n) * 2));
    });
    boardEl.classList.remove('is-dealing');
    void boardEl.offsetWidth;
    boardEl.classList.add('is-dealing');
    const id = setTimeout(() => {
      if (game.timers) game.timers.delete(id);
      if (kz !== game) return;
      boardEl.classList.remove('is-dealing');
      kzTileEls().forEach((el) => el.style.removeProperty('--di'));
    }, kzDur(680));
    if (game.timers) game.timers.add(id);
  }

  function cleanupKuzia() {
    if (kz) {
      clearTimeout(kz.timer);
      kz.timer = 0;
      if (kz.timers) kz.timers.forEach((id) => clearTimeout(id));
      kz.timers = null;
      kz = null;
    }
    const layer = document.querySelector('#kz-board .kz-fx');
    if (layer) layer.innerHTML = '';
  }

  function kzAnimOn() {
    return !!kz;
  }

  /* Длительности под reduced-motion сжимаются, но анимация не выключается. */
  function kzDur(ms) {
    return reduceMotion() ? Math.min(ms, 70) : ms;
  }

  function kzDelay(ms) {
    return new Promise((resolve) => {
      const game = kz;
      if (!game) { resolve(false); return; }
      const id = setTimeout(() => {
        if (game.timers) game.timers.delete(id);
        resolve(kz === game);
      }, ms);
      if (game.timers) game.timers.add(id);
    });
  }

  function kzTileEls() {
    const el = document.getElementById('kz-board');
    return el ? Array.from(el.querySelectorAll('.kz-tile')) : [];
  }

  function kzFxLayer() {
    const el = document.getElementById('kz-board');
    return el ? el.querySelector('.kz-fx') : null;
  }

  function kzBump(id) {
    if (!kzAnimOn()) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-bump');
    void el.offsetWidth;
    el.classList.add('is-bump');
  }

  function kzFloat(x, y, text, big) {
    if (!kzAnimOn()) return;
    const layer = kzFxLayer();
    if (!layer) return;
    const el = document.createElement('span');
    el.className = `kz-float${big ? ' is-big' : ''}`;
    el.textContent = text;
    el.style.left = x.toFixed(1) + 'px';
    el.style.top = y.toFixed(1) + 'px';
    layer.appendChild(el);
  }

  function kzSparks(cells, types, strong) {
    if (!kzAnimOn()) return;
    const layer = kzFxLayer();
    if (!layer || !cells.length) return;
    const gold = ['#ffe2a1', '#fff6e0', '#f3d28a', '#ffffff'];
    cells.slice(0, strong ? 36 : 24).forEach((cell, ci) => {
      const t = types[Number(cell.dataset.idx)] || 0;
      const meta = KZ_TYPES[t] || KZ_TYPES[0];
      const cols = [meta.deep || '#7c2635', gold[0], gold[1], gold[2]];
      const cx = cell.offsetLeft + cell.offsetWidth / 2;
      const cy = cell.offsetTop + cell.offsetHeight / 2;
      const n = strong ? 6 : 4;
      for (let k = 0; k < n; k += 1) {
        const s = document.createElement('i');
        s.className = `kz-spark${strong ? ' is-strong' : ''}`;
        const ang = (Math.PI * 2 * k) / n + ci * 0.72;
        const dist = (strong ? 32 : 22) * (0.65 + ((ci * 37 + k * 53) % 10) / 15);
        s.style.left = cx.toFixed(1) + 'px';
        s.style.top = cy.toFixed(1) + 'px';
        s.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
        s.style.setProperty('--dy', (Math.sin(ang) * dist - 6).toFixed(1) + 'px');
        s.style.setProperty('--c', cols[k % cols.length]);
        s.style.animationDelay = ((ci % 4) * 12) + 'ms';
        layer.appendChild(s);
      }
    });
  }

  function kzRing(x, y, kind) {
    if (!kzAnimOn()) return;
    const layer = kzFxLayer();
    if (!layer) return;
    const el = document.createElement('span');
    el.className = `kz-ring${kind ? ' is-' + kind : ''}`;
    el.style.left = x.toFixed(1) + 'px';
    el.style.top = y.toFixed(1) + 'px';
    layer.appendChild(el);
  }

  function kzCombo(text, level) {
    if (!kzAnimOn()) return;
    const layer = kzFxLayer();
    if (!layer) return;
    const el = document.createElement('span');
    el.className = `kz-combo${level >= 3 ? ' is-hot' : ''}`;
    el.textContent = text;
    layer.appendChild(el);
  }

  function kzAnimateSwap(a, b, valid) {
    return new Promise((resolve) => {
      const game = kz;
      if (!game) { resolve(false); return; }
      const tiles = kzTileEls();
      const ta = tiles[a];
      const tb = tiles[b];
      if (!ta || !tb) { resolve(true); return; }
      const n = game.cfg.board;
      const ra = Math.floor(a / n), ca = a % n, rb = Math.floor(b / n), cb = b % n;
      const dx = cb - ca, dy = rb - ra;
      const clearMove = () => {
        [ta, tb].forEach((el) => {
          el.classList.remove('is-swapping', 'is-swap-back');
          el.style.removeProperty('--tx');
          el.style.removeProperty('--ty');
        });
      };
      ta.style.setProperty('--tx', `calc(${dx} * (100% + var(--kz-gap, 5px)))`);
      ta.style.setProperty('--ty', `calc(${dy} * (100% + var(--kz-gap, 5px)))`);
      tb.style.setProperty('--tx', `calc(${-dx} * (100% + var(--kz-gap, 5px)))`);
      tb.style.setProperty('--ty', `calc(${-dy} * (100% + var(--kz-gap, 5px)))`);
      ta.classList.remove('is-selected');
      tb.classList.remove('is-selected');
      ta.classList.add('is-swapping');
      tb.classList.add('is-swapping');
      const id1 = setTimeout(() => {
        if (game.timers) game.timers.delete(id1);
        if (kz !== game) { resolve(false); return; }
        if (valid) {
          clearMove();
          resolve(true);
          return;
        }
        ta.classList.remove('is-swapping');
        tb.classList.remove('is-swapping');
        void ta.offsetWidth;
        ta.classList.add('is-swap-back');
        tb.classList.add('is-swap-back');
        const boardEl = document.getElementById('kz-board');
        if (boardEl) {
          boardEl.classList.remove('is-invalid');
          void boardEl.offsetWidth;
          boardEl.classList.add('is-invalid');
        }
        const id2 = setTimeout(() => {
          if (game.timers) game.timers.delete(id2);
          if (kz !== game) { resolve(false); return; }
          clearMove();
          if (boardEl) boardEl.classList.remove('is-invalid');
          resolve(true);
        }, kzDur(170));
        if (game.timers) game.timers.add(id2);
      }, kzDur(150));
      if (game.timers) game.timers.add(id1);
    });
  }

  async function kzShuffleFx() {
    const game = kz;
    if (!game) return false;
    if (!kzAnimOn()) return kzShuffle();
    const boardEl = document.getElementById('kz-board');
    const layer = kzFxLayer();
    if (layer) layer.innerHTML = '';
    if (boardEl) boardEl.classList.add('is-shuffling');
    const n = game.cfg.board;
    kzTileEls().forEach((el, i) => {
      el.style.setProperty('--sh', String((((i % n) + Math.floor(i / n)) * 12) % 110) + 'ms');
    });
    if (!(await kzDelay(kzDur(380))) || kz !== game) return false;
    if (boardEl) boardEl.classList.remove('is-shuffling');
    const ok = kzShuffle();
    kzRenderAll();
    kzRenderHud();
    return ok;
  }

  function kzRenderBoard() {
    if (!kz) return;
    const el = document.getElementById('kz-board');
    if (!el) return;
    const n = kz.cfg.board;
    const total = n * n;
    el.style.setProperty('--kz-n', String(n));
    el.setAttribute('aria-label', `Игровое поле «три в ряд», ${n} на ${n}`);
    let tiles = Array.from(el.querySelectorAll('.kz-tile'));
    if (tiles.length !== total) {
      el.innerHTML = kz.board.map((t, i) => {
        const meta = KZ_TYPES[t] || KZ_TYPES[0];
        return `<button class="kz-tile is-${meta.id}" type="button" data-action="kz-tile" data-idx="${i}" style="--i:${i}">${iconSvg(meta.icon)}</button>`;
      }).join('') + '<div class="kz-fx" aria-hidden="true"></div>';
      tiles = Array.from(el.querySelectorAll('.kz-tile'));
    }
    const disabled = kz.busy || kz.over;
    tiles.forEach((btn, i) => {
      const t = kz.board[i];
      const typeIdx = KZ_TYPES[t] ? t : 0;
      const meta = KZ_TYPES[typeIdx];
      KZ_TYPES.forEach((m, k) => btn.classList.toggle('is-' + m.id, k === typeIdx));
      btn.classList.toggle('is-selected', kz.selected === i);
      btn.classList.toggle('is-nose', !!(kz.nose && kz.nose.indexOf(i) >= 0));
      btn.dataset.idx = String(i);
      btn.dataset.action = 'kz-tile';
      btn.dataset.type = String(typeIdx);
      btn.disabled = disabled;
      btn.setAttribute('aria-pressed', kz.selected === i ? 'true' : 'false');
      const r = Math.floor(i / n) + 1;
      const c = (i % n) + 1;
      btn.setAttribute('aria-label', `${meta.name}, ряд ${r}, столбец ${c}${kz.selected === i ? ', выбрано' : ''}`);
      btn.style.setProperty('--i', String(i));
      if (btn.dataset.icon !== String(typeIdx)) {
        btn.innerHTML = iconSvg(meta.icon);
        btn.dataset.icon = String(typeIdx);
      }
    });
  }

  function kzRenderHud() {
    if (!kz) return;
    const cfg = kz.cfg;
    const score = document.getElementById('kz-score');
    if (score) score.textContent = String(kz.score);
    const clue = document.getElementById('kz-clue-count');
    if (clue) clue.textContent = `${Math.min(kz.clue, cfg.clueGoal)}/${cfg.clueGoal}`;
    const moves = document.getElementById('kz-moves');
    if (moves) moves.textContent = String(Math.max(0, kz.moves));
    const fill = document.getElementById('kz-score-fill');
    if (fill) fill.style.transform = `scaleX(${Math.min(1, kz.score / cfg.target)})`;
    const gClue = document.getElementById('kz-goal-clue');
    if (gClue) {
      const done = kz.clue >= cfg.clueGoal;
      gClue.classList.toggle('is-done', done);
      if (done && !kz.clueDone) { kz.clueDone = true; kzBump('kz-goal-clue'); }
    }
    const gScore = document.getElementById('kz-goal-score');
    if (gScore) {
      const done = kz.score >= cfg.target;
      gScore.classList.toggle('is-done', done);
      if (done && !kz.scoreDone) { kz.scoreDone = true; kzBump('kz-goal-score'); }
    }
    const msg = document.getElementById('kz-msg');
    if (msg && msg.textContent !== kz.msg) {
      msg.textContent = kz.msg;
      if (kzAnimOn()) {
        msg.classList.remove('is-pop');
        void msg.offsetWidth;
        msg.classList.add('is-pop');
      }
    }
    const best = document.getElementById('kz-best');
    if (best) {
      const bag = bagOf(kz.L);
      const b = bag.kuzia[kz.L.id] ? bag.kuzia[kz.L.id].best : 0;
      best.innerHTML = `${starSvg(true)} Рекорд: <b>${Math.max(b, kz.score)}</b>`;
    }
    const nose = document.getElementById('kz-nose');
    if (nose) {
      nose.disabled = kz.noseLeft <= 0 || kz.busy || kz.over;
      const cnt = document.getElementById('kz-nose-count');
      if (cnt) cnt.textContent = String(Math.max(0, kz.noseLeft));
    }
  }

  function kzRenderAll() {
    kzRenderBoard();
    kzRenderHud();
  }

  function kzTap(idx) {
    if (!kz || kz.busy || kz.over) return;
    const n = kz.cfg.board;
    if (!Number.isInteger(idx) || idx < 0 || idx >= n * n) return;
    if (kz.nose) { kz.nose = null; kzRenderBoard(); }
    if (kz.selected == null) {
      kz.selected = idx;
      sfx.select();
      kzRenderAll();
      return;
    }
    if (kz.selected === idx) {
      kz.selected = null;
      sfx.click();
      kzRenderAll();
      return;
    }
    const a = kz.selected;
    const r1 = Math.floor(a / n), c1 = a % n, r2 = Math.floor(idx / n), c2 = idx % n;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) {
      kz.selected = idx;
      sfx.select();
      kzRenderAll();
      return;
    }
    kz.selected = null;
    kzTrySwap(a, idx);
  }

  async function kzTrySwap(a, b) {
    if (!kz || kz.busy || kz.over) return;
    const game = kz;
    const board = game.board;
    game.selected = null;
    const va = board[a];
    const vb = board[b];
    const test = board.slice();
    test[a] = vb;
    test[b] = va;
    const valid = kzFindGroups(test).length > 0;
    const anim = kzAnimOn();
    if (!anim) {
      if (!valid) {
        game.selected = b;
        game.msg = 'Нужен ряд из трёх — выберите соседнюю фишку.';
        sfx.error();
        kzRenderAll();
        return;
      }
      board[a] = vb;
      board[b] = va;
      game.busy = true;
      game.msg = 'Кузя переставляет фишки…';
      sfx.select();
      kzRenderAll();
      await kzResolve(b);
      return;
    }
    game.busy = true;
    sfx.select();
    kzRenderBoard();
    if (!valid) {
      const done = await kzAnimateSwap(a, b, false);
      if (!done || kz !== game) return;
      game.busy = false;
      game.selected = b;
      game.msg = 'Нужен ряд из трёх — выберите соседнюю фишку.';
      sfx.error();
      kzRenderAll();
      return;
    }
    game.msg = 'Кузя переставляет фишки…';
    kzRenderHud();
    const done = await kzAnimateSwap(a, b, true);
    if (!done || kz !== game) return;
    board[a] = vb;
    board[b] = va;
    kzRenderBoard();
    if (!(await kzDelay(kzDur(50))) || kz !== game) return;
    await kzResolve(b);
  }

  async function kzResolve(focus) {
    const game = kz;
    if (!game) return;
    const cfg = game.cfg;
    const board = game.board;
    const n = cfg.board;
    const total = n * n;
    const anim = kzAnimOn();
    const boardEl = document.getElementById('kz-board');
    game.moves = Math.max(0, game.moves - 1);
    let cascade = 0;
    let gained = 0;
    let bonusMoves = 0;
    const specials = [];
    while (cascade < 14) {
      const groups = kzFindGroups(board);
      if (!groups.length) break;
      cascade += 1;
      const clear = new Set();
      let lens = 0;
      let stars = 0;
      groups.forEach((g) => {
        const isStar = g.maxRun >= 5 || (g.hasH && g.hasV);
        const isLens = !isStar && g.maxRun === 4;
        if (isStar) {
          stars += 1;
          for (let i = 0; i < total; i += 1) if (board[i] === g.type) clear.add(i);
        } else if (isLens) {
          lens += 1;
          const pivot = focus >= 0 && g.cells.has(focus) ? focus : g.cells.values().next().value;
          const pr = Math.floor(pivot / n);
          const pc = pivot % n;
          for (let c = 0; c < n; c += 1) clear.add(pr * n + c);
          for (let r = 0; r < n; r += 1) clear.add(r * n + pc);
        } else {
          g.cells.forEach((i) => clear.add(i));
        }
      });
      const typeSnapshot = board.slice();
      let pts = clear.size * 30 * cascade;
      if (lens) pts += 80 * lens;
      if (stars) pts += 150 * stars;
      const clueBefore = game.clue;
      const cleared = Array.from(clear);
      cleared.forEach((i) => {
        if (board[i] === cfg.clueType) game.clue += 1;
        board[i] = -1;
      });
      game.score += pts;
      gained += pts;
      if (cascade === 3 && bonusMoves < 1) { game.moves += 1; bonusMoves += 1; }
      if (lens && specials.indexOf('Лупа Кузи') < 0) specials.push('Лупа Кузи');
      if (stars && specials.indexOf('Звезда Кузи') < 0) specials.push('Звезда Кузи');
      if (lens) game.msg = 'Лупа Кузи чистит ряд и столбец!';
      else if (stars) game.msg = 'Звезда Кузи собирает все такие фишки!';
      else if (cascade >= 2) game.msg = `Серия ×${cascade}${bonusMoves ? ' — ход возвращён!' : '!'}`;
      else game.msg = 'Совпадение! Фишки исчезают…';
      kzRenderHud();
      kzBump('kz-score');
      if (game.clue > clueBefore) kzBump('kz-clue-count');
      if (bonusMoves) kzBump('kz-moves');

      if (anim) {
        const layer = kzFxLayer();
        if (layer) layer.innerHTML = '';
        const tiles = kzTileEls();
        const fxTiles = cleared.map((i) => tiles[i]).filter(Boolean);
        fxTiles.forEach((el, idx) => {
          el.style.setProperty('--ci', String(idx % 7));
          el.classList.add('is-clearing');
        });
        if (lens && boardEl) boardEl.classList.add('is-lens-on');
        if (stars && boardEl) boardEl.classList.add('is-star-on');
        kzSparks(fxTiles, typeSnapshot, cleared.length > 8 || !!stars);
        const mid = fxTiles[Math.floor(fxTiles.length / 2)] || fxTiles[0];
        const cx = mid ? mid.offsetLeft + mid.offsetWidth / 2 : (boardEl ? boardEl.clientWidth / 2 : 0);
        const cy = mid ? mid.offsetTop + mid.offsetHeight / 2 : (boardEl ? boardEl.clientHeight / 2 : 0);
        const kind = stars ? 'star' : lens ? 'lens' : cascade >= 2 ? 'combo' : '';
        kzRing(cx, cy, kind);
        if ((lens || stars) && boardEl) {
          kzRing(boardEl.clientWidth / 2, boardEl.clientHeight / 2, stars ? 'star' : 'lens');
        }
        if (cascade >= 2) kzCombo(`Серия ×${cascade}`, cascade);
        kzFloat(cx, cy - 6, `+${pts}`, !!(lens || stars || cascade >= 2));
        const popMs = kzDur(lens || stars ? 400 : 260 + Math.min(120, cascade * 26));
        if (!(await kzDelay(popMs)) || kz !== game) return;
        kzTileEls().forEach((el) => {
          el.classList.remove('is-clearing');
          el.style.removeProperty('--ci');
        });
        if (boardEl) boardEl.classList.remove('is-lens-on', 'is-star-on');
      }

      const falls = new Array(total).fill(0);
      kzGravity(board, game.rng, falls, cfg.types);
      kzRenderBoard();
      if (anim) {
        const tiles = kzTileEls();
        let maxFall = 1;
        tiles.forEach((el, i) => {
          if (falls[i] > 0) {
            maxFall = Math.max(maxFall, falls[i]);
            el.style.setProperty('--fall', String(falls[i]));
            el.style.setProperty('--ft', String(Math.min(falls[i], 1.4)));
            el.classList.add('is-falling');
          }
        });
        if (!(await kzDelay(kzDur(310 + Math.min(310, maxFall * 40)))) || kz !== game) return;
        kzTileEls().forEach((el) => {
          el.classList.remove('is-falling');
          el.style.removeProperty('--fall');
          el.style.removeProperty('--ft');
        });
      }
      focus = -1;
    }
    if (kz !== game) return;
    sfx.place(Math.max(1, cascade));
    const bonusText = (n) => `, +${n} ${pluralWord(n, 'ход', 'хода', 'ходов')}`;
    if (specials.length) game.msg = `${specials.join(' и ')}! +${gained} очков${bonusMoves ? bonusText(bonusMoves) : ''}`;
    else if (cascade >= 2) game.msg = `Серия ×${cascade}: +${gained} очков${bonusMoves ? bonusText(bonusMoves) : ''}`;
    else game.msg = `Совпадение! +${gained} очков`;

    const won = game.score >= cfg.target && game.clue >= cfg.clueGoal;
    if (won) {
      game.busy = true;
      game.over = true;
      kzFinishWin();
      return;
    }
    if (game.moves <= 0) {
      game.busy = true;
      game.over = true;
      kzFinishLose();
      return;
    }
    if (!kzFindMove(board)) {
      game.msg = 'Ходов не осталось — Кузя перемешал фишки.';
      kzRenderAll();
      if (anim) {
        if (!(await kzDelay(kzDur(200))) || kz !== game) return;
        await kzShuffleFx();
        if (kz !== game) return;
      } else {
        kzShuffle();
      }
      game.msg = 'Фишки перемешаны — ищите новый ход.';
    }
    game.busy = false;
    kzRenderAll();
  }

  function kzGrantSniff(levelId) {
    const bag = bagOf(levelId);
    const st = sniffState(levelId, Date.now());
    if (st.charges >= SNIFF_MAX) return false;
    const cur = bag.sniff[levelId] || { charges: st.charges, nextAt: st.nextAt };
    cur.charges = Math.min(SNIFF_MAX, st.charges + 1);
    cur.nextAt = cur.charges >= SNIFF_MAX ? 0 : (cur.nextAt || Date.now() + SNIFF_REGEN);
    bag.sniff[levelId] = cur;
    return true;
  }

  function kzStars(score, target) {
    if (score >= target * 1.5) return 3;
    if (score >= target * 1.2) return 2;
    return 1;
  }

  function kzFinishWin() {
    if (!kz) return;
    const level = kz.L;
    const bag = bagOf(level);
    const old = bag.kuzia[level.id] || { wins: 0, best: 0, stars: 0, reward: 0 };
    const stars = kzStars(kz.score, kz.cfg.target);
    const rewarded = kzGrantSniff(level.id);
    kz.rewarded = rewarded;
    kz.rewardFull = !rewarded;
    bag.kuzia[level.id] = {
      wins: (old.wins || 0) + 1,
      best: Math.max(old.best || 0, kz.score),
      stars: Math.max(old.stars || 0, stars),
      reward: (old.reward || rewarded) ? 1 : 0,
    };
    bumpQuest('tri');
    save();
    sfx.win();
    fxConfetti(36);
    kz.msg = 'Дело раскрыто! Кузя довольно урчит.';
    kzRenderAll();
    kz.timer = setTimeout(() => {
      if (kz && kz.L.id === level.id) openKuziaResult(true);
    }, reduceMotion() ? 80 : 620);
  }

  function kzFinishLose() {
    if (!kz) return;
    sfx.verdictWrong();
    kz.msg = 'Ходы закончились. Кузя предлагает попробовать ещё.';
    kzRenderAll();
    kz.timer = setTimeout(() => {
      if (kz) openKuziaResult(false);
    }, reduceMotion() ? 80 : 480);
  }

  function kzNose() {
    if (!kz || kz.busy || kz.over) return;
    if (kz.noseLeft <= 0) {
      sfx.click();
      toast('Кузин нюх в этой партии закончился.', '');
      return;
    }
    const move = kzFindMove(kz.board);
    if (!move) {
      kzShuffle();
      kz.msg = 'Ходов не было — Кузя перемешал поле.';
      kzRenderAll();
      return;
    }
    kz.nose = move;
    kz.noseLeft -= 1;
    kz.selected = null;
    kz.msg = 'Кузин нюх подсказал: поменяйте две подсвеченные фишки.';
    sfx.hint();
    kzRenderAll();
  }

  function openKuziaResult(win) {
    if (!kz) return;
    const level = kz.L;
    const cfg = kz.cfg;
    const ny = isNy(level);
    const bag = bagOf(level);
    const rec = bag.kuzia[level.id] || { wins: 0, best: 0, stars: 0, reward: 0 };
    const story = kuziaStory(level);
    const starsHtml = [0, 1, 2].map((i) => starSvg(i < rec.stars)).join('');
    const kicker = ny ? `Новогодняя игра · Дело № ${level.n}` : `Кузины расследования · Дело № ${level.id}`;
    const backHref = ny ? `#newyear/${level.n}` : `#play/${level.id}`;
    const backLabel = ny ? 'К комнате дела' : `К делу № ${level.id}`;
    const hubHref = ny ? '#newyear' : '#archive';
    const hubLabel = ny ? 'К новогодним делам' : 'В дневник';
    let html;
    if (win) {
      const rewardLine = kz.rewarded
        ? (ny ? `Кузя довольно урчит: <b>+1 нюх</b> для новогоднего дела № ${level.n}.` : `Кузя довольно урчит: <b>+1 нюх</b> для дела № ${level.id}.`)
        : 'Запас нюхов Кузи и так полон — зато рекорд сохранён.';
      const quizReady = !ny && roomDone(level.id) && !isClosed(level.id);
      const actions = ny
        ? `<a class="btn btn-primary" href="#newyear/${level.n}/memory" data-autofocus>${UI.paw} Мемори Сеи и Фриды ${UI.arrowRight}</a>
           <button class="btn btn-ghost" type="button" data-action="kz-restart">${UI.replay} Ещё партия</button>
           <a class="btn btn-ghost" href="#newyear/${level.n}">К комнате дела</a>
           <a class="btn btn-ghost" href="#newyear">К новогодним делам</a>`
        : quizReady
        ? `<button class="btn btn-primary" type="button" data-action="open-book-quiz" data-level="${level.id}" data-autofocus>${UI.book} Ответить по книге</button>
           <button class="btn btn-ghost" type="button" data-action="kz-restart">${UI.replay} Ещё партия</button>
           <a class="btn btn-ghost" href="#play/${level.id}">К делу № ${level.id}</a>
           <a class="btn btn-ghost" href="#archive">В дневник</a>`
        : `<button class="btn btn-primary" type="button" data-action="kz-restart" data-autofocus>${UI.replay} Ещё партия</button>
           <a class="btn btn-ghost" href="#play/${level.id}">К делу № ${level.id}</a>
           <a class="btn btn-ghost" href="#archive">В дневник</a>`;
      html = `<div class="modal-scroll">
        <div class="modal-head">
          <span class="modal-kicker">${kicker}</span>
          <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
        </div>
        <div class="complete-top kz-result">
          <span class="seal-badge is-gold">${UI.paw} Победа Кузи</span>
          <div class="complete-title" id="kz-result-title">Три в ряд раскрыты!</div>
          <div class="complete-stars" role="img" aria-label="Звёзды: ${rec.stars} из 3">${starsHtml}</div>
          <div class="stat-row">
            <span>Очки: <b>${kz.score}</b> из ${cfg.target}</span>
            <span>Улики: <b>${Math.min(kz.clue, cfg.clueGoal)}</b> из ${cfg.clueGoal}</span>
            <span>Ходы: <b>${Math.max(0, kz.moves)}</b></span>
            <span>Рекорд: <b>${rec.best}</b></span>
          </div>
          <p class="complete-sub">${rewardLine}</p>
        </div>
        <div class="kz-story">
          <div class="kz-story-head">${UI.paw}<span>Кузя рассказывает</span></div>
          <h3>${story.title}</h3>
          <p>${story.text}</p>
        </div>
        <div class="complete-actions">${actions}</div>
      </div>`;
    } else {
      html = `<div class="modal-scroll">
        <div class="modal-head">
          <span class="modal-kicker">${kicker}</span>
          <button class="modal-x" type="button" data-action="close-modal" aria-label="Закрыть">${UI.close}</button>
        </div>
        <div class="complete-top kz-result">
          <span class="seal-badge is-pending">${UI.paw} Ходы закончились</span>
          <div class="complete-title" id="kz-result-title">Кузя не донюхал</div>
          <p class="complete-sub">Нужно набрать <b>${cfg.target}</b> очков и собрать <b>${cfg.clueGoal}</b> улик «${KZ_TYPES[cfg.clueType].name}».</p>
          <div class="stat-row">
            <span>Очки: <b>${kz.score}</b> из ${cfg.target}</span>
            <span>Улики: <b>${Math.min(kz.clue, cfg.clueGoal)}</b> из ${cfg.clueGoal}</span>
          </div>
        </div>
        <div class="complete-actions">
          <button class="btn btn-primary" type="button" data-action="kz-restart" data-autofocus>${UI.replay} Попробовать снова</button>
          <a class="btn btn-ghost" href="${backHref}">${backLabel}</a>
          <a class="btn btn-ghost" href="${hubHref}">${hubLabel}</a>
        </div>
      </div>`;
    }
    openModal(html, { className: 'is-wide is-kz-result', labelledBy: 'kz-result-title' });
  }

  function restartKuzia() {
    if (kz) {
      const L = kz.L;
      if (isNy(L)) {
        if (currentRoute.name === 'newyear' && currentRoute.n === L.n && currentRoute.stage === 'kuzia') render();
        else location.hash = `#newyear/${L.n}/kuzia`;
        return;
      }
    }
    if (currentRoute.name === 'kuzia') render();
    else if (kz) location.hash = `#kuzia/${kz.L.id}`;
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
    if (play && play.mode === 'active') {
      const wildSlot = e.target.closest ? e.target.closest('[data-wild-item]') : null;
      if (wildSlot) {
        const wid = wildSlot.dataset.wildItem;
        const wa = play.attempt;
        if (!wa.placed.includes(wid) || !wa.assign || wa.assign[wid] !== 'bonus') return;
        if (!play.itemById.has(wid)) return;
        e.preventDefault();
        drag = {
          id: wid, itemEl: wildSlot, isWild: true, pointerId: e.pointerId, pointerType: e.pointerType || 'mouse',
          startX: e.clientX, startY: e.clientY,
          active: false, ghost: null, over: null, w: 0, h: 0,
        };
        try { wildSlot.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        return;
      }
    }
    const itemEl = e.target.closest ? e.target.closest('.item') : null;
    if (!itemEl || !play || play.mode !== 'active') return;
    const id = itemEl.dataset.id;
    if (play.attempt.placed.includes(id)) return;
    if (!play.itemEls.has(id)) return;
    e.preventDefault();
    showItemLabel(id);
    const under = play.blockers && play.blockers.get(id);
    if (under && under.length) {
      blockedTip(itemEl);
      return;
    }
    itemEl.classList.add('is-pressed');
    drag = {
      id, itemEl, pointerId: e.pointerId, pointerType: e.pointerType || 'mouse',
      startX: e.clientX, startY: e.clientY,
      active: false, ghost: null, over: null, w: 0, h: 0,
    };
    try { itemEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }

  function beginDrag(e) {
    if (!drag || !play) return;
    deselect();
    const el = drag.itemEl;
    el.classList.remove('is-pressed');
    const touch = drag.pointerType !== 'mouse';
    const w = el.offsetWidth || 56;
    const h = el.offsetHeight || 56;
    drag.w = w;
    drag.h = h;
    drag.scale = touch ? 1.32 : 1.12;
    drag.lift = touch ? Math.min(78, Math.max(46, h * 0.95)) : 6;
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.style.width = w + 'px';
    ghost.style.height = h + 'px';
    ghost._w = w;
    ghost._h = h;
    ghost.innerHTML = iconSvg(play.itemById.get(drag.id).icon);
    ghost.style.transform = `translate3d(${e.clientX - w / 2}px, ${e.clientY - h / 2 - drag.lift}px, 0) scale(${drag.scale}) rotate(-3deg)`;
    document.body.appendChild(ghost);
    drag.ghost = ghost;
    drag.active = true;
    drag.lastX = e.clientX;
    drag.tilt = -3;
    el.classList.add('is-dragging');
    moveDrag(e.clientX, e.clientY);
  }

  function moveDrag(x, y) {
    if (!drag || !drag.ghost) return;
    const dx = x - (drag.lastX == null ? x : drag.lastX);
    drag.lastX = x;
    drag.tilt = Math.max(-10, Math.min(10, (drag.tilt || 0) * 0.55 + dx * 1.1));
    drag.ghost.style.transform = `translate3d(${x - drag.w / 2}px, ${y - drag.h / 2 - drag.lift}px, 0) scale(${drag.scale}) rotate(${drag.tilt.toFixed(1)}deg)`;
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
    d.itemEl.classList.remove('is-pressed');
    if (!d.active) {
      drag = null;
      if (d.isWild) toggleWildSelection(d.id); else toggleSelection(d.id);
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
    if (drag.itemEl) drag.itemEl.classList.remove('is-dragging', 'is-pressed');
    if (drag.over) drag.over.classList.remove('is-over');
    drag = null;
  }

  /* ─────────────── Действия и маршрутизация ─────────────── */

  function fsElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }
  function fullscreenAvailable() {
    const t = tgApp();
    if (isTg()) return !!(tgVer('8.0') && t && typeof t.requestFullscreen === 'function');
    const el = document.documentElement;
    return !!(el.requestFullscreen || el.webkitRequestFullscreen);
  }
  function tgIsFullscreen() {
    const t = tgApp();
    try { return !!(isTg() && t && typeof t.isFullscreen === 'function' && t.isFullscreen()); } catch (err) { return false; }
  }
  function updateFsButtons() {
    const on = tgIsFullscreen() || !!fsElement();
    $$('.fs-btn').forEach((btn) => {
      btn.dataset.fs = on ? 'on' : 'off';
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Выйти из полноэкранного режима' : 'Открыть во весь экран');
      btn.title = on ? 'Свернуть окно' : 'Во весь экран';
    });
    $$('.toggle-row[data-action="toggle-fullscreen"]').forEach((row) => {
      row.classList.toggle('is-on', on);
      row.setAttribute('aria-checked', String(on));
      const sub = row.querySelector('.toggle-body small');
      if (sub) sub.textContent = on ? 'Игра занимает весь экран' : 'Развернуть на весь экран';
    });
  }
  let tgFsAttempts = 0;
  function ensureTgFullscreen() {
    if (!isTg() || tgFsAttempts >= 2) return;
    const t = tgApp();
    if (!t || typeof t.requestFullscreen !== 'function') return;
    try {
      if (typeof t.isFullscreen === 'function' && t.isFullscreen()) return;
      tgFsAttempts += 1;
      const p = t.requestFullscreen();
      if (p && typeof p.then === 'function') p.then(() => { tgLockSwipes(); updateFsButtons(); }, () => {});
      else tgLockSwipes();
    } catch (err) { tgFsAttempts = 2; }
  }
  function toggleFullscreen() {
    const t = tgApp();
    if (isTg() && t && typeof t.requestFullscreen === 'function') {
      try {
        if (typeof t.isFullscreen === 'function' && t.isFullscreen()) {
          if (typeof t.exitFullscreen === 'function') t.exitFullscreen();
        } else {
          const p = t.requestFullscreen();
          if (p && typeof p.then === 'function') p.then(tgLockSwipes, () => {});
          else tgLockSwipes();
        }
        tgLockSwipes();
        setTimeout(() => { updateFsButtons(); tgLockSwipes(); }, 60);
        setTimeout(() => { tgSafeArea(); updateFsButtons(); tgLockSwipes(); }, 350);
        return;
      } catch (err) { /* пробуем браузерный fullscreen */ }
    }
    const el = document.documentElement;
    try {
      if (fsElement()) {
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (ex) ex.call(document);
      } else {
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) {
          const p = req.call(el);
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      }
    } catch (err) { /* ignore */ }
    setTimeout(updateFsButtons, 60);
  }

  function toggleSound() {
    state.sound = !state.sound;
    save();
    document.body.classList.toggle('sound-on', state.sound);
    $$('.sound-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(state.sound));
      btn.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
    });
    $$('.toggle-row[data-action="toggle-sound"]').forEach((row) => {
      row.classList.toggle('is-on', state.sound);
      row.setAttribute('aria-checked', String(state.sound));
      const ico = row.querySelector('.toggle-ico');
      if (ico) ico.innerHTML = state.sound ? UI.soundOn : UI.soundOff;
      const sub = row.querySelector('.toggle-body small');
      if (sub) sub.textContent = state.sound ? 'Тихие эффекты и фоновая мелодия' : 'Выключено — нажмите, чтобы включить';
    });
    if (state.sound) {
      getAudio();
      ensureMusic();
      sfx.click();
      toast('Звук и музыка включены.', 'good');
    } else {
      stopMusic();
      toast('Звук и музыка выключены.');
    }
  }

  function toggleVibration() {
    state.vibration = state.vibration === false;
    save();
    $$('.toggle-row[data-action="toggle-vibration"]').forEach((row) => {
      row.classList.toggle('is-on', state.vibration);
      row.setAttribute('aria-checked', String(state.vibration));
    });
    tgHaptic('selection');
    sfx.click();
    toast(state.vibration ? 'Вибрация включена.' : 'Вибрация выключена.');
  }

  function handleAction(actEl) {
    const action = actEl.dataset.action;
    switch (action) {
      case 'toggle-sound': toggleSound(); break;
      case 'toggle-vibration': toggleVibration(); break;
      case 'open-help': sfx.click(); openHelp(); break;
      case 'open-settings': sfx.click(); openSettings(); break;
      case 'set-difficulty': setDifficulty(actEl.dataset.diff); break;
      case 'close-modal': closeModal(); break;
      case 'open-completion': openCompletion(false); break;
      case 'replay': startReplay(actEl.dataset.level); break;
      case 'open-book-quiz': sfx.click(); openBookQuiz(actEl.dataset.level); break;
      case 'book-answer': handleBookAnswer(Number(actEl.dataset.idx), actEl, actEl.dataset.level); break;
      case 'kuzia-locked': sfx.error(); toast('Сначала наведите порядок в комнате — тогда откроется «Три в ряд» за Кузю.', ''); break;
      case 'hint': useHint(); break;
      case 'more': loadMoreList(actEl.dataset.list); break;
      case 'cases-filter':
        casesFilter = casesFilterDef(actEl.dataset.filter).id;
        sfx.click();
        tgHaptic('selection');
        refreshCasesList();
        { const chip = $('.cases-chip.is-on'); if (chip) chip.focus({ preventScroll: true }); }
        break;
      case 'cases-clear':
        clearCasesSearch();
        sfx.click();
        refreshCasesList();
        { const input = document.getElementById('cases-search'); if (input) input.focus(); }
        break;
      case 'cases-reset':
        casesFilter = 'all';
        clearCasesSearch();
        sfx.click();
        refreshCasesList();
        { const input = document.getElementById('cases-search'); if (input) input.focus(); }
        break;
      case 'sniff': useSniff(); break;
      case 'kz-tile': kzTap(Number(actEl.dataset.idx)); break;
      case 'kz-nose': kzNose(); break;
      case 'kz-restart': restartKuzia(); break;
      case 'memory-card': memFlip(Number(actEl.dataset.idx)); break;
      case 'ny-restart-memory': sfx.click(); restartMemory(); break;
      case 'open-ny-completion': sfx.click(); openNyCompletion(Number(actEl.dataset.n)); break;
      case 'archive-tab': sfx.click(); openArchiveTab(actEl.dataset.tab); break;
      case 'refresh-rating': sfx.click(); loadRating(true); break;
      case 'rating-scope': {
        const rawScope = actEl.dataset.scope;
        const sc = rawScope === 'week' ? 'week' : rawScope === 'friends' ? 'friends' : 'all';
        if (sc !== ratingScope) { sfx.click(); ratingScope = sc; loadRating(false); }
        break;
      }
      case 'share-rating': sfx.click(); shareRating(); break;
      case 'invite-friend': sfx.click(); shareInvite(); break;
      case 'share-case': sfx.click(); shareCase(actEl.dataset.level); break;
      case 'share-quests': sfx.click(); shareQuests(); break;
      case 'share-trophies': sfx.click(); shareTrophies(); break;
      case 'share-dossier': sfx.click(); shareDossier(); break;
      case 'share-daily': sfx.click(); shareDaily(); break;
      case 'refresh-dossier': sfx.click(); loadDossierRemote(true); break;
      case 'quest-claim': claimQuest(actEl.dataset.id); break;
      case 'chronicle-day': sfx.click(); selectChronicleDay(actEl.dataset.day); break;
      case 'daily-choice': answerDaily(Number(actEl.dataset.choice)); break;
      case 'card-open': openCardModal(actEl.dataset.level); break;
      case 'secret': openSecret(actEl); break;
      case 'bonus': openBonus(actEl); break;
      case 'toggle-fullscreen': sfx.click(); toggleFullscreen(); break;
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
    const linkEl = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (linkEl) sfx.page();
    const wildSlot = e.target.closest ? e.target.closest('[data-wild-item]') : null;
    if (wildSlot) {
      if (e.detail === 0) toggleWildSelection(wildSlot.dataset.wildItem);
      return;
    }
    const boxEl = e.target.closest ? e.target.closest('.box') : null;
    if (boxEl) { handleBoxClick(boxEl); return; }
    const itemEl = e.target.closest ? e.target.closest('.item') : null;
    if (itemEl && e.detail === 0) toggleSelection(itemEl.dataset.id);
  }

  function onInput(e) {
    const t = e.target;
    if (!t || t.id !== 'cases-search') return;
    casesQuery = t.value.slice(0, 80);
    if (t.value !== casesQuery) t.value = casesQuery;
    refreshCasesList();
  }

  function onKeyDown(e) {
    if (e.key === 'Escape' && e.target && e.target.id === 'cases-search' && casesQuery) {
      e.preventDefault();
      clearCasesSearch();
      refreshCasesList();
      return;
    }
    if (currentRoute.name === 'book' && !modal && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      const t = e.target && e.target.closest ? e.target.closest('input,textarea,select') : null;
      if (!t && bookView) {
        const next = bookView.page + (e.key === 'ArrowRight' ? 1 : -1);
        if (next >= 0 && next < bookView.pages.length) { e.preventDefault(); bookTurn(e.key === 'ArrowRight' ? 1 : -1); }
      }
      return;
    }
    if (modal) {
      if (e.key === 'Escape') {
        if (modal.dismissible) { e.preventDefault(); closeModal(); }
        return;
      }
      if (e.key === 'Tab') { trapFocus(e); return; }
    }
    const tabBtn = e.target && e.target.closest ? e.target.closest('.archive-tab') : null;
    if (tabBtn && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End')) {
      const idx = ARCHIVE_TABS.findIndex((t) => t.id === tabBtn.dataset.tab);
      if (idx >= 0) {
        e.preventDefault();
        let nextIdx = idx;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % ARCHIVE_TABS.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + ARCHIVE_TABS.length) % ARCHIVE_TABS.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = ARCHIVE_TABS.length - 1;
        const next = ARCHIVE_TABS[nextIdx];
        openArchiveTab(next.id);
        const el = document.getElementById(`arch-tab-${next.id}`);
        if (el) el.focus();
      }
      return;
    }
    if (e.key === 'Escape' && (selectedId || selectedWildId)) { deselect(); }
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/');
    const name = parts[0];
    if (name === 'cases') return { name: 'cases' };
    if (name === 'archive') {
      const tab = parts[1] && ARCHIVE_TABS.some((t) => t.id === parts[1]) ? parts[1] : 'lore';
      return { name: 'archive', tab };
    }
    if (name === 'book') {
      const id = parseInt(parts[1], 10);
      const page = parseInt(parts[2], 10) || 1;
      if (id > 0) return { name: 'book', id, page };
      return { name: 'archive', tab: 'book' };
    }
    if (name === 'play') {
      const id = parseInt(parts[1], 10);
      if (id) return { name: 'play', id };
      return { name: 'cases' };
    }
    if (name === 'kuzia') {
      const id = parseInt(parts[1], 10);
      if (id) return { name: 'kuzia', id };
      return { name: 'cases' };
    }
    if (name === 'newyear') {
      const n = parseInt(parts[1], 10);
      if (!(n > 0)) return { name: 'newyear', n: 0, stage: 'hub' };
      const sub = parts[2];
      return { name: 'newyear', n, stage: sub === 'kuzia' || sub === 'memory' ? sub : 'room' };
    }
    return { name: 'home' };
  }

  let mainScrollRaf = 0;
  let pageLayoutObs = null;
  function updateScrollProgress() {
    mainScrollRaf = 0;
    const bar = document.querySelector('.header-progress');
    const main = document.getElementById('main');
    if (!bar || !main) return;
    const max = main.scrollHeight - main.clientHeight;
    const p = max > 4 ? Math.min(1, Math.max(0, main.scrollTop / max)) : 0;
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
    bar.classList.toggle('is-on', p > 0.004);
  }
  function scheduleScrollProgress() {
    if (!mainScrollRaf) mainScrollRaf = requestAnimationFrame(updateScrollProgress);
  }

  function markPageIn() {
    const page = document.querySelector('#app .page');
    if (page) page.classList.add('is-page-in');
    scheduleScrollProgress();
    // Высота страницы меняется после ленивой подгрузки списков — пересчитываем полосу прогресса.
    if (typeof ResizeObserver === 'function') {
      if (pageLayoutObs) pageLayoutObs.disconnect();
      pageLayoutObs = new ResizeObserver(scheduleScrollProgress);
      if (page) pageLayoutObs.observe(page);
    }
  }

  // Плавный переход между разделами через View Transitions API (если доступен).
  const routeKeyOf = (r) => (r ? [r.name, r.tab || '', r.id || '', r.n || '', r.stage || '', r.page || ''].join(':') : '');
  let vtSeq = 0;
  function renderRoute() {
    const next = parseRoute();
    const prev = currentRoute || { name: 'home' };
    const bothBook = prev.name === 'book' && next.name === 'book';
    const canVt = typeof document.startViewTransition === 'function'
      && !lowFxOn() && !reduceMotion() && !document.hidden && !bothBook
      && routeKeyOf(prev) !== routeKeyOf(next)
      && !!document.querySelector('#app .page');
    if (!canVt) { render(); return; }
    const root = document.documentElement;
    const seq = ++vtSeq;
    root.classList.add('is-vt');
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (seq === vtSeq) root.classList.remove('is-vt');
    };
    const safety = setTimeout(finish, 900);
    try {
      const tr = document.startViewTransition(() => { render(); });
      if (tr && tr.finished && tr.finished.then) tr.finished.then(() => { clearTimeout(safety); finish(); }, () => { clearTimeout(safety); finish(); });
      else { clearTimeout(safety); finish(); }
    } catch (err) { clearTimeout(safety); finish(); render(); }
  }

  function render() {
    cleanupPlay();
    cleanupKuzia();
    cleanupMemory();
    cleanupLists();
    cleanupBook();
    clearModalDOM();
    document.body.classList.toggle('sound-on', state.sound);

    let route = parseRoute();
    const app = document.getElementById('app');
    if (!app) return;

    if (route.name === 'newyear') {
      if (!NY_LEVELS.length) { location.replace('#home'); return; }
      if (!route.n) {
        currentRoute = route;
        document.title = 'Новогодняя игра · Граф Аверин';
        app.innerHTML = headerHTML('home') + `<main id="main" tabindex="-1">${newyearHubHTML()}</main>`;
        markPageIn();
        window.scrollTo(0, 0);
        syncTgChrome();
        return;
      }
      const level = NY_BY_N.get(route.n);
      if (!level) { location.replace('#newyear'); return; }
      if (!isUnlocked(level)) {
        toast(`Сначала пройдите новогоднее дело № ${level.n - 1} — тогда откроется дело № ${level.n}.`, 'bad');
        location.replace('#newyear');
        return;
      }
      const stage = route.stage || 'room';
      if (stage === 'kuzia') {
        if (!roomDone(level.id)) {
          toast(`Сначала наведите порядок в комнате новогоднего дела № ${level.n} — тогда откроется «Три в ряд».`, 'bad');
          location.replace(`#newyear/${level.n}`);
          return;
        }
        currentRoute = route;
        document.title = `Три в ряд · ${level.title} · Граф Аверин`;
        app.innerHTML = headerHTML('home') + `<main id="main" tabindex="-1">${kuziaHTML(level)}</main>`;
        markPageIn();
        setupKuzia(level);
        window.scrollTo(0, 0);
        syncTgChrome();
        return;
      }
      if (stage === 'memory') {
        if (!kuziaWon(level.id)) {
          toast(`Сначала выиграйте в «Три в ряд» в новогоднем деле № ${level.n} — тогда откроется «Мемори Сеи и Фриды».`, 'bad');
          location.replace(`#newyear/${level.n}/kuzia`);
          return;
        }
        currentRoute = route;
        document.title = `Мемори Сеи и Фриды · ${level.title} · Граф Аверин`;
        app.innerHTML = headerHTML('home') + `<main id="main" tabindex="-1">${memoryHTML(level)}</main>`;
        markPageIn();
        setupMemory(level);
        window.scrollTo(0, 0);
        syncTgChrome();
        return;
      }
      currentRoute = route;
      document.title = `${level.title} · Новогодняя игра · Граф Аверин`;
      const bag = bagOf(level);
      const result = bag.results[level.id] || null;
      let attempt = bag.attempts[level.id] || null;
      if (!attempt && !result) {
        attempt = freshAttempt();
        bag.attempts[level.id] = attempt;
        save();
      }
      if (attempt) reconcileAttempt(level, attempt, roomFor(level));
      const mode = attempt ? 'active' : 'done';
      app.innerHTML = headerHTML('home') + `<main id="main" tabindex="-1">${playHTML(level, mode, attempt, result)}</main>`;
      markPageIn();
      setupPlay(level);
      window.scrollTo(0, 0);
      syncTgChrome();
      return;
    }

    if (route.name === 'kuzia') {
      const level = LEVELS.find((l) => l.id === route.id);
      if (!level) { location.replace('#cases'); return; }
      if (!isUnlocked(level)) {
        toast('Сначала закройте предыдущее дело — тогда откроются игры этого.', 'bad');
        location.replace('#cases');
        return;
      }
      if (!roomDone(level.id)) {
        toast(`Сначала наведите порядок в комнате дела № ${level.id} — тогда откроется «Три в ряд».`, 'bad');
        location.replace(`#play/${level.id}`);
        return;
      }
      currentRoute = route;
      document.title = `Кузины расследования · ${level.title} · Граф Аверин`;
      app.innerHTML = headerHTML('cases') + `<main id="main" tabindex="-1">${kuziaHTML(level)}</main>`;
      markPageIn();
      setupKuzia(level);
      window.scrollTo(0, 0);
      syncTgChrome();
      return;
    }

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
      if (attempt) reconcileAttempt(level, attempt, roomFor(level));
      const mode = attempt ? 'active' : 'done';
      app.innerHTML = headerHTML('cases') + `<main id="main" tabindex="-1">${playHTML(level, mode, attempt, result)}</main>`;
      markPageIn();
      setupPlay(level);
      window.scrollTo(0, 0);
      syncTgChrome();
      return;
    }

    if (route.name === 'book') {
      const level = LEVELS.find((l) => l.id === route.id);
      if (!level) { location.replace('#archive/book'); return; }
      const quizReady = isUnlocked(level) && roomDone(level.id) && kuziaWon(level.id);
      if (!isClosed(level.id) && !quizReady) {
        toast(`Рассказ № ${level.id} откроется после закрытия дела № ${level.id}.`, 'bad');
        location.replace('#archive/book');
        return;
      }
      const story = bookStory(level.id);
      currentRoute = { name: 'book', id: level.id, page: route.page || 1 };
      document.title = `${story.title} · Книга · Граф Аверин`;
      app.innerHTML = headerHTML('archive') + `<main id="main" class="main-book" tabindex="-1">${bookReaderHTML(level, story)}</main>`;
      setupBookReader(level, story, route.page || 1);
      markPageIn();
      window.scrollTo(0, 0);
      syncTgChrome();
      return;
    }

    if (route.name === 'cases') {
      currentRoute = route;
      document.title = 'Дела · Граф Аверин';
      app.innerHTML = headerHTML('cases') + `<main id="main" tabindex="-1">${casesHTML()}</main>`;
      setupLists();
    } else if (route.name === 'archive') {
      currentRoute = route;
      const canon = route.tab === 'lore' ? '#archive' : `#archive/${route.tab}`;
      if (location.hash !== canon) history.replaceState(null, '', canon);
      document.title = 'Дневник сыщика · Граф Аверин';
      app.innerHTML = headerHTML('archive') + `<main id="main" tabindex="-1">${archiveHTML(route.tab)}</main>`;
      setupLists();
      centerActiveArchiveTab();
      if (route.tab === 'daily') loadDailyRemote(false);
      if (route.tab === 'dossier') {
        loadDossierRemote(false);
        if (pendingQuestsFocus) {
          pendingQuestsFocus = false;
          requestAnimationFrame(() => requestAnimationFrame(scrollToQuestsCard));
        }
      }
    } else {
      currentRoute = { name: 'home' };
      if (location.hash !== '#home') history.replaceState(null, '', '#home');
      document.title = 'Граф Аверин · Уютные дела';
      app.innerHTML = headerHTML('home') + `<main id="main" class="main-home" tabindex="-1">${homeHTML()}</main>`;
    }
    markPageIn();
    window.scrollTo(0, 0);
    syncTgChrome();
  }

  /* ─────────────── Слушатели и запуск ─────────────── */

  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('pointerdown', onBookPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: false });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointerup', onBookPointerUp);
  window.addEventListener('pointercancel', (e) => { if (bookSwipe && e.pointerId === bookSwipe.id) bookSwipe = null; });
  window.addEventListener('pointercancel', onPointerCancel);
  window.addEventListener('resize', scheduleBookRelayout);
  window.addEventListener('blur', () => { if (drag) onPointerCancel(); });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('focus', tgLockSwipes);
  window.addEventListener('pageshow', tgLockSwipes);
  window.addEventListener('hashchange', renderRoute);
  window.addEventListener('resize', () => {
    scheduleScrollProgress();
    centerActiveArchiveTab();
  });
  document.addEventListener('scroll', (e) => {
    if (e.target && e.target.id === 'main') scheduleScrollProgress();
  }, true);

  document.addEventListener('visibilitychange', () => { if (!document.hidden) tgLockSwipes(); });
  document.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  document.addEventListener('keydown', unlockAudio, { capture: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      save();
      flushRemoteSaves();
      stopMusic();
    } else {
      ensureMusic();
      if (play && play.mode === 'active') updateSniffUI();
      questsClockTick();
      syncTgChrome();
      // Вернулись в игру на открытом рейтинге — тихо обновляем таблицу, без скелетона.
      if (currentRoute.name === 'archive' && currentRoute.tab === 'rating' && isTg() && tgServerless()) {
        const board = document.querySelector('[data-rating]');
        if (board && !board.querySelector('.rating-skeleton')) loadRating(true);
      }
    }
  });
  document.addEventListener('fullscreenchange', updateFsButtons);
  document.addEventListener('webkitfullscreenchange', updateFsButtons);
  window.addEventListener('online', () => {
    serverRetry = 0;
    flushRemoteSaves();
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewport);
    window.visualViewport.addEventListener('scroll', syncViewport);
    syncViewport();
  }

  if (!isTg() && !location.hash) history.replaceState(null, '', '#home');

  function startApp() {
    initPerfGuard();
    if (isTg()) {
      tgInit();
      startParamRoute();
      if (pendingRef) {
        const ref = pendingRef;
        pendingRef = '';
        if (tgServerless()) serverCall('referral', { ref }, 7000);
      }
    } else document.documentElement.classList.toggle('no-fs', !fullscreenAvailable());
    document.body.classList.toggle('sound-on', state.sound);
    if (!location.hash) history.replaceState(null, '', launchHash());
    syncTrophies(false);
    render();
    updateFsButtons();
    syncTgChrome();
    if (!questsClockTimer) {
      questsClockTimer = setInterval(() => { if (!document.hidden) questsClockTick(); }, 1000);
    }
  }

  // В Telegram сначала подтягиваем облако и serverless-копию, затем рисуем экран.
  // Если хранилище ответило позже таймаута, более свежий прогресс применяется
  // с перерисовкой, а не только в памяти (иначе UI расходился бы с state).
  if (isTg() && (tgApp().CloudStorage || tgServerless())) {
    const canCloud = !!tgApp().CloudStorage;
    const canServer = !!tgServerless();
    let started = false;
    let cloudDone = !canCloud;
    let serverDone = !canServer;
    let fallback = 0;
    const remote = { cloud: null, server: null };

    const adopt = (raw) => {
      if (!raw || typeof raw !== 'object') return false;
      const incoming = sanitizeState(raw);
      const myUid = tgUid();
      if (myUid && incoming.uid && incoming.uid !== myUid) return false;
      if ((Number(incoming.ts) || 0) <= (Number(state.ts) || 0)) return false;
      if (myUid) incoming.uid = myUid;
      state = incoming;
      try { syncTrophies(false); } catch (err) { /* ignore */ }
      try { localStorage.setItem(saveKey(), JSON.stringify(state)); } catch (err) { /* ignore */ }
      return true;
    };

    const pushIfLocalNewer = () => {
      const localTs = Number(state.ts) || 0;
      if (canCloud && localTs > (Number(remote.cloud && remote.cloud.ts) || 0)) scheduleTgCloudSave(0);
      if (canServer && localTs > (Number(remote.server && remote.server.ts) || 0)) scheduleServerSave(0);
    };

    const start = () => {
      if (started) return;
      started = true;
      clearTimeout(fallback);
      startApp();
      pushIfLocalNewer();
    };

    const settle = (source, raw) => {
      if (source === 'cloud') { cloudDone = true; tgCloudReady = true; }
      else { serverDone = true; serverReady = true; }
      const incoming = raw && typeof raw === 'object' ? raw : null;
      remote[source] = incoming;
      const applied = incoming ? adopt(incoming) : false;

      if (!started) {
        if (cloudDone && serverDone) start();
        return;
      }
      if (applied) {
        if (modal) closeModal(true);
        render();
        toast(source === 'cloud' ? 'Прогресс восстановлен из облака Telegram.' : 'Прогресс восстановлен с сервера.', 'good');
      }
      pushIfLocalNewer();
    };

    fallback = setTimeout(() => {
      if (started) return;
      // Не блокируем запуск навсегда: разрешаем сохранение, поздний ответ обработает settle().
      tgCloudReady = true;
      serverReady = true;
      start();
    }, 1800);

    if (canCloud) tgCloudLoad((cloud) => settle('cloud', cloud));
    if (canServer) {
      serverCall('progress', { op: 'load' }, 6500).then((res) => {
        settle('server', res && res.progress && typeof res.progress === 'object' ? res.progress : null);
      });
    }
  } else {
    startApp();
  }

  // PWA: офлайн-кеш и запуск с экрана «Домой» (работает на HTTPS или localhost)
  if ('serviceWorker' in navigator) {
    let swReloading = false;
    let swToastShown = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloading) location.reload();
    });
    const offerUpdate = (worker) => {
      if (!worker || swToastShown || !navigator.serviceWorker.controller) return;
      swToastShown = true;
      toast('Вышла новая версия игры', '', {
        sticky: true,
        action: {
          label: 'Обновить',
          onClick: () => {
            swReloading = true;
            try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch (err) { /* ignore */ }
            setTimeout(() => { if (swReloading) location.reload(); }, 900);
          },
        },
      });
    };
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        if (reg.waiting) offerUpdate(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed') offerUpdate(nw);
          });
        });
      }).catch(() => {});
    });
  }
})();
