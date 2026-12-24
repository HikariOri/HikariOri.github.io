---
title: "运算符重载"
date: 2023-07-16
author: "Lemon"
categories: "C++ 基础"
tags: ["C++", "运算符重载"]
series: "C++ 基础"
seriesOrder: 2
description: "运算符重载相关要求和建议"
---

# 运算符重载

> [!NOTE]
> 本文是「C++ 基础」系列的第 2 篇。前置面向对象基础请参阅 @ref(cpp-oop::sec-texel-post, text="OOP")，后续泛型编程与标准库内容请参阅 @ref(cpp-template::sec-texel-post, text="Template") 与 @ref(cpp-stl::sec-texel-post, text="STL")。

## 运算符重载概述

> C++ 允许在同一作用域中的某个**函数**和**运算符**指定多个定义，分别称为**函数重载**和**运算符重载**。
>
> 重载声明是指一个与之前已经在该作用域内声明过的函数或方法具有相同名称的声明，但是它们的参数列表和定义（实现）不相同。
>
> 当您调用一个**重载函数**或**重载运算符**时，编译器通过把您所使用的参数类型与定义中的参数类型进行比较，决定选用最合适的定义。选择最合适的重载函数或重载运算符的过程，称为**重载决策**。

## 可重载运算符 / 不可重载运算符

下面是可重载的运算符列表：

|      分类      |                             解释                             |
| :------------: | :----------------------------------------------------------: |
| 双目算术运算符 |                   `+`、`-`、`*`、`/`、`%`                    |
|   关系运算符   |               `==`、`!=`、`<`、`>`、`<=`、`>=`               |
|   逻辑运算符   |                       `\|\|`、`&&`、`!`                       |
|   单目运算符   |                      `+`、`-`、`*`、`&`                      |
| 自增自减运算符 |                          `++`、`--`                          |
|    位运算符    |                `\|`、`&`、`~`、`^`、`<<`、`>>`                |
|   赋值运算符   | `=`、`+=`、`-=`、`*=`、`/=`、`%=`、`&=`、`\|=`、`^=`、`<<=`、`>>=` |
| 空间申请与释放 |             `new`、`delete`、`new[]`、`delete[]`             |
|   其他运算符   |                `()`、`->`、`->*`、`,`、`[]`                  |

> C++ 智能指针常重载 `->` 与 `*` 运算符。

下面是不可重载的运算符列表：

- `.`：成员访问运算符
- `.*`：成员指针访问运算符（注意：`->*` 是**可以**重载的）
- `::`：域运算符
- `sizeof`：长度运算符
- `?:`：条件运算符
- `#`：预处理符号

## 重载运算符的一些规则和建议

1. 对于 `+`、`-`、`*`、`/`、`%` 这些双目算术运算符和 `==`、`!=`、`<`、`>`、`<=`、`>=` 这些关系运算符来说，既可以使用成员函数的方式重载，也可以使用非成员函数的方式重载。如果是两个相同类型的相加，如一个 `Person` 类型的数据和另外一个 `Person` 类型的数据相加，则哪种方式都可以；但如果是一个 `int` 类型的数据和 `Person` 类型的数据相加，为了支持左侧操作数的隐式类型转换，需要使用非成员函数的方式重载。建议：使用非成员函数的方式重载。
2. 对于 `+`、`-` 这两个单目运算符来说，既可以通过成员函数的方式重载，也可以使用非成员函数的方式重载。建议：根据是否需要隐式转换选择成员或非成员函数重载。
3. 对于 `++`、`--` 这两个运算符来说，语法上并不要求必须为成员函数（也可以作为非成员函数重载），但通常建议作为**成员函数**重载；后置版本需要一个 `int` 占位参数（如 `operator++(int)`）以与前置版本区分。
4. 对于 `<<`、`>>` 这两个流操作运算符来说，由于左操作数是流对象（`std::ostream` / `std::istream`），必须通过非成员函数的方式重载。
5. 赋值运算符 `=` **必须**通过成员函数的方式重载；复合赋值运算符（`+=`、`-=`、`*=`、`/=`、`%=`、`&=`、`|=`、`^=`、`<<=`、`>>=`）在语法上不强制要求为成员函数，但通常也建议通过成员函数重载。
6. `()`、`[]`、`->` 必须通过成员函数重载。
7. 一般不要重载 `&&`、`||`、`,` 以及一元取地址运算符 `&`：重载 `&&` 和 `||` 会失去内置的短路求值与求值顺序保证，重载 `,` 会失去内置的从左到右求值顺序保证，重载一元 `&` 则容易破坏常规代码和标准库对取地址语义的预期（逻辑非 `!` 不存在短路问题，可按业务语义合理重载）。

