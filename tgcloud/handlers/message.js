import { api } from 'sdk';
import { getLeaderboard } from '../lib/players.js';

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
  '• Прогресс привязан к вашему Telegram ID, хранится в облаке Telegram и в защищённом serverless-хранилище.',
  '• /rating — живой рейтинг сыщиков: дела, звёзды и находки; /week — рейтинг за неделю. Таблица также есть в дневнике.',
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
  if (/^\/daily(@\w+)?(\s|$)/.test(text)) {
    await api.sendMessage({ chat_id: chatId, text: TEXT_DAILY, reply_markup: DAILY_KEYBOARD, disable_web_page_preview: true });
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
