import {
  initSelects,
  setStatus,
  setFieldError,
  clearFieldError,
  showToast
} from './assets/js/ui.js?v=0.3.3';
import { requestCheck, traceTail } from './assets/js/api.js?v=0.3.3';
import { createStore } from './assets/js/state.js?v=0.3.2';
import { buildRequest, buildPreset, applyPreset } from './assets/js/payload.js?v=0.3.2';
import { renderResult, buildDocumentText, copyToClipboard } from './assets/js/generator.js?v=0.3.2';
import {
  loadHistory,
  saveHistory,
  removeHistory,
  findHistory,
  createEntry
} from './assets/js/history.js?v=0.3.4';
import * as storage from './assets/js/store.js?v=1.0.0';
import { renderHistoryPanel } from './assets/js/history-panel.js?v=0.3.2';
import { initConsent } from './assets/js/consent.js?v=0.3.6';
import { initCorrection, mountCorrections } from './assets/js/correction.js?v=0.3.4';
import {
  restoreClauseSnapshot,
  downloadClauseSnapshot,
  loadSnapshotObject,
  subscribeNotify,
  unsubscribeNotify
} from './assets/js/chain.js?v=1.0.2';

// F3-0: local_uuid 一次生成、永不轮换（上报只用 subject_ref）。
storage.getLocalUuid();

const chainEntryAvailability = new Map();

const config = window.__SITE_CONFIG__;
const MAX_SUBPROCESSORS = 10;
const DAY_MIN = 1;
const DAY_MAX = 365;

const form = document.getElementById('dpa-form');
const addSubprocessorButton = document.getElementById('add-subprocessor');
const subprocessorBlock = document.getElementById('subprocessor-items-block');
const subprocessorRows = document.getElementById('subprocessor-rows');
const subprocessorTemplate = document.getElementById('subprocessor-row-template');
const resultRegion = document.getElementById('result-region');
const historyPanel = document.getElementById('history-panel');
const customerRefSelect = document.getElementById('customer-ref');

const store = createStore();
let activeController = null;
let activeRun = null;
let lastResult = null;
let lastChainState = null;
let lastChainScope = '';
let lastRequest = null;
let notifyUnsubToken = '';
let countdownTimer = null;

/* ---------- 链体验状态机（单一源 public/assets/js/chain-ui.js，站点不得手改副本） ----------
 *
 * 失败 / 空结果 / 限流 / 额度用完 / 需登录这五种可见状态只由 chainUI 渲染
 * （宿主 #vr-state-host，样式由脚本运行时注入）。chain-ui.js 未加载（CSP、旧缓存、
 * 脚本被拦）时 chainSet() 返回 false，调用方回退到原有 #request-status 文案 —— 可降级，
 * 绝不因为状态卡片渲染失败而中断生成流程。
 */
const CHAIN_COPY = {
  failed: {
    title: 'The draft could not be generated',
    text: 'Your form answers are still on this page. Retry when you are ready, or adjust the details the service rejected.'
  },
  empty: {
    title: 'No clause matches these processing facts',
    text: 'The Article 28 clause rules returned nothing for this fact pattern. Adjust the processing details, the sub-processor model or the transfer path, then generate again.'
  },
  rate_limit: {
    title: 'Too many drafts in a short time',
    text: 'The generation service is throttling requests from this device. Wait a moment, then retry.'
  },
  quota: {
    title: 'Free drafts used up for today',
    text: 'This device has used its free drafts for today. A Pro plan removes the daily cap and keeps the customer workspace available.'
  },
  blocked: {
    title: 'Sign-in required',
    text: 'This workspace needs a signed-in account before it can generate another draft. Sign in, then retry — your form answers stay here.'
  },
  resumed: {
    title: 'Saved clause snapshot restored',
    text: 'Showing the clause statuses the server kept for this draft. Generate again for fresh clause text.'
  }
};

const CHAIN_ACTIONS = {
  failed: [{ label: 'Retry', action: 'retry', primary: true }],
  rate_limit: [{ label: 'Retry', action: 'retry', primary: true }],
  empty: [{ label: 'Adjust the details', action: 'modify', primary: true }],
  quota: [{ label: 'Compare Pro plans', action: 'upgrade', primary: true }],
  blocked: [{ label: 'Sign in', action: 'signin', primary: true }]
};

let chainUiInstance = null;
let chainActiveState = '';

function chainUi() {
  if (chainUiInstance) return chainUiInstance;
  if (!window.VRChainUI || typeof window.VRChainUI.create !== 'function') return null;
  try {
    chainUiInstance = window.VRChainUI.create({
      host: '#vr-state-host',
      copy: CHAIN_COPY,
      onAction: handleChainAction
    });
  } catch (error) {
    chainUiInstance = null;
  }
  return chainUiInstance;
}

/** 渲染一个链状态；返回 true 表示已由 chainUI 接管，调用方不要再走原有文案渲染。 */
function chainSet(state, payload) {
  const ui = chainUi();
  if (!ui) return false;
  try {
    ui.set(state, Object.assign({ actions: CHAIN_ACTIONS[state] || [] }, payload || {}));
  } catch (error) {
    return false;
  }
  chainActiveState = state;
  return true;
}

/** chainUI 接管时清空结果容器，并让进度栏回到中性文案（不重复陈述状态）。 */
function chainTakeover(state, payload) {
  if (!chainSet(state, payload)) return false;
  hideResult();
  setStatus('idle', 'No draft generated yet.');
  return true;
}

function chainReset() {
  chainActiveState = '';
  const ui = chainUi();
  if (!ui) return;
  try {
    ui.reset();
  } catch (error) {
    /* 状态重置失败不影响主流程 */
  }
}

function handleChainAction(action) {
  if (action === 'retry') {
    resubmitDraft();
    return;
  }
  if (action === 'modify') {
    focusFirstField();
    return;
  }
  if (action === 'upgrade') {
    window.location.href = '/pricing';
    return;
  }
  if (action === 'signin') {
    if (window.VRAccount && typeof window.VRAccount.openAuth === 'function') {
      window.VRAccount.openAuth('login');
      return;
    }
    window.location.href = '/account';
  }
}

function resubmitDraft() {
  if (!form) return;
  clearCountdown();
  // 走表单自身的 submit 流程：本地校验 → 埋点 → 同一个 /bff/gdpr-dpa-saas/check 请求。
  if (typeof form.requestSubmit === 'function') form.requestSubmit();
  else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
}

function focusFirstField() {
  if (!form) return;
  const target = form.querySelector(
    '.field.has-error input:not([type="hidden"]), .field.has-error textarea, .field.has-error .select-button'
  ) || form.querySelector('input:not([type="hidden"]):not([hidden]), textarea, .select-button');
  if (!target) return;
  target.scrollIntoView({ block: 'center' });
  target.focus({ preventScroll: true });
}

// F2-7: 长尾 CTA 带入的上下文（只来自白名单参数，不含任何表单字段值）。
const prefill = { template: '', region: '', company_type: '' };
const PREFILL_LABELS = {
  template: { gdpr: 'GDPR template' },
  region: { uk: 'United Kingdom' },
  company_type: { saas: 'SaaS' }
};

