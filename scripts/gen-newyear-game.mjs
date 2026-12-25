/* Генератор newyear-game.js: 30 новогодних дел (1001–1030) с уникальными
   предметами, тайниками, историями Кузи и «Мемори Сеи и Фриды».
   Запуск: node scripts/gen-newyear-game.mjs */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const load = (f) => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
for (const f of ['icons.js', 'rooms.js', 'rooms-extra.js', 'levels-extra.js', 'data.js', 'bonuses.js', 'newyear.js', 'kuzia-stories.js']) load(f);

const ICONS = window.ICONS || {};
const CHAPTERS = (window.NEW_YEAR_CHAPTERS || []).slice().sort((a, b) => a.n - b.n);
const MAIN = window.LEVELS || [];
const BONUSES = window.CAT_BONUSES || [];
const MAIN_KUZIA = window.KUZIA_STORIES || [];
if (CHAPTERS.length !== 30) throw new Error('Нужно 30 новогодних глав, найдено ' + CHAPTERS.length);

function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const CATS = [
  {
    id: 'feast', name: 'К праздничному столу', color: '#996223', soft: '#f3e4c8',
    pool: [
      ['cup', 'Чашка'], ['pirozhok', 'Пирожок'], ['jam', 'Варенье'], ['lemon', 'Лимон'],
      ['vatrushka', 'Ватрушка'], ['sushki', 'Сушки'], ['samovar', 'Самовар'], ['teapot', 'Чайник'],
      ['sugar_bowl', 'Сахарница'], ['cake', 'Пирог'], ['apple', 'Яблоко'], ['spoon', 'Ложка'],
    ],
  },
  {
    id: 'decor', name: 'Убранство и уют', color: '#7c2635', soft: '#f6dde0',
    pool: [
      ['candle', 'Свеча'], ['lantern', 'Фонарь'], ['candelabra', 'Канделябр'], ['vase', 'Ваза'],
      ['mirror', 'Зеркало'], ['clock', 'Часы'], ['gramophone', 'Граммофон'], ['blanket', 'Плед'],
      ['scarf', 'Шарф'], ['fan', 'Веер'], ['portrait', 'Портрет'], ['glasses', 'Очки'],
    ],
  },
  {
    id: 'gifts', name: 'Подарки и сюрпризы', color: '#2c5c84', soft: '#d9e7f1',
    pool: [
      ['orb', 'Шар'], ['cards', 'Карты'], ['amulet', 'Оберег'], ['brooch', 'Брошь'],
      ['ring', 'Кольцо'], ['casket', 'Шкатулка'], ['letter', 'Письмо'], ['note', 'Записка'],
      ['book', 'Книга'], ['key', 'Ключ'], ['magnifier', 'Лупа'], ['stamp', 'Печать'],
    ],
  },
  {
    id: 'winter', name: 'Зимние забавы', color: '#2c6565', soft: '#d8e8e3',
    pool: [
      ['gloves', 'Перчатки'], ['cap', 'Шапка'], ['paw', 'Лапка'], ['fish', 'Рыбка'],
      ['yarn', 'Клубок'], ['mouse', 'Мышка'], ['whistle', 'Свисток'], ['mask', 'Маска'],
      ['flashlight', 'Фонарик'], ['shard', 'Осколок'], ['crystal', 'Кристалл'], ['feather', 'Перо'],
      ['bottle', 'Бутылочка'], ['umbrella', 'Зонт'], ['rune', 'Руна'], ['owl', 'Сова'],
      ['fox', 'Лиса'], ['badger', 'Барсук'], ['snake', 'Змея'], ['lynx', 'Рысь'],
    ],
  },
];
for (const c of CATS) for (const [icon] of c.pool) if (!ICONS[icon]) throw new Error('Нет иконки ' + icon);

