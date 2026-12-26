// Данные «Досье сыщика» для бота: звание, прогресс, «След дня» и награды.
// Зеркало клиентской логики из game.js (DOSSIER_RANKS, dailyCurrentStreak, closedCount).
import { kv } from 'sdk';

const PROGRESS_PREFIX = 'grafin:progress:';
const DAY_MS = 24 * 60 * 60 * 1000;
const MSK_OFFSET = 3 * 60 * 60 * 1000;
const STREAK_LIMIT = 400;

export const DOSSIER_TOTAL = 300;
export const DOSSIER_NY_TOTAL = 30;
export const DOSSIER_BONUS_TOTAL = 20;

export const DOSSIER_RANKS = [
  { at: 0, title: 'Начинающий сыщик' },
  { at: 10, title: 'Стажёр сыска' },
  { at: 30, title: 'Младший сыщик' },
  { at: 60, title: 'Сыщик' },
  { at: 100, title: 'Старший сыщик' },
  { at: 150, title: 'Инспектор сыска' },
  { at: 220, title: 'Мастер сыска' },
  { at: 300, title: 'Легенда Петербурга' },
];

// Награды из TROPHY_DEFS в game.js: id, тексты, цель и значение прогресса.
const TROPHY_DEFS = [
  { id: 'first', title: 'Первое дело', text: 'Закрыть первое дело', target: 1, value: (s) => s.closed },
  { id: 'ten', title: 'Десять раскрытий', text: 'Закрыть 10 дел', target: 10, value: (s) => s.closed },
  { id: 'fifty', title: 'Пятьдесят дел', text: 'Закрыть 50 дел', target: 50, value: (s) => s.closed },
  { id: 'hundred', title: 'Сотня дел', text: 'Закрыть 100 дел', target: 100, value: (s) => s.closed },
  { id: 'all', title: 'Легенда Петербурга', text: 'Закрыть все 300 дел', target: 300, value: (s) => s.closed },
  { id: 'flawless', title: 'Без единой ошибки', text: 'Собрать комнату без единого промаха', target: 1, value: (s) => s.flawless },
  { id: 'three-stars', title: 'Сияние трёх звёзд', text: 'Собрать комнату на три звезды', target: 1, value: (s) => s.threeStars },
  { id: 'stars-100', title: 'Звёздный сыщик', text: 'Собрать 100 звёзд', target: 100, value: (s) => s.stars },
  { id: 'stars-300', title: 'Сияющее созвездие', text: 'Собрать 300 звёзд', target: 300, value: (s) => s.stars },
  { id: 'secrets-10', title: 'Находчивый', text: 'Найти 10 тайников Кузи', target: 10, value: (s) => s.secrets },
  { id: 'secrets-50', title: 'Хранитель тайн', text: 'Найти 50 тайников Кузи', target: 50, value: (s) => s.secrets },
  { id: 'cats-5', title: 'Друг Сеи и Фриды', text: 'Открыть 5 кошачьих секретов', target: 5, value: (s) => s.bonuses },
  { id: 'cats-20', title: 'Кошачий поверенный', text: 'Открыть все 20 секретов Сеи и Фриды', target: 20, value: (s) => s.bonuses },
  { id: 'kuzia-10', title: 'Кузин талант', text: 'Выиграть 10 партий в «Три в ряд»', target: 10, value: (s) => s.kuziaWins },
  { id: 'ny-10', title: 'Новогодний сыщик', text: 'Пройти 10 зимних дел', target: 10, value: (s) => s.ny },
  { id: 'ny-30', title: 'Покоритель зимы', text: 'Пройти все 30 зимних дел', target: 30, value: (s) => s.ny },
  { id: 'daily-1', title: 'Первый след', text: 'Разгадать загадку дня', target: 1, value: (s) => s.dailySolved },
  { id: 'daily-7', title: 'Неделя наблюдений', text: 'Разгадать загадки дня 7 дней подряд', target: 7, value: (s) => s.dailyBest },
  { id: 'quests-10', title: 'Кузин помощник', text: 'Выполнить 10 поручений Кузи', target: 10, value: (s) => s.quests },
  { id: 'quests-30', title: 'Правая лапа Кузи', text: 'Выполнить 30 поручений Кузи', target: 30, value: (s) => s.quests },
];
export const DOSSIER_TROPHY_IDS = TROPHY_DEFS.map((t) => t.id);

// Пул «Поручений Кузи» из QUEST_POOL в game.js.
export const DOSSIER_QUEST_POOL = [
  { id: 'case', title: 'Закрыть дело', text: 'Верно ответить на вопрос по книге и закрыть любое дело' },
  { id: 'three', title: 'Три звезды', text: 'Убрать комнату любого дела на три звезды' },
  { id: 'tri', title: 'Партия Кузи', text: 'Выиграть партию в «Три в ряд» за Кузю' },
  { id: 'secret', title: 'Тайник Кузи', text: 'Найти тайник Кузи в комнате любого дела' },
];

function isObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function countKeys(bag) {
  return isObject(bag) ? Object.keys(bag).length : 0;
}

