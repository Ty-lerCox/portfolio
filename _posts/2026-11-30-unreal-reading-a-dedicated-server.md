---
layout: post
title: 'What happened to the server between playtests?'
date: 2026-11-30 00:00:00 -0500
work_period: 'Jun 2026'
description: 'How frame-time thresholds and actor counts gave me a record of what happened on a dedicated server between playtests.'
categories: [CityRPG]
tags: ['Unreal Engine 5', 'Dedicated Server', 'Grafana', 'Observability']
---

I had a capture tool for a slow Unreal editor session. It could tell me when a hitch happened during a repeatable test. The dedicated server raised a different question. If a playtester noticed a hitch ten minutes ago, what would I still be able to inspect?

I added a small metrics endpoint to the CityRPG server process. It records the people connected, actors and pawns in the world, memory use, and recent frame timing. A local Grafana Alloy collector reads the samples and forwards them to a dashboard. Keeping the collector separate gave the game one job: describe the state it can actually observe. Configuration and the credentials for forwarding that data stay with the collector.

I put frame timing on the dashboard in several forms. An average gives a broad sense of load. A 95th percentile shows what the slower end looked like. Counters record how often frames crossed 33, 50, and 100 milliseconds. If one long frame disappears into an otherwise healthy reporting window, the threshold counter still moves. I can read that beside the player and actor counts before deciding which case to reproduce in the profiler.

The design also constrained what the server could report. Build, environment, map, and a small set of statistic names make useful series. A label for each player or world object would let the number of time series grow with the game. I kept those identities out of the metrics.

This work produced an instrumented dedicated-server build, collector configuration, and dashboard. The measurements narrow down the next investigation. They do not establish a production uptime record or a frame-time improvement.