const ITEM_PHRASES = [
  'с зимним узором', 'с золотой каймой', 'из старого сундука', 'с секретом',
  'с ленточкой', 'у камина', 'из мастерской', 'с морозным рисунком',
  'для уютного вечера', 'с бубенчиком', 'из зимней сказки', 'с запахом праздника',
  'на удачу', 'для гостей', 'с искоркой волшебства', 'из-под ёлки',
  'с запиской Кузи', 'из бархатного мешочка',
];

const MEM_NOUNS = [
  ['paw', 'Лапка'], ['fish', 'Рыбка'], ['yarn', 'Клубок'], ['vatrushka', 'Ватрушка'],
  ['cup', 'Чашка'], ['key', 'Ключ'], ['clock', 'Часы'], ['candle', 'Свеча'],
  ['lantern', 'Фонарь'], ['book', 'Книга'], ['letter', 'Письмо'], ['scarf', 'Шарф'],
];
for (const [icon] of MEM_NOUNS) if (!ICONS[icon]) throw new Error('Нет иконки памяти ' + icon);
const MEM_PHRASES = [
  'с рыжим отпечатком', 'из дома Дьяченко', 'с чёрной шерстинкой', 'с тёплым мурчанием',
  'из-под ёлки', 'с алым бантиком', 'у камина', 'из зимнего сундучка',
  'с сонным вздохом', 'с мягкой лапкой', 'из уютной кухни', 'с запахом корицы',
  'на подоконнике', 'из бархатного мешочка', 'с золотой ниточкой', 'с утренним светом',
  'с шуршащей бумажкой', 'на счастье',
];
const MEM_TIPS = [
  'вспомните, где мелькнула такая же картинка',
  'Сея подсказывает: ищите тёплый рыжий оттенок',
  'Фрида советует не спешить и запомнить угол',
  'вторая карточка обычно прячется неподалёку',
  'смотрите на соседний ряд и не отвлекайтесь',
  'проверьте нижний ряд — там часто прячут пару',
  'мысленно разбейте поле на четыре уголка',
  'не открывайте наугад: вспомните прошлый ход',
  'эта вещица любит тень и тишину',
  'Сея уже мурчит: пара совсем рядом',
  'Фрида щурится: присмотритесь к левой половине',
  'запомните картинку — она ещё встретится',
  'сначала откройте знакомую карточку, потом ищите вторую',
  'если ошиблись, не беда: запомните обе позиции',
  'в этой паре обе карточки из одного зимнего сундучка',
  'не торопитесь — ходы считаются, но время не подгоняет',
  'дышите ровно и держите в голове две последние карточки',
  'попробуйте начать с карточки в верхнем ряду',
];

