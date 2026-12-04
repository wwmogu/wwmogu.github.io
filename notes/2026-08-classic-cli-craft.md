---
slug: classic-cli-craft
date: 2026.08
tag: tools
title: Old-School CLI Craft That Still Pays Rent: Git, Vim & Unix Blades
title_zh: AI 时代依然好使的古法手艺：Git、Vim 与命令行利器
---

When coding agents started writing thousands of lines per minute inside terminals, plenty of people predicted command-line habits would fade out. The opposite happened: **heavy IDEs got slower relative to the loop, while fast, scriptable Unix tools became the native operating surface for human–agent collaboration.**

## 1. Four `Git` Moves Worth Keeping in Muscle Memory

GUI diffs look pleasant until three agents touch different features at the same time or a subtle bug hides across forty commits:

- **`git worktree add ../feat-x -b feat-x`**: Check out another branch into a sibling directory sharing the same object database—no `git stash`, no half-baked branch switching, and no wiping a slow C++ build cache. It also happens to be the exact primitive behind modern parallel agent workspaces.
- **`git bisect run ./test.sh`**: Hand Git a known-good commit, a broken commit, and a deterministic test script; binary search pinpoints the exact offending commit unattended.
- **`git add -p` & `git rebase -i`**: Split mixed edits into small, honest commits instead of dumping an unreviewable `WIP` patch.
- **`git reflog`**: Remember that almost nothing committed locally in `Git` is gone for good—checking `reflog` turns scary rebases calm.

## 2. `Vim` Grammar Over 500 Plugins

You do not need a bloated three-second startup config to get value out of `Vim` or `Neovim`. Knowing **verb + motion/text-object grammar** lets you slice configs, logs, and C++ headers over raw SSH with zero mouse travel:

```text
ci"   -> change inside double quotes      da{   -> delete around braces
vt)   -> select until closing ')'         .     -> repeat last edit
qa...q / @a -> record & replay macro      :g/ERR/d -> delete matching lines
```

Even when agents edit the bulk of a file, opening `nvim` to snip a function signature, record a ten-line macro, or eyeball a diff still feels instantaneous.

## 3. Quiet Unix Sharp Blades

- **`tmux`**: Keeps long builds, test servers, and coding agents alive across flaky SSH connections and laptop lid closes.
- **`ripgrep` (`rg`)**: Instant regex search across whole repositories, respecting `.gitignore` out of the box.
- **`jq`**: Turns nested JSON manifests, CI artifacts, and structured session logs into readable one-liners.
- **Deterministic `Make` / `CMake` + `GDB` batch scripts**: Wrap compiler flags, sanitizers, and smoke tests behind one command so both humans and AI agents run the exact same truth check.

---zh---

AI 编程代理开始在终端里成千行写代码之后，不少人觉得老派命令行工具迟早被淘汰。现实恰好相反：**越是高频并发调试与自动化验收，笨重 IDE 越显拖沓，反倒是轻快、可脚本化的古法 CLI 工具成了人和 AI 代理最顺手的工作台。**

## 1. 至今还在发光的四个 `Git` 肌肉记忆

图形化客户端看单个补丁很舒服，可一旦几个分支并行推进、或者一个 bug 藏在几十次提交之间，命令行原语直接降维打击：

- **`git worktree add ../feat-x -b feat-x`**：共享同一个 `.git` 仓库对象库，直接把另一条分支检出到隔壁目录——不用频繁 `git stash`、不用切换分支破坏 C++ 增量编译缓存，而且这正是如今多代理并行开发工具的底层基石。
- **`git bisect run ./test.sh`**：给定一个好提交、一个坏提交和一条必现验证脚本，二分法全自动定位罪魁提交。
- **`git add -p` 与 `git rebase -i`**：按 hunk 拆分提交、整理干净的原子记录，避免把调试垃圾糊进一个巨型提交里。
- **`git reflog`**：只要东西提交进过本地 Git，基本就不会真丢；敢折腾重写提交历史的底气全靠它。

## 2. `Vim` 真正值钱的不是五百个插件，而是「动词 + 范围」语法

不用把 `Neovim` 折腾成启动三秒的缝合怪，仅凭基础编辑语法，就能在任意裸 Linux 虚机、SSH 终端或容器里零延迟手术文本：

```text
ci"   -> 改写双引号内部内容           da{   -> 连同大括号整块删掉
vt)   -> 选中到右括号前               .     -> 重复刚才那次修改
qa...q / @a -> 录制与回放宏操作       :g/ERR/d -> 批量删掉匹配行
```

很多时候大部分代码确实是 Agent 写的，但最后微调一行配置、批处理几段测试夹具，顺手 `vim` 两下比打开整套 IDE 干脆得多。

## 3. 几把趁手的 Unix 小刀

- **`tmux`**：断开 SSH 或合上笔记本后照样让编译任务、本地测试服务和长跑进程活着。
- **`ripgrep`（`rg`）**：尊重 `.gitignore` 的闪电级全文正则检索，找符号与关键字几乎零等待。
- **`jq`**：顺手拆解 API 返回、清单 JSON 与日志流，一行管道顶半个脚本。
- **`Make` / `CMake` + `GDB` 批处理命令**：把Sanitizer、编译告警与回归测试收进同一条短命令，给人看也给 AI 跑，保证所有人用同一把尺子验收。
