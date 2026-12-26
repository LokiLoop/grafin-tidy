import { api } from 'sdk';
import { displayName, getLeaderboard } from '../lib/players.js';
import { getDossier, getQuests, getDailyStatus, getTrophies } from '../lib/dossier.js';
import { CASES_TOTAL, searchCases, getCases, getCase } from '../lib/cases.js';
import { getReminder, enableReminder, disableReminder } from '../lib/reminders.js';

// Адрес Mini App на Telegram Serverless подставляется после первого push.
const APP_URL = 'https://app9071012779.tgcloud.ai/';

const TEXT_START = [
  'Добро пожаловать в «Граф Аверин · Уютные дела»!',
  '',
  'В Петербурге снова неспокойно, а на столе остывает чай. В папке 300 дел и 4800 предметов: находите улики, раскладывайте их по коробкам, играйте за Кузю в «Три в ряд» и отвечайте на вопросы по книге. Кузя подскажет, если что.',
].join('\n');

const TEXT_HELP = [
  'Как играть:',
  '• Нажмите на предмет в комнате, затем на подходящую коробку — или перетащите его.',
  '• Ошиблись коробкой? Кузя подскажет категорию, но звёзд станет меньше.',
  '• Кузя-помощник берёт след до 3 раз за дело и подсвечивает предмет. Каждые 4 минуты запас пополняется на один нюх; когда Кузя устал, он смешно откажет и покажет, сколько ждать.',
  '• Присматривайтесь к комнате: в каждом деле спрятан тайник с находкой для дневника, а в 20 делах Сея и Фрида из семьи Дьяченко оставили кошачьи следы с подарками.',
  '• После уборки комнаты сыграйте за Кузю в «Три в ряд», а затем ответьте на вопрос по книге — верный ответ закроет дело и откроет следующее.',
  '• Сложность игры («Уютная», «Сыщик», «Туман») меняется в настройках — шестерёнка в шапке игры.',
  '• /daily — «След дня»: короткая загадка на внимание и логику, одна попытка, разбор и серия верных ответов. Она же ждёт в дневнике во вкладке «След дня».',
  '• /quests — «Поручения Кузи»: каждое утро три новых задания из четырёх, печати и прогресс до наград. Забрать печати можно в «Досье сыщика».',
  '• Прогресс привязан к вашему Telegram ID, хранится в облаке Telegram и в защищённом serverless-хранилище.',
  '• /rating — живой рейтинг сыщиков: дела, звёзды и находки; /week — рейтинг за неделю. Таблица также есть в дневнике.',
  '• /dossier — личное досье сыщика: звание, дела, звёзды, находки Кузи, серия «Следа дня», печати «Поручений Кузи», награды и место в рейтинге. Оно же — вкладка «Досье сыщика» в дневнике.',
  '• /trophies — все 20 наград сыщика: какие уже получены и сколько осталось до следующих. Коллекция — во вкладке «Награды сыщика».',
  '• /cases — папка дел: сколько закрыто, что ждёт Кузю и какое дело следующее. /case 42 или /case мастерская — карточка дела и поиск по названию, теме и категориям.',
  '• /remind on и /remind off — включить или выключить утреннее напоминание о «Следе дня» в 9:00 по Москве. Без слов — показать, включены ли напоминания.',
].join('\n');

const TEXT_REMIND_ON = [
  '🔔 Напоминания о «Следе дня» включены',
  '',
  'Каждое утро в 9:00 по Москве бот пришлёт короткое напоминание, когда в игре появится новая загадка.',
  '',
  'Выключить в любой момент: /remind off',
].join('\n');
const TEXT_REMIND_ON_AGAIN = [
  '🔔 Напоминания о «Следе дня» уже включены',
  '',
  'Каждое утро в 9:00 по Москве бот присылает короткое напоминание о новой загадке.',
  'Выключить: /remind off',
].join('\n');
const TEXT_REMIND_OFF = [
  '🔕 Напоминания о «Следе дня» выключены',
  '',
  'Больше не будем будить по утрам. Вернуть напоминания можно командой /remind on.',
].join('\n');
const TEXT_REMIND_OFF_AGAIN = [
  '🔕 Напоминания о «Следе дня» уже выключены',
  '',
  'Включить: /remind on — и каждое утро в 9:00 по Москве бот напомнит о новой загадке.',
].join('\n');
const TEXT_REMIND_STATUS_ON = [
  '🔔 Напоминания о «Следе дня»',
  '',
  'Включены: каждое утро в 9:00 по Москве бот присылает короткое напоминание о новой загадке.',
  'Выключить: /remind off',
].join('\n');
const TEXT_REMIND_STATUS_OFF = [
  '🔕 Напоминания о «Следе дня»',
  '',
  'Сейчас выключены. Включить: /remind on — и каждое утро в 9:00 по Москве бот напомнит о новой загадке.',
].join('\n');
const TEXT_REMIND_USAGE = [
  '🔔 Напоминание о «Следе дня»',
  '',
  '• /remind — показать, включены ли напоминания',
  '• /remind on — включить утреннее напоминание в 9:00 по Москве',
  '• /remind off — выключить напоминания',
].join('\n');
const TEXT_REMIND_ERROR = 'Напоминания временно недоступны. Попробуйте чуть позже или откройте игру.';

const TEXT_DAILY_LEAD = 'След дня — «Граф Аверин · Уютные дела»';
const TEXT_DAILY_ABOUT = 'Кузя оставил на столе короткую загадку на внимание и логику. Одна попытка, разбор после ответа и общая статистика сыщиков. Верные ответы подряд собирают серию наблюдений и награды.';
const TEXT_DAILY_TAIL = 'Сегодняшний след ждёт в игре — кнопка ниже.';

