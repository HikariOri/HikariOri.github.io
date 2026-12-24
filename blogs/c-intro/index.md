---
title: "C 语言入门"
date: 2023-07-16
author: "Lemon"
categories: "C 语言基础"
tags: ["C"]
series: "C 语言基础"
seriesOrder: 1
description: "介绍 C 语言基础知识"
---

# C 语言入门

> [!NOTE]
> 本文是「C 语言基础」系列的第 1 篇。后续内容依次为 @ref(c-arrays::sec-texel-post, text="数组")、@ref(c-functions::sec-texel-post, text="函数")、@ref(c-preprocessing::sec-texel-post, text="预处理") 与 @ref(c-pointers::sec-texel-post, text="指针")。

## 第一个 C 语言程序

```c
#include <stdio.h> // 头文件

int main() {
    printf("Hello World!\n"); // 使用 printf 函数输出括号里面的字符串
    return 0;
}
```

## 关键字

### 数据类型相关的关键字

|   关键字   |                             说明                             |                           数据范围                           |
| :--------: | :----------------------------------------------------------: | :----------------------------------------------------------: |
|   `char`   |               用来定义字符型变量，占 1 个字节                |    有符号：$-2^{7}\sim2^7-1$<br />无符号：$0 \sim 2^8-1$     |
|  `short`   |               用来定义短整型变量，占 2 个字节                | 有符号：$-2^{15}\sim2^{15}-1$<br />无符号：$0 \sim 2^{16}-1$ |
|   `int`    |                用来定义整型变量，占 4 个字节                 | 有符号：$-2^{31}\sim2^{31}-1$<br />无符号：$0 \sim 2^{32}-1$ |
|   `long`   | 用来定义长整型变量，在 32 位平台与 64 位 Windows（LLP64 模型）下占 4 个字节，在 64 位 Linux / macOS（LP64 模型）下占 8 个字节 |                                                              |
|  `double`  | 用来定义双精度浮点类型，占 8 个字节，在 32 位操作系统上由两个 4 字节组成 |                                                              |
|  `float`   |             用来定义单精度浮点类型，占 4 个字节              |                                                              |
|  `struct`  |                    用来定义结构体的关键字                    |                                                              |
|  `union`   |                    用来定义共用体的关键字                    |                                                              |
|   `enum`   |                     用来定义枚举的关键字                     |                                                              |
|  `signed`  | 表示有符号数，用来修饰 `short`、`int`、`long`，默认情况下整型都是有符号数，无需带上此关键字 |                                                              |
| `unsigned` |        表示无符号数，用来修饰 `short`、`int`、`long`         |                                                              |
|   `void`   | 空类型关键字，可以用来修饰函数返回值、声明万能指针（`void *`） |                                                              |

不同类型所占字节数还可参考下图：

![d63070cbc8e96067a73e397fe2c1e65](assets/img-001.png)

测试数据类型所占内存大小：

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    char a;
    short b;
    int c;
    long d;
    float e;
    double f;

    printf("%zu\n", sizeof(a));
    printf("%zu\n", sizeof(b));
    printf("%zu\n", sizeof(c));
    printf("%zu\n", sizeof(d));
    printf("%zu\n", sizeof(e));
    printf("%zu\n", sizeof(f));

    return 0;
}
```

输出如下：

![](assets/img-002.png)

### 存储相关关键字

存储类说明符有：`register`、`static`、`auto`、`extern`（注：`const` 属于**类型限定符**而非存储类说明符，这里一并介绍）。

#### `register`

`register` 是寄存器的意思，用 `register` 修饰的变量是寄存器变量，即在编译的时候向编译器建议尽量将其存储空间分配在寄存器中（现代编译器会自动进行寄存器分配优化，通常忽略该建议）。

注意：

1. 定义的变量不一定真的存放在寄存器中。
2. CPU 取数据的时候去寄存器中拿数据比去内存中拿数据要快。
3. C 标准允许 `register` 修饰任意对象类型（包括整型、字符型、浮点型甚至结构体与数组；但早期教材常误称不能修饰浮点型，实际标准并无此限制，只是对寄存器数组无法隐式退化为指针或取元素地址）。
4. 无论编译器最终是否将其放入寄存器，语言规则都**禁止对 `register` 变量使用取地址运算符 `&`**。

#### `static`

`static` 可以修饰全局变量、局部变量、函数，使用 `static` 修饰的变量保存在内存的静态存储区中（作用域与生命周期详解见 @ref(c-functions::sec-texel-post, text="函数")）。

#### `const`（类型限定符）

`const` 属于类型限定符（type qualifier），用 `const` 修饰的变量是只读的，不能通过该变量名直接修改它的值。

#### `auto`

`auto int a;` 和 `int a;` 在 C 语言中是等价的（表示自动存储期），`auto` 关键字在 C 语言中现在基本不用。

#### `extern`

是外部的意思，一般用于跨文件的函数和全局变量的声明。

### 控制语句相关的关键字

`if`、`else`、`break`、`continue`、`for`、`while`、`do`、`switch`、`case`、`goto`、`default`。

### 其他关键字

`sizeof`、`typedef`、`volatile`。

#### `sizeof`

是用来测变量、数据类型、数组所占用存储空间大小（字节数）的运算符，返回值类型为无符号整型 `size_t`，打印时应使用 `%zu`。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    int a = 10;
    printf("%zu\n", sizeof(a));
    printf("%zu\n", sizeof(double));
    return 0;
}
```

