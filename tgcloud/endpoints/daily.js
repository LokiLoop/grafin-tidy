// «След дня»: выдача загадки дня, приём одного ответа и общая статистика в KV.
// Пользователь определяется только проверенным платформой ctx.initData.user.
import { kv, EndpointError } from 'sdk';
import { DAILY_ANSWERS, dailyIndex, mskDateKey, isDateKey } from '../lib/daily.js';

const AGG_PREFIX = 'grafin:daily:';
const USER_PREFIX = 'grafin:daily:user:';
const EMPTY_COUNTS = () => [0, 0, 0, 0];

function cleanCounts(row) {
  const counts = EMPTY_COUNTS();
  if (!row || !Array.isArray(row.counts)) return counts;
  for (let i = 0; i < 4; i += 1) counts[i] = Math.max(0, Math.floor(Number(row.counts[i])) || 0);
  return counts;
}

function cleanChoice(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= 3 ? n : -1;
}

async function bumpAggregate(key, choice) {
  let row = null;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    row = await kv.get(key);
    const counts = cleanCounts(row);
    counts[choice] += 1;
    const total = counts.reduce((sum, n) => sum + n, 0);
    const next = { counts, total, updatedAt: Date.now() };
    const res = await kv.compareAndSwap(key, row, next);
    if (res && res.ok) return next;
    row = res ? res.value : row;
  }
  return row ? { counts: cleanCounts(row), total: cleanCounts(row).reduce((s, n) => s + n, 0) } : { counts: EMPTY_COUNTS(), total: 0 };
}

export default async function (input, ctx) {
  const user = ctx.initData && ctx.initData.user;
  const uid = user && user.id != null ? String(user.id) : '';
  if (!uid) throw new EndpointError('Нет данных пользователя Telegram', { code: 'NO_USER' });

  const today = mskDateKey(Date.now());
  const asked = input && input.date != null ? String(input.date) : today;
  if (!isDateKey(asked)) throw new EndpointError('Некорректная дата', { code: 'BAD_DATE' });
  const op = input && input.op === 'answer' ? 'answer' : 'get';

  if (asked !== today) {
    return { date: today, stale: true, index: dailyIndex(today), total: 0, counts: null, yourChoice: null };
  }

  const aggKey = AGG_PREFIX + today;
  const userKey = USER_PREFIX + today + ':' + uid;
  const index = dailyIndex(today);

  if (op === 'get') {
    const [agg, mine] = await Promise.all([kv.get(aggKey), kv.get(userKey)]);
    const counts = cleanCounts(agg);
    const total = agg && Number(agg.total) > 0 ? Math.max(0, Math.floor(Number(agg.total)) || 0) : counts.reduce((s, n) => s + n, 0);
    const yourChoice = mine ? cleanChoice(mine.c) : -1;
    return {
      date: today,
      index,
      total,
      counts: yourChoice >= 0 ? counts : null,
      yourChoice: yourChoice >= 0 ? yourChoice : null,
    };
  }

  const choice = cleanChoice(input && input.choice);
  if (choice < 0) throw new EndpointError('Некорректный вариант ответа', { code: 'BAD_CHOICE' });
  const ok = choice === DAILY_ANSWERS[index];

  const mine = await kv.get(userKey);
  if (mine && cleanChoice(mine.c) >= 0) {
    const agg = await kv.get(aggKey);
    const counts = cleanCounts(agg);
    const total = counts.reduce((s, n) => s + n, 0);
    return { date: today, index, already: true, yourChoice: cleanChoice(mine.c), ok: cleanChoice(mine.c) === DAILY_ANSWERS[index], total, counts };
  }

  const claim = await kv.compareAndSwap(userKey, null, { c: choice, ok: ok ? 1 : 0, at: Date.now() });
  if (!claim || !claim.ok) {
    const existing = claim && claim.value ? claim.value : await kv.get(userKey);
    const agg = await kv.get(aggKey);
    const counts = cleanCounts(agg);
    const prev = existing ? cleanChoice(existing.c) : -1;
    return {
      date: today,
      index,
      already: true,
      yourChoice: prev >= 0 ? prev : null,
      ok: prev >= 0 ? prev === DAILY_ANSWERS[index] : null,
      total: counts.reduce((s, n) => s + n, 0),
      counts,
    };
  }

  const next = await bumpAggregate(aggKey, choice);
  return { date: today, index, already: false, yourChoice: choice, ok, total: next.total, counts: next.counts };
}
