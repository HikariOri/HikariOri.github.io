---
title: "文件"
date: 2023-07-16
author: "Lemon"
categories: "C 语言基础"
tags: ["C", "文件"]
series: "C 语言基础"
seriesOrder: 9
description: "介绍 C 语言中对文件的操作"
---

# 文件

> [!NOTE]
> 本文是「C 语言基础」系列的第 9 篇（完结篇）。上一篇为 @ref(c-structs-unions-enums::sec-texel-post, text="结构体、共用体、枚举")，系列起始篇为 @ref(c-intro::sec-texel-post, text="C 语言入门")；文中涉及结构体指针与二进制读写，可回顾 @ref(c-pointers::sec-texel-post, text="指针")，Linux 文件与设备路径操作可参阅 @ref(linux-basic-commands::sec-texel-post, text="Linux基础命令")，进阶 C++ 面向对象学习见 @ref(cpp-oop::sec-texel-post, text="OOP")。

## 文件的概念

### 文件的定义

磁盘文件：指一组相关数据的有序集合，通常存储在外部介质上，使用时才调入内存。

设备文件：在操作系统中把每一个与主机相连的输入、输出设备看作是一个文件，把它们的输入、输出等同于对磁盘文件的读和写。

在 Linux 操作系统中，每一个外部设备都在 `/dev` 目录下对应着一个设备文件，在程序中操作设备，就必须对与其对应的 `/dev` 下的设备文件进行操作。

![](assets/img-001.png)

文件缓冲区是标准库函数申请的一段内存，由库函数对其进行操作，程序员没有必要关心它具体存放在哪里，只需要知道对文件操作时的一些缓冲特点即可。

**行缓冲：**

标准 IO 库函数，往终端（标准输出）输出数据时通常是行缓冲的。

所谓行缓冲就是缓冲区碰到换行符时才刷新缓冲区。

如果不刷新缓冲区，数据可能仍滞留在用户态缓冲中而尚未真正写入目标设备。

行缓冲的刷新条件：

```c
#include <stdio.h>

int main(int argc, char const *argv[]) {
    // 由于 printf 函数是一个标准 IO，所以只有刷新缓冲区才可以将数据输出到终端
    // printf("hello world");

    // 刷新缓冲区方法 1：使用 \n
    // printf("hello world\n");

    // 刷新缓冲区方法 2：程序正常结束
    // printf("hello world");
    // return 0;

    // 刷新缓冲区方法 3：使用 fflush 函数刷新缓冲区
    // printf("hello world");
    // fflush：刷新函数，可以刷新指定的缓冲区
    // stdout：标准输出，就是对终端进行写操作
    // fflush(stdout);

    // 刷新缓冲区方法 4：当缓冲区满的时候自动刷新
    // 默认行缓冲的大小常见为 1024 个字节
    int i;
    for (i = 1; i < 300; i++) {
        printf("%03d ", i);
    }

    while (1)
        ;

    return 0;
}
```

**全缓冲：**

标准 IO 库函数，往普通文件读写数据时是全缓冲的，碰到换行符也不刷新缓冲区，只有缓冲区满了（或显式刷新/关闭）才刷新缓冲区。

刷新缓冲区的情况：

1. 缓冲区满了，自动刷新缓冲区；
2. 使用 `fflush` 函数手动刷新缓冲区；
3. 调用 `fclose` 关闭文件或程序正常结束时，刷新缓冲区。

**无缓冲：**

在读写文件时通过系统调用 IO（如 `read` / `write`）或标准错误流 `stderr` 进行操作时是无缓冲的，写数据会立即提交给操作系统内核。

**写文件的流程：**

应用程序空间 -> 内核空间 -> 驱动程序 -> 硬盘

应用程序和内核程序运行在不同的空间里，目的是为了保护内核。

> 设置缓冲区可以减少进出内核（系统调用）的次数，提高效率。

### 磁盘文件的分类

一个文件通常是磁盘上一段命名的存储区，计算机的存储在物理上是二进制的。

物理上所有的磁盘文件本质上都是一样的：以字节为单位进行顺序存储。

从用户或者操作系统的角度来说，通常把文件分为：

