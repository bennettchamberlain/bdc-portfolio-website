---
title: Arbiter
description: My studio. A docs-style site at arbiterpm.com, an invoice desk on Stripe, and Ruliad, the open-source platform underneath.
status: live
image: /images/projects/arbiter.png
links: [{"label": "arbiterpm.com", "href": "https://arbiterpm.com"}, {"label": "Ruliad on GitHub", "href": "https://github.com/bennettchamberlain/Arbiter-Ruliad"}]
---

Arbiter is the name on the door. It has three parts, and they get more ambitious as you go down, which is the opposite of how most companies are built.

## The site

[arbiterpm.com](https://arbiterpm.com) reads like documentation because I wanted it to. The design brief in the repo is one line: "Mark only, purple and black on white, markdown copy." The homepage says "Infrastructure for agents," tells you to reach me on Signal or WhatsApp, and gets out of the way.

The Work page lists real projects: StudioTimes, Superhot Fabrication, miniCEO, Transcend Collective, the Law Offices of Paul D. Scott, Webbed Feet Radio, and 512 Counsel. Selected work comes out of Sanity. If Sanity is unreachable, the site falls back to a static copy of the same cases, because a portfolio that 500s during a sales call is a special kind of embarrassing. It ships as a static export to S3 and CloudFront.

## The invoice desk

invoices.arbiterpm.com exists because I got tired of clicking through the Stripe dashboard. It's a small Next.js app on Cloudflare Workers. You type an email, an amount, a description, and how many days until it's due (anywhere from 0 to 90, default 14). It finds the Stripe customer or creates one, adds the line item, finalizes the invoice, and sends it. A second view lists open and draft invoices so I can see who owes what.

There's one user, me, so the login is a password and an HMAC-signed session cookie that lasts 14 days. The password check uses a timing-safe compare. Nobody was going to run a timing attack on my invoice page. It took one line anyway.

## Ruliad

[Ruliad](https://github.com/bennettchamberlain/Arbiter-Ruliad) is the platform under Arbiter, and it's public under an MIT license. It's the plumbing an agent needs: a graph, access policies, vectors, background jobs, chat, voice, and connectors to the apps people already use.

The README sums up the design in two sentences: "You keep the source of truth. You rent the horsepower." Your data lives on hardware you control, in a Gel database on Postgres run through Napalm, my redesign of a graph database. Heavy model work goes out to rented compute. Chat and embeddings go to Parasail when it's configured and fall back to a local Ollama model when it isn't. Live web answers come from You.com. Gmail, Calendar, and GitHub go through One, so Ruliad never holds those OAuth tokens. Agents get in through MCP.

The app is Flutter with the BLoC pattern (business logic in its own layer, so the UI only draws state). Every request runs the same chain: UI, BLoC, repository, API client, a Dart server, then the database, jobs, vectors, or cloud. Voice is a sidecar. If it's down, chat still types.

The name comes from Stephen Wolfram's [ruliad](https://writings.stephenwolfram.com/2021/11/the-concept-of-the-ruliad/), which he introduces under the heading "The Entangled Limit of Everything." My vision doc borrows the word and, in writing, declines to claim his metaphysics as a trademark. The same doc keeps a table of other words for the whole thing, from "plenum" to "Hilbert space" to "noosphere." I'm glad that last one lost.

Ruliad is still moving fast. The site and the invoice desk are done. Ruliad isn't, and that's the part I'm most interested in.
