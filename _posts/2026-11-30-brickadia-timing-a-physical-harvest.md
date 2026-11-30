---
layout: post
title: "Why a log took six seconds to appear"
date: 2026-11-30 00:00:00 -0500
work_period: Aug–Oct 2026
description: "Timing the interval from the final hit to the game’s confirmation of a log spawn revealed where Firestore reads were delaying the harvest."
categories: [CityRPG]
tags: ["Brickadia", "Performance", "Firestore", "Observability"]
---

In Brickadia CityRPG, cutting down a tree produces a log that players can pick up. A player feels the gap between the final hit and the log appearing. I measured from that hit to the running game’s confirmation that it had spawned the log. One live development run took 6.447 seconds. Looking at the animation or the game server’s frame rate would have missed most of that wait.

I added timestamps through the entire action, including the inventory and quest work, the decision to admit another physical object, dispatch to the game, and confirmation that the object had appeared. The first improvement brought the observed time down to 3.340 seconds. Only 104 milliseconds of that was the game creating the log. The backend spent more than two seconds settling the harvest.

I changed the Firestore transaction to read independent documents together. It could now prepare the cargo reservation alongside experience and quest evidence. It still had to finish checking all those inputs before it could write the result or ask the game to create anything. In the next live comparison, the transaction retried once and the game confirmed the spawn after 2.238 seconds. The player also saw the improvement. Two completion events for the harvest produced one spawn command and one receipt.

I had learned to give those checks veto power in an earlier, separate scheduling experiment. The server stayed up and the static tests passed, yet a controlled reconnect produced five operations whose outcomes I could no longer attribute. I stopped the planned half-hour trial about ten minutes in and rolled back the scheduling change.

The October harvest measurements are individual samples from the development server. The improvement was visible during the test, and the trace identified where the remaining time went. A sustained latency target would need many harvests with different player counts and different levels of database contention.
