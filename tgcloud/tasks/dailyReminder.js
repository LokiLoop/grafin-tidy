// Утреннее напоминание о «Следе дня» по расписанию (09:00 МСК = 06:00 UTC).
import { api, tasks } from 'sdk';
import { listReminders, disableReminder } from '../lib/reminders.js';
import { getDailyStatus } from '../lib/dossier.js';

const APP_URL = 'https://app9071012779.tgcloud.ai/';
const BATCH = 60; // подписчиков за один запуск, остальным — продолжение через tasks.enqueue

const KEYBOARD = {
  inline_keyboard: [
    [{ text: 'Открыть след дня', web_app: { url: APP_URL + '#archive/daily' } }],
    [{ text: 'Отключить напоминания', url: 'https://t.me/Averin_Game_bot?start=remind_off' }],
  ],
};

const TEXT = [
  '☀️ Доброе утро! Новый «След дня» уже ждёт',
  '',
  'Короткая загадка на внимание и логику появилась в игре. Одна попытка, разбор после ответа и серия наблюдений — не пропустите сегодняшний след.',
  '',
  'Отключить напоминания можно командой /remind off.',
].join('\n');

function streakText(n) {
  const last = n % 100;
  const word = n % 10 === 1 && last !== 11 ? 'день' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(last) ? 'дня' : 'дней';
  return [
    '☀️ Доброе утро! Новый «След дня» уже ждёт',
    '',
    `🔥 Серия наблюдений: ${n} ${word} подряд. Разгадайте сегодняшний след, чтобы её продлить.`,
    '',
    'Одна попытка и разбор после ответа — не пропустите сегодняшний след.',
    '',
    'Отключить напоминания можно командой /remind off.',
  ].join('\n');
}

// Личный статус «Следа дня»: уже ответивших сегодня не тревожим, а серию подсказываем.
async function reminderFor(uid) {
  let status = null;
  try {
    status = await getDailyStatus(uid);
  } catch (err) {
    console.error(err);
  }
  if (status && status.answered) return null;
  return status && status.streak > 0 ? streakText(status.streak) : TEXT;
}

async function dropSubscriber(uid) {
  try {
    await disableReminder(uid);
  } catch (err) {
    console.error(err);
  }
}

export default async function (input, ctx) {
  const after = input && typeof input.after === 'string' ? input.after : '';
  const list = await listReminders({ after });
  let lastUid = after;
  const end = Math.min(list.length, BATCH);
  for (let i = 0; i < end; i += 1) {
    const r = list[i];
    lastUid = r.uid;
    const text = await reminderFor(r.uid);
    if (!text) continue;
    try {
      await api.sendMessage({ chat_id: r.chatId, text, reply_markup: KEYBOARD, disable_web_page_preview: true });
    } catch (err) {
      const code = err && Number(err.code);
      if (code === 400 || code === 403) {
        // Чат недоступен: бот заблокирован или чат удалён — отписываем.
        await dropSubscriber(r.uid);
        continue;
      }
      if (code === 429) {
        const retry = Number(err.parameters && err.parameters.retry_after);
        const wait = Math.max(1, Math.min(3600, Math.floor(retry) || 60));
        // Продолжаем с этого же подписчика после паузы.
        const resumeAfter = i > 0 ? list[i - 1].uid : after;
        await tasks.enqueue('dailyReminder', { after: resumeAfter }, { delay: wait });
        return;
      }
      console.error(err);
    }
  }
  if (list.length > BATCH) {
    await tasks.enqueue('dailyReminder', { after: lastUid }, { delay: 1 });
  }
}
