---
title: "When Is a DPA Required? GDPR Triggers for SaaS"
description: "A DPA is required when a vendor processes personal data for a customer. See common SaaS triggers, cross-border scenarios and narrow exceptions."
slug: "when-is-a-dpa-required"
category: "legal"
tags: ["dpa", "gdpr", "saas", "article 28"]
related: ["is-a-dpa-required-for-saas", "gdpr-dpa-template-uk"]
questions:
  - q: "When is a DPA legally required?"
    a: "A DPA is required whenever one organisation processes personal data on behalf of another and GDPR applies. Article 28(1) says the controller must use only processors that offer sufficient guarantees, and it requires a written contract. Typical triggers include a SaaS vendor hosting customer data, a payroll or support provider, or an agency running campaigns with the client's contacts. The obligation follows the processing, not the contract's title. If a service handles identifiable data about the controller's customers or employees, assume a DPA is needed unless counsel confirms the data is genuinely anonymous."
  - q: "Does a SaaS company need a DPA for every customer?"
    a: "Not necessarily, but most B2B customers will expect one. A DPA is needed where the SaaS product processes the customer's personal data. If the product only handles a customer's own internal files with no personal data, or processes fully anonymous data, Article 28 may not apply. In practice, enterprise and public-sector buyers usually require a signed DPA before onboarding, and procurement teams treat it as a standard vendor document. Offering a standard DPA with clear annexes speeds up deals. Review edge cases, such as aggregated analytics or trial data, against the facts rather than a blanket label."
  - q: "What if the controller is outside the EU?"
    a: "GDPR can still apply. Article 3 extends the regulation to organisations outside the EU that offer goods or services to people in the EU or monitor their behaviour. A US or UK controller using an EU-facing SaaS product may therefore need a GDPR-style DPA, and many choose one voluntarily to satisfy customers. Even where GDPR does not apply, other laws such as the UK GDPR or California's CCPA may impose similar contract terms. Check the law of each market where data subjects are located, because the applicable regime follows the people, not only the company's headquarters."
  - q: "What are the exceptions to the DPA requirement?"
    a: "The exceptions are narrow. Article 28 does not apply where a service handles no personal data, such as a calculator that never stores input, or where data has been irreversibly anonymised so that no individual can be identified. A vendor that decides its own purposes is a controller, so a controller-to-controller agreement applies instead of an Article 28 DPA. Employee data may call for internal policies and, in some cases, different contracts. There is generally no exemption merely because processing is short, cheap or performed during a free trial that uses real data. Where the facts are borderline, document the reasoning and ask counsel."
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

A data processing agreement is triggered by facts, not by the label on a contract. Whenever a vendor handles identifiable information for a customer, Article 28 usually applies, and the exceptions are narrow. This page explains the common SaaS triggers, cross-border scenarios and when no DPA is needed. Not legal advice; have counsel review before signature.
