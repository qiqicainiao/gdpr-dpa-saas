/**
 * store.js — F3-0 轻站存储适配器（gdpr-dpa-saas）。
 *
 * 约定（蓝图 F3-0）：
 * - 业务组件不直接访问 localStorage，一律经 get/set/list/clear；
 * - local_uuid 一次生成、永不轮换；上报只发 SHA-256 前 16 hex（subject_ref）；
 * - 方案对象存 <site>_plan_current（一份 DPA 草稿：模板 + 条款集）；
 * - plan_* 调用点已就位，PLAN_EVENTS_ENABLED=false，S1 批复后置 true。
 */

export const SITE_ID = 'gdpr-dpa-saas';
export const STORE_PREFIX = 'gdpr-dpa-saas_';
export const PLAN_KEY = `${STORE_PREFIX}plan_current`;
export const UUID_KEY = `${STORE_PREFIX}local_uuid`;
export const PLAN_SCHEMA_VERSION = 1;
export const PLAN_EVENTS_ENABLED = false;

function safeStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readRaw(key) {
  const ls = safeStorage();
  if (!ls) return null;
  try {
    return ls.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key, raw) {
  const ls = safeStorage();
  if (!ls) return false;
  try {
    ls.setItem(key, raw);
    return true;
  } catch {
    return false;
  }
}

export function get(key, fallback = null) {
  const raw = readRaw(key);
  if (raw === null || raw === '') return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/** 读取原始字符串（仅用于历史数据校验与隔离区，不解析 JSON）。 */
export function getRaw(key) {
  return readRaw(key);
}

export function set(key, value) {
  try {
    return writeRaw(key, JSON.stringify(value));
  } catch {
    return false;
  }
}

export function remove(key) {
  const ls = safeStorage();
  if (!ls) return false;
  try {
    ls.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function list(prefix = STORE_PREFIX) {
  const ls = safeStorage();
  const out = {};
  if (!ls) return out;
  try {
    for (let i = 0; i < ls.length; i += 1) {
      const key = ls.key(i);
      if (!key || !key.startsWith(prefix)) continue;
      const raw = ls.getItem(key);
      try {
        out[key] = raw === null ? null : JSON.parse(raw);
      } catch {
        out[key] = raw;
      }
    }
  } catch {
    /* 读取失败按空列表处理 */
  }
  return out;
}

export function clear() {
  const ls = safeStorage();
  if (!ls) return false;
  try {
    const keys = [];
    for (let i = 0; i < ls.length; i += 1) {
      const key = ls.key(i);
      if (key && key.startsWith(STORE_PREFIX)) keys.push(key);
    }
    keys.forEach((key) => ls.removeItem(key));
    return true;
  } catch {
    return false;
  }
}

/** 一次生成、永不轮换；清空本地数据后下次访问重新生成（不重建旧值）。 */
export function getLocalUuid() {
  const existing = readRaw(UUID_KEY);
  if (existing) return existing;
  let uuid = '';
  try {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      uuid = window.crypto.randomUUID();
    }
  } catch {
    uuid = '';
  }
  if (!uuid) {
    const hex = '0123456789abcdef';
    let s = '';
    for (let i = 0; i < 32; i += 1) s += hex[Math.floor(Math.random() * 16)];
    uuid = `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`;
  }
  writeRaw(UUID_KEY, uuid);
  return uuid;
}

/** 上报用匿名标识：local_uuid 的 SHA-256 前 16 hex。 */
export async function getSubjectRef() {
  const uuid = getLocalUuid();
  try {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const bytes = new window.TextEncoder().encode(uuid);
      const digest = await window.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 16);
    }
  } catch {
    /* 降级到下面 */
  }
  // 无 SubtleCrypto（非安全上下文）时返回空串：宁可不上报，也不发送非 SHA-256 的值。
  return '';
}

export function getPlanCurrent() {
  return get(PLAN_KEY, null);
}

/** 保存方案对象；自动写入 schema_version 与 updated_at。 */
export function savePlanCurrent(plan) {
  const record = {
    site_id: SITE_ID,
    schema_version: PLAN_SCHEMA_VERSION,
    updated_at: Date.now(),
    ...(plan && typeof plan === 'object' ? plan : {}),
  };
  return set(PLAN_KEY, record) ? record : null;
}

/** 局部修订当前方案（保留未知字段）。 */
export function updatePlanCurrent(patch) {
  const current = getPlanCurrent() || {};
  return savePlanCurrent({ ...current, ...(patch || {}) });
}

export function clearPlanCurrent() {
  return remove(PLAN_KEY);
}

/**
 * plan_* 埋点开关：S1 未批复前一律不发（返回 false）。
 * S1 到达后把 PLAN_EVENTS_ENABLED 置 true，并注入 window.__vrTrackEvent。
 */
export function trackPlanEvent(name, props) {
  if (!PLAN_EVENTS_ENABLED) return false;
  try {
    if (typeof window.__vrTrackEvent === 'function') {
      window.__vrTrackEvent(name, props || {});
      return true;
    }
  } catch {
    /* 埋点失败不影响业务 */
  }
  return false;
}
