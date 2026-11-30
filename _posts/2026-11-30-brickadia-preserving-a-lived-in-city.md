---
layout: post
title: "Rebuilding a city after people have moved in"
date: 2026-11-30 00:00:00 -0500
work_period: Sep–Oct 2026
description: "How I checked a world update against player-owned builds and caught 280 broken connections before adding Sunhaven’s garden plots."
categories: [CityRPG]
tags: ["Brickadia", "Procedural Generation", "Data Integrity", "Game Systems"]
---

City Forge can regenerate Sunhaven from a specification. Once people have built there, the input to the next version includes work the generator has never seen. A player’s storefront may contain bricks placed by a collaborator, wiring that crosses a lot boundary and a property record that still points to yesterday’s map. Losing any one of those can leave a building standing but unusable.

For one proposed city update, I wrote a verifier that compared the game’s saved-world records before and after generation. It allowed only the planned changes to property-zone components and checked every other active payload. The archived candidate preserved the brick, owner, entity and wire records exactly. All 390 generated property zones, 20 rental pads and eight bus stops still had their expected identities.

I held that candidate back. The database contained 52 protected property records outside the generated lot list. Their recorded bounds were empty in the archived save, but the archive could not tell me whether anyone had built there since. The next step required a fresh world save matched to the current property records. I documented how to carry over a connected player build as a unit, including collaborators’ pieces, attachments and both ends of its wires.

A separate September release added 20 garden plots while retaining the city’s 390 existing property IDs. Its first engine load rejected 280 connections because invisible control bricks overlapped solid ground. I moved those bricks, loaded the candidate again, then checked the world after the running game saved it. The saved version contained all 220 garden components and all 280 connections.

The garden release established that a specific addition could survive a real load and save. The earlier held candidate established a different boundary. Exact preservation of an archive is valuable evidence, and its timestamp determines which players’ work it can actually protect.