const SECRET_TITLES = [
  'Ледяной фонарик', 'Серебряная снежинка', 'Записка из-под ёлки', 'След на замёрзшем стекле',
  'Огарок свечи Хранителя', 'Мешочек с искрами', 'Замёрзшая ватрушка', 'Колокольчик с башни',
  'Стеклянный шарик', 'Письмо без адреса', 'Лунная нить', 'Пряничный домик',
  'Синий огонёк', 'Серебряный бубенчик', 'Снежный кристалл', 'Тёплая рукавичка',
  'Карта зимних крыш', 'Лоскут шарфа Кузи', 'Фонарь с цветными стёклышками', 'Щепотка первого снега',
  'Записка на салфетке', 'Хвойная веточка', 'Стеклянная сосулька', 'Ключ от часовни',
  'Шерстяная нитка', 'Снегирь из фарфора', 'Перо полярной совы', 'Ленточка с подарка',
  'Хлопушка с блёстками', 'Утренняя снежинка',
];
const SECRET_FINDINGS = [
  'фонарик с ледяными гранями', 'серебряная снежинка на тонкой ниточке',
  'записка, свёрнутая вчетверо', 'узорчатый след на замёрзшем стекле',
  'огарок свечи с запахом воска и мяты', 'мешочек, в котором тихо звенят искры',
  'замёрзшая ватрушка с сахарной корочкой', 'крошечный колокольчик с башенного шпиля',
  'стеклянный шарик с зимним пейзажем', 'письмо без адреса, перевязанное суровой ниткой',
  'моток лунной нити, светящейся в темноте', 'пряничный домик с окошками из карамели',
  'синий огонёк, который не обжигает ладонь', 'серебряный бубенчик с гравировкой «До полуночи»',
  'снежный кристалл, тающий только от смеха', 'тёплая рукавичка с вышитой лапкой',
  'карта зимних крыш, нарисованная на кальке', 'лоскут шарфа Кузи с рыжей ниткой',
  'маленький фонарь Проши с цветными стёклышками', 'щепотка первого снега в вощёной бумаге',
  'записка на салфетке с рецептом горячего чая', 'хвойная веточка с позолоченной шишкой',
  'стеклянная сосулька, звенящая как колокольчик', 'ключ от старой часовни с фигурной бородкой',
  'шерстяная нитка, пахнущая корицей', 'фарфоровый снегирь с алой грудкой',
  'перо полярной совы с серебристым краем', 'ленточка с подарка, завязанная двойным бантом',
  'хлопушка с блёстками и конфетти', 'утренняя снежинка, не растаявшая на ладони',
];
const SECRET_LORE = [
  'Такие фонарики зажигаются от чужой улыбки и горят ровно до первой метели.',
  'Снежинка не тает в тёплой комнате, если её нашёл тот, кто верит в чудеса.',
  'Записка пахнет мандаринами: её писали в доме, где уже нарядили ёлку.',
  'Узор на стекле повторяет карту крыш, по которым бегал маленький Проша.',
  'Хранитель Полуночи оставил этот огарок, когда чинил часы на башне.',
  'Искры в мешочке звенят тише, если рядом мурлычет довольная кошка.',
  'Ватрушка не растаяла на морозе — значит, её спрятали на удачу перед полуночью.',
  'Колокольчик отзывается один раз в году, когда все окна снова загораются.',
  'В шарике отражается тот декабрь, каким он был до того, как погасли окна.',
  'Письмо без адреса всё равно дошло: его принёс ветер с набережной.',
  'Лунная нить не рвётся — она лишь ждёт, когда её вденут в иголку для гирлянды.',
  'Пряничный домик пахнет так, что даже Фрида забывает про свою важность.',
  'Синий огонёк собирают в ладони, чтобы зажечь им фонарик на башне.',
  'Бубенчик с гравировкой напоминает: до полуночи всегда остаётся ровно минута чуда.',
  'Снежный кристалл тает от смеха — поэтому Алёша старается хихикать пореже.',
  'Рукавичка связана из той же шерсти, что и шарф Кузи, только помягче.',
  'На карте отмечены все крыши, с которых Проша собирал огоньки для Хранителя.',
  'Рыжая нитка на лоскуте — след Сеи: она любит проверять всё тёплое и пушистое.',
  'Фонарь Проши светит разноцветными пятнами, если его зажечь под снегопадом.',
  'Первый снег хранят в бумаге, чтобы зимой вспоминать, как всё начиналось.',
  'Рецепт на салфетке написан рукой Марии: чай, мёд и щепотка корицы.',
  'Позолоченная шишка приносит удачу тому, кто первым находит её в комнате.',
  'Сосулька звенит как колокольчик, когда мимо проходит Кузя и задевает её хвостом.',
  'Ключ подходит к старой часовне, где Проша прятался от любопытных глаз.',
  'Нитка пахнет корицей, потому что лежала рядом с выпечкой в кухне Дьяченко.',
  'Фарфоровый снегирь когда-то стоял на подоконнике у Алёши и смотрел на ёлку.',
  'Перо полярной совы приносит тихие сны: Фрида считает его лучшим подарком.',
  'Ленточка снята с подарка для Хранителя — теперь она хранит память о празднике.',
  'Хлопушка оставила на полу блёстки, и они до сих пор блестят в свете свечей.',
  'Утренняя снежинка не растаяла, потому что её поймали в первый день нового года.',
];
const KUZIA_DEEDS = [
  'разгребал завал из снежных фишек и искал среди них рыбку',
  'принюхивался к каждому клубку, прежде чем поменять его местами',
  'собирал в ряд ватрушки, а заодно проверял, не остыл ли чай',
  'таскал ключи к нужной полке и делал вид, что так и задумано',
  'менял местами снежинки, пока не сложилась ровная цепочка',
  'сторожил звезду Кузи, чтобы она не укатилась под шкаф',
  'выстраивал ряд из блокнотов и попутно искал потерянную лупу',
  'прятал нос в шарф и всё равно унюхивал самую нужную фишку',
  'помогал Аверину считать ходы и сбивался только на десерт',
  'тащил из угла клубок, а потом честно возвращал его на место',
  'собирал улики-рыбки и гордился собой больше обычного',
  'переставлял фишки с таким видом, будто это его личная заслуга',
  'искал пару для каждой снежинки на поле, как будто это тайник',
  'согревал лапы о чашку и между делом находил три в ряд',
  'замечал звезду там, где другие видели только беспорядок',
  'разбирал завалы подарков и не съел ни одной ватрушки — почти',
  'придумывал, как собрать пять в ряд, и у него получилось',
  'нюхал фишки с таким усердием, что они сами прыгали на место',
  'менял местами рыбку и ключ, чтобы вышла ровная линия',
  'наблюдал за каскадом искр и довольно бил хвостом по полу',
  'приносил удачу одним своим появлением на игровом поле',
  'находил лучший ход быстрее, чем Аверин успевал допить чай',
  'подсказывал, какие две фишки поменять, и делал это шёпотом',
  'проверял, крепко ли сидят звёзды в своих клетках',
  'складывал клубочки в ряд и попутно распугал всех мышей',
  'считал ходы по усам и ни разу не ошибся',
  'возвращал на поле порядок, даже если для этого нужно было потерпеть',
  'держал морду гордо, когда собиралась вся линия улик',
  'помогал Сее и Фриде делить праздничные фишки по-честному',
  'завершал партию довольным фырканьем и требовал ватрушку',
];
const KUZIA_MORALS = [
  'Три в ряд — лучший способ проверить, кто здесь главный сыщик.',
  'Кузя знает: если долго смотреть на фишки, они сами подскажут ход.',
  'Иногда достаточно поменять две вещи местами, чтобы всё встало на свои места.',
  'Нос Кузи не подводит, даже когда на поле творится снежный буран.',
  'За каждой линией фишек прячется маленькая победа.',
  'Кузя уверен: праздничное настроение тоже собирается по кусочкам.',
  'Даже в самой запутанной партии главное — не спешить и верить в удачу.',
  'Улики любят порядок, а Кузя любит улики — вот и отличный союз.',
  'Снег за окном идёт тише, когда на поле собирается три в ряд.',
  'Каскад искр — это аплодисменты, которые Кузя принимает как должное.',
  'Кузя считает, что ватрушка после партии — святое право победителя.',
  'Терпение и немного хитрости — и любая фишка окажется там, где нужно.',
  'Хорошее настроение собирается в ряд так же легко, как рыбки.',
  'Кузя не сомневается: он выиграл бы и без подсказок, но с ними приятнее.',
  'В зимнюю ночь даже самые простые фишки светятся по-праздничному.',
  'Если собрать звёзды на поле, звёзды появятся и в глазах друзей.',
  'Кузя твёрдо знает: праздник начинается с маленькой победы.',
  'Три одинаковые фишки — уже причина для гордости.',
  'Кузя любит честные победы, а особенно — честные ватрушки.',
  'Снежинки на поле не тают, если играть с азартом.',
  'В «Трёх в ряд» главное — вовремя заметить, что всё уже сложилось.',
  'Кузя верит: удача любит тех, кто не боится переставить пару фишек.',
  'Утренний чай вкуснее после красивой партии.',
  'Каждая победа Кузи делает зиму чуточку теплее.',
  'Даже Хранитель Полуночи не устоял бы перед таким каскадом.',
  'Кузя уверяет, что его хвост тоже помогает выбирать ходы.',
  'Порядок на поле — порядок в мыслях, а порядок в мыслях — порядок в доме.',
  'Кузя гордится партией и делает вид, что всё вышло случайно.',
  'Праздничная партия хороша тем, что в неё можно играть снова и снова.',
  'Кузя завершает партию по-королевски: с достоинством и лёгким фырканьем.',
];