- 文本文件：基于字符编码的文件；
- 二进制文件：基于值编码的文件。

**文本文件、二进制文件对比：**

- 译码：文本文件基于字符，译码容易些；二进制文件编码往往是变长的（或依赖特定结构布局），译码难一些。
- 空间利用率：二进制文件直接按原始字节/位存储数值，而文本文件需要转为字符表示，所以二进制文件的空间利用率更高。
- 可读性：文本文件可以用记事本等软件直接阅读，二进制文件需要用特定的解析器或十六进制查看工具。

## 文件指针

文件指针用来标识一个已打开的文件流，所有标准库对文件的操作都是通过文件指针来完成的。

定义文件指针的语法：

```c
FILE *指针名;
```

文件指针是一个结构体指针，结构体中包含了与文件流相关的很多信息（如缓冲区位置、文件描述符、错误标志等），但在编程时无需直接操作结构体成员，只需通过标准库函数传入文件指针即可。

**对文件操作的步骤：**

1. 对文件进行读写等操作之前要打开文件得到文件指针；
2. 通过文件指针对文件进行读写操作；
3. 操作结束后，要关闭文件；关闭文件后，就不能再通过此文件指针对文件进行操作了。

**C 语言中有三个定义好的特殊文件指针：**

1. `stdin`：标准输入，使用 `scanf`、`getchar` 函数默认从 `stdin` 中输入；
2. `stdout`：标准输出，使用 `printf`、`puts` 函数默认输出到 `stdout`；
3. `stderr`：标准错误输出，使用 `perror` 函数默认输出到 `stderr`。

## 打开文件 `fopen`

```c
#include <stdio.h>
FILE *fopen(const char *path, const char *mode);
// 功能：创建或者打开一个文件
// 参数：
//     path：文件名，如果只写文件名，默认就是当前路径，也可以添加路径
//     mode：打开模式（操作二进制文件时可在模式中附加 'b'，如 "rb"、"wb"）
//         r  只读，如果文件不存在则报错
//         r+ 读写，如果文件不存在则报错
//         w  只写，如果文件不存在则创建，如果文件存在则清空
//         w+ 读写，如果文件不存在则创建，如果文件存在则清空
//         a  只写，如果文件不存在则创建，如果文件存在则追加
//         a+ 读写，如果文件不存在则创建，如果文件存在则追加
// 返回值：
//     成功：文件指针
//     失败：NULL
```

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    FILE *fp = fopen("./file.txt", "w");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }

    fclose(fp);
    return 0;
}
```

## 关闭文件 `fclose`

```c
#include <stdio.h>
int fclose(FILE *stream);
// 功能：刷新缓冲区并关闭一个文件流，之后无法再通过该指针操作文件
// 参数：
//     stream：指定的文件指针（fopen 函数的返回值）
// 返回值：
//     成功：0
//     失败：EOF
// 注意：一个文件指针只能关闭一次，不能多次关闭；
// 关闭文件之后就不能再通过该文件指针对文件进行读写等操作了。
```

```c
#include <stdio.h>

int main(int argc, char *argv[]) {

    FILE *fp = fopen("./file.txt", "a");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }
    fclose(fp);
    return 0;
}
```

## 一次读写一个字符

### `fgetc`

```c
#include <stdio.h>
int fgetc(FILE *stream);
// 功能：从文件指针标识的文件中读取一个字符
// 参数：
//     stream：指定的文件指针
// 返回值：
//     成功：读取到的字符（以 unsigned char 转换为 int 返回）
//     失败或到达文件末尾：EOF
```

文件内容：

![](assets/img-002.png)

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    FILE *fp = fopen("./file.txt", "r");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }
    int c;
    while ((c = fgetc(fp)) != EOF) {
        printf("c = [%c] - %d\n", c, c);
    }
    fclose(fp);
    return 0;
}
```

输出结果：

![](assets/img-003.png)

### `fputc`

