---
slug: mcu-for-cs-grads
date: 2025.08
tag: eda
title: MCU Crash Course for CS Grads: Memory Maps, MMIO, W1C & Interrupts
title_zh: 给 CS 背景补一课 MCU：内存映射、MMIO、W1C 与中断
---

Most Computer Science curricula teach user-space C above an operating system—virtual memory, `malloc`, POSIX sockets, and stdio. Opening microcontroller firmware feels alien at first because there is no MMU hiding the hardware: your C pointers talk directly to electrical registers inside a single physical address space.

## 1. One Flat Physical Address Space

On a classic `Arm Cortex-M` microcontroller, CPU cores, Flash, SRAM, and peripherals share one `4 GB` (`0x0000_0000`–`0xFFFF_FFFF`) address map:

- **Code / Flash (`0x0800_0000` typical)**: Read-only non-volatile storage where your compiled binary lives and often executes in place (XIP).
- **SRAM (`0x2000_0000` typical)**: Fast volatile RAM holding globals, heap, and the stack.
- **Peripherals (`0x4000_0000`+)**: Memory-Mapped I/O (**MMIO**). Reading or writing these addresses does not hit RAM—it drives UART pins, timer counters, ADC triggers, or CAN controllers.
- **Private Core Bus (`0xE000_0000`+)**: Built-in `Arm` debug/system blocks such as `SysTick` timers and the `NVIC` interrupt controller.

## 2. MMIO, `CMSIS-SVD` & the `W1C` Trap

Silicon vendors document thousands of peripheral bit-fields in PDFs and machine-readable **[CMSIS-SVD](https://open-cmsis-pack.github.io/svd-spec/main/index.html)** XML files—used both to generate typed C register headers and to show live register trees inside debuggers.

Reading datasheets reveals a surprise CS courses never mention: **a memory address is not plain RAM**. Hardware registers can be read-only (`RO`), write-only (`WO`), read-to-clear, or **Write-1-to-Clear (`W1C`)**—where writing a `1` clears an interrupt status flag instead of setting it:

```c
// BAD on a Write-1-to-Clear (W1C) status register:
// Other pending flags read back as 1, so |= accidentally clears them too!
UART->SR |= UART_RX_FLAG;

// GOOD: write only the specific flag bit you handled
UART->SR = UART_RX_FLAG;
```

## 3. `volatile` Is Not a Memory Barrier

Every embedded guide says "mark MMIO pointers `volatile`." What does `volatile` actually guarantee—and what does it *not* do?

- **What `volatile` prevents**: Compiler optimizations caching a register value in a CPU register across loop iterations, reordering `volatile` accesses relative to each other, or eliminating a repeated write.
- **What `volatile` does NOT prevent**: Out-of-order execution or CPU write-buffer posting in hardware. When filling a `DMA` descriptor in SRAM before ringing a `DMA` doorbell register, use an explicit architecture barrier (`__DSB()` / `__DMB()`) so descriptor writes reach memory before the hardware engine starts reading.

## 4. Before `main()`: Vector Tables, `NVIC` & `DMA`

An MCU boot sequence has zero magic once you see the reset vector:

1. **Hardware Reset**: The core fetches word `0` (`0x0000_0000`) into the initial Stack Pointer (`SP`) and word `1` (`0x0000_0004`) as `Reset_Handler` (no OS loader required).
2. **Startup Assembly / C**: Copies initialized globals (`.data`) from Flash to SRAM, zeroes `.bss`, configures clocks (`PLL`), and finally calls `main()`.
3. **Interrupts (`NVIC`) & `DMA`**: When a hardware interrupt fires, the CPU hardware stacks context (`r0–r3, r12, lr, pc, xpsr`) and jumps to the ISR. Keep ISRs short and non-blocking; let `DMA` engines copy UART/SPI/ADC buffers straight to SRAM while the CPU handles control loops or sleeps in `WFI`.

---zh---

大多数计算机专业出身的同学，大学里写的 C/C++ 都跑在操作系统之上：有虚拟内存、有 `malloc`、有系统调用。第一次打开单片机（MCU）固件代码时很容易懵——因为没有 MMU 隔在中间，你的指针解引用直接打在片上外设电路上。

## 1. 一张平坦的 4 GB 物理地址地图

以常见的 `Arm Cortex-M` MCU 为例，Flash、SRAM 和所有外设共用同一张 `0x0000_0000` 到 `0xFFFF_FFFF` 的物理地址表：

- **Flash 区（常见如 `0x0800_0000` 起）**：只读非易失存储，编译出的机器码放这里并经常原地执行（XIP）。
- **SRAM 区（常见如 `0x2000_0000` 起）**：存放全局变量、栈和堆的高速读写内存。
- **片上外设区（`0x4000_0000` 起）**：这就是 **MMIO（内存映射 I/O）**。读写这个区域的地址不是存数字，而是在直接拨动串口、定时器、ADC 或 CAN 控制器的硬件电路。
- **内核私有总线（`0xE000_0000` 起）**：`Arm` 内核自带的系统滴答定时器 `SysTick` 与嵌套向量中断控制器 `NVIC`。

## 2. MMIO、`CMSIS-SVD` 与经典 `W1C` 陷阱

芯片原厂除了画上千页 PDF 手册，还会随工具链提供开源标准 **[CMSIS-SVD](https://open-cmsis-pack.github.io/svd-spec/main/index.html)** XML 描述文件，用来自动生成外设寄存器头文件，并在调试器里可视化展示每位字段。

读芯片手册很快会碰到纯软件课不会教的语义——**外设寄存器不像普通 RAM**。它可能是只读（RO）、只写（WO）、读清零，或者最常踩坑的 **写 1 清零（Write-1-to-Clear, `W1C`）**：

```c
// 错误示范（遇到 W1C 中断状态寄存器时）：
// 读出来的旧状态里其他挂起位也是 1，用 |= 等于顺手把别人的中断清掉了！
UART->SR |= UART_RX_FLAG;

// 正确写法：只向目标位写 1
UART->SR = UART_RX_FLAG;
```

## 3. `volatile` 不是内存屏障

新手教程都会说「外设指针要加 `volatile`」，但必须分清编译器限制与硬件乱序是两回事：

- **`volatile` 能管的**：禁止编译器把外设读操作缓存进通用寄存器，防止死代码消除把多次写入合并，且维持 `volatile` 访问之间的源码顺序。
- **`volatile` 管不了的**：CPU 写缓冲（Write Buffer）与总线硬件层面的提交顺序。如果先往 SRAM 里填 `DMA` 描述符、再写外设的启动寄存器，中间往往必须插一句架构级数据同步屏障（如 `__DSB()`），确保内存先落稳，硬件再去读。

## 4. 在 `main()` 之前发生了什么：向量表、`NVIC` 与 `DMA`

拆开启动代码，`main()` 并不是宇宙第一行代码：

1. **硬件复位**：芯片上电后直接从地址 `0` 读取初始栈顶指针 `SP`，从地址 `4` 读取 `Reset_Handler` 入口并跳转。
2. **启动初始化**：把带初值的全局变量（`.data`）从 Flash 搬到 SRAM，把未初始化全局变量（`.bss`）清零，配置系统时钟锁相环（PLL），随后才进入 `main()`。
3. **中断（`NVIC`）与 `DMA` 分工**：外设中断到来时，`Arm` 硬件自动压栈通用寄存器并跳入中断服务函数（ISR）。ISR 必须短小、绝不阻塞；成片数据的搬运交给 `DMA` 后台完成，CPU 专心处理控制算法或 `WFI` 休眠。
