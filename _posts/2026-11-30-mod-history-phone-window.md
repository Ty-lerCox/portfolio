---
layout: post
title: "A phone overlay that gives the mouse back"
date: 2026-11-30 00:00:00 -0500
work_period: Jul–Aug 2026
description: "How I sized a WebView2 phone in physical pixels and returned pointer focus to Brickadia when the player closed it."
categories: [CityRPG]
tags: ["Brickadia", "WebView2", "Windows", "User Interface"]
---

An in-game phone takes up one corner of the screen. A transparent Windows window can cover the whole game and still intercept clicks everywhere. Drawing the phone smaller doesn't necessarily fix the problem. The player can see the world around it and still be unable to interact with it.

For the first Windows version of the CityRPG Companion, I used WebView2 to display the existing Angular application. I made the native window itself shrink to the phone's bounds in phone mode. The shell had separate passive, interactive and full-screen states. A supported message from the web view could ask the shell to change modes. Escape gave focus back to Brickadia.

Getting the rectangle right required working with two coordinate systems. The phone has a preferred logical size, while the game window occupies physical pixels on a particular monitor. I based the calculation on the game's client area and the scale of its monitor. A geometry test starts with a 390-unit-wide phone. At 150 percent display scaling, the expected width is 585 physical pixels. Other cases cover a game window too small for the preferred phone, and full-screen mode on a monitor to the left of the primary display.

I kept geometry and message parsing independently testable. The mode parser has cases for malformed and unsupported requests. The geometry tests can exercise a monitor layout without a matching set of physical displays. Later releases refined edge alignment and the transition back to game input. The published August builds establish that those changes reached distribution. The automated geometry cases establish where the shell intended to place the window. Feeling whether a click, drag or focus change lands naturally still takes a running game and a player using the controls.