// F3-3：向专属组件（TemplateSwitcher / ClauseComparer / DataMappingExport / ClauseVersionNotice）
// 暴露只读/有限写通道。getResult 只传聚合摘要（不含条款正文）；getItems 含 body，仅用户主动的
// 本地 Excel 导出用，不上传、不进埋点。版本快照 / 模板偏好经 storage 读写新 key，不碰现有
// history / plan 键，不存条款正文（遵守 document text 不进本地存储的隐私设计）。
const resultSubscribers = new Set();
function gdprResultSnapshot() {
  const r = lastResult;
  if (!r) return null;
  const s = r.summary || {};
  return {
    summary: {
      document_title: s.document_title ? String(s.document_title) : '',
      template_version: s.template_version ? String(s.template_version) : '',
      coverage_ratio: typeof s.coverage_ratio === 'number' ? s.coverage_ratio : null,
      warning_count: typeof s.warning_count === 'number' ? s.warning_count : 0
    },
    itemCount: Array.isArray(r.items) ? r.items.length : 0,
    hasResult: true
  };
}
function notifyResultSubscribers() {
  const snap = gdprResultSnapshot();
  resultSubscribers.forEach((cb) => { try { cb(snap); } catch { /* 订阅者异常不影响主流程 */ } });
}

const SNAPSHOT_KEY = (storage.STORE_PREFIX || 'gdpr-dpa-saas_') + 'clause_snapshots';
const TEMPLATE_PREF_KEY = (storage.STORE_PREFIX || 'gdpr-dpa-saas_') + 'template_pref';
const CLAUSE_PREF_KEY = (storage.STORE_PREFIX || 'gdpr-dpa-saas_') + 'clause_pref';
const SNAPSHOT_MAX_PER_REF = 5;
const SNAPSHOT_SCHEMA_VERSION = 1;

function loadSnapshots() {
  const raw = storage.get(SNAPSHOT_KEY, null);
  if (!raw || typeof raw !== 'object') return { schema_version: SNAPSHOT_SCHEMA_VERSION, snapshots: {} };
  if (raw.schema_version !== SNAPSHOT_SCHEMA_VERSION) return { schema_version: SNAPSHOT_SCHEMA_VERSION, snapshots: {} };
  return raw;
}
function saveClauseSnapshot(customerRef, data) {
  if (!customerRef || !data) return;
  const items = Array.isArray(data.items) ? data.items : [];
  const summary = data.summary || {};
  const record = {
    timestamp: Date.now(),
    template_version: summary.template_version ? String(summary.template_version) : '',
    clause_count: items.length,
    warning_count: typeof summary.warning_count === 'number' ? summary.warning_count : 0,
    coverage_ratio: typeof summary.coverage_ratio === 'number' ? summary.coverage_ratio : null,
    clauses: items.map((item) => ({
      clause_key: String(item.clause_key || ''),
      title: String(item.title || ''),
      position: Number(item.position) || 0,
      required: item.required !== false,
      status: String(item.status || 'ok')
    }))
  };
  const store = loadSnapshots();
  const list = Array.isArray(store.snapshots[customerRef]) ? store.snapshots[customerRef] : [];
  // 与最新一条无结构变化（template_version + clause_count + clause_key 集合相同）则跳过，避免重复快照。
  const prev = list[0];
  if (prev) {
    const prevKeys = (prev.clauses || []).map((c) => String(c.clause_key || '')).sort().join('|');
    const curKeys = record.clauses.map((c) => c.clause_key).sort().join('|');
    if (prev.template_version === record.template_version && prev.clause_count === record.clause_count && prevKeys === curKeys) {
      return;
    }
  }
  list.unshift(record);
  store.snapshots[customerRef] = list.slice(0, SNAPSHOT_MAX_PER_REF);
  storage.set(SNAPSHOT_KEY, store);
}

try {
  window.GdprStore = Object.freeze({
    get: (k, fb) => storage.get(k, fb),
    getRaw: (k) => storage.getRaw(k),
    list: (p) => storage.list(p),
    getPlanCurrent: () => storage.getPlanCurrent()
  });
  window.__gdpr = Object.freeze({
    getResult: () => gdprResultSnapshot(),
    // 本地 Excel 导出用：返回本次生成的条款（含 body 正文）。仅用户主动点击导出时读取，不上传、不进埋点。
    getItems: () => (lastResult && Array.isArray(lastResult.items) ? lastResult.items : []),
    onResult: (cb) => {
      if (typeof cb === 'function') resultSubscribers.add(cb);
      return () => resultSubscribers.delete(cb);
    },
    getTemplatePref: () => { try { return String(storage.get(TEMPLATE_PREF_KEY, '') || ''); } catch { return ''; } },
    setTemplatePref: (t) => {
      try {
        storage.set(TEMPLATE_PREF_KEY, String(t || ''));
        prefill.template = String(t || '');
      } catch { /* noop */ }
    },
    getClauseSnapshots: () => {
      try { return loadSnapshots(); } catch { return { schema_version: SNAPSHOT_SCHEMA_VERSION, snapshots: {} }; }
    },
    getClausePreferences: () => {
      try { return storage.get(CLAUSE_PREF_KEY, {}) || {}; } catch { return {}; }
    }
  });
} catch { /* 非 window 上下文（SSR / 测试）静默降级 */ }

function initPrefill() {
  let params;
  try {
    params = new URLSearchParams(window.location.search);
  } catch (error) {
    return;
  }
  /* V2：静态预填页（pathname）优先于 ?query */
  try {
    const dataEl = document.getElementById('vr-prefill-data');
    if (dataEl) {
      const pathPrefill = JSON.parse(dataEl.textContent || '{}');
      Object.keys(pathPrefill).forEach((key) => {
        if (pathPrefill[key] != null && pathPrefill[key] !== '') params.set(key, String(pathPrefill[key]));
      });
    }
  } catch (error) {}
  const labels = [];
  Object.keys(PREFILL_LABELS).forEach((key) => {
    const raw = params.get(key);
    const label = raw && Object.prototype.hasOwnProperty.call(PREFILL_LABELS[key], raw)
      ? PREFILL_LABELS[key][raw]
      : '';
    if (!label) return;
    prefill[key] = raw;
    labels.push(label);
  });
  // F2-7: region=uk 真实预填「客户国家」下拉（表单含 United Kingdom / GB 选项）；
  // template / company_type 无对应表单控件，仅作上下文提示随请求归因，不自动生成。
  const applied = [];
  if (prefill.region === 'uk') {
    const country = document.getElementById('controller-country');
    const hasGb = country && Array.prototype.some.call(country.options, (o) => o.value === 'GB');
    if (hasGb) {
      country.value = 'GB';
      if (typeof syncSelectLabel === 'function') syncSelectLabel(country);
      country.dispatchEvent(new Event('change', { bubbles: true }));
      applied.push('customer country set to United Kingdom');
    }
  }
  if (labels.length === 0 && applied.length === 0) return;
  const note = document.getElementById('dpa-prefill-note');
  if (!note) return;
  const parts = labels.slice();
  if (applied.length) parts.push(applied.join('; '));
  note.textContent = 'Prefilled from this guide: ' + parts.join(' · ') + '.';
  note.hidden = false;
}

