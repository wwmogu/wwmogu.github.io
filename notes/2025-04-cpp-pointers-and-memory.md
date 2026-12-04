---
slug: cpp-pointers-memory
date: 2025.04
tag: cpp
title: C++ Memory, Pointers & Lifetime: Stack, Heap & Ownership
title_zh: 把 C++ 内存、指针与生命周期摊开讲：栈、堆与所有权
---

Higher-level abstractions work effortlessly right up until an interface crosses C FFI, parses packed binary bytes, or mutates a container while holding an old reference. Separating **where memory lives** from **who owns its lifetime**—a core theme of CppCon's *Back to Basics* sessions and the **[C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)**—resolves most mystery crashes before opening a debugger.

## 1. Stack Storage vs Dynamic Heap Ownership

Every local variable lives in an **automatic stack frame**: allocation is a stack pointer move, and destruction runs deterministically in reverse order when leaving `{}`—even if an error returns early.

Dynamic heap memory (`std::vector<T>`, `std::string`, `std::unique_ptr<T>`) outlives a single stack frame, so the **[C++ Core Guidelines (`R.3`, `R.11`)](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)** draw a crisp line: **never manage raw owning pointers manually; assign single ownership (`std::unique_ptr`) or container ownership (`std::vector`), and treat raw pointers (`T*`) / references (`T&`) strictly as non-owning observers.**

## 2. Reading Pointers, References & `const` Right-to-Left

Read C++ pointer declarations **right-to-left**:

```cpp
const uint32_t* p_ro_data = &reg;  // pointer can rebind; pointee is read-only
uint32_t* const p_fixed   = &reg;  // pointer is fixed; pointee is mutable
uint32_t&       ref       = reg;   // non-null alias bound once at init
```

- **Reference (`T&`)**: Expresses a non-null contract that cannot be rebound (`null` references are Undefined Behavior).
- **Pointer (`T*`)**: Expresses "optional or nullable non-owning borrow" (and always check for `nullptr` before dereferencing).
- **`std::span<T>` (`C++20`)**: Eliminates classic C array-to-pointer decay by bundling `(pointer, length)` into a single zero-overhead non-owning view.

## 3. Alignment, Strict Aliasing & `std::bit_cast`

Casting a raw byte buffer (`uint8_t*`) straight to a typed struct pointer (`reinterpret_cast<const Header*>(buf)`) risks unaligned faults and violates C++'s **strict aliasing** rules. Modern compilers optimize fixed-size `std::memcpy` (or `C++20`'s `std::bit_cast`) into a single register load with zero UB:

```cpp
uint32_t header_word = 0;
std::memcpy(&header_word, raw_bytes, sizeof(header_word));
```

## 4. Two Classic Lifetime Traps

Even without a single raw `new`, lifetimes still bite in two places:

1. **Vector Reallocation Invalidation**: Holding a pointer, reference, or iterator to `vec[0]` and calling `vec.push_back(...)` can reallocate the backing buffer, leaving the saved pointer dangling.
2. **Raw Pointers Escaping Locks or Threads**: Returning or using a raw pointer/reference to internal state after unlocking a mutex opens a use-after-free race. Copy small values or transfer ownership cleanly inside the critical section, and run `AddressSanitizer` on every buffer-heavy test suite.

---zh---

写高级抽象平时顺手得很，一旦遇到 C 语言互操作、解析二进制包或者容器扩容，最后全都会落回同一道坎：**内存究竟住在哪、到底归谁管释放**。把 **标准 C++ Core Guidelines（[`R.3`/`R.11`](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)）** 和 CppCon「回到基础」系列里反复强调的「所有权与借用边界」拎清，绝大多数玄学段错误不用进调试器就能看穿。

## 1. 栈上的自动生命周期，与堆上的显式所有权

普通局部变量住在**栈帧（Stack）**里，分配就是移动栈指针，离开当前 `{}` 作用域时编译器自动按逆序调用析构——哪怕中途提前 `return` 也一样严谨。

只有数据需要跨过函数边界或动态伸缩时才上堆，因此 Core Guidelines 把规则划得死死的：**堆资源的生杀大权交给 `std::unique_ptr<T>` 或 `std::vector<T>` 保管；函数签名里的 `T*` 和 `T&` 一律只代表「借来看一眼，不管释放」。**

## 2. 指针、引用与 `const` 从右往左读

遇到让人犯晕的指针修饰，始终按**从右往左**读变量名旁边的关键字：

```cpp
const uint32_t* p_ro_data = &reg;  // 指针自己可以改指向；目标数据只读
uint32_t* const p_fixed   = &reg;  // 指针绑死不能改指向；目标数据可写
uint32_t&       ref       = reg;   // 初始化时绑定、永不为空的非空别名
```

- **引用（`T&`）**：用来表达「必须存在、且从不换绑」的参数契约（构造出空引用直接属于未定义行为）。
- **指针（`T*`）**：适合「可能为空或需重绑的非拥有观测者」，解引用前老实判断 `nullptr`。
- **`std::span<T>`（`C++20`）**：直接把传统 C 数组传参退化丢失长度的大坑填平，用极轻量的 `(指针, 长度)` 非拥有视图接管连续内存。

## 3. 内存对齐、严格别名与 `std::bit_cast`

拿一段字节流直接写 `reinterpret_cast<const Header*>(buf)`，既可能踩硬件未对齐访问崩溃，又违反 C++ 严格别名（Strict Aliasing）规则。标准安全做法是 `std::memcpy` 或 C++20 `std::bit_cast`，现代编译器都会直接优化成一条加载指令：

```cpp
uint32_t header_word = 0;
std::memcpy(&header_word, raw_bytes, sizeof(header_word));
```

## 4. 不写 `new` 也会踩中的两个生命周期陷阱

- **容器扩容导致的指针/迭代器失效**：手里握着 `&vec[0]` 的指针或引用，随后又 `vec.push_back(...)` 触发底层数组重分配搬家，原指针立刻变悬垂指针。
- **把锁内拿出的裸指针带到锁外用**：刚解锁就去解引用刚刚查表返回的内部裸指针，另一条线程只要顺手删改容器就是标准的 Use-After-Free。临界区内尽量拷贝值语义小结构或用 `ASan` 兜底扫描。
