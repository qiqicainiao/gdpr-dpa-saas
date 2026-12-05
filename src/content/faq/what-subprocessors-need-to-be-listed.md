---
title: "Which Subprocessors Must Be Listed in a DPA?"
description: "See which subprocessors belong in a DPA annex, how authorisation and change notice work, and what to do when an unlisted vendor is found."
slug: "what-subprocessors-need-to-be-listed"
category: "scope"
tags: ["dpa", "subprocessors", "article 28", "saas"]
related: ["is-a-dpa-required-for-saas", "gdpr-dpa-template-uk"]
questions:
  - q: "Which subprocessors must be listed in a DPA?"
    a: "List every processor that touches personal data covered by the agreement, including hosting, cloud storage, email delivery, analytics, customer support, monitoring, backup and payment providers. Subprocessors further down the chain also count, so a vendor's own vendor may need disclosure. Describe each entry with the entity name, the service and the location or region of processing, because customers use the list to assess transfer risk. Do not list tools that never see personal data, such as a code repository without customer records. Keep the list current and make it part of the DPA annex rather than a marketing page."
  - q: "Do all subprocessors need prior authorisation?"
    a: "Article 28 distinguishes general written authorisation from specific authorisation. With general authorisation, the controller approves a category of subprocessors and the processor must inform the controller of intended changes, giving a chance to object. With specific authorisation, the controller must approve each engagement individually. Many SaaS agreements use general authorisation plus a notice period, because asking for approval every time is impractical. Either model works if the DPA says clearly which one applies and how objections are handled. Silence about authorisation is a gap, not an implied permission."
  - q: "How much notice is required before changing a subprocessor?"
    a: "The GDPR does not fix a number, so the DPA must set one. Common practice is 30 days for general authorisation, with a shorter window for urgent security fixes and a longer one for regulated customers. Notice should identify the new subprocessor, the service, the data involved and the location, and should give the controller a real opportunity to object. If the controller objects, the agreement should say what happens, such as terminating the affected service or requiring an alternative. Vague promises to update a website are not notice. Define the channel, the recipient and the start date in the contract."
  - q: "What happens if an unlisted subprocessor is used?"
    a: "Using a subprocessor that the DPA does not authorise is a breach of Article 28, even if the vendor believes the tool is harmless. The processor remains responsible to the controller for the subprocessor's performance, so the controller may demand removal, suspend the affected processing or treat the matter as a contract breach. In practice, unlisted tools often appear through engineering teams adopting new services without review. Prevent this with a procurement gate, a maintained register and periodic reconciliation against actual vendors. If one is discovered, disclose it promptly, assess the data involved and update the DPA rather than hiding the gap."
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
    scope: "Article 28 processor obligations"
    updated: "2026-12-04"
    version: "Template version 2026-11"
noindex: false
---

A subprocessor list is often the weakest part of a DPA. Article 28 lets a processor engage another processor only with authorisation, and the DPA must explain how that authorisation works. This page covers which subprocessors to list, how consent and notice operate, and what to do when the list changes. Not legal advice; have counsel review before signature.
