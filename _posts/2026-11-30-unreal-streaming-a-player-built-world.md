---
layout: post
title: 'Saving the block a player changed'
date: 2026-11-30 00:00:00 -0500
work_period: 'May–Jun 2026'
description: 'Moving a wall across a cell boundary exposed what an Unreal server needed to save and what nearby players needed to see.'
categories: [CityRPG]
tags: ['Unreal Engine 5', 'Multiplayer', 'Persistence']
---

A player moves a wall across the street. How much work should that create for the server? In the first version of my standalone CityRPG game, buildings came back as replicated Unreal actors when the world started. That was an easy model to reason about on an empty map. Every structure someone left behind made the next startup more expensive, even if nobody went near it.

I separated a building's identity from the actor that draws it. Each saved object has a stable identity and belongs to a spatial cell. The server loads a lightweight world index, then brings objects into the simulation as players approach. A replication graph tracks nearby cells separately for each connection. Two people on opposite sides of the city can now receive different sets of buildings from the same authoritative world.

The wall crossing the street exposed the detail I most wanted to get right. If the old cell alone reaches disk, the wall can disappear. If only the destination reaches disk, it can appear twice. I tracked changes on both sides of a move and gave the save operation a record of the cell payloads that belong together. That also let ordinary edits save the affected cells independently. Groups and objects attached to ships needed explicit identity rules because their membership can outlive the actor or location that originally represented them.

I kept the 32- and 256-actor probe results as baselines. The probes checked what a nearby connection received and whether distant objects leaked into its view. Those runs gave me evidence for the routing and persistence design. Capacity planning still needed a densely populated city and a longer soak with players moving between regions.
