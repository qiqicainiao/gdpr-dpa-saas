export async function restoreClauseSnapshot(scopeKey) {
  if (!/^[a-f0-9]{32}$/.test(String(scopeKey || ''))) return null;
  const cfg = window.__SITE_CONFIG__;
  const query = new URLSearchParams({ kind: 'dpa_report', scope_key: scopeKey });
  try {
    const response = await fetch(cfg.API_BASE + '/object/get?' + query.toString(), {
      credentials: 'omit',
      cache: 'no-store'
    });
    if (!response.ok) return null;
    const body = await response.json();
    const state = body && body.data && body.data.object && body.data.object.payload && body.data.object.payload.chain_state;
    return state && Array.isArray(state.items) ? state : null;
  } catch {
    return null;
  }
}

export async function downloadClauseSnapshot(kind, scopeKey) {
  if (kind !== 'json' && kind !== 'csv') throw new Error('INVALID_FORMAT');
  const cfg = window.__SITE_CONFIG__;
  const response = await fetch(cfg.API_BASE + '/deliver', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: '*/*' },
    credentials: 'omit',
    cache: 'no-store',
    body: JSON.stringify({ kind, object_kind: 'dpa_report', scope_key: scopeKey })
  });
  if (!response.ok) throw new Error('DELIVER_' + String(response.status));
  const blob = await response.blob();
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = 'dpa-clause-status.' + kind;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(href);
}
