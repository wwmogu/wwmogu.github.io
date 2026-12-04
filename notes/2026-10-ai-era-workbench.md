---
slug: ai-era-workbench
date: 2026.10
tag: tools
title: My AI-Era Workbench: Herdr, Orca, Suno & Toonflow
title_zh: AI 时代的案头新玩具：Herdr、Orca、Suno 与 Toonflow
---

Once you move past chatting with a single assistant tab and start orchestrating multiple coding agents alongside music and video experiments, ordinary terminal tabs and chat windows fall apart quickly. Here are four AI-era tools that have earned permanent spots on my workbench.

## 1. [`Herdr`](https://herdr.dev/) — Persistent Runtime & Multiplexer for Coding Agents

Running Claude Code or Codex inside raw terminal splits has one annoying flaw: you constantly forget which pane is idle, which one finished cleanly, and which agent stopped to ask a yes/no question.

[`Herdr`](https://github.com/herdrdev/herdr) acts as a terminal multiplexer built specifically for coding agents. Its lightweight Rust daemon (`herdr-core`) keeps real terminal sessions alive across app restarts and remote SSH drops, tracks live agent states (`working`, `blocked` on input, or `done`) right in a sidebar, and lets agents spawn or coordinate sibling panes through a CLI and socket API.

## 2. [`Orca`](https://github.com/stablyai/orca) — Parallel Worktree Agent Development Environment

When running multiple bots at once on the same codebase, branch collisions waste more time than typing ever did.

[`Orca`](https://github.com/stablyai/orca) (`stablyai/orca`) treats every task as its own isolated **Git worktree** inside a desktop "Agent Development Environment." You can spin up parallel sessions of Claude Code, Codex, Gemini, or other CLI agents side by side, inspect unified diffs, review pull requests, preview web apps in an embedded browser, and even approve or nudge stalled sessions from mobile when stepping away from the keyboard.

## 3. [`Suno`](https://suno.com/) — From Lyrics & Mood Tags to Trailer Soundtracks

Even when you are shipping open-source code, demos and launch trailers still carry far more punch when the soundtrack fits instead of relying on generic stock loops.

With `Suno`, feeding rough structural lyrics, tempo cues, and genre tags produces coherent tracks and vocal choruses in minutes—fast enough to cut full community MVs (like *Play It Anywhere* / *《换个地方玩》*) and background themes to match visual edits on the fly.

## 4. [`Toonflow`](https://github.com/HBAI-Ltd/Toonflow-app) — Structured Storyboard & AI Video Pipelines

Generating AI video clips one isolated prompt at a time turns characters and camera continuity into chaos after three shots.

[`Toonflow`](https://github.com/HBAI-Ltd/Toonflow-app) (`HBAI-Ltd/Toonflow-app`) approaches AI short dramas and animated comics as an actual production pipeline on an infinite node canvas: splitting text scripts into chapters, extracting **consistent character and scene cards**, generating editable frame-by-frame storyboards, and synthesizing shot-by-shot video clips into a timeline ready for final editing.

---zh---

一旦开发模式从「跟单个对话框问答」升级成同时开好几个编程 Agent、再顺带剪宣传片和配原声，普通浏览器多标签和零散终端窗口很快就会失控。下面这四个 AI 时代的新工具，最近一直在我的高频工作台列表里。

## 1. [`Herdr`](https://herdr.dev/) —— 给编程 Agent 准备的持久化终端调度器

直接用普通终端分屏跑多个 Claude Code 或 Codex 最头疼的是「看不清状态」——哪块面板干完了、哪块卡在等你确认权限、哪块早报错了，得一个个切过去肉眼巡检。

[`Herdr`](https://github.com/herdrdev/herdr) 本质上是专门围绕编程代理设计的终端复用器：后台轻量 Rust 守护进程（`herdr-core`）负责稳稳托住真实终端会话，关掉客户端或 SSH 断线都不会丢现场；侧边栏能直接标出每个 Agent 当前处于运行中、等待输入阻塞还是已完成，还支持通过 CLI 和 Socket 接口让 Agent 自己拉起与协同新面板。

## 2. [`Orca`](https://github.com/stablyai/orca) —— 基于独立 Worktree 的并行代理工作区

在同一份仓库里同时指挥三四个 AI 干活，如果不做目录隔离，光是 Git 文件互相踩踏就能让人崩溃。

[`Orca`](https://github.com/stablyai/orca)（`stablyai/orca`）把「每个任务独占一个 **Git Worktree**」直接做成了默认工作流，把 Claude Code、Codex、Gemini 等命令行代理统一收进桌面代理开发环境里：一边并行跑任务，一边内置统一 Diff 审阅、PR 链路和内嵌浏览器预览，离开电脑时甚至还能用手机端收通知、远程接力回复。

## 3. [`Suno`](https://suno.com/) —— 从歌词与风格标签直接长出宣传片配乐

哪怕写的是开源硬核项目，做版本宣传片或整活视频时，一首契合气氛的原创配乐也比千篇一律的免版权罐头音乐抓耳得多。

`Suno` 让「写几段分镜词 + 定好节奏和风格标签 → 几分钟内试出几版抓耳成品」成了日常动作——无论是整活向原声 BGM，还是像 *《换个地方玩》（Play It Anywhere）* 这样的社区 MV，都可以边剪镜头边迭代配乐节奏。

## 4. [`Toonflow`](https://github.com/HBAI-Ltd/Toonflow-app) —— 把漫剧与 AI 短片拆成可控流水线

用文生视频工具最崩的一件事，就是一句一段单抽盲盒：第三个镜头主角换了张脸，第五个镜头场景灯光全变。

开源项目 [`Toonflow`](https://github.com/HBAI-Ltd/Toonflow-app) 把 AI 短剧和漫剧做成了无限画布流水线：先把故事或小说拆章结构化生成剧本，沉淀**固定的角色与场景设定卡**保住一致性，再逐镜出分镜图并微调，最后按镜头转动态视频送进剪辑时间线——比起瞎抽提示词，更像正经的小规模制片厂工作流。
