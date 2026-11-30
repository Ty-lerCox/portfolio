---
layout: post
title: 'The server passed. What did the player see?'
date: 2026-11-30 11:30:00 -0500
work_period: Mar–Oct 2026
description: A command test, a one-dollar transfer, and a contradictory HUD taught me where to put automated checks in multiplayer games.
categories: [Game Engineering]
tags: [Automated Testing, Multiplayer, CityRPG, Unreal Engine 5]
---

The round-announcement tests in my Search & Destroy prototype passed. Then I opened a screenshot. A player who had successfully completed an objective could still see a notice saying their earlier attempt had been interrupted. The server had recorded two real events in the right order. The HUD showed the interruption alongside the success.

I ran into versions of that problem in two games. In CityRPG, the bank could have the right balance while the HUD rounded away the cents. In Search & Destroy, two players in the same round could legitimately need different information. Deciding where to put an assertion became as important as deciding what it should say.

## Start where a player enters the system

When I reorganized the commands in the Brickadia mod, I added tests around both the command entry points and the services behind them. The bank tests invoked the deposit handler with a malformed amount, an amount the player couldn't cover, and a valid amount. They checked the response and read back the stored account in a test database. Calling the handler kept the command's interpretation of the player's input inside the test.

That refactor added 75 test files across the mod. Their practical value was that I could change a command and get feedback without starting Brickadia. The mock database also put a clear limit on the result. It could show me what the handler wrote. The question of what a player would recover after a real disconnect still needed a running game.

## Ask the same question after a restart

For the standalone Unreal bank, I made one small transfer easy to trace. I deposited one dollar and withdrew one dollar. Ending at the starting balance would also happen if both requests had been ignored, so a balance check alone was a poor test. I checked the two distinct receipts and their revisions. Then I started a fresh server and client, reconnected, and asked for the result of the original withdrawal.

The restored character had the expected balances and both original receipts. They had to approach the teller again to initiate a new transfer. That let me verify two kinds of state in the same run. The money belonged to the character across sessions. Permission to use that physical teller belonged to the current interaction.

During this work, a HUD adapter rounded the wallet display even though the stored cents were correct. I fixed the adapter and checked the built interface in the game. Retrying the transaction code would have told me very little about that bug. The mistaken value first appeared between the game state and the player.

## Give each client an opinion

In Search & Destroy I drove the round through ordinary game inputs and required each client to receive and acknowledge its own view. The player interacting with an objective should see private progress. Both teams need the final result. A spectator still needs the surviving-player count from the perspective of the side they're watching.

<figure>
  <img src="{{ '/assets/img/work/snd-round-hud-check.png' | relative_url }}" alt="Defender's game view showing two defenders, zero attackers, and 11.5 seconds left on the planted objective." loading="lazy" width="1280" height="720">
  <figcaption>A captured defender view from the dedicated-server test. All attackers are out. The planted objective keeps the round alive, so a victory announcement here would be premature.</figcaption>
</figure>

For the stale message, I changed the HUD to dismiss an interruption once a newer outcome superseded it. I ran the sequence standalone, on a local dedicated server, and again with network delay, jitter, and 3% packet loss. Across the three runs, 315 scripted steps produced 639 server assertions and 90 rendered client snapshot checks. The earlier screenshot review was what exposed the contradiction. The repeatable sequence made it possible to return to that moment after the fix.

I now start a multiplayer test with one question. *Which participant should be able to observe what, and when?* Sometimes the answer is a command handler returning a result. Sometimes it's a returning player after two processes have restarted. Sometimes it's the defender looking at a running clock with nobody left on the other team. Those answers tell me how much of the game I need to run for a passing test to mean something.
