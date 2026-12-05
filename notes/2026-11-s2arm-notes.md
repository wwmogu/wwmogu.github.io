---
slug: s2arm-notes
date: 2026.11
tag: ai
title: S2Arm: Testing GPUs Without the Phone, 137 PRs & Cutting Trailers
title_zh: S2Arm 记事：无真机测图形兼容、137 个 PR 的代理协作与做宣传片
---

Between October 23 and November 22, I co-developed on `S2Arm`—shipping **71 merged PRs** in the [public repository](https://github.com/jhaizhou-ops/S2Arm/pulls?q=is%3Apr+author%3Awwmogu) alongside **66 merged PRs** in the pre-release stage, all driven through AI coding agents (Claude, Codex, and Devin). Here is what I actually focused on, where the verification boundaries sit, and why cutting trailers is half the job.

## 1. Testing Mobile GPUs Without Holding the Phone

The Android track itself was initiated by the project maintainers—my problem was much simpler: **I didn't have an Android test phone on my desk**, yet mobile GPUs kept rejecting assumptions that desktop hardware takes for granted.

- **Depth format fallback (`D24` → `D32`)**: When certain mobile GPUs lacked `D24S8` depth-stencil storage, creating those textures violated the spec immediately ([Issue #398](https://github.com/jhaizhou-ops/S2Arm/issues/398)). I landed the `D32` storage fallback plus readback conversion back to the format the guest expected ([PR #422](https://github.com/jhaizhou-ops/S2Arm/pull/422))—because testing "creation succeeded" alone misses broken readbacks.
- **Six simulated GPU tiers in CI**: From that bug I proposed running Mesa's software `lavapipe` under Khronos `profiles` in Linux CI to intentionally strip GPU capabilities ([Issue #429](https://github.com/jhaizhou-ops/S2Arm/issues/429)), spun up [`wwmogu/android-vk-devsim`](https://github.com/wwmogu/android-vk-devsim), and landed a 6-tier device matrix into CI ([PR #434](https://github.com/jhaizhou-ops/S2Arm/pull/434)). It catches broken compatibility branches before code merges, while real-device drivers and framerates stay verified by hardware testers.
- **Reaching first frame on OHOS without hardware**: Applying the same playbook to the HarmonyOS (OHOS) host target, I built emulator packaging + smoke automation ([PR #1296](https://github.com/jhaizhou-ops/S2Arm/pull/1296)) and cross-compiled Mesa `lavapipe` into the emulator to confirm first-frame boot on an Apple Silicon host ([PR #1337](https://github.com/jhaizhou-ops/S2Arm/pull/1337)).

## 2. Graphics Compatibility, Handheld Feel & Tooling

- **Vulkan / NVN backend fixes**: Proved swapchain image retirement via re-acquire on Android 13 and older lacking `VK_EXT_swapchain_maintenance1` ([PR #463](https://github.com/jhaizhou-ops/S2Arm/pull/463)), wired indirect draw/dispatch ([PR #574](https://github.com/jhaizhou-ops/S2Arm/pull/574)) and shader-typed texture views ([PR #774](https://github.com/jhaizhou-ops/S2Arm/pull/774)), and added `DrawTexture` via a built-in quad pipeline validated by 6 pixel-readback test cases + negative control ([PR #1971](https://github.com/jhaizhou-ops/S2Arm/pull/1971)).
- **Touch, gyro & dual-motor haptics**: Built touch layout hit-testing, in-app drag editing, iOS JSON import/export parity ([PR #544](https://github.com/jhaizhou-ops/S2Arm/pull/544) · [PR #855](https://github.com/jhaizhou-ops/S2Arm/pull/855)), phone gyroscope 6-axis + vibration integration ([PR #1561](https://github.com/jhaizhou-ops/S2Arm/pull/1561)), and external controller haptics/axis mapping ([PR #1600](https://github.com/jhaizhou-ops/S2Arm/pull/1600)).
- **Apple Silicon & Windows workflows**: Replaced per-page lock-held unmap hole-punching with lazy zeroing on Mac to eliminate ~30s periodic hitches ([PR #305](https://github.com/jhaizhou-ops/S2Arm/pull/305)), moved M1/M2 task/mesh stages onto host compute ([PR #1506](https://github.com/jhaizhou-ops/S2Arm/pull/1506)), fixed iPhone first-frame magenta screens ([PR #1024](https://github.com/jhaizhou-ops/S2Arm/pull/1024)), and cut Windows 11 cold packaging disk reads from `64.0 GB` to `32.6 GB` (`115s → 35s` container stage, [PR #1408](https://github.com/jhaizhou-ops/S2Arm/pull/1408)).

## 3. Orchestrating AI Agents + Cutting Videos

I treated agent collaboration strictly as **"human scouts & verifies, agents draft small single-purpose PRs"**: reproducing failures first, verifying red-then-green locally, and collecting collaborator sign-offs on Snapdragon / Dimensity phones alongside my own Apple Silicon M1 Pro checks.

Engineering proof explains *why* a texture doesn't flip upside down; video shows *why anyone cares*:

- **Promo trailers**: *Moving Day* (*《搬家》*, rendered in Blender on RTX 4090), the [v0.3.0 trailer](https://x.com/0xDo0wee/status/2120546302702555622) highlighting four-finger touch layout dragging, the [v0.6.0 trailer *Save This Moment*](https://x.com/happyjoejiang/status/2123741296502227336), and the [v0.7.0 Android Beta launch trailer](https://x.com/happyjoejiang/status/2129120934305173852) (*安卓 现已开放*).
- **Community shorts & onboarding**: The Suno MV [*Play It Anywhere*](https://x.com/happyjoejiang/status/2119309227844108723), [blind-test & meme edits](https://x.com/happyjoejiang/status/2119993371725074700), and quick-start setup tutorials.

---zh---

10 月 23 日到 11 月 22 日这一个月，我作为联合开发者参与了 `S2Arm` 项目——在公开仓合入 [**71 个 PR**](https://github.com/jhaizhou-ops/S2Arm/pulls?q=is%3Apr+author%3Awwmogu)，加上公开前的早期仓合入 **66 个 PR**，合计 137 个 PR，主要由我指挥 Claude、Codex 和 Devin 代理分工实现、自己做选题与验收把关。

## 1. 手边没有那台手机，怎样提前测图形问题

安卓直连总路线由项目维护者立项和搭建；我碰到的现实问题很直接：**我手边并没有安卓测试机**，但手机 GPU 对 Vulkan 规格的裁剪比桌面端狠得多。

- **深度格式回退（`D24` → `D32`）**：部分手机 GPU 不支持常见深度模板格式 `D24S8`，直接创建就会违反 Vulkan 规范（[Issue #398](https://github.com/jhaizhou-ops/S2Arm/issues/398)）。在 [PR #422](https://github.com/jhaizhou-ops/S2Arm/pull/422) 里我不只把后端存储改回退到 `D32`，还把读回接口按游戏原本期待的格式转换回来——只测「纹理能创建成功」就会漏掉读回错误那一半。
- **六档能力模拟进 CI**：顺着这个坑，我提出在 Linux CI 里用软件 Vulkan（Mesa `lavapipe`）挂载 Khronos `profiles` 层主动裁掉设备能力（[Issue #429](https://github.com/jhaizhou-ops/S2Arm/issues/429)），建了独立仓库 [`wwmogu/android-vk-devsim`](https://github.com/wwmogu/android-vk-devsim)，最后把「基线 + 六档模拟机型」接进上游 CI（[PR #434](https://github.com/jhaizhou-ops/S2Arm/pull/434)）。这样不靠真机也能在合并前拦住兼容分支回归，真正的帧率和驱动细节再交给协作者真机复核。
- **鸿蒙模拟器跑到首帧**：把同一套「软件 Vulkan + 模拟器」思路搬到 OHOS 宿主上，补齐模拟器出包与冒烟脚本（[PR #1296](https://github.com/jhaizhou-ops/S2Arm/pull/1296)），把交叉编译的 `lavapipe` 塞进模拟器跑通了首帧验证（[PR #1337](https://github.com/jhaizhou-ops/S2Arm/pull/1337)）。

## 2. 图形兼容、手感与跨平台出包工具

- **Vulkan / NVN 兼容与功能**：在缺少 `VK_EXT_swapchain_maintenance1` 的 Android 13 及以下设备上，改用同一交换链图像再次 acquire 来证明上一次呈现已退役（[PR #463](https://github.com/jhaizhou-ops/S2Arm/pull/463)）；接入间接绘制与派发（[PR #574](https://github.com/jhaizhou-ops/S2Arm/pull/574)）、按着色器声明取贴图视图类型（[PR #774](https://github.com/jhaizhou-ops/S2Arm/pull/774)），并用内置四边形管线接通 `DrawTexture`，附上 6 组逐像素回读测试和负对照实验（[PR #1971](https://github.com/jhaizhou-ops/S2Arm/pull/1971)）。
- **触屏、陀螺仪与双马达**：把虚拟按键坐标判定、应用内四指呼出拖拽保存、与 iOS 端 JSON 互导打通（[PR #544](https://github.com/jhaizhou-ops/S2Arm/pull/544) · [PR #855](https://github.com/jhaizhou-ops/S2Arm/pull/855)），并把手机陀螺仪六轴、自带振动和外接手柄六轴/左右马达接进输入链路（[PR #1561](https://github.com/jhaizhou-ops/S2Arm/pull/1561) · [PR #1600](https://github.com/jhaizhou-ops/S2Arm/pull/1600)）。
- **Apple Silicon 与 Windows 工程**：把 Mac 解映射时锁内逐页打洞改为懒清零，消掉约 30 秒一次的周期卡顿（[PR #305](https://github.com/jhaizhou-ops/S2Arm/pull/305)）；把 M1/M2 的 task / mesh 阶段改由宿主计算核运行（[PR #1506](https://github.com/jhaizhou-ops/S2Arm/pull/1506)）；修复 iPhone 首帧全粉屏幕（[PR #1024](https://github.com/jhaizhou-ops/S2Arm/pull/1024)）；并在一次 Windows 11 冷出包样本中把共用字节去重读取后的磁盘读取从 `64.0 GB` 压到 `32.6 GB`，打包阶段耗时从约 `115s` 降到 `35s`（[PR #1408](https://github.com/jhaizhou-ops/S2Arm/pull/1408)）。

## 3. 代理协作方式与宣传片制作

这批代码主要由我拆任务、盯边界、先红后绿验收（加上本地 Apple Silicon 实测与协作者手机代测），由 Claude / Codex / Devin 分支把一个个小粒度的 PR 落实下来。

写技术日志时我们要严谨交代「六组逐像素读回成立，但仅覆盖测试夹具」；到给玩家做宣传片时，镜头里只放一句话——四指按住屏幕把按键拖到舒服的位置，下次打开它还在那里：

- **版本宣传片**：4090 渲染的 Blender 短片《搬家》、聚焦四指编辑按键与社区补丁的 [v0.3.0 宣传片](https://x.com/0xDo0wee/status/2120546302702555622)、围绕统一游戏库体验制作的 [v0.6.0《存下这一刻》](https://x.com/happyjoejiang/status/2123741296502227336)，以及随通用安卓方案正式上线的 [v0.7.0 安卓 Beta 官宣宣传片](https://x.com/happyjoejiang/status/2129120934305173852)（《安卓 现已开放》）。
- **MV、整活与教程**：Suno 原创 MV [《换个地方玩》](https://x.com/happyjoejiang/status/2119309227844108723)、[整活及盲测短片](https://x.com/happyjoejiang/status/2119993371725074700)，以及数支快速上手教程。