if (!config) {
  if (!chainSet('failed', {
    title: 'The page configuration did not load',
    text: 'Reload the page to try again. The generator cannot send a draft request until its configuration loads.'
  })) {
    setStatus('server_error', 'Site configuration failed to load. Reload the page and try again.');
  }
}

if (form) {
  initSelects(document);
  bindConditionals();
  bindRepeater();
  bindFieldClearing();
  form.addEventListener('submit', handleSubmit);
  form.addEventListener('reset', handleReset);
  syncConditionals();
  bindResultActions();
  bindChainEntries();
  bindCustomerRef();
  refreshHistory();
  initPrefill();
  initConsent();
  initCorrection({ getContext: currentContext });
  window.addEventListener('pagehide', () => {
    if (!activeRun) return;
    const run = activeRun;
    if (activeController) activeController.abort();
    activeController = null;
    finishRun(run, 'timeout');
  });
}

function fieldWrapOf(control) {
  return control ? control.closest('.field') : null;
}

function controlsOf(name) {
  return Array.from(form.querySelectorAll(`[name="${name}"]`));
}

function bindFieldClearing() {
  form.addEventListener('input', (event) => {
    const control = event.target;
    if (!(control instanceof HTMLElement)) return;
    const wrap = fieldWrapOf(control);
    if (wrap) clearFieldError(wrap);
  });

  form.addEventListener('change', (event) => {
    const control = event.target;
    if (!(control instanceof HTMLElement)) return;
    if (control.type === 'checkbox' || control.type === 'radio') {
      const wrap = fieldWrapOf(control);
      if (wrap) clearFieldError(wrap);
    }
  });

  form.addEventListener('focusout', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.matches('.select-button')) {
      validateOneField(target.closest('.select')?.querySelector('select'));
      return;
    }
    if (target.matches('input, textarea, select')) {
      if (target.type === 'checkbox' || target.type === 'radio') return;
      validateOneField(target);
    }
  });
}

function bindConditionals() {
  controlsOf('subprocessor_authorization').forEach((radio) => {
    radio.addEventListener('change', syncConditionals);
  });
  controlsOf('special_category_data').forEach((radio) => {
    radio.addEventListener('change', syncConditionals);
  });
  controlsOf('transfer_mode').forEach((radio) => {
    radio.addEventListener('change', syncConditionals);
  });
}

function syncConditionals() {
  const authorization = form.querySelector('[name="subprocessor_authorization"]:checked')?.value || 'general';
  const hasSubprocessors = authorization !== 'none';
  if (subprocessorBlock) {
    subprocessorBlock.hidden = !hasSubprocessors;

    subprocessorBlock.querySelectorAll('input, select, textarea, button').forEach((control) => {
      control.disabled = !hasSubprocessors;
    });
    subprocessorBlock.querySelectorAll('.select-button').forEach((button) => {
      button.disabled = !hasSubprocessors;
    });
  }
  syncRepeaterState();

  const specialCategory = form.querySelector('[name="special_category_data"]:checked')?.value === 'true';
  const specialAlert = document.getElementById('special-category-alert');
  if (specialAlert) specialAlert.hidden = !specialCategory;

  const transferMode = form.querySelector('[name="transfer_mode"]:checked')?.value || 'eea_only';
  const eeaNote = document.getElementById('transfer-note-eea');
  const sccNote = document.getElementById('transfer-note-scc');
  if (eeaNote) eeaNote.hidden = transferMode !== 'eea_only';
  if (sccNote) sccNote.hidden = transferMode !== 'third_country_scc';
}

function bindRepeater() {
  if (!subprocessorRows || !subprocessorTemplate || !addSubprocessorButton) return;

  addSubprocessorButton.addEventListener('click', () => {
    if (subprocessorRows.querySelectorAll('.repeater-row').length >= MAX_SUBPROCESSORS) {
      showToast('You can list up to 10 sub-processors.', 'info');
      return;
    }
    addRow();
    syncRepeaterState();
  });

  subprocessorRows.addEventListener('click', (event) => {
    const remove = event.target.closest('[data-action="remove-subprocessor"]');
    if (!remove) return;
    remove.closest('.repeater-row')?.remove();
    syncRepeaterState();
    initSelects(subprocessorRows);
  });

  // 2026-12-28：首屏不再预置空行。空行会被 3 条必填校验拦住，而红提示在子处理器区
  // 不在视野内，用户以为按钮没反应 → 反复点提交（线上实测一个会话 10 秒点 5 次）。
  // 现在只有点「Add sub-processor」才出现行；万一还有残留空行，validate() 会直接丢掉。
  syncRepeaterState();
}

function addRow() {
  const fragment = subprocessorTemplate.content.cloneNode(true);
  const row = fragment.querySelector('.repeater-row');
  if (!row) return;
  const uid = `sp-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 8)}`;
  row.querySelectorAll('[id]').forEach((element) => {
    element.id = `${element.id}-${uid}`;
  });
  row.querySelectorAll('label[for]').forEach((label) => {
    label.htmlFor = `${label.htmlFor}-${uid}`;
  });
  row.querySelectorAll('[aria-describedby]').forEach((element) => {
    const ids = element.getAttribute('aria-describedby').split(/\s+/).filter(Boolean);
    element.setAttribute(
      'aria-describedby',
      ids.map((id) => `${id}-${uid}`).join(' ')
    );
  });
  subprocessorRows.appendChild(fragment);
  initSelects(row);
}

function syncRepeaterState() {
  if (!subprocessorRows || !addSubprocessorButton) return;
  const authorization =
    form.querySelector('[name="subprocessor_authorization"]:checked')?.value || 'general';
  const count = subprocessorRows.querySelectorAll('.repeater-row').length;
  addSubprocessorButton.disabled =
    authorization === 'none' || count >= MAX_SUBPROCESSORS;
}

const TEXT_RULES = {
  controller_legal_name: 'Enter your customer’s legal name.',
  controller_address: 'Enter your customer’s address.',
  controller_country: 'Select your customer’s country.',
  processor_legal_name: 'Enter your company’s legal name.',
  processor_address: 'Enter your company’s address.',
  processor_country: 'Select your company’s country.',
  service_summary: 'Describe the service in one or two sentences.'
};

const EMAIL_RULES = {
  controller_contact_email: 'Enter a valid email address or leave this field empty.',
  processor_contact_email: 'Enter a valid email address or leave this field empty.'
};

