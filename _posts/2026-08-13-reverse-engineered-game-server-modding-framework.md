---
layout: post
title: 'Reverse-Engineered Game Server Modding Framework'
date: 2026-08-13 00:00:00 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Jun–Aug 2026
pin: true
categories: [Game Server Modding Framework]
tags:
  - Reverse Engineering
  - Windows
  - C++
  - Lua
  - UE4SS
  - TypeScript
  - Node.js
  - Angular
  - Electron
  - Prometheus
  - Grafana
  - Observability
  - Platform Engineering
---

I built the Brickadia Modding Framework (BMF) to let server-side Lua plugins respond to events in Brickadia’s Windows dedicated server. By August 2026 the framework included a desktop console and command-line tools for installing, inspecting and repairing a managed server. The supported runtime paired UE4SS with a BMF-maintained version of Omegga, the server manager.

A plugin author could subscribe to a game event without needing to rediscover where the server produced it. The harder question was how to tell which observations were reliable enough to expose.

## The problem

The dedicated server did not provide the supported extension points needed for deeper server-authoritative gameplay. Useful information existed inside runtime objects and lifecycle callbacks, but those control paths were undocumented and could change between builds.

I began with four questions.

- Which player, minigame and server events could the framework observe reliably?
- Could a plugin distinguish a confirmed player identity from an ambiguous match?
- Which work had to stay on the game thread?
- Which discoveries were stable enough to become a plugin API?

## From reverse engineering to a framework

The resulting architecture separates high-risk native integration from everyday plugin development.

### Runtime and plugin layer

- A UE4SS/Lua runtime provides plugin lifecycle, storage, events, permissions, and audit logging.
- Capability gates limit access to sensitive functions instead of exposing unrestricted server control.
- Provenance checks and fail-closed routing prevent ambiguous player or command data from being treated as authoritative.

### Connecting the runtime to Omegga

- A socket bridge connects the in-process runtime to a Node.js server manager.
- Versioned commands and events keep plugin code independent from lower-level hook details.
- Bounded queues and explicit timeouts limit the work that slow consumers can leave pending.

### Native integration and telemetry

- C++ hook modules surface events that are unavailable at the scripting layer.
- The frame sampler records slow frames. Separate callback timers help identify which plugin or scheduled task consumed time.
- Prometheus metrics and Grafana dashboards make runtime behavior visible during live validation.

## Operator experience

The August desktop console used Angular and Electron. It shared a management layer with the CLI, with workflows for the following operations.

- Installation and environment validation
- Service start, stop, and health checks
- Telemetry and log inspection
- Repair, snapshots, rollback, and release management
- Building MSI and portable Windows packages

The desktop installer could inspect a target server and report missing prerequisites before an operator changed it.

## Safety as architecture

The validation stages separated a working plugin interface from a change that was ready for a live server.

- Game-thread work is bounded and scheduled deliberately.
- Player routing fails closed when identity cannot be proven.
- Live canaries exercise command paths before broader gameplay validation.
- Performance guardrails check frame time, queue depth, and slow callbacks.
- Snapshot and rollback paths are available before risky changes are applied.

## Technology

**C++ · Lua · UE4SS · TypeScript · Node.js · Angular 22 · Electron · Prometheus · Grafana · Windows packaging**

## What a reconnect exposed

In August, a reconnect during a scheduling trial left five operations with unknown outcomes. I stopped the planned half-hour test after about ten minutes and rolled back the scheduling change. The server had stayed online. It still mattered that I could no longer tell a plugin author what had happened to those five requests.
