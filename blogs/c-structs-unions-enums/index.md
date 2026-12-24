---
title: "结构体、共用体、枚举"
date: 2023-07-16
author: "Lemon"
categories: "C 语言基础"
tags: ["C", "结构体", "共用体", "枚举"]
series: "C 语言基础"
seriesOrder: 8
description: "介绍 C 语言中的构造类型"
---

# 结构体、共用体、枚举

> [!NOTE]
> 本文是「C 语言基础」系列的第 8 篇。上一篇为 @ref(c-string-functions::sec-texel-post, text="字符串处理函数")，下一篇为 @ref(c-file-io::sec-texel-post, text="文件")；基本类型与指针知识请参阅 @ref(c-intro::sec-texel-post, text="C 语言入门") 与 @ref(c-pointers::sec-texel-post, text="指针")，C++ 中 `struct` 与 `class` 的面向对象扩展见 @ref(cpp-oop::sec-texel-post, text="OOP")。

## 结构体类型的概念及定义

构造类型：既不是基本类型也不是指针，而是若干个相同或不同类型的数据构成的集合，常用的构造类型有数组、结构体、共用体、枚举。

数组用于保存多个相同类型的数据。

结构体用于保存多个不同类型的数据。

### 结构体的概念

结构体是一种构造类型的数据结构。

是一种或多种基本类型或构造类型的数据的集合。

### 结构体类型的定义

#### 先定义结构体类型，再去定义结构体变量

```c
struct 结构体名 {
    成员;
} 结构体变量1, 结构体变量2;

struct 结构体名 变量3, 变量4;
```

如：

```c
struct stu {
    int num;
    char name[20];
    char sex;
} lucy, bob, lilei;

struct stu xiaohong, xiaoming;
```

> 注意：一般在全局定义结构体。

#### 无名结构体的定义

在定义结构体类型的时候，没有结构体类型名，顺便定义结构体变量，因为没有类型名，所以以后不能再定义相关类型的数据。

```c
struct {
    成员列表;
} 变量1, 变量2;
```

例如：

```c
struct {
    int num;
    char name[20];
    char sex;
} lucy, bob;
```

#### 给结构体类型取别名

这是经常做的事情。

```c
typedef struct 结构体名 {
    成员列表;
} 别名;
```

> 注意：`typedef` 给结构体起了一个别名，在使用别名定义结构体变量时不要加上 `struct`。

例如：

```c
typedef struct stu {
    int num;
    char name[20];
    char sex;
} STU;
```

`STU lucy;` 和 `struct stu lucy;` 是等价的。

## 结构体变量的定义初始化及使用

### 结构体变量的定义和初始化

结构体变量是个变量，这个变量是若干个数据的集合。

1. 在定义结构体变量之前首先得有结构体类型。
2. 在定义结构体变量的时候，可以顺便给结构体变量赋初值。
3. 结构体变量初始化的时候，各个成员按顺序初始化（C99 也支持 `.成员名 = 值` 的指定初始化器）。

```c
#include <stdio.h>

// 定义结构体类型
struct stu {
    int id;
    char name[32];
    char sex;
    int age;
    // 定义结构体变量之定义结构体类型的同时定义结构体变量
} zhangsan, lisi = {1002, "李四", 'B', 25};

// 使用 typedef 对结构体类型取别名
typedef struct {
    int a;
    int b;
    char c;
} MSG;

int main(int argc, char *argv[]) {
    // 定义结构体变量之类型定义完毕之后定义变量
    struct stu wangwu;
    // 结构体变量的初始化
    struct stu zhaoliu = {1001, "赵六", 'B', 20};
    // 如果使用 typedef 对结构体类型取别名
    // 就无法在定义类型的同时定义结构体变量
    // 在定义结构体变量的时候不用加 struct
    MSG msg1, msg2 = {100, 200, 'w'};
    return 0;
}
```

### 结构体变量的使用

结构体变量对成员访问的方式：

```c
结构体变量.结构体成员
```

**结构体变量的简单使用：**

```c
#include <stdio.h>
#include <string.h>

struct stu {
    int id;
    char name[32];
    char sex;
    int age;
} zhangsan, lisi = {1002, "李四", 'B', 25};

typedef struct {
    int a;
    int b;
    char c;
} MSG;

int main(int argc, char *argv[]) {
    struct stu wangwu;
    struct stu zhaoliu = {1001, "赵六", 'B', 20};
    MSG msg1, msg2 = {100, 200, 'w'};
    // 结构体变量的使用
    zhangsan.id = 1001;
    strcpy(zhangsan.name, "张三");
    zhangsan.sex = 'B';
    zhangsan.age = 18;
    printf("%d - %s - %c - %d\n", zhangsan.id, zhangsan.name, zhangsan.sex,
           zhangsan.age);
    printf("%d - %s - %c - %d\n", lisi.id, lisi.name, lisi.sex, lisi.age);
    printf("%d - %s - %c - %d\n", zhaoliu.id, zhaoliu.name, zhaoliu.sex,
           zhaoliu.age);
    printf("%d - %d - %c\n", msg2.a, msg2.b, msg2.c);

    return 0;
}
```