function validateOneField(control) {
  if (!control) return;
  const name = control.name;
  if (!name) return;

  const wrap = fieldWrapOf(control);
  if (wrap) clearFieldError(wrap);

  if (TEXT_RULES[name]) {
    requireText(name, TEXT_RULES[name]);
    return;
  }
  if (EMAIL_RULES[name]) {
    optionalEmail(name, EMAIL_RULES[name]);
    return;
  }

  const authorization =
    form.querySelector('[name="subprocessor_authorization"]:checked')?.value || 'general';

  if (name === 'notice_days') {
    if (authorization !== 'none' && !inRange(control.value)) {
      setFieldError(
        wrap,
        `Enter a notice period between ${DAY_MIN} and ${DAY_MAX} days.`
      );
    }
    return;
  }

  if (name === 'termination_completion_days') {
    if (!inRange(control.value)) {
      setFieldError(
        wrap,
        `Enter a deletion or return period between ${DAY_MIN} and ${DAY_MAX} days.`
      );
    }
    return;
  }

  if (name === 'subprocessor_name' && authorization !== 'none' && !control.value.trim()) {
    setFieldError(wrap, 'Enter the sub-processor’s legal name or remove this row.');
    return;
  }

  if (
    (name === 'subprocessor_country' || name === 'subprocessor_service_category') &&
    authorization !== 'none' &&
    control.value === ''
  ) {
    setFieldError(
      wrap,
      name === 'subprocessor_country' ? 'Select a country.' : 'Select a service category.'
    );
  }
}

function validate() {
  const errorWraps = [];
  const record = (wrap) => {
    if (wrap) errorWraps.push(wrap);
  };

  clearAllErrors();

  record(requireText('controller_legal_name', 'Enter your customer’s legal name.'));
  record(requireText('controller_address', 'Enter your customer’s address.'));
  record(requireText('controller_country', 'Select your customer’s country.'));
  record(requireText('processor_legal_name', 'Enter your company’s legal name.'));
  record(requireText('processor_address', 'Enter your company’s address.'));
  record(requireText('processor_country', 'Select your company’s country.'));
  record(requireText('service_summary', 'Describe the service in one or two sentences.'));

  record(
    optionalEmail(
      'controller_contact_email',
      'Enter a valid email address or leave this field empty.'
    )
  );
  record(
    optionalEmail(
      'processor_contact_email',
      'Enter a valid email address or leave this field empty.'
    )
  );

  record(requireGroup('purposes', 'Select at least one processing purpose.'));
  record(requireGroup('data_categories', 'Select at least one category of personal data.'));
  record(requireGroup('data_subject_categories', 'Select at least one category of data subjects.'));
  record(requireGroup('security_measures', 'Select at least one security measure.'));

  const authorization =
    form.querySelector('[name="subprocessor_authorization"]:checked')?.value || 'general';

  if (authorization !== 'none') {
    const noticeDays = form.querySelector('[name="notice_days"]');
    if (noticeDays && !inRange(noticeDays.value)) {
      const wrap = fieldWrapOf(noticeDays);
      setFieldError(wrap, `Enter a notice period between ${DAY_MIN} and ${DAY_MAX} days.`);
      record(wrap);
    }

    const rows = Array.from(subprocessorRows?.querySelectorAll('.repeater-row') || []);
    // 2026-12-28：完全空白的行不参与校验，直接从 DOM 里去掉。
    // 之前首屏预置一行空行，用户没填就点 Generate 会被 3 条红提示拦住，
    // 而提示在折叠的子处理器区里、不在视野内 → 用户以为按钮没反应，反复点提交（实测一个会话 10 秒点 5 次）。
    rows.forEach((row) => {
      const nameInput = row.querySelector('[name="subprocessor_name"]');
      const countrySelect = row.querySelector('[name="subprocessor_country"]');
      const categorySelect = row.querySelector('[name="subprocessor_service_category"]');
      const blank = (!nameInput || nameInput.value.trim() === '')
        && (!countrySelect || countrySelect.value === '')
        && (!categorySelect || categorySelect.value === '');
      if (blank) row.remove();
    });
    Array.from(subprocessorRows?.querySelectorAll('.repeater-row') || []).forEach((row) => {
      const nameInput = row.querySelector('[name="subprocessor_name"]');
      const countrySelect = row.querySelector('[name="subprocessor_country"]');
      const categorySelect = row.querySelector('[name="subprocessor_service_category"]');
      if (nameInput && nameInput.value.trim() === '') {
        const wrap = fieldWrapOf(nameInput);
        setFieldError(wrap, 'Enter the sub-processor’s legal name or remove this row.');
        record(wrap);
      }
      if (countrySelect && countrySelect.value === '') {
        const wrap = fieldWrapOf(countrySelect);
        setFieldError(wrap, 'Select a country.');
        record(wrap);
      }
      if (categorySelect && categorySelect.value === '') {
        const wrap = fieldWrapOf(categorySelect);
        setFieldError(wrap, 'Select a service category.');
        record(wrap);
      }
    });
  }

  const completionDays = form.querySelector('[name="termination_completion_days"]');
  if (completionDays && !inRange(completionDays.value)) {
    const wrap = fieldWrapOf(completionDays);
    setFieldError(
      wrap,
      `Enter a deletion or return period between ${DAY_MIN} and ${DAY_MAX} days.`
    );
    record(wrap);
  }

  return { ok: errorWraps.length === 0, firstError: errorWraps[0] };
}

function requireText(name, message) {
  const control = controlsOf(name)[0];
  if (!control) return null;
  const value = String(control.value || '').trim();
  if (value === '') {
    const wrap = fieldWrapOf(control);
    setFieldError(wrap, message);
    return wrap;
  }
  const limit = control.maxLength && control.maxLength > 0 ? control.maxLength : null;
  if (limit && value.length > limit) {
    const wrap = fieldWrapOf(control);
    setFieldError(wrap, `Keep this under ${limit} characters.`);
    return wrap;
  }
  return null;
}

function optionalEmail(name, message) {
  const control = controlsOf(name)[0];
  if (!control) return null;
  const value = String(control.value || '').trim();
  if (value === '') return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    const wrap = fieldWrapOf(control);
    setFieldError(wrap, message);
    return wrap;
  }
  return null;
}

function requireGroup(name, message) {
  const controls = controlsOf(name);
  if (controls.some((control) => control.checked)) return null;
  if (!controls.length) return null;
  const wrap = fieldWrapOf(controls[0]);
  setFieldError(wrap, message);
  return wrap;
}

function inRange(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= DAY_MIN && number <= DAY_MAX;
}

function clearAllErrors() {
  form.querySelectorAll('.field.has-error').forEach((wrap) => clearFieldError(wrap));
}

function finishRun(run, errorCode) {
  if (activeRun !== run) return;
  activeRun = null;
  if (errorCode) run.fail(errorCode);
  else run.ok();
}

function runErrorCode(response) {
  if (response.state === 'param_error') return 'input_invalid';
  if (response.state === 'auth') return 'auth';
  if (response.state === 'rate_limited' || response.state === 'quota_blocked') return 'quota';
  if (response.state === 'network_timeout') return 'timeout';
  if (response.state === 'aborted') return 'unknown';
  return 'upstream_5xx';
}

