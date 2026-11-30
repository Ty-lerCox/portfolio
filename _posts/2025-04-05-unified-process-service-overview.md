---
layout: post
title: 'UnifiedProcess Overview'
date: 2025-09-07 21:12:28 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
date_label: First portfolio record
description: "The backend that stored workflow definitions and passed process changes to downstream consumers."
categories: [UnifiedProcess]
tags:
    - UnifiedProcess
    - Java
    - Spring Boot
    - GraphQL
    - Kafka
    - Postgres
    - Maven
    - OpenTelemetry
    - Observability
    - Event-Driven
    - Process Management
    - Workflow Automation
    - Backend Service
    - Microservice
    - API
    - DevOps
    - Microservices
    - Avro
    - Logback
    - Logging
    - Jib
    - Containerization
    - CI/CD
    - OWASP
    - Tracing
    - Metrics
    - GraphQL Java
image:
    path: /assets/img/unified-process-diagram.png
    alt: 'UnifiedProcess Architecture Diagram'
---

_UnifiedProcess_ is a backend service that centralizes process configuration and event-driven workflows across the platform. It pairs a GraphQL API with domain modules, event processors, and persistent storage.

---

## Introduction

UnifiedProcess is both:

-   **A GraphQL API** – exposes process data through a schema-driven endpoint.
-   **A Modular Codebase** – library modules contain domain logic, while POJO modules define schema types and event payloads.
-   **A Stream Processor** – Kafka-driven components react to change requests and coordinate downstream effects.

---

## Key Features

### Configurable Workflows

-   **Process Definitions**
    -   Store and retrieve workflow configurations with versioning and validation.
    -   Tailor process stages through the GraphQL schema.
-   **Change Requests**
    -   Capture updates, route them to processors, and persist outcomes.

### Event Handling

-   **Kafka Integration**
    -   Dedicated processors listen to topics and apply business rules.
    -   Avro serialization keeps messages consistent across services.
-   **Asynchronous Updates**
    -   Processors handle downstream work separately from the originating API request. Clients can issue follow-up reads for the stored result.

### Observability

-   **OpenTelemetry Support**
    -   The architecture diagram shows traces from the API and event processors.
    -   The service also emits metrics for observability tools.
-   **Structured Logging**
    -   Logback and JSON formatting for centralized log analytics.

### Persistence

-   **Postgres Storage**
    -   PostgreSQL stores process data and processor updates.
    -   The project diagram shows the service’s persistent database alongside its processors.

---

## Technical Backbone

-   **Java & Spring Boot**
    -   Java and Spring Boot provide application configuration and dependency injection.
-   **GraphQL Server**
    -   GraphQL Java powers schema definitions and resolvers.
-   **Maven Build**
    -   Multi-module setup for API, library, POJO models, and processors.
-   **CI Integrations**
    -   Maven plugins for testing, OWASP checks, and container builds via Jib.

---

## Final Thoughts

UnifiedProcess streamlines platform workflows by combining **schema-driven APIs**, **event-driven processors**, and **centralized configuration**. Its logs and traces cover both the GraphQL request and the downstream processor.
