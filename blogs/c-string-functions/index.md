---
title: "字符串处理函数"
date: 2023-07-16
author: "Lemon"
categories: "C 语言基础"
tags: ["C", "字符串"]
series: "C 语言基础"
seriesOrder: 7
description: "介绍 C 中常用的字符串处理函数"
---

# 字符串处理函数

> [!NOTE]
> 本文是「C 语言基础」系列的第 7 篇。上一篇为 @ref(c-dynamic-memory::sec-texel-post, text="动态内存申请")，下一篇为 @ref(c-structs-unions-enums::sec-texel-post, text="结构体、共用体、枚举")；字符数组与指针存储模型请参阅 @ref(c-arrays::sec-texel-post, text="数组") 与 @ref(c-pointers::sec-texel-post, text="指针")，C++ 的 `std::string` 封装请参阅 @ref(cpp-stl::sec-texel-post, text="STL")。

## 获取字符串长度的函数

```c
#include <string.h>
size_t strlen(const char *s);
// 功能：计算一个字符串的长度
// 参数：
//     s：指定的字符串
// 返回值：
//     当前字符串的长度（size_t）
// 注意：strlen 获取的字符串长度遇到第一个 '\0' 结束且 '\0' 不计入长度
```

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {

    char s1[100] = "hel\0lo";
    printf("s1_len = %zu\n", strlen(s1));
    printf("s1_size = %zu\n", sizeof(s1));

    const char *s2 = "hello";
    printf("s2_len = %zu\n", strlen(s2));
    printf("s2_size = %zu\n", sizeof(s2));

    return 0;
}
```

输出结果：

![](assets/img-001.png)

手动计算字符串长度可以通过如下方法：

```c
char str[100];
// ...
int len = 0;
while (str[len] && ++len);
```

## 字符串拷贝函数

```c
#include <string.h>
char *strcpy(char *dest, const char *src);
// 功能：将 src 复制给 dest
// 参数：
//     dest：目标字符串
//     src：源字符串
// 返回值：
//     返回 dest 字符串的首地址
// 注意：使用 strcpy 函数复制字符串时必须保证 dest 足够大，否则会内存溢出。
// strcpy 会将 src 字符串中第一个 '\0' 之前的内容（包括 '\0'）复制给 dest。

char *strncpy(char *dest, const char *src, size_t n);
// 功能：将 src 指向的字符串最多前 n 个字节拷贝到 dest 指向的内存中
// 返回值：
//     目的内存的首地址
// 注意：
// 1. 当 strlen(src) >= n 时，strncpy 只拷贝前 n 个字符且不会自动补 '\0'，
//    调用方需手动保证 dest 以 '\0' 结尾（例如 dest[n - 1] = '\0'）。
// 2. 当 strlen(src) < n 时，strncpy 会拷贝整个 src（包含末尾 '\0'），
//    并在 dest 后面继续填充 '\0' 直到总共写入 n 个字节（共补 n - strlen(src) 个 '\0'）。
```

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    // 使用 strcpy 函数拷贝字符串
    char s1[32] = "hello world";
    // 使用 strcpy 函数时，必须保证第一个参数的内存足够大
    char s2[32] = "abcdefg";
    strcpy(s1, s2);
    printf("s1 = %s\n", s1);
    for (int i = 0; i < 32; i++) {
        printf("[%c] - %d\n", s1[i], s1[i]);
    }
    return 0;
}
```

输出结果：

![](assets/img-002.png)

## 字符串追加函数

```c
#include <string.h>
char *strcat(char *dest, const char *src);
// 功能：将 src 追加到 dest 的后面
// 参数：
//     dest：目的字符串
//     src：源字符串
// 返回值：
//     返回 dest 字符串的首地址

char *strncat(char *dest, const char *src, size_t n);
// 功能：将 src 指向的字符串的前 n 个字符追加到 dest 指向的字符串后面。
// 注意：如果 n 大于 src 的字符个数，则只将 src 全部内容追加到 dest 后面，
// 且无论是否达到 n 个字符，strncat 总是会在末尾追加 '\0'。
```

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    // 使用 strcat 函数追加字符串
    char s1[32] = "hello world";
    char s2[32] = "abcdef";
    // strcat 是从 s1 的 '\0' 的位置开始追加，直到 s2 的第一个 '\0' 复制完毕后结束
    strcat(s1, s2);
    printf("s1 = %s\n", s1);

    return 0;
}
```

输出结果：

![](assets/img-003.png)

## 字符串比较函数

```c
#include <string.h>
int strcmp(const char *s1, const char *s2);
int strncmp(const char *s1, const char *s2, size_t n);
// 功能：strcmp 比较两个字符串的内容，strncmp 比较两个字符串的前 n 个字节
// 参数：
//     s1、s2：要比较的两个字符串
//     n：strncmp 中的参数 n 表示最多比较的字节数
// 返回值：
//      0：s1 == s2
//     >0：s1 > s2
//     <0：s1 < s2
```

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    // 使用 strcmp 比较两个字符串的内容是否一致
    // strcmp 函数逐字符比较，只要出现不一样的，就会立即返回
    char s1[] = "hello";
    char s2[] = "w";

    int ret = strcmp(s1, s2);

    if (ret == 0) {
        printf("s1 = s2\n");
    } else if (ret > 0) {
        printf("s1 > s2\n");
    } else {
        printf("s1 < s2\n");
    }

    return 0;
}
```