async function handleSubmit(event) {
  event.preventDefault();

  if (!config) return;
  if (store.get().status === 'loading') return;

  // 2026-12-23：本地校验失败不算一次使用 —— 先校验、再开 run。
  // 旧实现先 window.VR.run() 再在 generateDraft 里校验，空表单/缺字段点击会留下
  // run_start + run_done(fail,input_invalid)，把「用户没填完」记成「工具失败」
  // （线上 34/34 失败全是这一条制造的假失败率；规范也要求本地校验失败不上报）。
  const result = validate();
  if (!result.ok) {
    store.setError('param_error', 'Some details need your attention.');
    // 可见失败态只由 chainUI 渲染；不可用时回退到状态栏文案。
    if (!chainSet('failed', {
      title: 'Check the highlighted fields',
      text: 'The form needs those details before a draft can be generated. Fix the highlighted fields, then retry.'
    })) {
      setStatus(
        'param_error',
        'Some details need your attention. Fix the highlighted fields and try again.'
      );
    }
    document.getElementById('request-status')?.scrollIntoView({ block: 'nearest' });
    if (result.firstError) {
      // 2026-12-28：把第一个出错字段滚进视野再聚焦 —— 只 focus 不滚，用户仍然看不到拦在哪。
      result.firstError.scrollIntoView({ block: 'center' });
      const focusable = result.firstError.querySelector(
        '.select-button, input:not([type="hidden"]):not([hidden]), textarea'
      );
      focusable?.focus({ preventScroll: true });
    }
    return;
  }

  const run = window.VR.run('gdpr-dpa-saas');
  activeRun = run;
  // 信号 3：点击「Generate」= 提交意图（SDK 3.1.0 起 input 与 submit 分开上报）
  run.submit();
  try {
    await generateDraft(run);
  } catch (error) {
    if (activeRun !== run) return;
    if (activeController) activeController.abort();
    activeController = null;
    setBusy(document.getElementById('generate-button'), false);
    finishRun(run, 'unknown');
    handleFailure({ state: 'server_error' });
  }
}

async function generateDraft(run) {
  clearCountdown();

  const button = document.getElementById('generate-button');
  setBusy(button, true);
  hideResult();
  lastResult = null;
  lastChainState = null;
  lastChainScope = '';
  lastRequest = null;
  const oldSnapshot = document.getElementById('chain-snapshot');
  if (oldSnapshot) oldSnapshot.hidden = true;
  store.setLoading(0);
  setStatus('loading', 'Generating your draft on the server…');
  // 提交即进入 running（只记录状态，不占位渲染），并撤下上一次的失败卡片。
  chainSet('running', { render: false });

  const request = buildRequest(form);
  lastRequest = request;

  if (activeController) activeController.abort();
  activeController = new AbortController();
  const controller = activeController;

  const response = await requestCheck(request, { signal: controller.signal });

  if (activeRun !== run) return;
  if (activeController === controller) activeController = null;
  setBusy(button, false);

  if (response.state === 'aborted') {
    finishRun(run, 'unknown');
    return;
  }

  if (response.state !== 'success') {
    finishRun(run, runErrorCode(response));
    handleFailure(response);
    return;
  }

  const tail = traceTail(response.traceId);
  const data = response.data;
  const saved = store.setResult(data, {
    traceId: response.traceId,
    traceTail: tail,
    renderedAt: Date.now()
  });

  if (saved.items.length === 0) {
    finishRun(run);
    // 空结果只由 chainUI 渲染；不可用时回退到状态栏文案。
    if (chainTakeover('empty')) return;
    setStatus(
      'empty',
      'No applicable clauses were generated for this fact pattern. Review your inputs and try again.'
    );
    return;
  }

  renderResult(resultRegion, data, { traceTail: tail });
  resultRegion.hidden = false;
  const feedback = document.getElementById('result-feedback');
  if (feedback) feedback.hidden = false;
  mountCorrections(data);

  lastResult = data;
  lastChainState = data.chain_state || null;
  lastChainScope = typeof data.scope_key === 'string' ? data.scope_key : '';
  renderChainSnapshot(lastChainState);
  refreshChainEntries();

  setStatus(
    'success',
    saved.items.length + ' clauses generated. Review each clause, then copy or print the draft.'
  );
  // 成功态只记录状态，不占位渲染：结果 DOM 仍由 renderResult 负责。
  chainSet('result', { render: false });
  showToast('Draft generated. Review every clause before copying.', 'info');

  persistHistory(data, tail);
  // 版本快照在 persistHistory 内写入；通知订阅放在写入之后，确保组件 onResult 读取到最新快照。
  notifyResultSubscribers();

  resultRegion.scrollIntoView({ block: 'start', behavior: 'smooth' });
  document.getElementById('result-region-title')?.focus({ preventScroll: true });
  finishRun(run);
}

function handleFailure(response) {
  const tail = response.traceId ? traceTail(response.traceId) : '';
  const ref = tail ? ' Reference ' + tail + '.' : '';
  let message = '';
  let status = 'server_error';

  if (response.state === 'param_error') {
    status = 'param_error';
    message = 'The server could not accept these details. Check the form and try again.' + ref;
  } else if (response.state === 'rate_limited') {
    status = 'rate_limited';
    const seconds = Math.max(1, Number(response.retryAfter) || 60);
    message = 'Too many drafts in a short time. Try again in ' + seconds + ' seconds.';
    startCountdown(seconds);
  } else if (response.state === 'quota_blocked') {
    status = 'quota_blocked';
    message = 'The free quota for this workspace is used up.' + ref;
  } else if (response.state === 'network_timeout' || response.state === 'network_error') {
    status = 'network_timeout';
    message = 'We could not reach the generation service. Check your connection and try again.';
  } else {
    status = 'server_error';
    message = 'The generation service reported an error. Try again in a moment.' + ref;
  }

  store.setError(status, message, {
    traceId: response.traceId,
    traceTail: tail,
    retryAfter: response.retryAfter,
    quotaInfo: response.quotaInfo
  });

  // 可见失败/限流/额度/需登录状态只由 chainUI 渲染；不可用时回退到状态栏文案。
  const chainState = response.state === 'rate_limited' ? 'rate_limit'
    : response.state === 'quota_blocked' ? 'quota'
      : response.state === 'auth' ? 'blocked'
        : 'failed';
  if (chainTakeover(chainState, { ref: tail })) return;
  setStatus(status, message);
}

function startCountdown(seconds) {
  clearCountdown();
  let remaining = seconds;
  countdownTimer = window.setInterval(() => {
    remaining -= 1;
    if (chainActiveState === 'rate_limit') {
      // chainUI 接管限流文案时不再逐秒重写状态栏；窗口结束即撤下卡片。
      if (remaining <= 0) {
        clearCountdown();
        chainReset();
      }
      return;
    }
    if (remaining <= 0) {
      clearCountdown();
      setStatus('idle', 'You can try generating the draft again.');
      return;
    }
    setStatus('rate_limited', 'Too many drafts in a short time. Try again in ' + remaining + ' seconds.');
  }, 1000);
}

