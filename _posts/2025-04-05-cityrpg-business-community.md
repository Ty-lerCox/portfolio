---
layout: post
title: 'Business & Community'
date: 2025-09-07 10:47:58 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Aug 2025
description: "How a Brickadia CityRPG shop priced a sale, paid its members and notified its owner in the August 2025 build."
date_label: First portfolio record
categories: [CityRPG]
tags:
    - CityRPG
    - Game Development
image:
    path: /assets/img/cityrpg-business-cut.png
    alt: 'CityRPG Business & Community'
---

In the August 2025 version of CityRPG for Brickadia, a business had a bank balance, an owner and stock of its own. A player could found one alone, then invite other players to join. The business screen let members accept an invitation, change roles and set compensation. That distinction mattered at the counter. The person making a sale might be an employee of the shop that owned the goods.

## Starting or joining a business

The founder used `/bizcreate <name>` and received a business ID for sales. An invited player could inspect pending invitations with `/bizinvites` and join with `/bizaccept <name or ID>`. Keeping an invitation separate from membership meant the founder could offer someone a position without enrolling them automatically.

## Following a sale

A player who interacted with a shop’s weapon sign saw a price and a prompt to confirm with `/yes` or cancel with `/no`. The game checked whether the business had the item in stock. Its price combined the base cost, the shop’s markup and the city’s tax for that category. Once the sale went through, the buyer’s wallet paid the total, the business received the base price plus markup, and the city received the tax. The owner also received an inbox message about the sale.

Food purchases used a similar prompt and a separate food tax rate. A restaurant and an equipment shop could therefore face different prices even when their owners chose the same markup.

## Paying the people behind the counter

The membership system supported wages and sales commissions. A business could assign a sales role and set a commission percentage. Its financial records distinguished the amount credited to the salesperson from what stayed in the business. A salary, by comparison, was processed through payroll.

That split gave a group several decisions to make together. An owner could price an item to cover costs, leave enough cash in the business to pay wages, or give a salesperson a reason to bring in another customer.
