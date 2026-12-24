---
title: "动态内存申请"
date: 2023-07-16
author: "Lemon"
categories: "C 语言基础"
tags: ["C"]
series: "C 语言基础"
seriesOrder: 6
description: "介绍 C 语言中的如何在堆上分配内存"
---

# 动态内存申请

> [!NOTE]
> 本文是「C 语言基础」系列的第 6 篇。上一篇为 @ref(c-pointers::sec-texel-post, text="指针")，下一篇为 @ref(c-string-functions::sec-texel-post, text="字符串处理函数")；虚拟内存分区与堆区概念可回看 @ref(c-functions::sec-texel-post, text="函数")，C++ 中的 `new` / `delete` 动态对象管理见 @ref(cpp-oop::sec-texel-post, text="OOP")。

## 动态分配内存的概述

动态内存分配就是在堆区开辟空间。

> 如果想在运行时动态决定数组的大小并延长其生命周期，需要使用动态内存分配。

## 静态分配、动态分配

**静态分配**：

1. 在程序编译或进入作用域时，按事先规定的大小分配空间。
2. 必须事先知道所需空间的大小。
3. 分配在栈区或静态全局区。
4. 按计划分配。

**动态分配**：

1. 在程序运行过程中，根据需要自由分配空间。
2. 按需分配。
3. 分配在堆区，一般使用标准库动态内存管理函数进行分配与释放。

## 动态内存分配函数

与动态内存分配相关的函数有 4 个：`malloc`、`free`、`calloc`、`realloc`。

### `malloc`

```c
#include <stdlib.h>
void *malloc(size_t size);
// 功能：在堆区开辟指定长度的空间，并且空间是连续的
// 参数：
//     size：要开辟的空间的字节大小
// 返回值：
//     成功：开辟好的空间的首地址
//     失败：NULL
```

> 注意：
>
> 1. 在调用 `malloc` 函数之后，一定要判断返回值是否为 `NULL`，确认内存是否申请成功。
> 2. 如果多次用 `malloc` 函数申请内存，第 1 次和第 2 次申请到的内存不一定是连续的。
> 3. `malloc` 函数的返回值是 `void *`。在 C 语言中 `void *` 可隐式转换为任意对象指针类型，显式强转（如 `(char *)`）并非必须（但在 C++ 中必须强转）。

```c
#include <stdio.h>
#include <stdlib.h>

char *fun() {

    char *str = (char *)malloc(100 * sizeof(char));
    if (str == NULL) {
        return NULL;
    }

    str[0] = 'h';
    str[1] = 'e';
    str[2] = 'l';
    str[3] = 'l';
    str[4] = 'o';
    str[5] = '\0';

    return str;
}

int main(int argc, char *argv[]) {
    char *p = fun();
    if (p != NULL) {
        printf("p = %s\n", p);
        free(p);
        p = NULL;
    }
    return 0;
}
```

输出结果：

![](assets/img-001.png)

### `free`

```c
#include <stdlib.h>
void free(void *ptr);
// 功能：释放堆区的空间
// 参数：
//     ptr：开辟后使用完毕的堆区空间的首地址（传 NULL 无操作）
// 返回值：
//     无
```

> 注意：
>
> 1. `free` 函数只能释放堆区的空间，其他区域的空间无法使用 `free`。
> 2. `free` 释放的空间必须是使用 `malloc`、`calloc` 或者 `realloc` 函数申请的空间，不能释放部分空间。
> 3. 当使用 `free(p)` 释放 `p` 指向的空间后，`p` 还是会指向原来的地方，但原来的空间已经被释放，所以不能再使用，`p` 就成了悬空指针（野指针）。一般来说，在释放完空间之后，要将指针置空，即 `p = NULL`。
> 4. 一块空间只能释放一次，不能多次释放（双重释放属于未定义行为）。

### `calloc`