function clearCountdown() {
  if (countdownTimer) {
    window.clearInterval(countdownTimer);
    countdownTimer = null;
  }
}

function setBusy(button, busy) {
  if (!button) return;
  button.disabled = busy;
  if (busy) {
    button.setAttribute('aria-busy', 'true');
  } else {
    button.removeAttribute('aria-busy');
  }
}

function hideResult() {
  if (resultRegion) resultRegion.hidden = true;
  const list = document.getElementById('clause-list');
  if (list) list.textContent = '';
}

function persistHistory(data, tail) {
  const customerRef = customerRefSelect ? String(customerRefSelect.value || 'C01') : 'C01';
  const summary = data.summary || {};
  const items = Array.isArray(data.items) ? data.items : [];

  const entry = createEntry(customerRef, buildPreset(form), {
    clauseCount: items.length,
    warningCount: typeof summary.warning_count === 'number' ? summary.warning_count : 0,
    coverageRatio: typeof summary.coverage_ratio === 'number' ? summary.coverage_ratio : null,
    templateVersion: summary.template_version ? String(summary.template_version) : '',
    traceTail: tail,
    scopeKey: typeof data.scope_key === 'string' ? data.scope_key : ''
  });

  saveHistory(entry);
  // F3-0: 当前 DPA 方案（模板 + 条款集）；公司名/联系人/服务描述不进方案。
  storage.savePlanCurrent({
    source: 'dpa_generation',
    customer_ref: entry.customer_ref,
    ...(prefill.template || prefill.region || prefill.company_type ? { prefill: { ...prefill } } : {}),
    template_version: entry.result_meta.template_version,
    preset: entry.preset,
    summary: {
      clause_count: entry.result_meta.clause_count,
      warning_count: entry.result_meta.warning_count,
      coverage_ratio: entry.result_meta.coverage_ratio
    },
    clauses: items.map((item) => ({
      clause_key: String(item.clause_key || ''),
      title: String(item.title || ''),
      position: Number(item.position) || 0,
      required: item.required !== false,
      status: String(item.status || 'ok')
    })),
    user_actions: { edited_clauses: 0 }
  });
  storage.trackPlanEvent('plan_save', {
    site_id: config.SITE_ID,
    clause_count: entry.result_meta.clause_count
  });
  saveClauseSnapshot(customerRef, data);
  refreshHistory();
}

function refreshHistory() {
  renderHistoryPanel(historyPanel, loadHistory(), {
    onLoad: loadWorkspace,
    onRemove: deleteWorkspace
  });
}

function renderChainSnapshot(state) {
  const panel = document.getElementById('chain-snapshot');
  const list = document.getElementById('chain-snapshot-list');
  if (!panel || !list) return;
  if (!state || !Array.isArray(state.items)) {
    panel.hidden = true;
    return;
  }
  const summary = state.summary || {};
  const summaryNode = document.getElementById('chain-snapshot-summary');
  if (summaryNode) {
    summaryNode.textContent = String(state.items.length) + ' clauses · '
      + String(Number(summary.warning_count) || 0) + ' to review · template '
      + String(summary.template_version || '—');
  }
  list.textContent = '';
  state.items.forEach((item) => {
    const card = document.createElement('li');
    card.className = 'clause-card';
    const title = document.createElement('h3');
    title.className = 'clause-title';
    title.textContent = String(item.clause_key || '');
    const meta = document.createElement('p');
    meta.className = 'clause-meta';
    meta.textContent = String(item.status || '') + ' · ' + String(item.rule_id || '')
      + ' · replayable=' + String(item.replayable === true);
    card.appendChild(title);
    card.appendChild(meta);
    list.appendChild(card);
  });
  panel.hidden = false;
}

async function loadWorkspace(entry) {
  if (!entry) return;
  if (customerRefSelect) {
    customerRefSelect.value = entry.customer_ref;
    syncSelectLabel(customerRefSelect);
  }
  applyPreset(form, entry.preset);
  syncConditionals();
  clearAllErrors();
  setStatus(
    'info',
    'Preset for ' + entry.customer_ref + ' loaded. Party details and the service summary are not stored locally — enter them again.'
  );
  showToast('Preset ' + entry.customer_ref + ' loaded.', 'info');
  const scopeKey = entry.result_meta && entry.result_meta.scope_key;
  if (scopeKey) {
    const snapshot = await restoreClauseSnapshot(scopeKey);
    if (snapshot) {
      lastChainState = snapshot;
      lastChainScope = scopeKey;
      renderChainSnapshot(snapshot);
      refreshChainEntries();
      document.getElementById('chain-snapshot')?.scrollIntoView({ block: 'nearest' });
    }
  }
}

function deleteWorkspace(entry) {
  if (!entry) return;
  removeHistory(entry.uuid);
  // F3-0: 删除的正是当前方案时，一并清空方案对象。
  const plan = storage.getPlanCurrent();
  if (plan && plan.customer_ref === entry.customer_ref) {
    storage.clearPlanCurrent();
  }
  refreshHistory();
  showToast('Workspace ' + entry.customer_ref + ' removed.', 'info');
}

function bindCustomerRef() {
  if (!customerRefSelect) return;
  customerRefSelect.addEventListener('change', () => {
    const entry = findHistory(customerRefSelect.value);
    if (entry) loadWorkspace(entry);
  });
}

function syncSelectLabel(select) {
  const wrapper = select.closest('[data-select]');
  const button = wrapper ? wrapper.querySelector('.select-button') : null;
  if (!button) return;
  const option = Array.from(select.options).find((item) => item.value === select.value);
  button.textContent = option ? option.textContent : select.value;
}

function bindResultActions() {
  const copyButton = document.getElementById('copy-dpa');
  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      if (!lastResult) return;
      const copied = await copyToClipboard(buildDocumentText(lastResult));
      if (copied && window.VR && typeof window.VR.exported === 'function') { window.VR.exported('gdpr-dpa-saas'); }
      showToast(
        copied
          ? 'Draft copied to the clipboard.'
          : 'Copy was blocked. Select the draft text and copy it manually.',
        copied ? 'info' : 'error'
      );
    });
  }

  const printButton = document.getElementById('print-dpa');
  if (printButton) {
    printButton.addEventListener('click', () => {
      if (!lastResult) return;
      window.print();
    });
  }
}

/* ---------- 结果区的链能力入口（object / notify / deliver / recheck / paywall） ----------
 *
 * 五个入口都对应后端已声明的能力，缺前置数据时只把 aria-disabled 置 true 并说明原因，
 * 绝不假装成功：#vr-history → GET object/get，#vr-subscribe / #vr-unsubscribe → notify/*，
 * #vr-export / #vr-export-csv → deliver，#vr-recheck → 同一份请求体重跑 check，
 * #vr-upgrade 是指向本站定价页的链接（价格只在定价页由服务端价目表渲染）。
 */

function chainEntry(id) {
  return document.getElementById(id);
}

