---
slug: zero-telemetry
date: 2026.12
tag: ai
title: Zero Telemetry & Free Shrimp Fried Rice: Building BurnDot
title_zh: 零遥测与零元虾仁蛋炒饭：做 BurnDot 的经过
---

Running Claude Code, Codex, and Antigravity side by side creates one simple itch: seeing today's burn at a glance without installing a telemetry-hungry wrapper.

So I built `BurnDot` in native C++: a quiet floating ball that reads only local session logs and writes nothing unless you pick a folder. Then, purely for laughs, I forked it into the Jisu edition—packed with offline satirical popups offering a free bowl of shrimp fried rice for desktop pickup.

```cpp
// burndot: zero telemetry, local logs only
read_only(~/.claude, ~/.codex, ~/.gemini/antigravity);
render_floating_ball(today_cost, pace_arrow);
```

---zh---

同时开着 Claude Code、Codex 和 Antigravity 写东西时，就想随手看一眼今天烧了多少 Token、大概花了几杯咖啡钱，又不想装一个还要联网上传数据的套壳应用。

于是用原生 C++ 写了 `BurnDot`：一个贴在屏幕边上的悬浮球，只读本机日志，不联网、不乱写目录。写完正式版不过瘾，干脆派生了一个「极速版」——塞满纯本地假广告和「桌面自取 0 元虾仁蛋炒饭」，一键可关，图一乐。

```cpp
// burndot: zero telemetry, local logs only
read_only(~/.claude, ~/.codex, ~/.gemini/antigravity);
render_floating_ball(today_cost, pace_arrow);
```
