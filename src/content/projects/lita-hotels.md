---
title: Lita Hotels
description: A robot hotel stood up in 90 days. Several robot types, an elevator on a reverse-engineered protocol, and guest requests over SMS.
status: live
image: /images/projects/lita-hotels.jpg
links: [{"label": "Watch", "href": "https://www.youtube.com/watch?v=bzdVsxfPiUs"}, {"label": "Essay", "href": "https://hook.org/anselm/essays/medium/elevator-pitch"}]
---

A delivery robot rolls up to the elevator. The doors open. The robot just sits there, waiting on a round trip to its manufacturer's cloud, which sometimes answers right away and sometimes takes a little cold-start nap first. The doors close. The robot misses its ride, and somewhere upstairs a guest is still waiting on towels.

That was the first real bug I chased at LITA Hotels, where several kinds of robots do the running around and guests ask for things by text message. The building has one elevator. The robots share it with people, who did not check in to get trapped in a small box with a confused machine.

Elevators have always had a trust problem. Elisha Otis built a business on a safety brake that stops the car if the hoisting rope breaks, and [demonstrated it at the New York Crystal Palace in 1854](https://en.wikipedia.org/wiki/Elisha_Otis). Our robots needed the same vote of confidence, minus the crowd.

## Ninety days on site

I came in through a Companion Intelligence project, and LITA ended up hiring me directly. I lived on site for more than 90 days. From January through March I worked alongside another Companion engineer. From April on it was just me, getting the whole thing ready for production, and it got there: a successful production deployment, with real guests.

The elevator talks over a protocol nobody handed us documentation for, so it got reverse-engineered. Robots can call the car and ride it up, then get off on the right floor without boxing anyone in. Anselm Hook, who worked with me there, wrote the story up as [Elevator Pitch](https://hook.org/anselm/essays/medium/elevator-pitch), which is a better title than anything I came up with.

The cold-start problem needed a blunter fix. I pushed back on running the robots through the supplier's cloud API and stock firmware, because a few seconds of random latency is the difference between catching an elevator and watching it leave. The robots run Android, so I used a custom ADB package ([Android Debug Bridge](https://developer.android.com/tools/adb), the developer back door into an Android device) to get root. Then I shut off the supplier's telemetry and put a local API on each robot. Once the command to move comes from inside the building, elevator timing stops being a coin flip.

## Spilled drinks and a very small crystal ball

Hotels get messy, and a robot that can spot the mess is more useful than one that can only carry it. I built LITA's trash and spill detection pipeline myself, end to end. The models run as [ONNX](https://onnx.ai/) (a portable format for trained models) inside a PyTorch environment, and I fine-tuned the .pt checkpoints on datasets I annotated by hand. Labeling photos of spilled drinks for hours is exactly as fun as it sounds.

The other piece I'm proud of lives in the robot orchestrator, the software that decides which robot does what and when. Inside it I built a small predictive digital twin of the one building. It predicted foot traffic and elevator use, plus when guests would check in and check out. If you know a wave of arrivals is about to hit the lobby, you don't send a robot to hog the only elevator right before it.

Companion Intelligence put together [a two-minute video of the hotel](https://www.youtube.com/watch?v=bzdVsxfPiUs). YouTube's auto-captions transcribe the soundtrack as the word "Heat," over and over, which I'm choosing to read as a review.

Ninety days turned out to be enough to stand up a robot hotel. It was not enough to stop me flinching every time those elevator doors started to close.
