---
title: "指针"
date: 2023-07-16
author: "Lemon"
categories: "C 语言基础"
tags: ["C", "指针"]
series: "C 语言基础"
seriesOrder: 5
description: "介绍 C 语言中的各种指针"
---

# 指针

> [!NOTE]
> 本文是「C 语言基础」系列的第 5 篇。上一篇为 @ref(c-preprocessing::sec-texel-post, text="预处理")，下一篇为 @ref(c-dynamic-memory::sec-texel-post, text="动态内存申请")；与指针紧密相关的前置与延伸主题请参阅 @ref(c-arrays::sec-texel-post, text="数组")、@ref(c-functions::sec-texel-post, text="函数") 与 @ref(c-string-functions::sec-texel-post, text="字符串处理函数")。

## 内存相关概念

**外存**：又称辅助存储器，长期存放数据，掉电不丢失数据，常见的外存设备有：硬盘、Flash、ROM、U 盘、光盘、磁带。

**内存**：暂时存放数据的设备，掉电丢失数据，常见的内存有：RAM、DDR。

内存分为**物理内存**和**虚拟内存**。

- 物理内存：实实在在的存储设备；
- 虚拟内存：操作系统虚拟出来的内存。

操作系统会将虚拟内存和物理内存进行映射。

在 32 位操作系统下，每个进程的寻址范围为 `0x00000000~0xffffffff`，即 4 GB，我们在编程时看到的内存地址都是虚拟地址。

在程序运行时，操作系统会将**虚拟内存**进行分区（参见 @ref(c-functions::sec-texel-post, text="函数")）：

- 堆：在动态申请内存时，会在堆区开辟空间（详见 @ref(c-dynamic-memory::sec-texel-post, text="动态内存申请")）；
- 栈：主要存放局部变量；
- 静态全局区：
  - 未初始化的静态全局区：没有初始化的静态变量（`static` 修饰的变量）或全局变量存放在此区；
  - 初始化了的静态全局区：初始化过的全局变量、静态变量存在此区；
- 代码区：存放代码的区；
- 文字常量区：存放常量的区。

## 指针的相关概念

> 本文未特别说明时均以 32 位平台为例进行讨论（64 位平台上指针占 8 个字节）。

系统给每个存储单元分配了一个编号，从 `0x00000000~0xffffffff`，这个编号就是地址。

> 指针就是地址。

![](assets/img-001.png)

指针变量：一个存放地址编号的变量。

在 32 位平台下，地址总线是 32 位的，所以地址是 32 位编号，占用 4 个字节，所以在 32 位平台下指针变量占用 4 个字节。

> 鱼代表鱼，虾代表虾，乌龟代表是王八。对应指针变量只能存放对应类型变量的地址，例如 `int` 类型的指针只能存放 `int` 类型变量的地址。

`char` 占 1 个字节，它有一个地址编号，这个地址编号就是其地址；`int` 占 4 个字节，它占有 4 个字节的存储单元，有 4 个地址编号（以首字节地址作为该变量的地址）。

![](assets/img-002.png)

## 指针的定义方法

定义指针的语法：

```c
数据类型 *指针变量名;
int *p;
int *p1, p2;
```

与指针相关的运算符：`&`、`*`。

`&` 是取地址运算符，`*` 是取值（解引用）运算符。

![](assets/img-003.png)

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a = 100;
    int *p;
    p = &a;

    printf("a = %d %d\n", a, *p);
    printf("&a = %p %p\n", &a, p);

    return 0;
}
```

输出结果为：

![](assets/img-004.png)

指针大小：在 32 位系统下，所有类型的指针都是 4 个字节（在 64 位系统下均为 8 个字节）。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    char *a;
    short *b;
    int *c;
    long *d;
    float *e;
    double *f;

    printf("sizeof(a) = %zu\n", sizeof(a));
    printf("sizeof(b) = %zu\n", sizeof(b));
    printf("sizeof(c) = %zu\n", sizeof(c));
    printf("sizeof(d) = %zu\n", sizeof(d));
    printf("sizeof(e) = %zu\n", sizeof(e));
    printf("sizeof(f) = %zu\n", sizeof(f));

    return 0;
}
```

