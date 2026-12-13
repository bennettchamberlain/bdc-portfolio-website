---
title: Napalm Opinionated Redesign
description: My take on Wes Johnson's Napalm. The same graph database ideas, rebuilt so one laptop is a complete cluster and the computers you own can join it.
status: building
image: /images/projects/napalm-opinionated-redesign.png
links: [{"label": "Napalm by Wes Johnson", "href": "https://napalmdata.com"}, {"label": "Gel", "href": "https://www.geldata.com/"}]
---

The first item on the [fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing), the list L. Peter Deutsch and others at Sun wrote down in the '90s, is "The network is reliable." It isn't. This project starts from a dumber assumption: what if the network is your house?

## Whose idea this is

[Napalm](https://napalmdata.com) is Wes Johnson's ([@Venice_Wes](https://x.com/Venice_Wes)) product. His site pitches a "complete backend from one schema": types and access rules, agents over MCP with expiring grants, vector and full-text search that respects those rules, realtime, jobs, files, and replicas. Wes set the direction. The engine underneath is [Gel](https://www.geldata.com/), which used to be called EdgeDB, built by the Gel team.

This is my opinionated redesign. The spec says it plainly: it's the Gel engine with the behavior described on napalmdata.com, adapted so one personal computer is a complete cluster and more computers can join without a shard key. Where the hosted product has edge caches, mine has disk tiers on your own machines. Where a cloud would fail over a volume, mine hands a fencing token (a counter that tells a stale node it's no longer in charge) to whichever computer takes over.

## The opinions

Over about five days in late October 2026, I wrote around fifty commits. The commit messages read like a list of rules, so here are some of them.

**Callers don't send raw queries.** You register named queries, and callers fill in the variables. The query route doesn't accept raw query text. Plans are shared across callers with the same schema and the same policy set, so access rules get compiled once, not on every request.

**Every language gets a client.** The API generates typed clients for TypeScript, Python, Go, Rust, Dart, Swift, and Kotlin. Seven felt like enough.

**Your query insights live in your database,** with a retention cap so they don't eat the disk.

**Agents get a leash.** One commit is called "Answer questions as the caller, and do not run writes." Natural language questions run reads, propose writes, and reject schema changes. Another is "Let an agent grant narrow access, and stop a replica that missed the revoke." A third: "Ask before a schema push drops a type."

**Laptops die.** There's a commit called "Replace a dead laptop," and another called "Commit a write across owners only after every owner accepts." Vectors live in hot and cold tiers, and the roadmap promises exact search up to 50,000 candidates before anything gets approximate. I also wrote a packed vector engine in pure Python, with benchmarks to keep it honest.

## What I won't claim

There were some big performance numbers in the design conversation. The spec says those numbers aren't acceptance tests. I agree with my past self on that one. Until there's a benchmark with a written-down workload, Napalm on a laptop is fast "on my machine," the most famous last words in software.
