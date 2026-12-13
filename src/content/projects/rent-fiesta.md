---
title: Rent Fiesta
description: Booking for party vendors. Planners find a service, vendors run the business, on the web and in the app.
status: live
image: /images/projects/rentfiesta.png
links: [{"label": "rentfiestausa.com", "href": "https://rentfiestausa.com/"}]
---

Say you need a bounce house by Saturday. On the other side of that booking is a vendor trying to keep track of which inflatable is going to which backyard.

The modern bounce house traces back to John Scurlock, a plastics specialist who taught at Tulane and worked for NASA, and who was [designing inflatable covers for tennis courts](https://en.wikipedia.org/wiki/Inflatable_castle) in the late 1950s when the idea got away from him. Nobody sets out to invent the bounce house. [Rent Fiesta](https://rentfiestausa.com/) is booking software for the people who ended up renting them.

It's a platform for party vendors. Planners find a service and book it, and vendors run their business from the same app, from listings through getting paid. It's one Flutter codebase that ships to iOS and Android and the web.

Under the hood it's Firebase for auth and data and Stripe for payments, with Google Maps and Places doing the work of finding vendors near you. The AI features call OpenAI from Cloud Functions on the server, so there's no API key sitting inside the app for someone to dig out. The iOS app uses [Shorebird](https://shorebird.dev/), which lets me push fixes to the Dart code without waiting on a full App Store review.

I split the app into small packages, one for bookings and others for listings, businesses, transactions, and users, so a change to how payments work doesn't ripple into the search screen.

Also, the site's meta description still says "A new Flutter project," which is the default Flutter writes when you create an app. I know.
