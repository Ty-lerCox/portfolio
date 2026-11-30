---
layout: post
title: "Making a faster simulator keep its promises"
date: 2026-11-30 00:00:00 -0500
research_phase: "Simulator fidelity"
work_period: Nov 2, 2026
description: "How I measured a 4.59× speedup in a fixed 128-world benchmark and rejected an optimization that changed game outcomes."
categories: ["Game AI"]
tags: ["JAX", "CUDA", "Profiling", "Game AI"]
---

My Search & Destroy simulator lets me run many copies of a four-player game on one GPU. On a fixed benchmark of 128 worlds, the existing version processed 422 world decisions per second. Before changing it, I froze the policy and the starting conditions. That gave me a way to answer two questions independently. Did it finish sooner? Did it play the same game?

The GPU trace showed long gaps between small pieces of navigation work. I combined the operations that recover a corridor through the map and find its next two corners into one CUDA kernel. The first alternative also moved vector normalization into CUDA. Its direction error was less than two ten-millionths, yet the runs ended with two different round outcomes. I rejected it and left normalization in the original implementation.

With the revised kernel and command buffers that reduce repeated GPU dispatch, the benchmark reached **1,937 world decisions per second**, up **4.59×** on the same RTX 5090. I measured three warmed-up repetitions of 32 decisions. In the paired comparison, 148 of 149 recorded fields matched bit for bit. The remaining difference was a cached diagnostic endpoint, less than 0.0005 centimeters away. The recorded actions and gameplay outcomes agreed.

A world decision advances one simulated game. This experiment timed forward execution with the policy frozen. I’d need a separate measurement, including gradients and optimizer updates, to put a number on training speed. The smaller result was already useful. I could say exactly which workload got faster and why I had discarded an apparently good first attempt.