输出如下：

![](assets/img-003.png)

#### `typedef`

给一个已有的类型重新起个类型名，没有创造一个新的类型。

语法：

```c
typedef old_type_name new_type_name;
```

例如：

```c
typedef short int INT16;
```

`INT16` 就和 `short int` 是等价的。

#### `volatile`

用 `volatile` 定义的变量是易改变的，即告诉编译器不要对该变量的读写做寄存器缓存优化，每次访问都必须直接读写内存，保证获取的是最新的值。

`volatile` 关键字在普通应用开发中较少使用，多用于嵌入式硬件寄存器、中断处理等场景。

## 数据类型

### 基本类型

`char`、`short`、`int`、`long`、`float`、`double`。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    char a = 'w';
    printf("a = %c\n", a);
    short b = 100;
    printf("b = %d\n", b);
    int c = 9999;
    printf("c = %d\n", c);
    long d = 34536453;
    printf("d = %ld\n", d);
    float e = 3.1415926;
    printf("e = %f\n", e);
    double f = 3452.2345324523452;
    printf("f = %lf\n", f);

    return 0;
}
```

输出如下：

![](assets/img-004.png)

### 构造类型

由若干个相同或不同类型数据构成的集合，包括：数组（见 @ref(c-arrays::sec-texel-post, text="数组")）、结构体、共用体、枚举（见 @ref(c-structs-unions-enums::sec-texel-post, text="结构体、共用体、枚举")）。

### 常量和变量

#### 常量

在程序运行过程中，其值不可以改变的量。

例：`100`、`'a'`、`"hello"`。

常量的分类：

- 整型：`100`、`125`、`-100`、`0`
- 实型：`3.14`、`0.125f`、`-3.789`
- 字符型：`'a'`、`'b'`、`'2'`
- 字符串：`"a"`、`"ab"`、`"1232"`

ASCII 码表：对于计算机而言，只能识别二进制数，也就是数字。对于非数值型数据，如果要使用，就需要将其用一个数值型数据进行标识，描述这种映射关系的就是 [ASCII 码表](http://c.biancheng.net/c/ascii/)。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    char ch1 = 'w';
    printf("ch1 = %c %d\n", ch1, ch1);
    char ch2 = 97;
    printf("ch2 = %c %d\n", ch2, ch2);
    return 0;
}
```

输出如下：

![](assets/img-005.png)

#### 变量

值可以改变的量被称为变量。

定义方式：

```c
存储类型 数据类型 变量名;
存储类型 数据类型 变量名 = 变量或者常量;
```

变量在定义的时候要满足标识符的命名规则：

1. 只能由字母、数字和下划线组成。
2. 首字母不能是数字。
3. 不能是关键字。

整型：

- 整型常量（按进制分）：
  - 十进制：以正常数字 1–9 开头，如 `457`、`789`。
  - 八进制：以数字 `0` 开头，如 `0123`。
  - 十六进制：以 `0x` 开头，如 `0x1e`。
- 整型变量：
  - 短整型：2 个字节。
  - 整型：4 个字节。
  - 长整型：32 位平台与 64 位 Windows 下为 4 个字节，64 位 Linux / macOS 下为 8 个字节。

实型（浮点型）：

- 实型常量：实型常量也称为实数或者浮点数，不以 `f` 结尾的常量是 `double` 类型，以 `f` 结尾的常量（如 `3.14f`）是 `float` 类型。
  - 十进制形式：由数字和小数点组成：`0.0`、`0.12`、`5.0`。
  - 指数形式：`123e3` 代表 $123 \times 10^3$，`123e-3` 代表 $123 \times 10^{-3}$。
