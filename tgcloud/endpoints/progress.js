// Защищённая резервная копия прогресса в KV Telegram Serverless.
// Пользователь определяется только по проверенному платформой ctx.initData.user.
import { kv, EndpointError } from 'sdk';
import { recordPlayer } from '../lib/players.js';

const KEY_PREFIX = 'grafin:progress:';
const MAX_VALUE_BYTES = 63000; // лимит KV — 64 КБ JSON, оставляем запас

function isPlainObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export default async function (input, ctx) {
  const user = ctx.initData && ctx.initData.user;
  if (!user || user.id == null) throw new EndpointError('Нет данных пользователя Telegram', { code: 'NO_USER' });
  const uid = String(user.id);
  const key = KEY_PREFIX + uid;
  const op = input && input.op === 'save' ? 'save' : 'load';

  if (op === 'load') {
    const row = await kv.get(key);
    return {
      progress: row && isPlainObject(row.state) ? row.state : null,
      ts: row ? Number(row.ts) || 0 : 0,
      serverTs: Date.now(),
    };
  }

  const state = input && input.state;
  if (!isPlainObject(state)) throw new EndpointError('Некорректное состояние', { code: 'BAD_STATE' });
  const ts = Math.max(0, Number(state.ts) || 0);
  const payload = { ts, uid, state };
  // Лимит KV — 64 КБ именно JSON-текста в UTF-8, поэтому считаем байты, а не символы.
  const bytes = new TextEncoder().encode(JSON.stringify(payload)).length;
  if (bytes > MAX_VALUE_BYTES) {
    throw new EndpointError('Состояние слишком большое для серверной копии', { code: 'TOO_LARGE' });
  }

  let saved = false;
  let remote = null;
  for (let attempt = 0; attempt < 3 && !saved; attempt += 1) {
    remote = await kv.get(key);
    const remoteTs = remote ? Number(remote.ts) || 0 : -1;
    if (remote && remoteTs > ts) {
      return { saved: false, ts: remoteTs, progress: isPlainObject(remote.state) ? remote.state : null };
    }
    const res = await kv.compareAndSwap(key, remote, payload);
    if (res && res.ok) saved = true;
    else remote = res ? res.value : remote;
  }

  if (saved) await recordPlayer(user, state);
  return { saved, ts: saved ? ts : (remote ? Number(remote.ts) || 0 : 0) };
}
