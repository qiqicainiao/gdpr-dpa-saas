import assert from 'node:assert/strict';
import test from 'node:test';
import { restoreClauseSnapshot } from '../public/assets/js/chain.js';

test('restoreClauseSnapshot reads chain_state from the real object envelope', async (t) => {
  const originalFetch = globalThis.fetch;
  const hadWindow = Object.prototype.hasOwnProperty.call(globalThis, 'window');
  const originalWindow = globalThis.window;
  const state = {
    items: [{ clause_key: 'security', status: 'warning', rule_id: 'dpa_security', replayable: true }],
    summary: { warning_count: 1, template_version: 'v1' }
  };
  let requestedUrl = '';

  globalThis.window = { __SITE_CONFIG__: { API_BASE: '/bff/gdpr-dpa-saas' } };
  globalThis.fetch = async (url) => {
    requestedUrl = String(url);
    return {
      ok: true,
      async json() {
        return {
          code: 0,
          data: {
            payload: { chain_state: { items: [{ clause_key: 'wrong_legacy_path' }] } },
            object: { payload: { chain_state: state } }
          }
        };
      }
    };
  };
  t.after(() => {
    globalThis.fetch = originalFetch;
    if (hadWindow) globalThis.window = originalWindow;
    else delete globalThis.window;
  });

  const scopeKey = 'a'.repeat(32);
  const restored = await restoreClauseSnapshot(scopeKey);

  assert.deepEqual(restored, state);
  assert.equal(
    requestedUrl,
    '/bff/gdpr-dpa-saas/object/get?kind=dpa_report&scope_key=' + scopeKey
  );
});