- 实型变量：
  - `float` 型：占 4 字节，约 6–7 位有效数字，指数范围约 -37 到 38。
  - `double` 型：占 8 字节，约 15–16 位有效数字，指数范围约 -307 到 308。

字符数据：

- 字符常量：
  - 直接常量：用单引号括起，如 `'a'`、`'b'`、`'0'` 等。
  - 转义字符：以反斜杠 `\` 开头，后跟一个或几个字符，如 `'\n'`、`'\t'` 等，分别代表换行、制表符。
- 字符变量：用 `char` 定义，每个字符变量被分配 1 个字节的内存空间，字符值以 ASCII 码的形式存放在变量的内存单元中。

字符串常量：

是由双引号括起来的字符序列，如 `"CHINA"`、`"哈哈哈"`、`"C program"`、`"$12.5"` 等都是合法的字符串常量（常用字符串操作函数见 @ref(c-string-functions::sec-texel-post, text="字符串处理函数")）。

> 字符串常量与字符常量的不同：`'a'` 为字符常量，`"a"` 为字符串常量。每个字符串的结尾，编译器会为其自动添加一个结束标志位 `'\0'`，即字符串 `"a"` 包含两个字符：`'a'` 和 `'\0'`。

### 格式化输出字符串

| 格式符 |            说明            |
| :----: | :------------------------: |
|  `%d`  |      十进制有符号整数      |
| `%ld`  | 十进制 `long` 型有符号整数 |
|  `%u`  |      十进制无符号整数      |
| `%zu`  |    `size_t` 无符号整数（如 `sizeof` 返回值） |
|  `%o`  |     以八进制表示的整数     |
|  `%x`  |    以十六进制表示的整数    |
|  `%f`  |      `float` 型浮点数      |
| `%lf`  |     `double` 型浮点数      |
|  `%e`  |      指数形式的浮点数      |
|  `%c`  |          单个字符          |
|  `%s`  |           字符串           |
|  `%p`  |          指针的值          |

```c
#include <stdio.h>

// 格式化输出字符的使用

int main(int argc, char *argv[]) {
    // 输出整数
    int a = 100;
    // 输出十进制数，用%d
    printf("a = %d\n", a);
    // 输出八进制数，用%o
    // printf("a = %o\n", a);
    // 使用%#o，可以输出八进制数的前导符
    printf("a = %#o\n", a);
    // 输出十六进制数
    // printf("a = %x\n", a);
    //  使用%#x，可以输出十六进制数的前导符
    printf("a = %#x\n", a);
    // 输出浮点型数据,float使用%f，double使用%lf
    // 默认小数点后保留六位，并且可以四舍五入，如果不够六位自动补0
    float b = 3.1415926;
    double c = 2345.2345;
    printf("b = %f\n", b);
    printf("c = %lf\n", c);
    // 输出字符，使用%c输出字符，使用%d可以输出字符的ascii码值
    char d = 'y';
    printf("d = %c %d\n", d, d);
    // 输出字符串，使用%s
    // 没有专门的变量保存字符串，一般使用数组来保存
    char e[] = "hello world";
    printf("e = %s\n", e);
    // 输出地址，使用%p
    int f = 999;
    //&：取一个变量的地址，一般地址用十六进制数标识
    printf("&f = %p\n", &f);
    return 0;
}

```

输出为：

![](assets/img-006.png)

- `%3d`：要求宽度为 3 位，如果不足 3 位，前面空格补齐；如果足够 3 位，此语句无效。
- `%03d`：要求宽度为 3 位，如果不足 3 位，前面 0 补齐；如果足够 3 位，此语句无效。
- `%-3d`：要求宽度为 3 位，如果不足 3 位，后面空格补齐；如果足够 3 位，此语句无效。
- `%.2f`：小数点后只保留 2 位。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int m = 456;
    printf("%d%d\n", m, m);
    printf("%5d%5d\n", m, m);
    printf("%05d%05d\n", m, m);
    printf("%-5d%-5d\n", m, m);
    float n = 3.678;
    printf("n = %f\n", n);
    printf("n = %.2f\n", n);
    
    return 0;
}

```

输出为：

![](assets/img-007.png)

### 类型转换

数据有不同的类型，不同类型数据之间进行混合运算时必然涉及到类型的转换问题。

转换的方法有两种：

- 自动转换：遵循一定的规则，由编译系统自动完成。
- 强制类型转换：把表达式的运算结果强制转换成所需的数据类型。

#### 自动转换

自动转换原则

