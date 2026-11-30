---
layout: post
title: 'Voyages & Sea Exploration'
date: 2025-09-07 10:47:58 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Aug 2025
description: "How the August 2025 Brickadia mod organized a voyage and split its cargo between a captain and crew."
date_label: First portfolio record
categories: [CityRPG]
tags:
    - CityRPG
    - Game Development
image:
    path: /assets/img/cityrpg-voyage-1.jpg
    alt: 'CityRPG homepage'
---

In August 2025 I added voyages to the Brickadia version of CityRPG. A captain could organize a crew for a resource trip, choose how to compensate them and assign a ship. A voyage carried a record of who joined and how much time each crew member spent aboard.

## Recruiting and departing

The captain created a voyage with `/voyage create`, chose a ship and shared the voyage’s four-character code. Players could enter that code to join. The start check counted the captain toward both the minimum crew and the ship’s capacity. A captain who recruited enough people for one ship could still have too many for another.

![Voyage creation screen](/assets/img/cityrpg-voyage-create.webp)

## The cargo and the crew’s share

The resource guide placed trees on the main island and stone on voyage islands placed by a server administrator. A stone block took five accepted hits and could yield stone or a gem. Gathered materials could go into ship storage for the return trip.

A captain could choose a wage per minute or reserve a percentage of the cargo for the crew. In the wage model, the service paid crew members for whole minutes aboard. In the cargo model, it calculated a pool from the stone and lumber in the hold. Each crew member’s share depended on their recorded time relative to the others. The captain retained the remaining materials, including pieces left over after rounding.

## Voyage commands in the August build

| Action | Command |
| --- | --- |
| Choose a ship | `/voyage set-ship <shipId>` |
| List voyages and inspect a crew | `/voyage list` and `/voyage info <id>` |
| Join a crew | `/voyage join <id>` |
| Depart or settle the trip | `/voyage start` and `/voyage end` |

![Voyage management screen](/assets/img/cityrpg-voyage-manage.webp)

The compensation choice changed what a recruit agreed to. A wage gave the crew a return for time aboard. A cargo share tied that return to what everyone brought home.
