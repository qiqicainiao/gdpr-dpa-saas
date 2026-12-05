/**
 * Client logic for the /toolbox/ pages. Local only: no fetch, no upload.
 */

const el = (tag: string, text?: string, className?: string): HTMLElement => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
};

const SCENARIOS: Record<string, { label: string; note: string; rows: [string, string][] }> = {
  uk: {
    label: 'UK GDPR DPA',
    note: 'Prescriptive on controller instructions, subprocessors and UK international transfers.',
    rows: [
      ['Governing framework', 'UK GDPR and the Data Protection Act 2018'],
      ['Breach notice', 'Without undue delay after becoming aware'],
      ['Subprocessor approval', 'Prior written authorisation, with a change process'],
      ['Data subject requests', 'Assist the controller, including deletion and access'],
      ['International transfers', 'UK IDTA, UK addendum or adequacy regulations'],
      ['Audit rights', 'Allow audits and inspections, or a documented equivalent'],
      ['Return or deletion', 'Return and delete at the end of the service'],
    ],
  },
  baa: {
    label: 'HIPAA BAA',
    note: 'Narrower subject matter, stricter safeguards and breach reporting for protected health information.',
    rows: [
      ['Governing framework', 'HIPAA Privacy and Security Rules'],
      ['Breach notice', 'Without unreasonable delay, no later than 60 days'],
      ['Subprocessor approval', 'Written assurance that safeguards are in place'],
      ['Data subject requests', 'Assist the covered entity with individual requests'],
      ['International transfers', 'Not the core mechanism; handle separately'],
      ['Audit rights', 'HHS access and customer audit on request'],
      ['Return or deletion', 'Return or destroy PHI when the agreement ends'],
    ],
  },
  general: {
    label: 'General SaaS DPA',
    note: 'Shorter starting point that often relies on the customer security policy for detail.',
    rows: [
      ['Governing framework', 'Contract law plus the customer data policy'],
      ['Breach notice', 'Usually 24 to 72 hours by contract'],
      ['Subprocessor approval', 'Notice with an objection right'],
      ['Data subject requests', 'Best-efforts assistance'],
      ['International transfers', 'SCCs, adequacy or a named transfer mechanism'],
      ['Audit rights', 'Remote audit or security questionnaire'],
      ['Return or deletion', 'Delete on termination, export on request'],
    ],
  },
};

function initDpaTemplate(root: HTMLElement) {
  const button = root.querySelector<HTMLButtonElement>('[data-action="compare"]');
  const copy = root.querySelector<HTMLButtonElement>('[data-action="copy"]');
  const out = root.querySelector<HTMLElement>('#dt-result');
  const scenario = root.querySelector<HTMLSelectElement>('#dt-scenario');
  if (!button || !out) return;

  let summary = '';

  button.addEventListener('click', () => {
    const data = SCENARIOS[scenario?.value ?? 'uk'] ?? SCENARIOS.uk;
    out.replaceChildren();
    out.append(el('p', `${data.label}: ${data.note}`, 'tb-score'));

    const table = el('table') as HTMLTableElement;
    const thead = el('thead') as HTMLTableHeadElement;
    const headRow = el('tr') as HTMLTableRowElement;
    const th1 = el('th', 'Clause');
    const th2 = el('th', data.label);
    th1.scope = 'col';
    th2.scope = 'col';
    headRow.append(th1, th2);
    thead.append(headRow);
    const tbody = el('tbody') as HTMLTableBodyElement;
    for (const [name, value] of data.rows) {
      const row = el('tr') as HTMLTableRowElement;
      const key = el('th', name);
      key.scope = 'row';
      row.append(key, el('td', value));
      tbody.append(row);
    }
    table.append(thead, tbody);
    out.append(table);
    summary = [`${data.label} — clause comparison`, ...data.rows.map(([name, value]) => `${name}: ${value}`), data.note].join('\n');
    if (copy) copy.hidden = false;
  });

  copy?.addEventListener('click', async () => {
    const ok = await copyText(summary);
    copy.textContent = ok ? 'Copied' : 'Copy failed';
    window.setTimeout(() => {
      copy.textContent = 'Copy summary';
    }, 1600);
  });
}

const CLAUSE_LABELS: Record<string, string> = {
  auth: 'Prior written authorisation for subprocessors',
  list: 'Named list or clear subprocessor categories',
  notice: 'Advance notice of new subprocessors',
  object: 'Objection right and its consequence',
  flow: 'Flow-down of the same data protection duties',
  liability: 'Processor remains liable for subprocessors',
  transfer: 'International transfer mechanism is named',
  audit: 'Security and audit duties flow down',
};