1. 占用内存字节数少的类型，向占用内存字节数多的类型转换，以保证精度不降低。
2. 转换方向：

![](assets/img-008.png)

#### 强制转换

通过类型转换运算来实现，语法：

```c
(类型名) (表达式)
```

功能：把表达式的运算结果强制转换成类型说明符所表示的类型。

例如：

```c
(float) a;
(int) (x + y);
```

注意：类型名必须加括号。

#### 案例：

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    printf("%d\n", 5 / 2);
    printf("%lf\n", 5.0 / 2);
    int a = -8;
    unsigned int b = 7;
    if (a + b > 0) {
        printf("a+b>0\n");
    } else {
        printf("a+b<=0\n");
    }
    int m;
    float n = 5.8f;
    m = n;
    printf("m = %d\n", m);
    printf("n = %f\n", n);
    int x = 10;
    int y = 4;
    float w;
    w = (float)x / (float)y;
    printf("w = %f\n", w);

    return 0;
}
```

输出为：

![](assets/img-009.png)

## 运算符

### 算术运算符

`+`、`-`、`*`、`/`、`%`、`+=`、`-=`、`*=`、`/=`、`%=`.

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    int a = 40;
    int b = 6;

    printf("%d + %d = %d\n", a, b, a + b);
    printf("%d - %d = %d\n", a, b, a - b);
    printf("%d * %d = %d\n", a, b, a * b);
    printf("%d / %d = %d\n", a, b, a / b);
    printf("%d %% %d = %d\n", a, b, a % b);

    float m = 10.32;
    float n = 4.5;

    printf("%.4f + %.4f = %.4f\n", m, n, m + n);
    printf("%.4f - %.4f = %.4f\n", m, n, m - n);
    printf("%.4f * %.4f = %.4f\n", m, n, m * n);
    printf("%.4f / %.4f = %.4f\n", m, n, m / n);

    return 0;
}

```

输出为：

![](assets/img-010.png)

### 关系运算符

`>`、`<`、`==`、`>=`、`<=`、`!=`.

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a = 10 > 5;
    int b = 10 < 5;

    printf("a = %d, b = %d\n", a, b);

    return 0;
}

```

![](assets/img-011.png)

### 逻辑运算符

`&&`、`||`、`!`.

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a = 20;
    int ret = a > 10 && a < 19;
    printf("ret = %d\n", ret);
    ret = a > 10 || a < 19;
    printf("ret = %d\n", ret);

    int b = 100;
    ret = (a < 19) && (b += 10);
    printf("b = %d\n", b);

    ret = (a > 19) || (b += 10);
    printf("b = %d\n", b);
    
    return 0;
}
```

输出为：

![](assets/img-012.png)

> 注意逻辑运算符存在短路现象。

### 位运算符

更多位运算技巧与实战应用可参阅 @ref(bit-manipulation::sec-texel-post, text="位运算")。

`&`：任何值与 0 得 0，与 1 保持不变

```text
0101 1011
1011 0100
0001 0000
```

`|`：任何值或 1 得 1，或 0 保持不变

```text
0101 0011
1011 0100
1111 0111
```

`~`：1 变 0，0 变 1

```text
0101 1101
1010 0010
```

`^`：相异得 1，相同得 0

```text
1001 1100
0101 1010
1100 0110
```

`<<`：左移 —— 高位溢出，低位补 0（注意：对有符号数左移导致溢出属于未定义行为）

`>>`：右移 —— 低位溢出，高位按逻辑右移或算术右移补位：

> 注意：右移分**逻辑右移**与**算术右移**。

- 逻辑右移：高位补 0，低位溢出（无符号数右移恒为逻辑右移）。
- 算术右移：高位补符号位，低位溢出。

对于有符号负数的右移，C 标准规定其为实现定义行为（绝大多数现代编译器采用算术右移）。

```c
// 判断有符号负数右移是逻辑右移还是算术右移
#include <stdio.h>

int main(int argc, char *argv[]) {

    printf("%d\n", -1 >> 3);

    return 0;
}
// 如果结果还是 -1，证明是算术右移
```

输出结果：

![](assets/img-013.png)

### 条件运算符

语法：

```c
(表达式 A) ? (表达式 B) : (表达式 C)
```

相当于：

```c
if (A) {
    B;
} else {
    C;
}
```