function dailyText(status, name) {
  const lines = [TEXT_DAILY_LEAD, '', TEXT_DAILY_ABOUT];
  if (status) {
    const who = name ? `${name}, ` : '';
    const today = !status.answered ? 'сегодняшний след ещё ждёт ответа'
      : status.ok ? 'сегодняшний след разгадан ✅' : 'сегодняшний след не разгадан ❌';
    let line = `${who}${today}`;
    if (status.streak > 0) line += ` · серия ${status.streak} ${plural(status.streak, 'день', 'дня', 'дней')}`;
    lines.push('', line + '.');
    if (status.solved > 0) lines.push(`Всего разгадано: ${status.solved} ${plural(status.solved, 'след', 'следа', 'следов')}.`);
  }
  lines.push('', TEXT_DAILY_TAIL);
  return lines.join('\n');
}

function shareUrl(link, text) {
  return 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
}

// Кнопка «Поделиться следом» в /daily: тот же текст, что и в игре.
function dailyShareUrl(status) {
  const lines = [
    '«След дня» в «Граф Аверин · Уютные дела»',
    status.ok ? 'Сегодня разгадано ✅' : 'Сегодня не угадано ❌',
    `${status.grid} — последние 7 дней`,
  ];
  if (status.streak > 0) lines.push(`Серия: ${status.streak} ${plural(status.streak, 'день', 'дня', 'дней')} подряд.`);
  lines.push('Попробуйте разгадать сегодняшний след!');
  return shareUrl('https://t.me/Averin_Game_bot?startapp=daily', lines.join('\n'));
}

function dailyKeyboard(status) {
  const rows = [[{ text: 'Открыть след дня', web_app: { url: APP_URL + '#archive/daily' } }]];
  if (status && status.answered) rows.push([{ text: 'Поделиться следом', url: dailyShareUrl(status) }]);
  return { inline_keyboard: rows };
}

const KEYBOARD = {
  inline_keyboard: [[{ text: 'Открыть игру', web_app: { url: APP_URL } }]],
};
// web_app-кнопка не принимает startapp, поэтому период передаём параметром ?r=week и якорем вкладки.
const WEEK_KEYBOARD = {
  inline_keyboard: [[{ text: 'Открыть недельный рейтинг', web_app: { url: APP_URL + '?r=week#archive/rating' } }]],
};
const DAILY_KEYBOARD = {
  inline_keyboard: [[{ text: 'Открыть след дня', web_app: { url: APP_URL + '#archive/daily' } }]],
};
// Тот же текст, что и в кнопке «Поделиться досье» в игре.
function dossierShareUrl(info) {
  const text = `Моё досье в «Граф Аверин · Уютные дела»: звание «${info.rank.title}», ${info.closed} ${plural(info.closed, 'закрытое дело', 'закрытых дела', 'закрытых дел')}, ${info.stars} ${plural(info.stars, 'звезда', 'звезды', 'звёзд')} и ${info.trophies} ${plural(info.trophies, 'награда', 'награды', 'наград')}. Присоединяйтесь к расследованиям!`;
  return shareUrl('https://t.me/Averin_Game_bot?startapp=dossier', text);
}
function dossierKeyboard(info) {
  return {
    inline_keyboard: [
      [
        { text: 'Открыть досье', web_app: { url: APP_URL + '#archive/dossier' } },
        { text: 'Рейтинг', web_app: { url: APP_URL + '#archive/rating' } },
      ],
      [{ text: 'Поделиться досье', url: dossierShareUrl(info) }],
    ],
  };
}
// Тот же текст, что и в кнопке «Поделиться наградами» в игре.
function trophiesShareUrl(info) {
  const text = `Мои награды в «Граф Аверин · Уютные дела»: ${info.earned} из ${info.total} наград · ${info.percent}% коллекции. Присоединяйтесь к расследованиям!`;
  return shareUrl('https://t.me/Averin_Game_bot?startapp=trophies', text);
}
function trophiesKeyboard(info) {
  return {
    inline_keyboard: [
      [{ text: 'Открыть награды', web_app: { url: APP_URL + '#archive/trophies' } }],
      [{ text: 'Поделиться наградами', url: trophiesShareUrl(info) }],
    ],
  };
}
// Текст тот же, что и в игре; без места в рейтинге — простое приглашение.
function ratingShareUrl(data) {
  const weekly = data.scope === 'week';
  const link = 'https://t.me/Averin_Game_bot?startapp=' + (weekly ? 'rating_week' : 'rating');
  let text;
  if (data.me) {
    const deals = `${data.me.closed} ${plural(data.me.closed, 'закрытое дело', 'закрытых дела', 'закрытых дел')}`;
    const stars = `${data.me.stars} ${plural(data.me.stars, 'звезда', 'звезды', 'звёзд')}`;
    text = weekly
      ? `За эту неделю в «Граф Аверин · Уютные дела» у меня ${deals} и ${stars}. Присоединяйтесь к недельному рейтингу сыщиков!`
      : `В «Граф Аверин · Уютные дела» у меня ${deals} и ${stars}. Присоединяйтесь к рейтингу сыщиков!`;
  } else {
    text = weekly
      ? 'Присоединяйтесь к недельному рейтингу сыщиков в «Граф Аверин · Уютные дела»!'
      : 'Присоединяйтесь к рейтингу сыщиков в «Граф Аверин · Уютные дела»!';
  }
  return shareUrl(link, text);
}
function ratingKeyboard(data) {
  const weekly = data.scope === 'week';
  return {
    inline_keyboard: [
      [weekly
        ? { text: 'Открыть недельный рейтинг', web_app: { url: APP_URL + '?r=week#archive/rating' } }
        : { text: 'Открыть игру', web_app: { url: APP_URL } }],
      [{ text: 'Позвать друга', url: ratingShareUrl(data) }],
    ],
  };
}

