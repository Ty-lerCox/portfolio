---
layout: post
title: "An empty quickslot doesn't mean the item is gone"
date: 2026-11-30 00:00:00 -0500
work_period: Aug 2026
description: "How CityRPG keeps an item owned through a respawn or lost acknowledgment while Brickadia restores the equipment bar."
categories: [CityRPG]
tags: ["Brickadia", "Inventory", "State Management", "Multiplayer"]
---

When a Brickadia character respawns, a quickslot can be empty for an ordinary reason. The game has created the character and the mod has yet to restore their equipment. If the inventory system interpreted that empty slot as a player discarding an item, a successful respawn could erase something the player owned.

I gave each managed item a persistent identity and treated the ten game quickslots as places where owned items could temporarily appear. Two items of the same type could now be distinguished across operations. The game could confirm that it had placed an item into a specific slot. The inventory service could then record the assignment. A failed replacement kept the previous item owned, and a lost reply held the reservation until the original operation could be resolved.

The split mattered when I moved beyond the older primary and secondary equipment fields. I could migrate supported items and restore the desired slots after a reconnect or plugin restart. I didn't have reliable engine evidence for every possible change in the opposite direction. A missing runtime entry, on its own, therefore produced no deletion from storage. Confiscation had a separate, explicit game rule and could take precedence over a pending equip request.

I wrote cases for a repeated equip, replacing an item against an obsolete inventory revision, a lost acknowledgment and recovery of a completed operation that had left a stale lock. A dedicated case exercised the tenth slot. A synthetic startup test covered bounded restoration for fifty players. It demonstrated the service's queue behavior under that fixture. Server frame time with fifty connected players remained a separate measurement.

The result was a smaller set of supported operations with a clear meaning. The inventory could always explain what a player owned, even at moments when the game's equipment bar had only part of the answer.
