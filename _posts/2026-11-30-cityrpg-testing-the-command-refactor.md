---
layout: post
title: 'Putting a regression test around a player''s command'
date: 2026-11-30 00:00:00 -0500
work_period: 'Mar 2026'
description: 'How I split the Brickadia mod’s command dispatcher and used banking, arrests and other game rules to decide where regression tests belonged.'
categories: [CityRPG]
tags: ['Brickadia', 'TypeScript', 'Testing']
---

A CityRPG player can type a short command and set several systems in motion. A bank command can change persistent balances. An arrest command can depend on who issued it and what state another character is in. When I split up the mod's command code, keeping the chat syntax familiar was only the first part of preserving those interactions.

I pulled the command definitions, dispatch, and individual handlers into smaller pieces. Then I put tests both at the shared entry points and alongside the domain behavior. A test for the command queue answers a different question from a bank repository test. The first can catch a routing or ordering change affecting many commands. The second can isolate a balance-handling change after the request reaches the right service.

The March refactor added 75 test files in one commit. They covered specific commands such as arrest and banking, as well as business roles, carrying items, citizen state, server analytics, and other systems those commands touched. Looking only at that commit's short subject gives almost no clue what changed. The changed files reveal the decisions about which behaviors deserved independent checks.

The number is a measure of the surface I put under test. A new test file can hold several cases, and its presence alone says nothing about pass rates or defects prevented. What the split gave me was more practical: when a player's command changes behavior, I can start at the shared dispatcher or go straight to the responsible game rule. That distinction makes the next feature less expensive to investigate.
