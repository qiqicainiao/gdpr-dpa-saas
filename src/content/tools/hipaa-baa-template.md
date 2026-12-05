---
title: "HIPAA BAA Template: Required Elements and Clauses"
description: "A HIPAA BAA must cover permitted uses, safeguards, subcontractor flow-down, breach notice and return or destruction. See the required elements."
slug: "hipaa-baa-template"
category: "template"
tags: ["hipaa", "baa", "template"]
related: ["gdpr-dpa-template-uk", "is-a-dpa-required-for-saas", "ccpa-dpa-california"]
jsonLdType: "Article"
pageType: "guide"
datePublished: 2026-12-04
dateModified: 2026-12-04
authorName: "SaaS DPA Lab"
intentLevel: "B"
prefill:
  - { key: "template", value: "hipaa" }
  - { key: "region", value: "us" }
  - { key: "company_type", value: "healthcare" }
prefillPath: "/calc/hipaa/us/healthcare"
sources:
  - label: "HHS — Sample Business Associate Agreement Provisions"
    url: "https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html"
    scope: "BAA required provisions"
    updated: "2026-12-04"
    version: "Template version 2026-12"
noindex: false
---

A HIPAA business associate agreement is the contract a covered entity signs with a vendor that handles protected health information. It must describe permitted uses, require appropriate safeguards, cover subcontractors, set a breach notification duty, and say what happens to the data at the end. HHS publishes sample provisions rather than one mandatory form.

## What elements must the BAA include?

The BAA is shorter than a GDPR DPA but it has a fixed set of elements, and each one produces a clause the parties can actually test. HHS offers sample provisions as a starting point, so the job is to make those provisions concrete for the service being bought. The table maps each element to the clause it should produce and to the gap reviewers find most often.

| BAA element | What the clause should state | Common gap |
|---|---|---|
| Permitted uses | The purposes for which the associate may use or disclose PHI | A vague "as needed" formula |
| Safeguards | Administrative, physical and technical safeguards for electronic PHI | No reference to the Security Rule |
| Subcontractors | Written flow-down of the same restrictions | Oral assurances only |
| Breach notification | Report to the covered entity without unreasonable delay | No contact, timeline or content rules |
| Individual rights | Support access and amendment requests | GDPR language pasted in |
| Accounting of disclosures | Records that let the entity answer requests | Missing entirely |
| Return or destruction | What happens at termination plus a certificate | Silent on backups |
| Minimum necessary | Limit use and disclosure to what the task needs | Ignored for internal staff |
| Entity obligations | What the covered entity must tell the associate | One-sided drafting |

> Source: [HHS — Sample Business Associate Agreement Provisions](https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html) · Scope: BAA required provisions · Updated: 2026-12-04 · Version: Template version 2026-12

## How detailed should the permitted uses be?

Two models are common. One permits the associate to use protected health information only to perform the services listed in the underlying agreement. The other names specific purposes and data sets. Either works if the scope is precise enough for the associate's staff to follow without asking. Add the two required statements: the associate may not use or disclose the information other than as the BAA permits or as law requires, and it must report any impermissible use or disclosure as soon as it becomes aware. Avoid importing GDPR wording such as "controller instructions", which has no meaning in HIPAA and confuses reviewers who handle both regimes.

## What safeguards does the BAA require?

Point to the Security Rule rather than paraphrasing it. The clause should require administrative, physical and technical safeguards that reasonably and appropriately protect the confidentiality, integrity and availability of electronic protected health information. Requiring "industry-standard security" alone is a common weakness, because it gives an auditor nothing to test. Where the associate is a cloud vendor, add the encryption, access-control and logging expectations that the customer's risk assessment identified, and keep the detailed measures in a security schedule attached to the BAA.

## How should subcontractors be handled?

The BAA must require the associate to enter a written agreement with any subcontractor that creates, receives, maintains or transmits protected health information on its behalf, and to impose the same conditions that apply to the associate. Note the word "written": oral assurances do not satisfy the requirement. A subcontractor list with roles and locations makes the clause practical, and the associate should notify the covered entity before adding one, even though HIPAA does not give the entity a GDPR-style objection right. The associate remains responsible to the covered entity for the subcontractor's performance.

## When must a breach be reported?

A business associate must report a breach of unsecured protected health information to the covered entity without unreasonable delay and no later than 60 days after discovery, unless the parties agree on a shorter period. Put the mechanics in the BAA: a named contact, the content of the notice, and a rule that suspected incidents are reported at the same speed as confirmed breaches. Covered entities carry their own notification duties, so they need the associate's information early enough to act within their own deadlines.

## What happens to data at termination?

The BAA should say whether the associate returns or destroys the information and how it certifies that step. Backups and archives are the usual gap: a clause that says "destroy all PHI" without addressing retained copies conflicts with retention duties in other contracts. Where return is not feasible, destruction is the fallback, and the certificate should name the date and the method. Keep confidentiality and the ban on further use alive after termination, so the obligations survive the end of the service.

## Common questions

### Is there an official HHS BAA template?

HHS publishes sample provisions and guidance rather than a single mandatory form. The parties draft the agreement, and the rule requires the terms rather than a specific document.

### Can a GDPR DPA double as a BAA?

Usually not. The role names, breach timelines and individual rights language differ. A vendor serving both markets can attach a BAA and a DPA as separate schedules to one master agreement.

### Does a BAA cover paper records?

The BAA covers protected health information generally, not only electronic records. The Security Rule safeguards apply to electronic PHI, while the privacy terms can reach paper files too.

### Who signs the BAA?

An authorised signatory of the covered entity and of the business associate. Check the legal entity name, because a brand name that does not match the contracting entity is a frequent defect.

---

Last updated: 2026-12-04

This page is general information, not legal advice; check with counsel before signing.
