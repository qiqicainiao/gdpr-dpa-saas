---
title: "DPA for Healthcare SaaS: Where GDPR and HIPAA Meet"
description: "Healthcare SaaS can face GDPR and HIPAA at once. See where PHI ends, how a BAA differs from a DPA, and how to run both tracks in one vendor agreement."
slug: "dpa-for-healthcare"
category: "guide"
tags: ["healthcare", "dpa", "hipaa"]
related: ["is-a-dpa-required-for-saas", "gdpr-subprocessor-clause", "saas-dpa-for-fintech", "iso27001-dpa-for-enterprise"]
jsonLdType: "Article"
pageType: "guide"
datePublished: 2026-12-04
dateModified: 2026-12-04
authorName: "SaaS DPA Lab"
intentLevel: "B"
prefill:
  - { key: "template", value: "gdpr" }
  - { key: "company_type", value: "healthcare" }
prefillPath: "/calc/gdpr/_/healthcare"
sources:
  - label: "HHS — HIPAA for Professionals"
    url: "https://www.hhs.gov/hipaa/"
    scope: "HIPAA scope, business associates and breach notification"
    updated: "2026-12-04"
    version: "Guide version 2026-12"
  - label: "EUR-Lex — Regulation (EU) 2016/679"
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    scope: "GDPR controller and processor duties, Article 28 and Article 32"
    updated: "2026-12-04"
    version: "Guide version 2026-12"
noindex: false
---

Healthcare SaaS often runs two compliance tracks at once: the GDPR for personal data of people in the EU, and HIPAA for protected health information handled by US covered entities. A data processing agreement covers the GDPR side, while a business associate agreement covers the HIPAA side. The two documents overlap but are not interchangeable, and the boundary between PHI and ordinary personal data decides which one governs.

## Where does PHI end and personal data begin?

The two regimes answer different questions. HIPAA asks whether information is individually identifiable health information created or received by a covered entity or business associate. The GDPR asks whether information relates to an identified or identifiable person, wherever that person is in the EU, and treats health data as a special category with additional conditions. A record can be personal data under the GDPR without ever being PHI under HIPAA, and a US hospital record can be PHI without triggering the GDPR.

| Data in a healthcare product | PHI under HIPAA? | GDPR personal data? | What the contract needs |
|---|---|---|---|
| US patient record in an EHR integration | Generally yes | Only if an EU person is identifiable and the GDPR applies | BAA, plus a DPA where EU data is in scope |
| EU clinic appointment with name, date and reason | Not PHI | Yes, and health data | Article 28 DPA with a special-category condition |
| Free-text symptom notes linked to a user account | Usually yes in a US care setting | Yes | BAA and DPA, with a strict purpose limit |
| Aggregated appointment volumes by month | Generally no, if not individually identifiable | Usually no, if truly anonymous | Retention and re-identification clause |
| Pseudonymised research extract with study keys | Depends on the de-identification method | Still personal data | DPA plus a research-purpose annex |

