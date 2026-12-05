---
title: "What Is a DPA? Data Processing Agreement Explained"
description: "A DPA is the Article 28 contract between a controller and a processor. Learn what it covers, who it binds and what it must contain."
slug: "what-is-a-dpa"
category: "basics"
tags: ["dpa", "gdpr", "article 28"]
related: ["is-a-dpa-required-for-saas", "gdpr-dpa-template-uk"]
questions:
  - q: "What is a data processing agreement?"
    a: "A data processing agreement (DPA) is a written contract between a controller and a processor that governs how personal data is handled on the controller's behalf. Under GDPR Article 28, it sets out the subject matter, duration, nature and purpose of processing, the categories of data and data subjects, and the processor's obligations. It is not a public privacy notice; it is a binding document between two organisations. In SaaS deals it normally sits alongside or inside the master services agreement and includes security measures, subprocessor rules and breach-notification duties. The DPA should reflect the actual processing, not a generic template."
  - q: "Who is the controller and who is the processor?"
    a: "The controller decides why and how personal data is processed, for example a business that uses a SaaS platform to manage its own customers. The processor handles that data only on the controller's documented instructions, such as the SaaS vendor hosting records. Article 4 defines both roles, and Article 28 requires a contract whenever a processor acts for a controller. One organisation can be a controller for some data and a processor for other data, so the agreement should describe each service precisely. If the vendor starts deciding the purpose of processing, it may become a controller and need a different arrangement."
  - q: "What must a DPA include under Article 28?"
    a: "Article 28(3) lists the minimum content: the subject matter, duration, nature and purpose of processing, the type of personal data, the categories of data subjects, and the controller's instructions. It also requires the processor to ensure confidentiality, implement appropriate security under Article 32, follow subprocessor rules, assist with data subject rights, notify the controller of breaches, delete or return data at the end of the service, and make information available for audits. A DPA that omits these items may not satisfy Article 28. The details belong in the agreement and its security annex, not in a marketing page."
  - q: "Does a DPA cover subprocessors?"
    a: "It should. Under Article 28(2) and 28(4), a processor may not engage another processor without the controller's prior authorisation, and any subprocessor must be bound by data-protection obligations equivalent to those in the main DPA. The agreement usually lists authorised subprocessors, sets a notice period for changes, and gives the controller a right to object. If a subprocessor fails, the original processor remains responsible to the controller. Leaving the subprocessor chain unaddressed is a common gap, especially for hosting, analytics and support providers. Review the list periodically and update the DPA when vendors change."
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

A data processing agreement (DPA) is the contract that lets one organisation process personal data for another. In GDPR terms it connects a controller with a processor and gives Article 28 its practical effect. This guide explains what a DPA is, which roles it links, and what it must contain. Not legal advice; have counsel review before signature.