// Текст и ссылка те же, что у кнопки «Поделиться поручениями» в игре.
function questsShareText(info) {
  const lines = ['Поручения Кузи в «Граф Аверин · Уютные дела»', ''];
  info.items.forEach((q) => {
    if (q.claimed) lines.push(`• ✅ ${q.title} — получено`);
    else if (q.ready) lines.push(`• 🎁 ${q.title} — выполнено, заберите печать в игре`);
    else lines.push(`• ◻️ ${q.title} — ${q.count} / ${q.target}`);
  });
  lines.push('', `Печатей Кузи: ${info.claimed} · сегодня получено ${info.claimedToday} из ${info.items.length}.`, 'Присоединяйтесь к расследованиям!');
  return lines.join('\n');
}

function questsKeyboard(info) {
  return {
    inline_keyboard: [
      [{ text: 'Открыть поручения', web_app: { url: APP_URL + '#archive/dossier' } }],
      [{ text: 'Поделиться поручениями', url: shareUrl('https://t.me/Averin_Game_bot?startapp=quests', questsShareText(info)) }],
    ],
  };
}
const ALL_CASES_KEYBOARD = {
  inline_keyboard: [[{ text: 'Все дела', web_app: { url: APP_URL + '#cases' } }]],
};

const TEXT_DOSSIER_EMPTY = [
  'Досье сыщика — «Граф Аверин · Уютные дела»',
  '',
  'В облаке пока нет закрытых дел. Начните первое расследование — и здесь появятся звание, звёзды, находки Кузи, серия «Следа дня», награды и место в рейтинге.',
  '',
  'Открыть игру — кнопка ниже.',
].join('\n');

const TEXT_DOSSIER_ERROR = 'Досье временно недоступно. Попробуйте чуть позже или откройте игру.';
const TEXT_TROPHIES_ERROR = 'Награды временно недоступны. Попробуйте чуть позже или откройте игру.';
const TEXT_QUESTS_ERROR = 'Поручения Кузи временно недоступны. Попробуйте чуть позже или откройте игру.';
const TEXT_CASES_ERROR = 'Дела временно недоступны. Попробуйте чуть позже или откройте игру.';
const TEXT_CASE_USAGE = [
  '🗂 Карточка дела — «Граф Аверин · Уютные дела»',
  '',
  '• /case 42 — карточка дела № 42',
  '• /case № 42 — то же самое',
  '• /case мастерская — поиск по названию, теме, описанию и категориям (можно несколько слов)',
  '• /cases — сводка по папке: сколько закрыто, что ждёт Кузю и какое дело следующее',
  '',
  'В карточке — часть романа, тема, описание, статус, тайник Кузи и победы в «Три в ряд».',
].join('\n');

function caseOpenUrl(info) {
  if (info.status === 'locked') return APP_URL + '#cases';
  if (info.status === 'kuzia') return APP_URL + '#kuzia/' + info.id;
  return APP_URL + '#play/' + info.id;
}

function casesKeyboard(info) {
  const row = [];
  if (info.current) {
    row.push({ text: `Дело № ${info.current.id}`, web_app: { url: caseOpenUrl(info.current) } });
  }
  row.push({ text: 'Все дела', web_app: { url: APP_URL + '#cases' } });
  return { inline_keyboard: [row] };
}

// Текст и ссылка те же, что у кнопки «Поделиться делом» в окне закрытия дела.
function caseShareUrl(info) {
  const text = `Дело № ${info.id} «${info.title}» закрыто в «Граф Аверин · Уютные дела»: ⭐ ${info.stars} из 3 · ошибок: ${info.errors} · тайник: ${info.secret ? 'найден' : 'не найден'}. Присоединяйтесь к расследованиям!`;
  return shareUrl('https://t.me/Averin_Game_bot?startapp=case_' + info.id, text);
}

function caseKeyboard(info) {
  const rows = [[{ text: `Открыть дело № ${info.id}`, web_app: { url: caseOpenUrl(info) } }]];
  if (info.status === 'locked') rows.push([{ text: 'Открыть дела', web_app: { url: APP_URL + '#cases' } }]);
  if (info.status === 'closed') rows.push([{ text: 'Поделиться делом', url: caseShareUrl(info) }]);
  return { inline_keyboard: rows };
}

function caseStatusLine(info) {
  switch (info.status) {
    case 'closed':
      return `✅ Дело закрыто · ⭐ ${info.stars} из 3`;
    case 'quiz':
      return '📖 Комната убрана, Кузя победил — остался вопрос по книге.';
    case 'kuzia':
      return '🐟 Комната убрана — ждёт победы Кузи в «Три в ряд».';
    case 'work':
      return `🧹 В работе — разложено ${info.placed} ${plural(info.placed, 'предмет', 'предмета', 'предметов')}.`;
    case 'new':
      return '🆕 Новое дело — комната ещё не убрана.';
    default:
      return `🔒 Под замком — сначала закройте дело № ${info.id - 1}.`;
  }
}

function caseShortStatus(info) {
  switch (info.status) {
    case 'closed':
      return 'закрыто';
    case 'quiz':
      return 'остался вопрос по книге';
    case 'kuzia':
      return 'ждёт победы Кузи';
    case 'work':
      return `в работе, разложено ${info.placed} ${plural(info.placed, 'предмет', 'предмета', 'предметов')}`;
    case 'new':
      return 'новое, комната ещё не убрана';
    default:
      return 'под замком';
  }
}

function casesText(info, name) {
  const lines = [
    `📁 Дела сыщика · ${name}`,
    '',
    `📊 Закрыто: ${info.closed} из ${info.total} · ⭐ ${info.stars} из ${info.starsMax}`,
    `✨ На три звезды: ${info.stars3} ${plural(info.stars3, 'дело', 'дела', 'дел')}`,
    `🔎 Тайники Кузи: ${info.secrets} из ${info.total}`,
    `🐟 Победы в «Три в ряд»: ${info.kuziaWins} из ${info.total}`,
    '',
  ];
  if (info.current) {
    lines.push(`📌 Сейчас: Дело № ${info.current.id} «${info.current.title}» — ${caseShortStatus(info.current)}.`);
  } else {
    lines.push(`🏆 Все ${info.total} дел закрыты!`);
  }
  if (info.recent.length) {
    lines.push('', 'Последние закрытые:');
    info.recent.forEach((c) => {
      lines.push(`✅ № ${c.id} «${c.title}» · ${'⭐'.repeat(c.stars)}`);
    });
  }
  lines.push('', 'Открыть папку дел в игре — кнопка ниже, а карточку любого дела ищет /case <номер или название>.');
  return lines.join('\n');
}