const usedNames = new Set();
for (const L of MAIN) for (const it of L.items) usedNames.add(it.name);

function takeUniqueName(noun, phrases, start, used) {
  for (let k = 0; k < phrases.length; k += 1) {
    const phrase = phrases[(start + k) % phrases.length];
    const name = `${noun} ${phrase}`;
    if (!used.has(name)) { used.add(name); return name; }
  }
  throw new Error('Не удалось подобрать уникальное имя для ' + noun);
}

// Раскладываем все предметы по категориям без повторов имён
const catQueues = new Map();
CATS.forEach((cat, ci) => {
  const used = new Set(usedNames);
  CATS.forEach((c) => { for (const [, n] of c.pool) { /* все существительные уже в usedNames через main? нет */ } });
  // Глобальный запас имён: добавляем все существительные пулов в общий used ниже
  catQueues.set(cat.id, { used, next: 0, ci });
});
// Глобальная уникальность имён предметов между всеми категориями
const usedItemNames = new Set(usedNames);
for (const cat of CATS) {
  const q = catQueues.get(cat.id);
  q.used = usedItemNames;
  q.pending = [];
}

const TITLES = new Set(MAIN.map((L) => L.title));
const MAIN_SECRET_TITLES = new Set(MAIN.map((L) => L.secret.title));
const MAIN_SECRET_TEXTS = new Set(MAIN.map((L) => L.secret.text));
const MAIN_BONUS_TEXTS = new Set();
const MAIN_HINTS = new Set();
for (const b of BONUSES) { MAIN_BONUS_TEXTS.add(b.hint); MAIN_BONUS_TEXTS.add(b.story); MAIN_BONUS_TEXTS.add(b.giftText); MAIN_HINTS.add(b.hint); }
for (const L of MAIN) { MAIN_HINTS.add(L.helper); MAIN_HINTS.add(L.cleanHelper); MAIN_HINTS.add(L.note); MAIN_HINTS.add(L.desc); MAIN_HINTS.add(L.startHint || ''); }
const KUZIA_TITLES = new Set(MAIN_KUZIA.map((s) => s.title));
const KUZIA_TEXTS = new Set(MAIN_KUZIA.map((s) => s.text));

