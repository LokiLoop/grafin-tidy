// «След дня»: московская дата, номер загадки и ключи ответов для serverless-эндпоинта.
// Список должен совпадать с порядком загадок в daily.js (проверяется тестом).
export const DAILY_COUNT = 30;
export const DAILY_ANSWERS = [0, 3, 1, 0, 2, 2, 2, 0, 2, 0, 1, 0, 2, 0, 3, 1, 0, 1, 2, 1, 0, 0, 1, 0, 1, 3, 3, 1, 1, 2];
const MSK_OFFSET = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export function mskDateKey(now = Date.now()) {
  return new Date(now + MSK_OFFSET).toISOString().slice(0, 10);
}

export function dayNumber(key) {
  return Math.floor(Date.parse(key + 'T00:00:00Z') / DAY_MS);
}

export function dailyIndex(key) {
  const n = dayNumber(key);
  return ((n % DAILY_COUNT) + DAILY_COUNT) % DAILY_COUNT;
}

export function isDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const n = dayNumber(value);
  return Number.isFinite(n) && new Date(n * DAY_MS).toISOString().slice(0, 10) === value;
}
