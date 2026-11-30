---
layout: post
title: "Bringing a city's systems online in order"
date: 2026-11-30 00:00:00 -0500
work_period: Jan 2026
description: "How I made CityRPG report why a feature was enabled and worked out which services had to start first."
categories: [CityRPG]
tags: ["Brickadia", "Observability", "Feature Flags", "TypeScript"]
---

In January I was trying to answer a basic question about the Brickadia CityRPG mod. When an activity stopped responding, could I tell whether it was broken, turned off, or waiting for another service? For example, the business system and the timer that finished queued crafting jobs could be enabled independently. Seeing a shop open told me little about whether its orders would finish.

I started by making the running process easier to observe. I added measurements of resident memory, JavaScript heap usage and event listeners. The monitor could emit a warning at one threshold and capture a heap snapshot at another. This gave me evidence to collect while bringing a subsystem back, without requiring the entire game to be active first.

The next change made a feature's effective state explainable. The resolver returns both the boolean and the source of that decision. An operator override takes precedence over an explicit setting. Otherwise a feature can inherit a built-in fallback, then the server-wide default. Two installations can agree that a feature is enabled today and behave differently after the same configuration change. Reporting the source makes that difference visible.

I documented a recovery order that put observation and command handling ahead of the services that depended on them. Zones and player lifecycle came before activities that needed to know where someone was. The economy came before its consumers. I documented built-in defaults separately, since a list of steps for restoring a server answers a different question from what a fresh installation actually starts.

The January history establishes the implementation and its operator guidance. It supplies no before-and-after figures for memory use or recovery time. The concrete improvement was the ability to ask which component was running and why, before investigating what that component did.
