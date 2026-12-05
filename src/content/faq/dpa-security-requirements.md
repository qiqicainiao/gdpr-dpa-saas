---
title: "What Security Requirements Belong in a DPA?"
description: "See how Article 32 security duties translate into DPA clauses on encryption, access control, logging and audit rights, and where the limits lie."
slug: "dpa-security-requirements"
category: "security"
tags: ["dpa", "security", "article 32", "encryption"]
related: ["is-a-dpa-required-for-saas", "gdpr-dpa-template-uk"]
questions:
  - q: "What security measures does Article 32 require in a DPA?"
    a: "Article 32 requires measures appropriate to the risk, taking into account the state of the art, costs and the nature, scope, context and purposes of processing, plus the likelihood and severity of harm. It names pseudonymisation and encryption, ongoing confidentiality, integrity, availability and resilience, the ability to restore access after an incident, and a process for testing and evaluating effectiveness. The DPA should translate these into concrete controls, such as encryption at rest and in transit, role-based access, patch management, backup testing and incident response. It should also say who is responsible for what. A generic promise to apply reasonable security is hard to audit."
  - q: "Should a DPA require encryption?"
    a: "Encryption is not mandated for every processing activity, but Article 32 names it as a measure to consider, and it is expected for data in transit and at rest in most SaaS deals. The DPA should specify the standard, who manages keys, whether customer-managed keys are available, and how encryption applies to backups and exports. It should also cover devices and removable media used by support staff. Where encryption is impractical, document the alternative controls and the residual risk. A clause that simply says data is encrypted without stating the method, scope or key ownership gives the controller little to rely on during an audit."
  - q: "What access controls belong in a DPA?"
    a: "The DPA should require least-privilege access, unique accounts, strong authentication and prompt removal of access when staff leave or change roles. It should describe role-based permissions, segregation of duties for sensitive operations, and controls over privileged administrator accounts, including multi-factor authentication and session logging. Access to customer data should be limited to staff who need it, with approval records. The clause should also cover how the processor handles access requests from the controller and how it reviews permissions periodically. Access control is one of the most practical areas to make measurable, because the controller can ask for evidence rather than assurances."
  - q: "How do audit rights fit into DPA security obligations?"
    a: "Article 28 requires the processor to allow audits, including inspections, by the controller or another auditor it mandates, and to contribute to them. Article 32 requires a process for regularly testing and evaluating the effectiveness of security measures. In practice, DPAs often combine remote questionnaires, evidence requests, penetration-test summaries and on-site visits, with reasonable notice and confidentiality limits. Audit rights should not be so broad that they disrupt operations or expose other customers' data. If the processor holds a recognised certification, the DPA can reference the report while still preserving a right to audit when a serious incident occurs."
datePublished: 2026-12-04
dateModified: 2026-12-04
authorName: "DPA Generator Team"
prefill:
  - { key: "template", value: "standard" }
  - { key: "region", value: "eu" }
  - { key: "company_type", value: "saas" }
prefillPath: "/calc/standard/eu/saas"
sources:
  - label: "EUR-Lex — GDPR"
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    scope: "Article 32 security of processing"
    updated: "2026-12-04"
    version: "Template version 2026-11"
noindex: false
---

Article 32 does not provide a checklist; it asks for appropriate technical and organisational measures. A DPA turns that open standard into commitments a customer can verify. This page covers encryption, access control, logging and audit rights, and where the boundaries lie. Not legal advice; have counsel review before signature.