function hasScopeKey() {
  return /^[a-f0-9]{32}$/.test(String(lastChainScope || ''));
}

function entryBlocked(button) {
  return !!button && button.getAttribute('aria-disabled') === 'true';
}

function setEntryAvailability(button, available, hint) {
  if (!button) return;
  const previous = chainEntryAvailability.get(button.id);
  chainEntryAvailability.set(button.id, available);
  button.setAttribute('aria-disabled', available ? 'false' : 'true');
  // 只在可用性翻转时改写说明：否则入口刚回报的成功/失败信息会被"为什么可用"覆盖掉。
  if (previous !== available && typeof hint === 'string' && hint !== '') entryStatus(button, hint);
}

/** 把说明写回按钮 aria-describedby 指向的那一行（入口自己解释为什么可用/不可用）。 */
function entryStatus(button, text) {
  const describedBy = button ? button.getAttribute('aria-describedby') : '';
  const target = describedBy ? document.getElementById(describedBy) : null;
  if (target) target.textContent = text;
}

function isEmailLike(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
}

function refreshChainEntries() {
  const scope = hasScopeKey();
  const missingDraft = 'Available once a draft has been generated.';
  const emailInput = chainEntry('vr-notify-email');
  const emailReady = !!(emailInput && isEmailLike(emailInput.value));

  const historyButton = chainEntry('vr-history');
  setEntryAvailability(
    historyButton,
    scope,
    scope ? 'Reloads the clause statuses the server kept for this draft.' : missingDraft
  );
  const recheckButton = chainEntry('vr-recheck');
  setEntryAvailability(
    recheckButton,
    scope && !!lastRequest,
    scope && lastRequest ? 'Re-runs the clause rules on the facts of this draft.' : missingDraft
  );
  const exportButton = chainEntry('vr-export');
  setEntryAvailability(
    exportButton,
    scope,
    scope ? 'Downloads the stored clause statuses.' : missingDraft
  );
  setEntryAvailability(chainEntry('vr-export-csv'), scope, '');

  const subscribeButton = chainEntry('vr-subscribe');
  setEntryAvailability(
    subscribeButton,
    emailReady,
    emailReady ? 'Subscribe to get one reminder a day.' : 'Enter the address that should receive the reminder.'
  );
  const unsubscribeButton = chainEntry('vr-unsubscribe');
  setEntryAvailability(
    unsubscribeButton,
    !!notifyUnsubToken,
    notifyUnsubToken
      ? 'Stops the reminder for this address.'
      : 'Available after you subscribe on this page; every reminder email also carries its own unsubscribe link.'
  );
}

function bindChainEntries() {
  const historyButton = chainEntry('vr-history');
  if (historyButton) {
    historyButton.addEventListener('click', () => {
      if (entryBlocked(historyButton)) return;
      loadServerSnapshot();
    });
  }

  const recheckButton = chainEntry('vr-recheck');
  if (recheckButton) {
    recheckButton.addEventListener('click', () => {
      if (entryBlocked(recheckButton)) return;
      recheckSameFacts();
    });
  }

  [['vr-export', 'json'], ['vr-export-csv', 'csv']].forEach(([id, kind]) => {
    const button = chainEntry(id);
    if (!button) return;
    button.addEventListener('click', () => {
      if (entryBlocked(button)) return;
      exportSnapshot(kind);
    });
  });

  const emailInput = chainEntry('vr-notify-email');
  if (emailInput) {
    emailInput.addEventListener('input', refreshChainEntries);
    emailInput.addEventListener('change', refreshChainEntries);
  }

  const subscribeButton = chainEntry('vr-subscribe');
  if (subscribeButton) {
    subscribeButton.addEventListener('click', () => {
      if (entryBlocked(subscribeButton)) {
        entryStatus(subscribeButton, 'Enter the address that should receive the reminder.');
        return;
      }
      subscribeReminder();
    });
  }

  const unsubscribeButton = chainEntry('vr-unsubscribe');
  if (unsubscribeButton) {
    unsubscribeButton.addEventListener('click', () => {
      if (entryBlocked(unsubscribeButton)) {
        entryStatus(unsubscribeButton, 'Nothing to unsubscribe yet: subscribe on this page first, or use the link in a reminder email.');
        return;
      }
      unsubscribeReminder();
    });
  }

  refreshChainEntries();
}

async function loadServerSnapshot() {
  const button = chainEntry('vr-history');
  if (!hasScopeKey()) return;
  setBusy(button, true);
  entryStatus(button, 'Asking the server for the saved snapshot…');
  const result = await loadSnapshotObject(lastChainScope);
  setBusy(button, false);
  if (!result.ok) {
    entryStatus(button, snapshotFailureText(result));
    return;
  }
  lastChainState = result.state;
  renderChainSnapshot(result.state);
  if (window.VR && typeof window.VR.contextReused === 'function') { window.VR.contextReused('gdpr-dpa-saas'); }
  const saved = result.state.items.length;
  const when = result.updatedAt ? ' · saved ' + result.updatedAt : '';
  entryStatus(
    button,
    saved + ' clauses restored from the server snapshot' + when +
      ' · key ' + String(lastChainScope).slice(0, 8) + '…'
  );
}

function snapshotFailureText(result) {
  if (result.reason === 'not_found') {
    return 'The server has no snapshot for this run yet. Generate the draft again so one is stored.';
  }
  if (result.reason === 'empty_payload') {
    return 'The stored snapshot carries no clause list, so nothing was restored.';
  }
  if (result.reason === 'invalid_scope_key') return 'No snapshot key yet — generate a draft first.';
  if (result.reason === 'network') return 'Could not reach the storage service. Check your connection and retry.';
  return 'Could not load the saved snapshot (HTTP ' + (result.status || '—') + ').';
}

async function recheckSameFacts() {
  const button = chainEntry('vr-recheck');
  if (!lastRequest || !hasScopeKey()) return;
  const previousScope = lastChainScope;
  setBusy(button, true);
  entryStatus(button, 'Re-running the clause rules on the same facts…');
  const response = await requestCheck(lastRequest);
  setBusy(button, false);

  if (response.state !== 'success') {
    entryStatus(button, 'Re-check did not finish: ' + recheckFailureText(response));
    return;
  }

  const data = response.data || {};
  const items = Array.isArray(data.items) ? data.items : [];
  const warnings = data.summary && typeof data.summary.warning_count === 'number'
    ? data.summary.warning_count
    : 0;
  lastChainState = data.chain_state || null;
  lastChainScope = typeof data.scope_key === 'string' ? data.scope_key : '';
  renderChainSnapshot(lastChainState);
  refreshChainEntries();

  if (lastChainScope === previousScope) {
    entryStatus(
      button,
      'Re-check finished: ' + items.length + ' clauses, ' + warnings + ' to review. Same snapshot key (' +
        previousScope.slice(0, 8) + '…), so the stored copy is still valid.'
    );
    return;
  }
  entryStatus(
    button,
    'Re-check finished with a different snapshot key (' + String(lastChainScope).slice(0, 8) +
      '…), so the clause rules changed since this draft. Generate the draft again to refresh the copy on this page.'
  );
}