```c
#include <stdio.h>
int fputc(int c, FILE *stream);
// 功能：向文件指针标识的文件中写入一个字符
// 参数：
//     c：要写入的字符
//     stream：指定的文件指针
// 返回值：
//     成功：写入的字符
//     失败：EOF
```

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    FILE *fp = fopen("./file.txt", "w");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }

    fputc('w', fp);
    fputc('h', fp);
    fputc('a', fp);
    fputc('t', fp);
    fputc('\n', fp);
    fputc('o', fp);

    fclose(fp);
    return 0;
}
```

执行结果：

![](assets/img-004.png)

## 一次读写一个字符串

### `fgets`

```c
#include <stdio.h>
char *fgets(char *s, int size, FILE *stream);
// 功能：从文件中读取一行或最多 size - 1 个字符
// 参数：
//     s：保存读取到的内容
//     size：缓冲区大小（最多读取 size - 1 个字符）
//     stream：文件指针
// 返回值：
//     成功：读取的数据的首地址（即 s）
//     失败或文件末尾未读到任何字符：NULL
// 注意：从 stream 所指的文件中读取字符，碰到换行符（会一并读入）、
// 文件末尾或已读取 size - 1 个字节时停止，并在末尾自动添加 '\0'。
```

文件内容：

![](assets/img-005.png)

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    FILE *fp = fopen("./file.txt", "r");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }

    char buf[32] = "";

    fgets(buf, 32, fp);
    printf("buf = %s\n", buf);

    fclose(fp);
    return 0;
}
```

执行结果：

![](assets/img-006.png)

### `fputs`

```c
#include <stdio.h>
int fputs(const char *s, FILE *stream);
// 功能：向文件写入以 '\0' 结尾的字符串（不写入末尾的 '\0'）
// 参数：
//     s：要写入的字符串
//     stream：文件指针
// 返回值：
//     成功：非负整数（具体值由标准库实现决定，并不保证等于写入的字节数）
//     失败：EOF
```

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    FILE *fp = fopen("./file.txt", "w");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }
    fputs("66666666666666\n", fp);
    fputs("nihao", fp);

    fclose(fp);
    return 0;
}
```

![](assets/img-007.png)

## 读文件 `fread`

```c
#include <stdio.h>
size_t fread(void *ptr, size_t size, size_t nmemb, FILE *stream);
// 功能：从文件中按块读取数据
// 参数：
//     ptr：保存读取数据的缓冲区
//     size：每个数据块的字节数
//     nmemb：期望读取的块数
//     stream：文件指针
// 返回值：
//     成功：实际完整读取的块数（对象数）
//     失败或到达文件末尾：小于 nmemb（可能为 0）
```

例如：

```c
size_t num = fread(str, 100, 3, fp);
// 从 fp 所代表的文件中读取内容存放到 str 指向的内存中，最多读取 300 字节（每块 100 字节，共 3 块）：
// - 若读到 300 个字节，返回值 num 为 3
// - 若读到 >= 200 且 < 300 个字节，返回值为 2
// - 若读到 >= 100 且 < 200 个字节，返回值为 1
// - 若不足 100 个字节，返回值为 0
```

文件内容：

![](assets/img-008.png)

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    FILE *fp;
    fp = fopen("./file.txt", "r");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }
    size_t num;
    char buf[128] = "";
    num = fread(buf, 5, 4, fp);
    printf("buf = %s\n", buf);
    printf("num = %zu\n", num);

    fclose(fp);
    return 0;
}
```

输出结果：

![](assets/img-009.png)

## 写文件 `fwrite`

```c
#include <stdio.h>
size_t fwrite(const void *ptr, size_t size, size_t nmemb, FILE *stream);
// 功能：向文件中按块写入数据
// 参数：
//     ptr：要写入的数据首地址
//     size：每个数据块的字节数
//     nmemb：期望写入的块数
//     stream：文件指针
// 返回值：
//     成功：实际完整写入的块数
//     失败：小于 nmemb（可能为 0）
```

```c
#include <stdio.h>

typedef struct {
    int a;
    int b;
    char c;
} MSG;

int main(int argc, char *argv[]) {
    FILE *fp = fopen("./file.txt", "w+b");
    if (fp == NULL) {
        printf("fail to fopen\n");
        return -1;
    }
    MSG msg[4] = {{1, 2, 'a'}, {3, 4, 'b'}, {5, 6, 'c'}, {7, 8, 'd'}};
    fwrite(msg, sizeof(MSG), 4, fp);
    rewind(fp);
    MSG rcv[4];
    fread(rcv, sizeof(MSG), 4, fp);
    for (int i = 0; i < 4; i++) {
        printf("%d - %d - %c\n", rcv[i].a, rcv[i].b, rcv[i].c);
    }
    fclose(fp);
    return 0;
}
```