// Очереди комбинаций «существительное + фраза» по категориям
const memUsed = new Set();
const levels = [];
for (const cat of CATS) {
  const q = catQueues.get(cat.id);
  q.slot = 0;
  q.combos = [];
}

function buildLevel(n) {
  const chapter = CHAPTERS[n - 1];
  if (!chapter || chapter.n !== n) throw new Error('Нет главы ' + n);
  const id = 1000 + n;
  const title = chapter.title;
  if (TITLES.has(title)) throw new Error('Совпадение названия: ' + title);
  TITLES.add(title);

  const rng = makeRng(id * 2654435761 + 17);
  const cells = [];
  for (let r = 0; r < 4; r += 1) for (let c = 0; c < 4; c += 1) cells.push([12 + c * 24, 20 + r * 20]);
  for (let i = cells.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }

  const categories = CATS.map((c) => ({ id: c.id, name: c.name, color: c.color, soft: c.soft }));
  const items = [];
  let cellIdx = 0;
  for (const cat of CATS) {
    const q = catQueues.get(cat.id);
    for (let slot = 0; slot < 4; slot += 1) {
      const nounIdx = (n * 4 + slot + q.ci * 3) % cat.pool.length;
      const [icon, noun] = cat.pool[nounIdx];
      const start = (n * 3 + slot * 5 + q.ci * 7) % ITEM_PHRASES.length;
      let name = null;
      for (let k = 0; k < ITEM_PHRASES.length; k += 1) {
        const phrase = ITEM_PHRASES[(start + k) % ITEM_PHRASES.length];
        const cand = `${noun} ${phrase}`;
        if (!usedItemNames.has(cand)) { usedItemNames.add(cand); name = cand; break; }
      }
      if (!name) throw new Error('Не хватило фраз для ' + noun);
      const [bx, by] = cells[cellIdx];
      cellIdx += 1;
      const x = clamp(bx + Math.round((rng() * 2 - 1) * 4), 8, 92);
      const y = clamp(by + Math.round((rng() * 2 - 1) * 4), 16, 84);
      const r = Math.round((rng() * 2 - 1) * 24);
      const s = Number((0.9 + rng() * 0.18).toFixed(2));
      items.push({ icon, name, cat: cat.id, x, y, r, s, id: `${id}-${cat.id}-${slot}` });
    }
  }

  const secretTitle = SECRET_TITLES[n - 1];
  if (MAIN_SECRET_TITLES.has(secretTitle)) throw new Error('Совпадение тайника: ' + secretTitle);
  const secretText = `В главе «${title}» Кузя обнюхал тайник и обнаружил: ${SECRET_FINDINGS[n - 1]}. ${SECRET_LORE[n - 1]}`;
  if (MAIN_SECRET_TEXTS.has(secretText) || MAIN_BONUS_TEXTS.has(secretText)) throw new Error('Совпадение текста тайника ' + n);

  const descLead = String(chapter.text[0] || '').split('. ')[0];
  const desc = `${descLead}. Разложите 16 зимних вещей по четырём коробкам — и в главе «${title}» снова воцарится порядок.`;
  const helper = `В комнате «${title}» всё перепуталось: угощение, украшения, подарки и зимние забавы перемешались. Найдите 16 предметов и разложите их по коробкам.`;
  const cleanHelper = `В комнате «${title}» снова порядок. Теперь Кузя зовёт сыграть партию в «Три в ряд».`;
  const note = `«${title}» — за каждым зимним беспорядком прячется маленькое чудо.`;
  const startHint = `Присмотритесь к комнате «${title}»: вещи ждут своих коробок.`;
  for (const [field, val] of [['desc', desc], ['helper', helper], ['cleanHelper', cleanHelper], ['note', note], ['startHint', startHint]]) {
    if (MAIN_HINTS.has(val)) throw new Error(`Совпадение ${field} в главе ${n}`);
  }

  const storyTitle = `Кузя и «${title}»`;
  if (KUZIA_TITLES.has(storyTitle)) throw new Error('Совпадение истории Кузи: ' + storyTitle);
  KUZIA_TITLES.add(storyTitle);
  const storyText = `В новогодней партии «Три в ряд» Кузя ${KUZIA_DEEDS[n - 1]}. ${KUZIA_MORALS[n - 1]} А в главе «${title}» это умение пригодилось как нельзя кстати.`;
  if (KUZIA_TEXTS.has(storyText)) throw new Error('Совпадение текста истории Кузи ' + n);
  KUZIA_TEXTS.add(storyText);

  const pairs = [];
  for (let j = 0; j < 6; j += 1) {
    const nounIdx = (n - 1 + j) % MEM_NOUNS.length;
    const [icon, noun] = MEM_NOUNS[nounIdx];
    const start = (n * 5 + j * 7) % MEM_PHRASES.length;
    let name = null;
    for (let k = 0; k < MEM_PHRASES.length; k += 1) {
      const phrase = MEM_PHRASES[(start + k) % MEM_PHRASES.length];
      const key = `${noun}|${phrase}`;
      const candidate = `${noun} ${phrase}`;
      if (!memUsed.has(key) && !usedItemNames.has(candidate)) { memUsed.add(key); name = candidate; break; }
    }
    if (!name) throw new Error('Не хватило фраз памяти для ' + noun);
    if (usedItemNames.has(name)) throw new Error('Совпадение имени пары с предметом: ' + name);
    usedItemNames.add(name);
    const hint = `Пара «${name}»: ${MEM_TIPS[(n * 3 + j * 5) % MEM_TIPS.length]}.`;
    pairs.push({ icon, label: noun, name, hint });
  }

  const memory = {
    title: `Мемори Сеи и Фриды · «${title}»`,
    intro: `Сея и Фрида перепутали любимые вещицы из главы «${title}». Открывайте по две карточки и собирайте пары — найдите все шесть.`,
    win: `Все шесть пар из главы «${title}» собраны! Сея мурчит, Фрида довольно щурится, а Кузя зовёт праздновать.`,
    hint: `Запоминайте, где лежит вторая карточка: в главе «${title}» Сея и Фрида любят, когда пары находят без лишних ходов.`,
    pairs,
  };

  const sx = 8 + ((n * 13 + 5) % 84);
  const sy = 18 + ((n * 19 + 7) % 70);
  const short = `${String(chapter.text[1] || '').split('. ')[0]}.`;
  return {
    id, ny: true, n, room: 1 + ((n - 1) % 10), part: 'NY',
    title, short, tagline: `Новогоднее дело № ${n} · ${title}`, desc, helper, cleanHelper, note, startHint,
    art: `assets/case-${((n - 1) % 5) + 1}.webp`, bgPos: '50% 50%',
    categories, items,
    secret: { x: sx, y: sy, title: secretTitle, text: secretText, source: `Новогодние приключения · глава ${n}` },
    kuziaStory: { title: storyTitle, text: storyText },
    memory,
  };
}

