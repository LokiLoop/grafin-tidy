// Общие функции рейтинга и статистики игроков (KV, без БД и миграций).
import { kv } from 'sdk';

const PLAYER_PREFIX = 'grafin:player:';
const REF_PREFIX = 'grafin:ref:user:';
const REF_BY_PREFIX = 'grafin:ref:by:';
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const MSK_OFFSET = 3 * 60 * 60 * 1000;

// Начало текущей недели по московскому времени (понедельник 00:00 МСК).
export function weekStart(now = Date.now()) {
  const d = new Date(now + MSK_OFFSET);
  const day = (d.getUTCDay() + 6) % 7;
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day) - MSK_OFFSET;
}

export function displayName(user) {
  const first = String((user && user.first_name) || '').trim().slice(0, 24);
  const lastRaw = String((user && user.last_name) || '').trim();
  const last = lastRaw ? ` ${lastRaw.slice(0, 1).toUpperCase()}.` : '';
  return (first + last).trim() || 'Сыщик';
}

export function summarize(state) {
  const results = state && state.results && typeof state.results === 'object' ? state.results : {};
  const ids = Object.keys(results);
  let stars = 0;
  for (const id of ids) {
    const r = results[id];
    stars += Math.max(1, Math.min(3, Math.floor(Number(r && r.stars)) || 1));
  }
  const count = (bag) => (bag && typeof bag === 'object' ? Object.keys(bag).length : 0);
  const ny = state && state.ny && typeof state.ny === 'object' ? count(state.ny.results) : 0;
  return {
    closed: ids.length,
    stars,
    secrets: count(state && state.secrets),
    bonuses: count(state && state.bonuses),
    ny,
  };
}

// Недельная сводка: считаем только дела, закрытые в окне [start, start + 7 дней).
export function summarizeWeek(state, start = weekStart()) {
  const results = state && state.results && typeof state.results === 'object' ? state.results : {};
  const ids = Object.keys(results);
  const end = start + WEEK_MS;
  let closed = 0;
  let stars = 0;
  for (const id of ids) {
    const r = results[id];
    const at = Number(r && r.completedAt) || 0;
    if (at >= start && at < end) {
      closed += 1;
      stars += Math.max(1, Math.min(3, Math.floor(Number(r && r.stars)) || 1));
    }
  }
  return { start, closed, stars };
}

// Сохраняет публичную сводку игрока. Игроки без закрытых дел в рейтинг не попадают.
export async function recordPlayer(user, state) {
  if (!user || user.id == null) return;
  const uid = String(user.id);
  const key = PLAYER_PREFIX + uid;
  const sum = summarize(state);
  if (!sum.closed) {
    try { await kv.delete(key); } catch (err) { /* ignore */ }
    return;
  }
  const start = weekStart();
  const ref = await getRef(uid);
  const row = {
    uid,
    name: displayName(user),
    closed: sum.closed,
    stars: sum.stars,
    secrets: sum.secrets,
    ny: sum.ny,
    week: summarizeWeek(state, start),
    prev: summarizeWeek(state, start - WEEK_MS),
    refBy: ref ? String(ref.by) : '',
    ts: Number(state && state.ts) || Date.now(),
  };
  try { await kv.set(key, row); } catch (err) { console.error(err); }
}

// Реферальные ссылки: друг приходит по startapp=ref_<id> пригласившего.
export function parseRef(raw) {
  const s = String(raw == null ? '' : raw).trim();
  return /^\d{1,20}$/.test(s) ? s : '';
}

