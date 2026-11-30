---
layout: post
title: 'When does a quest get to say “complete”?'
date: 2026-11-30 00:00:00 -0500
work_period: 'Oct 2026'
description: 'Porting fourteen CityRPG quests into Unreal meant deciding which events could prove that a player had earned each outcome.'
categories: [CityRPG]
tags: ['Unreal Engine 5', 'Game Design', 'Testing']
---

When I carried the CityRPG quest catalogue from Brickadia into the standalone game, I could make a familiar briefing appear on screen fairly quickly. Proving that a player had earned the outcome took more work. The two games could agree on the words “rob a storefront” while producing different evidence about what had happened.

I split that work into two questions. First, can this character see the right briefing, satisfy its prerequisites, begin an attempt, leave it, and come back to it? I preserved the original quest definitions and predecessor order. Opening the journal only reads the available choices. Starting a quest records a specific attempt, so returning to it can restore what that player had already done.

The second question belongs to the gameplay system that owns the outcome. One quest depends on a working laptop before the storefront event succeeds. An inventory count says a character owns an item. It cannot establish that this particular device worked in this particular attempt. Another quest expects the player to get away after a heist. Crediting that goal at the moment the host pays out would silently change the rules.

By the October integration check, all fourteen source quests had catalogue entries, briefings, and a defined lifecycle in standalone. Adding the last four exposed three tests that still expected a ten-entry catalogue. I updated those expectations and kept the checks that opening or resuming an entry could not advance it. The integration record distinguishes tests reused from the previous run from cases exercised on the changed inputs.

I left outcomes with missing gameplay evidence open. That decision preserved a useful property of the port: seeing a familiar quest describes what a player can attempt. Completing it means the new host actually observed the event the designer intended.
