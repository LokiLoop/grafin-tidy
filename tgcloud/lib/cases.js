// Папка дел для бота: карточка дела, поиск и сводка по прогрессу из KV.
// Статусы и поиск зеркалят клиентскую логику из game.js (CASES_FILTERS, caseMatchesQuery).
import { kv } from 'sdk';
import { CASES_CATALOG } from './cases-catalog.js';

const PROGRESS_PREFIX = 'grafin:progress:';

function isObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function norm(value) {
  return String(value == null ? '' : value).toLowerCase().replace(/ё/g, 'е');
}

export const CASES_TOTAL = CASES_CATALOG.length;

export function caseById(id) {
  const n = Number(id);
  if (!Number.isInteger(n) || n < 1 || n > CASES_CATALOG.length) return null;
  return CASES_CATALOG[n - 1] || null;
}

function closedAt(state, id) {
  const results = state && isObject(state.results) ? state.results : {};
  const r = results[id];
  return !!(isObject(r) && isObject(r.deduction) && r.deduction.correct === true);
}

export function caseInfo(state, id) {
  const c = typeof id === 'object' && id ? id : caseById(id);
  if (!c) return null;
  const results = state && isObject(state.results) ? state.results : {};
  const attempts = state && isObject(state.attempts) ? state.attempts : {};
  const secrets = state && isObject(state.secrets) ? state.secrets : {};
  const kuziaBag = state && isObject(state.kuzia) ? state.kuzia : {};
  const res = isObject(results[c.id]) ? results[c.id] : null;
  const att = isObject(attempts[c.id]) ? attempts[c.id] : null;
  const k = isObject(kuziaBag[c.id]) ? kuziaBag[c.id] : null;
  const closed = !!(res && isObject(res.deduction) && res.deduction.correct === true);
  const roomDone = !!res;
  const kuziaWins = k ? Math.max(0, Math.min(9999, Math.floor(Number(k.wins)) || 0)) : 0;
  const kuziaBest = k ? Math.max(0, Math.min(9999999, Math.floor(Number(k.best)) || 0)) : 0;
  const placed = att && Array.isArray(att.placed) ? att.placed.length : 0;
  const unlocked = c.id === 1 || closedAt(state, c.id - 1);
  const stars = res ? Math.max(1, Math.min(3, Math.floor(Number(res.stars)) || 1)) : 0;
  const errRaw = res ? Number(res.errors) : 0;
  const errors = Number.isFinite(errRaw) ? Math.max(0, Math.floor(errRaw)) : 0;
  let status;
  if (closed) status = 'closed';
  else if (res) status = kuziaWins > 0 ? 'quiz' : 'kuzia';
  else if (placed > 0) status = 'work';
  else if (unlocked) status = 'new';
  else status = 'locked';
  const completedAt = res && Number.isFinite(Number(res.completedAt)) ? Math.max(0, Number(res.completedAt)) : 0;
  return {
    id: c.id,
    title: c.title,
    part: c.part,
    theme: c.theme,
    desc: c.desc,
    categories: c.categories.slice(),
    unlocked,
    closed,
    roomDone,
    stars,
    errors,
    stars3: closed && stars >= 3,
    secret: !!secrets[c.id],
    kuziaWins,
    kuziaBest,
    placed,
    completedAt,
    status,
  };
}

export function casesSummary(state) {
  const list = CASES_CATALOG.map((c) => caseInfo(state, c));
  const closedList = list.filter((c) => c.closed);
  const current = list.find((c) => !c.closed) || null;
  const recent = closedList
    .slice()
    .sort((a, b) => (b.completedAt - a.completedAt) || (b.id - a.id))
    .slice(0, 5);
  return {
    total: list.length,
    closed: closedList.length,
    stars: closedList.reduce((sum, c) => sum + c.stars, 0),
    starsMax: list.length * 3,
    stars3: list.filter((c) => c.stars3).length,
    secrets: list.filter((c) => c.secret).length,
    kuziaWins: list.filter((c) => c.kuziaWins > 0).length,
    current,
    recent,
    allClosed: closedList.length === list.length,
  };
}

export function searchCases(query) {
  const q = norm(query).trim();
  if (!q) return [];
  const exact = q.match(/^№\s*(\d+)$/) || q.match(/^\d+$/);
  if (exact) {
    const c = caseById(exact[1] != null ? exact[1] : exact[0]);
    return c ? [c] : [];
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  return CASES_CATALOG.filter((c) => {
    const hay = norm(`№ ${c.id} ${c.id} ${c.title} ${c.desc} Дело № ${c.id} · ${c.theme} ${c.categories.join(' ')}`);
    return tokens.every((t) => hay.includes(t));
  });
}

async function readProgressState(uid) {
  const id = uid == null ? '' : String(uid);
  if (!id) return null;
  const row = await kv.get(PROGRESS_PREFIX + id);
  return row && isObject(row.state) ? row.state : null;
}

// Для /cases: без сохранённого прогресса возвращает нули и первое новое дело.
export async function getCases(uid) {
  return casesSummary(await readProgressState(uid));
}

// Для /case: null, если дела с таким номером нет; прогресс без записи — как чистое состояние.
export async function getCase(uid, id) {
  const c = caseById(id);
  if (!c) return null;
  return caseInfo(await readProgressState(uid), c);
}
