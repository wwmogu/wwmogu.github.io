---
slug: human-to-ironman
date: 2026.12
tag: ai
title: From Hand-Crafted C++ to AI Slop: What Humans Still Own
title_zh: 从「古法手搓 C++」到 AI Slop：写代码变便宜之后，人在管什么
---

For the first couple of years out of school at VLAB Works (later acquired by Cadence), engineering was purely hand-crafted C, C++, and `SystemC` / `TLM-2.0`: reading chip reference manuals, writing virtual hardware models, hunting memory bugs with `Valgrind` and sanitizers, and checking edge-case register behaviors by hand.

Today, running Claude Code, Codex, and Devin side by side flips the constraint upside down. Generating code is cheap; **deciding what is worth building, defining the proof, and knowing when to walk away** is what still belongs to the human.

## What Changed (and What Didn't)

- **Reading the spec still comes first**: Whether checking `Write-1-to-Clear` (`W1C`) bit-fields in an MCU datasheet or Vulkan swapchain retirement rules on Android 13, an agent cannot notice when an implementation disagrees with reality unless you give it the hardware or driver boundary condition.
- **Red-then-green over fast without proof**: A fast simulator or a fast code generator with zero assertions is just a fast way to ship the wrong answer. In `S2Arm`, every fix still starts by reproducing a real failure (or hiding a Vulkan capability in Linux CI) before trusting the green build.
- **Keeping it small**: Typing less means fewer excuses for bloat. Small, offline utilities (`BurnDot`), playable experiments (`AI Native 100`), and honest build logs beat inflated pitch decks.

> “The human decides. The suit builds. On the record.”

A hundred slots from `#000` to `#099`—not a growth KPI, just small tools and toys shipped in public because they are fun to build.

---zh---

刚毕业那两年在 VLAB Works（后被 Cadence 收购），干的基本是标准的「古法手搓 C/C++」与 `SystemC` / `TLM-2.0` 虚拟硬件建模：啃芯片参考手册、手写外设行为、拿 `Valgrind` 和各种 Sanitizer 查内存越界、一条条对齐寄存器和时序边界。

现在同时开着 Claude Code、Codex 和 Devin 写项目，约束条件整个反过来了。把代码写出来已经不再值钱，真正稀缺的反而是**决定做什么、定出怎样的验收证据、以及什么时候该停手**。

## 变了什么，没变什么

- **读懂规格依然是第一关**：不管是查 MCU 手册里的 `Write-1-to-Clear`（`W1C`）清零位，还是核对 Android 13 上缺少 Vulkan 呈现扩展怎么兜底，如果人自己没把硬件或驱动的边界条件拎清楚，Agent 只会顺着错误前提飞快写完错误实现。
- **先红后绿，不信「没有断言的快」**：跑得飞快却没有校验断言的仿真器，和胡乱生成一通的代码一样，只是在加速制造错答案。做 `S2Arm` 时也是一样，先在测试或 Linux 模拟档里把失败稳定复现出来，再放行修复，不靠感觉验收。
- **做小一点、玩开心点**：写代码便宜之后更没必要叠废话。本地离线不联网的小工具（`BurnDot`）、能直接点开试玩的实验合集（`AI Native 100`），比写满口号的 PPT 更有意思。

> “The human decides. The suit builds. On the record.”

从 `#000` 到 `#099`，一百个格子不算 KPI 台账，只是趁现在还有时间，把觉得好玩的小东西一个个认真造出来。