输出结果为：

![](assets/img-005.png)

## 指针的分类

1. `char` 型指针；
2. `short int` 型指针；
3. `int` 指针；
4. `long` 指针；
5. `float` 型指针；
6. `double` 型指针；
7. 函数指针；
8. 结构体指针；
9. 指针的指针；
10. 数组指针。

> 不管是什么类型的指针，在 32 位操作系统上均占有 4 个字节（64 位系统上占 8 个字节）。

## 指针和变量的关系

指针可以存放变量的地址。

在程序中，访问变量的值可以直接使用变量名，例如：

```c
int a;
a = 100;
```

也可以通过指针来访问变量的值：

```c
int *p;
p = &a;
*p = 100;
```

> 注意：
>
> 1. 指针在使用前一定要初始化（暂时不指向有效对象时可初始化为 `NULL`）。
> 2. 指针只能指向已合法开辟空间的地址，不能随意保存和解引用未知地址。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int *p1, *p2, temp, a, b;
    p1 = &a;
    p2 = &b;
    printf("请输入:a b的值:\n");
    scanf("%d %d", p1, p2); // 给 p1 和 p2 指向的变量赋值
    temp = *p1;             // 用 p1 指向的变量（a）给 temp 赋值
    *p1 = *p2;  // 用 p2 指向的变量（b）给 p1 指向的变量（a）赋值
    *p2 = temp; // temp 给 p2 指向的变量（b）赋值
    printf("a=%d b=%d\n", a, b);
    printf("*p1=%d *p2=%d\n", *p1, *p2);

    return 0;
}
```

输出结果：

![](assets/img-006.png)

> 注意：对应类型的指针只能保存对应类型数据的地址，如果想让不同类型的指针互相赋值，需要强制类型转换。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a = 0x1234, b = 0x5678;
    char *p1, *p2;
    printf("%#x %#x\n", a, b);
    p1 = (char *)&a;
    p2 = (char *)&b;
    printf("%#x %#x\n", *p1, *p2);
    p1++;
    p2++;
    printf("%#x %#x\n", *p1, *p2);

    return 0;
}
```

输出结果：

![](assets/img-007.png)

> 注意：
>
> 1. 使用 `*` 对指针取值时，取几个字节由指针类型决定，`int` 类型的指针取 4 个字节，`double` 类型的指针取 8 个字节。
> 2. 对指针进行 `+1` 操作时，指针会跳过若干字节，跳过的字节大小由指针类型决定，例如 `int` 类型的指针会跳过 4 个字节。

## 指针和数组元素之间的关系

（数组基础请参阅 @ref(c-arrays::sec-texel-post, text="数组")。）

### 数组元素与指针的基本关系

变量存放在内存中，有自己的地址编号。数组是多个相同类型变量的集合，每个元素都占用内存空间，都有自己的内存编号，数组在内存中是连续存放的。