function initClauseCheck(root: HTMLElement) {
  const button = root.querySelector<HTMLButtonElement>('[data-action="review"]');
  const copy = root.querySelector<HTMLButtonElement>('[data-action="copy"]');
  const out = root.querySelector<HTMLElement>('#cc-result');
  if (!button || !out) return;

  let findings = '';

  button.addEventListener('click', () => {
    const blocking: string[] = [];
    const fixes: string[] = [];
    root.querySelectorAll<HTMLSelectElement>('[data-clause]').forEach((select) => {
      const label = CLAUSE_LABELS[select.dataset.clause ?? ''] ?? select.dataset.clause ?? '';
      if (select.value === 'missing') blocking.push(label);
      if (select.value === 'change') fixes.push(label);
    });

    out.replaceChildren();
    out.append(el('p', `${blocking.length} blocking gap(s), ${fixes.length} wording fix(es).`, 'tb-score'));

    out.append(el('p', 'Should have before signature:', 'tb-out__title'));
    if (blocking.length) {
      const list = el('ul') as HTMLUListElement;
      for (const item of blocking) list.append(el('li', item));
      out.append(list);
    } else {
      out.append(el('p', 'No blocking clause is marked missing.'));
    }

    out.append(el('p', 'Should change in the next draft:', 'tb-out__title'));
    if (fixes.length) {
      const list = el('ul') as HTMLUListElement;
      for (const item of fixes) list.append(el('li', item));
      out.append(list);
    } else {
      out.append(el('p', 'No wording fix is marked.'));
    }

    out.append(el('p', 'Draft review only. Not legal advice.', 'tb-note'));
    findings = ['Subprocessor clause review', `Blocking: ${blocking.join('; ') || 'none'}`, `Wording fixes: ${fixes.join('; ') || 'none'}`].join('\n');
    if (copy) copy.hidden = false;
  });

  copy?.addEventListener('click', async () => {
    const ok = await copyText(findings);
    copy.textContent = ok ? 'Copied' : 'Copy failed';
    window.setTimeout(() => {
      copy.textContent = 'Copy findings';
    }, 1600);
  });
}

function initDpaChecklist(root: HTMLElement) {
  const button = root.querySelector<HTMLButtonElement>('[data-action="build"]');
  const copy = root.querySelector<HTMLButtonElement>('[data-action="copy"]');
  const out = root.querySelector<HTMLElement>('#dc-result');
  const controller = root.querySelector<HTMLInputElement>('#dc-controller');
  const processor = root.querySelector<HTMLInputElement>('#dc-processor');
  const region = root.querySelector<HTMLSelectElement>('#dc-region');
  if (!button || !out) return;

  let text = '';

  button.addEventListener('click', () => {
    const flows = new Set(
      [...root.querySelectorAll<HTMLInputElement>('[data-flow]:checked')].map((box) => box.dataset.flow ?? ''),
    );
    const items = [
      'Confirm legal entity names and addresses match the signature block',
      'State the controller and processor roles explicitly',
      'Describe the processing purpose, data types and duration',
      'Attach the current subprocessor list',
      'Attach a dated security annex',
      'Name the breach contact and notification timeline',
      'Agree the return and deletion process',
      'Confirm authorised signatories and dates',
    ];
    if (flows.has('customer')) items.push('Map customer data categories and retention periods');
    if (flows.has('employee')) items.push('Confirm the purpose limitation for employee or candidate data');
    if (flows.has('subprocessors')) items.push('Define the subprocessor change notice and objection process');
    if (flows.has('transfer')) {
      const regionValue = region?.value ?? 'uk';
      if (regionValue === 'uk') items.push('Name the UK IDTA, UK addendum or adequacy regulations');
      if (regionValue === 'eu') items.push('Name the EU SCCs or the applicable adequacy decision');
      if (regionValue === 'us') items.push('Document the US transfer safeguards and any additional BAA need');
    }
    if ((region?.value ?? 'uk') === 'us') items.push('Confirm whether protected health information requires a HIPAA BAA');

    const customer = controller?.value.trim() || 'the controller';
    const supplier = processor?.value.trim() || 'the processor';
    const regionLabel = region?.selectedOptions[0]?.textContent ?? 'the selected region';

    out.replaceChildren();
    out.append(el('p', `Checklist for ${customer} and ${supplier} (${regionLabel}): ${items.length} items.`, 'tb-score'));
    const list = el('ol') as HTMLOListElement;
    for (const item of items) list.append(el('li', item));
    out.append(list);
    out.append(el('p', 'Draft checklist only. Not legal advice.', 'tb-note'));

    text = [`DPA pre-signature checklist — ${customer} / ${supplier} (${regionLabel})`, ...items.map((item, index) => `${index + 1}. ${item}`)].join('\n');
    if (copy) copy.hidden = false;
  });

  copy?.addEventListener('click', async () => {
    const ok = await copyText(text);
    copy.textContent = ok ? 'Copied' : 'Copy failed';
    window.setTimeout(() => {
      copy.textContent = 'Copy checklist';
    }, 1600);
  });
}

const root = document.querySelector<HTMLElement>('[data-tb-tool]');
if (root) {
  const tool = root.dataset.tbTool;
  if (tool === 'dpa-template') initDpaTemplate(root);
  if (tool === 'clause-check') initClauseCheck(root);
  if (tool === 'dpa-checklist') initDpaChecklist(root);
}
