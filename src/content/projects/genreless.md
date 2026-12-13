---
title: genreless
description: Site and archive for genreless Media, plus a 3D globe portfolio for Jackie Radinsky on the same Sanity backend. Creative direction, release rollouts, photography, and commercial production.
status: live
image: /images/projects/genreless.png
links: [{"label": "genreless.media", "href": "https://www.genreless.media/"}]
---
A company called genreless makes everyone who describes it a little nervous, because every word I'd normally use is a genre.

[genreless Media](https://www.genreless.media/) is a creative production company in Los Angeles. They do creative direction and release rollouts, plus photography and commercial production. The site has to hold all of that in one place.

Their homepage is almost one sentence: "pare down to the essence, but don't remove the poetry." I took that as the brief. Dieter Rams, the German industrial designer, wrote ten principles of good design, and the last one is ["as little design as possible"](https://www.vitsoe.com/gb/about/good-design). The poetry clause is the part Rams doesn't cover, and it's the harder half. The site is quiet on purpose, with an archive of the work and a shop, and not much else fighting for your attention.

It's built on Next.js with Sanity as the CMS, which means they can add a new project to the archive without texting me. For a company whose archive grows every time they finish a job, that matters more than any animation I could have added.

Which is funny, because the other site on this backend is mostly animation.

## The globe

Jackie Radinsky's site is a second front end on the same Sanity project and the same dataset. Add a project once, and it shows up in both places. The genreless site stays quiet. This one spins.

The homepage is a 3D globe, built with React Three Fiber (React bindings for three.js) and its helper library drei. Each project sits on the surface as its own patch, with the cover image as a thumbnail and a hover video that plays when you point at it. The count sits underneath: "N projects · click to explore." It turns slowly on its own, and phones get their own camera settings so the globe still fits.

To place the patches I wrote a small Mercator projection helper. Gerardus [Mercator](https://en.wikipedia.org/wiki/Mercator_projection) published his projection in 1569 to flatten the globe onto a sheet of paper for sailors. This does the reverse: it takes flat rectangles and wraps them back onto a sphere, with all the stretching near the poles that implies. Put a project near the top and it gets Greenland treatment.

If the dataset is empty, the globe says "No projects on the globe yet." I hope nobody sees that line, and I wrote it anyway. The globe isn't live yet, so for now the only person who has seen it is me.