指针变量可以指向存放数组元素的地址。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a[10];
    int *p;
    p = &a[0]; // 指针变量 p 保存了数组 a 中第 0 个元素的地址，即 a[0] 的地址

    return 0;
}
```

### 访问数组元素的方法

**方式 1：**`数组名[索引]`

```c
int a[10];
a[2] = 100;
```

**方式 2：**`指针名 + 下标`

```c
int a[10];
int *p;
p = a;
p[2] = 100;
```

> 在 C 语言中，数组名在绝大多数表达式中会退化为指向数组首元素（即第 0 个元素）的指针常量（`sizeof(a)` 与 `&a` 除外）。

> 注意：`p` 和 `a` 不同，`p` 是指针变量，而 `a` 是数组名（不可修改的左值）。所以可以使用等号给 `p` 赋值，但不能给 `a` 赋值。例如：`int a[10]; a++;` 这种用法是错误的。

**方式 3：**通过指针运算加取值的方法来引用数组的元素

```c
int a[10];
int *p;
p = a;
*(p + 2) = 100;
```

`p` 是第 0 个元素的地址，`p + 2` 是 `a[2]` 这个元素的地址，对下标为 2 的元素地址取值，即 `a[2]`。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a[5] = {0, 1, 2, 3, 4};
    int *p = a;

    // 只要将数组名赋值给同类型的指针变量，则此时的指针变量与数组名可以
    // 用相同的方法操作数组
    printf("a[2]=%d\n", a[2]);
    printf("p[2]=%d\n", p[2]);

    // *(a + n) <==> *(p + n) <==> a[n] <==> p[n]
    printf("*(p+2) = %d\n", *(p + 2));
    printf("*(a+2) = %d\n", *(a + 2));

    printf("p=%p\n", p);
    printf("p+2=%p\n", p + 2);
    printf("&a[0] = %p\n", &a[0]);
    printf("&a[2] = %p\n", &a[2]);

    return 0;
}
```

输出结果：

![](assets/img-008.png)

## 指针的运算

### 指针可以加一个整数

往后指几个它指向的变量，结果还是个地址。

> 注意：一般来说，指针指向数组时加减一个整数才有意义。

```c
#include <stdio.h>

int main() {

    int a[10];
    int *p, *q;
    // p 和 q 间隔 8 个字节，意味着加一个整数最终移动的字节数与指针变量的类型有关
    p = a;
    q = p + 2;
    printf("p = %p\n", p);
    printf("q = %p\n", q);

    return 0;
}
```

![](assets/img-009.png)

### 两个相同类型指针可以比较大小

> 注意：只有相同类型的指针指向同一个数组里的元素（或尾后位置），比较大小才有意义。

指向前面元素的指针小于指向后面元素的指针。

```c
#include <stdio.h>

int main() {
    int a[10];
    int *p, *q;
    p = &a[1];
    q = &a[6];
    if (p < q) {
        printf("p < q\n");
    } else if (p > q) {
        printf("p > q\n");
    } else {
        printf("p = q\n");
    }
    return 0;
}
```

输出结果：

![](assets/img-010.png)

### 两个相同类型的指针可以做减法

> 注意：只有相同类型的指针指向同一个数组里的元素（或尾后位置），做减法才有意义。

做减法的结果是两个指针之间相差多少个元素，返回值类型为 `ptrdiff_t`，打印时应使用 `%td`。

```c
#include <stdio.h>

int main() {

    int a[10];
    int *p, *q;
    p = &a[0];
    q = &a[3];
    printf("%td\n", q - p);

    return 0;
}
```

输出结果：

![](assets/img-011.png)

### 两个相同类型的指针可以相互赋值

> 注意：只有相同类型的指针才可以互相赋值（`void *` 类型的除外）。

```c
#include <stdio.h>

int main() {

    int a = 100;
    int *p, *q;
    p = &a;
    printf("a = %d %d\n", a, *p);
    q = p;
    printf("*q = %d\n", *q);
    *q = 999;
    printf("a = %d\n", a);

    return 0;
}
```

输出结果：

![](assets/img-012.png)

## 指针数组

指针可以保存数组元素的地址，也可以定义一个数组，数组中的元素是若干个相同类型的指针变量，这个数组就是**指针数组**。

定义指针数组的语法：

```c
类型说明符 *数组名[元素个数];
```

例如：

```c
int *p[10];
int a;
p[1] = &a;
int b[10];
p[2] = &b[3];
// p[2] 和 *(p + 2) 是等价的，都是指针数组中下标为 2 的元素。
```

指针数组按照其元素进行分类。