输出结果：

![](assets/img-001.png)

**在结构体中嵌套结构体：**

```c
#include <stdio.h>
#include <string.h>

// 在结构体中嵌套结构体
typedef struct {
    int year;
    int month;
    int day;
} BD;

typedef struct {
    int id;
    char name[32];
    BD birthday;
} STU;

int main() {
    STU xiaoming;
    xiaoming.id = 1001;
    strcpy(xiaoming.name, "小明");
    // 如果结构体中嵌套结构体，赋值时找到最内层的成员再进行赋值
    xiaoming.birthday.year = 2002;
    xiaoming.birthday.month = 12;
    xiaoming.birthday.day = 20;
    printf("%d - %s - %d-%d-%d\n", xiaoming.id, xiaoming.name,
           xiaoming.birthday.year, xiaoming.birthday.month,
           xiaoming.birthday.day);
    // 嵌套的形式定义并初始化
    STU xiaoli = {1002, "小丽", {2000, 1, 1}};
    printf("%d - %s - %d-%d-%d\n", xiaoli.id, xiaoli.name, xiaoli.birthday.year,
           xiaoli.birthday.month, xiaoli.birthday.day);
    return 0;
}
```

输出结果：

![](assets/img-002.png)

### 相同类型的结构体变量可以相互赋值

```c
#include <stdio.h>
#include <string.h>

struct stu {
    int id;
    char name[32];
    char sex;
    int age;
};

int main(int argc, char *argv[]) {
    struct stu zhangsan;
    zhangsan.id = 1001;
    strcpy(zhangsan.name, "张三");
    zhangsan.sex = 'B';
    zhangsan.age = 18;
    printf("%d - %s - %c - %d\n", zhangsan.id, zhangsan.name, zhangsan.sex,
           zhangsan.age);
    // 相同类型的结构体变量之间可以直接赋值
    struct stu lisi;
    lisi = zhangsan;
    printf("%d - %s - %c - %d\n", lisi.id, lisi.name, lisi.sex, lisi.age);
    return 0;
}
```

输出结果：

![](assets/img-003.png)

## 结构体数组

> 结构体数组是个数组，由若干个相同类型的结构体变量构成的集合。

**结构体数组的定义方法：**

```c
struct 结构体类型名 数组名[元素个数];
```

例如：

```c
struct stu {
    int num;
    char name[20];
    char sex;
};

struct stu edu[3];
```

**结构体数组元素的引用：**

```c
数组名[索引];
```

结构体数组元素对成员的使用：

```c
数组名[索引].成员
```

例如：

```c
#include <stdio.h>

typedef struct {
    int num;
    char name[20];
    float score;
} STU;

int main(int argc, char *argv[]) {
    // 定义一个结构体数组
    STU edu[3] = {{101, "Lucy", 78}, {102, "Bob", 59.5}, {103, "Tom", 85}};
    // 输出结构体数组中的元素
    for (int j = 0; j < 3; j++) {
        printf("%d - %s - %.2f\n", edu[j].num, edu[j].name, edu[j].score);
    }
    float sum = 0;
    for (int i = 0; i < 3; i++) {
        sum += edu[i].score;
    }
    printf("平均成绩为%.2f\n", sum / 3);

    return 0;
}
```

输出结果：

![](assets/img-004.png)

## 结构体指针

结构体变量存放在内存中，也有起始地址。

**结构体指针变量的定义方法：**

```c
struct 结构体名 *指针名;
```

**结构体指针变量对成员的引用：**

```c
(*结构体指针变量名).成员
结构体指针变量名->成员
```

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct stu {
    int id;
    char name[32];
    char sex;
    int age;
};

