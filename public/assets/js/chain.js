/* 链能力的网络封装：object / deliver / notify。
 *
 * 路径与入参只按后端契约走（`BffRoute::ROUTES` + `Capabilities`）：
 *   GET  /{site}/object/get?kind=&scope_key=   → 代理归一成 GET /{site}/object
 *   POST /{site}/deliver  {kind, object_kind, scope_key}
 *   POST /{site}/notify/subscribe   {channel, target, scope_key}
 *   POST /{site}/notify/unsubscribe {token}
 * 身份由服务端 cookie 决定，这里不带任何 owner/account 字段。
 */

const OBJECT_KIND = 'dpa_report';

function apiBase() {
  const cfg = window.__SITE_CONFIG__;
  return cfg && cfg.API_BASE ? String(cfg.API_BASE) : '';
}

function scopeKeyOf(value) {
  const key = String(value || '');
  return /^[a-f0-9]{32}$/.test(key) ? key : '';
}

async function readBody(response) {
  try {
    const body = await response.json();
    return body && typeof body === 'object' ? body : null;
  } catch (error) {
    return null;
  }
}

/**
 * 读服务端保存的条款快照。
 * 返回结构化结果而不是 null —— 入口要把"没有快照 / 没登录 / 网络不通"说清楚，
 * 一律折成 null 就等于用"没反应"冒充失败。
 */
export async function loadSnapshotObject(scopeKey) {
  const key = scopeKeyOf(scopeKey);
  if (!key) return { ok: false, reason: 'invalid_scope_key' };

  const query = new URLSearchParams({ kind: OBJECT_KIND, scope_key: key });
  try {
    const response = await fetch(apiBase() + '/object/get?' + query.toString(), {
      credentials: 'omit',
      cache: 'no-store'
    });
    const body = await readBody(response);
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        code: body && body.code !== undefined ? body.code : '',
        reason: response.status === 404 ? 'not_found' : 'http'
      };
    }
    const object = body && body.data && body.data.object;
    const state = object && object.payload && object.payload.chain_state;
    if (!state || !Array.isArray(state.items)) return { ok: false, reason: 'empty_payload' };

    return {
      ok: true,
      state: state,
      updatedAt: object && object.updated_at ? String(object.updated_at) : '',
      scopeKey: object && object.scope_key ? String(object.scope_key) : key
    };
  } catch (error) {
    return { ok: false, reason: 'network' };
  }
}

export async function restoreClauseSnapshot(scopeKey) {
  const result = await loadSnapshotObject(scopeKey);
  return result.ok ? result.state : null;
}

export async function downloadClauseSnapshot(kind, scopeKey) {
  if (kind !== 'json' && kind !== 'csv') throw failure('INVALID_FORMAT', 0);
  const key = scopeKeyOf(scopeKey);
  if (!key) throw failure('INVALID_SCOPE_KEY', 0);

  const response = await fetch(apiBase() + '/deliver', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: '*/*' },
    credentials: 'omit',
    cache: 'no-store',
    body: JSON.stringify({ kind, object_kind: OBJECT_KIND, scope_key: key })
  });
  if (!response.ok) throw failure('DELIVER_' + String(response.status), response.status);

  const blob = await response.blob();
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = 'dpa-clause-status.' + kind;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(href);

  return true;
}

export async function subscribeNotify(options) {
  const target = String((options && options.target) || '').trim();
  if (!target) return { ok: false, reason: 'missing_target' };

  const payload = { channel: 'email', target: target };
  const key = scopeKeyOf(options && options.scopeKey);
  if (key) payload.scope_key = key;

  return postJson('/notify/subscribe', payload);
}

export async function unsubscribeNotify(token) {
  const value = String(token || '').trim().toLowerCase();
  if (!/^[0-9a-f]{32}$/.test(value)) return { ok: false, reason: 'invalid_token' };

  return postJson('/notify/unsubscribe', { token: value });
}

async function postJson(path, payload) {
  try {
    const response = await fetch(apiBase() + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'omit',
      cache: 'no-store',
      body: JSON.stringify(payload)
    });
    const body = await readBody(response);
    const code = body && body.code !== undefined ? body.code : '';
    const rejected = !response.ok || (typeof code === 'number' && code !== 0);
    if (rejected) {
      return {
        ok: false,
        status: response.status,
        code: code,
        message: body && body.msg ? String(body.msg) : ''
      };
    }

    return { ok: true, status: response.status, data: body && body.data ? body.data : null };
  } catch (error) {
    return { ok: false, status: 0, code: '', message: '' };
  }
}

function failure(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}
