---
title: Street Art iPad App
description: Mr. Brainwash Paints. An easy Photoshop-style toy preloaded with his assets, splatter brushes, stencils, and layers.
status: live
image: /images/paintapp-still-1.png
links: []
---

The README for my second attempt at this app starts with: "This is my second take at the brainwash app: The cleaned up version. it is not going so well."

Reader, it went fine eventually.

Mr. Brainwash Paints is an iPad app that works like a stripped-down Photoshop, preloaded with Mr. Brainwash's own art. You get his brushes and splatters, stamps, stencils with masks and overlays, and a set of walls to paint on. Everything sits on layers, so you can stack a stencil over a splatter and move things around until it looks like something he'd sign. The asset folders also include a font called Dirty Ego, which is the best font name I've ever had to type into a config file.

There was an older version written in Objective-C, built as an internal tool for his studio. This one is Flutter. I wrote some ground rules into that README while figuring it out. When you add a new layer, a bottom sheet slides up with only the settings that make sense for that kind of layer. And one rule I still like: "There is no global undo button."

That rule has a few precedents in the wild. [Undo](https://en.wikipedia.org/wiki/Undo) is old software history: Brown University's FRESS editor is reported to be the first with it, in the late 1960s, and the Bravo editor at Xerox PARC had one by 1974. Street art never got the feature. In 2018 a Banksy canvas [shredded itself](https://en.wikipedia.org/wiki/Love_Is_in_the_Bin) just after it sold at Sotheby's for £1,042,000, and nobody in the room hit Ctrl+Z.
