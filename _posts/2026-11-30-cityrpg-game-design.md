---
layout: post
title: 'Who gets to build the city?'
date: 2026-11-30 00:00:00 -0500
work_period: May–Nov 2026
description: 'How a plot, a spare handaxe, and a shop on the corner give CityRPG players a hand in designing the city they share.'
categories: [CityRPG]
tags: [Game Design, Multiplayer, Sandbox, Player Economies]
image:
  path: /assets/img/cityrpg-home-embedded.png
  alt: 'A tree-lined plaza in front of City Hall in the Brickadia version of CityRPG.'
---

I want someone to be able to give directions in CityRPG by saying, “Turn at the tool shop.” A street sign can tell you where to turn. For a shop to do the same job, somebody has to open it, decide what to stock, and give other people a reason to remember the corner.

Cops and criminals are an easy way into this kind of game. Kefir’s *ROB RUN*, for example, brings together heists, policing, and hideouts that players can build and raid. The question I kept coming back to for CityRPG was what it would be like to play the person who owns the shop everybody runs past during a chase. [ROB RUN on Steam](https://store.steampowered.com/app/4262460/ROB_RUN/)

## What belongs to the player?

In the Brickadia version of CityRPG, a player can walk onto a commercial lot that’s for sale, buy it, and choose a specialty for their storefront. A tool shop and a farming shop have access to different specialist stock. Goods bought for the shop stay there until someone collects or buys them. Across the street, residential lots stay residential. I decide where commerce is possible. The people who take those lots decide which businesses their neighbors will find there.

In the standalone Unreal game, an owner can also position and rotate prefabricated structures inside their plot. I supply the building pieces and set the property line. A player chooses the arrangement, and that layout persists for their next visit. That division of work is deliberate. A neighbor needs to be able to build right up to their own boundary and trust that what they put there will still fit tomorrow. [How placement works in standalone CityRPG](https://ty-lercox.github.io/portfolio/posts/cityrpg-server-authoritative-prefab-placement/)

## An imagined afternoon at the tool shop

Imagine a newcomer in Brickadia who wants to try logging. The tool-shop owner has a spare handaxe in their carried inventory. The two meet outside, agree on a price, and both confirm the trade. The newcomer has the optional *Make a Player Trade* quest pinned. The shopkeeper can take part simply because they’d like the sale.

The handaxe changes hands and the newcomer’s quest advances. Those are rules I wrote. Now imagine that evening, when somebody asks where to get their first tool. The newcomer remembers the owner and sends them to the same corner. That recommendation is a story the two players made together. I supply the game’s formal quests and NPC dialogue. Giving residents an editor to publish their own would be a separate design project.

The shop also gives the cops-and-criminals game a stake in the same street. When a storefront robbery starts, police get a temporary marker at that property. It tells them which business needs a response. They still have to work out who was involved. The address someone remembers from buying a handaxe can become the address they recognize on a call.

## Who makes the handaxe?

The two versions explore different answers to how a shop gets its stock. Brickadia’s current Cash Catalog sells finished goods at eligible locations. A handaxe is a direct purchase. Other items require a blueprint first, and buying an item from another player’s stock doesn’t grant the buyer that blueprint.

In the standalone prototype, I tested storefront crafting with a wooden pickaxe. Two logs and two stone from shop stock make one pickaxe for that shop. I set the recipe and its cost. The interesting decision for the owner is whether another pickaxe is worth more to their neighbors than those materials are worth on the shelf.

That’s the test I use for a new CityRPG feature. Once one player has made a choice, what can somebody else do with it? A builder can leave a place worth visiting. A shopkeeper can leave a tool for the next arrival. Given enough reasons to come back, players can give a corner a name of their own.