输出结果：

![](assets/img-010.png)

输出的文件内容：

![](assets/img-011.png)

## 格式化读写文件函数

```c
// 函数调用：
fprintf(文件指针, 格式字符串, 输出列表);
fscanf(文件指针, 格式字符串, 输入列表);

// 函数功能：从磁盘文件中格式化读入或输出数据
// fprintf 和 printf 函数类似：printf 输出到屏幕（stdout），fprintf 输出到指定文件。
// fscanf 和 scanf 函数类似：scanf 从键盘（stdin）输入，fscanf 从指定文件读取输入。
```

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    FILE *fp;
    char ch1 = 'a', ch2;
    int num1 = 50, num2;
    char string1[20] = "hello", string2[20];
    float score1 = 85.5, score2;

    if ((fp = fopen("./file.txt", "w+")) == NULL) {
        printf("fail to fopen\n");
        return -1;
    }

    fprintf(fp, "%c %d %s %f\n", ch1, num1, string1, score1);
    rewind(fp);
    fscanf(fp, "%c %d %19s %f\n", &ch2, &num2, string2, &score2);
    printf("%c %d %s %f\n", ch2, num2, string2, score2);
    fclose(fp);

    return 0;
}
```

输出结果：

![](assets/img-012.png)

文件内容：

![](assets/img-013.png)

## 随机读写

### `rewind`

```c
#include <stdio.h>
void rewind(FILE *stream);
// 功能：将文件位置指示器重置到文件起始位置（并清除错误与 EOF 标志）
// 参数：
//     stream：文件指针
// 返回值：无
```

### `ftell`

```c
#include <stdio.h>
long ftell(FILE *stream);
// 功能：获取当前文件的偏移量
// 参数：
//     stream：文件指针
// 返回值：
//     成功：当前文件的字节偏移量；失败：-1L
```

### `fseek`

```c
#include <stdio.h>
int fseek(FILE *stream, long offset, int whence);
// 功能：设置文件位置指针的偏移量
// 参数：
//     stream：文件指针
//     offset：偏移量，可正可负也可为 0
//     whence：相对基准位置
//         SEEK_SET 文件起始位置
//         SEEK_CUR 文件当前位置
//         SEEK_END 文件末尾位置（最后一个字节后面的位置）
// 返回值：
//     成功：0
//     失败：非零值（通常为 -1）

// rewind(fp) 大致等价于 fseek(fp, 0, SEEK_SET) + clearerr(fp)
```

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    FILE *fp;
    if ((fp = fopen("./file.txt", "w+")) == NULL) {
        printf("fail to fopen\n");
        return -1;
    }
    fputs("123456789\n", fp);
    fputs("abcdefghijklmn", fp);
    // 获取当前文件指针的读写位置
    printf("offset = %ld\n", ftell(fp));
    // 将当前文件的读写位置设置到文件的起始位置
    // rewind(fp);
    // fseek(fp, 0, SEEK_SET);
    // 将当前文件的读写位置设置为倒数第 5 个字节处
    fseek(fp, -5, SEEK_END);

    char buf[32] = "";
    while (fgets(buf, 32, fp) != NULL) {
        printf("[%s]\n", buf);
    }

    fclose(fp);
    return 0;
}
```

输出结果：

![](assets/img-014.png)

文件内容：

![](assets/img-015.png)

## 延伸阅读

- 上一篇：@ref(c-structs-unions-enums::sec-texel-post, text="结构体、共用体、枚举")
- 系列回顾：@ref(c-intro::sec-texel-post, text="C 语言入门")、@ref(c-pointers::sec-texel-post, text="指针")
- Linux 文件与设备路径命令：@ref(linux-basic-commands::sec-texel-post, text="Linux基础命令")
- 进阶 C++ 系列：@ref(cpp-oop::sec-texel-post, text="OOP")
