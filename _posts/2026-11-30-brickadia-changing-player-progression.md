---
layout: post
title: "The new shop still owed players their old orders"
date: 2026-11-30 00:00:00 -0500
work_period: Nov 2026
description: "How I moved CityRPG equipment into a personal catalog while preserving crafting jobs players had already started."
categories: [CityRPG]
tags: ["Brickadia", "Game Design", "Firebase", "Inventory"]
---

A new player in CityRPG used to encounter property and storefront requirements on the way to buying equipment. I changed the starting loop so a player could buy a hand tool, harvest resources, sell them to the city and spend the proceeds through a personal catalog. Buying a blueprint unlocks an item permanently. Buying the item itself is a separate purchase.

The difficult part was deciding what happened to old orders. Closing the storefront crafting screen could stop someone from placing a new order. It could also strand a player whose crafting job was already in the queue. I kept recovery for accepted jobs and their receipts, including completions that arrived while the player was offline. New requests went through the personal catalog. The interface could recover a pending purchase after a refresh without another debit.

I tested competing blueprint unlocks and repeated purchase requests against the Firestore emulator, then checked the wallet, the item grant and the receipt together. A separate test interrupted an old crafting completion and verified that a retry delivered it once. Testing the release package uncovered a different failure. An incremental build could leave a retired quest file in the bundle. I corrected the packaging step and added a comparison between the source catalog and the packaged copy.

The November release went to the Companion website and the stock development game server. Six catalog-dependent Functions were updated, all seven existing Companion links survived, and a release audit checked 152 player quest references. On November 16, the in-game walkthrough was reported complete, including the physical harvest and equipment steps the database checks could only approximate. Two-player testing remained open, and the walkthrough supplied no estimate of how long a typical new player would need.