int main(int argc, char *argv[]) {
    // 定义一个结构体指针变量
    struct stu *s;
    // 在堆区开辟结构体空间并将其地址保存在结构体指针变量中
    s = (struct stu *)malloc(sizeof(struct stu));
    if (s == NULL) {
        return 1;
    }
    s->id = 1001;
    strcpy(s->name, "张三");
    s->sex = 'B';
    s->age = 20;
    printf("%d - %s - %c - %d\n", s->id, s->name, s->sex, s->age);

    free(s);
    s = NULL;
    return 0;
}
```

输出结果：

![](assets/img-005.png)

## 结构体内存分配问题

**规则 1：结构体的整体对齐基准（尾填充）**

为结构体变量分配内存时，结构体的总大小必须是其所有成员中**最大自然对齐值**的整数倍（通常等价于最大基本类型成员的对齐值）：

1. 成员中只有 `char` 类型，以 1 字节为单位对齐。
2. 成员中出现了 `short` 类型且没有更大对齐要求的基本类型，以 2 字节为单位对齐。
3. 出现了 `int`、`float` 且没有更大对齐要求的基本类型，以 4 字节为单位对齐。
4. 出现了 `double`：
   1. 在 **64 位 x86-64（GCC / Clang / MSVC）以及 32/64 位 Windows MSVC** 下，`double` 按 **8 字节**对齐；
   2. 在 **32 位 x86 Linux（i386 System V ABI）的 GCC** 下，`double` 在结构体内按 **4 字节**对齐。

**规则 2：成员偏移字节对齐**

1. `char`：1 字节对齐，即成员相对首地址的偏移量是 1 的倍数。
2. `short`：2 字节对齐，偏移量是 2 的倍数。
3. `int`：4 字节对齐，偏移量是 4 的倍数。
4. `long`：在 32 位系统与 64 位 Windows（LLP64）中 4 字节对齐；在 64 位 Linux / macOS（LP64）中 8 字节对齐。
5. `float`：4 字节对齐，偏移量是 4 的倍数。
6. `double`：
   1. 在 **64 位 x86-64（含 Linux GCC / macOS Clang / Windows MSVC）与 32 位 Windows MSVC** 中，**8 字节**对齐；
   2. 在 **32 位 x86 Linux（i386 ABI）GCC** 中，**4 字节**对齐。

```c
struct stu1 {
    int num;
    int age;
}; // 8 字节

struct stu2 {
    char sex;
    int age;
}; // 8 字节

struct stu3 {
    char a;
    short int b;
    int c;
}; // 8 字节

struct stu4 {
    char a;
    int c;
    short int b;
}; // 12 字节

struct stu5 {
    char buf[10];
    int a;
}; // 16 字节

struct stu6 {
    char a;
    double b;
}; // 32 位 x86 Linux GCC 下为 12 字节；64 位 x86-64（GCC/Clang/MSVC）及 32 位 MSVC 下为 16 字节
```

> 字节对齐是一种空间换时间的操作（减少 CPU 非对齐访存的额外周期开销）。

### 位段

在结构体中，以位为单位的成员称之为位段（位域）。

```c
struct packed_data {
    unsigned int a : 2;
    unsigned int b : 6;
    unsigned int c : 4;
    unsigned int d : 4;
    unsigned int i;
} data;
```

![](assets/img-006.png)

> 注意：不能对位段成员取地址。

```c
#include <stdio.h>

struct packed_data {
    unsigned int a : 2;
    unsigned int b : 6;
    unsigned int c : 4;
    unsigned int d : 4;
    unsigned int i;
} data;

int main() {
    printf("%zu\n", sizeof(data));
    printf("%p\n", (void *)&data);
    printf("%p\n", (void *)&(data.i));
    return 0;
}
```

输出结果：

![](assets/img-007.png)

> 注意：
>
> 1. 对于位段成员赋值时不要超出位段定义的范围。例如无符号成员 `a` 定义为 2 位，则其最大值为 3；如果给 `a` 赋值为 5，会截断取最低 2 位进行赋值。
> 2. 位段成员必须为整型（`int`、`unsigned int`、`signed int`、`char`、`_Bool` 等）。
> 3. 一个位段成员通常存放在同一个存储单元中，若当前存储单元剩余位数不足以容纳下一个位段，则跳过剩余位从下一个存储单元起存放该位段（具体位序和跨单元布局属于实现定义行为）。

**位段的存储单元（32 位平台常见规则）：**

1. `char` 型的位段，存储单元是 1 个字节；
2. `short int` 型的位段，存储单元是 2 个字节；
3. `int` 型的位段，存储单元是 4 个字节；
4. `long int` 型的位段，32 位平台下是 4 个字节（64 位 LP64 下是 8 个字节）。

```c
#include <stdio.h>

struct stu {
    char a : 7;
    char b : 7;
    char c : 2;
} temp;

int main() {
    printf("%zu\n", sizeof(temp));
    return 0;
}
```

输出结果：

![](assets/img-008.png)

**位段的长度不能大于其基础类型的位宽：**

1. `char` 型位段不能大于 8 位；
2. `short` 型位段不能大于 16 位；
3. `int` 型位段不能大于 32 位；
4. `long` 型位段在 32 位平台 / Windows 下不能大于 32 位（64 位 LP64 下不能大于 64 位）。

```c
#include <stdio.h>

