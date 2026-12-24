---
title: "位运算"
date: 2023-07-16
author: "Lemon"
categories: "算法"
tags: ["位运算"]
description: "介绍位运算及其应用"
---

# 位运算

> [!NOTE]
> C / C++ 整数类型与运算符基础可结合 @ref(c-intro::sec-texel-post, text="C 语言简介") 阅读。

## 位运算介绍

位运算包括按位与、按位或、按位取反、按位异或、左移和右移。

**与（`&`）**：

与运算的真值表：

| `a` | `b` | `a & b` |
| :-: | :-: | :-----: |
|  0  |  0  |    0    |
|  0  |  1  |    0    |
|  1  |  0  |    0    |
|  1  |  1  |    1    |

> 与运算的特点是：有 0 得 0，全 1 得 1。

例：对 35 和 47 进行与运算：

```txt
    35:  0 0 1 0 0 0 1 1
  & 47:  0 0 1 0 1 1 1 1
-----------------------
         0 0 1 0 0 0 1 1
```

**或（`|`）**：

| `a` | `b` | `a \| b` |
| :-: | :-: | :------: |
|  0  |  0  |    0     |
|  0  |  1  |    1     |
|  1  |  0  |    1     |
|  1  |  1  |    1     |

> 或运算的特点：有 1 得 1，全 0 得 0。

例：对 35 和 47 进行或运算：

```txt
    35:  0 0 1 0 0 0 1 1
  | 47:  0 0 1 0 1 1 1 1
-----------------------
         0 0 1 0 1 1 1 1
```

**取反（`~`）**：

| `a` | `~a` |
| :-: | :--: |
|  0  |  1   |
|  1  |  0   |

> 取反运算的特点是：1 变 0，0 变 1。

**异或（`^`）**：

| `a` | `b` | `a ^ b` |
| :-: | :-: | :-----: |
|  0  |  0  |    0    |
|  0  |  1  |    1    |
|  1  |  0  |    1    |
|  1  |  1  |    0    |

> 异或运算的特点是：相同为 0，不同为 1。

异或运算有如下性质：

1. 交换律：$a \oplus b = b \oplus a$。
2. 结合律：$\left(a \oplus b\right) \oplus c = a \oplus \left(b \oplus c\right)$。
3. $a_1 \oplus a_2 \oplus a_3 \oplus \cdots \oplus a_n$ 的结果与 $a_1, a_2, a_3, \cdots, a_n$ 的顺序无关。
4. `0 ^ x = x`、`~0 ^ x = ~x`（补码表示下即 `-1 ^ x = ~x`；按单个二进制位看则是 `1 ^ bit = ~bit`）。

**右移（`>>`）**：

右移有算术右移和逻辑右移两种：对于负数来说，算术右移在最高位补 1，逻辑右移在最高位补 0。

**左移（`<<`）**：

左移丢弃最高位，在最低位补 0。

> 对于非负整数，在不溢出的前提下，右移 1 位相当于除以 2（向下取整），左移 1 位相当于乘以 2。

## 位运算经典应用

### 置 1 与置 0

把一个 1 字节数据的第 3 位和第 4 位置 0，我们可以这样写：

```cpp
unsigned char data = 0xff;
data &= ~(1 << 3 | 1 << 4);
```

把一个 1 字节数据的第 5 位和第 6 位置 1，我们可以这样写：

```cpp
unsigned char data = 0x00;
data |= (1 << 5 | 1 << 6);
```

把一个 1 字节数据的第 3 位和第 4 位置 0，第 5 位和第 6 位置 1，我们可以这样写：

```cpp
unsigned char data = 0x0f;
data = (data & ~(1 << 3 | 1 << 4)) | (1 << 5 | 1 << 6);
```

### 实现加法

```cpp
int add(int a, int b) {
    while (b != 0) {
        int sum = a ^ b;
        // 转为 unsigned int 再左移，避免 C/C++ 中对负数或溢出有符号数左移的未定义行为（UB）
        int carry = static_cast<int>(static_cast<unsigned int>(a & b) << 1);
        a = sum;
        b = carry;
    }
    return a;
}
```

> [!NOTE]
> 在 C / C++ 中，若直接写 `(a & b) << 1`，当 `a & b` 为负数（最高位为 1）或左移导致符号位溢出时属于未定义行为（UB，C++20 起虽对补码表示有所收敛，但强转为无符号整型再移位仍是跨标准最安全的写法）。

### 去掉最后一位 1

```cpp
a &= (a - 1);
```

### 统计二进制中 1 的个数

```cpp
int a = 10;
int cnt = 0;
while (a) {
    ++cnt;
    a &= (a - 1);
}
```

### 判断奇偶

```cpp
(a & 1) == 0 // 为 true 说明是偶数
```

> [!WARNING]
> 注意 `==` 的优先级高于 `&`，因此必须加括号写作 `(a & 1) == 0`；若漏掉括号写成 `a & 1 == 0`，等价于 `a & (1 == 0)`，结果恒为 `0`。

### 反转指定位

例如翻转 `data` 的第 3 位：

```cpp
data ^= (1 << 3);
```

### 交换两个数

```cpp
a = a ^ b;
b = a ^ b;
a = a ^ b;
```

> [!WARNING]
> 异或交换存在**别名陷阱**：若 `a` 与 `b` 指向同一内存地址（如 `swap(arr[i], arr[i])`），第一步 `a ^= a` 会直接将该值清零。现代工程代码中请直接使用 `std::swap`。

### lowbit 函数

```cpp
int lowbit(int x) { return x & (-x); }
```

### 奇数变偶数

```cpp
a & -2
```

如果 `a` 是偶数则不变，如果 `a` 是奇数则变为小 1 的偶数。

## 位运算的一些题

### 题一

**题目描述**：一个数组中有一种数出现了奇数次，其他数出现了偶数次，请你求出这个数。

**思路**：把所有的数异或一遍即可。

**参考代码**：

```cpp
void printOddTimesNum(std::vector<int> arr) {
    int res = 0;
    for (int a : arr) {
        res ^= a;
    }
    std::cout << res << '\n';
}
```

### 题二

> 本题是题一的进阶题。

**题目描述**：一个数组中有两种数出现了奇数次，其他数出现了偶数次，请你求出这两个数。

**思路**：假设这两个数为 `a` 和 `b`，将所有的数异或一遍得到 `a ^ b`，然后使用 `lowbit` 函数求出 `a ^ b` 最低位的 `1`（说明 `a` 和 `b` 在该位上不同），然后以这一位为依据将数据划分为两部分，将其中一部分全部异或一遍即可得到 `a` 或 `b`，再与 `a ^ b` 异或即可求出另外一个数。

**参考代码**：

```cpp
void printOddTimesNum(std::vector<int> arr) {
    int eor {};
    int rightOne {};
    for (auto a : arr) {
        eor ^= a;
    }
    rightOne = eor & (~eor + 1);
    int a = 0;
    int b = 0;
    for (auto c : arr) {
        if ((c & rightOne) == 0) {
            a ^= c;
        }
    }
    b = a ^ eor;
    std::cout << std::format("{} {}\n", a, b);
}
```

## 参考

- [Stanford | Bit Twiddling Hacks](https://graphics.stanford.edu/~seander/bithacks.html)
- [【译】位运算的奇技淫巧：Bit Twiddling Hacks](https://blog.hufeifei.cn/2017/07/DataStructure/bit-hacks/index.html)
