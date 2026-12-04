---
slug: orca-worktree-ade
date: 2026.10
tag: tools
title: "Orca: Isolating Parallel Coding Agents with Git Worktrees"
title_zh: "Orca：用独立 Git Worktree 跑并行编程代理的桌面工作台"
---

When three coding agents edit the same repository inside one working tree, branch switching and half-edited files waste more time than writing code by hand ever did. **Git worktrees** fix the isolation problem at the filesystem level, and [**Orca**](https://github.com/stablyai/orca) turns that primitive into a unified desktop Agent Development Environment.

## 1. One Task, One Isolated Worktree

In [`stablyai/orca`](https://github.com/stablyai/orca), kicking off a new task spins up a fresh `git worktree` and branch automatically instead of mutating your main checkout. You can run bots driven by your own existing subscriptions—`Claude Code`, `Codex`, `OpenCode`, or custom CLI agents—side by side across isolated directories that share the same fast local Git object database.

- **Zero stash juggling**: Inspecting a review fix in one worktree never interrupts a long C++ or Rust build running in another.
- **Agent-native CLI**: Even agents inside terminals can spin up sibling worktrees cleanly via `orca worktree create`.

## 2. Built-In Diff Review, PR Flow & Live App Previews

Rather than bouncing between a terminal window, a browser tab, and GitHub to check what three bots just changed, Orca packs the review loop alongside the terminals:

- Integrated file tree and unified diff viewer tailored for small, reviewable PR checks.
- Embedded browser preview next to local dev servers when agents iterate on web UI or visual fixes.
- Support for **remote SSH worktrees** plus mobile notifications so you can review a stalled session or nudge an agent even after stepping away from the desk.

---zh---

在同一个工作目录里同时指挥三四个 AI 代理改代码，最先崩溃的往往不是模型智力，而是 Git 工作区踩踏：分支切来切去、`git stash` 冲突、顺带还把昂贵的 C++ 增量编译缓存清个精光。

开源项目 [**Orca**](https://github.com/stablyai/orca)（`stablyai/orca`）干脆把 **「每个任务独占一个 `git worktree`」** 做成了桌面端「代理开发环境（ADE）」的默认工作流。

## 1. 一项任务对应一个独立 Worktree

在 Orca 里每开一条新任务，都会自动基于仓库新建干净的独立分支与 `git worktree` 目录，并沿用你自己的 `Claude Code`、`Codex`、`OpenCode` 等 CLI 订阅账号：

- **告别工作区互相打架**：几个代理并行写模块、跑构建互不干扰，再也不用频繁 `stash` 或小心翼翼避开同一批文件。
- **命令行同样可用**：代理自己也可以通过 `orca` CLI 创建和关联同级 worktree，把任务拆分直接落地到物理隔离目录上。

## 2. Diff 审阅、PR 流程与远端接力放进同一块桌面

写得飞快的 AI 很容易让人陷入「审不过来」的瓶颈，Orca 把验收和辅助链路顺手接在了终端旁边：

- **统一 Diff 与 PR 审阅**：不用在编辑器、终端与浏览器之间反复切窗，顺着任务面板就能直接看每条 worktree 的干净改动。
- **内嵌浏览器与远端 SSH Worktree**：一边改页面一边在同一桌面里看实时预览；配合远端开发与移动端通知能力，临时离开电脑也能给卡在确认步骤的会话回一句继续推进。
