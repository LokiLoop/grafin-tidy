// Живой рейтинг сыщиков: читает публичные сводки из KV и отмечает вызывающего игрока.
import { getLeaderboard } from '../lib/players.js';

export default async function (input, ctx) {
  const user = ctx.initData && ctx.initData.user;
  const uid = user && user.id != null ? String(user.id) : '';
  const scope = input && input.scope === 'week' ? 'week' : 'all';
  return getLeaderboard(uid, scope);
}