struct stu {
    char a : 9; // 编译出错：位段 a 的宽度不能大于 char 存储单元的大小（8 位）
    char b : 7;
    char c : 2;
} temp;

int main() {
    printf("%zu\n", sizeof(temp));
    return 0;
}
// 分析：编译出错，位段 a 不能大于其存储单元的大小
```

**如一个段要从另一个存储单元开始，可以定义零宽无名位段：**

```c
#include <stdio.h>

struct m_type {
    unsigned char a : 1;
    unsigned char b : 2;
    unsigned char : 0;
    unsigned char c : 3;
};

int main() {
    struct m_type temp;
    printf("%zu\n", sizeof(temp));
    return 0;
}
```

输出结果：

![](assets/img-009.png)

长度为 0 的无名位段作用是使下一个位段从下一个存储单元开始存放：将 `a`、`b` 存储在一个存储单元中，`c` 存储在下一个单元。

**可以定义无名填充位段，如：**

```c
unsigned a : 1;
unsigned : 2;
unsigned b : 3;
```

```c
struct data {
    char a : 1;
    char b : 1;
    char c : 1;
    char d : 1;
    char e : 1;
    char f : 1;
    char g : 1;
    char h : 1;
} temp;

int main() {
    char p0;
    // p0 = 0x01; // 0000 0001
    temp.a = 1;
    // p0 = temp;         // 错误：类型不匹配
    // p0 = (char)temp;   // 错误：编译器不允许将结构体变量强制转成基本类型
    p0 = *((char *)(&temp));
    return 0;
}
```

## 共用体

共用体和结构体类似，也是一种构造类型的数据结构。

定义共用体类型的方法和结构体非常相似，把 `struct` 改成 `union` 就可以了。

在进行某些算法或底层协议解析的时候，需要使几种不同类型的变量存到同一段内存单元中，几个变量所使用的空间相互重叠，共用体就是这样一种结构。

共用体所有成员占有同一段起始地址空间。共用体的大小不仅要**至少能容纳占内存长度最大的成员**，还必须是**所有成员最大对齐要求的整数倍**（必要时在末尾补齐填充字节；例如包含 `char a[5]` 与 `int b` 的共用体，最大成员占 5 字节、最大对齐为 4 字节，因此 `sizeof` 为 8 字节而非 5 字节）。

**共用体的特点：**

1. 同一内存段可以用来存放几种不同类型的成员，但每一瞬时通常只有一种成员的值是有效的。
2. 共用体变量中起作用的成员是最后一次存入的成员，在存入一个新的成员后原有的成员的值会被覆盖。
3. 共用体变量的地址和它的各成员的地址都是同一地址。
4. 共用体变量的初始化 `union data a = {123};` 默认初始化第一个成员（C99 起也支持 `.成员名 = 值` 指定初始化）。

```c
#include <stdio.h>

// 定义一个共用体
union un {
    int a;
    int b;
    int c;
};

int main(int argc, char *argv[]) {
    // 定义共用体变量
    union un myun;
    myun.a = 100;
    myun.b = 200;
    myun.c = 300;

    printf("a = %d, b = %d, c = %d\n", myun.a, myun.b, myun.c);

    return 0;
}
```

输出结果：

![](assets/img-010.png)

## 枚举

将变量可能取到的常量值一一列举出来。

枚举类型也是一种构造类型。

**枚举类型的定义：**

```c
enum 枚举类型名 {
    枚举值1,
    枚举值2,
    ...
};
```

在枚举值列表中应列出所有可用枚举常量，各枚举常量之间用**逗号 `,`** 分隔（而非分号 `;`）。

**枚举变量的定义方法：**

```c
enum 枚举类型名 枚举变量名;
```

1. 枚举值是整型常量；
2. 枚举元素本身由系统定义了一个表示序号的数值，默认从 0 开始依次递增 1；
3. 可以显式指定某个枚举值的数值，其后未显式赋值的枚举值依次加 1。

```c
#include <stdio.h>

enum week { mon = 3, tue, wed, thu, fri = 4, sat, sun };

int main(int argc, char *argv[]) {

    printf("%d\n", mon);
    printf("%d\n", tue);
    printf("%d\n", wed);
    printf("%d\n", thu);
    printf("%d\n", fri);
    printf("%d\n", sat);
    printf("%d\n", sun);

    return 0;
}
```

输出结果：

![](assets/img-011.png)

## 延伸阅读

- 上一篇：@ref(c-string-functions::sec-texel-post, text="字符串处理函数")
- 下一篇（结构体二进制读写实践）：@ref(c-file-io::sec-texel-post, text="文件")
- C++ 中 `struct` 与 `class` 的演进：@ref(cpp-oop::sec-texel-post, text="OOP")
