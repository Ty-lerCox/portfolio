---
layout: post
title: 'Training a Search & Destroy AI, from self-play to weight-space editing'
date: 2026-11-30 09:00:00 -0500
phase_count: 3
work_period: Oct–Nov 2026
description: How I adapted search and self-play for a game with hidden information, measured what transferred to Unreal Engine 5, and used weight edits to explain individual decisions.
categories: [Game AI]
tags: [Reinforcement Learning, Self-Play, JAX, Python, Unreal Engine 5, Game AI, Evaluation]
---

In my Black Ops 4-inspired Search & Destroy prototype, two teams of two play timed rounds on the Arsenal map. I could write a bot for a situation I already understood. What I wanted to learn was whether a team could discover better choices through play, under the same limits on information and aim as its opponent. I also wanted to know when a promising result would survive the move from a fast simulator into Unreal Engine 5.

The work progressed from search-guided learning to direct-policy self-play and then to experiments on individual model weights. Each answered a different question. The search experiment established that a network had learned from its starting point. The engine experiment showed where a gain appeared in actual rounds. The weight edits helped explain why a change that looked decisive in one replay could disappear in another.

## Phase 1 · Train a team through search

I built a Python/JAX simulator that runs many copies of the map in parallel on an RTX 5090. My first model was a two-layer Transformer with 25,092 parameters. It chooses actions for both teammates using public round state and what the team has observed. Unseen opponents' actual positions stay out of the model input. The game handles movement execution and aim. That division lets me measure decision quality while holding the mechanics steady.

AverageJoe's work on the game generals.io gave me a starting point for GPU self-play, legal-action masks and evaluation against a fixed opponent. I wrote the Search & Destroy environment and policy around this game's rules and geometry. On the Unreal side, a local inference service runs the saved policy. The engine records what it requested, what arrived in time, what it executed and who won. [AverageJoe implementation](https://github.com/strakam/AverageJoe)

### What search could teach a random network

I adapted the policy-and-value loop from AlphaGo Zero. Both teams searched possible continuations, played complete rounds and saved both the search's distribution of visits across actions and the actual round winner as training targets. The latest network generated the next batch, following the later AlphaZero approach. [AlphaGo Zero](https://deepmind.google/blog/alphago-zero-starting-from-scratch/) · [AlphaZero paper](https://arxiv.org/abs/1712.01815)

Go exposes the whole board. Giving my search the simulator's full state would have let it look up information unavailable to a player. I fed it the team's observations and sampled plausible hidden states. Sampling an action more often already gave it more representation in the search. Weighting it by the network's preference again made the search teach an artificially confident answer. I corrected the sampling rule using Sampled MuZero and restarted from random weights. [Sampled MuZero paper](https://proceedings.mlr.press/v139/hubert21a.html)

After **1,536 self-play rounds**, the trained network won **153 of 256** against its frozen random initialization. Both received the same search budget. The test used **64 previously unused seeds**, rotating team roles and starting seats four ways per seed. The win rate was 59.8%, with a seed-grouped 95% interval of 54.7%–64.5%. A separate, already-trained benchmark remained stronger. That gave me a reason to test a different approach to partial information.

## Phase 2 · Learn under hidden information and test in Unreal

Sokota and colleagues studied imperfect information in Stratego with **Ataraxos**. I tested the part of their approach that samples actions directly from a policy and limits how far its updated action probabilities can drift. Their system also trained beliefs and used search at decision time. My pilot used the two penalties on policy drift, one against the policy that collected the games and one against a distribution over legal choices. [Ataraxos paper](https://arxiv.org/abs/2511.07312v2) · [Authors' implementation](https://github.com/AtaraxosAI/stratego/tree/92db29e8ffc323b1b8a2804b5c3f84695d036b05)

I compared that update with ordinary **proximal policy optimization (PPO)**. Both started from the same trained weights and received ten training minutes. Ordinary PPO completed **23,331 rounds** and the modified method completed **30,332**. On fresh head-to-head games the modified policy won **145 of 256**, or 56.6%. Its separate result against the frozen starting benchmark was 68 of 128, with an interval spanning 50%. The comparison used one training seed. A later continuation added another 48,974 rounds and won only 114 of 256 against its immediate parent. More practice alone gave me little reason to replace the existing model.

### Did ordinary self-play transfer to Unreal?

I tested a separate PPO continuation for **60 active training minutes**. It consumed **1,024 rounds in eight updates**. I fixed the checkpoint selection time before opening the scores. The starting model and candidate faced the same frozen opponent, under matched aim, action sampling and starting conditions. A replay from each engine round let me verify the model identity, timing and accepted controller decisions.

| Environment | Role | Starting model | Trained candidate |
| --- | --- | ---: | ---: |
| Simulator | Attack | 44/64 | 52/64 |
| Simulator | Defense | 17/64 | 21/64 |
| **Simulator overall** | **Both** | **61/128** | **73/128** |
| Unreal Engine 5 | Attack | 7/8 | 7/8 |
| Unreal Engine 5 | Defense | 1/8 | 5/8 |
| **Unreal overall** | **Both** | **8/16** | **12/16** |

All four additional engine wins came on defense. The simulator gain was **9.375 percentage points** with a paired 95% interval of **0 to 17.97**. Unreal's **25-point** gain had a wider interval of **6.25 to 50** across eight paired scenario groups. Those numbers describe an observed improvement in the matched development comparison.

I kept the attempts at independent confirmation separate. Two attempts failed the engine-clock requirements, and the third stopped after ten eligible engine rounds when the milestone was narrowed to observed transfer. Repeatability remained an open question. I kept the original model in place.

## Phase 3 · Edit the weights and trace the decisions

I wanted to know whether I could trace one unwanted choice to the weights that produced it. An external model-editing experiment suggested a way to test that. My first two attempts used gradients and an optimizer, so I recorded them as supervised fine-tuning. For the direct-edit test, I froze the parent and used one explicit change to 128 weights. It passed 16 forward-only checks. The edited copy won one of two engine games and the parent won neither. Two paired cases were enough to inspect a change in behavior and too few to rank the models. [Original weight-programming experiments](https://github.com/RikiyaT/lm_understand-logs)

### Could the team learn from earlier rounds?

I trained two copies of the same policy for 3,072 rounds each. One could see what its team had observed in the previous four rounds. For the other, I blanked out the history. On the fresh simulator evaluation, both won **91 of 128**. The model with memory won five more rounds on attack and five fewer on defense. I recorded the trial as a regression and kept the deployed policy. The tied total hid a loss on a role I was trying to protect.

### Changing a choice and measuring the cost

A later weight edit made its intended behavior appear in all 32 fresh simulator cases, yet wins fell from **23/32 to 3/32**. I rejected that copy. I then examined a different 32-weight edit on two recorded inputs. Both exposed the same public objective and legal actions. With the edited weights, the probability of selecting that objective was **99.72%** on the recorded Unreal state and **0.00934%** on its closest simulator counterpart. I traced most of the score difference to the model's representation of the team state. Several input features differed together, so the evidence could isolate the readout effect without singling out one input as its cause.

### Checking what the game actually executed

A later learned component improved from **25/32 to 26/32** on a narrow simulator test. In a recorded playtest it was loaded, but across **17 finished rounds it changed zero executed moves**. The recorded decision, the action that the rest of the controller selected, and the action Unreal accepted were three different things. The engine trace made that distinction visible.

That finding changed what I would measure before buying another large batch of practice. I would first establish how often the learned component receives an eligible decision, how often it changes the output, and how often Unreal executes that change. Only then would a new win-rate comparison tell me much about the behavior I meant to improve.
