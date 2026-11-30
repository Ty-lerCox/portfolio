---
layout: post
title: 'A year of building and testing multiplayer games'
date: 2026-11-30 11:40:00 -0500
work_period: Jan–Nov 2026
description: How work on a Brickadia mod, a standalone Unreal game, and a self-play simulator changed what I build once and what I verify in each game.
categories: [Game Engineering]
tags: [CityRPG, Multiplayer, Game Design, Automated Testing, Game AI]
---

I wanted CityRPG's Brickadia mod and standalone Unreal game to share enough technology that I could afford to develop them together. Fixing an inventory layout in one place was an obvious win. Deciding which game gets to say that an item changed hands was the harder part. My Search & Destroy project gave me another version of that question. If a model learns something in a simulator, how do I tell whether that decision reaches the game a player actually sees?

## Winter and spring · Getting the game to answer small questions

In January, the Brickadia mod needed a predictable order for starting its services. In March, I split up its command handlers and put tests around the paths a player could reach. I could check what a bank command did to a test account before launching the game. [Bringing the city online]({{ '/posts/mod-history-bringing-a-city-online/' | relative_url }}) · [Testing the command refactor]({{ '/posts/cityrpg-testing-the-command-refactor/' | relative_url }})

In standalone Unreal, even a character holding an axe could pose a surprisingly precise question. The gameplay pawn and the body the player saw were separate meshes. Both could have a valid hand socket. A probe that looked at the visible body told me where the axe actually ended up. [The character animation experiment]({{ '/posts/standalone-history-character-skins/' | relative_url }})

## Summer · One interface, two games

The Brickadia Companion presented a phone as an overlay on the game. Making the phone look small still left a problem. A transparent window could still intercept mouse clicks outside its bounds. The native window had to cooperate with the Angular interface and return input to the game. That work paid off again when I replaced the standalone game's Noesis screens with Angular in WebView2. A shared screen could travel between hosts while each game kept responsibility for focus and player actions. [The phone overlay]({{ '/posts/mod-history-phone-window/' | relative_url }}) · [One UI for a mod and a standalone game]({{ '/posts/cityrpg-overview/' | relative_url }})

Freight made the limits of reuse visible. A player could prepare a delivery through the interface, but the running game had to establish which boxes reached the destination. I started with a physical delivery test. Only then did I attach a reservation and settlement to each box. The test I wanted most was a shipment with two successful deliveries and three expired boxes. An all-or-nothing answer would give somebody the wrong refund. [When three of the five boxes come back]({{ '/posts/mod-history-five-box-delivery/' | relative_url }})

## Autumn · Preserving what players already owned

I could regenerate a district from a specification. By the time someone had bought a lot and built on it, its identity mattered as much as its geometry. A map revision could look right and still put existing property at risk. I followed that problem from the generated Brickadia world to a reconstruction of the same layout in Unreal. [Generating a 390-property city]({{ '/posts/spec-driven-cityrpg-worlds/' | relative_url }}) · [Rebuilding an inhabited city]({{ '/posts/brickadia-preserving-a-lived-in-city/' | relative_url }})

When I moved part of the backend, six existing Companion links gave me something concrete to check on both sides of the release. When I ported the bank, I made a one-dollar deposit and withdrawal, restarted the server and client, and recovered the original receipts. When the shop's progression rules changed, players still needed to receive what they'd already ordered. Each case started by identifying something a player should be able to come back to. [Moving the backend]({{ '/posts/brickadia-live-backend-migration/' | relative_url }}) · [The bank reconnect test]({{ '/posts/unreal-bank-after-reconnect/' | relative_url }}) · [Honoring old orders]({{ '/posts/brickadia-changing-player-progression/' | relative_url }})

## Search & Destroy · Following a learned decision into Unreal

I trained a team under partial information, compared self-play methods, and edited weights to see whether particular choices changed. In one matched Unreal evaluation, the trained candidate won twelve of sixteen rounds where its starting model won eight. A later component offered a caution when reading those numbers. It loaded successfully during a playtest, yet changed zero executed moves across seventeen finished rounds. Recording what the controller accepted gave me a way to tell those experiments apart. [The three research phases]({{ '/posts/training-a-search-and-destroy-agent/' | relative_url }}) · [Replaying what the bot knew]({{ '/posts/snd-replay/' | relative_url }})

The same habit changed how I test ordinary multiplayer features. A server can record two events correctly and leave a player looking at two contradictory notices. That's the bug that finally convinced me to keep the screenshot alongside the assertions. [The server passed. What did the player see?]({{ '/posts/testing-what-the-player-sees/' | relative_url }})
