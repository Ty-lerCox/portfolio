---
layout: post
title: 'Replacing a 43,758-Line UI God Object Without Losing Behavior'
date: 2026-08-13 14:12:01 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: May 2026
description: A compatibility-driven decomposition of CityRPG's main Noesis implementation into domain controllers, shell services, and focused automation suites.
categories: [CityRPG]
tags: [C++, Refactoring, NoesisGUI, Unreal Engine 5, Software Architecture, Automation Testing, Technical Debt]
mermaid: true
---

In May 2026, standalone CityRPG still presented its interface in Noesis XAML. Immediately before the May 24 split, its main Noesis implementation contained 40,890 nonblank lines in the C++ file and 2,868 in the header. It handled menus, shell behavior, event routing, build mode, inventory, crafting, voyages, civic systems, appearance, settings, notifications, and large parts of the test surface.

The problem was not merely file length. Every change had too many reasons to affect unrelated behavior.

## Refactor the contracts, not just the text

A mechanical file split would have moved lines without improving ownership. I first documented the compatibility contracts that could not change during migration:

- Existing Blueprint and Noesis bindings.
- Menu names and request payloads.
- Shell lifecycle and overlay behavior.
- Automation entry points.
- Server-authoritative request routing.
- Recovery behavior when a view or world dependency is unavailable.

The original class initially remained a facade while behavior moved behind it. Each sector had to preserve its public surface before the next sector started.

```mermaid
flowchart TD
  Shell["Main Noesis shell"] --> Router["Event and request routing"]
  Shell --> Overlay["Overlay controller"]
  Shell --> Menus["Domain menu controllers"]
  Menus --> Build["Build and prefab"]
  Menus --> Economy["Bank, exchange, business"]
  Menus --> Player["Inventory, crafting, skills, appearance"]
  Menus --> Civic["Town Hall, law, bounty, tax"]
  Menus --> Voyage["Voyage and tactical surfaces"]
  Tests["Focused automation suites"] --> Shell
  Tests --> Menus
```

## Migrate by domain

The work moved through focused sectors: Town Hall, exchange, build-mode catalog state, appearance, shared request dispatch, UI event routing, deposits, laundering, law, bank heists, bounty boards, furnace, business, voyages, quests, crafting, inventory, skills, settings, and shell recovery.

The May 25 checkpoint had 259 header and implementation files for controllers, the shell and the main Noesis instance. It replaced the original implementation file. The number is not a goal by itself; it reflects narrow translation units around coherent ownership and test seams.

## Split the tests too

The original automation file had the same coupling problem as the implementation. I separated build-mode, service, civic, voyage, appearance, crafting, inventory, and shared-support tests so a failure pointed toward a real domain.

This was essential to making the refactor safe. Compilation proved symbols moved correctly. Focused automation proved behavior and payload contracts still matched.

## Finish the rename

Compatibility names are useful during migration and harmful afterward. Once the old class was gone, remaining `Cheat` terminology was renamed to `Main` or `Debug` according to actual responsibility. That prevented a temporary migration shell from becoming permanent architecture.

After the split, a change to an inventory binding had a controller and a focused test suite of its own. In August, the standalone game [switched its active presentation to Angular in WebView2]({{ '/posts/cityrpg-overview/' | relative_url }}).
