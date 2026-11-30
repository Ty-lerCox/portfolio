---
layout: post
title: 'Unreal Engine Gameplay Overview'
date: 2025-09-05 17:23:44 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
date_label: First portfolio record
description: "A UE5 survival-adventure prototype with a quest HUD, character needs, a shop menu, and sailing scenes."
pin: true
categories: [Trapped (UE5 Game)]
tags:
    - Trapped
    - Unreal Engine 5
    - C++
    - Gameplay Framework
    - UI
    - Quests
    - Gameplay Prototyping
image:
    path: /assets/img/trapped-ships.png
    alt: 'Trapped ships'
---

_Trapped_ was a survival-adventure prototype developed in **Unreal Engine 5** using **C++**. The prototype is illustrated by the scenes below, including a tavern with a quest HUD, a shop menu, and ships at sea.

---

## Premise

You awaken in a hostile seascape dotted with wrecks and strange signals. The world shifts between calm and chaos; resources are scarce; every expedition is a choice between risk and reward.

-   **Vibe:** moody survival-adventure across foggy waters and forgotten outposts.
-   **Goal:** explore, learn the rules of the place, and chart a path out.
-   **Pillars:** exploration, tension, and meaningful upgrades that enable longer runs.

![Tavern scene with quest objectives and five character-need bars]({{ '/assets/img/trapped-hud.png' | relative_url }})

---

## Core Loop

The design called for four stages in an expedition.

1. **Scout** new areas, signals, and points of interest.
2. **Gather** materials, intel, and tools while managing risk and capacity.
3. **Upgrade** gear, vessel, or skills to push further next time.
4. **Attempt** deeper incursions, unlock shortcuts, and uncover story threads.

---

## Key Features

These were the design priorities for the survival-adventure game.

-   **Exploration & Navigation:** Traverse open waters and island hubs; discover routes, hazards, and shortcuts.
-   **Encounters:** Environmental challenges, AI patrols, and timed opportunities that shape each run.
-   **Quests & Story Threads:** Lightweight objectives that reveal lore and unlock new capabilities.
-   **Progression:** Persistent upgrades and unlocks that expand options without trivializing tension.
-   **Atmosphere:** Audio, lighting, and FX tuned for mood and readability.

![The character-needs HUD outside the tavern]({{ '/assets/img/trapped-hud-2.png' | relative_url }})

---

## Systems Overview

The tavern HUD shows the *Stirring Rumors* quest, including a ledger collection task and conversations about rumors. It also displays hunger, hygiene, fun, energy, and bladder. The shop menu shows prices and separate wallet and bank balances. The broader systems design included the following elements.

-   **Movement & Interaction:** Context-sensitive interaction, diegetic prompts, and clear affordances.
-   **Inventory & Items:** Stackable resources, key items, and crafted tools with simple rarity or tiering.
-   **Quests & Dialogue:** Objective tracking, optional dialogue prompts, and breadcrumb hints.
-   **Combat/Stealth (Prototype):** Simple threat behaviors and counterplay focused on positioning and timing.
-   **Save/Load:** Persistent profile plus run-based state where applicable.
-   **Accessibility:** Scalable UI, color safe choices, and configurable input.

![An overhead view into a furnished room]({{ '/assets/img/trapped-ingame.png' | relative_url }})

---

## Technical Backbone (UE5 + C++)

The project notes named the following Unreal tools as options for implementing the design. The screenshots document the user interface and scenes and do not establish which engine features were enabled.

-   **Gameplay Framework:** Actor/Component architecture with clean ownership and lifecycle rules.
-   **Enhanced Input:** Context-driven mappings for keyboard/mouse and gamepad.
-   **AI Tools:** Behavior Trees, EQS, and perception for patrols and reactions.
-   **Data-Driven Content:** `UDataAsset` and tables for items, encounters, and tuning.
-   **Subsystems:** GameInstance and World subsystems for saving, progression, and services.
-   **World Building:** World Partition and Data Layers for streaming spaces and POIs.
-   **Rendering:** Nanite meshes and Lumen lighting for readability and performance.
-   **VFX/Audio:** Niagara for effects and MetaSounds for systemic audio cues.

![A sailing vessel viewed from another ship at sea]({{ '/assets/img/trapped-ship-combat.png' | relative_url }})

---

## Proposed Controls

-   **Move:** WASD
-   **Interact:** E
-   **Sprint:** Shift
-   **Inventory/Map:** I / M
-   **Confirm/Cancel:** Enter / Esc

> The control design also called for gamepad mappings through Enhanced Input contexts.

---

## Roadmap

-   **Prototype priorities:** Core loop polish (scouting, gathering, upgrading) and readability passes.
-   **Planned next:** Quest scaffolding, encounter variety, and save/profile hardening.
-   **Longer-term ideas:** Broader content sweep, performance tuning, and optional co-op exploration.

![Shop menu showing balances and prices for gardening supplies]({{ '/assets/img/trapped-basic-menu.png' | relative_url }})
