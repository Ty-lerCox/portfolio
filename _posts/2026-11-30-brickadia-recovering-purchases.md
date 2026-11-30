---
layout: post
title: "A lost reply should never charge a player twice"
date: 2026-11-30 00:00:00 -0500
work_period: Sep 2026
description: "How a stored receipt lets a player recover a completed purchase after disconnecting without paying a second time."
categories: [CityRPG]
tags: ["Brickadia", "Firestore", "Transactions", "Distributed Systems"]
---

In CityRPG, a storefront purchase can finish in the database just as a player disconnects. When they return, their screen may still offer to retry. The balance and the inventory are already correct. Charging again would turn a lost message into a second purchase.

I built the financial record into the transaction that owned the original action. A storefront order could record the charge, its funding obligation and the receipt together. Each retry referred to that original operation. Putting these records in the same transaction also gave an offline reader enough information to explain how money moved between accounts, including older transaction formats.

One regression exposed an ordering mistake. Some order handlers tried to obtain the original live game context before looking for a completed receipt. A reconnect could make that lookup fail, which hid a perfectly good result. I changed the handlers so they could return the existing receipt. If the database had no receipt and the original authority was gone, the operation still stopped. A newly connected player could recover a purchase without reviving an obsolete request.

I tested the failure after the commit by hiding its response, then retrying and comparing the resulting financial state. I also interrupted transactions at different stages and checked that partial changes rolled back. The September source passed a run of 548 unit and content test programs. A separate run exercised the Firestore rules and retry behavior against an emulator.

That qualification covered existing cash transactions in a local environment. Some older in-game events had no stable identity across a restart. For those, the accounting could report what it saw, but claiming that every repeated event represented the same payment would have exceeded the evidence.