输出结果：

![](assets/img-004.png)

## 字符查找函数

```c
#include <string.h>
char *strchr(const char *s, int c);
// 功能：在字符指针 s 指向的字符串中，找 ASCII 码为 c 的字符
// 参数：
//     s：指定的字符串
//     c：要查找的字符
// 返回值：
//     成功：找到的字符的地址
//     失败：NULL
// 注意：s 指向的字符串中有多个字符 c 时，返回第 1 次出现的地址

char *strrchr(const char *s, int c);
// 功能：在 s 指向的字符串中，找最后一次出现的字符 c
```

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    // 使用 strchr 函数在一个字符串中查找字符
    char s[] = "hel6lo wor6ld";
    // 找第一个匹配的字符
    char *ret = strchr(s, '6');
    // 找最后一个匹配的字符
    // char *ret = strrchr(s, '6');
    if (ret == NULL) {
        printf("没有找到\n");
    } else {
        printf("找到了，在数组的第 %td 个位置\n", ret - s);
    }
    return 0;
}
```

输出结果：

![](assets/img-005.png)

## 字符串匹配函数

```c
#include <string.h>
char *strstr(const char *haystack, const char *needle);
// 功能：在 haystack 指向的字符串中查找 needle 指向的子串（首次匹配）
// 返回值：
//     找到了：找到的子串的首地址
//     没找到：返回 NULL
```

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    // 使用 strstr 函数在一个字符串中查找另一个字符串
    char s[] = "1234:4567:666:789:666:7777";
    // strstr 查找的是第二个参数第一个 '\0' 之前的内容
    char *ret = strstr(s, "666");
    if (ret == NULL) {
        printf("没找到\n");
    } else {
        printf("找到了，在当前字符串的第 %td 个位置\n", ret - s);
    }
    return 0;
}
```

输出结果：

![](assets/img-006.png)

## 字符串转换数值

```c
#include <stdlib.h>
int atoi(const char *nptr);
// 功能：将一个数字型字符串转化为整型数据
// 参数：
//     nptr：指定的字符串
// 返回值：
//     转换后的整型数据（工程中建议使用带错误检测的 strtol / strtod）
```

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    // 使用 atoi 将数字型字符串转化为整型数据
    char s1[] = "7856";
    int ret1 = atoi(s1);
    printf("ret1 = %d\n", ret1);

    // 使用 atof 将浮点型的字符串转化为浮点型数据
    char s2[] = "3.1415926";
    double ret2 = atof(s2);
    printf("ret2 = %lf\n", ret2);

    return 0;
}
```

输出结果：

![](assets/img-007.png)

## 字符串切割函数

```c
#include <string.h>
char *strtok(char *str, const char *delim);
// 功能：对字符串进行切割（注意：会原地修改原字符串，用 '\0' 替换分隔符）
// 参数：
//     str：要切割的字符串；第一次切割传入目标字符串，后续切割传 NULL
//     delim：分隔符集合，切割结果不包含 delim 中的字符
// 返回值：
//     返回切割下来的子串首地址，如果切割完毕则返回 NULL
```

```c
#include <stdio.h>
#include <string.h>

int main(int argc, char *argv[]) {
    // 使用 strtok 函数切割字符串
    char s[] = "111:22222:33:4444444444:5555555555555";
    char *ret;
    // 第一次切割
    ret = strtok(s, ":");
    printf("ret = %s\n", ret);
    // 后面所有切割时都要将 strtok 的第一个参数传 NULL
    while ((ret = strtok(NULL, ":")) != NULL) {
        printf("ret = %s\n", ret);
    }
    return 0;
}
```

输出结果：

![](assets/img-008.png)

## 格式化字符串操作函数

```c
#include <stdio.h>
int sprintf(char *str, const char *format, ...);
// 功能：将格式化结果写入 str（推荐使用带长度上限的 snprintf 防止缓冲区溢出）
// 参数：
//     str：保存目标字符串的缓冲区
//     format：同 printf
// 返回值：
//     写入的字符数（不含末尾 '\0'）

