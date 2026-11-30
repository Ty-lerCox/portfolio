---
layout: post
title: "Finding a road in a city made of bricks"
date: 2026-11-30 00:00:00 -0500
work_period: Sep–Oct 2026
description: "I extracted roads from a Brickadia save so players could follow routes and share in-game waypoints from a conversation."
categories: [CityRPG]
tags: ["Brickadia", "Pathfinding", "Angular", "Web Workers"]
---

The bank and police station in Brickadia CityRPG are easy to mark on a map. Drawing a route between them is harder. A gray brick might be a road, a roof or a piece of trim. Two streets can share the same map coordinates at different heights. A line that looks plausible from above can send a player through a building.

I built an offline extractor from a frozen city save. It selected plausible road surfaces using shape, collision and material, sampled them at half-meter intervals, and checked headroom and usable width. The resulting graph contained 22,579 points. Four example routes followed connected surfaces, including a descent from a raised rental lot. Three independent builds produced the same route distances and graph dimensions. Where a surveyed road ended short of the destination, the interface told the player to finish the approach.

The browser downloaded the compressed graph and ran route searches in a worker. The minimap and expanded map could share the existing stream of in-game positions. I tested stacked roads, delayed route results, a player leaving the route, and arrival at the wrong elevation. The graph was usable for a driving trial, while individual streets still needed someone to drive them.

Later I let players share an in-game location in a conversation. A message carries a snapshot of the position at the moment it was sent. Tapping it sets the recipient’s waypoint, so the same destination appears on their minimap and full map. A test confirmed that retrying the send preserved the original pin. Another confirmed that removing someone from a group revoked access to its messages. The published web update kept all seven existing account links intact.