```c
#include <stdio.h>

int main() {

    char *name[5] = {"Follow me", "BASIC", "Greatwall", "FORTRAN", "Computer"};
    int i;
    for (i = 0; i < 5; i++) {
        printf("%s\n", name[i]);
    }
    return 0;
}
```

输出结果：

![](assets/img-013.png)

## 指针的指针

指针的指针又称为二级指针。

指针本身也是一个变量，也有地址，可以用二级指针保存其地址。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a = 100;
    int *p = &a;
    int **q = &p;

    printf("a = %d %d %d\n", a, *p, **q);
    printf("&a = %p %p %p\n", &a, p, *q);
    printf("&p = %p %p\n", &p, q);
    printf("&q = %p\n", &q);

    return 0;
}
```

输出结果：

![](assets/img-014.png)

## 字符串和指针

在 C 语言中，字符串是以 `'\0'` 结尾的若干字符的集合（常用字符串处理库函数见 @ref(c-string-functions::sec-texel-post, text="字符串处理函数")）。

字符串的存储形式：数组、字符串指针、堆。

1. `char string[100] = "I love C!";`：定义了一个字符数组 `string`，用来存放多个字符，并且使用 `"I love C!\0"` 给 `string` 数组初始化。
2. `const char *str = "I love C!";`：定义了一个指针变量 `str`，这个字符串中的字符不存放在 `str` 变量中，`str` 只存放了首字符 `'I'` 的地址，`"I love C!"` 存放在文字常量区。
3. `char *str = (char *)malloc(10 * sizeof(char));`：动态申请了 10 个字节的存储空间，将首地址赋给 `str`，可以使用 `strcpy(str, "I love C!")` 的方式将字符串 `"I love C!"` 拷贝到 `str` 指向的内存中（详见 @ref(c-dynamic-memory::sec-texel-post, text="动态内存申请")）。

**可修改性：**

1. 栈区和全局区内存中的内容是可修改的。

```c
char str[100] = "I love C!";
str[0] = 'y'; // 这是 ok 的
```

2. 文字常量区的内容是不可修改的。

```c
const char *str = "I love C!";
// *str = 'y'; // 这是不行的，修改字符串字面量会导致未定义行为
```

3. 堆区的内容是可以修改的。

```c
char *str = (char *)malloc(10 * sizeof(char));
```

**初始化：**

字符数组、指向字符串的指针可以在定义时初始化：

```c
char buf_aver[] = "hello world";
const char *buf_point = "hello world";
```

堆中存放的字符串不能直接用数组初始化语法，需使用 `strcpy`、`scanf` 等进行赋值：

```c
char *buf_heap;
buf_heap = (char *)malloc(15);
strcpy(buf_heap, "hello world");
scanf("%14s", buf_heap);
```

**使用时赋值：**

字符数组使用 `scanf` 或者 `strcpy` 进行赋值：

```c
char buf_aver[128];
// buf_aver = "hello kitty"; // 这样是错误的，数组名不能作为赋值左值
strcpy(buf_aver, "hello kitty"); // 正确
scanf("%127s", buf_aver); // 正确
```

指向字符串的指针：

```c
const char *buf_point;
buf_point = "hello kitty"; // 正确，buf_point 指向另外一个字符串字面量
// strcpy(buf_point, "hello kitty"); // 错误：文字常量区不可写入
```

## 数组指针

### 二维数组

二维数组有行有列。二维数组可以看成由多个一维数组构成的，是多个一维数组的集合。

例如：

```c
int a[3][5];
```

定义了一个 3 行 5 列的二维数组。

可以认为二维数组 `a` 由 3 个一维数组构成，每个元素是一个一维数组。

二维数组 `a` 中，`a + 1` 指向下一个元素，即下一个一维数组（下一行）。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    int a[3][5];
    printf("a=%p\n", a);
    printf("a+1=%p\n", a + 1);
    return 0;
}
```

