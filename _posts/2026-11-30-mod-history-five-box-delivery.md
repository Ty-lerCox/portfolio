---
layout: post
title: "When three of the five boxes come back"
date: 2026-11-30 00:00:00 -0500
work_period: Jul–Aug 2026
description: "The CityRPG freight prototype reserves materials for five physical boxes. Each box needs its own delivery or refund decision."
categories: [CityRPG]
tags: ["Brickadia", "Game Systems", "Firestore", "Transactions"]
---

The delivery prototype I built for Brickadia CityRPG started in two places. In the Companion, a player can prepare cargo from materials they own. At a terminal in the game, the shipment becomes five physical boxes. Between those two moments the player can leave, the game can stop responding, or only some boxes can reach their destination. A single “finished” flag would lose the distinction between a successful delivery and a partial refund.

In July I built a test path that checked whether cargo had been loaded into the assigned vehicle and stayed at its destination long enough. I kept money out of that first version. The game still needed a reliable way to say which physical object it had moved.

The August implementation split the reserved resources into five exact shares. Preparing the shipment reserved the materials once. The terminal consumed that reservation while creating the order and its five cargo records. Each confirmed delivery settled one share. When an order expired, the system had to confirm removal of each outstanding box before returning its materials. A lost reply could leave an order waiting for reconciliation. Issuing a refund immediately could leave both the usable box and its ingredients in circulation.

One test put two boxes through settlement and three through expiry. It checked that the two settled shares stayed consumed, the remaining three were refunded, and reprocessing the expiry added nothing to the inventory. Another interrupted cleanup to check that the order stayed pending. These are examples from the implementation suite. They exercise consequences that five successful deliveries would never reveal.

The source established how to account for partial outcomes. The catalog values were provisional, and the August implementation record alone cannot tell how often human players completed a route or what they earned per hour.
