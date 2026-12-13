---
title: Sideclaw
description: A self-hosted operating layer for every machine I own. A dashboard, a daemon, a knowledge graph, and a task queue that asks before it does anything risky.
status: building
image: /images/projects/sideclaw.png
links: []
---

The word daemon came out of MIT's Project MAC in the 1960s. According to [Fernando Corbató](https://en.wikipedia.org/wiki/Daemon_%28computing%29), it was a nod to Maxwell's demon, the imaginary little guy in a physics thought experiment who sorts molecules in the background and never asks for credit. Sideclaw is me trying to give that guy a dashboard.

## What it is

Sideclaw's repo goes back to March 2026. It began as a sidecar dashboard for OpenClaw and turned into what the README calls a "Distributed Brain OS." The philosophy section is four lines long: "Everything is a node. Every reachable machine is a citizen. Agents are transient. Knowledge is permanent."

In practice, that means:

- **A fleet.** Each machine runs a small daemon that sends a heartbeat, pulls new code from git, and runs tasks. One bootstrap script turns any Unix box into a member.
- **A graph.** Machines, repos, and everything else I care about are nodes in a SQLite knowledge graph, with 14 kinds of entities and 13 kinds of relationships between them.
- **A task queue** for agents, with priorities, retries, and risk levels. Anything classified as dangerous waits for my approval.
- **Memory banks** split into episodic, procedural, semantic, and working memory, borrowed loosely from how psychologists talk about people.
- **Rituals**, which is a fancy name for a morning brief and an evening review.
- **Discord control**, so I can send `!sc` commands from my phone, behind an allow list.

The dashboard is Vite, React, and Tailwind, talking to a small Express server. Everything stores to SQLite in a folder in my home directory.

## The irony

The risk classifier that guards the task queue marks `curl | bash` as critical. It's the classic way to run a script off the internet without reading it first. Sideclaw's own installer is a `curl | bash`. I wrote both. I've made peace with it, mostly.

## Lately

In December I added a Connections page for Signal and for switching OpenClaw models, a live viewer that works on my phone, a list of my SSH hosts pulled from Tailscale, a file browser with previews, and HttpOnly session cookies on every API route. That last one should've come first. It came about 130 commits in.