export async function recordReferral(user, refRaw) {
  if (!user || user.id == null) return { recorded: false, reason: 'no_user' };
  const uid = String(user.id);
  const by = parseRef(refRaw);
  if (!by) return { recorded: false, reason: 'bad_ref' };
  if (by === uid) return { recorded: false, reason: 'self' };
  const key = REF_PREFIX + uid;
  const row = { by, ts: Date.now() };
  try {
    const existing = await kv.get(key);
    if (existing && typeof existing === 'object') return { recorded: false, reason: 'already' };
    const useCas = typeof kv.compareAndSwap === 'function';
    let saved = false;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      if (!useCas) {
        const cur = await kv.get(key);
        if (cur && typeof cur === 'object') return { recorded: false, reason: 'already' };
        await kv.set(key, row);
        saved = true;
        break;
      }
      const res = await kv.compareAndSwap(key, null, row);
      if (res && res.ok) { saved = true; break; }
      const cur = await kv.get(key);
      if (cur && typeof cur === 'object') return { recorded: false, reason: 'already' };
    }
    if (!saved) return { recorded: false, reason: 'race' };
    try { await kv.set(REF_BY_PREFIX + by + ':' + uid, { by, uid, ts: row.ts }); } catch (err) { /* индекс друзей необязателен */ }
    return { recorded: true, reason: 'ok' };
  } catch (err) {
    console.error(err);
    return { recorded: false, reason: 'error' };
  }
}

export async function getRef(uid) {
  if (!uid) return null;
  try {
    const row = await kv.get(REF_PREFIX + String(uid));
    return row && typeof row === 'object' && parseRef(row.by) ? row : null;
  } catch (err) { return null; }
}

// Круг друзей: я + пригласивший меня + приглашённые мной.
export async function friendIds(uid) {
  const me = String(uid == null ? '' : uid);
  if (!parseRef(me)) return [];
  const ids = new Set([me]);
  const myRef = await getRef(me);
  if (myRef) ids.add(String(myRef.by));
  let cursor = null;
  for (let page = 0; page < 10; page += 1) {
    let res = null;
    try { res = await kv.entries({ prefix: REF_BY_PREFIX + me + ':', limit: 100, cursor }); } catch (err) { break; }
    const entries = (res && res.entries) || [];
    for (const [key] of entries) {
      const invited = parseRef(String(key).slice((REF_BY_PREFIX + me + ':').length));
      if (invited) ids.add(invited);
    }
    cursor = res && res.cursor;
    if (!cursor) break;
  }
  return [...ids];
}

export async function countInvited(uid) {
  const me = String(uid == null ? '' : uid);
  if (!parseRef(me)) return 0;
  let total = 0;
  let cursor = null;
  for (let page = 0; page < 10; page += 1) {
    let res = null;
    try { res = await kv.entries({ prefix: REF_BY_PREFIX + me + ':', limit: 100, cursor }); } catch (err) { break; }
    for (const [key] of (res && res.entries) || []) {
      if (parseRef(String(key).slice((REF_BY_PREFIX + me + ':').length))) total += 1;
    }
    cursor = res && res.cursor;
    if (!cursor) break;
  }
  return total;
}

