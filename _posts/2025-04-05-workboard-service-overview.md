---
layout: post
title: 'Workboard API Overview'
date: 2025-09-07 21:12:28 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
date_label: First portfolio record
description: "The ASP.NET Core service behind Workboard’s data access and updates to connected clients."
categories: [Workboard]
tags:
    - Workboard
    - ASP.NET Core
    - C Sharp
    - SignalR
    - Entity Framework
    - Keycloak
    - OpenTelemetry
    - Prometheus
    - Real-Time
    - API
    - Backend
    - Microservice
    - DevOps
    - Observability
    - Security
    - SQL
    - NLog
    - .NET
    - WebSockets
    - RESTful API
    - Web API
    - Service Architecture
    - In-Memory Caching
    - Metrics
    - Telemetry
    - Web Service
    - Dependency Injection
    - Authentication
    - Authorization
image:
    path: /assets/img/workboard-api.png
    alt: 'Workboard API'
---

_Workboard API_ is a backend service that supports a modular operations platform. It connects the Angular board to stored data and sends updates to connected clients.

---

## Introduction

Workboard API provides:

-   **Service Endpoints** – a range of endpoints manage resources, access rules, and operational tasks.
-   **Real-Time Channels** – SignalR hubs push live updates to connected clients.
-   **Web Configuration** – designed to back a responsive web UI and external integrations.

---

## Key Features

### Secure Access

-   **Role-Based Permissions**

    -   Integrates with an identity provider to verify users and enforce fine-grained policies.
    -   Authorization handlers let teams tailor access levels for different functions.

-   **Auditing & Logging**
    -   NLog records application events for troubleshooting.

### Data & Process Management

-   **Entity Operations**

    -   Controllers support querying and updating domain data through structured APIs.
    -   Entity Framework bridges the service to SQL databases.

-   **Background Logic**
    -   Repositories encapsulate data operations and application rules.

### Real-Time Coordination

-   **SignalR Hubs**

    -   Send shipment or status changes to subscribed clients. SignalR supports multiple transports, including WebSockets where available. [Microsoft’s SignalR overview](https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction)

-   **Caching & Metrics**
    -   The architecture includes an in-memory cache alongside the request path.
    -   OpenTelemetry metrics provide insight into API usage and performance.

---

## Technical Backbone

-   **ASP.NET Core**

    -   Provides routing, middleware, and dependency injection for the service.

-   **Keycloak Authentication**

    -   Keycloak is the identity provider. The API’s middleware and authorization handlers use the caller’s identity to evaluate access.

-   **OpenTelemetry & Prometheus**

    -   Exposes custom metrics for monitoring and alerting.

-   **SignalR**
    -   Enables server-to-client messaging for live updates.

---

## Final Thoughts

Workboard API delivers a flexible foundation for operational tools, combining **secure endpoints**, **real-time communication**, and **observable metrics**. My logistics work included integrating Angular clients with .NET services and instrumenting application requests.
