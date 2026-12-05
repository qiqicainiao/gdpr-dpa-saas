---
title: "GDPR DPA vs Data Processing Agreement: Same Thing?"
description: "DPA is used for both a data processing agreement and a data protection authority. This comparison separates DPA, Article 28 contract, SCCs and a DPIA."
slug: "gdpr-dpa-vs-data-processing-agreement"
category: "comparison"
tags: ["gdpr", "dpa", "comparison"]
related: ["gdpr-data-breach-notification-clause", "dpa-liquidated-damages-clause", "gdpr-dpa-template-uk", "gdpr-subprocessor-clause"]
jsonLdType: "Article"
pageType: "comparison"
datePublished: 2026-12-04
dateModified: 2026-12-04
authorName: "SaaS DPA Lab"
intentLevel: "C"
prefill:
  - { key: "template", value: "gdpr" }
  - { key: "region", value: "eu" }
prefillPath: "/calc/gdpr/eu"
sources:
  - label: "EUR-Lex — Regulation (EU) 2016/679"
    url: "https://eur-lex.europa.eu/"
    scope: "Articles 28, 35 and 46 instruments"
    updated: "2026-12-04"
    version: "Template version 2026-12"
  - label: "EDPB — guidance index"
    url: "https://www.edpb.europa.eu/"
    scope: "terminology and instrument guidance"
    updated: "2026-12-04"
    version: "Template version 2026-12"
noindex: false
---

A DPA is used to mean two different things in GDPR work: a data processing agreement, and a data protection authority. This comparison separates the contract from the regulator, then places it next to standard contractual clauses and a data protection impact assessment so you can tell which document a task actually needs.

## Is a GDPR DPA the same as a data processing agreement?

Yes. In GDPR practice, "DPA" almost always means data processing agreement: the Article 28 contract between a controller and a processor. The confusion comes from the same three letters also standing for data protection authority, the regulator that supervises GDPR compliance, such as the ICO in the UK or a national authority in an EU member state. Both readings are common, and the surrounding sentence usually tells you which one is meant: a document you sign is the agreement, an organisation that investigates is the authority.

The Article 28 version is not a separate instrument. It is the processing agreement that Article 28 requires whenever a processor handles personal data for a controller. It must cover the subject matter, duration, nature and purpose of processing, the data types and data subjects, and the processor's duties on confidentiality, security, subprocessors, assistance, breach notice, deletion and audit.

## How is an Article 28 DPA different from the SCCs?

They solve different problems and often sit in the same contract pack.

| Document | What it is | Legal basis | When it is needed |
|---|---|---|---|
| Data processing agreement | Controller-processor contract | GDPR Article 28 | Any processing on a controller's behalf |
| SCCs | Standard contractual clauses for transfers | GDPR Article 46 | Personal data leaving the EEA for a country without an adequacy decision |
| DPIA | Risk assessment of a processing operation | GDPR Article 35 | High-risk processing, such as large-scale profiling |
| Privacy notice | Public information to data subjects | GDPR Articles 13 and 14 | Always, for the controller's own processing |
| Data protection authority | Supervisory body | GDPR Chapter VI | Not a document at all |

> Source: [EUR-Lex — Regulation (EU) 2016/679](https://eur-lex.europa.eu/) · Scope: Articles 28, 35 and 46 instruments · Updated: 2026-12-04 · Version: Template version 2026-12

An Article 28 DPA governs how the processor acts. The SCCs govern whether a transfer is lawful. A DPA with a US vendor can be perfect and the transfer still unlawful without SCCs or another transfer tool, and SCCs without a DPA leave the processing duties under-specified.

## Where does a DPIA fit?

A DPIA is a controller-side assessment, not a contract. Article 35 requires one before processing that is likely to result in a high risk to rights and freedoms, such as large-scale monitoring or processing sensitive data. The DPA is an input to the DPIA, because the assessment looks at the safeguards the processor offers, but signing a DPA does not replace the assessment.

## Which document do you need for which job?

- **Onboarding a SaaS vendor that touches customer data:** Article 28 DPA, plus a security annex.
- **Sending data to a support team outside the EEA:** a transfer tool, usually SCCs, added to the DPA.
- **Launching a feature that profiles users at scale:** a DPIA before launch.
- **Publishing what you do with data:** a privacy notice, separate from all of the above.
- **Answering a regulator's questions:** the authority, not a document of yours.

## Common questions

### Does DPA mean data protection authority in GDPR?

Sometimes. The regulation refers to a supervisory authority rather than a DPA, but practitioners still use DPA for the regulator. Read the sentence: if it investigates or fines, it is the authority.

### Can one document be both a DPA and an SCC?

No. They are different instruments with different legal bases, although they are often combined in one contract pack with schedules. Keep the roles separate so a reviewer can see which clause does which job.

### Is a DPIA part of the DPA?

No. The DPIA is the controller's risk assessment; the DPA is the processor contract. The DPA may be referenced in the DPIA as evidence of safeguards.

### Should the DPA and the privacy notice say the same things?

They overlap but are not interchangeable. The privacy notice explains processing to data subjects; the DPA sets the processor's duties. Keep the wording consistent, but do not treat one as a substitute for the other.

---

Last updated: 2026-12-04

This article is general information, not legal advice; check with counsel before relying on it for a specific contract.
