// Общие функции рейтинга и статистики игроков (KV, без БД и миграций).
import { kv } from 'sdk';

const PLAYER_PREFIX = 'grafin:player:';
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
  const row = {
    uid,
    name: displayName(user),
    closed: sum.closed,
    stars: sum.stars,
    secrets: sum.secrets,
    ny: sum.ny,
    week: summarizeWeek(state, start),
    prev: summarizeWeek(state, start - WEEK_MS),
    ts: Number(state && state.ts) || Date.now(),
  };
  try { await kv.set(key, row); } catch (err) { console.error(err); }
}

export async function getLeaderboard(uid, scope = 'all') {
  const weekly = scope === 'week';
  const start = weekStart();
  const lastStart = start - WEEK_MS;
  const rows = [];
  const lastRows = [];
  let cursor = null;
  for (let page = 0; page < 4; page += 1) {
    const res = await kv.entries({ prefix: PLAYER_PREFIX, limit: 100, cursor });
    const entries = (res && res.entries) || [];
    for (const [key, value] of entries) {
      if (!value || typeof value !== 'object') continue;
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
            uid: key.slice(PLAYER_PREFIX.length),
            name: String(value.name || 'Сыщик').slice(0, 32),
            closed: lClosed,
            stars: lw ? Math.max(0, Math.floor(Number(lw.stars)) || 0) : 0,
            ts: Number(value.ts) || 0,
          });
        }
      }
      if (weekly && !wClosed) continue;
      rows.push({
        uid: key.slice(PLAYER_PREFIX.length),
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
    rank: i + 1, name: r.name, closed: r.closed, stars: r.stars, secrets: r.secrets, ny: r.ny, me: !!uid && r.uid === String(uid),
  }));
  const idx = uid ? rows.findIndex((r) => r.uid === String(uid)) : -1;
  const me = idx >= 0
    ? { rank: idx + 1, name: rows[idx].name, closed: rows[idx].closed, stars: rows[idx].stars, secrets: rows[idx].secrets, ny: rows[idx].ny, me: true }
    : null;
  let lastWeek = null;
  if (weekly) {
    lastRows.sort((a, b) => (b.closed - a.closed) || (b.stars - a.stars) || (b.ts - a.ts));
    const lwIdx = uid ? lastRows.findIndex((r) => r.uid === String(uid)) : -1;
    const lwMe = lwIdx >= 0 ? lastRows[lwIdx] : null;
    lastWeek = {
      start: lastStart,
      players: lastRows.length,
      totalClosed: lastRows.reduce((sum, r) => sum + r.closed, 0),
      totalStars: lastRows.reduce((sum, r) => sum + r.stars, 0),
      top: lastRows.slice(0, 3).map((r, i) => ({
        rank: i + 1, name: r.name, closed: r.closed, stars: r.stars, me: !!uid && r.uid === String(uid),
      })),
      me: lwMe ? { rank: lwIdx + 1, name: lwMe.name, closed: lwMe.closed, stars: lwMe.stars, me: true } : null,
    };
  }
  return { scope: weekly ? 'week' : 'all', weekStart: start, top, me, players: rows.length, totalClosed, totalStars, lastWeek, updatedAt: Date.now() };
}
