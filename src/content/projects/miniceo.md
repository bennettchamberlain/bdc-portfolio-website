---
title: miniCEO
description: A sales CRM that keeps the pipeline simple and does the busywork underneath. The product and the site.
status: live
image: /images/projects/miniceo-site.png
links: [{"label": "Site", "href": "https://miniceocrm.com/"}, {"label": "App", "href": "https://app.miniceocrm.com/"}]
---

"Met Sarah at open house, interested in 3-bedroom, budget is $500K, wants to move by spring."

That's a whole CRM entry. You type it the way you'd text a coworker, and miniCEO pulls out the details and rates how hot the lead is. Then it sets the follow-up reminder for you. Nobody has to hunt for the "Lead Source" dropdown and then forget to call Sarah anyway.

I build miniCEO with Tom Romanelli. It's a sales CRM with an AI assistant named miniMI doing the paperwork in the background. The [app](https://app.miniceocrm.com/) is Flutter, with Supabase underneath. The [marketing site](https://miniceocrm.com/) is Next.js, since a page that needs to show up in search has different needs than an app you live in all day.

The features have names that look like someone leaned on the caps lock at random: newLEAD, pipeLINE, coldCALL, emailME, and myDAY. newLEAD is the Sarah example above. pipeLINE is the lead database, and you search it in plain English ("Show me Zillow leads from last week"). coldCALL is one button that tells you who to call next. emailME writes personalized emails to a group of leads, so "everyone interested in single-family homes" turns into a batch of messages that each sound like you meant them. myDAY is the morning plan.

## Why bother

Sales has [Glengarry Glen Ross](https://en.wikipedia.org/wiki/Glengarry_Glen_Ross_(film)) ("Coffee is for closers.") and a century of mythology about the closer. The closer still has to update the CRM afterward, and most CRMs make them type. The idea with miniCEO is to keep the surface boring on purpose and push the work underneath it, where a model does the data entry and you do the talking.

The hard part is the extraction. "Budget is around 400" means $400K in real estate and four hundred dollars almost everywhere else. Software has been losing to this exact problem for a while: [Mars Climate Orbiter](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter) was lost in 1999 after one piece of software produced thruster data in pound-force seconds where another expected newton-seconds. Our version is a lead and not a spacecraft, but a CRM that guesses wrong is still worse than a blank field. Tom does a lot of the testing, which mostly means finding new ways to describe a lead that I didn't think of.

There are four repos on my GitHub with some version of miniCEO in the name. One of them describes itself as "Version 3" and is not the current one. CRMs are hard.
