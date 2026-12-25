// Общие функции рейтинга и статистики игроков (KV, без БД и миграций).
import { kv } from 'sdk';

const PLAYER_PREFIX = 'grafin:player:';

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
  const row = {
    uid,
    name: displayName(user),
    closed: sum.closed,
    stars: sum.stars,
    secrets: sum.secrets,
    ny: sum.ny,
    ts: Number(state && state.ts) || Date.now(),
  };
  try { await kv.set(key, row); } catch (err) { console.error(err); }
}

export async function getLeaderboard(uid) {
  const rows = [];
  let cursor = null;
  for (let page = 0; page < 4; page += 1) {
    const res = await kv.entries({ prefix: PLAYER_PREFIX, limit: 100, cursor });
    const entries = (res && res.entries) || [];
    for (const [key, value] of entries) {
      if (!value || typeof value !== 'object') continue;
      const closed = Math.max(0, Math.floor(Number(value.closed)) || 0);
      if (!closed) continue;
      rows.push({
        uid: key.slice(PLAYER_PREFIX.length),
        name: String(value.name || 'Сыщик').slice(0, 32),
        closed,
        stars: Math.max(0, Math.floor(Number(value.stars)) || 0),
        secrets: Math.max(0, Math.floor(Number(value.secrets)) || 0),
        ny: Math.max(0, Math.floor(Number(value.ny)) || 0),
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
  return { top, me, players: rows.length, totalClosed, totalStars, updatedAt: Date.now() };
}
