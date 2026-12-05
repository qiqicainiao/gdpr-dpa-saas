---
title: "UK GDPR DPA Template: What Changes After Brexit"
description: "A UK GDPR DPA follows the same Article 28 structure as the EU version but adds UK-specific international transfer terms. See the fields to adapt."
slug: "gdpr-dpa-template-uk"
category: "template"
tags: ["uk gdpr", "dpa", "template"]
related: ["is-a-dpa-required-for-saas", "gdpr-subprocessor-clause"]
jsonLdType: "Article"
pageType: "guide"
datePublished: 2026-12-03
dateModified: 2026-12-03
authorName: "SaaS DPA Lab"
intentLevel: "A"
prefill:
  - { key: "template", value: "gdpr" }
  - { key: "region", value: "uk" }
  - { key: "company_type", value: "saas" }
prefillPath: "/calc/gdpr/uk/saas"
sources:
  - label: "ICO — Guide to the UK GDPR"
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/"
    scope: "UK processor obligations and transfers"
    updated: "2026-12-03"
    version: "Template version 2026-11"
noindex: false
---

A UK GDPR data processing agreement keeps the EU Article 28 structure but references UK law: the UK GDPR, the Data Protection Act 2018, and the UK International Data Transfer Addendum when data leaves the UK. The processing clauses usually stay the same; the law references and transfer mechanism change.

## What differs from an EU DPA?

| Element | EU DPA | UK DPA |
|---|---|---|
| Governing law | GDPR (EU) 2016/679 | UK GDPR + Data Protection Act 2018 |
| Supervisory authority | Lead EU DPA | Information Commissioner's Office (ICO) |
| International transfers | Standard Contractual Clauses | UK IDTA or the UK Addendum to the EU SCCs |
| Breach notification | 72 hours to the controller | Same 72-hour expectation in practice |

> Source: [ICO — Guide to the UK GDPR](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/) · Scope: UK processor obligations and transfers · Updated: 2026-12-03 · Version: Template version 2026-11

## Can you use one DPA for both the EU and the UK?

Yes, if the document names both legal regimes and attaches the right transfer mechanism for each. Many SaaS vendors use a single DPA with a schedule that selects the EU SCCs, the UK Addendum, or both depending on the customer's location.

## Which transfer mechanism should a UK DPA use?

Use the UK International Data Transfer Agreement, or the UK Addendum added to the EU Standard Contractual Clauses. The choice depends on the customer's existing contract stack; do not mix clauses from different mechanisms in the same schedule.

## What should be checked before signature?

Confirm the entity name and address, the governing law, the subprocessor list, the security annex, and the transfer schedule. A template that still names an EU supervisory authority as the only regulator is a common drafting error in UK deals.

## Common questions

### Is the EU DPA still valid in the UK?

The EU GDPR no longer applies directly in the UK, but the UK GDPR mirrors much of it. A UK DPA should reference UK law rather than rely solely on the EU regulation.

### Do we need a separate UK representative?

Some non-UK controllers and processors need to appoint a UK representative under Article 27 of the UK GDPR. Check whether the entity has a UK establishment before signing.

### Does the UK DPA cover Northern Ireland?

Northern Ireland has its own transfer arrangements. If the customer processes data there, confirm whether the UK IDTA or a separate mechanism is required.

---

Last updated: 2026-12-03
