---
title: Julius' Castle
description: A redesign for the restaurant on Telegraph Hill, timed to its reopening. A timeline of 177 years, a before-and-after slider, and a lot of old photos.
status: building
image: /images/projects/julius-castle.png
links: []
---

The mansion in [The House on Telegraph Hill](https://en.wikipedia.org/wiki/The_House_on_Telegraph_Hill) (1951) was mostly a façade, put up at 1541 Montgomery Street. That's the address of Julius' Castle. The restaurant has been a movie set, a landmark, and a vacant building. Its 2026 reopening needed a website that could hold all of that.

## The history page was the point

The best part of this build is the timeline. It starts in 1849, when a semaphore on the hill gave Telegraph Hill its name. In 1882 Frederick Layman built a "German Castle" observatory up there, reached by a cable car Adolph Sutro helped pay for. People called it "Layman's Folly." It burned in 1903.

Julius Roz opened the restaurant in 1923 with architect Louis Mastropasqua and expanded it in 1928. Around then the street was a dead end, so an attendant would rotate patrons' cars on a turntable to point them back downhill. That's my favorite fact in the whole project. Valet parking, but with a lazy Susan.

The timeline goes on through the film work in the early 1950s, landmark status (No. 121) in 1980, a long closure, and a restoration that ends with the reopening in November 2026. There are twelve images inline: the folly, the restaurant in the '50s, '60s, and '70s, and the restoration.

## How it works

It's a static site, plain HTML, CSS, and JavaScript, with pages for the menu, history, private events, press, and gift cards. The homepage hero rotates through photos every six seconds with a parallax effect. A before-and-after slider lets you drag across the restoration, which tells the story faster than any paragraph could. The press page carries logos from AFAR, SFGate, the Chronicle, KTVU, ABC7, and the SF Standard.

Old photos are heavy, so a small script runs every image through Squoosh and converts it to WebP before it ships.

An earlier version from 2025 was Next.js with Sanity. This one is static, which suits a site whose main job is loading fast on a phone halfway up a hill.

The site at juliuscastle.com today isn't this one. This build is a redesign that hasn't shipped, and the turntable deserves a better audience than my laptop.
