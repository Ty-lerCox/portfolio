---
layout: post
title: 'Technical Backbone'
date: 2025-09-07 10:47:58 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Jul–Aug 2025
description: "How the original Brickadia plugin, Angular interface and Firestore divided command handling, quest progress and persistent records."
date_label: First portfolio record
categories: [CityRPG]
tags:
    - CityRPG
    - Game Development
image:
    path: /assets/img/cityrpg-tech.png
    alt: 'CityRPG Technical Backbone'
---

The summer 2025 version of CityRPG joined a TypeScript plugin for Brickadia, an Angular web interface and Firebase. A bank heist and a resource quest show why the game needed more than one place to run its rules.

## What belonged to the running game

The plugin registered commands with Omegga, the Brickadia server manager. A command handler could reach the part of the game that knew about a player’s location or a voyage’s crew. The bank heist service used the player’s current zone to decide whether a heist could advance. The voyage service tracked time aboard and settled the crew’s share of a shipment.

The plugin wrote persistent records to Firestore. An election, for example, stored ballots and recorded the winner. Payroll could credit a player’s bank account independently of whether that player had a browser open.

## What belonged to the interface

The Angular application provided screens for business membership, elections, quests and voyages. The quest service subscribed to the player’s Firestore document and used RxJS to update objective progress when the inventory changed. The early Electron overlay could host the local web application in an always-on-top window and let mouse clicks pass through to Brickadia.

## What the cloud stored

The Firestore service kept local caches up to date from changes to player and commercial-lot records. Other records, such as the city’s education settings, were scoped to a server. Keeping persistent state outside the server process explains how a balance or a property could survive a restart.

The same project included a Firebase Function for prefab uploads. The heist timer and voyage payouts still ran in the game plugin. That split explains an important constraint of this version. Firestore could retain a crew or an election between sessions, while the game still needed a running server to observe a character leaving the bank.
