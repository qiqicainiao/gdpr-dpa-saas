---
title: "GDPR Subprocessor Clause: What the DPA Must Say"
description: "A subprocessor clause needs prior authorisation, notice of changes, flow-down obligations and a right to object. See the wording a DPA should include."
slug: "gdpr-subprocessor-clause"
category: "guide"
tags: ["gdpr", "subprocessor", "dpa"]
related: ["is-a-dpa-required-for-saas", "gdpr-dpa-template-uk"]
jsonLdType: "Article"
pageType: "guide"
datePublished: 2026-12-03
dateModified: 2026-12-03
authorName: "SaaS DPA Lab"
intentLevel: "B"
prefill:
  - { key: "template", value: "gdpr" }
  - { key: "company_type", value: "saas" }
prefillPath: "/calc/gdpr/_/saas"
sources:
  - label: "EUR-Lex — Regulation (EU) 2016/679, Article 28"
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    scope: "subprocessor authorisation and flow-down"
    updated: "2026-12-03"
    version: "Template version 2026-11"
noindex: false
---

A GDPR subprocessor clause must require the controller's prior authorisation, give advance notice of intended changes, impose the same data protection obligations on the subprocessor, and give the controller a right to object. Article 28(2) and 28(4) set those requirements, and the processor stays liable for every subprocessor it appoints.

Enforcement practice varies by member state and by the controller's sector, and this page is not legal advice: verify the clause with counsel before it is signed.

## Which elements must the clause include?

The clause is not a single sentence. Article 28 splits the duty into authorisation, notice, flow-down and liability, and a DPA that covers only one of them leaves a gap that auditors and procurement teams will find. The table below maps each element to the drafting it should actually produce.

| Element | Required? | What the clause should say |
|---|---|---|
| Prior written authorisation | Yes, Article 28(2) | General or specific authorisation, recorded in writing |
| Notice of intended changes | Yes, Article 28(2) | Advance notice of any addition or replacement |
| Right to object | Yes, Article 28(2) | A stated window and a workable remedy |
| Flow-down obligations | Yes, Article 28(4) | The same data protection duties as the main DPA |
| Liability to the controller | Yes, Article 28(4) | Processor remains fully liable for the subprocessor |
| Current subprocessor list | Recommended | A named list, or a public URL referenced in the DPA |
| Data location | Good practice | Where the subprocessor stores or accesses the data |

> Source: [EUR-Lex — Regulation (EU) 2016/679, Article 28](https://eur-lex.europa.eu/eli/reg/2016/679/oj) · Scope: subprocessor authorisation and flow-down · Updated: 2026-12-03 · Version: Template version 2026-11

## What are the four steps before adding a subprocessor?

A repeatable process prevents most disputes. Run the same four checks each time a new vendor is proposed.

1. **Classify the service.** Does it receive, store or merely route personal data? A service that never touches personal data falls outside the clause. A support tool that reads customer tickets does not.
2. **Confirm the authorisation type.** If the DPA uses general authorisation, the notice and objection steps are mandatory. If it uses specific authorisation, the subprocessor must already be named before any data is transferred.
3. **Run the notice and objection window.** Send the notice, record the date, and keep evidence that the controller had a real chance to respond before the change went live.
4. **Update the list and the security annex.** The public list and the security schedule are part of the deliverable, not an afterthought. A stale list is one of the most common audit findings.

## General vs specific authorisation

General written authorisation lets the processor engage subprocessors but requires notice and an objection right. Specific authorisation names each subprocessor in advance and is slower to operate when infrastructure changes. Most SaaS vendors use general authorisation plus a public subprocessor list, because it keeps the contract workable while still giving the controller visibility and a veto. The choice is commercial, but the DPA must say which model applies; silence in the contract is not general authorisation.

## What happens if the controller objects?

The clause should give the controller a defined objection window, commonly 30 days, and a remedy if the objection stands. A workable remedy is narrow: the processor either does not engage the subprocessor, or the controller may terminate the affected service without penalty. Some DPAs also let the processor propose an alternative subprocessor. Without one of these options the objection right is decorative, and a regulator or auditor can treat it as failing to provide an effective safeguard.

## Does the processor stay liable?

Yes. Article 28(4) says the processor remains fully liable to the controller for the subprocessor's performance. Put that sentence in the subprocessor clause itself, not only in the general liability section, because the two are read together and a reviewer should not have to reconstruct the rule. The liability survives even where the subprocessor is a large, well-known provider with its own DPA; the processor's contract with that provider does not transfer the controller's claim.

## What are the most common drafting mistakes?

- **Silent engagement.** The DPA says the processor "may use subprocessors" and stops there, so there is no notice and no objection right.
- **Empty flow-down.** The clause says obligations are "equivalent" without listing them, which makes the test unenforceable.
- **Objection without remedy.** The controller can object, but nothing happens if the objection stands.
- **Stale list.** The public page is outdated, so customers cannot see who actually processes their data.
- **Contractor blind spot.** Individual contractors are treated as staff even though they handle customer personal data.

## Worked example: adding an email provider

A SaaS vendor with general authorisation wants to add an EU-based email delivery provider. It publishes a 30-day notice, states the provider's role and data location, and updates its public list on the same day. One customer objects because the provider stores message content outside its approved region. The vendor keeps the existing provider for that customer and records the exception in the security annex. Because the DPA promised a remedy, the objection is handled without terminating the whole contract.

## Common questions

### Can the subprocessor list be a web page?

Yes, if the DPA says where the list lives and commits to updating it. The page must be accessible to the customer and should show the subprocessor's role and location.

### Does hiring a contractor count as a subprocessor?

Usually yes, if the contractor processes personal data on the processor's behalf. Employment status does not change the GDPR analysis; the question is whether they handle customer personal data.

### How much notice is reasonable for a new subprocessor?

Thirty days is common in B2B SaaS. The key is that the notice period is stated and that the controller has a real chance to object before data is transferred.

### Can a subprocessor be added without telling the customer?

Only under specific authorisation, where the subprocessor was already named and approved. Under general authorisation, notice is part of the permission itself, so a quiet addition breaches the DPA.

---

Last updated: 2026-12-03
