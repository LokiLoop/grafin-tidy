// Реферальная ссылка друга: записывает пригласившего один раз и возвращает счётчики.
import { EndpointError } from 'sdk';
import { parseRef, recordReferral, getRef, countInvited } from '../lib/players.js';

export default async function (input, ctx) {
  const user = ctx.initData && ctx.initData.user;
  if (!user || user.id == null) throw new EndpointError('Нет данных пользователя Telegram', { code: 'NO_USER' });
  const uid = String(user.id);
  const refRaw = input && typeof input.ref === 'string' ? input.ref.trim() : '';
  let result = { recorded: false, reason: 'empty' };
  if (refRaw) result = await recordReferral(user, refRaw);
  let hasInviter = false;
  try { const row = await getRef(uid); hasInviter = !!(row && parseRef(row.by)); } catch (err) { hasInviter = false; }
  let invited = 0;
  try { invited = await countInvited(uid); } catch (err) { invited = 0; }
  return { ok: true, recorded: !!result.recorded, reason: result.reason || '', hasInviter, invited };
}
