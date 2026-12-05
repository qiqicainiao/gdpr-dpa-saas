---
title: "Can a DPA Be Signed Electronically?"
description: "How electronic signatures work for GDPR DPAs, what audit trail to keep, and what to do when a counterparty demands wet ink or a qualified signature."
slug: "can-a-dpa-be-signed-electronically"
category: "process"
tags: ["dpa", "e-signature", "audit-trail", "saas"]
related: ["is-a-dpa-required-for-saas", "gdpr-dpa-template-uk"]
questions:
  - q: "Does GDPR require a wet-ink signature for a DPA?"
    a: "No. Article 28(9) requires the contract in writing, including in electronic form, so GDPR itself does not demand paper or a handwritten signature. What matters is that the agreement is binding and that you can show the signer had authority. Electronic signature laws in the relevant jurisdiction determine whether a given method is enforceable, and some counterparties apply stricter internal rules. A clickwrap acceptance may be enough for a low-risk standard DPA, but a negotiated enterprise agreement usually calls for a named signatory and a stronger evidentiary record."
  - q: "What audit trail should an electronic DPA signature leave?"
    a: "A useful record shows who signed, how identity was checked, when each signature occurred, and which document version was signed. Collect signer name and email, authentication method, timestamps with timezone, IP address where available, a document hash, and the provider's completion certificate. Store the final PDF and the metadata together, with access controls and backups. The trail should let a customer's procurement or an auditor reconstruct the signing without asking you to explain it. If the provider cannot export this evidence, treat that as a gap and use a method that can."
  - q: "What if the counterparty insists on wet ink or a qualified signature?"
    a: "First ask what their policy actually requires and whether it is a hard rule or a preference. Offer a provider that supports advanced or qualified electronic signatures if the governing law or sector rules point that way. If they still require wet ink, print, sign, scan, and courier the original while keeping a complete electronic record. Do not let a signature-format dispute delay processing that is already live; put interim contractual terms and security measures in place. Confirm the signatory's authority and the correct legal entity before sending anything."
  - q: "How should we store electronically signed DPAs?"
    a: "Keep the executed DPA, annexes, signature certificate, and any side letters in one controlled repository linked to the customer and vendor record. Restrict access, retain versions, and back up the evidence. Set a retention period that covers the contract term plus the period your counsel or applicable law requires, and make sure the file survives staff changes and provider migrations. Record where the original sits and who can retrieve it. During renewal or audit, produce the signed version and the audit trail together, not a scanned summary that loses the metadata."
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
    scope: "Article 28(9) written form, including electronic form"
    updated: "2026-12-04"
    version: "Template version 2026-11"
noindex: false
---

Electronic signature questions usually mix three issues: whether the contract is valid, whether you can prove who signed, and whether the counterparty will accept the method. GDPR Article 28 requires a written contract and expressly allows electronic form, but it does not set technical standards. Validity and acceptance depend on applicable e-signature law, signer authority, and the customer's procurement policy.

Not legal advice; have counsel review before signature.
