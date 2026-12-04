// clause-diff.ts — F3-3 gdpr-dpa-saas 两版条款快照结构 diff 纯函数。
// 输入两版条款快照（只含结构摘要，不含 body 全文），输出按 clause_key 对齐的差异。
// 纯函数、无副作用，可在 node 验算。

export interface ClauseSummary {
  clause_key: string;
  title: string;
  position: number;
  required: boolean;
  status: string;
}

export interface ClauseSnapshot {
  timestamp: number;
  template_version: string;
  clause_count: number;
  warning_count: number;
  coverage_ratio: number | null;
  clauses: ClauseSummary[];
}

export interface StatusChange {
  clause_key: string;
  from: string;
  to: string;
}

export interface RequiredChange {
  clause_key: string;
  from: boolean;
  to: boolean;
}

export interface ClauseDiff {
  added: string[];
  removed: string[];
  statusChanged: StatusChange[];
  requiredChanged: RequiredChange[];
  unchanged: number;
  templateChanged: boolean;
  oldTemplate: string;
  newTemplate: string;
}

function toMap(clauses: ClauseSummary[] | undefined): Map<string, ClauseSummary> {
  const map = new Map<string, ClauseSummary>();
  if (!Array.isArray(clauses)) return map;
  clauses.forEach((c) => {
    if (!c || typeof c.clause_key !== 'string' || c.clause_key === '') return;
    map.set(c.clause_key, c);
  });
  return map;
}

export function diffClauseSnapshots(
  oldSnap: ClauseSnapshot | null | undefined,
  newSnap: ClauseSnapshot | null | undefined
): ClauseDiff {
  const oldMap = toMap(oldSnap && oldSnap.clauses);
  const newMap = toMap(newSnap && newSnap.clauses);

  const added: string[] = [];
  const removed: string[] = [];
  const statusChanged: StatusChange[] = [];
  const requiredChanged: RequiredChange[] = [];
  let unchanged = 0;

  newMap.forEach((c, key) => {
    if (!oldMap.has(key)) {
      added.push(key);
    } else {
      const old = oldMap.get(key)!;
      const oldStatus = String(old.status || '');
      const newStatus = String(c.status || '');
      if (oldStatus !== newStatus) {
        statusChanged.push({ clause_key: key, from: oldStatus, to: newStatus });
      }
      const oldReq = old.required !== false;
      const newReq = c.required !== false;
      if (oldReq !== newReq) {
        requiredChanged.push({ clause_key: key, from: oldReq, to: newReq });
      }
      if (oldStatus === newStatus && oldReq === newReq) unchanged += 1;
    }
  });

  oldMap.forEach((_c, key) => {
    if (!newMap.has(key)) removed.push(key);
  });

  const oldTemplate = oldSnap && oldSnap.template_version ? String(oldSnap.template_version) : '';
  const newTemplate = newSnap && newSnap.template_version ? String(newSnap.template_version) : '';

  return {
    added,
    removed,
    statusChanged,
    requiredChanged,
    unchanged,
    templateChanged: oldTemplate !== '' && newTemplate !== '' && oldTemplate !== newTemplate,
    oldTemplate,
    newTemplate,
  };
}
