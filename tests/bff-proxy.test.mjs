import assert from 'node:assert/strict';
import test from 'node:test';
import { proxyBff } from '../functions/bff/_proxy.mjs';

test('job/status is proxied to the backend job/status route', async (t) => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (target, options) => {
    calls.push({ target, options });
    return new Response(JSON.stringify({ code: 0, data: { job: { status: 'pending' } } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const response = await proxyBff(
    new Request('https://saasdpalab.test/bff/gdpr-dpa-saas/job/status?job_id=42'),
    'gdpr-dpa-saas',
    'https://api.test'
  );

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].target, 'https://api.test/gdpr-dpa-saas/job/status?job_id=42');
  assert.equal(calls[0].options.method, 'GET');
});
