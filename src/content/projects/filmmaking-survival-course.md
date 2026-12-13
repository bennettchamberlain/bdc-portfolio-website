---
title: Filmmaking Survival Course
description: Aaron Tran's film business course, moved off WordPress and rebuilt on Cloudflare. Co-built with Aaron. Fifteen sections, 76 lessons, video that actually scrubs.
status: live
image: /images/projects/filmmaking-survival-course.png
links: [{"label": "Course", "href": "https://film-course.chamberlain-bennett.workers.dev"}]
---

Robert Rodriguez made [El Mariachi](https://en.wikipedia.org/wiki/El_Mariachi) for about $7,000, which is still the number people quote when they want to feel bad about their budget. The Filmmaking Survival Course is about the part after the camera. It's Aaron Tran's course on running filmmaking as a business, and its pitch fits on the homepage: "Fifteen days. One film business."

Aaron and I co-built this version. The course already existed on WordPress. We moved it to Cloudflare and rebuilt everything under the hood.

## What changed

The [new site](https://film-course.chamberlain-bennett.workers.dev) is Next.js running on Cloudflare Workers through vinext. It has 15 sections and 76 lessons, gated behind a $30 one-time enrollment.

The goal was a replica, not a redesign. Students who knew the old site should find the same playlist, the same accordions, and the same countdown. We kept the original page CSS so it looks like the course people already paid for.

Underneath, it's all new. Logins are stateless JWT cookies (signed tokens the server can check without a session database) signed with the jose library, and user accounts live in Cloudflare KV. Course videos, PDFs, and zip files sit in R2 behind a gate. Marketing images stay public.

## The video problem

Streaming video through your own API sounds easy until someone drags the scrubber to minute twelve. Browsers do that with HTTP Range requests, asking for just one slice of the file, and the server has to answer with a 206 Partial Content and exactly those bytes. Without it, every seek restarts the download, or the video doesn't seek at all. The media route handles ranges properly now, so lessons scrub like they should.

One lecture PDF never made it over from the old site. The course returns a clear "unavailable" for it instead of a broken link, until Aaron finds the file.
