---
layout: post
title: 'Odeya — Archived Product Case Study'
date: 2025-09-05 17:23:44 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
date_label: First portfolio record
work_period: "Mar–May 2025"
description: "An archived Angular product that kept one YouTube playlist current from a collection of channels."
pin: false
categories: [Odeya]
tags: [Angular, SSR, RxJS, NgRx, TypeScript, Firebase, YouTube API, Product Engineering]
image:
  path: /assets/img/odeya-overview.png
  alt: "Odeya playlist library"
---

> **Project status.** I retired Odeya in 2026. This page preserves the product and engineering work.

_Odeya_ was a focused utility for heavy YouTube users. It grouped channels into collections and automatically maintained a single destination playlist as those channels published new videos.

## Product idea

The problem was simple but repetitive: keeping topic-based playlists current required constant manual work. Odeya let a user define the grouping once and automated the ongoing curation.

- **Channel collections** grouped creators by topic.
- **Automatic population** routed new uploads into the correct playlist.
- **Shareable pages** made curated collections useful beyond a single account.
- **Server-side rendering** placed collection content in the initial HTML for crawlers and link previews. [Angular’s server rendering guide](https://angular.dev/guide/ssr)

![Odeya playlist editor showing included channels]({{ '/assets/img/odeya-playlist-edit.png' | relative_url }})

## Engineering approach

The application used Angular, RxJS, NgRx, TypeScript, Firebase, and the YouTube API. Its data model represented a many-to-one relationship between a group of source channels and a destination playlist, while background workflows handled new-video discovery and playlist updates.

Server-side rendering supported searchable, shareable collection pages without giving up the interaction model of an Angular application.

![A public collection page on a phone]({{ '/assets/img/odeya-discover-mobile.png' | relative_url }})

## What I took from it

Odeya gave me experience shipping a focused product that depended on another platform. The central design decision was letting people manage one collection of channels while the application maintained the destination playlist.

The archived views above show both sides of that decision, from editing a collection to sharing its public page.
