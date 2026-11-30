---
layout: post
title: "Moving a game backend while players stayed linked"
date: 2026-11-30 00:00:00 -0500
work_period: Sep 2026
description: "I moved game operations into Firebase Functions and checked that all six existing player links survived the release."
categories: [CityRPG]
tags: ["Brickadia", "Firebase", "Cloud Functions", "Backend Engineering"]
---

A CityRPG player uses two applications at once. Brickadia hosts the physical world. A companion application shows quests, inventory and other information tied to the same player. When I moved part of the backend into a new generation of Firebase Functions, six accounts already had valid links between the two. I wanted all six to keep working through the release.

I divided the migration by who could answer each question. A Function can record a quest change or recover the result of an earlier purchase. Only the running game can confirm which team a player is actually on. I gave the backend a way to ask the game about the specific player and connection that initiated a change. A delayed answer from an earlier connection could then be recognized before it affected the current player.

I deployed the old and new Functions together, enabled the migrated behavior for one world, and reloaded the game plugin while the server kept running. I audited the six links twice, after the backend deployment and again after the website changed. All six survived. I also read a quest through the published website and checked that a request without a valid session was rejected.

The first live tests exposed a case my release checks missed. A player left their lot partway through replacing a vehicle. The old vehicle had been removed, the new one had never been dispatched, and the receipt still reported work in progress. That gave me a concrete recovery case to carry into the next iteration. The September release established a working migration for one world. Sustained traffic and concurrent world owners still needed their own trials.
