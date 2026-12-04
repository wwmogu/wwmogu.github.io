---
slug: getting-started-cpp
date: 2025.03
tag: cpp
title: Starting C++ the Modern Way: Skip the 1985 C Detour
title_zh: 零基础与转语言入门 C++：别先去背 1985 年的 C 习惯
---

When beginners or engineers arriving from Python, TypeScript, or Java look up how to learn C++, half the tutorials immediately make them memorize `malloc()`, `printf()`, and raw C arrays. On **[Standard C++ (`isocpp.org`)](https://isocpp.org/wiki/faq/how-to-learn-cpp)**, Bjarne Stroustrup gives blunt advice: *learn modern C++ directly as C++, because C-first habits leave bad idioms you only have to un-learn later.*

## 1. Start With Value Semantics & the Standard Library

Think of Python strings/lists or TypeScript objects, except stored contiguously in value form with zero garbage collector:

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> langs{"Rust", "C++23", "Python"};
    std::sort(langs.begin(), langs.end());
    for (const auto& s : langs) {
        std::cout << s << '\n';
    }
}
```

- **Use `{}` initialization (`int count{0};`)**: Unlike `=` assignment, brace initialization rejects silent narrowing conversions such as fitting a `double` into an `int`.
- **Prefer `std::string` and `std::vector<T>` over raw arrays**: They manage capacity safely, know their own `.size()`, and free memory automatically when leaving scope.

## 2. Demystifying the 3-Stage Build Model

Before fighting compiler templates, understand why a `.cpp` file becomes an executable in three separate steps:

1. **Preprocessor (`#include` / `#define`)**: Pastes header files textually into your `.cpp` file and expands macros.
2. **Compiler (per `.cpp` Translation Unit)**: Compiles each `.cpp` independently into an object file (`.o`), catching syntax errors and type mismatches.
3. **Linker**: Stitches `.o` files and libraries together. *Missing header/declaration* = compiler error; *declared a function in `.h` but forgot its `.cpp` body (or forgot `-lmylib`)* = classic `undefined reference` linker error.

## 3. Pass by Value vs `const T&` + Non-Owning Views

Returning a `std::string` or `std::vector` by value is idiomatic and fast thanks to move semantics and copy elision. When **reading** a large container inside a helper function without copying it, pass **`const std::vector<T>&`** or **`std::string_view`** (`C++17`).

## 4. Turn On Your Safety Harness on Day One

Never compile C++ with bare `g++ main.cpp`. Give yourself the same guardrails recommended by the **[C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)** from your very first exercise:

```bash
g++ -std=c++20 -Wall -Wextra -Wconversion -g -fsanitize=address,undefined main.cpp -o app
```

Turning on compiler warnings plus `AddressSanitizer` & `UBSan` immediately turns silent out-of-bounds bugs into clear runtime messages with exact line numbers.

---zh---

很多从 Python、TypeScript 或 Java 转来写 C++ 的新手，一搜教程就被要求先背三个月 `malloc()`、`strcpy()` 和裸指针数组。其实标准 C++ 官网 **[isocpp.org（如何学习 C++）](https://isocpp.org/wiki/faq/how-to-learn-cpp)** 早就有非常直白的忠告：**想学 C++ 就直接从现代 C++ 入手**，先去死啃上世纪八十年代的 C 风格写法，最后多半还得花双倍力气把坏习惯改掉。

## 1. 第一天就该用值类型与标准库

忘记手动拼动态内存和 `char*`，现代 C++ 的入门子集完全可以像高层语言一样干净，同时依然没有 GC：

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> langs{"Rust", "C++23", "Python"};
    std::sort(langs.begin(), langs.end());
    for (const auto& s : langs) {
        std::cout << s << '\n';
    }
}
```

- **用 `{}` 统一初始化**：比如 `int n{0};`，大括号初始化会直接在编译期拦截 `double` 硬塞进 `int` 这类窄化精度丢失。
- **用 `std::string` 和 `std::vector<T>` 代替裸数组**：自带 `.size()`、按需扩容、离开作用域自动清理，99% 的基础代码根本不需要自己敲 `new` 和 `delete`。

## 2. 一张图看懂三阶段编译模型

真正卡住 C++ 新人的往往不是语法，而是报错出自哪个阶段——记住每个 `.cpp` 都分三步落地：

1. **预处理（`#include` / `#define`）**：把头文件纯文本粘贴进 `.cpp`，顺便展开宏。
2. **编译（每个 `.cpp` 作为独立编译单元）**：检查语法与类型签名，生成 `.o` 目标文件。
3. **链接（Linker）**：把所有 `.o` 和库拼成可执行文件。**缺声明**报编译错；**`.h` 里声明了函数却忘了写 `.cpp` 实现（或漏链库）**，才报经典的 `undefined reference` 链接错。

## 3. 参数传递的两条简单规律

返回值尽管按值 `return`（现代编译器有返回值优化和移动语义兜底）；只是想**只读读取**一个不打算改的大对象时，传 **`const T&`** 或 **`std::string_view`**（C++17）即可，不复制也改不坏调用方。

## 4. 从第一天就系好编译器与 Sanitizer 安全带

学 C++ 千万不要只敲一句光秃秃的 `g++ main.cpp`。参考 **[C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)** 的精神，把告警和运行时检查从第一天就打开：

```bash
g++ -std=c++20 -Wall -Wextra -Wconversion -g -fsanitize=address,undefined main.cpp -o app
```

加上这两组标志，哪怕手误写出了数组越界或未初始化读取，程序也会立刻指着具体行号当场抓现行，不用对着随机崩溃猜半天。
