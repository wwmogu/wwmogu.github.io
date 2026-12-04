---
slug: cpp-with-ai-agents
date: 2026.02
tag: cpp
title: Writing Modern C++ with AI Agents: Types & Sanitizers as Guardrails
title_zh: 用 AI 代理写 Modern C++：把类型系统与 Sanitizer 当成护栏
---

AI coding agents thrive when feedback loops are crisp and fast. Give an agent 1985-style C++ full of `void*` casts, raw `new`/`delete`, and silent integer return codes, and it will happily generate plausible-looking code riddled with subtle **Undefined Behavior** that passes a quick eyeball check. Give it Modern C++ anchored in the **[C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)**, and C++ becomes a surprisingly disciplined partner for agentic workflows.

## 1. Types as Machine-Checkable Agent Contracts

Agents occasionally hallucinate ownership rules or forget error checks in long prompts. Strong Modern C++ types turn those assumptions into compiler errors instead of runtime surprises:

```cpp
// Weak C-style contract: unclear ownership, silent null, raw size bug surface
int parse_packet(uint8_t* data, size_t len, struct Packet** out);

// Strong C++20/23 contract: clear borrow, explicit value-or-error return
[[nodiscard]] std::expected<Packet, ParseError> parse_packet(
    std::span<const uint8_t> frame);
```

When you constrain interfaces with **`std::span`**, **`std::unique_ptr`**, **`std::optional`**, **`[[nodiscard]] std::expected`**, and `C++20` **`Concepts`**, an agent cannot silently forget who frees `out`, ignore a failure path without a warning, or pass an unsized pointer.

## 2. Compiler + Sanitizers as an Automated Oracle

Unlike dynamic languages where broken code only fails if tests execute every path, a strict C++ toolchain hands coding agents rich diagnostics in seconds:

- **Strict Warnings (`-Wall -Wextra -Wconversion -Werror`)**: Immediately forces agents to fix signed/unsigned mismatches, narrowing bugs, and missing `switch` enum branches.
- **Sanitizers (`-fsanitize=address,undefined,thread`) + `clang-tidy`**: Run tests under `ASan + UBSan + TSan` inside the agent loop. Whenever an agent writes a dangling view (`string_view` outliving a temporary string) or an integer overflow, the sanitizer prints an exact stack trace that the agent can fix automatically before handing code back to you.

## 3. Keep Headers Boring and Context Small

The biggest mistake when steering agents on C++ codebases is massive template-heavy god headers that take minutes to recompile:

- Keep `.h` files readable with explicit data types, small `const` methods, and plain `.cpp` translation units so incremental rebuilds stay under two seconds.
- Pair every task with a **failing unit test first** (including `nullptr`, zero-length `span`, and boundary values) plus sanitizers enabled by default—humans define the invariants and system boundaries, while the compiler, sanitizers, and AI agent iterate fast on the implementation.

---zh---

很多人以为 AI 编程代理写 Python、TypeScript 最顺手，写 C++ 一定到处埋雷。确实，如果你交给 AI 的是一个满屏幕 `void*` 强转、裸 `new`/`delete` 和 `-1` 错误码的老式 C/C++ 代码库，代理会以极高效率写出「看着能编过、一跑全踩未定义行为（UB）」的代码。但只要把 **[C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)** 变成接口硬约束，Modern C++ 反而极适合代理协作。

## 1. 把类型系统直接写成给 AI 看的「验收契约」

代理写代码最容易忘掉「谁负责释放内存」和「出错怎么返回」，把接口升级成现代 C++ 词汇类型后，违约根本过不了编译：

```cpp
// 含糊的老式接口：谁分配谁释放？len 有没有传对？错误码记没记？
int parse_packet(uint8_t* data, size_t len, struct Packet** out);

// 给编译器与 AI 的清晰契约：借用切片、无裸所有权、不可忽略错误返回
[[nodiscard]] std::expected<Packet, ParseError> parse_packet(
    std::span<const uint8_t> frame);
```

用上 **`std::span`**、**`std::unique_ptr`**、**`std::optional`**、**`[[nodiscard]] std::expected`** 和 `C++20` **`Concepts`** 后，代理就算想遗漏释放分支或传错参数尺寸，编译器也会第一时间把它拦下来。

## 2. 编译器 + Sanitizer 就是 AI 最诚实的裁判

与其靠人肉通读代理吐出来的几百行 C++，不如把整条自动检查链配进本地测试命令里让代理自己闭环：

- **高强度编译告警（`-Wall -Wextra -Wconversion -Werror`）**：顺手把有符号/无符号混比、精度窄化、`switch` 漏枚举分支全部转成编译报错。
- **三大运行时抓虫器（`-fsanitize=address,undefined,thread`）+ `clang-tidy`**：让代理跑单测时默认挂上 `ASan + UBSan + TSan`。一旦代理写出临时对象销毁后继续用的 `string_view`、越界读取或数据竞争，运行时会当场吐出带行号的调用栈，代理能自己按栈修完。

## 3. 把头文件写得「一眼望穿」，保持秒级增量编译

用 AI 写 C++ 最忌讳堆出编译一次要两分钟的复杂模板「上帝头文件」：

- 让 `.h` 保持朴素直白，只暴露清晰的数据结构、所有权和短签名，实现老实沉到独立 `.cpp` 编译单元，把编译 + 测试周期压在一两秒内。
- 每次任务坚持**先补一条必败边界用例**（包含空 `span`、极限长度与异常分支）再挂着 Sanitizer 交付：人盯死所有权不变量和模块边界，编译器、Sanitizer 与 AI 代理负责高速施工与自查。
