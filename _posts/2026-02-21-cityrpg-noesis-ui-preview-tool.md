---
layout: post
title: 'I Stopped Launching Unreal to Iterate on Game UI'
date: 2026-08-13 14:12:01 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Feb–May 2026
description: A standalone WPF harness for rendering the game's real Noesis XAML, injecting realistic data, and capturing UI screenshots without waiting for Unreal Editor.
categories: [CityRPG]
tags: [NoesisGUI, WPF, C Sharp, Unreal Engine 5, UI Engineering, Developer Experience, Automation]
---

Launching Unreal Editor is an expensive way to answer a small UI question.

In February 2026, the standalone game used Noesis XAML. When I only needed to check whether a menu wrapped correctly, whether a phone layout overflowed, or whether a catalog still looked readable with real data, engine startup slowed each adjustment. I built a standalone WPF preview application that rendered the game's XAML directly.

## One source of truth

The preview tool does not maintain a second copy of the UI. The WPF project links supported layouts directly from the game's `Content/Noesis` tree and excludes engine-specific pages. Rebuilding the preview and the game picks up edits to those shared files.

That constraint mattered. A mockup tool that slowly diverges from production is worse than no tool because it creates false confidence. The harness includes only the compatibility shims needed to parse game XAML in WPF, such as a small placeholder extension.

## Reproducing useful conditions

The application can switch among fullscreen, phone, HUD, build-mode, banking, inventory, voyage, and civic surfaces. It supplies realistic mock state rather than empty controls.

For example, catalog data intentionally overflows its container. This validates wrapping, scrolling, selection, and the visual hierarchy under stress. The tool can also load exported item icons instead of generic placeholders, which makes visual review much closer to the game.

Other useful details include:

- Live rebuilding while XAML or C# changes.
- UE-style shortest-side DPI scaling.
- Menu and surface selection from command-line options.
- Deterministic screenshot capture.
- Dedicated preview tests for important menus and theme tokens.

## Screenshot capture became a test primitive

Once the UI could render outside Unreal, screenshots stopped being a manual afterthought. The same entry point could create stable captures for review, compare dense states, and verify that a shared theme change did not make a secondary screen unreadable.

The harness later became valuable during larger refactors. When the primary UI implementation was decomposed into focused controllers, the preview surface provided quick evidence that layout contracts still held while C++ ownership moved underneath them.

## The broader lesson

Developer experience work is often treated as optional polish. In this case, removing the engine from the inner UI loop changed what was practical to test. It became cheap to exercise overflow, alternate surfaces, real icons, and responsive sizing repeatedly.

I could reserve engine runs for questions about input, focus, and behavior inside the game. In August, I retired the active XAML interface when I [brought the Brickadia Companion's Angular screens into Unreal with WebView2]({{ '/posts/cityrpg-overview/' | relative_url }}).
