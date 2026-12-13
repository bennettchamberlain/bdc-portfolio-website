---
title: Companion Intelligence
description: One surface for a completely local ecosystem: self-hosted server infra, digital memory, and a harness layer for agents and apps you own. Live in production.
status: live
image: /images/ci-logo.svg
links: [{"label": "ci.computer", "href": "https://ci.computer"}]
---

Who did I meet last Tuesday? That's one of the sample questions scrolling across [ci.computer](https://ci.computer), and it's a harder question than it looks. The answer is usually split between a calendar invite and a text thread, and neither one lives on a computer you own.

Companion Intelligence is a local-first AI system. ([Local-first](https://www.inkandswitch.com/essay/local-first/) is the Ink & Switch idea that software should keep your data on your own devices and work without a connection to someone else's server.) The Hub, free and open source, runs apps and models on hardware in your house, and it comes with an app store of over 550 open-source apps that install in one click. Companion Memory sits underneath, holding your context. I worked there from June to December 2025, then again from June to November 2026, with the LITA Hotels deployment in between. It's live in production now.

My corner was memory. Borges wrote a story in 1942 about a man who, after a head injury, [remembers absolutely everything](https://en.wikipedia.org/wiki/Funes_the_Memorious), and the story treats this as a curse. I mention it because "remember everything" is the easy half of the job.

I built a self-hosted database that pulled in and replicated a user's data from the accounts they connected: Google, Apple, Facebook, LinkedIn, and more. Getting it there meant an ETL pipeline (extract, transform, load, which is a fancy way of saying "go get it, clean it up, put it somewhere useful"), and I built that too. The store is Postgres, with pg-boss scheduling the jobs and pgvector holding the embeddings. We picked Postgres over a NoSQL store or SQLite because several people in one household can be writing at the same moment, and PowerSync keeps an offline copy on the phone. On top of all that, self-hosted apps and agents (Hermes, OpenClaw, Pi agent, OpenCode) could plug in and get personal context without renting your own history back from someone else.

I also built the Hub desktop app on Tauri (Rust under the hood). The memory app got a built-in voice agent, running a speech-to-text and text-to-speech engine I wrote, and I wrote a headless Wi-Fi setup package so a box with no screen could still get online. There was an AR avatar on the Apple Vision Pro, too. I pushed to build it with the WebSpatial SDK so one JavaScript codebase covered both the headset and the browser, mostly because I did not want to write it twice.

## The part that's mine

One piece of this is my own IP, so I'll describe it carefully. It's a reinforcement training environment: every night, a small behavioral model tries to predict a user's next day in 15-minute chunks, at three levels, L1 through L3. A verifiable eval scores the prediction. (That's the idea behind RLVR, reinforcement learning with verifiable rewards, which the [Tülu 3 paper](https://arxiv.org/abs/2411.15124) helped popularize. Verifiable means the answer can be checked, instead of asking another model whether it liked the output.) Memory tells you what happened. This guesses what happens next, then finds out whether it was right.

"Where did I park yesterday?" is on that same list of sample questions. The answer now sits in a Postgres table on a box in someone's house. Nobody else has a copy.
