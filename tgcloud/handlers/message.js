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
  '• Прогресс привязан к вашему Telegram ID, хранится в облаке Telegram и в защищённом serverless-хранилище.',
  '• /rating — живой рейтинг сыщиков: дела, звёзды и находки. Таблица также есть в дневнике.',
].join('\n');

const KEYBOARD = {
  inline_keyboard: [[{ text: 'Открыть игру', web_app: { url: APP_URL } }]],
};

function ratingText(data) {
  const lines = [
    'Рейтинг сыщиков «Граф Аверин · Уютные дела»',
    `В рейтинге: ${data.players} · закрыто дел: ${data.totalClosed} · звёзд: ${data.totalStars}`,
    '',
  ];
  if (!data.top.length) {
    lines.push('Пока никто не закрыл ни одного дела. Начните первым — /start откроет игру.');
  } else {
    data.top.slice(0, 5).forEach((r) => {
      const medal = r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : `${r.rank}.`;
      lines.push(`${medal} ${r.name} — ${r.closed} дел · ${r.stars} звёзд · ${r.secrets} находок${r.me ? ' · вы' : ''}`);
    });
    if (data.me && data.me.rank > 5) lines.push('', `Ваше место: ${data.me.rank} — ${data.me.closed} дел · ${data.me.stars} звёзд`);
  }
  lines.push('', 'Открыть игру и посмотреть весь рейтинг — кнопка ниже.');
  return lines.join('\n');
}

export default async function (message) {
  const chatId = message.chat.id;
  const text = (message.text || '').trim();
  if (/^\/(rating|top)(@\w+)?(\s|$)/.test(text)) {
    let body;
    try {
      const from = message.from && message.from.id != null ? { id: message.from.id } : null;
      body = ratingText(await getLeaderboard(from ? String(from.id) : ''));
    } catch (err) {
      console.error(err);
      body = 'Рейтинг временно недоступен. Попробуйте чуть позже или откройте игру.';
    }
    await api.sendMessage({ chat_id: chatId, text: body, reply_markup: KEYBOARD, disable_web_page_preview: true });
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