输出结果：

![](assets/img-015.png)

### 数组指针的概念

数组指针本身是一个指针，指向一个数组；对数组指针加 1，指向下一个数组。

数组指针可以用来保存二维数组的首地址。

### 数组指针的定义方法

数组指针的定义语法：

```c
指向的数组的类型 (*指针名)[指向的数组元素的个数];
```

例如：

```c
int (*p)[5];
```

定义了一个指向有 5 个 `int` 元素数组的指针 `p`，`p + 1` 会跳过一个有 5 个 `int` 元素的数组。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    int a[3][5];
    int (*p)[5];
    printf("a=%p\n", a);
    printf("a+1=%p\n", a + 1);
    p = a;
    printf("p=%p\n", p);
    printf("p+1=%p\n", p + 1);
    return 0;
}
```

输出结果：

![](assets/img-016.png)

数组指针的用法：

```c
#include <stdio.h>

void fun(int (*p)[5], int x, int y) { p[0][1] = 101; }

int main() {
    int a[3][5] = {0};
    fun(a, 3, 5);
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 5; j++) {
            printf("%d ", a[i][j]);
        }
        printf("\n");
    }
    return 0;
}
```

输出结果：

![](assets/img-017.png)

### 各种数组指针的定义

**一维数组指针**

一维数组指针，加 1 后指向下一个一维数组。

```c
int (*p)[5];
```

配合每行有 5 个 `int` 类型的二维数组来用：

```c
int a[3][5];
int b[4][5];
int c[5][5];
int d[6][5];

p = a;
p = b;
p = c;
p = d;
```

上述操作都是可以的。

**二维数组指针**

二维数组指针，加 1 后指向下一个二维数组。

```c
int (*p)[4][5];
```

配合三维数组来用，三维数组由若干 4 行 5 列的二维数组组成。

```c
int a[3][4][5];
int b[4][4][5];
int c[5][4][5];
int d[6][4][5];

p = a;
p = b;
p = c;
p = d;
```

上述操作都是可以的。

**三维数组指针**

三维数组指针，加 1 后指向下一个三维数组：

```c
int (*p)[4][5][6];
```

`p + 1` 跳一个三维数组，配合 `int a[7][4][5][6];` 使用。

### 容易混淆的内容

**指针数组：**是个数组，数组元素是指针。

**数组指针：**是个指针，指向一个数组。

**指针的指针：**是指向指针的指针。

### 数组名字取地址

对一维数组名取地址，变成一维数组指针，即加 1 跳一个一维数组。

```c
int a[10];
```

`a + 1` 跳一个 `int` 元素，即 `a[1]` 的地址，`a` 和 `a + 1` 相差一个元素，4 个字节。

`&a` 就变成了一个一维数组指针，是 `int (*)[10]` 类型的，`(&a) + 1` 和 `&a` 相差一个数组，10 个元素，40 个字节。

### 数组名字和指针变量的区别

```c
int a[10];
int *p;
p = a;
```

**相同点：**`a` 是数组的名字，在表达式中退化为 `a[0]` 的地址，`p` 也保存了 `a[0]` 的地址，即 `a` 和 `p` 都指向 `a[0]`，所以在访问数组元素时，`a` 和 `p` 是等价的。

**不同点：**

1. `a` 是数组名（不可修改的左值），`p` 是指针变量，可以使用 `=` 运算符为 `p` 赋值，但是不能为 `a` 赋值；
2. 对 `a` 取地址和对 `p` 取地址得到的结果不同：对 `a` 取地址（`&a`）得到的是**数组指针**（类型为 `int (*)[10]`），对 `p` 取地址（`&p`）得到的是**指针的指针**（类型为 `int **`）。

### 多维数组中指针的转换

在二维数组中，行地址取 `*` 会将指针降级，由行地址变成指向这一行第 0 个元素的指针，取 `*` 之后地址值相同，但指针类型不一样了（步长不同）。

```c
#include <stdio.h>