for (let n = 1; n <= CHAPTERS.length; n += 1) levels.push(buildLevel(n));

/* ─────────────── Проверки уникальности ─────────────── */
function ensureUnique(label, arr) {
  const uniq = new Set(arr);
  if (uniq.size !== arr.length) {
    const seen = new Set(); const dup = [];
    for (const v of arr) { if (seen.has(v)) dup.push(v); seen.add(v); }
    throw new Error(label + ': повторы ' + JSON.stringify(dup.slice(0, 5)));
  }
}
const allItems = levels.flatMap((L) => L.items);
ensureUnique('id предметов', allItems.map((i) => i.id));
ensureUnique('имена предметов', allItems.map((i) => i.name));
ensureUnique('названия дел', levels.map((L) => L.title));
ensureUnique('короткие описания', levels.map((L) => L.short));
ensureUnique('описания', levels.map((L) => L.desc));
ensureUnique('подсказки комнаты', levels.map((L) => L.helper));
ensureUnique('похвала комнаты', levels.map((L) => L.cleanHelper));
ensureUnique('заметки', levels.map((L) => L.note));
ensureUnique('стартовые подсказки', levels.map((L) => L.startHint));
ensureUnique('тайники', levels.map((L) => L.secret.title));
ensureUnique('тексты тайников', levels.map((L) => L.secret.text));
ensureUnique('истории Кузи', levels.map((L) => L.kuziaStory.title));
ensureUnique('тексты Кузи', levels.map((L) => L.kuziaStory.text));
ensureUnique('мемори', levels.map((L) => L.memory.title));
ensureUnique('вступления мемори', levels.map((L) => L.memory.intro));
ensureUnique('победы мемори', levels.map((L) => L.memory.win));
ensureUnique('подсказки мемори', levels.map((L) => L.memory.hint));
const allPairs = levels.flatMap((L) => L.memory.pairs);
ensureUnique('имена пар', allPairs.map((p) => p.name));
ensureUnique('подсказки пар', allPairs.map((p) => p.hint));
ensureUnique('все тексты новогодней игры', [
  ...levels.map((L) => L.title), ...levels.map((L) => L.secret.title), ...levels.map((L) => L.secret.text),
  ...levels.map((L) => L.secret.source), ...levels.map((L) => L.kuziaStory.title), ...levels.map((L) => L.kuziaStory.text),
  ...levels.map((L) => L.memory.title), ...levels.map((L) => L.memory.intro), ...levels.map((L) => L.memory.hint),
  ...levels.map((L) => L.memory.win), ...allPairs.map((p) => p.name), ...allPairs.map((p) => p.hint),
]);
for (const L of levels) {
  if (L.items.length !== 16) throw new Error('Предметов не 16 в ' + L.n);
  if (new Set(L.items.map((i) => i.id)).size !== 16) throw new Error('Повтор id предмета в ' + L.n);
  if (new Set(L.items.map((i) => i.name)).size !== 16) throw new Error('Повтор имени в ' + L.n);
  if (new Set(L.items.map((i) => i.icon)).size !== 16) throw new Error('Повтор иконки в ' + L.n);
  if (new Set(L.items.map((i) => `${i.x},${i.y}`)).size !== 16) throw new Error('Повтор позиции в ' + L.n);
  if (L.categories.length !== 4) throw new Error('Категорий не 4 в ' + L.n);
  for (const c of L.categories) if (L.items.filter((i) => i.cat === c.id).length !== 4) throw new Error('Не по 4 предмета в коробке ' + L.n + '/' + c.id);
  if (L.memory.pairs.length !== 6) throw new Error('Пар не 6 в ' + L.n);
  if (new Set(L.memory.pairs.map((p) => p.icon)).size !== 6) throw new Error('Повтор иконки пары в ' + L.n);
  for (const i of L.items) if (i.x < 7 || i.x > 95 || i.y < 15 || i.y > 90) throw new Error('Позиция вне поля в ' + L.n);
}
const allText = [SECRET_TITLES, SECRET_FINDINGS, SECRET_LORE, KUZIA_DEEDS, KUZIA_MORALS].flat();
for (const t of allText) if (MAIN_BONUS_TEXTS.has(t) || MAIN_SECRET_TEXTS.has(t) || MAIN_SECRET_TITLES.has(t)) throw new Error('Совпадение с основным контентом: ' + t);

