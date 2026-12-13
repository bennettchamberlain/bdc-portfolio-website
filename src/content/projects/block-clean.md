---
title: Block Clean
description: A two-hour hack at the Elastic × Mistral SF Hack Night. Open 311 jobs a neighbor can finish on foot, matched to the shops on that block.
status: building
image: /images/projects/block-clean.png
links: [{"label": "Code", "href": "https://github.com/bennettchamberlain/Make-SF-Better/tree/main/block_clean"}]
---

My first commit went in at 6:00 p.m. The Docker support went in at 7:14. Initial judging started at 7:30. That's the whole timeline of Block Clean, and I'm still a little proud of the sixteen minutes of slack.

## The night

The [Elastic × Mistral SF Hack Night](https://github.com/bennettchamberlain/Make-SF-Better) ran on November 3, 2026, at Elastic's office on New Montgomery Street, the evening before [Elastic{ON} SF](https://www.elastic.co/events/elasticon/san-francisco-ai). The brief fit on one line: "build something that makes life in SF better for someone who lives here." Doors at 5:00, building at 5:30, two-minute pitches at 7:30, finalists on stage at 8:00.

The rules were refreshingly honest about what two hours buys you. The README called it "a hack about ideas, not interfaces" and said a notebook or a terminal script was "a perfectly good way to demo." Judging came down to three things: novelty, real use of Elastic, and real use of Mistral. You could think about ideas beforehand, but all implementation had to happen that night.

The event repo started life as the New York version of the same night. Somebody on the organizing side also committed a photo of a very large cat, with the commit message "Add a cat." I respect a repo with priorities.

## The idea

San Francisco publishes every 311 request on [DataSF](https://data.sf.gov/), the city's open data portal. Most of those requests need a crew. Some of them need a neighbor with a pair of gloves. A tagged hydrant, posters stapled to a pole, a tipped-over public trash can, litter in front of a cafe. Nobody has ever sorted the list by "could one adult on foot finish this?"

That was the first half of the idea. The second half came from Jane Jacobs, who argued in [The Death and Life of Great American Cities](https://en.wikipedia.org/wiki/The_Death_and_Life_of_Great_American_Cities) (1961) that the "eyes on the street" of shopkeepers and passers-by are what keep a block in order. If you clean the sidewalk in front of someone's shop, that shopkeeper is the one person guaranteed to care. So the app should tell them.

My pitch put it like this: "The open data already had the points. It did not have 'safe for one person,' or 'the cafe on this block that would care.'"

## What it does

You enter an email, a name for the leaderboard, and your neighborhood. The app shows the open jobs there on a map. You tap a dot, go do the job, and upload a before photo and an after photo. That puts you on the leaderboard. Shops that have joined, within 400 meters of the job, get an email with the photos, and the reply-to is you, so the shop can offer a coffee or a hand on the next block.

Two things it does not do, on purpose. It doesn't close the official 311 case, and every email says so. And the leaderboard doesn't verify anything. The UI says it plainly: "A case counts after both photos are in. Nothing else is checked." Two hours is not enough time to build fraud detection, and I'd rather say that than pretend.

## How it works

**Two datasets that were never meant to meet.** The 311 cases dataset and the registered business locations dataset both come from DataSF through the Socrata API, paged with `$limit` and `$offset`. Cases are open requests from the last 180 days that have a point and a neighborhood. Businesses are cut down by NAICS code (the federal industry classification) to 44 and 45, retail, and 72, food and lodging. A tagged pole and the cafe on that corner share no ID. The only thing they have in common is a coordinate.

**Mistral decides what counts as a neighbor job.** Before pulling cases, the ingest script asks Socrata for every distinct combination of service name, subtype, and detail, with a count. My pitch says that came to about 700 combinations. Those go to `mistral-small-latest` in batches of 20, with a strict JSON schema for the reply: an id, a yes or no, a short label a neighbor would understand, and one sentence of why.

The prompt does most of the safety work. It describes the neighbor as "one adult on foot, in one visit" with gloves, bags, a broom, a dustpan, a scraper, and a litter picker. "No truck, no ladder, no power tools, and no entering private property." It spells out the yeses (loose litter, stickers on a signal box, posters on a pole, weeds in a tree basin) and a much longer list of noes.

Then the code double-checks the model. A regex vetoes anything mentioning needles, syringes, sharps, human waste, encampments, dead animals, or blood, whatever the model said. A second list catches categories the model sometimes waved through that still need a crew, like pruning, port-a-potties, and anything that's only an inspection. "Blocked Street and Sidewalk" gets its own rule, because, as the code comment says, a blocked sidewalk "can be a vehicle, a potty, or a rack." The pitch says 77 categories survived. The verdicts are cached against the model name and prompt version, so a rerun doesn't pay for the same answers twice.

**Elasticsearch turns two maps into one question.** Everything lives in five indices: cases, businesses, volunteers, shops, and completions, each with a `geo_point`. Each business gets a short `about` sentence stored as `semantic_text`, embedded through an Elasticsearch inference endpoint that calls `mistral-embed`. Indexing goes in chunks of 80 so the embedding endpoint doesn't hit its rate limit.

When you open a case, one query does both jobs. A semantic match on `about` against a sentence describing the cleanup, and a `geo_distance` filter at 400 meters. You get storefronts on that block whose description fits the job, not just the nearest eight addresses. If the semantic call fails, it falls back to plain distance sorting. The neighborhood picker and the leaderboard are both Elasticsearch aggregations.

**Shops have to land on the map.** A shop that signs up types an address. The app first tries to match it against the city's business registry, after folding the address so "364 9th Street" matches the city's "364 9th St." If that fails, it asks OpenStreetMap's Nominatim, bounded to a box around San Francisco.

**Email from a real person.** A volunteer can paste a Gmail app password. The app logs in to Gmail once to make sure it works, then encrypts it with Fernet before writing it to Elasticsearch, alongside a SHA-256 fingerprint. The API never returns it. Without that, the app can send through Resend or plain SMTP, and with nothing configured it writes every note to an `outbox.jsonl` file so the demo still works on a laptop with no keys.

## The stack

Python with FastAPI and Uvicorn. The official Elasticsearch Python client. Mistral's API for the chat model, and `mistral-embed` wired in as an Elasticsearch inference endpoint. Leaflet for the map, in one static HTML page with plain JavaScript. Nominatim for geocoding. The `cryptography` package for the password vault. Resend or SMTP for mail. A Dockerfile and a Railway config with a health check at `/api/health`. Without Elastic credentials, the whole thing falls back to a local JSON file, so it runs on any laptop.

## What's left

The weak spot is the one the UI admits to: anyone can upload two photos of any sidewalk. A vision model could at least check that the after photo shows the same spot as the before photo. That didn't fit in two hours.

And it still doesn't close a single real 311 case. Getting a neighbor's photo back into the city's system would need the city to want it. The code for that night is [on GitHub](https://github.com/bennettchamberlain/Make-SF-Better/tree/main/block_clean) if you want to argue with my list of noes.
