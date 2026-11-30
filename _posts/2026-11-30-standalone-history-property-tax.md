---
layout: post
title: 'What happens to the shop when the city takes the lot?'
date: 2026-11-30 00:00:00 -0500
work_period: 'Apr 2026'
description: 'An overdue tax bill tested how CityRPG transfers land to the city while preserving the former shopkeeper’s claim to their stock.'
categories: [CityRPG]
tags: ['Unreal Engine 5', 'TypeScript', 'Firebase', 'Game Design']
---

A player’s shop and the land under it belonged to different parts of the standalone CityRPG game. Unreal knew who owned the plot. A TypeScript business service knew who owned the storefront, what it had for sale and what was in its account. In April I wanted unpaid property taxes to have a consequence a player could understand. Changing the owner field on the plot would have answered only half the question.

I started with the amount due. For an existing lot, the city could use its most recent recorded sale price. The configured purchase price provided a fallback when there was no sale history. Residential and commercial rates came from city policy. The implementation assessed once a day, with a five-minute check for lots that needed attention.

The two clocks had to mean different things. An owner who came up short should see one overdue bill and one deadline. Running the five-minute check again should not create another bill or extend the deadline. I stored the outstanding amount and the end of a 72-hour grace period. If enough money reached the owner’s bank before expiry, the next check could collect the outstanding amount and clear delinquency. Payment updated the bank balance and the lot’s next due date in one Firestore transaction. The treasury entry followed as a separate operation.

At expiry the native property system had to release the actual plot. After a successful release, the business service closed the shop, took its goods off sale, and retained the former owner as the person who could recover its assets. The city could own a lot whose storefront was still in recovery. I gave the municipal listing a separate state so those two facts could coexist.

One regression fixture made the tradeoff visible. A commercial plot valued at 300 coins had a 24-coin overdue bill. Its shop held 15 coins and two items for sale. After reconciliation, the city owned the lot, the stock was unlisted, and recovery still pointed to the former owner. Advancing the clock and running the check again produced no second release. A separate native test released a plot and bought it again, checking the price paid and that the sale callback fired once.

That evidence covers the normal lifecycle and a repeated completed check. Releasing land in Unreal, closing a business and recording the municipal listing are separate operations. Recovering an interruption between those operations is a further engineering question. A town-hall screen that says “city-owned” needs to distinguish possession, settlement and readiness for resale if it is going to give the next buyer a reliable answer.