function recheckFailureText(response) {
  if (response.state === 'quota_blocked') {
    return 'the free draft quota is used up. Use “Upgrade to Pro” to lift the daily cap, or come back after the reset.';
  }
  if (response.state === 'rate_limited') {
    return 'too many drafts in a short time. Wait a few seconds and retry.';
  }
  if (response.state === 'param_error') {
    return 'the server rejected the stored facts. Generate the draft again from the form.';
  }
  if (response.state === 'network_timeout' || response.state === 'network_error') {
    return 'the generation service is unreachable. Check your connection and retry.';
  }
  return 'the generation service reported an error. Try again in a moment.';
}

async function exportSnapshot(kind) {
  const button = chainEntry(kind === 'csv' ? 'vr-export-csv' : 'vr-export');
  if (!hasScopeKey()) return;
  setBusy(button, true);
  entryStatus(chainEntry('vr-export'), 'Building the ' + kind.toUpperCase() + ' file from the stored snapshot…');
  try {
    await downloadClauseSnapshot(kind, lastChainScope);
    if (window.VR && typeof window.VR.exported === 'function') { window.VR.exported('gdpr-dpa-saas'); }
    entryStatus(
      chainEntry('vr-export'),
      kind.toUpperCase() + ' downloaded. It contains clause keys and statuses, never the DPA body.'
    );
  } catch (error) {
    const status = error && typeof error.status === 'number' ? error.status : 0;
    entryStatus(chainEntry('vr-export'), deliverFailureText(status, kind));
  } finally {
    setBusy(button, false);
  }
}

function deliverFailureText(status, kind) {
  if (status === 404) return 'The server has no snapshot to export yet. Generate the draft again so one is stored.';
  if (status === 429) return 'The daily export limit for this workspace is used up. Try again tomorrow.';
  if (status === 501) return 'The ' + String(kind).toUpperCase() + ' renderer is not available for this site yet.';
  if (status === 403) return 'The export was blocked by the plan gate. Check your plan on the pricing page.';
  if (!status) return 'Could not reach the delivery service. Check your connection and retry.';
  return 'The ' + String(kind).toUpperCase() + ' export failed (HTTP ' + status + '). Try again in a moment.';
}

async function subscribeReminder() {
  const button = chainEntry('vr-subscribe');
  const emailInput = chainEntry('vr-notify-email');
  if (!emailInput || !isEmailLike(emailInput.value)) {
    entryStatus(button, 'Enter a valid email address first.');
    return;
  }
  if (!hasScopeKey()) {
    entryStatus(button, 'Generate a draft first, so the reminder points at a real snapshot.');
    return;
  }

  setBusy(button, true);
  entryStatus(button, 'Creating the daily reminder…');
  const result = await subscribeNotify({ target: emailInput.value.trim(), scopeKey: lastChainScope });
  setBusy(button, false);

  if (!result.ok) {
    entryStatus(button, notifyFailureText(result));
    return;
  }

  const subscription = result.data && result.data.subscription ? result.data.subscription : null;
  notifyUnsubToken = subscription && subscription.unsub_token ? String(subscription.unsub_token) : '';
  const reactivated = !!(result.data && result.data.reactivated === true);
  const created = !!(result.data && result.data.created === true);
  // notify_subscribed（EventSpec 1.3）：只有订阅状态真的变了才发（新建/重新激活）；
  // 重复点击返回"已订上"不是新事实，计入会把 notify_rate 抬成点击次数。
  if ((created || reactivated) && window.VR && typeof window.VR.notifySubscribed === 'function') {
    window.VR.notifySubscribed('gdpr-dpa-saas');
  }
  refreshChainEntries();
  entryStatus(
    button,
    (reactivated ? 'Reminder re-activated.' : 'Reminder scheduled.') +
      ' At most one email a day; use Unsubscribe below to stop it.'
  );
}

async function unsubscribeReminder() {
  const button = chainEntry('vr-unsubscribe');
  if (!notifyUnsubToken) {
    entryStatus(button, 'Nothing to unsubscribe yet: subscribe on this page first, or use the link in a reminder email.');
    return;
  }

  setBusy(button, true);
  entryStatus(button, 'Stopping the reminder…');
  const result = await unsubscribeNotify(notifyUnsubToken);
  setBusy(button, false);

  if (!result.ok) {
    entryStatus(button, notifyFailureText(result));
    return;
  }

  notifyUnsubToken = '';
  refreshChainEntries();
  entryStatus(button, 'Unsubscribed. No further reminders will be sent to this address.');
}

function notifyFailureText(result) {
  if (result && result.reason === 'invalid_token') return 'That unsubscribe token is not valid (32 hex characters).';
  if (result && result.reason === 'missing_target') return 'Enter a valid email address first.';
  const code = String(result && result.code !== '' && result.code !== undefined ? result.code : '');
  if (code === 'capability_disabled') return 'Reminders are not enabled for this site right now.';
  if (code === 'INVALID_PARAM') return 'The service rejected the address or channel. Check the email address and retry.';
  if (code === 'QUOTA_BLOCKED') return 'The daily notification limit is used up. Try again tomorrow.';
  if (code === 'invalid_unsubscribe_token') return 'This unsubscribe token is no longer valid.';
  if (result && result.status === 429) return 'Too many requests. Wait a moment and retry.';
  if (!result || !result.status) return 'Could not reach the notification service. Check your connection and retry.';
  return 'The notification service reported an error (HTTP ' + result.status + ').';
}

function handleReset() {
  window.setTimeout(() => {
    clearAllErrors();
    hideResult();
    const feedback = document.getElementById('result-feedback');
    if (feedback) feedback.hidden = true;
    lastResult = null;
    lastChainState = null;
    lastChainScope = '';
    lastRequest = null;
    const snapshot = document.getElementById('chain-snapshot');
    if (snapshot) snapshot.hidden = true;
    notifyResultSubscribers();
    clearCountdown();
    store.clearResult();
    chainReset();
    setStatus('idle', 'No draft generated yet.');
    syncConditionals();
    refreshChainEntries();
    if (subprocessorRows && subprocessorRows.querySelectorAll('.repeater-row').length === 0) {
      addRow();
    }
    syncRepeaterState();
  }, 0);
}

function currentContext() {
  const request = buildRequest(form);
  const preset = buildPreset(form);
  return {
    transferRegion: request.transfers.region,
    preset: {
      processing_purposes: preset.purposes.join(','),
      processing_data_categories: preset.data_categories.join(','),
      processing_data_subject_categories: preset.data_subject_categories.join(','),
      processing_duration: preset.duration,
      subprocessor_authorization: preset.subprocessor_authorization,
      subprocessor_notice_days: preset.notice_days,
      security_measures: preset.security_measures.join(','),
      termination_data_disposition: preset.termination_data_disposition,
      termination_completion_days: preset.termination_completion_days,
      breach_notice_hours: preset.breach_notice_hours
    }
  };
}
