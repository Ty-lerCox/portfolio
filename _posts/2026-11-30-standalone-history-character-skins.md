---
layout: post
title: 'The axe that tested my character animation pipeline'
date: 2026-11-30 00:00:00 -0500
work_period: 'Feb–May 2026'
description: 'A wooden axe helped me test which skeleton drove a modular Unreal character and which hand actually held the tool.'
categories: [CityRPG]
tags: ['Unreal Engine 5', 'Animation', 'Testing']
---

In May I gave a MetaHuman character a wooden axe and asked the editor which mesh was holding it. The answer mattered because my Unreal pawn had two bodies. One ran locomotion and combat. The other was the body the player saw. An equipment system could attach a tool to a perfectly valid socket on the wrong body and report success.

I had started untangling that problem in February, while recovering the game’s modular character skins. A character could have a visible torso, an independently rigged head, and several pieces of equipment. Each skeletal part needed an answer to one question. Who supplies its pose this frame?

For a compatible mesh such as a piece of clothing, Unreal’s Leader Pose mechanism lets the clothing follow an existing skeleton. A part with a different skeleton can run a retargeting Animation Blueprint that reads the gameplay mesh and translates its pose. The failure cases were surprisingly ordinary. A part could have a pose leader and an active animation instance at the same time. A retargeting instance could start up with no source mesh.

I made those choices explicit in the skin catalog. The stricter application path requires a compatible leader for each follower and an immediate source binding for each retargeted part. I also limited cleanup to components created by the skin system. Other systems had attached equipment to the character and still needed those components. An editor test repeatedly swapped two modular characters and inspected the resulting ownership and tags after each swap.

The MetaHuman was a harder test of the same idea. I kept the gameplay pawn and gave the server a catalog ID to validate and save. The catalog supplied the visible body, face, clothing, hair and the retargeter. In a live Play In Editor session on May 11, the probe equipped the starter axe and found its attachment on the visible body’s single-hand weapon socket. The measured attachment delta was zero centimeters in that pose.

Then I saw a character with missing clothing. The animation wiring was intact. The outfit was a separate skeletal mesh that my catalog had omitted. I added it as a follower and changed the probe to require a visible body, face and outfit. Now the test checked two different things I could actually break. The character had to assemble correctly, and the equipped item had to end up in the hand a player could see. Attack motion and the rendered appearance-menu click still needed separate checks.
