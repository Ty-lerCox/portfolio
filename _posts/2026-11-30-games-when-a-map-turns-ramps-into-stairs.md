---
layout: post
title: "When a map turns ramps into stairs"
date: 2026-11-30 00:00:00 -0500
work_period: "Sep 2026"
description: "A false cliff on the 3D city map led me to change how the Companion represents ramps and to check 14,012 sampled heights."
categories: ["CityRPG"]
tags: ["Brickadia", "Cartography", "Geometry", "Automated Testing"]
---

A raised road in CityRPG could look perfectly ordinary in the game and acquire a cliff on the Companion’s 3D map. A second giveaway was a smooth ramp that turned into a flight of shallow steps. A sharper texture would still have drawn both shapes. The geometry underneath it was wrong.

The first version estimated the ground under nearby surfaces, then subtracted that estimate to obtain their heights. The estimate changed along a road as its width changed. The ramp had a different problem. Treating each sampled patch as a flat top put a vertical edge between neighboring patches of what should have been one slope.

I changed the surface compiler to keep absolute elevation and the direction and steepness of each ramp. It joins patches that share a plane and adds a wall where the elevations genuinely break. One small regression test gives it a ramp twenty samples wide. The expected result is one sloped face, two triangles, and zero walls. Another joins a ramp to flat road at each end and checks the seams.

For the September Sunhaven map, I checked the compiled result against 14,012 sampled heights. The largest discrepancy was less than a quarter of a map pixel at the chosen scale. The compressed mesh occupied about 1.59 MB. A more aggressive simplification punched holes through narrow pieces of terrain, so I kept them.

The output represents the top surface visible from above. That makes it useful for keeping a map marker aligned on a raised street. The map can show the roof of a building without claiming to know which floor a player is standing on inside.
