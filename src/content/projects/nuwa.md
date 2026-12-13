---
title: Nuwa
description: Traditional Chinese Medicine food therapy, in an app. Take a photo of your tongue, answer five questions, and get a food guide for your pattern and where you live.
status: live
image: /images/projects/nuwa.png
links: [{"label": "Nuwa", "href": "https://five-element-foods.chamberlain-bennett.workers.dev"}]
---

In the [Huainanzi](https://en.wikipedia.org/wiki/N%C3%BCwa), a Han dynasty book of essays, the sky cracks and the goddess Nüwa fixes it by melting down five colored stones. Five is the number that matters in this app too. Nuwa is a Traditional Chinese Medicine food therapy app built for Five Element Foods, and the five elements (wood, fire, earth, metal, water) run through all of it.

## How it works

You start with a photo of your tongue. In TCM, the tongue's color, coating, shape, and moisture are read like a map of the body. The app's instructions are specific and a little funny: good light, tongue all the way out, and don't scrape it first, because that "hides the body's information."

Then you answer five short questions about digestion, sleep, energy, emotion, and how you handle the seasons. Each one maps to an element. Google's Gemini does the reading, and you get your pattern and a food guide: what to eat, what to avoid, how to cook it, and a grocery list, adjusted for where you live. There's also a food and herb glossary, a history of your readings, and a moon and cycle tracker.

The basic reading is free and stays free. Kitchen, at $11 a month, adds recipes shaped to your pattern and seasonal meal plans. Practitioner, at $19, adds a body atlas where you can tap meridians and points like Stomach 36. Both paid tiers say "Coming soon" for now. There's a beta waitlist, and the goal is the first ten or so cooks.

## How it's built

It's TanStack Start on Vite, deployed to Cloudflare Workers, with Supabase for sign-in, the database, and photo storage. The first version came out of Lovable in September 2026, and I've been building on it since.

A tongue photo is a medical-adjacent selfie, so privacy shaped a lot of decisions. Row-level security stays on, and every storage bucket is private. Account deletion, photos included, is on the list. Features that touch more sensitive life-stage information stay switched off until the privacy policy covers them. So is a boring one that matters: iPhones save photos as HEIC by default, and an app that rejects those turns away a lot of people.

## How it looks

The design direction in the repo is "ink and dye on cloth": shibori fold lines, rice-paper quiet, and a cinnabar seal like the red stamps on old paintings. Each element has its own color. Dark mode is called "after heat." I didn't want it to look like every other wellness app, and I think it doesn't.