## 运算符重载的一些例子

### Vec2

```cpp
/**
 * @file    :   vec2.h
 * @date    :   2023/06/21 12:11:34
 * @author  :   yaojie
 * @version :   1.0
 */

#ifndef VEC2_H
#define VEC2_H

#include <iostream>

class Vec2 {
public:
    Vec2();
    Vec2(double x, double y);
    Vec2(const Vec2 &v);
    ~Vec2();

public:
    double length() const;

public:
    Vec2 &operator=(const Vec2 &v);
    Vec2 &operator+=(const Vec2 &v);
    Vec2 &operator-=(const Vec2 &v);
    Vec2 &operator*=(const Vec2 &v);
    Vec2 &operator/=(const Vec2 &v);

    Vec2 &operator+();
    Vec2 operator-() const;
    Vec2 &operator++();
    Vec2 operator++(int);
    Vec2 &operator--();
    Vec2 operator--(int);

    double &operator[](std::size_t idx);
    double operator[](std::size_t idx) const;

    friend Vec2 operator+(const Vec2 &v1, const Vec2 &v2);
    friend Vec2 operator-(const Vec2 &v1, const Vec2 &v2);
    friend Vec2 operator*(const Vec2 &v1, const Vec2 &v2);
    friend Vec2 operator/(const Vec2 &v1, const Vec2 &v2);

    friend bool operator==(const Vec2 &v1, const Vec2 &v2);
    friend bool operator!=(const Vec2 &v1, const Vec2 &v2);

    friend std::ostream &operator<<(std::ostream &os, const Vec2 &v);
    friend std::istream &operator>>(std::istream &is, Vec2 &v);

private:
    double x;
    double y;
};

#endif
```

```cpp
/**
 * @file    :   vec2.cpp
 * @date    :   2023/06/21 12:29:10
 * @author  :   yaojie
 * @version :   1.0
 */

#include "vec2.h"
#include <cmath>

Vec2::Vec2() : x(0), y(0) {}

Vec2::Vec2(double x, double y) : x(x), y(y) {}

Vec2::Vec2(const Vec2 &v) {
    x = v.x;
    y = v.y;
}

Vec2::~Vec2() {}

double Vec2::length() const { return std::sqrt(x * x + y * y); }

Vec2 &Vec2::operator=(const Vec2 &v) {
    x = v.x;
    y = v.y;
    return *this;
}

Vec2 &Vec2::operator+=(const Vec2 &v) {
    x += v.x;
    y += v.y;
    return *this;
}

Vec2 &Vec2::operator-=(const Vec2 &v) {
    x -= v.x;
    y -= v.y;
    return *this;
}

Vec2 &Vec2::operator*=(const Vec2 &v) {
    x *= v.x;
    y *= v.y;
    return *this;
}

Vec2 &Vec2::operator/=(const Vec2 &v) {
    x /= v.x;
    y /= v.y;
    return *this;
}

Vec2 &Vec2::operator+() { return *this; }

Vec2 Vec2::operator-() const { return Vec2{-x, -y}; }

Vec2 &Vec2::operator++() {
    x = x + 1;
    y = y + 1;
    return *this;
}

Vec2 Vec2::operator++(int) {
    Vec2 tmp{x, y};
    x = x + 1;
    y = y + 1;
    return tmp;
}

Vec2 &Vec2::operator--() {
    x = x - 1;
    y = y - 1;
    return *this;
}

Vec2 Vec2::operator--(int) {
    Vec2 tmp{x, y};
    x = x - 1;
    y = y - 1;
    return tmp;
}

Vec2 operator+(const Vec2 &v1, const Vec2 &v2) {
    return {v1.x + v2.x, v1.y + v2.y};
}

Vec2 operator-(const Vec2 &v1, const Vec2 &v2) {
    return {v1.x - v2.x, v1.y - v2.y};
}

Vec2 operator*(const Vec2 &v1, const Vec2 &v2) {
    return {v1.x * v2.x, v1.y * v2.y};
}

Vec2 operator/(const Vec2 &v1, const Vec2 &v2) {
    return {v1.x / v2.x, v1.y / v2.y};
}

bool operator==(const Vec2 &v1, const Vec2 &v2) {
    return std::fabs(v1.x - v2.x) < 0.01 && std::fabs(v1.y - v2.y) < 0.01;
}

bool operator!=(const Vec2 &v1, const Vec2 &v2) { return !(v1 == v2); }

std::ostream &operator<<(std::ostream &os, const Vec2 &v) {
    return os << v.x << ' ' << v.y;
}

std::istream &operator>>(std::istream &is, Vec2 &v) {
    is >> v.x >> v.y;
    return is;
}

double &Vec2::operator[](std::size_t idx) {
    if (idx == 0) {
        return x;
    }
    if (idx == 1) {
        return y;
    }
    throw "下标越界";
}

double Vec2::operator[](std::size_t idx) const {
    if (idx == 0) {
        return x;
    }
    if (idx == 1) {
        return y;
    }
    throw "下标越界";
}
```

