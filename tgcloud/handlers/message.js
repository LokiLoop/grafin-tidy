import { api } from 'sdk';
import { displayName, getLeaderboard } from '../lib/players.js';
import { getDossier, getQuests } from '../lib/dossier.js';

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
].join('\n');

const TEXT_DAILY = [
  'След дня — «Граф Аверин · Уютные дела»',
  '',
  'Кузя оставил на столе короткую загадку на внимание и логику. Одна попытка, разбор после ответа и общая статистика сыщиков. Верные ответы подряд собирают серию наблюдений и награды.',
  '',
  'Сегодняшний след ждёт в игре — кнопка ниже.',
].join('\n');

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
const DOSSIER_KEYBOARD = {
  inline_keyboard: [[
    { text: 'Открыть досье', web_app: { url: APP_URL + '#archive/dossier' } },
    { text: 'Рейтинг', web_app: { url: APP_URL + '#archive/rating' } },
  ]],
};
const QUESTS_KEYBOARD = {
  inline_keyboard: [[
    { text: 'Открыть поручения', web_app: { url: APP_URL + '#archive/dossier' } },
  ]],
};

const TEXT_DOSSIER_EMPTY = [
  'Досье сыщика — «Граф Аверин · Уютные дела»',
  '',
  'В облаке пока нет закрытых дел. Начните первое расследование — и здесь появятся звание, звёзды, находки Кузи, серия «Следа дня», награды и место в рейтинге.',
  '',
  'Открыть игру — кнопка ниже.',
].join('\n');

const TEXT_DOSSIER_ERROR = 'Досье временно недоступно. Попробуйте чуть позже или откройте игру.';
const TEXT_QUESTS_ERROR = 'Поручения Кузи временно недоступны. Попробуйте чуть позже или откройте игру.';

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

export default async function (message) {
  const chatId = message.chat.id;
  const text = (message.text || '').trim();
  const start = /^\/start(?:\s+(\S+))?/.exec(text);
  const startPayload = start && start[1] ? start[1].toLowerCase() : '';
  if (/^\/daily(@\w+)?(\s|$)/.test(text)) {
    await api.sendMessage({ chat_id: chatId, text: TEXT_DAILY, reply_markup: DAILY_KEYBOARD, disable_web_page_preview: true });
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
    await api.sendMessage({
      chat_id: chatId,
      text: questsText(info, displayName(from)),
      reply_markup: QUESTS_KEYBOARD,
      disable_web_page_preview: true,
    });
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
      await api.sendMessage({ chat_id: chatId, text: TEXT_DOSSIER_EMPTY, reply_markup: KEYBOARD, disable_web_page_preview: true });
      return;
    }
    let all = null;
    let week = null;
    try { all = await getLeaderboard(uid, 'all'); } catch (err) { console.error(err); }
    try { week = await getLeaderboard(uid, 'week'); } catch (err) { console.error(err); }
    await api.sendMessage({
      chat_id: chatId,
      text: dossierText(info, displayName(from), all, week),
      reply_markup: DOSSIER_KEYBOARD,
      disable_web_page_preview: true,
    });
    return;
  }
  const cmd = /^\/(rating|top|week)(@\w+)?(\s|$)/.exec(text);
  if (cmd) {
    const scope = cmd[1] === 'week' ? 'week' : 'all';
    let body;
    try {
      const from = message.from && message.from.id != null ? { id: message.from.id } : null;
      body = ratingText(await getLeaderboard(from ? String(from.id) : '', scope));
    } catch (err) {
      console.error(err);
      body = 'Рейтинг временно недоступен. Попробуйте чуть позже или откройте игру.';
    }
    await api.sendMessage({ chat_id: chatId, text: body, reply_markup: scope === 'week' ? WEEK_KEYBOARD : KEYBOARD, disable_web_page_preview: true });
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
