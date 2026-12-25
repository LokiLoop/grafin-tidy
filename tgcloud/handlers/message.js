import { api } from 'sdk';

// Адрес Mini App на Telegram Serverless подставляется после первого push.
const APP_URL = 'https://app0000000000.tgcloud.ai/';

const TEXT_START = [
  'Добро пожаловать в «Граф Аверин · Уютные дела»!',
  '',
  'В Петербурге снова неспокойно, а на столе остывает чай. В папке десять дел и 160 предметов: находите улики, раскладывайте их по коробкам и делайте вывод сыщика. Кузя подскажет, если что.',
].join('\n');

const TEXT_HELP = [
  'Как играть:',
  '• Нажмите на предмет в комнате, затем на подходящую коробку — или перетащите его.',
  '• Ошиблись коробкой? Кузя подскажет категорию, но звёзд станет меньше.',
  '• Кузя-помощник раз за попытку бесплатно подсветит предмет. Ещё три подсказки — в запасе.',
  '• Присматривайтесь к комнате: в каждом деле спрятан тайник с находкой для дневника.',
  '• После уборки ответьте на вопрос сыщика — верный вывод закроет дело и откроет следующее.',
  'Прогресс сохраняется в Telegram и доступен с любого устройства.',
].join('\n');

const KEYBOARD = {
  inline_keyboard: [[{ text: 'Открыть игру', web_app: { url: APP_URL } }]],
};

export default async function (message) {
  const chatId = message.chat.id;
  const text = (message.text || '').trim();
  const isHelp = text.startsWith('/help');
  await api.sendMessage({
    chat_id: chatId,
    text: isHelp ? TEXT_HELP : TEXT_START,
    reply_markup: KEYBOARD,
    disable_web_page_preview: true,
  });
}
