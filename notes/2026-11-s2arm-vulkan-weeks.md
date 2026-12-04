---
slug: s2arm-vulkan-weeks
date: 2026.11
title: Weeks Inside S2Arm's Android Vulkan Pipeline
title_zh: 给 S2Arm 补安卓 Vulkan 管线的那几周
---

Working on `S2Arm`'s Android backend meant wrangling raw GPU contracts: stencil-only `STENCIL8` attachments, split `D24S8` depth-stencil uploads, swapchain semaphore lifetimes, and wiring phone gyroscopes and haptics straight into handheld controls.

Pairing low-level simulation instincts with AI coding agents made the loop click: I guarded memory invariants and synchronization boundaries while agents churned through Vulkan validation fixtures. Watching 71 PRs turn into native ARM64 frames on a phone is still hard to beat.

---zh---

给 `S2Arm` 补安卓后端时，日常都在和底层的图形契约打交道：`STENCIL8` 纯模板附件、`D24S8` 深度模板拆分上传、交换链呈现信号量的同步复用，还有把手机陀螺仪和马达直接接成掌机六轴。

把硬件仿真攒下的时序直觉丢给编程 Agent 协同定位驱动边界非常爽——人盯住显存布局和生命周期不变量，Agent 快速铺开验证夹具和回归用例。71 个 PR 合进去之后，看到原生 ARM64 画面稳稳跑在手机上，确实挺解压。
