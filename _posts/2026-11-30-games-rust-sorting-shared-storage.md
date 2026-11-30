---
layout: post
title: "How would you know whether a chest sorter lost anything?"
date: 2026-11-30 00:00:00 -0500
work_period: "May–Jun 2026"
description: "How a Rust server plugin sorts team storage around existing habits and checks every item type before and after a move."
categories: ["Rust for Dads"]
tags: ["C# Plugins", "Multiplayer", "Inventory Systems", "Game Development"]
---

In a shared Rust base, a box full of cloth already tells you where people expect to find cloth. A sorting tool can respect that habit or undo it every time someone tidies up. For Rust for Dads, I used Codex to build a C# plugin that takes existing contents into account when it assigns categories to storage boxes.

The plugin has a preview that counts eligible boxes, stacks, and units before anything moves. For the actual sort, it first considers which base has priority. Among boxes of equal priority, it favors one that already contains more stacks of the category it is assigning. When it has extra boxes, it allocates them to the categories still short on space. That gives material-heavy categories room to grow without requiring players to lay out a warehouse in advance.

The part I care about most is the count afterward. Two partial stacks can merge into one, so a change in stack count says little by itself. The plugin compares the total quantity of each item type across the scanned boxes before and after rearranging them. If a stack will fit nowhere, it hands the item back to the player, reports the failure, and skips the plugin’s optional request to save the server. A player can see when items have left shared storage.

That check answers a narrow question. It can show that the same quantity of cloth is still in the boxes. A count alone can’t tell a player which box they’ll reach for next time. That’s why the existing arrangement gets a vote in the sort.
