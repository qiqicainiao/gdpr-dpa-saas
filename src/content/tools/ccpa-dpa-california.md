---
title: "CCPA Service Provider Contract vs a GDPR DPA"
description: "CCPA and CPRA require specific service provider contract terms that differ from an Article 28 DPA. Compare the clauses and see what to add."
slug: "ccpa-dpa-california"
category: "guide"
tags: ["ccpa", "california", "dpa"]
related: ["is-a-dpa-required-for-saas", "gdpr-dpa-france", "gdpr-subprocessor-clause"]
jsonLdType: "Article"
pageType: "guide"
datePublished: 2026-12-04
dateModified: 2026-12-04
authorName: "SaaS DPA Lab"
intentLevel: "B"
prefill:
  - { key: "template", value: "ccpa" }
  - { key: "region", value: "california" }
  - { key: "company_type", value: "saas" }
prefillPath: "/calc/ccpa/california/saas"
sources:
  - label: "California Attorney General — CCPA"
    url: "https://oag.ca.gov/privacy/ccpa"
    scope: "California Consumer Privacy Act framework"
    updated: "2026-12-04"
    version: "Guide version 2026-12"
  - label: "EUR-Lex — Regulation (EU) 2016/679"
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    scope: "Article 28 processor contract"
    updated: "2026-12-04"
    version: "Guide version 2026-12"
noindex: false
---

A CCPA service provider contract is not a GDPR data processing agreement. California law requires its own set of terms, built around banning sale and sharing and limiting use to the business purposes written in the contract, while Article 28 builds around documented instructions. Companies selling into both markets usually need both documents, not one blended template.

## Why is a CCPA contract not a GDPR DPA?

The two documents answer different questions. California asks whether a business has sold or shared personal information and whether the vendor is a service provider that uses it only for the business purposes stated in the contract. The GDPR asks whether a processor acts on documented instructions. A clause that satisfies one framework can be silent on the other, which is why procurement teams in both markets typically ask for two documents rather than a single merged template.

| Topic | CCPA/CPRA service provider contract | GDPR Article 28 DPA |
|---|---|---|
| Legal role | Service provider, contractor or third party | Processor |
| Statutory hook | Civil Code section 1798.100(d) | Article 28(3) |
| Sale and sharing | Must be prohibited in the contract | Not a GDPR concept |
| Purpose limit | Business purposes listed in the contract | Documented controller instructions |
| Subcontractors | Written contract with flow-down terms | Prior authorisation, notice, objection right |
| Consumer requests | Assist the business | Assist the controller |
| Breach notice | Notify the business | Notify the controller without undue delay |
| End of contract | Delete or return as agreed | Delete or return at the controller's choice |
| International transfers | Outside the CCPA framework | Chapter V mechanism required |
| Regulator | California Privacy Protection Agency and Attorney General | Lead supervisory authority |

> Source: [California Attorney General — CCPA](https://oag.ca.gov/privacy/ccpa) · Scope: California Consumer Privacy Act framework · Updated: 2026-12-04 · Version: Guide version 2026-12

## What terms must the California contract contain?

State the provider's limited role in the contract, prohibit selling or sharing the personal information, and prohibit retaining, using or disclosing it for any purpose other than the business purposes the contract sets out. Add the ban on use outside the direct business relationship, a requirement to comply with the CCPA, and a right for the business to take reasonable steps to stop unauthorised use. Require the provider to notify the business before engaging a subcontractor and to bind that subcontractor in writing. Require help with consumer requests and with the business's own compliance evidence. Under the CPRA, say clearly that the provider is not a third party for the data it receives. Keep the signed copy, because the statute expects a written contract and the business needs the paper trail.

## Where do the two regimes overlap?

The shared core is real: a written contract, purpose limitation, confidentiality, security, help with individual rights, and flow-down to subcontractors. That overlap lets a vendor hold one negotiating position while attaching two schedules. The differences are sharper than the overlap. GDPR adds transfer mechanisms, prior authorisation with a notice and objection right, a controller notification clock, and delete-or-return at the controller's choice. CCPA adds the ban on sale and sharing, the direct business relationship limit, and a right for the business to audit or test compliance. A blended document tends to blur both sets of duties.

## Does a California contract need a transfer mechanism?

No. CCPA regulates the handling of California residents' personal information regardless of where the vendor stores it, and there is no Chapter V equivalent that attaches a transfer instrument. Location still matters in practice: a vendor that moves California data abroad must still meet its CCPA duties and its security promises, and a regulator may ask where the data sits. If the same customer also sends EU personal data, the transfer annex belongs in the GDPR DPA, not in the California contract.

## What about opt-out, sharing and the CPRA changes?

The CPRA added "sharing" alongside sale and created rights to correct data, limit the use of sensitive personal information and opt out of certain uses. For a service provider contract the operative point stays the restriction: the provider must not sell or share the data and must not use it for its own purposes. Keep the contract aligned with the business's public disclosures, because a business that tells consumers its vendors cannot sell their data needs a contract that says the same thing. A mismatch between the privacy notice and the contract is an easy finding for an auditor.

## How should the signed contract be documented?

Store the executed contract, the security schedule, the subcontractor list and any audit evidence in the vendor file. Note the effective date and the contract version, because both regimes expect the business to show the agreement it relies on. Keep a change log for amendments. A common failure is an updated privacy notice with no matching contract update, which leaves the business promising terms it never signed.

## Common questions

### Can one document serve as both a DPA and a service provider contract?

Some vendors use a combined data processing addendum with a California schedule. That can work if the schedule keeps the CCPA terms separate and explicit, but a single blended clause usually leaves one framework under-specified.

### Does CCPA require the vendor to notify its customer of a breach?

The contract should require the provider to notify the business, because the business carries the consumer notice duties. A contractual notice clause is not the same thing as the breach rules that apply to the business itself.

### Is a service provider automatically a processor under GDPR?

No. A vendor can be a service provider in California and a controller for some processing under the GDPR, depending on who decides the purpose. Check each service before applying the same label.

### Do consumers have rights against the service provider directly?

Generally the service provider acts for the business, so consumer requests go to the business. The contract should require the provider to assist within the timeframe the business needs.

---

Last updated: 2026-12-04

This page is general information, not legal advice; check with counsel before signing.
