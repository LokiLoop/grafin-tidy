/* Граф Аверин · Уютные дела — 290 сгенерированных дел (№ 11–300).
   Детерминированно строятся из пулов: комнаты 1–10, 16 предметов, 4 коробки,
   тайник Кузи и вывод сыщика. Подключается до data.js. */
(function () {
  'use strict';

  const ICONS = window.ICONS || {};
  const FIRST = 11;
  const LAST = 300;

  /* ─────────────── Детерминированный генератор ─────────────── */

  function makeRng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const PLACES = [
    'Кабинет', 'Гостиная', 'Кухня', 'Особняк', 'Усадьба', 'Квартира', 'Мастерская', 'Лавка',
    'Библиотека', 'Аптека', 'Контора', 'Флигель', 'Мансарда', 'Чердак', 'Подвал', 'Номер',
    'Галерея', 'Оранжерея', 'Дача', 'Таможня', 'Кузница', 'Пекарня', 'Фотография', 'Редакция', 'Театр',
  ];
  const ANCHORS = [
    'на Фонтанке', 'на Мойке', 'на Невском', 'на Литейном', 'на Садовой', 'на Васильевском',
    'на Петроградке', 'на Большой Морской', 'на Малой Морской', 'на Гороховой', 'на Вознесенском',
    'на Итальянской', 'на Охте', 'в Коломне', 'в Гавани', 'у Пяти углов', 'у Сенной',
    'у Семёновского плаца', 'на Выборгской стороне', 'за Невской заставой', 'на Крестовском',
    'на Аптекарском', 'на Шпалерной', 'на Разъезжей', 'на Знаменской',
  ];
  const OWNERS = [
    'Синицыных', 'Петровых', 'Смирновых', 'Перовых', 'Дубковых', 'Сомовых', 'Кузьминых', 'Орловых',
    'Волковых', 'Лисицыных', 'Зайцевых', 'Морозовых', 'Лебедевых', 'Соколовых', 'Волгиных',
    'Тихомировых', 'Мельниковых', 'Головиных', 'Шуваловых', 'Гагариных', 'Нарышкиных', 'Апраксиных',
    'Строгановых', 'Чичериных', 'Вяземских', 'Кропоткиных', 'Муравьёвых', 'Толстых', 'Баратынских', 'Яковлевых',
  ];
  const THEMES = [
    'Пропавшая брошь', 'Тайна старого письма', 'Ключ от чужой двери', 'Разбитая ваза',
    'Украденный портсигар', 'Записка без подписи', 'Следы на паркете', 'Пропавший фарфоровый кот',
    'Чужая тень в окне', 'Ночной гость', 'Сумка с двойным дном', 'Письмо из прошлого',
    'Пропавшие часы', 'Осколок зеркала', 'Секрет шкатулки', 'Сорванный замок',
    'Случай на лестнице', 'Пыль на подоконнике', 'Кто-то был здесь вчера', 'Пропавшая рукопись',
    'Воришка с чёрного хода', 'Дело о красном шарфе', 'Таинственный постоялец', 'Пропавший рецепт',
    'Скандал в гостиной', 'Пропажа в аптеке', 'Незнакомец у ворот', 'Следы на чердаке',
    'Сгоревшая записка', 'Кукла без банта', 'Портрет неизвестной', 'Клетка с секретом',
    'Потерянный медальон', 'Ошибка почтальона', 'Долг чести', 'Пропавший колокольчик',
    'Тайна зелёной лампы', 'Дело о пустом ящике', 'Кто разбил окно', 'Пропавший дневник',
    'Странный заказ', 'Подарок с сюрпризом', 'Ночь накануне бала', 'Случай в библиотеке',
    'Похищение рукописи', 'Тайна двух ключей', 'Лишний гость', 'Шёпот в коридоре',
    'Пропавшая шляпа', 'Дело о белом коте',
  ];
  const THEME_PREP = [
    'речь о деле «%s»', 'надо разобраться в истории «%s»', 'всё упирается в «%s»',
    'без разбора «%s» не обойтись', 'Аверин чует подвох в «%s»',
  ];
  const DESCS = [
    'Аверин приезжает в «{title}»: у {owner} беда — {themeLower}. Кузя первым берётся обнюхивать углы, а вам предстоит разобрать завалы и найти улики.',
    'В «{title}» переполох: {themeLower}. Пока хозяева спорят, граф Аверин молча осматривает комнату — и просит вас помочь с беспорядком.',
    '«{title}» встречает запахом чая и тайной. У {owner} {themeLower}; Аверин берётся за дело, а Кузя уже присматривается к самому подозрительному углу.',
    'Стоит Аверину переступить порог «{title}», как становится ясно: {themeLower}. Разложите вещи по коробкам — и комната расскажет, что здесь случилось.',
    'В «{title}» тихо лишь до первой находки. {themeCap}: у {owner} нет покоя, а у сыщика — готовый вопрос к комнате.',
    'Дело приводит Аверина в «{title}». Здесь {themeLower}, и каждая безделушка может оказаться уликой. Помогите навести порядок, пока Кузя не съел последний пирожок.',
    '«{title}» — место уютное, но с секретом: {themeLower}. Аверин осматривает комнату не спеша, а вам нужно найти все предметы и разложить их по коробкам.',
  ];
  const HELPERS = [
    'В комнате всё вверх дном: улики перемешались с уютными мелочами. Разложите всё по коробкам — и станет легче дышать.',
    'Кузя уже обнюхал углы и уверен: среди этого хаоса спрятано не меньше шестнадцати важных вещей. Найдём и разложим?',
    'Каждая вещь здесь на своём месте лишь наполовину. Найдите предметы и отправьте их в подходящие коробки.',
    'Аверин просит не торопиться: сначала находим все вещи, потом раскладываем по категориям. Ошибиться не страшно — Кузя подскажет.',
    'Комната ждёт порядка. Присматривайтесь к полкам, столам и тёмным углам: вещи не всегда лежат там, где им положено.',
    'Пока Аверин размышляет, наведите порядок: шестнадцать предметов ждут своих коробок. И не забудьте про тайник Кузи.',
  ];
  const CLEAN_HELPERS = [
    'Вот это я понимаю — порядок! Даже див притих.',
    'Комната сияет, вещи на местах, а Кузя довольно жмурится. Остался вывод сыщика.',
    'Уют вернулся в комнату. Теперь можно не спеша подумать над делом.',
    'Кажется, даже чай в чашке стал вкуснее. Порядок — лучшее лекарство от петербургской хандры.',
    'Полы блестят, коробки полны, а на душе легко. Аверин одобрительно кивает.',
    'Комната снова дышит спокойствием. Самое время сделать вывод сыщика.',
  ];
  const NOTES = [
    'Порядок в вещах — первый шаг к порядку в мыслях.',
    'В чужом доме всё рассказывает о хозяевах. Даже чай.',
    'Кузя редко ошибается в запахах, а Аверин — в людях.',
    'Иногда улика лежит прямо под носом, между вареньем и письмом.',
    'Терпение — половина расследования. Вторая половина — чай.',
    'В Петербурге туман скрывает многое. Но не беспорядок.',
    'Дом — это не стены, а вещи, которые помнят своих хозяев.',
    'Кто-то теряет перчатку, кто-то — целую историю.',
    'Каждая мелочь в комнате — слово в большой беседе.',
    'Не спеши обвинять: сначала разберись, где чья вещь.',
    'Демоны любят рыбу, коты — тепло, а сыщики — вопросы без ответов.',
    'Внимательный взгляд стоит дороже трёх подсказок.',
    'Утро вечера мудренее, а убранная комната — мудренее вдвойне.',
    'За каждым красивым фасадом найдётся ящик с неразобранными бумагами.',
    'Спокойствие приходит, когда каждая вещь знает своё место.',
    'В хорошем доме пахнет выпечкой и немного тайной.',
    'Кузя считает: если вещь потерялась, значит, она спряталась сама.',
    'Сначала приглядись, потом спрашивай.',
    'Верный вывод любит тишину и чистый стол.',
    'Загадка — это всего лишь беспорядок, на который посмотрели внимательно.',
    'Кто-то разбрасывает вещи, кто-то собирает по ним историю.',
    'Чай остывает быстро, а хорошие вопросы — никогда.',
    'На Фонтанке все знают друг друга в лицо. Почти все.',
    'В каждом тайнике — не только находка, но и новый вопрос.',
  ];
  const FIND_BASES = [
    'обрывок письма', 'серебряная пуговица', 'след от когтей', 'засохшая веточка сирени',
    'пятнышко типографской краски', 'лоскут алого сукна', 'монета с двуглавым орлом', 'обломок гребешка',
    'булавка с зелёным камнем', 'уголок игральной карты', 'след воска на полу', 'ключ без бирки',
    'обрывок ленты', 'потемневшая пуговица', 'пёрышко галки', 'сколотая глина',
    'перстенёк с гравировкой', 'клочок рецепта', 'ниточка бисера', 'страничка с пометками на полях',
    'фарфоровая запонка', 'клочок кружева', 'копчёная этикетка', 'стеклянная бусина',
    'записка на салфетке', 'медная застёжка', 'обломок веера', 'след от чернил',
    'бумажная мишень', 'театральный билет',
  ];
  const FIND_DETAILS = [
    'с гербом Авериных', 'из шкатулки баронессы', 'в засохшем воске', 'с монограммой «А»',
    'из-под половицы', 'с запахом лаванды', 'в пятнах чернил', 'с тонкой гравировкой',
    'из бархатного футляра', 'с отпечатком пальца', 'в пыльце сирени', 'с обрывком нитки',
    'из аптечного ящика', 'с закруглённым краем', 'в каплях воска', 'из библиотечного стола',
    'с надписью на полях', 'из коробки с чаем', 'с присохшей бумагой', 'из-под старого ковра',
    'с зазубриной', 'в бахроме шали', 'из почтовой сумки', 'с биркой лавки',
  ];
  const SECRET_TEXTS = [
    'Кузя обнюхал комнату дела «{title}» и подтвердил: {themeLower}. В тайнике нашлась находка — {find}. Аверин велит приобщить её к делу и не спускать глаз с хозяев.',
    'Под плинтусом в деле «{title}» обнаружилась находка: {find}. Похоже, {themeLower}; сыщик уже строит догадки.',
    'Тайник в деле «{title}» выдал себя лёгким скрипом. Внутри — {find}. Осталось понять, какое отношение это имеет к теме «{theme}».',
    'Кузя гордо положил на стол находку: {find}. В деле «{title}» такого не теряют случайно — {themeLower}.',
    'В укромном уголке дела «{title}» спрятано доказательство: {find}. Аверин задумчиво вертит его в пальцах — {themeLower}.',
    'За картиной в деле «{title}» Кузя нащупал тайник, а в нём — {find}. Теперь ясно: {themeLower}.',
    'Солнечный луч выхватил из темноты находку: {find}. Дело «{title}» сразу перестало быть загадкой: {themeLower}.',
    'В деле «{title}» скрипнула половица, и из щели показалась находка — {find}. Кузя только хвостом махнул: {themeLower}.',
    'Из-под дивана в деле «{title}» показалась находка: {find}. «Пахнет разгадкой», — заявил Кузя, а Аверин кивнул: {themeLower}.',
    'На подоконнике в деле «{title}» лежала находка — {find}. Похоже, её оставили нарочно: {themeLower}.',
    'В деле «{title}» за отставшими обоями обнаружилась находка: {find}. Аверин записал в блокнот: {themeLower}.',
    'Часы пробили полдень, когда Кузя принёс в зубах находку: {find}. Дело «{title}» того и ждало: {themeLower}.',
  ];
  const QUOTES = [
    ['Это, Кузя, наш мирный договор.', 'Аверин — Кузе, часть третья, глава 9'],
    ['Кот, заметив внимание к своей персоне, лениво приоткрыл зеленый глаз и зевнул, обнажая внушительные острые клыки.', 'Часть первая'],
    ['Дома вкусно пахло тушеным мясом и какой-то выпечкой.', 'Часть первая'],
    ['Сара – друг Алеши. А друзей мы не продаем.', 'Анастасия, часть третья, глава 4'],
    ['Вам должно быть известно, что я не нарушаю закон даже за очень большие деньги.', 'Аверин — графу Синицыну, часть первая, глава 7'],
    ['Вот и все. Теперь вы оба свободны.', 'Аверин, часть вторая, глава 9'],
    ['И главное оружие колдуна – это его воля.', 'Аверин, часть третья, глава 2'],
    ['Я не хочу больше подчиняться хозяину, которого презираю.', 'Кузя, часть третья, глава 3'],
    ['Но он верит мне. Верит в меня.', 'Аверин о Кузе, часть третья, глава 2'],
    ['Я… понимаете, я хочу освободиться сам и освободить всех дивов.', 'Кузя, часть третья, глава 14'],
  ];
  const SECRET_POS = {
    1: [8, 18], 2: [7, 43], 3: [8, 20], 4: [7, 60], 5: [93, 34],
    6: [94, 88], 7: [95, 86], 8: [94, 90], 9: [95, 88], 10: [94, 86],
  };
  const BGPOS = ['50% 40%', '50% 42%', '50% 35%', '50% 38%', '50% 34%', '50% 44%'];

  /* ─────────────── Коробки-категории ─────────────── */

  const CATALOG = [
    { id: 'evidence', name: 'Улики', color: '#8f3b32', soft: '#f2dcd2', pool: [
      ['magnifier', 'Лупа'], ['photo', 'Фотоснимок'], ['key', 'Ключ'], ['notebook', 'Блокнот'],
      ['whistle', 'Свисток'], ['handcuffs', 'Наручники'], ['flashlight', 'Фонарик'],
    ] },
    { id: 'papers', name: 'Бумаги', color: '#4a5a7a', soft: '#dde3ef', pool: [
      ['letter', 'Письмо'], ['folder', 'Папка'], ['stamp', 'Печать'], ['note', 'Записка'],
      ['typewriter', 'Пишущая машинка'], ['glasses', 'Очки'], ['book', 'Книга'], ['notebook', 'Блокнот'],
    ] },
    { id: 'magic', name: 'Магия', color: '#5a3d86', soft: '#e3daf0', pool: [
      ['orb', 'Хрустальный шар'], ['cards', 'Карты'], ['amulet', 'Амулет'], ['rune', 'Руна'],
      ['crystal', 'Кристалл'], ['stardust', 'Звёздная пыль'], ['shard', 'Осколок льда'], ['potion', 'Пузырёк'],
    ] },
    { id: 'tea', name: 'К чаю', color: '#996223', soft: '#f3e4c8', pool: [
      ['cup', 'Чашка'], ['teapot', 'Чайник'], ['sugar_bowl', 'Сахарница'], ['samovar', 'Самовар'],
      ['spoon', 'Серебряная ложка'], ['jam', 'Варенье'], ['lemon', 'Лимон'],
    ] },
    { id: 'baking', name: 'Выпечка', color: '#a86a2a', soft: '#f6e5c8', pool: [
      ['pirozhok', 'Пирожок'], ['vatrushka', 'Ватрушка'], ['sushki', 'Сушки'], ['plyushka', 'Плюшка'],
      ['cake', 'Торт'], ['apple', 'Яблоко'],
    ] },
    { id: 'kuzia', name: 'Кузя', color: '#2c6565', soft: '#d8e8e3', pool: [
      ['fish', 'Рыбка'], ['yarn', 'Клубок'], ['feather', 'Перо'], ['mouse', 'Мышка'],
      ['collar', 'Ошейник'], ['blanket', 'Плед'],
    ] },
    { id: 'china', name: 'Китайский уголок', color: '#3f6b45', soft: '#dfead9', pool: [
      ['vase', 'Ваза с цветами'], ['screen', 'Ширма'], ['lantern_cn', 'Китайский фонарь'], ['fan', 'Веер'],
    ] },
    { id: 'light', name: 'Свет', color: '#a66a1e', soft: '#f6e6c8', pool: [
      ['candle', 'Свеча'], ['candelabra', 'Канделябр'], ['lantern', 'Фонарь'], ['matches', 'Спички'],
      ['flashlight', 'Фонарик'],
    ] },
    { id: 'medicine', name: 'Аптечка', color: '#2f6b6b', soft: '#d9ecea', pool: [
      ['bandage', 'Бинт'], ['hotwater', 'Грелка'], ['scarf', 'Шарф'], ['blanket', 'Плед'], ['potion', 'Пузырёк'],
    ] },
    { id: 'pets', name: 'Питомцы', color: '#4f6b2f', soft: '#e2ead2', pool: [
      ['lynx', 'Рысь'], ['owl', 'Сова'], ['fox', 'Лиса'], ['snake', 'Удав'], ['badger', 'Барсук'], ['paw', 'След лапы'],
    ] },
    { id: 'luxury', name: 'Роскошь', color: '#8a5a1f', soft: '#f2e2c8', pool: [
      ['gramophone', 'Граммофон'], ['clock', 'Часы'], ['portrait', 'Портрет'], ['casket', 'Шкатулка'],
      ['mirror', 'Зеркальце'], ['vase', 'Ваза с цветами'],
    ] },
    { id: 'wardrobe', name: 'Гардероб', color: '#7a3e55', soft: '#f0d9e0', pool: [
      ['cap', 'Фуражка'], ['scarf', 'Шарф'], ['gloves', 'Перчатки'], ['umbrella', 'Зонт'],
      ['brooch', 'Брошь'], ['mask', 'Маска'],
    ] },
    { id: 'beauty', name: 'Туалетный столик', color: '#8a4a6a', soft: '#f1dbe5', pool: [
      ['fan', 'Веер'], ['brooch', 'Брошь'], ['mirror', 'Зеркальце'], ['ring', 'Кольцо'],
      ['mask', 'Маска'], ['gloves', 'Перчатки'],
    ] },
    { id: 'secrets', name: 'Тайны дома', color: '#5a3f6b', soft: '#e6dbee', pool: [
      ['casket', 'Шкатулка'], ['amulet', 'Амулет'], ['rune', 'Руна'], ['cards', 'Карты'],
      ['letter', 'Письмо'], ['key', 'Ключ'], ['crystal', 'Кристалл'], ['mask', 'Маска'],
    ] },
    { id: 'snack', name: 'Перекус', color: '#9a5a2a', soft: '#f4dfcc', pool: [
      ['bottle', 'Бутылка'], ['glass', 'Бокал'], ['apple', 'Яблоко'], ['cake', 'Торт'],
      ['jam', 'Варенье'], ['lemon', 'Лимон'],
    ] },
    { id: 'garden', name: 'Сад', color: '#4a6b3f', soft: '#e0ead6', pool: [
      ['apple', 'Яблоко'], ['umbrella', 'Зонт'], ['feather', 'Перо'], ['paw', 'След лапы'],
      ['owl', 'Сова'], ['fox', 'Лиса'], ['vase', 'Ваза с цветами'], ['ring', 'Кольцо'],
    ] },
  ];

  /* ─────────────── Генерация одного дела ─────────────── */

  function choose(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }
  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fill(tpl, vars) {
    return tpl.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ''));
  }

  function makeCategories(id, rng) {
    const usedIcons = new Set();
    const cats = [];
    const order = shuffle(CATALOG, rng);
    for (const base of order) {
      if (cats.length === 4) break;
      const avail = base.pool.filter(([icon]) => ICONS[icon] && !usedIcons.has(icon));
      if (avail.length < 4) continue;
      const picked = shuffle(avail, rng).slice(0, 4);
      picked.forEach(([icon]) => usedIcons.add(icon));
      cats.push({ base, picked });
    }
    // Страховка: если пулы пересеклись слишком сильно — добираем из оставшихся категорий
    if (cats.length < 4) {
      for (const base of CATALOG) {
        if (cats.length === 4) break;
        if (cats.some((c) => c.base.id === base.id)) continue;
        const avail = base.pool.filter(([icon]) => ICONS[icon]);
        if (avail.length < 4) continue;
        const picked = shuffle(avail, rng).slice(0, 4);
        cats.push({ base, picked });
      }
    }
    return cats.map(({ base, picked }) => ({
      id: base.id, name: base.name, color: base.color, soft: base.soft,
      items: picked.map(([icon, name]) => ({ icon, name, cat: base.id, x: 0, y: 0, r: 0, s: 1 })),
    }));
  }

  function placeItems(categories, rng, secret) {
    const cols = [11, 30, 50, 70, 89];
    const rows = [20, 42, 64, 86];
    let slots = [];
    for (const cy of rows) {
      for (const cx of cols) {
        if (Math.abs(cx - secret[0]) > 16 || Math.abs(cy - secret[1]) > 18) slots.push([cx, cy]);
      }
    }
    slots = shuffle(slots, rng).slice(0, 16);
    let si = 0;
    for (const cat of categories) {
      for (const item of cat.items) {
        const [cx, cy] = slots[si];
        si += 1;
        const x = Math.max(7, Math.min(93, cx + (rng() - 0.5) * 6));
        const y = Math.max(13, Math.min(92, cy + (rng() - 0.5) * 6));
        item.x = Math.round(x * 10) / 10;
        item.y = Math.round(y * 10) / 10;
        item.r = Math.round((rng() * 44 - 22));
        item.s = Math.round((0.95 + rng() * 0.15) * 100) / 100;
      }
    }
  }

  function makeVerdict(id, cats, rng) {
    const type = Math.floor(rng() * 3);
    const cat = choose(cats, rng);
    const item = choose(cat.items, rng);
    const others = cats.filter((c) => c.id !== cat.id);
    let question; let options; let explain;
    let correct;

    if (type === 0) {
      question = `В какую коробку вы положили «${item.name}»?`;
      correct = { t: `В коробку «${cat.name}»`, why: '' };
      const wrongs = shuffle(others, rng).slice(0, 2).map((c) => ({
        t: `В коробку «${c.name}»`,
        why: `Нет: «${item.name}» относится к коробке «${cat.name}».`,
      }));
      options = shuffle([correct, ...wrongs], rng);
      explain = `«${item.name}» относится к категории «${cat.name}» — там ей и место.`;
    } else if (type === 1) {
      question = `Что из перечисленного лежало в коробке «${cat.name}»?`;
      correct = { t: item.name, why: '' };
      const used = new Set([item.icon]);
      const wrongs = shuffle(others, rng).slice(0, 2).map((c) => {
        const it = c.items.find((x) => !used.has(x.icon)) || c.items[0];
        used.add(it.icon);
        return {
          t: it.name,
          why: `«${it.name}» — из коробки «${c.name}».`,
        };
      });
      options = shuffle([correct, ...wrongs], rng);
      explain = `В коробке «${cat.name}» лежали: ${cat.items.map((it) => `«${it.name}»`).join(', ')}.`;
    } else {
      question = `Чего не было в коробке «${cat.name}»?`;
      const other = choose(others, rng);
      const extra = choose(other.items.filter((it) => it.icon !== item.icon).length ? other.items.filter((it) => it.icon !== item.icon) : other.items, rng);
      correct = { t: extra.name, why: '' };
      const sameCat = cat.items.filter((it) => it.icon !== extra.icon).slice(0, 2);
      const wrongs = sameCat.map((it) => ({
        t: it.name,
        why: `«${it.name}» как раз лежала в коробке «${cat.name}».`,
      }));
      while (wrongs.length < 2) {
        const c2 = choose(others.filter((c) => c.id !== other.id), rng);
        const it2 = choose(c2.items, rng);
        if (!wrongs.some((w) => w.t === it2.name) && it2.name !== extra.name) {
          wrongs.push({ t: it2.name, why: `«${it2.name}» — из коробки «${c2.name}», а не из «${cat.name}».` });
        }
      }
      options = shuffle([correct, ...wrongs.slice(0, 2)], rng);
      explain = `В коробке «${cat.name}» лежали: ${cat.items.map((it) => `«${it.name}»`).join(', ')}. А «${extra.name}» относится к коробке «${other.name}».`;
    }
    const answer = options.findIndex((o) => o.why === '');
    const q = QUOTES[Math.floor(rng() * QUOTES.length)];
    return {
      question,
      options,
      answer: answer >= 0 ? answer : 1,
      explain,
      quote: q[0],
      quoteSource: q[1],
    };
  }

  /* ─────────────── Уникальные находки Кузи для всех 300 дел ─────────────── */

  const usedFinds = new Set();
  const usedSecretTexts = new Set();

  function makeSecret(id, title, theme) {
    let bi = (id * 7 + 3) % FIND_BASES.length;
    let di = (id * 11 + 5 + Math.floor(id / 30)) % FIND_DETAILS.length;
    let find = '';
    for (let k = 0; k < FIND_BASES.length * FIND_DETAILS.length; k += 1) {
      const phrase = `${FIND_BASES[bi]} ${FIND_DETAILS[di]}`;
      if (!usedFinds.has(phrase)) {
        find = phrase;
        usedFinds.add(phrase);
        break;
      }
      di = (di + 1) % FIND_DETAILS.length;
      if (di === (id * 11 + 5 + Math.floor(id / 30)) % FIND_DETAILS.length) bi = (bi + 1) % FIND_BASES.length;
    }
    if (!find) find = `${FIND_BASES[id % FIND_BASES.length]} из дела № ${id}`;
    const themeLower = theme.charAt(0).toLowerCase() + theme.slice(1);
    let text = '';
    let findTitle = find.charAt(0).toUpperCase() + find.slice(1);
    for (let k = 0; k < SECRET_TEXTS.length; k += 1) {
      const tpl = SECRET_TEXTS[(id + k) % SECRET_TEXTS.length];
      const candidate = fill(tpl, { title, theme, themeLower, find });
      if (!usedSecretTexts.has(candidate)) { text = candidate; break; }
    }
    if (!text) text = `В «${title}» Кузя отыскал находку: ${find}. Теперь ясно: ${themeLower}.`;
    usedSecretTexts.add(text);
    return {
      title: findTitle,
      text,
      source: `Из дневника сыщика · дело № ${id}`,
    };
  }

  function makeLevel(id) {
    const rng = makeRng(id * 2654435761 + 97);
    const idx = id - FIRST;
    const place = PLACES[idx % PLACES.length];
    const anchor = ANCHORS[Math.floor(idx / PLACES.length) % ANCHORS.length];

    const room = ((idx + 2) % 10) + 1;
    const secret = SECRET_POS[room];
    const theme = THEMES[(idx * 7 + 3) % THEMES.length];
    const owner = OWNERS[(idx * 11 + 5) % OWNERS.length];
    const title = `${place} ${anchor}`;
    const part = id <= 100 ? 'I' : id <= 200 ? 'II' : 'III';
    const themeLower = theme.charAt(0).toLowerCase() + theme.slice(1);
    const vars = { title, owner, theme, themeLower, themeCap: theme };

    const categories = makeCategories(id, rng);
    placeItems(categories, rng, secret);

    const secretText = '';
    const findTitle = '';

    return {
      id,
      room,
      part,
      title,
      short: place,
      tagline: `Дело № ${id} · ${theme}`,
      desc: fill(DESCS[(idx * 5 + id) % DESCS.length], vars),
      helper: HELPERS[(idx * 3 + 2) % HELPERS.length],
      cleanHelper: CLEAN_HELPERS[(idx * 5 + 1) % CLEAN_HELPERS.length],
      note: NOTES[(idx * 7 + 4) % NOTES.length],
      art: `assets/case-${(idx % 5) + 1}.webp`,
      bgPos: BGPOS[(idx * 3) % BGPOS.length],
      categories,
      secret: {
        x: secret[0], y: secret[1],
        title: `${findTitle} · дело № ${id}`,
        text: secretText,
        source: 'Из дневника сыщика',
      },
      verdict: makeVerdict(id, categories, rng),
    };
  }

  const levels = [];
  const seenTitles = new Set([
    'Кабинет на Фонтанке', 'Гостиная Синицыных', 'Кухня Смирнова', 'Особняк баронессы Перовой',
    'Бал у Сомовых', 'Усадьба Авериных', 'Ночной Петербург', 'Особняк Дубковых',
    'Участок на Петроградке', 'Логово в Пустоши',
  ]);
  for (let id = FIRST; id <= LAST; id += 1) {
    let level = makeLevel(id);
    // На случай совпадения с рукописными названиями — сдвигаем якорь
    let guard = 0;
    while (seenTitles.has(level.title) && guard < PLACES.length * ANCHORS.length) {
      guard += 1;
      level = makeLevel(id + FIRST * guard);
      level.id = id;
      level.tagline = `Дело № ${id} · ${level.tagline.split(' · ')[1]}`;
    }
    seenTitles.add(level.title);
    const theme = level.tagline.replace(/^Дело № \d+ · /, '');
    level.secret = { x: level.secret.x, y: level.secret.y, ...makeSecret(id, level.title, theme) };
    levels.push(level);
  }

  window.EXTRA_LEVELS = levels;
})();
