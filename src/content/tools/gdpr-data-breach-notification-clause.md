---
title: "GDPR Data Breach Notification Clause in a DPA: 72 Hours and What to Say"
description: "A breach notification clause sets how fast a processor tells the controller, what the notice contains, and how subprocessors are covered. See the wording."
slug: "gdpr-data-breach-notification-clause"
category: "guide"
tags: ["breach notification", "gdpr", "clause"]
related: ["gdpr-subprocessor-clause", "is-a-dpa-required-for-saas", "dpa-liquidated-damages-clause", "gdpr-dpa-vs-data-processing-agreement"]
jsonLdType: "Article"
pageType: "guide"
datePublished: 2026-12-04
dateModified: 2026-12-04
authorName: "SaaS DPA Lab"
intentLevel: "B"
prefill:
  - { key: "template", value: "gdpr" }
  - { key: "company_type", value: "saas" }
prefillPath: "/calc/gdpr/_/saas"
sources:
  - label: "EUR-Lex — Regulation (EU) 2016/679"
    url: "https://eur-lex.europa.eu/"
    scope: "Articles 28, 33 and 34 breach duties"
    updated: "2026-12-04"
    version: "Template version 2026-12"
  - label: "EDPB — personal data breach guidance"
    url: "https://www.edpb.europa.eu/"
    scope: "breach notification interpretation"
    updated: "2026-12-04"
    version: "Template version 2026-12"
noindex: false
---

A data breach notification clause in a GDPR data processing agreement decides how quickly a processor must tell the controller about an incident, what the notice has to contain, and whether subprocessors are held to the same standard. Article 28(3)(f) requires the processor to help the controller, and the controller's own 72-hour clock under Article 33 makes speed the whole point.

## Why does the 72-hour clock matter in a DPA?

The 72 hours in Article 33 belongs to the controller, not the processor. A controller that becomes aware of a personal data breach must notify the supervisory authority within that window unless the breach is unlikely to result in a risk. The processor's duty sits upstream of the deadline: Article 33(2) says the processor must notify the controller without undue delay after becoming aware. If the processor sits on an incident for a week, the controller has already missed its own window, and the DPA becomes the document that shows who caused the delay.

That is why the clause should not simply repeat "notify without undue delay" and stop. A usable clause turns the legal standard into an operating rule: a named contact, a fixed acknowledgement time, a rolling update obligation, and an escalation path for incidents that turn out to be serious. The contract cannot extend the 72 hours, but it can make sure the controller receives usable information early enough to act.

## What must a breach notice contain?

Article 33(3) sets out the information a notification to the authority should carry, and the DPA clause should mirror those fields so the controller is not forced to rebuild them in the middle of an incident. The processor will not have every answer at the first call, which is why the clause should allow a staged notice: the essentials first, then detail as the investigation develops.

| Notice element | What the processor should provide | Timing |
|---|---|---|
| Nature of the breach | Categories and rough volume of affected data and data subjects | First notice |
| Likely consequences | Harm the controller and data subjects may face | First notice |
| Contact point | Name and reachable channel for the incident lead | First notice |
| Measures taken | Containment, credential rotation, service restoration | First notice, then updates |
| Root cause | Technical explanation once confirmed | Follow-up |
| Affected customers | Which controller accounts and data sets are involved | As soon as known |
| Remediation plan | Steps to prevent a repeat | Follow-up |

> Source: [EUR-Lex — Regulation (EU) 2016/679, Article 33](https://eur-lex.europa.eu/) · Scope: breach notification content · Updated: 2026-12-04 · Version: Template version 2026-12

## How does the subprocessor chain change the notice?

A processor that relies on subprocessors inherits their incidents. Article 28(4) requires flow-down obligations, so a subprocessor must notify the processor, and the processor must pass that notice to the controller without adding delay. This is where breach clauses usually fail: the main DPA promises a two-hour acknowledgement, but the subprocessor contract says five business days, so the promise cannot be kept.

Three drafting fixes work:

1. **Push the same clock downstream.** The subprocessor agreement should require notice to the processor inside a window shorter than the processor's own commitment to the controller.
2. **Require escalation on suspicion.** Waiting for confirmation is the most common cause of lost time. Tell subprocessors to report suspected incidents, not only confirmed ones.
3. **Name the chain in the DPA.** The security annex should show which subprocessors can see which data, so an incident report can be scoped quickly.

## Who does what between controller and processor?

The DPA should draw the line clearly, because one incident triggers different duties on each side. The processor investigates, contains and reports; the controller assesses risk, decides whether to notify the authority, and communicates with data subjects.

| Step | Processor | Controller |
|---|---|---|
| Detect and contain | Owns the technical response | Watches the notice channel |
| Notify | Tells the controller without undue delay | Runs the 72-hour assessment |
| Assess risk | Provides facts and impact data | Judges likelihood and severity |
| Notify authority | Supports with technical detail | Files the Article 33 notice |
| Notify data subjects | Supplies affected populations | Decides on Article 34 communication |
| Document | Keeps an incident record | Keeps the breach register |

> Source: [EDPB — personal data breach guidance](https://www.edpb.europa.eu/) · Scope: controller and processor roles in a breach · Updated: 2026-12-04 · Version: Template version 2026-12

## Is a fixed number of hours enforceable?

A clause that says "notify within 24 hours" is a contractual promise, and missing it is a breach of contract, not a breach of GDPR in itself. Regulators assess the processor's conduct against "without undue delay", which is fact-specific. Even so, a fixed internal target is useful evidence that the processor built a process, and controllers increasingly ask for one. Pick a number the operation can actually meet, and say what happens if it is missed: escalation to a named executive and a written post-incident report.

## What are the common drafting mistakes?

- **Confusing the two clocks.** The clause tells the processor to notify the authority within 72 hours. That is the controller's duty, and putting it in the processor clause creates a promise the processor cannot lawfully perform.
- **Notice with no content.** "The processor shall notify the controller of any breach" without listing fields leaves the controller with a phone call and no facts.
- **No staged notice.** Requiring a complete report in the first hour guarantees that the first report is late.
- **Ignoring subprocessors.** The clause covers the processor's own systems but says nothing about the vendors underneath.
- **No named contact.** A generic support address is not an incident channel.
- **No update cadence.** One message is not enough when the facts change hourly.

## Common questions

### Does the 72-hour rule apply to the processor directly?

No. Article 33 places the 72-hour notification duty on the controller. The processor's separate duty is to notify the controller without undue delay, which is why the DPA needs its own timing rule.

### Can a processor wait until a breach is confirmed?

It should not. Becoming aware is usually treated as the point when there is a reasonable degree of certainty that a security incident has led to personal data being compromised. Waiting for a full forensic report is too late for the controller's clock.

### How detailed must the first notice be?

Enough for the controller to start its risk assessment: what happened, what data and people are involved, what has been done, and who to contact. Details can follow in updates.

### Should the DPA include a breach register?

Yes. Both sides benefit from a shared record of incidents, notices and decisions. It supports the controller's documentation duty and gives the processor evidence of a working process.

---

Last updated: 2026-12-04

This article is general information, not legal advice; check with counsel before relying on it for a specific contract.
