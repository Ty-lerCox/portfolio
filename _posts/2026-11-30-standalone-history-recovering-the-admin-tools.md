---
layout: post
title: 'The server list was empty. Its data was still there.'
date: 2026-11-30 00:00:00 -0500
work_period: 'Mar 2026'
description: 'Surviving Firestore records helped me rebuild two missing server entries and recover the tools CityRPG operators used.'
categories: [CityRPG]
tags: ['Firebase', 'TypeScript', 'Developer Tools']
---

In March I was recovering CityRPG’s authoring tools for the standalone Unreal game. The obvious place to start was a list of missing screens. That list would have told me what the old site looked like. It would have told me very little about which changes a rebuilt screen could safely make to a running game.

The server registry gave me a better starting point. A query of the top-level Firestore server collection returned zero documents. A collection-group query, which can find child documents across parents, found 15 buildable-script assignments and five chat records. Those child paths still identified the servers they belonged to. An empty registry and an empty game world were two different diagnoses.

I reconstructed two missing parent documents from the server IDs in the surviving paths. The repair restored the entries an administrator could browse. It also gave me a way to check the repair independently, by comparing the registry with the identities the child documents already carried. I had no reason to regenerate the scripts or rewrite the messages.

I applied the same method to the rest of the admin site. For quests I compared the stored documents with the TypeScript loader and the editor. The loader normalized localized summaries. The existing form gave an author no way to maintain the summary. I restored that field and its localized form alongside the quest identifier. A different gap showed up in script publishing. Forty-two refresh requests already existed, so I added a searchable queue with a route back to the relevant script. The immediate need there was to see what the system had been asked to do.

Player state required a different decision again. An operator needed to inspect quest progress and inventory during recovery. A read-only inspector answered that question while the running game kept its existing writers. Script assignments had an established editing workflow, so I restored editing there. Giving every collection the same generic form would have erased that distinction.

The result I can point to is modest and concrete. Two servers became discoverable again, authors could edit information the game already consumed, and an operator could inspect a refresh request or player state before deciding on a repair. The data, the code that read it, and the missing operator action each supplied a different piece of the specification.
