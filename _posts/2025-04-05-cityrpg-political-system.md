---
layout: post
title: 'Political System'
date: 2025-09-07 10:47:58 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Jul–Aug 2025
description: "How the Brickadia mod’s individual mayoral election evolved into a contest between player-founded nations."
date_label: First portfolio record
categories: [CityRPG]
tags:
    - CityRPG
    - Game Development
image:
    path: /assets/img/cityrpg-election-details.png
    alt: 'CityRPG Election Details'
---

CityRPG tried two versions of elected government in the summer of 2025. In the July Brickadia mod, a player could enter a mayoral election and other players voted for an individual candidate. By the end of August, a nation’s founder could enter on behalf of the nation. Voters were choosing which group would lead the city.

## A vote for a nation

The founder entered a nation with `/election run` while the election was open. The default entry fee was $100 from the founder’s in-game bank, and the default candidate limit was five nations. Each voter could cast one ballot with `/election vote <nationName>`. The service checked the candidate and the voter’s prior ballot together when it saved a vote.

The nation with the most votes won. If two tied, the earlier registration took precedence. The system stored the winning nation as the city’s leader, so the result could outlast the game session that produced it.

## What the winner could change

The city administration commands let the leading nation’s founder set prices for resources such as stone and lumber, post a city contract, and manage tax rates by category. Food, weapons and services appeared separately in `/cityadmin tax list`. A business could feel the result at its counter when a customer bought a meal.

## Impeachment and accountability

Citizens also had a way to challenge the result. The impeachment service counted distinct votes against the sitting government and charged voters an in-game bank fee. Its default threshold was three votes. The size of the online population did not determine how many votes removal required.