export function rankFor(closed) {
  const n = Math.max(0, Math.floor(Number(closed) || 0));
  let idx = 0;
  for (let i = 0; i < DOSSIER_RANKS.length; i += 1) {
    if (n >= DOSSIER_RANKS[i].at) idx = i;
  }
  const current = DOSSIER_RANKS[idx];
  const next = DOSSIER_RANKS[idx + 1] || null;
  const span = next ? next.at - current.at : 1;
  const done = next ? Math.min(span, Math.max(0, n - current.at)) : 1;
  return {
    idx,
    title: current.title,
    next: next ? next.title : null,
    remaining: next ? Math.max(0, next.at - n) : 0,
    pct: next ? Math.round((done / span) * 100) : 100,
  };
}

function mskDateKey(now) {
  return new Date(now + MSK_OFFSET).toISOString().slice(0, 10);
}

function dayNumber(key) {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return NaN;
  return Math.floor(Date.parse(key + 'T00:00:00Z') / DAY_MS);
}

function dateKey(n) {
  return new Date(n * DAY_MS).toISOString().slice(0, 10);
}

export function dailyInfo(state, now = Date.now()) {
  const days = state && state.daily && isObject(state.daily.days) ? state.daily.days : {};
  let solved = 0;
  Object.keys(days).forEach((key) => {
    if (days[key] && days[key].ok === 1) solved += 1;
  });
  const ok = (n) => {
    const entry = days[dateKey(n)];
    return !!(entry && entry.ok === 1);
  };
  const todayKey = mskDateKey(now);
  const today = dayNumber(todayKey);
  let n = today;
  const todayEntry = days[todayKey];
  if (todayEntry) {
    if (todayEntry.ok !== 1) return { solved, streak: 0 };
  } else {
    n -= 1;
  }
  let streak = 0;
  while (streak < STREAK_LIMIT && ok(n)) {
    streak += 1;
    n -= 1;
  }
  return { solved, streak };
}

// Сетка последних 7 дней (сегодня в конце): 🟩 верно, 🟥 неверно, ⬜ нет ответа.
function dailyGrid(days, today) {
  let grid = '';
  for (let n = today - 6; n <= today; n += 1) {
    const entry = days[dateKey(n)];
    grid += isObject(entry) ? (entry.ok === 1 ? '🟩' : '🟥') : '⬜';
  }
  return grid;
}

// Для /daily и напоминания: ответил ли пользователь сегодня, верно ли, серия и недельная полоса.
export function dailyStatus(state, now = Date.now()) {
  const days = state && state.daily && isObject(state.daily.days) ? state.daily.days : {};
  const key = mskDateKey(now);
  const entry = days[key];
  const answered = isObject(entry);
  const info = dailyInfo(state, now);
  const today = dayNumber(key);
  const grid = Number.isFinite(today) ? dailyGrid(days, today) : '⬜⬜⬜⬜⬜⬜⬜';
  return { answered, ok: answered && entry.ok === 1, solved: info.solved, streak: info.streak, grid };
}

export async function getDailyStatus(uid, now = Date.now()) {
  const id = uid == null ? '' : String(uid);
  const row = id ? await kv.get(PROGRESS_PREFIX + id) : null;
  const state = row && isObject(row.state) ? row.state : null;
  return dailyStatus(state, now);
}

function dailyBestStreak(days) {
  const nums = Object.keys(days)
    .filter((k) => isObject(days[k]) && days[k].ok === 1)
    .map(dayNumber)
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  let best = 0;
  let cur = 0;
  let prev = null;
  nums.forEach((n) => {
    cur = prev != null && n === prev + 1 ? cur + 1 : 1;
    if (cur > best) best = cur;
    prev = n;
  });
  return best;
}

// Все 20 наград с прогрессом и статусом «получено» (или null/пустое состояние — нули).
export function trophiesInfo(state, now = Date.now()) {
  const summary = dossierSummary(state, now);
  const results = state && isObject(state.results) ? state.results : {};
  let stars = 0;
  let flawless = 0;
  let threeStars = 0;
  Object.keys(results).forEach((id) => {
    const r = results[id];
    if (!isObject(r)) return;
    stars += Math.max(0, Math.min(3, Math.floor(Number(r.stars)) || 0));
    if ((Number(r.errors) || 0) === 0) flawless = 1;
    if ((Number(r.stars) || 0) >= 3) threeStars = 1;
  });
  const days = state && state.daily && isObject(state.daily.days) ? state.daily.days : {};
  const stats = {
    closed: summary.closed,
    stars,
    flawless,
    threeStars,
    secrets: summary.secrets,
    bonuses: summary.bonuses,
    kuziaWins: summary.kuziaWins,
    ny: summary.ny,
    dailySolved: summary.dailySolved,
    dailyBest: dailyBestStreak(days),
    quests: summary.quests,
  };
  const bag = state && isObject(state.trophies) ? state.trophies : {};
  const items = TROPHY_DEFS.map((t) => {
    let raw = 0;
    try {
      raw = Math.max(0, Math.floor(Number(t.value(stats)) || 0));
    } catch (err) {
      raw = 0;
    }
    const value = Math.min(t.target, raw);
    return { id: t.id, title: t.title, text: t.text, target: t.target, value, earned: !!bag[t.id] || value >= t.target };
  });
  const earned = items.filter((it) => it.earned).length;
  return { items, earned, total: items.length, percent: items.length ? Math.round((earned / items.length) * 100) : 0 };
}

