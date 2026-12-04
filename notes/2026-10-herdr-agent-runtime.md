---
slug: herdr-agent-runtime
date: 2026.10
tag: tools
title: "Herdr: A Persistent Terminal Runtime & Multiplexer for Coding Agents"
title_zh: "Herdr：给多路编程 Agent 准备的持久化终端运行时"
---

Running one coding agent inside a terminal split feels magical right up until you spin up four or five at once. Before long, plain panes turn into a guessing game: which agent is still crunching tests, which one paused to ask a confirmation question, and which finished twenty minutes ago?

[**Herdr**](https://herdr.dev/) ([`herdrdev/herdr`](https://github.com/herdrdev/herdr)) solves that coordination overhead by treating terminal multiplexing specifically as a runtime for AI coding agents rather than generic human shells.

## 1. Persistent `herdr-core` Panes Across Restarts

Behind the interface sits a lightweight Rust daemon (`herdr-core`). Every coding agent—whether `Claude Code`, `Codex`, `Devin CLI`, `OpenCode`, or `Kimi Code CLI`—lives inside a genuine interactive PTY with its full scrollback, child servers, and shell environment preserved across GUI closes, app upgrades, or dropped SSH connections.

## 2. Live Agent State Without Polling Every Pane

Instead of cycling through splits by eye to see if a worker stalled, Herdr watches session signals and surfaces live states directly in the sidebar and workspace tabs:

- **Running**: Actively invoking tools or writing files.
- **Waiting for Input**: Paused on a user prompt or approval gate, letting you jump straight to the exact pane needing a human decision.
- **Done / Idle**: Cleanly returned control and ready for diff inspection or next tasks.

## 3. Scriptable Coordination Between Agents

Because Herdr exposes structured CLI and local socket primitives alongside plugin integrations, scripts or a coordinator agent can spawn sibling panes, inject targeted follow-ups, and arrange layouts reproducibly—bridging classic Unix `tmux` resilience with multi-agent workflows.

---zh---

只开一两个编程代理时，普通终端分屏还挺够用；一旦同时拉起四五个窗口并行跑修改与测试，纯分屏很快会变成猜谜游戏：到底哪一格还在跑单测、哪一格停在等你按 `y` 确认、哪一格二十分钟前就已经干完等着验收？

[**Herdr**](https://herdr.dev/)（[`herdrdev/herdr`](https://github.com/herdrdev/herdr)）把终端复用器重新设计成了面向 AI 编程代理的持久化工作台。

## 1. 靠 `herdr-core` 托底的真终端持久化

桌面前端底下是一层轻量的 Rust 守护进程（`herdr-core`）。无论跑在里面的是 `Claude Code`、`Codex`、`Devin CLI`、`OpenCode` 还是其他终端代理，每一个都握着完整的真实伪终端（PTY），命令历史、日志和后台子进程全在宿主保活——重启客户端或者断了 SSH 也不会丢掉正在干活的现场。

## 2. 一眼看清「哪格在等我决断」

用普通分屏最耗精力的是挨个切换窗口巡检状态。Herdr 直接把每个代理窗口的运行状态提炼到侧边栏与工作区标签上：

- **运行中**：工具调用和代码改动还在推进，不用打扰。
- **等待输入 / 阻塞**：代理弹出确认框或提问卡住了，点过去只回那一行关键拍板。
- **已完成 / 空闲**：立刻接手跑回归验证或派发下一项任务。

## 3. 代理也能调度的自动化原语

除了给人用之外，Herdr 还开放了清晰的 CLI 与本地 Socket 控制原语和社区插件机制——脚本或主协调代理可以直接创建新面板、编排布局或跨会话唤醒同级 Worker，算得上 AI 时代延续 `tmux` 精神的那块趁手底座。