```c
#include <stdlib.h>
void *calloc(size_t nmemb, size_t size);
// 功能：在堆区申请指定大小的空间并清零
// 参数：
//     nmemb：要申请的空间的块数
//     size：每块的字节数
// 返回值：
//     成功：申请空间的首地址
//     失败：NULL
```

> 注意：`malloc` 函数和 `calloc` 函数都是用来申请内存的。
>
> 区别：
>
> 1. 函数名字不一样；
> 2. 函数参数个数不一样；
> 3. `malloc` 申请的内存中的内容是未初始化的随机值，而 `calloc` 函数申请的内存会全部初始化为 0。

例如：

```c
char *p = (char *)calloc(3, 100);
```

在堆区申请了 3 块空间，每块的大小为 100 个字节，共 300 个字节的连续空间（使用完毕后同样需要调用 `free(p)` 释放）。

### `realloc`

```c
#include <stdlib.h>
void *realloc(void *ptr, size_t size);
// 功能：在原本申请好的堆区空间的基础上重新调整内存大小，新大小为 size。
// 若原空间后方不足以扩展，系统会另找足够大的连续区域，拷贝原有数据并释放旧空间；
// 若 size 比原空间小，则会截断保留前 size 个字节。
// 参数：
//     ptr：原本开辟好的空间的首地址
//     size：重新开辟的空间的字节大小
// 返回值：
//     成功：新的空间的首地址
//     失败：NULL（注意：失败时原 ptr 指向的内存不会被释放！）
```

> [!WARNING]
> **安全使用 `realloc` 的规范写法**：不要直接写成 `p = realloc(p, new_size);`！如果扩容失败，`realloc` 返回 `NULL` 会直接覆盖掉原来的 `p`，导致原内存地址丢失而发生内存泄漏。正确做法是先用临时指针接收返回值，确认非 `NULL` 后再赋给 `p`。

增加空间：

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    char *p = (char *)malloc(100);
    if (p == NULL) {
        return 1;
    }
    // 想在 100 个字节基础上扩容到 150 个字节，使用临时指针接收返回值以防扩容失败导致内存泄漏
    char *tmp = (char *)realloc(p, 150);
    if (tmp == NULL) {
        free(p);
        return 1;
    }
    p = tmp; // p 指向的内存的新大小为 150 个字节

    free(p);
    p = NULL;
    return 0;
}
```

减少空间：

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    char *p = (char *)malloc(100);
    if (p == NULL) {
        return 1;
    }
    // 想重新调整内存，新的大小为 50 个字节
    char *tmp = (char *)realloc(p, 50);
    if (tmp != NULL) {
        p = tmp;
    }

    free(p);
    p = NULL;
    return 0;
}
```

## 内存泄漏

内存泄漏是指申请的空间的首地址丢失了，再也找不到了，这块内存既无法使用也无法释放，则称这块内存被泄漏了。

案例 1：

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    char *p = (char *)malloc(100);
    // 接下来，可以用 p 指向的内存了
    p = "hello world"; // p 指向别的地方了，保存字符串常量的首地址
    // 从此以后，再也找不到申请的 100 个字节了，动态申请的 100 个字节就被泄漏了
    return 0;
}
```

案例 2：

```c
#include <stdio.h>
#include <stdlib.h>

void fun() { char *p = (char *)malloc(100); }

int main() {
    // 每调用一次 fun 泄漏 100 个字节
    fun();
    fun();
    return 0;
}
```

> 千万注意：申请的空间，一定不要把首地址弄丢了，在不再使用之后一定要调用 `free` 释放空间。

## 延伸阅读

- 上一篇：@ref(c-pointers::sec-texel-post, text="指针")
- 下一篇：@ref(c-string-functions::sec-texel-post, text="字符串处理函数")
- 虚拟内存分区回顾：@ref(c-functions::sec-texel-post, text="函数")
- C++ 中的动态对象与 RAII：@ref(cpp-oop::sec-texel-post, text="OOP")