例如：

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a = 10, b = 20;
    int c;
    c = (a > b) ? (a += 10) : (b += 10);
    printf("c = %d\n", c);
    printf("a = %d, b = %d\n", a, b);

    return 0;
}
```

输出结果：

![](assets/img-014.png)

### 逗号运算符

语法：

```c
(表达式 A, 表达式 B, 表达式 C, ...)
```

例如：

```c
A = (B, C, D);
```

先运行表达式 B，再运行表达式 C，最后运行表达式 D，最终变量 A 的值为表达式 D 的值。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    int a = 10, b = 20;
    int c;
    c = (a += 10, b += 10, a += b);
    printf("a = %d, b = %d, c = %d\n", a, b, c);
    return 0;
}
```

输出结果：

![](assets/img-015.png)

### 自增自减运算符

`++`、`--`

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int a = 100;
    int b;
    b = a++;
    printf("a = %d, b = %d\n", a, b);

    a = 100;
    b = ++a;
    printf("a = %d, b = %d\n", a, b);

    return 0;
}
```

输出结果：

![](assets/img-016.png)

### 运算符优先级表

[C 语言运算符优先级和结合性一览表](http://c.biancheng.net/view/161.html)

## 控制语句

### 选择控制语句

#### `if` 语句

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int n = 40;

    if (n > 50) {
        printf("%d > 50\n", n);
    } else if (n == 50) {
        printf("%d = 50\n", n);
    } else {
        printf("%d < 50\n", n);
    }

    return 0;
}
```

![](assets/img-017.png)

#### `switch` 语句

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int num = 2;

    switch (num) {
    case 1:
        printf("111111111111\n");

        break;
    case 2:
        printf("222222222222\n");
        break;
    case 3:
        printf("333333333333\n");
        break;
    default:
        printf("hahahahahaha\n");
        break;
    }

    return 0;
}
```

输出结果：

![](assets/img-018.png)

运行顺序：将常量表达式的值与 `switch` 后面的表达式的值对比，如果表达式的值刚好等于 `case` 后面的某一个值，就会立即去执行 `case` 后的语句，如果都不是，则会执行 `default` 后面的语句。

注意事项：

1. `switch` 后面的表达式不能是浮点型，只能是整型（含字符型、枚举型）。
2. 如果 `case` 后面的常量表达式与 `switch` 的表达式的值都不同，则执行 `default` 后面的语句。
3. 每一个 `case` 执行结束后通常应跟一个 `break`，作用是跳出整个 `switch`（避免穿透到下一个 `case`）。
4. `case` 后面如果语句很多，不需要加大括号（但若要在 `case` 内声明变量，则需用 `{}` 构成独立作用域）。

### 循环控制语句

#### `for` 循环

使用 `for` 循环求 1 到 100 的累加和：

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int sum = 0;

    for (int i = 1; i <= 100; i++) {
        sum += i;
    }

    printf("1 + 2 + 3 + ... + 100 = %d\n", sum);

    return 0;
}
```

输出结果：

![](assets/img-019.png)

#### `while` 循环

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int i = 1;
    int sum = 0;

    while (i <= 100) {
        sum += i;
        i++;
    }

    printf("1 + 2 + 3 + ... + 100 = %d\n", sum);

    return 0;
}
```

![](assets/img-020.png)

#### `do while` 循环

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    int i = 1;
    int sum = 0;

    do {
        sum += (i++);
    } while (i <= 100);

    printf("1 + 2 + 3 + ... + 100 = %d\n", sum);

    return 0;
}
```

![](assets/img-021.png)

> `do while` 至少执行一次循环体。

#### `goto`

`goto` 主要用于在一个函数里面实现代码的跳转。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    printf("11111111111111\n");
    goto NEXT;
    printf("22222222222222\n");
    printf("33333333333333\n");
NEXT:
    printf("44444444444444\n");
    printf("hello world\n");

    return 0;
}
```

![](assets/img-022.png)

使用 `goto` 实现求 1 到 100 的累加和：

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    int i = 1;
    int sum = 0;

LOOP:
    sum += i;
    i++;
    if (i <= 100) {
        goto LOOP;
    }

    printf("1 + 2 + 3 + ... + 100 = %d\n", sum);
    return 0;
}
```

![](assets/img-023.png)

> 迪杰斯特拉提出了 `goto` 有害论，所以我们要少用 `goto` 语句（常见合理用途是在多层嵌套中统一跳转到函数末尾做资源清理）。

## 延伸阅读

- 下一篇：@ref(c-arrays::sec-texel-post, text="数组")
- 位运算专题进阶：@ref(bit-manipulation::sec-texel-post, text="位运算")
- 函数、内存分区与编译预处理：@ref(c-functions::sec-texel-post, text="函数")、@ref(c-preprocessing::sec-texel-post, text="预处理")
