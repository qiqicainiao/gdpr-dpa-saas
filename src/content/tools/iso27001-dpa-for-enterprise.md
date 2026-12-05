---
title: "ISO 27001 and Enterprise DPAs: Mapping Controls to Clauses"
description: "Enterprise buyers expect ISO 27001 evidence behind every DPA security promise. See how Annex A control themes map to clauses and the proof to collect."
slug: "iso27001-dpa-for-enterprise"
category: "guide"
tags: ["iso 27001", "enterprise", "dpa"]
related: ["is-a-dpa-required-for-saas", "gdpr-subprocessor-clause", "saas-dpa-for-fintech", "dpa-for-healthcare"]
jsonLdType: "Article"
pageType: "guide"
datePublished: 2026-12-04
dateModified: 2026-12-04
authorName: "SaaS DPA Lab"
intentLevel: "B"
prefill:
  - { key: "template", value: "gdpr" }
  - { key: "company_type", value: "enterprise" }
prefillPath: "/calc/gdpr/_/enterprise"
sources:
  - label: "ISO/IEC 27001 — Information security management"
    url: "https://www.iso.org/standard/27001"
    scope: "information security management systems and Annex A controls"
    updated: "2026-12-04"
    version: "Guide version 2026-12"
  - label: "EUR-Lex — Regulation (EU) 2016/679, Article 32"
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    scope: "security of processing"
    updated: "2026-12-04"
    version: "Guide version 2026-12"
  - label: "NIST Privacy Framework"
    url: "https://www.nist.gov/privacy-framework"
    scope: "privacy risk management and control objectives"
    updated: "2026-12-04"
    version: "Guide version 2026-12"
noindex: false
---

An enterprise DPA rarely fails because a clause is missing; it fails because the processor cannot show the control behind it. ISO/IEC 27001 gives buyers a shared vocabulary for security management, and the DPA is where that vocabulary becomes a contractual promise. Mapping each security clause to an Annex A control theme, and to the evidence that proves it operates, turns a generic annex into something a security team can review and audit.

## Which Annex A themes map to DPA security clauses?

ISO/IEC 27001 is a management system standard. Annex A groups its controls into organisational, people, physical and technological themes, and a certified organisation must maintain a statement of applicability that explains which controls it uses and why. The table below uses theme names rather than clause identifiers, because numbering and wording should always be checked against the current official standard text before they appear in a contract.

| Annex A theme | DPA clause it supports | Evidence enterprise buyers expect |
|---|---|---|
| Information security policies | Commitment to maintain a documented security programme and review it at planned intervals | Current policy index, approval record and last review date |
| Access control | Role-based access, least privilege, joiner-mover-leaver process and periodic access reviews | Access review reports for the last review cycle and privileged account inventory |
| Cryptography | Encryption in transit and at rest, with key management described | Key management policy and a configuration summary for the production environment |
| Supplier relationships | Due diligence, written agreements and monitoring for subprocessors | Subprocessor register with risk ratings and the latest review dates |
| Incident management | Defined detection, response, escalation and customer notification process | Incident response plan, last tabletop exercise and a sample post-incident review |
| Logging and monitoring | Audit logs for access to customer data, protected from alteration | Log retention period, monitoring coverage and an alerting example |
| Business continuity | Recovery objectives for the service and a tested continuity plan | Recovery time and recovery point targets, plus the last test result |
| Compliance and independent review | Internal audit, management review and certification surveillance | Certificate with scope, statement of applicability summary and latest audit report |

