---
layout: post
title: "Replaying what the bot knew"
date: 2026-11-30 00:00:00 -0500
research_phase: "Replay instrumentation"
work_period: Oct 27, 2026
description: "An Unreal match recorder keeps the host’s view of events separate from the information a bot had at the time."
categories: ["Game AI"]
tags: ["Unreal Engine 5", "Replay", "Game AI", "Evaluation"]
---

Watching a replay from above gives me an advantage over the bot I’m trying to understand. I can see every player. The bot may have an old sighting, an approximate sound location, or no recent contact at all. I built a local replay viewer for my Unreal Search & Destroy prototype so I could pause on a decision and look at both views.

The host records what happened and keeps a separate snapshot of the information available to the bot at that moment. Seeking through the recording lets me inspect how old a report was. The viewer can explain what information was available. It leaves the question of why the bot acted open when the recording can’t answer it.

I tested the trip from packaged game to viewer with two clients driven by scripted input. Their recording contained 300 sampled frames. Nine accepted shots, seven damage events, one elimination, and the objective results reconciled with the score ledger. I also imported the same local export twice. The first import added 667 records from 20 chunks. The second recognized all 20 chunks as duplicates.

One replay looked like an example of a bot missing something obvious. When I checked its origin, the test had deliberately parked bots and moved the action outside the playable map. I kept it as a test of whether the viewer could connect an event to the preceding observation. Drawing conclusions about ordinary play would require an ordinary match.
