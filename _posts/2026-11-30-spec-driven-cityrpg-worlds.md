---
layout: post
title: 'Generating a 390-property city from a spec'
date: 2026-11-30 00:00:00 -0500
work_period: Jul–Oct 2026
description: How I placed neighborhoods, civic services and forests in Brickadia, then brought Sunhaven’s layout into a standalone Unreal prototype.
categories: [CityRPG]
tags: [Procedural Generation, Brickadia, Unreal Engine 5, Python, Game Development]
---

Moving a neighborhood in Sunhaven also moves its storefronts, road entrances and property boundaries. Placing those by hand would make each revision expensive. I wrote City Forge to build the Brickadia world from a versioned specification and record where everything went. In October, I used those positions to reconstruct the city in Unreal.

## Give each district a job

For the September regional build, I wrote the layout in `region.sunhaven-districts-v15.json` and used `regional-native-v15.json` to turn the plan into a Brickadia world. I gave Sunhaven 50% more dry land than its earlier layout while keeping doors, lanes and individual buildings at their authored sizes. A four-lane ring linked five outlying districts to the civic center. Each district got one gateway, an easy landmark for a new player and a deliberate bottleneck for traffic. Business and industrial describe land use in the plan. The world build leaves property registration to the backend.

| District | What I placed there |
| --- | --- |
| Cedar and the Highlands | 110 residential lots in the west and 140 in the north. Their shallow, 320-unit-deep lots fit along narrow local streets. |
| Harbour Market | 68 commercial lots south of the ring. Double the residential depth left more room behind each storefront. |
| East Business Park | 48 square, 640-unit-wide plots on the east side, with a gateway to the northeast junction. |
| Foundry Peninsula | 24 industrial plots in the southeast. Two-lane local streets served lots four times as deep as the residential ones. |
| Civic center | Eight public and landmark sites, including the bank where players arrive, the hospital and the courthouse. I reserved this space for services. |

<figure>
  <a href="{{ '/assets/img/worlds/sunhaven-district-plan.webp' | relative_url }}"><img src="{{ '/assets/img/worlds/sunhaven-district-plan.webp' | relative_url }}" alt="Plan of Sunhaven showing the central road ring, six districts and rows of individual plots." loading="lazy"></a>
  <figcaption>Sunhaven’s September 2026 district plan. The Foundry’s broad industrial lots and Cedar’s narrow frontages come from the same placement rules with different dimensions.</figcaption>
</figure>

## Test the road a player will use

The first district plan had roads that looked connected from above. In Brickadia, a sloping approach met the curved main road at the wrong height. A map could show two centerlines meeting while a player driving across them would hit a step.

I rerouted the Highland and Market approaches and added level landings before the ramps. The generator rejects a connector if the remaining run is too short to keep its grade at or below 10%. Then I read the geometry back out of the exported world and sampled the driving lanes and property entrances. The accepted build passed all 999 lane and arrival checks and all 390 property ramp checks.

I placed the forest after the streets and plots were fixed. The ecology pass grouped 320 harvestable trees into 57 groves, checked their roots and interaction areas against the stepped ground, and kept 128 palms along the shore. A second run reproduced the same world file byte for byte. An isolated Brickadia server loaded that file successfully.

## Make neighboring terrain tiles agree

The standalone Unreal game had a different problem. In July I built a 96-meter terrain prototype called `GoldenSectorV1`. Its `LevelSpec.json` defines nine 32-meter tiles and describes the land in features a designer can edit, including a ridge, a mound and a cove. Every tile samples one height function on a shared grid. The collision mesh uses the same vertices a player sees.

<figure>
  <a href="{{ '/assets/img/worlds/unreal-terrain-grid.webp' | relative_url }}"><img src="{{ '/assets/img/worlds/unreal-terrain-grid.webp' | relative_url }}" alt="Terrain height preview of the nine-tile Golden Sector prototype." loading="lazy"></a>
  <figcaption>GoldenSectorV1, July 2026. The compiler compared 204 points along 12 shared edges. Every pair agreed in both height and surface normal.</figcaption>
</figure>

In October I brought the two efforts together. I took a later Sunhaven layout as a fixed reference and compiled its 312 road segments, 390 plot shells, eight civic sites and 320 resource trees into a separate Unreal review level. I could now replace the bank’s materials and meshes while checking its entrance, neighboring plots and approach against the same measured street. The prototype established their relative positions. Scale at player height and moving assemblies still needed their own review.

<figure>
  <a href="{{ '/assets/img/worlds/unreal-sunhaven-import.webp' | relative_url }}"><img src="{{ '/assets/img/worlds/unreal-sunhaven-import.webp' | relative_url }}" alt="Unreal review level showing a circular civic center and the five surrounding neighborhoods laid out on the island." loading="lazy"></a>
  <figcaption>The October Unreal review level. The civic ring, district entrances and rows of plots can be traced back to the Brickadia layout.</figcaption>
</figure>
