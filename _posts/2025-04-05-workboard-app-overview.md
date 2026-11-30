---
layout: post
title: 'Workboard Overview'
date: 2025-09-07 21:12:28 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
date_label: First portfolio record
description: "The Angular board logistics teams used to coordinate assignments, notes, and status changes."
categories: [Workboard]
pin: true
image:
    path: /assets/img/9-1.png
    alt: "Workboard illustration with color-coded stages above a logistics table"
tags:
    - Angular
    - TypeScript
    - RxJS
    - NgRx
    - Keycloak
    - OIDC
    - OAuth2
    - JWT
    - AG Grid
    - Angular Material
    - OpenTelemetry
    - SignalR
    - WebSocket
    - SPA
    - State Management
    - Angular Router
    - HTTP Interceptors
    - Responsive Design
---

_Workboard_ is an internal dashboard that streamlines day‑to‑day coordination. It combines a modular Angular front end with backend services for assignments, status changes, and notes.

---

## Introduction

Workboard is both:

-   **A Task Hub** – offering list‑driven boards for tracking work items, assignments, and status changes.
-   **A Web Interface** – built in Angular and connected to backend APIs for data access and domain rules.
-   **A Lightweight Portal** – enabling users to manage their responsibilities from a standard browser session.

---

## Key Features

### Flexible Boards

-   **Customizable Columns**

    -   Organize items by stage or category.
    -   Drag‑and‑drop interaction and real‑time updates.

-   **Search & Filtering**
    -   Live search component wired to the state store for quick lookups.

### Collaboration & Visibility

-   **Assignments**

    -   Attribute work to individuals or groups and monitor progress.

-   **Notes & Comments**
    -   In‑context messaging keeps discussion tied to the work item.

### Navigation & Layout

-   **Side Menu & Split View**

    -   Switch contexts or reveal detailed panes without leaving the main board.

-   **Responsive Design**
    -   Layout adapts to various screen sizes for desktop or tablet use.

![Illustration of the Workboard release-notes panel over the main board]({{ '/assets/img/workboard-release-notes.png' | relative_url }})

---

## Technical Backbone

-   **Angular & TypeScript**

    -   Core framework for building the modular interface.

-   **NgRx State Management**

    -   Reactive store patterns keep components synchronized.

-   **Keycloak Authentication**

    -   Integrates with an identity provider for secure access.

-   **AG Grid & Material Components**

    -   Data grids and UI widgets provide rich interaction.

-   **OpenTelemetry Instrumentation**
    -   Hooks for tracing network calls and browser activity.

## Final Thoughts

My logistics front-end work included building and maintaining Angular applications, managing shared state with RxJS and NgRx, and integrating with backend services. Workboard brought those concerns together in a workspace where users could scan the board and open details for one item.
