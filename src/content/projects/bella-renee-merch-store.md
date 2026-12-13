---
title: Bella Renee Merch Store
description: An online merch store for Bella Renee, an LA EDM and drum and bass artist. Next.js, Sanity, and a cart that remembers you.
status: live
image: /images/projects/bella-renee-merch-store.png
links: [{"label": "Store", "href": "https://bella-renee-frontend.vercel.app"}]
---

Most of drum and bass rests on six seconds of a 1969 B-side. The [Amen break](https://en.wikipedia.org/wiki/Amen_break) is a drum solo from "Amen, Brother" by the Winstons, and it's been chopped up and sped up into a whole genre since. Bella Renee is an LA artist who makes EDM and drum and bass, and her store footer says it better than I can: "a lot of emotion & a lil bit of bass."

The [store](https://bella-renee-frontend.vercel.app) sells five things right now: a sport skirt ($50), track pants ($70), a crop top ($40), a signature hoodie ($80), and the Brain Freeze hockey jersey ($140). The jersey costs the most and has the best name, which feels fair.

## How it's built

It's Next.js 16 with Sanity as the back office and Tailwind for styling. Bella or her team can add a product in Sanity Studio, drag in photos, set sizes and colors, and put it in a category without asking me. The visual reference was [NGHTMRE's shop](https://nghtmreshop.com): dark, simple, the clothes in front.

The first version had product cards that were too small. The commit that fixed it says the cards are now "MUCH bigger," in caps, and that's the most emotional commit message I've written. The cart saves to the browser's local storage, so if you close the tab and come back, your hoodie is still waiting. I added a sitemap, a robots.txt, and structured data, so search engines know these are products with prices and not just pretty pictures.

The site also points people at her EP, *GOOD GR!EF*, because a merch store that doesn't sell the music is a missed chance.

## The part that isn't done

The checkout button doesn't take money yet. The cart works, the products and prices are real, and Stripe is in the plan, but the last step isn't wired up. Right now it's a very good-looking catalog with a cart. Stripe is the next piece.