int main() {
    int a[3][5];
    printf("a=%p\n", a);
    printf("a+1=%p\n", a + 1);
    printf("*a=%p\n", *a);
    printf("(*a)+1=%p\n", (*a) + 1);

    return 0;
}
```

输出结果：

![](assets/img-018.png)

## 指针与函数的关系

（函数基础语法与调用机制请参阅 @ref(c-functions::sec-texel-post, text="函数")。）

### 指针作为函数的参数

指针可以作为函数的参数。

C 语言中的参数传递方式：值传递（复制传参）、地址传递（传入指针）。

**复制传参：**

```c
#include <stdio.h>

void fun(int a, int b) {
    int temp;
    temp = a;
    a = b;
    b = temp;

    printf("in fun: a = %d, b = %d\n", a, b);
    printf("&a = %p, &b = %p\n", &a, &b);
}

int main(int argc, char *argv[]) {
    int a = 100, b = 20;
    printf("before fun: a = %d, b = %d\n", a, b);
    printf("&a = %p, &b = %p\n", &a, &b);
    fun(a, b);

    printf("after fun: a = %d, b = %d\n", a, b);

    return 0;
}
```

输出结果：

![](assets/img-019.png)

**地址传参：**

```c
#include <stdio.h>

void fun(int *p, int *q) {
    int temp;
    temp = *p;
    *p = *q;
    *q = temp;

    printf("in fun: *p = %d, *q = %d\n", *p, *q);
    printf("p = %p, q = %p\n", p, q);
}

int main(int argc, char *argv[]) {
    int a = 100, b = 20;
    printf("before fun: a = %d, b = %d\n", a, b);
    printf("&a = %p, &b = %p\n", &a, &b);
    fun(&a, &b);
    printf("after fun: a = %d, b = %d\n", a, b);

    return 0;
}
```

输出结果：

![](assets/img-020.png)

### 传数组

将数组作为参数传递给函数，传递的是数组的首元素地址。

```c
#include <stdio.h>

// 传一维数组
// void fun1(int p[]) // 形式 1
// 形式 2（常用）
void fun1(int *p) {
    printf("%d\n", p[2]);
    printf("%d\n", *(p + 3));
}

void test1() {
    int a[10] = {1, 2, 3, 4, 5, 6, 7, 8};
    fun1(a);
}

// 传二维数组
// void fun2(int p[][4]) // 形式 1
// 形式 2：通过数组指针
void fun2(int (*p)[4]) {

    printf("%d\n", p[0][2]);
    printf("%d\n", *(*(p + 1) + 2));
}

void test2() {
    int a[2][4] = {1, 2, 3, 4, 5, 6, 7, 8};
    fun2(a);
}

void fun3(char **q) {
    int i;
    for (i = 0; i < 3; i++) {
        printf("%s\n", q[i]);
    }
}

void test3() {
    char *p[3] = {"hello", "world", "kitty"};
    fun3(p);
}

int main() {
    test1();
    test2();
    test3();
    return 0;
}
```

输出结果：

![](assets/img-021.png)

### 指针函数

返回值为指针的函数。

```c
#include <stdio.h>

// 指针函数：指针作为函数的返回值
char *fun() {
    // 栈区开辟的空间会随着当前函数调用结束而释放空间，切勿返回局部变量地址
    // char str[100] = "hello world";
    // 静态区的空间不会随着当前函数调用结束而释放空间
    static char str[100] = "hello world";
    return str;
}

int main() {
    char *p;
    p = fun();
    printf("p = %s\n", p);
    return 0;
}
```

输出结果：

![](assets/img-022.png)

### 函数指针

在 C 语言中，函数名在表达式中会自动退化为指向该函数的地址，可以定义一个函数指针变量指向这个函数。

**函数指针的定义语法：**

```c
返回值类型 (*指针名)(形参列表);
```

例如：

```c
#include <stdio.h>

