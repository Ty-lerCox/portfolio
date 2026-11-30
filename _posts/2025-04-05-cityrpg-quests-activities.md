---
layout: post
title: 'Quests & Activities'
date: 2025-09-07 10:47:58 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Aug 2025
description: "How the first CityRPG quest log recognized a stone delivery and why a bank heist needed a different set of rules."
date_label: First portfolio record
categories: [CityRPG]
tags:
    - CityRPG
    - Game Development
image:
    path: /assets/img/cityrpg-quests.png
    alt: 'CityRPG Quests & Activities'
---

Two activities in the August 2025 Brickadia mod asked players to bring something back to the city. A greeter could ask for stone. A bank heist could send someone running from the bank with dirty money. From the player’s point of view, both had a beginning and a payoff. The game needed different evidence to decide when each was finished.

## A delivery in the quest log

The Angular quest log tracked an active quest, individual objectives and completed quests. In Stone Run, the player spoke to the greeter, collected stone and turned it in. The quest service checked the count in the player’s inventory as it changed. Having enough stone satisfied the collection step. The delivery had its own completion action.

The tests exercised Stone Run and a corresponding Lumber Run. Another case finished a repeatable onyx delivery, then started it again. Keeping the repeatable quest separate from its last completed attempt gave a player a reason to return to the same character.

## Reading the quest log

Each entry showed the description, any listed rewards and the objectives. For a collection objective the player saw a count, such as the twelve stone required in the Stone Run test. The log marked completed steps and distinguished a finished one-time quest from a repeatable quest the player could start again.

## A bank heist in the running game

The heist service checked the player’s role, hunger and inventory. Starting the heist consumed a laptop and increased the character’s wanted level. The service tracked whether the player stayed in the bank during the setup and presented a timed puzzle. Solving it opened the escape stage. A successful escape credited dirty money and awarded crime experience.

The distinction mattered when writing tests. A quest could inspect a saved inventory count. A heist also needed to know where the character was and which stage of the attempt they had reached.