export async function getLeaderboard(uid, scope = 'all') {
  const friends = scope === 'friends';
  const weekly = scope === 'week';
  const start = weekStart();
  const lastStart = start - WEEK_MS;
  const myUid = uid != null ? String(uid) : '';
  let friendSet = null;
  if (friends) {
    if (!parseRef(myUid)) {
      return {
        scope: 'friends', weekStart: start, top: [], me: null, players: 0, totalClosed: 0, totalStars: 0,
        lastWeek: null, invited: 0, hasInviter: false, updatedAt: Date.now(),
      };
    }
    friendSet = new Set(await friendIds(myUid));
  }
  const rows = [];
  const lastRows = [];
  let cursor = null;
  for (let page = 0; page < 4; page += 1) {
    const res = await kv.entries({ prefix: PLAYER_PREFIX, limit: 100, cursor });
    const entries = (res && res.entries) || [];
    for (const [key, value] of entries) {
      if (!value || typeof value !== 'object') continue;
      const entryUid = key.slice(PLAYER_PREFIX.length);
      if (friends && !friendSet.has(entryUid)) continue;
      const closed = Math.max(0, Math.floor(Number(value.closed)) || 0);
      if (!closed) continue;
      const wk = value.week && typeof value.week === 'object' ? value.week : null;
      const wClosed = wk && Number(wk.start) === start ? Math.max(0, Math.floor(Number(wk.closed)) || 0) : 0;
      const wStars = wk && Number(wk.start) === start ? Math.max(0, Math.floor(Number(wk.stars)) || 0) : 0;
      if (weekly) {
        // Итоги прошлой недели: сохранённый prev, а если игрок не заходил на этой неделе — его week как прошлая.
        const prev = value.prev && typeof value.prev === 'object' ? value.prev : null;
        const lw = prev && Number(prev.start) === lastStart ? prev : (wk && Number(wk.start) === lastStart ? wk : null);
        const lClosed = lw ? Math.max(0, Math.floor(Number(lw.closed)) || 0) : 0;
        if (lClosed) {
          lastRows.push({
            uid: entryUid,
            name: String(value.name || 'Сыщик').slice(0, 32),
            closed: lClosed,
            stars: lw ? Math.max(0, Math.floor(Number(lw.stars)) || 0) : 0,
            ts: Number(value.ts) || 0,
          });
        }
      }
      if (weekly && !wClosed) continue;
      rows.push({
        uid: entryUid,
        name: String(value.name || 'Сыщик').slice(0, 32),
        closed: weekly ? wClosed : closed,
        stars: weekly ? wStars : Math.max(0, Math.floor(Number(value.stars)) || 0),
        secrets: weekly ? 0 : Math.max(0, Math.floor(Number(value.secrets)) || 0),
        ny: weekly ? 0 : Math.max(0, Math.floor(Number(value.ny)) || 0),
        ts: Number(value.ts) || 0,
      });
    }
    cursor = res && res.cursor;
    if (!cursor) break;
  }
  rows.sort((a, b) => (b.closed - a.closed) || (b.stars - a.stars) || (b.secrets - a.secrets) || (b.ts - a.ts));
  const totalClosed = rows.reduce((sum, r) => sum + r.closed, 0);
  const totalStars = rows.reduce((sum, r) => sum + r.stars, 0);
  const top = rows.slice(0, 50).map((r, i) => ({
    rank: i + 1, name: r.name, closed: r.closed, stars: r.stars, secrets: r.secrets, ny: r.ny, me: !!myUid && r.uid === myUid,
  }));
  const idx = myUid ? rows.findIndex((r) => r.uid === myUid) : -1;
  const me = idx >= 0
    ? { rank: idx + 1, name: rows[idx].name, closed: rows[idx].closed, stars: rows[idx].stars, secrets: rows[idx].secrets, ny: rows[idx].ny, me: true }
    : null;
  let lastWeek = null;
  if (weekly) {
    lastRows.sort((a, b) => (b.closed - a.closed) || (b.stars - a.stars) || (b.ts - a.ts));
    const lwIdx = myUid ? lastRows.findIndex((r) => r.uid === myUid) : -1;
    const lwMe = lwIdx >= 0 ? lastRows[lwIdx] : null;
    lastWeek = {
      start: lastStart,
      players: lastRows.length,
      totalClosed: lastRows.reduce((sum, r) => sum + r.closed, 0),
      totalStars: lastRows.reduce((sum, r) => sum + r.stars, 0),
      top: lastRows.slice(0, 3).map((r, i) => ({
        rank: i + 1, name: r.name, closed: r.closed, stars: r.stars, me: !!myUid && r.uid === myUid,
      })),
      me: lwMe ? { rank: lwIdx + 1, name: lwMe.name, closed: lwMe.closed, stars: lwMe.stars, me: true } : null,
    };
  }
  let invited = 0;
  let hasInviter = false;
  if (parseRef(myUid)) {
    try { invited = await countInvited(myUid); } catch (err) { invited = 0; }
    hasInviter = !!(await getRef(myUid));
  }
  return {
    scope: friends ? 'friends' : weekly ? 'week' : 'all',
    weekStart: start, top, me, players: rows.length, totalClosed, totalStars, lastWeek,
    invited, hasInviter, updatedAt: Date.now(),
  };
}
