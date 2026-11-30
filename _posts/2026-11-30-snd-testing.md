---
layout: post
title: "Two clients, one round, two different screens"
date: 2026-11-30 00:00:00 -0500
research_phase: "Engine validation"
work_period: Oct 24, 2026
description: "Reviewing a screenshot from a passing Unreal multiplayer test revealed two contradictory HUD messages."
categories: ["Game Engineering"]
tags: ["Unreal Engine 5", "Multiplayer", "Automated Testing"]
---

My first tests for round announcements in an Unreal Engine Search & Destroy prototype passed. Then I looked at a screenshot. A player who had successfully completed an objective could still see a message saying an earlier attempt had been interrupted. The server had recorded both events correctly. The HUD was telling the player two different things at once.

I changed the HUD so a new outcome dismisses the notice it supersedes. Testing that fix meant asking what each person in the match should see. The person holding an interaction button needs a private progress indicator. Everyone needs the final round result. An eliminated player watching a teammate still needs the remaining-player count from their team’s perspective.

I drove the game through its ordinary inputs. In the network tests, two independently rendered clients each had to receive and acknowledge the expected state. I ran the sequence standalone, on a clean local dedicated server, and with delay, jitter, and 3% packet loss. Across the three runs, 315 scripted steps exercised 639 checks on the game authority and 90 checks of rendered client snapshots. All passed.

One screenshot I kept shows “2 VS 0” while the objective timer continues. In this game, one side can still win after its last player is eliminated. That frame let me check the count, the ongoing round, and the absence of a premature victory message together. The first pass had already taught me what a green result could miss.
