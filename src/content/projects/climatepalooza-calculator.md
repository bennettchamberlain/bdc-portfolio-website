---
title: Climatepalooza Calculator
description: A carbon scoring calculator for live events, built for One Atmosphere's Climatepalooza certification. Four categories, a star rating, and an AI guess at how your crowd gets there.
status: live
image: /images/projects/climatepalooza-calculator.png
links: [{"label": "Calculator", "href": "https://climatepaloozacert.oneatmosphere.org"}, {"label": "One Atmosphere", "href": "https://oneatmosphere.org/climatepalooza-certification"}]
---

In 2019 Massive Attack commissioned climate researchers to work out what touring actually costs the planet. The [Tyndall Centre's roadmap](https://documents.manchester.ac.uk/display.aspx?DocID=56701) that came out of it found that audience travel "makes up the largest proportion of live music related emissions." The band's trucks and the stage lights matter. The parking lot matters more.

[Climatepalooza](https://oneatmosphere.org/climatepalooza-certification) is a certification run by One Atmosphere, and this calculator is how an event earns it. An organizer fills out a questionnaire and gets a score out of 100 and a star rating. The weights follow the same logic as the roadmap:

- **55%** attendee transportation, scored on the share of people arriving by low-carbon modes
- **30%** event power: diesel generators, biodiesel or HVO, the grid, or on-site renewables with storage
- **10%** artist, crew, and equipment transport, from diesel trucks and flights to rail freight and electric trucks
- **5%** containers and food waste, split evenly

Renewable energy certificates and offsets can add bonus points, scaled by how credible they are. A cheap offset is worth less than a good one, which is the most honest sentence in carbon accounting.

## The fun part

Most organizers don't know how their audience gets there. So you give the calculator the venue address, and an API route asks GPT-4 to estimate the split between low-carbon and high-carbon travel for that location. The answer gets normalized to 100% and pre-fills the transport section. A stadium next to a train station and a field two hours from the nearest town get very different starting guesses, and the organizer can override either.

Power works the same way. If you're on the grid, you pick how clean your grid is from presets running from about 700 grams of CO₂ per kilowatt-hour (coal-heavy) down to about 100 (very clean). Nobody filling out a festival form knows their grid intensity off the top of their head. Most people can tell you whether their state burns coal.

The stars run in quarter steps. Under 20 is "No mitigation," 20 to 39 is "Deficient," and so on up to "Strong" at 80 and above. "Deficient" is a stern word to put on a festival. Some festivals have earned it.

## Around the edges

There's a submit flow where events request their certificate, an admin dashboard for reviewing submissions, an HTML email template for the certificate itself, and a beta feedback form. It's Next.js on Vercel with Firebase behind it, built in under four weeks in August and September 2025.

The bonus section still has a wording problem. The page says one maximum and the formula notes say another, and that should be one number before anyone frames a certificate.