> Source: [HHS — HIPAA for Professionals](https://www.hhs.gov/hipaa/) · Scope: PHI definition and business associate relationships · Updated: 2026-12-04 · Version: Guide version 2026-12

The practical lesson is to tag each dataset by regime rather than by product. A telehealth app may hold EU appointment data and US clinical notes in the same database, with different contractual obligations for each. A one-line description of "health data" hides that split and makes both agreements unenforceable.

## How do the two regimes differ in practice?

The table compares the obligations that most often collide. It is a working summary, not a substitute for the statutory text or advice on a specific deal.

| Topic | GDPR track | HIPAA track |
|---|---|---|
| Who is regulated | Controllers and processors handling EU personal data | Covered entities and their business associates |
| Protected data | Personal data, with health data as a special category | Protected health information in electronic or other form |
| Contract instrument | Article 28 data processing agreement | Business associate agreement |
| Main regulator | EU and EEA supervisory authorities | HHS Office for Civil Rights |
| Breach timing | Controller notifies the supervisory authority within 72 hours of awareness; processor notifies the controller without undue delay | Individuals notified without unreasonable delay and no later than 60 days after discovery |
| Transfers | Adequacy decision or safeguards such as standard contractual clauses, plus a transfer assessment | No equivalent transfer mechanism; the BAA governs the relationship |
| Individual rights | Access, rectification, erasure, restriction and portability | Access, amendment and an accounting of disclosures |

> Source: [EUR-Lex — Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj) · Scope: processor notification, transfers and data subject rights · Updated: 2026-12-04 · Version: Guide version 2026-12

The timelines are the clearest operational difference. A vendor incident team that only rehearses the 72-hour GDPR path will miss the HIPAA notification work, and a team that only rehearses the HIPAA path will miss the controller's 72-hour deadline. Write both into the incident annex with named owners.

## How do a BAA and a DPA fit together in one deal?

Keep them as two documents with two scopes, even when one customer signs both. The BAA covers PHI and HIPAA duties; the DPA covers personal data and GDPR duties. Merging them into a single "health data agreement" looks tidy but usually produces a conflict rule that nobody can apply when a US hospital and an EU clinic are both customers of the same platform.

Use an order-of-precedence clause that sends HIPAA questions to the BAA and GDPR questions to the DPA, and handle the overlap explicitly. If the same dataset is both PHI and EU personal data, the stricter obligation for that topic should control, with a short list of topics where the parties have chosen otherwise. Flow-down is another overlap: a subprocessor that touches PHI needs BAA terms, and the same subprocessor needs DPA terms if it touches EU data. One vendor can require both, so the onboarding checklist should ask which regime applies before the contract is issued.

## Does HIPAA replace the GDPR?

No. HIPAA is US federal health privacy law tied to covered entities and business associates; the GDPR is EU law tied to the processing of EU personal data. A US healthcare vendor with EU customers can be a business associate for one customer and a processor for another, and the same product can be in scope for both. Neither regime gives a safe harbour for the other, so a vendor that is "HIPAA compliant" should not assume it meets Article 28, and a vendor with a polished DPA should not assume it meets the BAA requirements.

The reverse is also true. A BAA does not satisfy the GDPR's processor duties, does not authorise transfers out of the EEA and does not create data subject rights. Treat each regime as a separate workstream with its own owner, evidence and review cycle.

## What operational steps keep both tracks aligned?

1. **Classify each dataset before contracting.** Mark it as PHI, EU personal data, both or neither, and record the basis for the decision.
2. **Assign the instrument per customer.** A US covered entity gets a BAA; an EU controller gets a DPA; a customer that is both gets both, with a precedence clause.
3. **Align the security annex.** Use one control set, then add the regime-specific items: the HIPAA security rule safeguards for PHI, and the Article 32 measures for EU data.
4. **Test both notification paths.** Rehearse the 72-hour controller notification and the 60-day individual notification, including who drafts each notice.
5. **Review subprocessors against both scopes.** A new vendor that touches PHI needs BAA flow-down even if it never sees EU data.
6. **Re-check after product changes.** A new analytics feature can turn appointment metadata into identifiable health data, which changes the contract.

## Common questions

### Can a healthcare SaaS vendor sign a BAA and a DPA with the same customer?

Yes. Where a customer is both a US covered entity and an EU controller, two instruments with clear scopes are cleaner than one merged document. Add a precedence clause so reviewers know which terms win on each topic.

### Is a HIPAA authorisation the same as a GDPR consent?

No. A HIPAA authorisation permits a specific use or disclosure of PHI, while GDPR consent is one possible legal basis for processing personal data and must meet its own conditions. Do not use one as a substitute for the other.

### Does a BAA need to list subprocessors?

HIPAA expects business associate agreements to flow down to subcontractors that create, receive, maintain or transmit PHI. A named list is good practice even where the regulation does not prescribe one, because the customer will ask for it during diligence.

### What if the customer is unsure whether its data is PHI?

Ask the customer to decide as the covered entity, and record the answer in the contract file. A vendor should not classify the customer's data for it; instead, offer a short questionnaire and keep the response as evidence.

---

This guide is general information, not legal advice; check with counsel before relying on it for a specific healthcare deal.

Last updated: 2026-12-04
