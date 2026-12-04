---
slug: cpp-standards-98-to-23
date: 2025.06
tag: cpp
title: From C++98 to C++23: How Standard C++ Rewrote Its Own Idioms
title_zh: 从 C++98 到 C++23：标准 C++ 怎样一步步改写日常写法
---

Reading modern **[Standard C++ (`isocpp.org`)](https://isocpp.org/)** guides next to legacy enterprise codebases can feel like two different languages. Seeing *which concrete pain point* each three-year ISO revision fixed makes switching between `C++11`/`C++14` baselines and `C++20`/`C++23` effortless.

## 1. `C++98 / C++03` — RAII & Generic Containers

Established C++'s core identity apart from manual C: **deterministic scope-based resource cleanup (`RAII`)**, `std::vector`, and iterator-decoupled STL algorithms. The friction points were returning heavy containers cleanly (relying on pre-move copies), noisy function objects, and zero standard threading memory model.

## 2. `C++11 / C++14` — The Modern Reset

Stroustrup himself noted on `isocpp.org` that `C++11` felt like learning a clean new language—with `C++14` polishing the gaps:

- **Ownership & Move Semantics**: Rvalue references (`&&`), `std::unique_ptr`, and `std::make_unique` (`C++14`) evicted manual `new`/`delete` from everyday code.
- **Ergonomics**: `auto`, `nullptr`, range-`for`, lambdas, strongly scoped `enum class`, `override`, and `constexpr`.
- **Portable Concurrency**: `<thread>`, `<mutex>`, and `<atomic>` replaced OS-specific threading primitives.
- **One subtle CppCon Back-to-Basics trap**: Never write `return std::move(local_vec);` on a local variable! It *breaks* Named Return Value Optimization (**NRVO**), forcing a move where the compiler would have constructed `local_vec` directly in the caller's stack slot. Simply write `return local_vec;`.

## 3. `C++17` — Zero-Copy Views & Honest Return Types

- `std::string_view`: Inspect slices cleanly without allocating heap strings.
- `std::optional` & `std::variant`: Retire fragile `-1` / magic `nullptr` sentinels.
- `if constexpr`: Replace cryptic SFINAE template tricks with plain readable compile-time branches.
- Structured bindings (`auto [key, val] = ...`) and standard `<filesystem>`.

## 4. `C++20` & `C++23` — Guardrails & Composable Errors

`C++20` and `C++23` shift classic runtime traps directly into readable compiler checks:

- **Concepts (`C++20`)**: Turn 200-line template error walls into clear single-line constraint checks.
- **`std::span<T>` & `std::bit_cast` (`C++20`)**: Unified non-owning `(ptr, len)` slices and alias-safe bitwise casts.
- **`std::expected<T, E>` (`C++23`)**: Explicit, zero-exception error propagation (`if (!res) ...`), ideal for systems tools, embedded code, and parsers—paired with `std::print` and `std::mdspan`:

```cpp
// Modern C++20/23 signature: explicit non-owning slice + typed error return
std::expected<uint32_t, ParseErr> checksum(std::span<const uint8_t> bytes);
```

---zh---

翻开 **[isocpp.org](https://isocpp.org/)** 的现代指南，再回头看十年前的老项目，常常有种读两种语言的感觉。理清 ISO 标准委员会每三年到底解决了一个什么真痛点，就能在遗留 `C++14` 底座与最新 `C++20/23` 工程之间自如切换。

## 1. `C++98 / C++03`：立住 RAII 与标准容器

确立了 C++ 和纯 C 的根本分水岭：靠作用域确定性触发析构（**RAII**）管理资源，搭配 `std::vector` 等容器和泛型算法。当时的硬伤在于：按值返回大容器容易触发昂贵拷贝、仿函数写起来太繁琐，且标准库完全没有统一的多线程内存模型。

## 2. `C++11 / C++14`：现代 C++ 的真正起点

正因变化够彻底，`isocpp.org` 也把 `C++11` 称为「几乎像门更好写的新语言」，`C++14` 则补齐了最后几块拼图：

- **移动语义与智能指针**：右值引用（`&&`）、`std::unique_ptr` 和 `C++14` 的 `std::make_unique` 让手写 `new`/`delete` 基本退场。
- **高频日常语法**：`auto`、`nullptr`、范围 `for`、Lambda 表达式、`enum class`、`override`、`constexpr`。
- **可移植并发底座**：`<thread>`、`<mutex>`、`<atomic>` 终结了各平台各写一套原子锁的历史。
- **CppCon 基础讲座反复提醒的常见误用**：返回局部变量时千万别手滑写 `return std::move(local_vec);`——这么写反而会拆掉 **NRVO（具名返回值优化）**，本来原地零成本构造的对象被硬降级成一次移动；老老实实写 `return local_vec;` 才最快。

## 3. `C++17`：零拷贝视图与诚实的返回值

- `std::string_view`：只读切片再也不用动不动 `new` 一份 `std::string`。
- `std::optional` 与 `std::variant`：消灭到处乱飞的 `-1` 和魔法 `NULL` 哨兵值。
- `if constexpr`：把晦涩难懂的 SFINAE 模板技巧拉平为肉眼可读的编译期 `if`。
- 结构化绑定（`auto [k, v] = ...`）与正式纳入标准的 `<filesystem>`。

## 4. `C++20` 与 `C++23`：把护栏和报错全提到编译期

- **Concepts（`C++20`）**：把动辄上百行的模板实例化天书压缩成一行可读的约束提示。
- **`std::span<T>` 与 `std::bit_cast`（`C++20`）**：标准化的连续内存借用视图，以及无未定义行为的跨类型按位重解释。
- **`std::expected<T, E>`（`C++23`）**：面向禁异常系统软件、驱动与解析器的显式错误处理，配合 `std::print` 和多维步长视图 `std::mdspan` 一起落地：

```cpp
// C++20/23 接口签名：非拥有切片 + 显式错误分支，零隐蔽副作用
std::expected<uint32_t, ParseErr> checksum(std::span<const uint8_t> bytes);
```
