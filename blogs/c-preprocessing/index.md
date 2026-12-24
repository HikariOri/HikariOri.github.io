---
title: "预处理"
date: 2023-07-16
author: "Lemon"
categories: "C 语言基础"
tags: ["C", "预处理"]
series: "C 语言基础"
seriesOrder: 4
description: "介绍 C 语言预处理过程以及常用预处理指令"
---

# 预处理

> [!NOTE]
> 本文是「C 语言基础」系列的第 4 篇。上一篇为 @ref(c-functions::sec-texel-post, text="函数")，下一篇为 @ref(c-pointers::sec-texel-post, text="指针")；在 Linux 终端下使用命令行编译调试程序时，可配合参阅 @ref(linux-basic-commands::sec-texel-post, text="Linux基础命令")。

## C 语言编译过程

预处理、编译、汇编、链接。

```bash
gcc -E main.c -o main.i # 预处理
gcc -S main.i -o main.s # 编译
gcc -c main.s -o main.o # 汇编
gcc main.o -o main      # 链接
```

1. 预处理：将 `.c` 中的头文件展开、宏展开并去除注释，生成 `.i` 文件；
2. 编译：将预处理后的 `.i` 文件编译生成 `.s` 汇编文件；
3. 汇编：将 `.s` 汇编文件汇编生成 `.o` 目标文件；
4. 链接：将 `.o` 目标文件与所需库文件链接成可执行文件。

## `include`

`#include <>`：用尖括号包含头文件，在系统指定的路径下找头文件。

`#include ""`：用双引号包含头文件，先在当前目录下找头文件，找不到再到系统指定的路径下找。

> 注意：`#include` 经常用来包含头文件。语法上虽然可以包含 `.c` 文件，但不要这么做，因为 `#include` 包含的文件会在预处理阶段被直接展开，如果一个 `.c` 被包含多次、展开多次，会导致函数重复定义。

> 注意：预处理阶段只执行 `#include`、`#define`、条件编译等文本替换指令，并不会进行 C 语法检查；即使此阶段存在语法错误也不会报错，要到第二个阶段（编译阶段）才进行语法检查。

## `define`

用来定义宏。

**不带参宏：**

```c
#define PI 3.14
```

在预处理的时候，如果代码中出现了 `PI`，就用 `3.14` 去替换。

宏的好处：只要修改宏定义，其他地方在预处理的时候就会重新替换。

> 注意：宏定义后边不要加分号。

```c
#include <stdio.h>

#define PI 3.1415926

int main(int argc, char *argv[]) {
    printf("PI = %lf\n", PI);
    double d = PI;
    printf("d = %lf\n", d);
    return 0;
}
```

输出结果：

![](assets/img-001.png)

宏定义的作用范围：从定义的地方到本文件末，可以使用 `#undef PI` 提前结束宏定义的作用。

**带参宏：**

`#define S(a, b) a * b`

注意带参宏的形参 `a` 和 `b` 没有类型名，`S(2, 4)` 在预处理的时候会直接用实参文本替换形参，其他字符原样保留（为避免运算符优先级问题，通常需要给每个参数及整个表达式加上括号）。

```c
#include <stdio.h>

#define S(a, b) ((a) * (b))

int main(int argc, char *argv[]) {

    printf("%d\n", S(2, 4));

    printf("%d\n", S(2 + 8, 4));

    return 0;
}
```

输出结果：

![](assets/img-002.png)

**带参宏和带参函数的区别：**

带参宏被调用多少次就会展开多少次，执行代码的时候没有函数调用的过程，不需要压栈弹栈。所以带参宏以空间换时间。

带参函数的代码只有一份，存在代码段，调用的时候去代码段取指令并伴随压栈弹栈等调用开销。带参函数更节省代码体积且具备类型安全。

带参函数的形参是有类型的，带参宏的形参没有类型名，且带参宏可能因实参求值多次（如 `S(a++, b)`）引发副作用。

如果功能实现的代码相对简单，可以选择使用带参宏或 `static inline` 内联函数，但大多数情况都会优先使用函数。

## 条件编译

```c
#ifdef AAA
    代码段一
#else
    代码段二
#endif

#ifndef AAA
    代码段一
#else
    代码段二
#endif

#if 表达式
    程序段一
#else
    程序段二
#endif
```

```c
#include <stdio.h>

#define AAA

int main(int argc, char *argv[]) {

#ifdef AAA
    printf("hello kitty!!\n");
#else
    printf("hello tom\n");
#endif
    return 0;
}
```

输出结果：

![](assets/img-003.png)

## 延伸阅读

- 上一篇：@ref(c-functions::sec-texel-post, text="函数")
- 下一篇：@ref(c-pointers::sec-texel-post, text="指针")
- Linux 终端与命令行基础：@ref(linux-basic-commands::sec-texel-post, text="Linux基础命令")
