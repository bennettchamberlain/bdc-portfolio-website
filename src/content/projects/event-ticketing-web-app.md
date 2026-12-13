---
title: Event Ticketing Web App
description: Guest, press, and hotel ticketing for the Mr. Brainwash Art Museum in Beverly Hills. Automated email with a QR code that scanned at the door.
status: live
image: /images/tickets-thumb.png
links: [{"label": "Museum Tickets", "href": "https://www.mrbrainwashartmuseum.com/tickets/"}]
---

A QR code is a tiny promise. It says this person is allowed in, whether they paid or got invited. Somebody at the door points a scanner at it, and for about half a second the whole system has to agree with itself.

The format came from [Denso Wave in 1994, built to track parts in vehicle manufacturing](https://en.wikipedia.org/wiki/QR_code). Almost thirty years later it was getting people into a museum on Rodeo Drive, which feels like a promotion.

I built the ticketing for It's a Wonderful World, the Mr. Brainwash museum in Beverly Hills. (Mr. Brainwash is Thierry Guetta, the street artist, and one of the main people in Banksy's 2010 documentary [Exit Through the Gift Shop](https://en.wikipedia.org/wiki/Exit_Through_the_Gift_Shop).) I built it from scratch on AWS. Different people get in different ways (press doesn't buy a ticket the way a tourist does, and hotel guests have their own arrangement), so each group got its own path to a QR code.

## What it does

Buy or claim a ticket, and the system sends an automated email with a QR code. At the door, staff scan it, and the app checks it against the record before anyone walks in.

While I was there, from early 2023 into March 2024, it issued more than 250,000 tickets. It kept running after I left, which might be the better compliment.

## The rest of the museum

Ticketing was the big project, but it wasn't the only one. I built an iPad app for the gift shop that sold the museum's posters, so a poster could be rung up right there on the counter. Yes, I built the gift shop software for the owner of a movie called Exit Through the Gift Shop. I'm aware. I also ported a pile of old Objective-C (a language [from the early 1980s](https://en.wikipedia.org/wiki/Objective-C) that iOS apps were written in before Swift) to modern frameworks, which is the software version of rewiring a house while people are still living in it. And there was a painting app, [Mr. Brainwash Paints](/projects/street-art-ipad-app), which gets its own page because it deserves one.

You can still [buy tickets on the museum's site](https://www.mrbrainwashartmuseum.com/tickets/). Every one of them goes through the scanner at the door.