### Int

```cpp
/**
 * @FileName       : Int.h
 * @Author         : yaojie
 * @Date           : 2023/6/25
 */

#ifndef INT_H
#define INT_H

#include <iostream>

class Int {
public:
    Int();

    Int(int val);

    Int(const Int &i);

    ~Int();

public:
    Int &operator+();
    Int operator-() const;

    Int &operator++();
    Int operator++(int);
    Int &operator--();
    Int operator--(int);

    Int &operator=(const Int &i);
    Int &operator+=(const Int &i);
    Int &operator-=(const Int &i);
    Int &operator*=(const Int &i);
    Int &operator/=(const Int &i);
    Int &operator%=(const Int &i);

    friend Int operator+(const Int &a, const Int &b);
    friend Int operator-(const Int &a, const Int &b);
    friend Int operator*(const Int &a, const Int &b);
    friend Int operator/(const Int &a, const Int &b);
    friend Int operator%(const Int &a, const Int &b);

    friend bool operator==(const Int &a, const Int &b);
    friend bool operator!=(const Int &a, const Int &b);
    friend bool operator>(const Int &a, const Int &b);
    friend bool operator<(const Int &a, const Int &b);
    friend bool operator>=(const Int &a, const Int &b);
    friend bool operator<=(const Int &a, const Int &b);

    friend std::ostream &operator<<(std::ostream &os, const Int &i);
    friend std::istream &operator>>(std::istream &is, Int &i);

private:
    int val;
};

#endif // INT_H
```

```cpp
/**
 * @FileName       : Int.cpp
 * @Author         : yaojie
 * @Date           : 2023/6/25
 */

#include "Int.h"

Int::Int() : Int(0) {}

Int::Int(int val) : val(val) {}

Int::Int(const Int &i) { this->val = i.val; }

Int::~Int() {}

Int &Int::operator+() { return *this; }

Int Int::operator-() const { return {-this->val}; }

Int &Int::operator++() {
    ++this->val;
    return *this;
}

Int Int::operator++(int) {
    Int tmp{this->val};
    this->val++;
    return tmp;
}

Int &Int::operator--() {
    --this->val;
    return *this;
}

Int Int::operator--(int) {
    Int tmp{this->val};
    this->val--;
    return tmp;
}

Int &Int::operator=(const Int &i) {
    this->val = i.val;
    return *this;
}

Int &Int::operator+=(const Int &i) {
    this->val += i.val;
    return *this;
}

Int &Int::operator-=(const Int &i) {
    this->val -= i.val;
    return *this;
}

Int &Int::operator*=(const Int &i) {
    this->val *= i.val;
    return *this;
}

Int &Int::operator/=(const Int &i) {
    this->val /= i.val;
    return *this;
}

Int &Int::operator%=(const Int &i) {
    this->val %= i.val;
    return *this;
}

Int operator+(const Int &a, const Int &b) { return {a.val + b.val}; }
Int operator-(const Int &a, const Int &b) { return {a.val - b.val}; }
Int operator*(const Int &a, const Int &b) { return {a.val * b.val}; }
Int operator/(const Int &a, const Int &b) { return {a.val / b.val}; }
Int operator%(const Int &a, const Int &b) { return {a.val % b.val}; }

bool operator==(const Int &a, const Int &b) { return a.val == b.val; }
bool operator!=(const Int &a, const Int &b) { return a.val != b.val; }
bool operator>(const Int &a, const Int &b) { return a.val > b.val; }
bool operator<(const Int &a, const Int &b) { return a.val < b.val; }
bool operator>=(const Int &a, const Int &b) { return a.val >= b.val; }
bool operator<=(const Int &a, const Int &b) { return a.val <= b.val; }

std::ostream &operator<<(std::ostream &os, const Int &i) { return os << i.val; }
std::istream &operator>>(std::istream &is, Int &i) { return is >> i.val; }
```

## 参考

- [C++ 重载运算符和重载函数 | 菜鸟教程](https://www.runoob.com/cplusplus/cpp-overloading.html)
- 《C++ Primer》