> Source: [ISO/IEC 27001 — Information security management](https://www.iso.org/standard/27001) · Scope: Annex A control themes in a management system · Updated: 2026-12-04 · Version: Guide version 2026-12

## What evidence should an enterprise buyer ask for?

A certificate alone is thin evidence. It confirms that an accredited body audited a defined scope at a point in time; it does not confirm that the controls operate for this customer's data today. Ask for the certificate and its scope statement first, then move to operating evidence.

- **Scope.** Does the certificate cover the service the customer is buying, or only a parent company or a different data centre?
- **Statement of applicability.** Which controls are included, which are excluded, and what justifies each exclusion?
- **Latest audit report.** What findings were raised, and what is the remediation status?
- **Access reviews.** When did the processor last review who can reach production data?
- **Incident history.** How many customer-affecting incidents occurred in the last 12 months, and how were they handled?
- **Subprocessor assurance.** Are the critical subprocessors certified or independently assessed, and when were they last reviewed?
- **Change evidence.** How are security-relevant changes tested and approved before release?

Where a report is under a confidentiality agreement, a bridge letter or a summary may be all the buyer receives. The DPA should still say what will be provided, on what cadence, and what happens if a report is delayed. A clause that promises "security documentation on request" with no list is difficult to enforce.

## How does ISO 27001 relate to Article 32?

Article 32 requires security appropriate to the risk, and it names measures such as encryption, confidentiality, integrity, availability and resilience, plus a process for testing and evaluating effectiveness. ISO 27001 does not replace that legal test, but it gives the processor a structured way to meet it. The management system supplies the risk assessment, the control selection and the review cycle; Article 32 supplies the legal standard the controller must be able to demonstrate.

The mapping is therefore indirect. A certified processor is not automatically compliant with Article 32, and an uncertified processor may still meet it. What the certificate buys the controller is confidence that a management system exists, that controls are documented and that an independent body has checked the process. The DPA should connect the two explicitly: name the certification, state the scope, and commit to maintaining it for the life of the contract.

## What if the supplier is not yet certified?

Plenty of capable vendors are between certifications. Treat the gap as a risk to be managed rather than an automatic rejection. Ask for a remediation plan with dates, an independent penetration test, a completed security questionnaire and evidence of an internal control framework. If the vendor follows another recognised framework, map its controls to the same DPA annex and record where coverage is thin.

The DPA can include a certification milestone, but make it realistic. A promise to "obtain ISO 27001 within 90 days" is usually undeliverable, and a missed milestone creates a breach without improving security. A better clause commits to a surveillance audit schedule, notification of a failed audit, and a right to receive the updated certificate or report within a stated period.

## What are common mapping mistakes?

- **Treating the certificate as the whole answer.** The DPA still needs purpose limits, subprocessor terms, breach notice and deletion duties.
- **Ignoring scope.** A certificate for the corporate IT function does not cover the multi-tenant production platform.
- **Copying control lists into the contract.** A clause that recites control names without obligations is unenforceable and hard to audit.
- **No review cadence.** Security evidence is collected once at signature and never refreshed.
- **Subprocessor blind spot.** The vendor is certified, but a critical subprocessor is not assessed at all.
- **Mismatch between annex and operations.** The DPA promises a control the operations team has never implemented.

## Common questions

### Is an ISO 27001 certificate enough for a DPA?

No. It is useful evidence, but the DPA still needs the Article 28 processor terms, a security annex, subprocessor rules, transfer terms and deletion duties. The certificate supports the annex; it does not replace the contract.

### Does ISO 27001 cover privacy requirements?

It covers information security, including confidentiality of personal data, but it is not a privacy management standard. Use it alongside privacy-specific guidance, such as the NIST Privacy Framework, when the DPA needs to address purpose limitation, data minimisation and individual rights.

### How often should a processor refresh its security evidence?

At least annually, and after any material change such as a new hosting region, a major acquisition or a significant incident. Enterprise buyers often ask for evidence on the same cycle as their own vendor review.

### Can a processor rely on a parent company's certificate?

Only if the certificate scope actually includes the entity and the service in the contract. Check the scope statement and the legal entity named on the certificate before accepting it.

---

This guide is general information, not legal advice; check with counsel and the current standard text before relying on any mapping.

Last updated: 2026-12-04
