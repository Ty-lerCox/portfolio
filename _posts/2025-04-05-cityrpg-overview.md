---
layout: post
title: 'CityRPG — One UI for a Mod and a Standalone Game'
date: 2025-09-05 17:23:44 -0400
date_label: First portfolio record
work_period: Feb–Oct 2026
last_modified_at: 2026-11-30 00:00:00 -0500
pin: true
description: I replaced the standalone game's Noesis/XAML screens with Angular in WebView2 so CityRPG's two games can share inventory, phone, and HUD components.
categories: [CityRPG]
tags:
  - Unreal Engine 5
  - C++
  - TypeScript
  - Multiplayer
  - Dedicated Server
  - Angular
  - WebView2
  - Firebase
  - Procedural Generation
  - Automation Testing
image:
  path: /assets/img/cityrpg-standalone-social-card.png
  alt: 'CityRPG standalone Unreal Engine systems'
---

An inventory layout change used to mean two edits. I updated the Angular component in the Brickadia Companion, then reproduced the change in Noesis XAML for the standalone Unreal Engine 5 game. The in-game phone and heads-up display had the same duplication.

In August 2026, I replaced the standalone game's active Noesis/XAML interface with the Companion's Angular screens. Unreal runs them in Microsoft Edge WebView2, an embedded Chromium runtime. I can now fix a shared layout once and test the result in both games.

## What stays specific to each game

The Brickadia Companion displays the Angular interface in a Windows overlay. The standalone build imports a versioned copy of those components and styles, adds its Unreal integration, and packages the result with the game. A shared fix reaches standalone when I import the updated version. Each host handles its own input and focus, including returning control to the player when the phone closes.

In October, I verified the equipment path with a signed-in player. Angular sends the selection through a versioned message bridge. The Unreal server checks the request against the player's inventory and applies the change. Unreal then sends Angular a snapshot of the inventory replicated to that player. The browser can draw the new equipment slot while the server retains the gameplay rules and Firebase credentials stay outside the browser.

## The architecture

The game is divided around clear ownership boundaries:

- **Native C++** owns latency-sensitive and world-authoritative behavior: players, combat, ships, building placement, replicated state, harvesting, and runtime actors.
- **TypeScript** owns rules that benefit from rapid iteration: quests, dialogue, civic systems, property taxation, commerce, buildable scripts, and persistence workflows.
- **Firestore** stores durable player and world state through server-controlled paths.
- **Angular** renders the shared screens. In Unreal, a versioned message bridge supplies game state and accepts supported player actions.
- **Automation tooling** exercises the same boundaries through C++, TypeScript, Python, PowerShell, and standalone UI tests.

```mermaid
flowchart LR
  UI["Shared Angular screens"] --> Mod["Brickadia companion"]
  UI --> Host["Unreal WebView2 host"]
  Host <-->|Player actions and confirmed state| Native["UE5 C++ runtime"]
  Native <--> Rules["TypeScript rules and services"]
  Rules <--> Data["Firestore persistence"]
  Native --> World["Replicated world simulation"]
  Tests["Headless and in-engine automation"] --> Native
  Tests --> Rules
```

## Systems built in the standalone version

The February through May 2026 development window established several major slices:

- A dedicated-server gameplay foundation with persistent players and scriptable world objects.
- A WPF preview application for the Noesis/XAML interface used at the time, so layouts could be tested without launching Unreal Editor.
- Quest onboarding, combat feedback, crime, guard escalation, capture, jail, and civic services.
- Moving ships with server-owned helm state, deck walking, buoyancy, replication smoothing, and voyage UI.
- Deterministic, headless naval combat connected to a live tactical presentation layer.
- Seeded procedural islands with reproducibility proofs, validation reports, navigation, collision, and performance audits.
- A UI refactor that split 43,758 nonblank lines of C++ implementation and declarations into focused controllers and shell code.
- Server-authoritative prefab placement with client-side ghost previews and plot-boundary validation.

## Engineering philosophy

The common thread is not any one gameplay feature. It is the decision to make complex behavior observable and testable before treating it as complete.

Ship movement was measured in ship-local space. Tactical combat was deterministic before it had cannon effects. Procedural islands emitted hashes and machine-readable validation reports. External SDK integrations failed closed. UI refactors preserved contracts through automation instead of relying on manual clicking.

That approach makes CityRPG useful as more than a game prototype. It is a demonstration of how I design stateful systems: establish authority, make transitions explicit, create seams for iteration, and build evidence into the delivery path.

## Engineering case studies

- [How I laid out a 390-property city and brought it into Unreal]({{ '/posts/spec-driven-cityrpg-worlds/' | relative_url }})
- [Rebuilding CityRPG as a standalone Unreal Engine multiplayer game]({{ '/posts/cityrpg-standalone-architecture/' | relative_url }})
- [Building a faster Noesis UI iteration loop]({{ '/posts/cityrpg-noesis-ui-preview-tool/' | relative_url }})
- [Scriptable world objects with server authority]({{ '/posts/cityrpg-scriptable-world-objects/' | relative_url }})
- [Crime, capture, and jail as a multiplayer state machine]({{ '/posts/cityrpg-crime-capture-jail-state-machine/' | relative_url }})
- [A repeatable Unreal performance pipeline]({{ '/posts/cityrpg-unreal-performance-pipeline/' | relative_url }})
- [Walking on a replicated moving ship]({{ '/posts/cityrpg-moving-ship-replication/' | relative_url }})
- [A voice architecture that fails closed]({{ '/posts/cityrpg-voice-fail-closed/' | relative_url }})
- [Why naval combat was built headless first]({{ '/posts/cityrpg-headless-naval-combat/' | relative_url }})
- [From combat receipts to live ocean hazards]({{ '/posts/cityrpg-ocean-hazard-presentation/' | relative_url }})
- [A deterministic procedural-island pipeline]({{ '/posts/cityrpg-procedural-island-pipeline/' | relative_url }})
- [Replacing a 43,758-line UI god object]({{ '/posts/cityrpg-ui-god-object-refactor/' | relative_url }})
- [Server-authoritative prefab placement]({{ '/posts/cityrpg-server-authoritative-prefab-placement/' | relative_url }})

## Technology

**Angular · WebView2 · Unreal Engine 5 · C++ · TypeScript · Puerts · Node.js · Firebase/Firestore · Python · PowerShell · Dedicated servers · Automation tests**