#include <stdio.h>
int sscanf(const char *str, const char *format, ...);
// 功能：scanf 是从终端读取数据并赋值给对应变量，而 sscanf 是从第一个参数中读取数据
// 参数：
//     str：指定要解析内容的字符串
//     format：按照格式解析数据并保存在变量中
// 返回值：
//     成功匹配的字段个数
```

**`sprintf` 和 `sscanf` 的基本用法：**

```c
#include <stdio.h>

int main() {
    char buf[20];
    int a, b, c;
    sprintf(buf, "%d:%d:%d", 2013, 10, 1);
    printf("buf = %s\n", buf);
    sscanf("2013:10:1", "%d:%d:%d", &a, &b, &c);
    printf("a=%d,b=%d,c=%d\n", a, b, c);
    return 0;
}
```

输出结果：

![](assets/img-009.png)

**`sscanf` 高级用法：**

```c
#include <stdio.h>

int main() {
    // 1、跳过数据：%*s 或 %*d
    char buf1[20];
    sscanf("1234 5678", "%*d %19s", buf1);
    printf("%s\n", buf1);
    // 2、读指定宽度的数据：%[width]s
    char buf2[20];
    sscanf("12345678", "%4s ", buf2);
    printf("%s\n", buf2);
    // 3、支持集合操作：只支持获取字符串
    //  %[a-z] 表示匹配 a 到 z 中任意字符（尽可能多地匹配）
    //  %[aBc] 匹配 a、B、c 中一员，贪婪性
    //  %[^aFc] 匹配非 a、F、c 的任意字符，贪婪性
    //  %[^a-z] 表示读取除 a-z 以外的所有字符
    char buf3[20];
    sscanf("agcd32DajfDdFF", "%19[a-z]", buf3);
    printf("%s\n", buf3);
    return 0;
}
```

输出结果：

![](assets/img-010.png)

## `const`

> [!WARNING]
> **未定义行为警告**：在 C 语言中，无论 `const` 修饰的是全局变量还是普通局部变量，通过强转成非 `const` 指针去修改一个原本声明为 `const` 的对象，**均属于未定义行为（UB）**！
> - 全局 `const` 变量通常存放在只读数据段（`.rodata`），强行写入往往会直接触发段错误（Segmentation Fault）；
> - 局部 `const` 变量虽然通常位于栈上，未开优化时通过指针写入「看似能改」，但标准明文禁止此操作，开启优化后编译器会直接常量折叠而忽略写入。**切勿通过指针去修改 `const` 对象。**

```c
#include <stdio.h>

// const 修饰全局变量
// 此时全局变量只读不可修改：
// - 直接修改会编译报错；
// - 通过去 const 指针强行修改属于未定义行为（通常导致段错误崩溃）。
const int a = 100;
void test1() {
    printf("a = %d\n", a);
    // a = 666;            // 编译报错：只读变量不可赋值
    // int *p = (int *)&a;
    // *p = 888;           // 未定义行为（UB）：写入只读段通常会崩溃
}

// const 修饰普通局部变量
// 同样只读不可修改：
// - 直接修改会编译报错；
// - 通过指针绕过 const 修改同样属于未定义行为（UB），不可依赖！
void test2() {
    const int b = 100;
    printf("b = %d\n", b);
    // b = 666;            // 编译报错：只读变量不可赋值
    // int *p = (int *)&b;
    // *p = 888;           // 未定义行为（UB），禁止这样写
}

// const 修饰指针变量
// 1. const int *p（或 int const *p）：指向常量的指针，无法通过 *p 修改目标值，但可修改 p 的指向
// 2. int *const p：常量指针，无法修改 p 保存的地址，但可通过 *p 修改目标值
// 3. const int *const p：指向常量的常量指针，既不能通过 *p 修改值，也不能修改 p 的指向
void test3() {
    int c = 100;
    // const int *p = &c;        // 不能 *p = ...，可以 p = &d
    // int *const p = &c;        // 可以 *p = ...，不能 p = &d
    const int *const p = &c;     // 两者皆不可，但可通过原非 const 变量 c 修改
    printf("*p = %d\n", *p);
    c = 666;
    printf("*p = %d\n", *p);

    // *p = 777;                 // 编译报错：*p 为只读，不能通过 p 修改指向的值
    // int d = 888;
    // p = &d;                   // 编译报错：p 本身为 const，不能修改指针指向
}

int main(int argc, char *argv[]) {
    test1();
    test2();
    test3();

    return 0;
}
```

## 延伸阅读

- 上一篇：@ref(c-dynamic-memory::sec-texel-post, text="动态内存申请")
- 下一篇：@ref(c-structs-unions-enums::sec-texel-post, text="结构体、共用体、枚举")
- 字符数组与字符串指针基础：@ref(c-arrays::sec-texel-post, text="数组")、@ref(c-pointers::sec-texel-post, text="指针")
- C++ `std::string` 安全字符串类：@ref(cpp-stl::sec-texel-post, text="STL")