function caseCardText(info) {
  const lines = [
    `🗂 Дело № ${info.id} · «${info.title}»`,
    `📚 ${info.part}`,
    `🎭 Тема: ${info.theme}`,
    '',
    info.desc,
    '',
    caseStatusLine(info),
    `🔎 Тайник Кузи: ${info.secret ? 'найден' : 'не найден'}`,
    info.kuziaWins > 0
      ? `🎲 «Три в ряд»: побед ${info.kuziaWins} · рекорд ${info.kuziaBest}`
      : '🎲 «Три в ряд»: ещё не выиграна',
    '',
    'Открыть дело в игре — кнопка ниже.',
  ];
  return lines.join('\n');
}

function caseListText(matches, query) {
  const lines = [`🔎 По запросу «${query}» найдено дел: ${matches.length}`, ''];
  matches.slice(0, 5).forEach((c) => {
    lines.push(`№ ${c.id} «${c.title}» — ${c.theme}`);
  });
  if (matches.length > 5) lines.push('', `…и ещё ${matches.length - 5}. Уточните запрос или откройте папку дел.`);
  lines.push('', 'Карточку дела открывает /case <номер>, вся папка — кнопка ниже.');
  return lines.join('\n');
}

function questsText(info, name) {
  const lines = [
    `📜 Поручения Кузи · ${name}`,
    '',
    'Каждый день по Москве Кузя даёт три поручения из четырёх. Выполните их в игре и заберите печати.',
    '',
  ];
  info.items.forEach((q) => {
    if (q.claimed) lines.push(`✅ ${q.title} — получено`);
    else if (q.ready) lines.push(`🎁 ${q.title} — выполнено, заберите печать в игре`);
    else lines.push(`◻️ ${q.title} — ${q.count} / ${q.target}`);
    lines.push(`   ${q.text}`);
  });
  lines.push('', `🔖 Печатей Кузи: ${info.claimed} · сегодня получено ${info.claimedToday} из ${info.items.length}`);
  const next = info.claimed < 10
    ? { title: 'Кузин помощник', left: 10 - info.claimed }
    : info.claimed < 30 ? { title: 'Правая лапа Кузи', left: 30 - info.claimed } : null;
  lines.push(next
    ? `🏆 До награды «${next.title}» осталось ${next.left} ${plural(next.left, 'поручение', 'поручения', 'поручений')}.`
    : '🏆 Все награды за поручения получены.');
  const mins = Math.max(0, Math.floor(info.msLeft / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  lines.push(`🕛 До новых поручений: ${h} ${plural(h, 'час', 'часа', 'часов')} ${m} ${plural(m, 'минута', 'минуты', 'минут')} (смена в полночь по Москве).`);
  lines.push('', 'Забрать выполненные поручения можно в «Досье сыщика» — кнопка ниже.');
  return lines.join('\n');
}

function rankProgressBar(pct) {
  const full = Math.max(0, Math.min(10, Math.round(pct / 10)));
  return '▰'.repeat(full) + '▱'.repeat(10 - full) + ` ${pct}%`;
}

function dossierText(info, name, all, week) {
  const deals = (n) => `${n} ${plural(n, 'дело', 'дела', 'дел')}`;
  const stars = (n) => `${n} ${plural(n, 'звезда', 'звезды', 'звёзд')}`;
  const rank = info.rank;
  const lines = [
    `📔 Досье сыщика · ${name}`,
    '',
    `🏅 Звание: ${rank.title}`,
    rank.next
      ? `До звания «${rank.next}» осталось ${deals(rank.remaining)}.`
      : `Высшее звание: все ${info.total} дел закрыты.`,
    rankProgressBar(rank.pct),
    '',
    `📊 Дела: ${info.closed} из ${info.total} · ⭐ ${info.stars} из ${info.starsMax}`,
    `🔎 Находки Кузи: ${info.secrets} из ${info.total}`,
    `🐾 Секреты Сеи и Фриды: ${info.bonuses} из ${info.bonusesTotal}`,
    `🐟 Победы в «Три в ряд»: ${info.kuziaWins} из ${info.total}`,
    `❄️ Зимние дела: ${info.ny} из ${info.nyTotal}`,
    `🕯 След дня: ${info.dailySolved} ${plural(info.dailySolved, 'разгадка', 'разгадки', 'разгадок')} · серия ${info.dailyStreak} ${plural(info.dailyStreak, 'день', 'дня', 'дней')}`,
    `📜 Поручений Кузи: ${info.quests}`,
    `🏆 Награды: ${info.trophies} из ${info.trophiesTotal}`,
  ];
  if (all && all.me) {
    lines.push('', `🏆 В общем зачёте: ${all.me.rank}-е место из ${all.players} · ${deals(all.me.closed)} · ${stars(all.me.stars)}`);
  } else if (all) {
    lines.push('', '🏆 В общем зачёте: пока без места — закройте первое дело.');
  }
  if (week) {
    lines.push(week.me
      ? `📅 За неделю: ${deals(week.me.closed)} · ${stars(week.me.stars)} · ${week.me.rank}-е место из ${week.players}`
      : '📅 За неделю: пока без закрытых дел.');
  }
  lines.push('', 'Досье обновляется после каждого дела. Открыть его в игре — кнопка ниже.');
  return lines.join('\n');
}

function trophiesText(info, name) {
  const lines = [
    `🏆 Награды сыщика · ${name}`,
    '',
    `Получено ${info.earned} из ${info.total} наград · ${info.percent}% коллекции.`,
    '',
  ];
  info.items.forEach((t) => {
    if (t.earned) lines.push(`✅ ${t.title} — ${t.text}`);
    else if (t.target > 1) lines.push(`▫️ ${t.title} — ${t.text} (${t.value}/${t.target})`);
    else lines.push(`▫️ ${t.title} — ${t.text}`);
  });
  lines.push('', 'Награды открываются сами, когда условие выполнено. Открыть коллекцию в игре — кнопка ниже.');
  return lines.join('\n');
}

function plural(n, one, few, many) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

function ratingText(data) {
  const weekly = data.scope === 'week';
  const deals = (n) => `${n} ${plural(n, 'дело', 'дела', 'дел')}`;
  const stars = (n) => `${n} ${plural(n, 'звезда', 'звезды', 'звёзд')}`;
  const lines = [
    weekly ? 'Рейтинг сыщиков за неделю «Граф Аверин · Уютные дела»' : 'Рейтинг сыщиков «Граф Аверин · Уютные дела»',
    weekly
      ? `В рейтинге за неделю: ${deals(data.totalClosed)} · ${stars(data.totalStars)}`
      : `В рейтинге: ${deals(data.totalClosed)} · ${stars(data.totalStars)}`,
    '',
  ];
  if (!data.top.length) {
    lines.push(weekly
      ? 'На этой неделе ещё никто не закрыл дело. Самое время начать — /start откроет игру.'
      : 'Пока никто не закрыл ни одного дела. Начните первым — /start откроет игру.');
  } else {
    data.top.slice(0, 5).forEach((r) => {
      const medal = r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : `${r.rank}.`;
      const extra = weekly ? '' : ` · ${r.secrets} ${plural(r.secrets, 'находка', 'находки', 'находок')}`;
      lines.push(`${medal} ${r.name} — ${deals(r.closed)} · ${stars(r.stars)}${extra}${r.me ? ' · вы' : ''}`);
    });
    if (data.me && data.me.rank > 5) lines.push('', `Ваше место: ${data.me.rank} — ${deals(data.me.closed)} · ${stars(data.me.stars)}`);
  }
  if (weekly && data.lastWeek && data.lastWeek.players > 0 && data.lastWeek.top && data.lastWeek.top[0]) {
    const lw = data.lastWeek.top[0];
    lines.push('', `Победитель прошлой недели: ${lw.name} — ${deals(lw.closed)} · ${stars(lw.stars)}`);
    const myLast = data.lastWeek.me;
    if (myLast && myLast.rank > 1) lines.push(`На прошлой неделе вы были ${myLast.rank}-м — ${deals(myLast.closed)} · ${stars(myLast.stars)}`);
  }
  lines.push('', weekly
    ? 'Неделя считается с понедельника по московскому времени. Открыть игру и посмотреть весь рейтинг — кнопка ниже.'
    : 'Открыть игру и посмотреть весь рейтинг — кнопка ниже.');
  return lines.join('\n');
}

/* ─────────────── Rich-сообщения (Bot API 10.x) ─────────────── */

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

// Пробуем sendRichMessage; при недоступности или ошибке откатываемся на обычный текст.
async function sendRich(chatId, html, text, replyMarkup) {
  if (api && typeof api.sendRichMessage === 'function') {
    try {
      await api.sendRichMessage({ chat_id: chatId, rich_message: { html }, reply_markup: replyMarkup });
      return;
    } catch (err) {
      console.error(err);
    }
  }
  await api.sendMessage({ chat_id: chatId, text, reply_markup: replyMarkup, disable_web_page_preview: true });
}

function dailyRich(status, name) {
  let html = `<h2>След дня — «Граф Аверин · Уютные дела»</h2><p>${esc(TEXT_DAILY_ABOUT)}</p>`;
  if (status) {
    const who = name ? `${esc(name)}, ` : '';
    const today = !status.answered ? 'сегодняшний след ещё ждёт ответа'
      : status.ok ? 'сегодняшний след разгадан ✅' : 'сегодняшний след не разгадан ❌';
    let line = `${who}${today}`;
    if (status.streak > 0) line += ` · серия ${status.streak} ${plural(status.streak, 'день', 'дня', 'дней')}`;
    html += `<p><b>${line}.</b></p>`;
    if (status.solved > 0) html += `<p>Всего разгадано: <b>${status.solved}</b> ${plural(status.solved, 'след', 'следа', 'следов')}.</p>`;
  }
  html += `<p>${esc(TEXT_DAILY_TAIL)}</p>`;
  return html;
}

function questsRich(info, name) {
  const items = info.items.map((q) => {
    const status = q.claimed ? '✅ получено' : q.ready ? '🎁 выполнено, заберите печать в игре' : `◻️ ${q.count} / ${q.target}`;
    return `<li><b>${esc(q.title)}</b> — ${status}. <i>${esc(q.text)}</i></li>`;
  }).join('');
  const next = info.claimed < 10
    ? { title: 'Кузин помощник', left: 10 - info.claimed }
    : info.claimed < 30 ? { title: 'Правая лапа Кузи', left: 30 - info.claimed } : null;
  const mins = Math.max(0, Math.floor(info.msLeft / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `<h2>Поручения Кузи · ${esc(name)}</h2>
<p>Каждый день по Москве Кузя даёт три поручения из четырёх. Выполните их в игре и заберите печати.</p>
<ul>${items}</ul>
<table bordered striped>
<tr><th align="left">Печати Кузи</th><th align="right">Сегодня</th></tr>
<tr><td>Всего печатей: <b>${info.claimed}</b></td><td align="right">получено ${info.claimedToday} из ${info.items.length}</td></tr>
</table>
<p>${next ? `🏆 До награды «${esc(next.title)}» осталось <b>${next.left}</b> ${plural(next.left, 'поручение', 'поручения', 'поручений')}.` : '🏆 Все награды за поручения получены.'}</p>
<p>🕛 До новых поручений: <b>${h} ${plural(h, 'час', 'часа', 'часов')} ${m} ${plural(m, 'минута', 'минуты', 'минут')}</b> (смена в полночь по Москве).</p>
<p>Забрать выполненные поручения можно в «Досье сыщика» — кнопка ниже.</p>`;
}

function trophiesRich(info, name) {
  const rows = info.items.map((t) => {
    const status = t.earned ? '✅ получено' : t.target > 1 ? `▫️ ${t.value}/${t.target}` : '▫️ впереди';
    return `<tr><td><b>${esc(t.title)}</b></td><td>${esc(t.text)}</td><td align="right">${status}</td></tr>`;
  }).join('');
  return `<h2>Награды сыщика · ${esc(name)}</h2>
<p>Получено <b>${info.earned}</b> из ${info.total} наград · <b>${info.percent}%</b> коллекции.</p>
<table bordered striped>
<tr><th align="left">Награда</th><th align="left">Условие</th><th align="right">Статус</th></tr>
${rows}
</table>
<p>Награды открываются сами, когда условие выполнено. Открыть коллекцию в игре — кнопка ниже.</p>`;
}

function dossierRich(info, name, all, week) {
  const deals = (n) => `${n} ${plural(n, 'дело', 'дела', 'дел')}`;
  const stars = (n) => `${n} ${plural(n, 'звезда', 'звезды', 'звёзд')}`;
  const rank = info.rank;
  let html = `<h2>Досье сыщика · ${esc(name)}</h2>
<p>🏅 Звание: <b>${esc(rank.title)}</b></p>
<p>${rank.next ? `До звания «${esc(rank.next)}» осталось ${deals(rank.remaining)}.` : `Высшее звание: все ${info.total} дел закрыты.`}</p>
<p><code>${esc(rankProgressBar(rank.pct))}</code></p>
<table bordered striped>
<tr><th align="left">Раздел</th><th align="right">Прогресс</th></tr>
<tr><td>📊 Дела</td><td align="right"><b>${info.closed} из ${info.total}</b> · ⭐ ${info.stars} из ${info.starsMax}</td></tr>
<tr><td>🔎 Находки Кузи</td><td align="right">${info.secrets} из ${info.total}</td></tr>
<tr><td>🐾 Секреты Сеи и Фриды</td><td align="right">${info.bonuses} из ${info.bonusesTotal}</td></tr>
<tr><td>🐟 Победы в «Три в ряд»</td><td align="right">${info.kuziaWins} из ${info.total}</td></tr>
<tr><td>❄️ Зимние дела</td><td align="right">${info.ny} из ${info.nyTotal}</td></tr>
<tr><td>🕯 След дня</td><td align="right">${info.dailySolved} ${plural(info.dailySolved, 'разгадка', 'разгадки', 'разгадок')} · серия ${info.dailyStreak} ${plural(info.dailyStreak, 'день', 'дня', 'дней')}</td></tr>
<tr><td>📜 Поручений Кузи</td><td align="right">${info.quests}</td></tr>
<tr><td>🏆 Награды</td><td align="right">${info.trophies} из ${info.trophiesTotal}</td></tr>
</table>`;
  if (all && all.me) html += `<p>🏆 В общем зачёте: <b>${all.me.rank}-е место</b> из ${all.players} · ${deals(all.me.closed)} · ${stars(all.me.stars)}</p>`;
  else if (all) html += '<p>🏆 В общем зачёте: пока без места — закройте первое дело.</p>';
  if (week) {
    html += week.me
      ? `<p>📅 За неделю: <b>${deals(week.me.closed)}</b> · ${stars(week.me.stars)} · ${week.me.rank}-е место из ${week.players}</p>`
      : '<p>📅 За неделю: пока без закрытых дел.</p>';
  }
  html += '<p>Досье обновляется после каждого дела. Открыть его в игре — кнопка ниже.</p>';
  return html;
}

function casesRich(info, name) {
  const statusLine = info.current
    ? `📌 Сейчас: <b>Дело № ${info.current.id} «${esc(info.current.title)}»</b> — ${esc(caseShortStatus(info.current))}.`
    : `🏆 Все ${info.total} дел закрыты!`;
  let html = `<h2>Дела сыщика · ${esc(name)}</h2>
<table bordered striped>
<tr><th align="left">Показатель</th><th align="right">Значение</th></tr>
<tr><td>📊 Закрыто</td><td align="right"><b>${info.closed} из ${info.total}</b></td></tr>
<tr><td>⭐ Звёзды</td><td align="right">${info.stars} из ${info.starsMax}</td></tr>
<tr><td>✨ На три звезды</td><td align="right">${info.stars3} ${plural(info.stars3, 'дело', 'дела', 'дел')}</td></tr>
<tr><td>🔎 Тайники Кузи</td><td align="right">${info.secrets} из ${info.total}</td></tr>
<tr><td>🐟 Победы в «Три в ряд»</td><td align="right">${info.kuziaWins} из ${info.total}</td></tr>
</table>
<p>${statusLine}</p>`;
  if (info.recent.length) {
    const recent = info.recent.map((c) => `<li>✅ № ${c.id} «${esc(c.title)}» · ${'⭐'.repeat(c.stars)}</li>`).join('');
    html += `<details><summary><b>Последние закрытые</b></summary><ol>${recent}</ol></details>`;
  }
  html += '<p>Открыть папку дел в игре — кнопка ниже, а карточку любого дела ищет <code>/case &lt;номер или название&gt;</code>.</p>';
  return html;
}

function caseCardRich(info) {
  const kz = info.kuziaWins > 0
    ? `побед ${info.kuziaWins} · рекорд ${info.kuziaBest}`
    : 'ещё не выиграна';
  return `<h2>Дело № ${info.id} · «${esc(info.title)}»</h2>
<p>📚 ${esc(info.part)}</p>
<p>🎭 Тема: <b>${esc(info.theme)}</b></p>
<p>${esc(info.desc)}</p>
<table bordered striped>
<tr><td>Статус</td><td>${esc(caseStatusLine(info))}</td></tr>
<tr><td>🔎 Тайник Кузи</td><td>${info.secret ? 'найден' : 'не найден'}</td></tr>
<tr><td>🎲 «Три в ряд»</td><td>${kz}</td></tr>
</table>
<p>Открыть дело в игре — кнопка ниже.</p>`;
}

function caseListRich(matches, query) {
  const items = matches.slice(0, 5).map((c) => `<li><b>№ ${c.id}</b> «${esc(c.title)}» — ${esc(c.theme)}</li>`).join('');
  const more = matches.length > 5 ? `<p>…и ещё <b>${matches.length - 5}</b>. Уточните запрос или откройте папку дел.</p>` : '';
  return `<h2>Поиск по делам</h2>
<p>🔎 По запросу «${esc(query)}» найдено дел: <b>${matches.length}</b></p>
<ol>${items}</ol>
${more}
<p>Карточку дела открывает <code>/case &lt;номер&gt;</code>, вся папка — кнопка ниже.</p>`;
}

function caseUsageRich() {
  return '<h2>🗂 Карточка дела — «Граф Аверин · Уютные дела»</h2>\n<ul>\n<li><code>/case 42</code> — карточка дела № 42</li>\n<li><code>/case № 42</code> — то же самое</li>\n<li><code>/case мастерская</code> — поиск по названию, теме, описанию и категориям (можно несколько слов)</li>\n<li><code>/cases</code> — сводка по папке: сколько закрыто, что ждёт Кузю и какое дело следующее</li>\n</ul>\n<p>В карточке — часть романа, тема, описание, статус, тайник Кузи и победы в «Три в ряд».</p>';
}

function dossierEmptyRich() {
  return '<h2>Досье сыщика — «Граф Аверин · Уютные дела»</h2>\n<p>В облаке пока нет закрытых дел. Начните первое расследование — и здесь появятся звание, звёзды, находки Кузи, серия «Следа дня», награды и место в рейтинге.</p>\n<p>Открыть игру — кнопка ниже.</p>';
}

export default async function (message) {
  const chatId = message.chat.id;
  const text = (message.text || '').trim();
  const start = /^\/start(?:\s+(\S+))?/.exec(text);
  const startPayload = start && start[1] ? start[1].toLowerCase() : '';
  const remindCmd = /^\/remind(@\w+)?(?:\s+([\s\S]*))?$/.exec(text);
  if (remindCmd || startPayload === 'remind' || startPayload === 'remind_off') {
    const rawArg = startPayload === 'remind' ? 'on' : startPayload === 'remind_off' ? 'off' : (remindCmd[2] || '').trim().toLowerCase();
    const arg = rawArg === 'вкл' || rawArg === 'включить' || rawArg === 'да' ? 'on'
      : rawArg === 'выкл' || rawArg === 'выключить' || rawArg === 'отключить' || rawArg === 'нет' ? 'off' : rawArg;
    if (arg && arg !== 'on' && arg !== 'off') {
      await api.sendMessage({ chat_id: chatId, text: TEXT_REMIND_USAGE, reply_markup: DAILY_KEYBOARD, disable_web_page_preview: true });
      return;
    }
    const from = message.from || {};
    const uid = from.id != null ? String(from.id) : '';
    if (!uid) {
      await api.sendMessage({ chat_id: chatId, text: TEXT_REMIND_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
      return;
    }
    try {
      if (arg === 'on') {
        const res = await enableReminder(uid, chatId);
        await api.sendMessage({
          chat_id: chatId,
          text: !res ? TEXT_REMIND_ERROR : res.created ? TEXT_REMIND_ON : TEXT_REMIND_ON_AGAIN,
          reply_markup: res ? DAILY_KEYBOARD : KEYBOARD,
          disable_web_page_preview: true,
        });
        return;
      }
      if (arg === 'off') {
        const removed = await disableReminder(uid);
        await api.sendMessage({
          chat_id: chatId,
          text: removed ? TEXT_REMIND_OFF : TEXT_REMIND_OFF_AGAIN,
          reply_markup: DAILY_KEYBOARD,
          disable_web_page_preview: true,
        });
        return;
      }
      const current = await getReminder(uid);
      await api.sendMessage({
        chat_id: chatId,
        text: current ? TEXT_REMIND_STATUS_ON : TEXT_REMIND_STATUS_OFF,
        reply_markup: DAILY_KEYBOARD,
        disable_web_page_preview: true,
      });
    } catch (err) {
      console.error(err);
      await api.sendMessage({ chat_id: chatId, text: TEXT_REMIND_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
    }
    return;
  }
  if (/^\/daily(@\w+)?(\s|$)/.test(text)) {
    const from = message.from || {};
    const uid = from.id != null ? String(from.id) : '';
    let status = null;
    if (uid) {
      try {
        status = await getDailyStatus(uid);
      } catch (err) {
        console.error(err);
      }
    }
    const dailyName = displayName(from);
    await sendRich(chatId, dailyRich(status, dailyName), dailyText(status, dailyName), dailyKeyboard(status));
    return;
  }
  if (/^\/quests(@\w+)?(\s|$)/.test(text) || startPayload === 'quests') {
    const from = message.from || {};
    const uid = from.id != null ? String(from.id) : '';
    let info;
    try {
      info = await getQuests(uid);
    } catch (err) {
      console.error(err);
      await api.sendMessage({ chat_id: chatId, text: TEXT_QUESTS_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
      return;
    }
    const questsName = displayName(from);
    await sendRich(chatId, questsRich(info, questsName), questsText(info, questsName), questsKeyboard(info));
    return;
  }
  if (/^\/trophies(@\w+)?(\s|$)/.test(text) || startPayload === 'trophies') {
    const from = message.from || {};
    const uid = from.id != null ? String(from.id) : '';
    let info;
    try {
      info = await getTrophies(uid);
    } catch (err) {
      console.error(err);
      await api.sendMessage({ chat_id: chatId, text: TEXT_TROPHIES_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
      return;
    }
    const trophiesName = displayName(from);
    await sendRich(chatId, trophiesRich(info, trophiesName), trophiesText(info, trophiesName), trophiesKeyboard(info));
    return;
  }
  if (/^\/dossier(@\w+)?(\s|$)/.test(text) || startPayload === 'dossier') {
    const from = message.from || {};
    const uid = from.id != null ? String(from.id) : '';
    let info;
    try {
      info = await getDossier(uid);
    } catch (err) {
      console.error(err);
      await api.sendMessage({ chat_id: chatId, text: TEXT_DOSSIER_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
      return;
    }
    if (!info) {
      await sendRich(chatId, dossierEmptyRich(), TEXT_DOSSIER_EMPTY, KEYBOARD);
      return;
    }
    let all = null;
    let week = null;
    try { all = await getLeaderboard(uid, 'all'); } catch (err) { console.error(err); }
    try { week = await getLeaderboard(uid, 'week'); } catch (err) { console.error(err); }
    const dossierName = displayName(from);
    await sendRich(chatId, dossierRich(info, dossierName, all, week), dossierText(info, dossierName, all, week), dossierKeyboard(info));
    return;
  }
  if (/^\/cases(@\w+)?(?:\s|$)/.test(text)) {
    const from = message.from || {};
    const uid = from.id != null ? String(from.id) : '';
    let info;
    try {
      info = await getCases(uid);
    } catch (err) {
      console.error(err);
      await api.sendMessage({ chat_id: chatId, text: TEXT_CASES_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
      return;
    }
    const casesName = displayName(from);
    await sendRich(chatId, casesRich(info, casesName), casesText(info, casesName), casesKeyboard(info));
    return;
  }
  const caseCmd = /^\/case(@\w+)?(?:\s+([\s\S]*))?$/.exec(text);
  if (caseCmd) {
    const arg = (caseCmd[2] || '').trim();
    if (!arg) {
      await sendRich(chatId, caseUsageRich(), TEXT_CASE_USAGE, KEYBOARD);
      return;
    }
    const from = message.from || {};
    const uid = from.id != null ? String(from.id) : '';
    const numMatch = /^(?:№\s*)?(\d+)$/.exec(arg);
    if (numMatch) {
      const num = Number(numMatch[1]);
      let info;
      try {
        info = await getCase(uid, num);
      } catch (err) {
        console.error(err);
        await api.sendMessage({ chat_id: chatId, text: TEXT_CASES_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
        return;
      }
      if (!info) {
        const numText = arg.replace(/^№\s*/, '');
        await sendRich(
          chatId,
          `<h2>Дело не найдено</h2><p>Дело № ${esc(numText)} не найдено. В папке ${CASES_TOTAL} дел — укажите номер от 1 до ${CASES_TOTAL} или название, например <code>/case 42</code> или <code>/case мастерская</code>.</p>`,
          `Дело № ${numText} не найдено. В папке ${CASES_TOTAL} дел — укажите номер от 1 до ${CASES_TOTAL} или название, например /case 42 или /case мастерская.`,
          KEYBOARD,
        );
        return;
      }
      await sendRich(chatId, caseCardRich(info), caseCardText(info), caseKeyboard(info));
      return;
    }
    const matches = searchCases(arg);
    if (!matches.length) {
      await sendRich(
        chatId,
        `<h2>Поиск по делам</h2><p>🔎 По запросу «${esc(arg)}» ничего не нашлось. Проверьте номер или название — или откройте папку дел командой <code>/cases</code>.</p>`,
        `🔎 По запросу «${arg}» ничего не нашлось. Проверьте номер или название — или откройте папку дел командой /cases.`,
        KEYBOARD,
      );
      return;
    }
    if (matches.length === 1) {
      let info;
      try {
        info = await getCase(uid, matches[0].id);
      } catch (err) {
        console.error(err);
        await api.sendMessage({ chat_id: chatId, text: TEXT_CASES_ERROR, reply_markup: KEYBOARD, disable_web_page_preview: true });
        return;
      }
      await sendRich(chatId, caseCardRich(info), caseCardText(info), caseKeyboard(info));
      return;
    }
    await sendRich(chatId, caseListRich(matches, arg), caseListText(matches, arg), ALL_CASES_KEYBOARD);
    return;
  }
  const cmd = /^\/(rating|top|week)(@\w+)?(\s|$)/.exec(text);
  if (cmd) {
    const scope = cmd[1] === 'week' ? 'week' : 'all';
    let body;
    let data = null;
    try {
      const from = message.from && message.from.id != null ? { id: message.from.id } : null;
      data = await getLeaderboard(from ? String(from.id) : '', scope);
      body = ratingText(data);
    } catch (err) {
      console.error(err);
      body = 'Рейтинг временно недоступен. Попробуйте чуть позже или откройте игру.';
    }
    await api.sendMessage({
      chat_id: chatId,
      text: body,
      reply_markup: data ? ratingKeyboard(data) : (scope === 'week' ? WEEK_KEYBOARD : KEYBOARD),
      disable_web_page_preview: true,
    });
    return;
  }
  const isHelp = text.startsWith('/help');
  await api.sendMessage({
    chat_id: chatId,
    text: isHelp ? TEXT_HELP : TEXT_START,
    reply_markup: KEYBOARD,
    disable_web_page_preview: true,
  });
}
