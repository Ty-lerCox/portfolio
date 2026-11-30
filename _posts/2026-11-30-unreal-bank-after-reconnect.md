---
layout: post
title: 'A deposit must survive a lost reply'
date: 2026-11-30 00:00:00 -0500
work_period: 'Oct 2026'
description: 'A one-dollar deposit and withdrawal test whether an Unreal teller can recover balances and receipts after a player reconnects.'
categories: [CityRPG]
tags: ['Unreal Engine 5', 'Multiplayer', 'Persistence']
---

The first time I opened the bank in standalone CityRPG, the interface looked familiar. It was the Angular bank screen I had brought over from the Brickadia mod. The interesting work began after clicking Deposit. If the server moved the money and the reply went missing, reopening the teller had to show where the money actually went.

I gave one component ownership of both the wallet and the bank balance. It records money in integer cents. A transfer carries an operation identity, and a successful settlement writes a receipt with the resulting revision. If the client loses the result, it can ask about that original operation. Reapplying the displayed change locally would leave the screen looking plausible while the underlying accounts drifted apart.

The physical teller mattered too. Reading balances through a phone and moving money while standing at a bank are different player actions. In Unreal, a fresh interaction with the bank establishes the authority to use its teller. Restoring a character after a restart recovers their balances and the existing receipts. They have to interact with the bank again to make another transfer.

For the acceptance run I deposited one dollar and withdrew one dollar. Then I started fresh server and client processes, reconnected, and checked what each layer could see. The HUD showed the correct cents. The earlier withdrawal could be recovered, the two receipts survived, and the inventory I had already saved remained intact. Rejected inputs and competing or repeated operations also had automated coverage.

That was a small local bank test by design. A round trip that ends on the starting balance makes an especially good test when I can also prove that exactly two operations occurred and both still exist after restart.
