---
title: "函数式编程 —— 函数式编程术语"
date: 2024-07-23
author: "Lemon"
categories: "函数式编程"
tags: ["函数式编程", "范畴论", "C++"]
description: "介绍函数式编程中的一些术语（基于 C++）"
---

# 函数式编程 —— 函数式编程术语

> [!NOTE]
> 本文结合现代 C++（C++20 / C++23）展示常见函数式编程术语。若需了解 C++ 模板与编译期函数式编程技巧，可配合阅读 @ref(cpp-template-metaprogramming::sec-texel-post, text="C++ 模板元编程") 与 @ref(cpp-stl::sec-texel-post, text="C++ STL")。

函数式编程有许多优势，由此越来越受欢迎。然而每个编程范式（paradigm）都有自己独特的术语，函数式编程也不例外。本文提供一份术语表，希望使学习函数式编程变得更容易。

本文档基于 [functional-programming-jargon](https://github.com/hemanth/functional-programming-jargon) 进行改编，将原有的 JavaScript 示例替换为现代 C++ 实现，旨在帮助 C++ 开发者理解函数式编程概念。

如果适用，本篇文档使用定义在 [Fantasy Land spec](https://github.com/fantasyland/fantasy-land) 中的术语。

## Arity

函数参数的个数，来自于单词 unary（一元）、binary（二元）、ternary（三元）等等，由 `-ary` 与 `-ity` 两个后缀拼接而成。例如，加法函数有两个参数，因此它被定义为二元函数（`binary function`），或者说它的 `arity` 是 2。同样地，带有可变数量参数的函数被称为 `variadic`。

```cpp
auto sum = [](int a, int b) { return a + b; };
// sum 的 arity 是 2
```

## 高阶函数（Higher-Order Function / HOF）

以函数为参数或（和）返回值的函数。

```cpp
#include <algorithm>
#include <iterator>
#include <vector>

template <typename Predicate, typename T>
auto filter(Predicate predicate, const std::vector<T>& xs) {
    std::vector<T> result;
    std::copy_if(xs.begin(), xs.end(), std::back_inserter(result), predicate);
    return result;
}

int main() {
    std::vector<int> nums = {0, 1, 2, 3};
    auto filtered = filter([](int n) { return n % 2 == 0; }, nums);
    // filtered: [0, 2]
}
```

## 闭包（Closure）

闭包是访问其外层词法作用域变量的一种方式。在 C++ 中，Lambda 表达式通过捕获列表实现闭包。

```cpp
#include <print>

auto addTo = [](int x) {
    return [x](int y) { return x + y; };
};

int main() {
    auto addToFive = addTo(5);
    std::println("{}", addToFive(3)); // 输出 8
}
```

在上面的例子中，`x` 被按值捕获到内部 Lambda 中，即使 `addTo` 执行完毕，内部 Lambda 依然可以访问 `x`。

## 偏函数应用（Partial Application）

「部分地」应用一个函数，即预设原始函数的部分参数来创建一个新的函数。在 C++ 中可以使用 Lambda 表达式或者 `std::bind` / `std::bind_front`。

```cpp
#include <functional>
#include <print>

auto add3 = [](int a, int b, int c) { return a + b + c; };

int main() {
    // 使用 Lambda 实现偏函数应用
    auto fivePlus = [](int c) { return add3(2, 3, c); };

    // 或者使用 std::bind
    using namespace std::placeholders;
    auto fivePlusBind = std::bind(add3, 2, 3, _1);

    std::println("{}", fivePlus(4));     // 9
    std::println("{}", fivePlusBind(4)); // 9
}
```

## 柯里化（Currying）

将一个多元函数转变为一系列一元函数的过程。每当函数被调用时，它仅仅接收一个参数并且返回接收下一个参数的函数，直到传递完所有的参数。

```cpp
#include <print>

auto sum = [](int a) {
    return [a](int b) {
        return a + b;
    };
};

int main() {
    std::println("{}", sum(3)(4)); // 7

    auto add2 = sum(2);
    std::println("{}", add2(10));  // 12
}
```

## 自动柯里化（Auto Currying）

将一个包含多个参数的函数转换成另一个函数，如果传入的参数少于所需数量，就会返回一个接收剩余参数的新函数。

C++ 标准库没有内置自动柯里化，但可以通过模板元编程与可变参数模板实现。

## 函数组合（Function Composition）

把两个函数组合起来形成第三个函数的行为，一个函数的输出作为另一个函数的输入。

```cpp
#include <print>
#include <string>

template <typename F, typename G>
auto compose(F f, G g) {
    return [f, g](auto x) {
        return f(g(x));
    };
}

int main() {
    auto floor_func = [](double x) { return static_cast<int>(x); };
    auto to_string_func = [](int x) { return std::to_string(x); };

    auto floorAndToString = compose(to_string_func, floor_func);
    std::println("{}", floorAndToString(12.12)); // "12"
}
```

## Continuation（后续）

在一个程序执行的任意时刻，尚未执行的代码称为 Continuation。

```cpp
#include <functional>
#include <print>

auto printAsString = [](int num) {
    std::println("Given {}", num);
};

auto addOneAndContinue = [](int num, std::function<void(int)> cc) {
    int result = num + 1;
    cc(result);
};

int main() {
    addOneAndContinue(2, printAsString); // "Given 3"
}
```

## 纯函数（Purity）

输出仅由输入决定，且不产生副作用。

```cpp
#include <string>

auto greet = [](const std::string& name) {
    return "hello, " + name;
};
```

## 副作用（Side Effects）

如果一个函数或者表达式除了返回一个值之外，还与外部可变状态进行了交互（读取或写入），则它是有副作用的。

```cpp
int main() {
    int x = 0;
    auto sideEffect = [&x]() {
        x++; // 修改了外部状态
    };
    sideEffect();
}
```

## 幂等（Idempotent）

如果一个函数连续执行多次皆返回相同的结果，则它是幂等的。

```cpp
#include <cmath>

int main() {
    // f(f(x)) == f(x)
    int v = std::abs(std::abs(-10)); // 10
    (void)v;
}
```

## Point-Free 风格（Point-Free Style）

定义函数时，不显式地指出函数所带参数。这种风格通常需要柯里化或者高阶函数。

```cpp
// C++ 中较难完全实现 Point-Free，但可以利用组合与柯里化近似表达
// auto incrementAll = map(add(1)); // 假设 map 和 add 已经柯里化
```

## 谓词 / 断定（Predicate）

根据输入返回 `true` 或 `false` 的函数。

```cpp
auto isGreaterTwo = [](int a) { return a > 2; };
```

## 契约（Contracts）

契约规定了函数或表达式在运行时的前置条件、后置条件与不变式保障。C++ 中可以使用 `assert` 表达运行时契约（C++20 的语言级契约特性被推迟，但核心概念一致）。

```cpp
#include <cassert>

auto addOne = [](int num) {
    assert(num > 0); // 契约：输入必须大于 0
    return num + 1;
};
```

## 范畴（Category）

在范畴论中，范畴是指对象集合及它们之间的态射（morphism）。在编程中，数据类型作为对象，函数作为态射。

遵从三个原则：

1. 恒等态射（Identity）
2. 可组合性（Composition）
3. 结合律（Associativity）

## 值（Value）

任何可以赋给变量的东西叫做值。

```cpp
#include <string>

int main() {
    auto n = 5;
    auto s = std::string("hello");
    auto id = [](int a) { return a; };
    (void)n; (void)s; (void)id;
}
```

## 常量（Constant）

一旦被定义之后就不可以被重新赋值。

```cpp
const int five = 5;
constexpr double pi = 3.14159;
```

## 函子（Functor）

函子是一个实现了 `map`（保结构映射）的类型构造器。在 C++ 中，`std::optional` 或 `std::vector`（配合变换）可以看作函子。

```cpp
#include <optional>
#include <type_traits>

template <typename T, typename F>
auto map(const std::optional<T>& opt, F f) {
    // 使用 std::decay_t 去除引用与 cv 限定符，避免 f 返回引用时无法构造 std::optional
    using U = std::decay_t<decltype(f(*opt))>;
    if (opt) return std::optional<U>(f(*opt));
    return std::optional<U>{std::nullopt};
}

int main() {
    auto result = map(std::optional(2), [](int x) { return x + 1; }); // 含值 3

    // C++23 起，std::optional 原生提供了等价的成员函数 transform：
    auto result23 = std::optional(2).transform([](int x) { return x + 1; });
    (void)result; (void)result23;
}
```

## 抬升（Lift）

抬升是指将一个普通值放入一个上下文容器（如函子、单子）中。

```cpp
#include <optional>

template <typename T>
std::optional<T> lift(T val) {
    return std::optional<T>(val);
}
```

## 引用透明性（Referential Transparency）

如果一个表达式能够被它的求值结果直接替代而不改变程序的行为，则它是引用透明的。

## 等式推理（Equational Reasoning）

当一个应用程序由引用透明的表达式组成并且没有副作用时，我们可以像代数恒等变形一样直接推演程序的正确性。

## Lambda

一种可以被视作一个值的匿名函数。

```cpp
auto add1 = [](int a) { return a + 1; };
```

## 惰性求值（Lazy Evaluation）

惰性求值是将表达式的求值延迟到真正需要其结果时才执行。C++20 的 `std::ranges::views` 提供了这种能力。

```cpp
#include <print>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> nums = {1, 2, 3, 4, 5};
    auto results = nums | std::views::transform([](int n) {
        std::println("Evaluating {}", n);
        return n * 2;
    });
    // 此时并没有求值
    for (int n : results | std::views::take(2)) {
        // 只会评估前两个元素
        (void)n;
    }
}
```

## 幺半群（Monoid）

一个集合，配备一个满足结合律的二元运算和一个单位元（identity）。

```cpp
// 加法幺半群：操作为 +，单位元为 0
static_assert(1 + 0 == 1);
static_assert((1 + 2) + 3 == 1 + (2 + 3));
```

## 单子（Monad）

拥有 `unit`（或 `of`）和 `bind`（或 `chain`）操作的代数结构。C++23 为 `std::optional` 引入了单子式组合操作 `and_then`。

```cpp
#include <optional>
#include <string>

std::optional<int> get_id(const std::string& name);
std::optional<std::string> get_name(int id);

int main() {
    // and_then 类似于单子的 bind
    auto result = get_id("Alice").and_then(get_name);
    (void)result;
}
```

## 应用函子（Applicative Functor）

一个拥有 `ap` 函数的函子。`ap` 将包裹在容器中的函数应用于另一个同类容器中的值。

## 态射（Morphism）

一个保持结构的映射函数：

- **Endomorphism（自同态）**：输入与输出类型相同。
- **Isomorphism（同构）**：存在逆映射、保持结构的一一双向变换。

## Setoid

拥有等价关系 `equals`（在 C++ 中通常是 `operator==`）的对象类型。

```cpp
#include <string>

struct Person {
    std::string name;
    bool operator==(const Person& other) const {
        return name == other.name;
    }
};
```

## 半群（Semigroup）

一个拥有满足结合律的二元操作（`concat`）的对象集合。

```cpp
#include <string>

int main() {
    std::string a = "hello";
    std::string b = " world";
    auto c = a + b; // std::string 的拼接满足结合律
    (void)c;
}
```

## 可折叠性（Foldable）

一个拥有 `reduce`（C++ 中为 `std::accumulate` 或 C++23 的 `std::ranges::fold_left`）归约操作的数据结构。

```cpp
#include <numeric>
#include <vector>

int main() {
    std::vector<int> nums = {1, 2, 3};
    int sum = std::accumulate(nums.begin(), nums.end(), 0); // 6
    (void)sum;
}
```

## 类型签名（Type Signatures）

在 C++ 中通常通过函数原型或 `std::function` 表示。

```cpp
#include <functional>

// 非柯里化签名：add :: (int, int) -> int
std::function<int(int, int)> add = [](int x, int y) { return x + y; };
```

## 代数数据类型（Algebraic Data Type）

- **和类型（Sum type）**：`std::variant`
- **积类型（Product type）**：`std::tuple`、`struct`

```cpp
#include <string>
#include <variant>

// Sum type
using Status = std::variant<int, std::string>;

// Product type
struct Point {
    double x, y;
};
```

## 可选类型（Option）

在 C++ 中即 `std::optional`。

```cpp
#include <optional>

std::optional<int> safe_div(int a, int b) {
    if (b == 0) return std::nullopt;
    return a / b;
}
```

## 偏函数（Partial Function）

偏函数是没有为输入类型中的全部取值都有定义的函数（例如整数除法在除数为 0 时未定义，或对空列表取首元素 `head` 时未定义）。

将偏函数安全地转为全函数（Total Function）的常见方法：

1. 返回 `std::optional`
2. 抛出异常
3. 提供默认值（fallback）

```cpp
#include <vector>

// 原始 head 在 vec 为空时未定义（偏函数）；通过提供默认值将其转为全函数
int head_or(const std::vector<int>& arr, int fallback = 0) {
    if (arr.empty()) return fallback;
    return arr.front();
}
```

## 在 C++ 中的函数式编程库

- [Range-v3](https://github.com/ericniebler/range-v3)
- [Immer](https://github.com/arximboldi/immer)（不可变数据结构）
- [Zug](https://github.com/arximboldi/zug)（Transducers）
- [Lager](https://github.com/arximboldi/lager)（Redux-like state management）
- [Boost.Compute](https://github.com/boostorg/compute)
- [FunctionalPlus](https://github.com/Dobiasd/FunctionalPlus)

## 参考资料

- [functional-programming-jargon](https://github.com/hemanth/functional-programming-jargon)
- [Fantasy Land spec](https://github.com/fantasyland/fantasy-land)
- [函数式编程入门教程 - 阮一峰的网络日志](http://www.ruanyifeng.com/blog/2017/02/fp-tutorial.html)
- [mostly-adequate-guide（JS 版函数式指南）](https://github.com/MostlyAdequate/mostly-adequate-guide)
- [mostly-adequate-guide-chinese（JS 版函数式指南中文版）](https://github.com/llh911001/mostly-adequate-guide-chinese)
- [Category Theory for Programmers（程序员范畴论）](https://bartoszmilewski.com/2014/10/28/category-theory-for-programmers-the-preface/)