export async function getTrophies(uid, now = Date.now()) {
  const id = uid == null ? '' : String(uid);
  const row = id ? await kv.get(PROGRESS_PREFIX + id) : null;
  const state = row && isObject(row.state) ? row.state : null;
  return trophiesInfo(state, now);
}

// Сегодняшние поручения Кузи: 3 из 4 по дню МСК, прогресс из state.quests.days[<дата>].
export function questsInfo(state, now = Date.now()) {
  const key = mskDateKey(now);
  const num = dayNumber(key);
  const pool = DOSSIER_QUEST_POOL;
  const skip = Number.isFinite(num) ? ((num % pool.length) + pool.length) % pool.length : -1;
  const active = pool.filter((_, i) => i !== skip);
  const qstate = state && isObject(state.quests) ? state.quests : {};
  const claimedRaw = Number(qstate.claimed);
  const claimed = Number.isFinite(claimedRaw) ? Math.max(0, Math.min(100000, Math.floor(claimedRaw))) : 0;
  const days = isObject(qstate.days) ? qstate.days : {};
  const day = isObject(days[key]) ? days[key] : {};
  const counts = isObject(day.c) ? day.c : {};
  const taken = isObject(day.claimed) ? day.claimed : {};
  const items = active.map((q) => {
    const count = Math.min(1, Math.max(0, Math.floor(Number(counts[q.id]) || 0)));
    const got = !!taken[q.id];
    return { id: q.id, title: q.title, text: q.text, target: 1, count, claimed: got, ready: !got && count >= 1 };
  });
  const resetAt = (Math.floor((now + MSK_OFFSET) / DAY_MS) + 1) * DAY_MS - MSK_OFFSET;
  return {
    key,
    items,
    claimed,
    claimedToday: items.filter((q) => q.claimed).length,
    resetAt,
    msLeft: Math.max(0, resetAt - now),
  };
}

export function dossierSummary(state, now = Date.now()) {
  const results = state && isObject(state.results) ? state.results : {};
  let closed = 0;
  let stars = 0;
  Object.keys(results).forEach((id) => {
    const r = results[id];
    if (!isObject(r)) return;
    if (r.deduction && r.deduction.correct === false) return; // комната убрана, но вопрос по книге ещё не отвечен
    closed += 1;
    stars += Math.max(1, Math.min(3, Math.floor(Number(r.stars)) || 1));
  });
  const nyResults = state && state.ny && isObject(state.ny.results) ? state.ny.results : {};
  const ny = Object.keys(nyResults).filter((id) => nyResults[id] && nyResults[id].done).length;
  const kuziaBag = state && isObject(state.kuzia) ? state.kuzia : {};
  const kuziaWins = Object.keys(kuziaBag).filter((id) => kuziaBag[id] && Number(kuziaBag[id].wins) > 0).length;
  const trophiesBag = state && isObject(state.trophies) ? state.trophies : {};
  const trophies = DOSSIER_TROPHY_IDS.filter((id) => !!trophiesBag[id]).length;
  const questsRaw = state && isObject(state.quests) ? Number(state.quests.claimed) : 0;
  const quests = Number.isFinite(questsRaw) ? Math.max(0, Math.min(100000, Math.floor(questsRaw))) : 0;
  const daily = dailyInfo(state, now);
  return {
    closed,
    stars,
    total: DOSSIER_TOTAL,
    starsMax: DOSSIER_TOTAL * 3,
    secrets: countKeys(state && state.secrets),
    bonuses: countKeys(state && state.bonuses),
    bonusesTotal: DOSSIER_BONUS_TOTAL,
    ny,
    nyTotal: DOSSIER_NY_TOTAL,
    kuziaWins,
    quests,
    trophies,
    trophiesTotal: DOSSIER_TROPHY_IDS.length,
    dailySolved: daily.solved,
    dailyStreak: daily.streak,
    rank: rankFor(closed),
  };
}

export async function getDossier(uid, now = Date.now()) {
  const id = uid == null ? '' : String(uid);
  if (!id) return null;
  const row = await kv.get(PROGRESS_PREFIX + id);
  const state = row && isObject(row.state) ? row.state : null;
  return state ? dossierSummary(state, now) : null;
}

// Для /quests: даже без сохранённого прогресса возвращает сегодняшние поручения с нулями.
export async function getQuests(uid, now = Date.now()) {
  const id = uid == null ? '' : String(uid);
  if (!id) return null;
  const row = await kv.get(PROGRESS_PREFIX + id);
  const state = row && isObject(row.state) ? row.state : null;
  return questsInfo(state, now);
}
