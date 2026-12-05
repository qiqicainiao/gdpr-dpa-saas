---
title: "Is a DPA Required for SaaS? When GDPR Article 28 Applies"
description: "Most B2B SaaS companies need a data processing agreement when they handle customer personal data. See when Article 28 applies and what to include."
slug: "is-a-dpa-required-for-saas"
category: "faq"
tags: ["gdpr", "saas", "article 28"]
related: ["gdpr-dpa-template-uk", "gdpr-subprocessor-clause"]
jsonLdType: "FAQPage"
pageType: "faq"
datePublished: 2026-12-03
dateModified: 2026-12-03
authorName: "SaaS DPA Lab"
intentLevel: "A"
prefill:
  - { key: "template", value: "gdpr" }
  - { key: "company_type", value: "saas" }
prefillPath: "/calc/gdpr/_/saas"
sources:
  - label: "EUR-Lex — Regulation (EU) 2016/679, Article 28"
    url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    scope: "processor obligations"
    updated: "2026-12-03"
    version: "Template version 2026-11"
noindex: false
---

Yes, most B2B SaaS companies need a data processing agreement (DPA) when they process personal data on behalf of customers. Under GDPR Article 28, the customer is the controller and the SaaS vendor is the processor, and the processor may only act on documented instructions.

## When does Article 28 apply to SaaS?

| Scenario | DPA needed? | Why |
|---|---|---|
| B2B SaaS storing customer end-user data | Yes | Vendor is a processor |
| Internal tool with no customer data | Usually no | No processing on behalf of another controller |
| Analytics vendor embedded in a customer product | Yes | Processor, and likely subprocessor |
| Vendor only handling fully anonymous data | Usually no | Anonymous data is outside GDPR scope |
| Vendor using customer data for its own marketing | Usually yes, and as a controller | Vendor decides the purpose, so a controller-to-controller arrangement may apply |

> Source: [EUR-Lex — Regulation (EU) 2016/679, Article 28](https://eur-lex.europa.eu/eli/reg/2016/679/oj) · Scope: processor obligations · Updated: 2026-12-03 · Version: Template version 2026-11

## What must the DPA contain?

Article 28(3) requires the subject matter, duration, nature and purpose of processing, the type of personal data and categories of data subjects, plus the processor's obligations: confidentiality, security, subprocessor rules, assistance with data subject rights, breach notification, deletion or return of data, and audit cooperation.

## How do you decide whether your product needs one?

Work through the same questions for each product and each customer segment. The answer follows the facts, not the label on the contract.

1. **Does the product touch personal data?** If it stores, reads or transmits data that identifies a customer's users, start from "yes".
2. **Whose purposes govern the processing?** If the vendor only follows the customer's documented instructions, it is a processor. If it decides the purpose, it is a controller and a different agreement applies.
3. **Is the data truly anonymous?** Pseudonymised data, such as user IDs that can be re-linked, is still personal data. Only irreversibly anonymous data drops out of scope.
4. **Is there a subprocessor chain?** Any downstream vendor that touches the data needs flow-down obligations, which belong in the DPA.

## When is a DPA not required?

The exemption is narrow. A product that handles no personal data, such as a pure calculator that never stores input, falls outside Article 28. Handling only aggregated figures that cannot be linked back to a person is also outside scope. Be careful with "anonymised" exports that keep a stable identifier; in practice these are pseudonymised and remain personal data. Processing employee data still needs documentation, even if the customer-facing DPA is not the right instrument. Where the facts are borderline, check with counsel before deciding that no agreement is needed.

## Does a DPA need to be signed?

Yes. The agreement must be a binding contract, and many controllers require a signed copy for their vendor file. A web page that says “we are GDPR compliant” is not a substitute for a signed DPA.

## Who signs for each side?

The controller signs through an authorised representative, often legal, procurement or a founder at a small company. The processor signs through an authorised signatory. Keep the signatory name and date in the vendor file, because procurement and auditors ask for them.

## What are the most common mistakes?

- **Treating a privacy policy as a DPA.** A public policy describes processing; it does not create the Article 28 contract.
- **Naming the wrong entity.** The signatory must be the legal entity that actually provides the service, not a trading name or a parent brand.
- **Leaving the security annex blank.** The technical and organisational measures are part of the agreement, not a placeholder.
- **Ignoring the subprocessor chain.** A DPA with no flow-down lets the vendor's own providers operate outside the agreed terms.
- **Assuming the customer's location settles it.** GDPR can apply to a non-EU vendor that offers services to people in the EU.

## Common questions

### Is a DPA required if the customer is in the US?

If the customer offers goods or services to people in the EU, GDPR can apply regardless of where the company is based. Many US controllers therefore ask for a GDPR-style DPA even when their local law does not require one.

### Can a SaaS vendor use its own standard DPA?

Yes. Most vendors publish a standard DPA and attach it to the master services agreement, as long as it meets Article 28(3) and the controller can review it.

### Does the DPA cover subprocessors?

It must. The DPA should list authorised subprocessors, require notice before changes, and impose equivalent obligations downstream.

### Is a DPA needed before a free trial?

If the trial processes real customer personal data, treat it as live processing and put the DPA in place first. A trial that uses only synthetic demo data is usually outside scope.

---

Last updated: 2026-12-03