const out = `/* Граф Аверин · Уютные дела — «Новогодняя игра» (сгенерировано scripts/gen-newyear-game.mjs).\n   30 новогодних дел № 1001–1030: поиск 16 предметов по 4 коробкам, «Три в ряд» Кузи\n   и «Мемори Сеи и Фриды». Все тексты, находки, подсказки и пары уникальны. */\n(function () {\n  'use strict';\n  const NY_LEVELS = ${JSON.stringify(levels, null, 1)};\n  window.NY_LEVELS = NY_LEVELS;\n})();\n`;
fs.writeFileSync(path.join(root, 'newyear-game.js'), out, 'utf8');

console.log(JSON.stringify({
  levels: levels.length,
  ids: [levels[0].id, levels[levels.length - 1].id],
  items: allItems.length,
  itemNames: new Set(allItems.map((i) => i.name)).size,
  secrets: levels.length,
  secretTitles: new Set(levels.map((L) => L.secret.title)).size,
  secretTexts: new Set(levels.map((L) => L.secret.text)).size,
  kuziaStories: new Set(levels.map((L) => L.kuziaStory.title)).size,
  memoryPairs: allPairs.length,
  pairNames: new Set(allPairs.map((p) => p.name)).size,
  pairHints: new Set(allPairs.map((p) => p.hint)).size,
  bytes: Buffer.byteLength(out),
}, null, 1));