int max(int x, int y) { return x > y ? x : y; }
int min(int x, int y) { return x < y ? x : y; }

int main() {

    int (*p)(int, int);

    p = max;
    p = min;

    return 0;
}
```

**调用函数的方法：**

通过函数的名字调用：

```c
#include <stdio.h>

int max(int x, int y) { return x > y ? x : y; }

int main() {
    int num;
    num = max(3, 5);
    return 0;
}
```

通过函数指针调用：

```c
#include <stdio.h>

int max(int x, int y) { return x > y ? x : y; }

int main() {
    int num;
    int (*p)(int, int);
    p = max;
    num = p(3, 5);
    return 0;
}
```

**函数指针数组：**

是一个数组，每个元素都是一个函数指针。

定义方式：

```c
返回值类型 (*数组名[函数指针的个数])(形参列表);
```

例如：

```c
int (*p[10])(int, int);
```

定义了一个函数指针数组 `p`，有 10 个元素，每个元素都是一个函数指针，指向返回值为 `int`、接受两个 `int` 类型参数的函数。

**函数指针最常用的地方：**将函数作为另外一个函数的参数传递过去，即回调函数。

```c
#include <stdio.h>

int add(int x, int y) { return x + y; }

int sub(int x, int y) { return x - y; }

int mux(int x, int y) { return x * y; }

int dive(int x, int y) { return x / y; }

int process(int (*p)(int, int), int a, int b) {
    int ret;
    ret = (*p)(a, b);
    return ret;
}

int main(int argc, char *argv[]) {
    int num;
    num = process(add, 2, 3);
    printf("num = %d\n", num);
    num = process(sub, 2, 3);
    printf("num = %d\n", num);
    num = process(mux, 2, 3);
    printf("num = %d\n", num);
    num = process(dive, 2, 3);
    printf("num = %d\n", num);

    return 0;
}
```

输出结果：

![](assets/img-023.png)

## 特殊指针

**`void *` 类型的指针：**通用（万能）对象指针，可以保存任意对象类型的指针。在 **C 语言**中，`void *` 与任意其他对象指针类型之间可以**隐式互相转换**（无需强制类型转换，例如 `int *p = malloc(sizeof(int));`）；而在 **C++** 中，将 `void *` 转换为其他具体指针类型时才**必须**显式强制类型转换。许多标准库函数（如 `malloc`、`memcpy`、`qsort`）的参数或返回值都是 `void *` 类型。

`NULL`：空指针常量（值为 0 的指针常量），一般用 `NULL` 给暂未指向有效对象的指针初始化。

## `main` 函数传参

C 语言中主函数的标准签名之一为：

```c
int main(int argc, char *argv[]);
```

- `argc`：记录命令行传入的参数个数。
- `argv`：字符指针数组，记录每个命令行参数的字符串首地址。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    int i;
    printf("argc=%d\n", argc);
    for (i = 0; i < argc; i++) {
        printf("argv[%d]=%s\n", i, argv[i]);
    }

    return 0;
}
```

使用如下命令运行：

```bash
main10.exe nihao hello world
```

输出结果为：

![](assets/img-024.png)

可以看到第 0 个参数（`argv[0]`）是程序本身的路径/名称，从第 1 个参数（`argv[1]`）开始才是用户输入的命令行参数。

## 延伸阅读

- 上一篇：@ref(c-preprocessing::sec-texel-post, text="预处理")
- 下一篇：@ref(c-dynamic-memory::sec-texel-post, text="动态内存申请")
- 相关专题：@ref(c-arrays::sec-texel-post, text="数组")、@ref(c-functions::sec-texel-post, text="函数")、@ref(c-string-functions::sec-texel-post, text="字符串处理函数")、@ref(c-structs-unions-enums::sec-texel-post, text="结构体、共用体、枚举")
