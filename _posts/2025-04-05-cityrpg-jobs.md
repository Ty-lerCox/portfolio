---
layout: post
title: 'Skills & Jobs'
date: 2025-09-07 10:47:58 -0400
last_modified_at: 2026-11-30 00:00:00 -0500
work_period: Jul–Aug 2025
description: "How early Brickadia CityRPG builds separated a character’s job, education progress and periodic pay."
date_label: First portfolio record
categories: [CityRPG]
tags:
    - CityRPG
    - Game Development
image:
    path: /assets/img/cityrpg-skills.png
    alt: 'CityRPG Skills & Jobs'
---

In the summer 2025 Brickadia mod, a job described the work a character held. Education recorded the progress that qualified them for a role. By the end of August those systems let a player pursue a career in law or health and gave the server a way to decide when they qualified for its next tier.

## Two career paths

The August job catalog defined five law roles, from Cadet through Officer, Sergeant and Lieutenant to Chief. The health path ran from Intern to Nurse, Doctor, Surgeon and Chief Surgeon. Each tier had a minimum level in its subject and a base salary. Prisoner was a separate internal role, excluded from the list of jobs a player could apply for.

The education configuration also had experience curves for activities such as mining, woodcutting and sailing. Collecting resources and holding a salaried job were different ways to participate in the city. A player bringing lumber back from a trip could be making progress without taking a lumberjack position.

## Taking a job at Town Hall

A citizen at Town Hall could use `/job list` to see the positions they qualified for, including salary and education requirements. Applying with `/job apply <id>` assigned the corresponding game team. Quitting at Town Hall returned the character to the team associated with their overall level.

A separate Town Hall action, `/clearrecord`, collected an outstanding fine from the player’s bank and cleared their wanted status. Paying that fine and applying for a job were different requests, even when a player used the same building for both.

## Earning a paycheck

The 2025 payroll service looked up the jobs held by people who were online. On its default five-minute cycle, it adjusted each salary by the city’s economy percentage and deposited positive pay into that player’s bank account. Separately, payroll checked whether a business owed the player a salary.

That design made a citywide change visible in an individual bank balance. Two players holding the same job at different points in the economy could receive different pay, even though neither player had changed roles.
