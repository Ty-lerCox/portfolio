---
layout: post
title: "How can a test tell whether a crop actually grew?"
date: 2026-11-30 00:00:00 -0500
work_period: "Sep 2026"
description: "A five-minute growth cycle checked whether Brickadia saved the mature tomato plant that the CityRPG test economy reported."
categories: ["CityRPG"]
tags: ["Brickadia", "Multiplayer", "Automated Testing", "Game Development"]
---

A farming timer can finish successfully while the player’s tomato plant still looks like a seed. In the Brickadia version of CityRPG, the economy and the objects you see in the garden do their work in different places. I wanted a test that would catch them disagreeing.

In the first experiment I placed two seeds in a reserved part of the game world. I sent the placement request twice and checked the saved world. It still contained two seeds. As one plant went from seed to sprout to mature crop, the neighboring seed had to stay put. Removing the mature plant had to leave that neighbor behind. Looking at what the game actually saved caught a class of mistakes that a successful reply from the controller could never settle.

In a separate experiment the next day, I connected the same in-game controller to the real farming logic running against a local test economy. Two planting spots on one plot competed for the last seed and soil. One won. I let its full five-minute growth period elapse and checked each stage. After harvest, the test sold three tomatoes to a storefront, made three portions of food, and bought one. Six entries in the test economy’s ledger recorded the resulting transactions. An independent check reviewed ten snapshots of the game world, ending with the test garden empty.

This qualified one timed crop cycle in a reserved garden. Public farming was still disabled, and a player had yet to judge whether the stages looked right from ground level. The test answered the question I needed first. When the economy said a plant had matured, there was a mature plant in the game.
