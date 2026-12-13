---
title: StudioTimes
description: Studio booking and ops. The product is live, and so is the community next door.
status: live
image: /images/studiotimes-logo.png
links: [{"label": "studiotimes.io", "href": "https://studiotimes.io"}, {"label": "community.studiotimes.io", "href": "https://community.studiotimes.io"}]
---

How do you book a few hours in a room with good mics at eleven at night without texting someone who's already asleep?

Recording studios have been where music happens for a long time. Nirvana made Nevermind in 1991 at [Sound City](https://en.wikipedia.org/wiki/Sound_City_(film)), a studio in Van Nuys that Dave Grohl later made a documentary about. I don't know how Sound City handled its calendar. I'm going to guess a paper book and a phone.

[StudioTimes](https://studiotimes.io) is a marketplace where recording studios list rooms that artists can actually book. A studio connects its Google Calendar, so a booking on StudioTimes blocks the time everywhere and nobody gets double-booked. Payments run through Stripe. Each studio decides, session by session, whether bookings go through instantly or wait for approval. Only someone who finished a session can leave a review, which keeps the reviews honest. Studios can run promotions to fill dead hours and email their whole client list from the same place.

The business model is simple. The Standard plan is free with a 6% booking fee. Plus is $19 a month and drops the fee to 3%. If a studio books enough sessions, the math tells them which one to pick, and I'd rather it be the math than a salesperson.

## The community next door

The product is a Flutter app running on Google Cloud. Flutter is great for building an app once and shipping it everywhere, and pretty bad at being read by search engines. On the web it draws the app onto a canvas with [CanvasKit](https://docs.flutter.dev/platform-integration/web/renderers) and not into normal HTML text. So StudioTimes has a second site, [community.studiotimes.io](https://community.studiotimes.io), a plain website that search engines can actually read. Right now it's featuring Plastic Dog Recording in Mar Vista.

I'm the CEO. Mariano works with the artists and handles a lot of the sales and outreach. We figure out where it goes next together. Blueprint Music Studios uses StudioTimes for all of its online bookings, which is the kind of sentence I'll never get tired of reading on my own site.

The mobile apps say "coming soon." The web version is where the sessions get booked today.
