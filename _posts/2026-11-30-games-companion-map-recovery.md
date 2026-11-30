---
layout: post
title: "Keeping the map open when its 3D view fails"
date: 2026-11-30 00:00:00 -0500
work_period: "Sep 2026"
description: "How the Brickadia Companion handles missing heading data, falls back to a 2D map, and restores 3D in place after graphics failure."
categories: ["CityRPG"]
tags: ["Brickadia", "Angular", "WebGL", "Automated Testing"]
---

A player browsing the city map can stop moving their character, lose a heading update, or lose the browser’s graphics context entirely. Those cases looked too much alike in the Brickadia Companion. Missing direction data could flatten a perfectly good 3D map, while a real rendering failure could leave the player wondering why the view had changed.

I made the map handle those cases separately. Without a heading, the compact map can still show the city with a fixed orientation. If the graphics context disappears or the terrain fails to load, it switches to a working 2D view and offers **Retry 3D**. Retry rebuilds the canvas and reloads terrain in place, so the player can keep the phone open. A late notification from an old canvas can’t knock out the replacement.

I tested the distinction in the actual Angular component. The offline browser run included 23 visual cases, among them missing heading, a denied terrain request, graphics context loss, and recovery. The combined map and app-shell suite passed all 165 tests at that revision. I also checked the published assets in an isolated instance of the browser engine used by the Companion. It kept the map in 3D without heading data and recovered when I forced the graphics context to disappear.

Calling those cases out separately gave the Retry button a clear meaning. It’s there when the renderer needs another try. A character standing still can keep looking around.
