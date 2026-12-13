---
title: Practical Counsel
description: A product compliance agent. It reads your product, checks it against federal and state rules, and hands back a redlined copy for a lawyer to sign off on.
status: building
image: /images/projects/practical-counsel.png
links: [{"label": "Practical Counsel", "href": "https://practical-counsel-marketing.pages.dev"}]
---

In the 1600s Gottfried Leibniz imagined a [calculus ratiocinator](https://en.wikipedia.org/wiki/Calculus_ratiocinator), a machine for logical calculation that would settle arguments the way arithmetic settles sums. People have been trying to do the legal version ever since. Practical Counsel is my attempt at a much smaller piece of it: does this product screen break a rule, and if so, what should the copy say instead?

## The pitch

Product teams at fintech and consumer companies ship copy, terms, and disclosures every week, and most don't have a lawyer reading every sprint. The [marketing site](https://practical-counsel-marketing.pages.dev) says it in one line: "Legal precision built into your product workflow." You connect your product, it checks against federal rules and all 50 states, and you get back a side-by-side diff of what should change.

## How it works

The core is what the README calls the moat: "the obligation graph, the product model, and the typed edits." Cloudflare does the plumbing.

When a product comes in, a multi-step Cloudflare Workflow does the review. It classifies the product, walks the checklists that apply, and drafts fixes. Every finding lands in an index, and the output is an annotated review plus a redlined copy. There's an option to edit your copy in place, and the code rejects it on purpose. A compliance tool that quietly rewrites your terms is how you end up needing a real lawyer.

The checklist steps run on decision models through OpenRouter, and the drafting runs on free chat models. The code rejects paid model IDs outright, which is the cheapest guardrail I've ever written.

The legal corpus lives in R2 storage: a federal and 50-state source catalog, playbooks, and a regulatory event playbook keyed by product type (55 chapters), lifecycle event (18 of them), surface, and authority. The full statute dumps from sources like the eCFR and the Office of the Law Revision Counsel are linked, not copied in, because nobody needs every statute in America inside a git repo.

## The part with the lawyer

The house rubrics stay drafts until an attorney approves them, and there's a review screen built for exactly that. The agent does the reading. A person with a bar card does the signing.

The site's look is borrowed from old print: CMYK statute specimens and a mono stamp that reads "pc/ us-50." It's about four days old. The marketing page and the platform are both up, and the rule sets are still being written.
