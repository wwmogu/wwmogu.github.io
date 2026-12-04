---
slug: cpp-oop-vtable
date: 2025.05
tag: cpp
title: C++ Classes Without the Dogma: Value Semantics, vtables & Rule of Zero
title_zh: 放下教条学 C++ 类设计：值语义、虚表布局与零法则
---

The **[Standard C++ FAQ](https://isocpp.org/wiki/faq/big-picture)** explicitly calls C++ a **multi-paradigm language**, not "everything must inherit from a root `Object` class." Looking directly at byte layout (`sizeof(T)`) and value semantics explains when classes help and when inheritance hurts.

## 1. Plain Value `struct`/`class` vs Polymorphic `vtable`

In C++, `struct` and `class` generate **identical machine code**—they differ only in default access (`public` vs `private`). Without `virtual` functions or inheritance, a class costs **zero hidden memory** beyond its fields and alignment padding.

The moment you add even one `virtual` method, the compiler places a hidden pointer (`vptr`, typically 8 bytes on 64-bit platforms) inside every instance pointing to a shared read-only dispatch table (`vtable`):

```cpp
struct Base {
    virtual ~Base() = default;      // mandatory if deleted via Base*
    virtual void reset() = 0;
};

struct TimerState final : Base {
    uint32_t counter{0};
    void reset() override { counter = 0; }
};
```

- **Why `virtual ~Base() = default;` is mandatory**: Deleting a derived object through `Base*` with a non-virtual base destructor triggers Undefined Behavior and skips derived member cleanup.
- **Keep hot inner data non-virtual**: Millions of math vectors, vertices, or particle structs cannot afford an extra 8-byte `vptr` per element or indirect calls preventing vectorization.

## 2. Object Slicing & Value Semantics

Passing a `Derived` object by value into `void f(Base b)` copies only the `Base` sub-object and overwrites the `vptr`—silently chopping off derived fields (**object slicing**). Give polymorphic base classes `virtual` destructors and mark copy operations `= delete;` so slicing fails to compile instead of corrupting state silently.

## 3. Rule of Zero vs Rule of Five (`isocpp.org` Core Guidelines)

- **Rule of Zero (Default for 95% of classes)**: Store values, `std::vector`, `std::string`, and `std::unique_ptr` as members and write **zero** custom destructors, copy constructors, or assignment operators—the compiler generates correct move & copy operations for free.
- **Rule of Five (Only raw resource wrappers)**: Only if your class owns a raw OS file descriptor, socket, or C library handle directly should you implement the destructor plus all copy/move special members (usually deleting copy if ownership is exclusive, or even better, wrapping the C handle in `std::unique_ptr<Handle, CustomDeleter>` to stay Rule of Zero!).

## 4. Composition & `std::variant` Before Deep Inheritance

Textbook 5-layer inheritance trees age terribly in real systems. Follow the modern CppCon *Back to Basics* consensus on **Value Semantics**: compose small structs (`has-a`), constrain templates statically with `C++20` `Concepts`, or use `std::variant` + `std::visit` when a closed set of alternatives does not need runtime plugin loading.

---zh---

**[标准 C++ 官方 FAQ](https://isocpp.org/wiki/faq/big-picture)** 对 C++ 的定位从来不是「纯面向对象语言」，而是**多范式（Multi-paradigm）语言**——并不是什么模块都得套在五层基类继承树里。直接盯着 `sizeof(T)` 的内存排布和汇编调用去看，很快就能搞懂何时该写值语义结构体，何时才该上虚函数。

## 1. 普通值类与虚函数表（`vptr` / `vtable`）

在 C++ 里，`struct` 和 `class` 编译出来的**机器码完全一致**，唯一差别只是成员默认是 `public` 还是 `private`。只要一个类没有 `virtual` 函数也没有继承，它除了成员本身与字节对齐填充外，**没有任何隐藏内存开销**。

而一旦类里出现哪怕一个 `virtual` 函数，编译器就会给每个对象塞进一个隐藏的虚表指针（`vptr`，64 位下占 8 字节），指向全类型共享的只读跳转表（`vtable`）：

```cpp
struct Base {
    virtual ~Base() = default;      // 只要会用 Base* delete 就必加
    virtual void reset() = 0;
};

struct TimerState final : Base {
    uint32_t counter{0};
    void reset() override { counter = 0; }
};
```

- **基类析构必须 `virtual`**：如果拿 `Base*` 指向派生对象并执行 `delete base_ptr`，缺少虚析构函数会跳过派生类清理，直接构成未定义行为。
- **高频数据阵列别加 `virtual`**：百万级粒子、三维顶点或信号样本既承受不起每个元素白背 8 字节，也承受不起循环内无法内联与向量化的间接跳转。

## 2. 对象切片（Object Slicing）与值语义防护

把 `Derived` 按值传给 `void f(Base b)` 时，编译器只会拷贝 `Base` 那半块并覆写 `vptr`，派生类字段全部被无声削掉。最简单的防呆措施就是在多态基类里把拷贝构造与拷贝赋值顺手 `= delete;`，让错误传值直接在编译期报错。

## 3. 零法则（Rule of Zero）与五法则（Rule of Five）

- **Rule of Zero（95% 业务类首选）**：成员只放普通值、`std::string`、`std::vector` 和 `std::unique_ptr`，五个特殊成员函数一个都不手写，让编译器自动合成移动与析构。
- **Rule of Five（仅裸资源封装时写全套）**：只有类自己直接握着操作系统文件描述符、Socket 或 C 库句柄时，才完整定义析构和拷贝/移动操作（独占句柄往往还要把 `std::unique_ptr` 配删除器当作更省事的替代方案）。

## 4. 先组合、多用值语义与 `std::variant`

少写教科书式的多层深度继承，优先用「小组件按成员组合进大结构」（has-a）；编译期接口约束用 `C++20 Concepts`；如果是已知封闭集合的多状态分支，直接拿 `std::variant` 配 `std::visit` 往往比虚函数基类更简单好测、没有堆分配。
