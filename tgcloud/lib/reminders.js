// Подписка на утреннее напоминание о «Следе дня» (KV, без БД).
import { kv } from 'sdk';

const REMIND_PREFIX = 'grafin:remind:';
export const REMINDERS_PREFIX = REMIND_PREFIX;
const PAGE_LIMIT = 100;
const MAX_PAGES = 100;

function isObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function cleanUid(uid) {
  const s = uid == null ? '' : String(uid).trim();
  return /^[1-9]\d{0,19}$/.test(s) ? s : '';
}

function cleanChatId(value) {
  const n = Number(value);
  return Number.isFinite(n) && n !== 0 && Math.abs(n) <= 1e15 ? n : null;
}

function cleanRecord(key, row) {
  if (!isObject(row)) return null;
  const uid = cleanUid(row.uid);
  if (!uid || REMIND_PREFIX + uid !== key) return null;
  const chatId = cleanChatId(row.chatId);
  if (chatId == null) return null;
  const since = Number(row.since);
  return { uid, chatId, since: Number.isFinite(since) && since > 0 ? Math.floor(since) : 0 };
}

export function remindKey(uid) {
  const clean = cleanUid(uid);
  return clean ? REMIND_PREFIX + clean : '';
}

export async function getReminder(uid) {
  const key = remindKey(uid);
  if (!key) return null;
  return cleanRecord(key, await kv.get(key));
}

// Включает напоминание; повторный вызов сохраняет дату подписки и обновляет чат.
export async function enableReminder(uid, chatId, now = Date.now()) {
  const key = remindKey(uid);
  const chat = cleanChatId(chatId != null ? chatId : uid);
  if (!key || chat == null) return null;
  const existing = cleanRecord(key, await kv.get(key));
  const record = {
    uid: key.slice(REMIND_PREFIX.length),
    chatId: chat,
    since: existing && existing.since > 0 ? existing.since : Math.floor(Number(now) || Date.now()),
  };
  await kv.set(key, record);
  return { record, created: !existing };
}

export async function disableReminder(uid) {
  const key = remindKey(uid);
  if (!key) return false;
  return !!(await kv.delete(key));
}

// Все подписчики постранично (limit KV — до 100 записей); after — uid последнего обработанного.
export async function listReminders(options = {}) {
  const afterUid = cleanUid(options.after);
  const afterKey = afterUid ? REMIND_PREFIX + afterUid : '';
  const out = [];
  let cursor = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const res = await kv.entries({ prefix: REMIND_PREFIX, limit: PAGE_LIMIT, cursor });
    const entries = res && Array.isArray(res.entries) ? res.entries : [];
    for (const entry of entries) {
      if (!Array.isArray(entry) || entry.length < 2) continue;
      const key = String(entry[0] || '');
      if (afterKey && key <= afterKey) continue;
      const record = cleanRecord(key, entry[1]);
      if (record) out.push(record);
    }
    cursor = res && res.cursor ? res.cursor : null;
    if (!cursor) break;
  }
  return out;
}
