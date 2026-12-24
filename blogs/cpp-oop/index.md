---
title: "OOP"
date: 2023-07-16
author: "Lemon"
categories: "C++ 基础"
tags: ["C++", "OOP"]
series: "C++ 基础"
seriesOrder: 1
description: "C++ 的面向对象特性"
---

# OOP

> [!NOTE]
> 本文是「C++ 基础」系列的第 1 篇。后续内容依次为 @ref(cpp-operator-overloading::sec-texel-post, text="运算符重载")、@ref(cpp-template::sec-texel-post, text="Template") 与 @ref(cpp-stl::sec-texel-post, text="STL")；若计划将 C++ 面向对象用于游戏引擎开发，也可结合阅读 @ref(notes::ch-notes-unreal-learning-path, text="Unreal Engine 学习路径")。

## 类和对象

OOP 的三大特性：封装、继承、多态。

`struct` 和 `class` 区别：

在 C++ 中，`struct` 和 `class` 的唯一语法区别在于**默认访问权限**与**默认继承方式**不同：`struct` 的默认成员访问权限和默认继承方式均为 `public`，而 `class` 的默认成员访问权限和默认继承方式均为 `private`。

相较于 C 中的 `struct`（见 @ref(c-structs-unions-enums::sec-texel-post, text="结构体、共用体、枚举")），C++ 中的 `struct` 和 `class` 都可以定义自己的成员函数。

**C++ 中的成员权限和继承：**

|     继承方式     | 基类的 `public` 成员  | 基类的 `protected` 成员 | 基类的 `private` 成员 |
| :--------------: | :-------------------: | :---------------------: | :-------------------: |
|  `public` 继承   |  仍为 `public` 成员   |  仍为 `protected` 成员  |        不可见         |
| `protected` 继承 | 变为 `protected` 成员 |  变为 `protected` 成员  |        不可见         |
|  `private` 继承  |  变为 `private` 成员  |   变为 `private` 成员   |        不可见         |

## 对象的初始化和清理

### 构造函数和析构函数

对象的初始化和清理工作是编译器强制要我们做的事情，因此如果**我们不提供构造函数和析构函数，编译器会提供**。编译器提供的默认构造函数和析构函数是空实现。

- 构造函数：主要作用在于创建对象时为对象的成员属性赋值，构造函数由编译器自动调用，无须手动调用。
- 析构函数：主要作用在于对象**销毁前**系统自动调用，执行一些清理工作。

构造函数语法：`类名() {}`

1. 构造函数没有返回值，也不写 `void`
2. 函数名称与类名相同
3. 构造函数可以有参数，因此可以发生重载
4. 程序在创建对象时会自动调用构造，无须手动调用，而且只会调用一次

析构函数语法：`~类名() {}`

1. 析构函数没有返回值，也不写 `void`
2. 函数名称与类名相同，在名称前加上符号 `~`
3. 析构函数不可以有参数，因此不可以发生重载
4. 程序在对象销毁前会自动调用析构，无须手动调用，而且只会调用一次

### 构造函数的分类及调用

**两种分类方式：**

- 按参数分为：有参构造和无参构造
- 按类型分为：普通构造和拷贝构造

> 注意：
>
> 1. 如果不提供任何特殊成员函数，C++98 编译器会在需要时默认生成 4 个函数：默认构造函数、析构函数、拷贝构造函数、拷贝赋值运算符（`operator=`）；自 C++11 起，在未显式声明拷贝/移动/析构函数时，还会额外生成移动构造函数与移动赋值运算符（共 6 个特殊成员函数）。
> 2. 如果自定义了任意构造函数，编译器不再自动提供默认构造函数。
> 3. 如果自定义了拷贝构造函数，编译器不再自动提供默认的拷贝构造函数与默认构造函数。
> 4. 默认的拷贝构造函数执行的是浅拷贝（逐成员拷贝）。

**三种调用方式：**

- 括号法
- 显式法
- 隐式转换法

**示例：**

```cpp
#include <iostream>

using namespace std;

class Person {
public:
    Person() { cout << "无参构造函数!" << endl; }

    Person(int a) {
        age = a;
        cout << "有参构造函数!" << endl;
    }

    Person(const Person &p) {
        age = p.age;
        cout << "拷贝构造函数!" << endl;
    }

    ~Person() { cout << "析构函数!" << endl; }

public:
    int age;
};

int main() {

    // 调用无参构造函数
    Person p;

    // 括号法，常用
    Person p1(10);

    // 注意：调用无参构造函数不能加括号，如果加了编译器认为这是一个函数声明
    // Person p2();

    // 显式法
    Person p2 = Person(10);
    Person p3 = Person(p2);

    // Person(10) 单独写是匿名对象，当前行结束之后，马上析构

    // 隐式转换法
    Person p4 = 10; // Person p4 = Person(10);
    Person p5 = p4; // Person p5 = Person(p4);

    // 注：不能利用拷贝构造函数初始化匿名对象，编译器会将其解析为对象声明
    // Person(p4); // 等价于 Person p4;

    return 0;
}
```

输出结果：

![](assets/img-001.png)

### 拷贝构造函数调用时机

C++ 中拷贝构造函数调用时机通常有三种情况：

- 使用一个已经创建完毕的对象来初始化一个新对象。
- 值传递的方式给函数参数传值。
- 以值方式返回局部对象。

> 即：旧对象初始化新对象。
>
> 以值传递返回局部对象在现代编译器中通常会触发返回值优化（RVO / NRVO），可能看不到拷贝构造的调用。

**示例：**

```cpp
#include <iostream>

using namespace std;

class Person {
public:
    Person() {
        cout << "无参构造函数!" << endl;
        mAge = 0;
    }
    Person(int age) {
        cout << "有参构造函数!" << endl;
        mAge = age;
    }
    Person(const Person &p) {
        cout << "拷贝构造函数!" << endl;
        mAge = p.mAge;
    }

    ~Person() { cout << "析构函数!" << endl; }

public:
    int mAge;
};

void test01() {

    Person man(100);
    Person newman(man);
    Person newman2 = man;

    // Person newman3;
    // newman3 = man; // 不是调用拷贝构造函数，而是赋值操作
}

void doWork(Person p1) {}
void test02() {
    Person p;
    doWork(p);
}

Person doWork2() {
    Person p1;
    cout << (int *)&p1 << endl;
    return p1;
}

void test03() {
    Person p = doWork2();
    cout << (int *)&p << endl;
}

int main() {

    test01();
    test02();
    test03();

    return 0;
}
```

输出结果：

![](assets/img-002.png)

### C++ 默认增加的特殊成员函数

默认情况下，若用户未显式声明任何特殊成员函数，C++ 编译器会在需要时自动生成以下函数（C++98 为前 4 个，C++11 起新增移动操作共 6 个）：

1. 默认构造函数
2. 默认析构函数
3. 默认拷贝构造函数（对非静态成员逐个拷贝）
4. 默认拷贝赋值运算符（`operator=`，对非静态成员逐个赋值）
5. 默认移动构造函数（C++11 起，未显式声明拷贝/移动操作和析构函数时生成）
6. 默认移动赋值运算符（C++11 起，未显式声明拷贝/移动操作和析构函数时生成）

构造函数生成规则如下：

- 如果用户定义了有参构造函数，C++ 不再提供默认无参构造函数，但仍会提供默认拷贝构造函数。
- 如果用户定义了拷贝构造函数，C++ 不会再提供默认无参构造函数，也不会自动生成默认移动操作。

### 深拷贝与浅拷贝

浅拷贝：简单的逐成员赋值拷贝操作。

深拷贝：在堆区重新申请空间，进行独立数据的拷贝操作。

**示例：**

```cpp
#include <iostream>

using namespace std;

class Person {
public:
    Person() : m_age(0), m_height(nullptr) { cout << "无参构造函数!" << endl; }

    Person(int age, int height) {

        cout << "有参构造函数!" << endl;

        m_age = age;
        m_height = new int(height);
    }

    Person(const Person &p) {
        cout << "拷贝构造函数!" << endl;
        m_age = p.m_age;
        m_height = p.m_height ? new int(*p.m_height) : nullptr;
    }

    ~Person() {
        cout << "析构函数!" << endl;
        if (m_height != nullptr) {
            delete m_height;
            m_height = nullptr;
        }
    }

public:
    int m_age;
    int *m_height;
};

int main() {

    Person p1(18, 180);

    Person p2(p1);

    cout << "p1的年龄： " << p1.m_age << " 身高： " << *p1.m_height << endl;

    cout << "p2的年龄： " << p2.m_age << " 身高： " << *p2.m_height << endl;

    return 0;
}
```

输出结果：

![](assets/img-003.png)

> 如果属性有在堆区开辟的，一定要在默认构造函数中将指针初始化为 `nullptr`（避免析构时对野指针执行 `delete` 引发未定义行为），并自己提供深拷贝版本的拷贝构造函数和拷贝赋值运算符（遵循「三/五法则」），防止浅拷贝带来的双重释放问题。

### 初始化列表

**语法：**

```cpp
构造函数() : 属性1(值1), 属性2(值2)... {}
```

> 注意：
>
> 1. 初始化列表在进入构造函数体之前直接初始化成员，初始化顺序由成员变量在类中的**声明顺序**决定，而不是初始化列表中的书写顺序。
> 2. 在构造函数体内赋值则是先默认初始化成员，再执行赋值操作。

**示例：**

```cpp
#include <iostream>

using namespace std;

class Person {
public:
    Person(int a, int b, int c) : m_A(a), m_B(b), m_C(c) {}

    void PrintPerson() {
        cout << "mA:" << m_A << endl;
        cout << "mB:" << m_B << endl;
        cout << "mC:" << m_C << endl;
    }

private:
    int m_A;
    int m_B;
    int m_C;
};

int main() {

    Person p(1, 2, 3);
    p.PrintPerson();

    return 0;
}
```

输出结果：

![](assets/img-004.png)

### 类对象作为类成员

> - 类中有成员对象时，构造顺序是先构造成员对象，再构造外层对象。
> - 析构顺序与构造顺序相反：先析构外层对象，再析构成员对象。

**示例：**

```cpp
#include <iostream>
#include <string>

using namespace std;

class Phone {
public:
    Phone(string name) {
        m_PhoneName = name;
        cout << "Phone构造" << endl;
    }

    ~Phone() { cout << "Phone析构" << endl; }

    string m_PhoneName;
};

class Person {
public:
    Person(string name, string pName) : m_Name(name), m_Phone(pName) {
        cout << "Person构造" << endl;
    }

    ~Person() { cout << "Person析构" << endl; }

    void playGame() {
        cout << m_Name << " 使用" << m_Phone.m_PhoneName << " 牌手机! " << endl;
    }

    string m_Name;
    Phone m_Phone;
};

int main() {

    Person p("张三", "苹果X");
    p.playGame();

    return 0;
}
```

输出结果：

![](assets/img-005.png)

### 静态成员

静态成员就是在成员变量和成员函数前加上关键字 `static`。

静态成员分为：

- 静态成员变量
  - 所有对象共享同一份数据
  - 在编译阶段分配内存
  - 类内声明，类外初始化（C++17 起也可使用 `inline static` 在类内直接定义并初始化）
- 静态成员函数
  - 所有对象共享同一个函数
  - 静态成员函数只能访问静态成员变量（没有 `this` 指针）

**示例 1**：静态成员变量

```cpp
#include <iostream>

using namespace std;

class Person {
public:
    static int m_A;

private:
    static int m_B;
};

int Person::m_A = 10;
int Person::m_B = 10;

int main() {

    // 1、通过对象
    Person p1;
    p1.m_A = 100;
    cout << "p1.m_A = " << p1.m_A << endl;

    Person p2;
    p2.m_A = 200;
    cout << "p1.m_A = " << p1.m_A << endl; // 共享同一份数据
    cout << "p2.m_A = " << p2.m_A << endl;

    // 2、通过类名
    cout << "m_A = " << Person::m_A << endl;
    // cout << "m_B = " << Person::m_B << endl; // 私有权限访问不到

    return 0;
}
```

输出结果：

![](assets/img-006.png)

**示例 2**：静态成员函数

```cpp
#include <iostream>

using namespace std;

class Person {

public:
    // 静态成员函数特点：
    // 1 程序共享一个函数
    // 2 静态成员函数只能访问静态成员变量

    static void func() {
        cout << "func调用" << endl;
        m_A = 100;
        // m_B = 100; // 错误，不可以访问非静态成员变量
    }

    static int m_A; // 静态成员变量
    int m_B;

private:
    // 静态成员函数也是有访问权限的
    static void func2() { cout << "func2调用" << endl; }
};

int Person::m_A = 10;

int main() {

    // 静态成员函数两种访问方式

    // 1、通过对象
    Person p1;
    p1.func();

    // 2、通过类名
    Person::func();

    // Person::func2(); // 私有权限访问不到

    return 0;
}
```

输出结果：

![](assets/img-007.png)

### `explicit`

`explicit` 修饰的构造函数不能在隐式转换中使用。

## C++ 对象模型

### 动态对象创建

使用 C 语言的 `malloc` 和 `free` 函数去动态申请和释放对象（见 @ref(c-dynamic-memory::sec-texel-post, text="动态内存申请")），不会调用构造函数和析构函数。

在 C++ 中应使用 `new` 运算符和 `delete` 运算符进行动态对象的申请和释放（现代 C++ 更推荐使用智能指针 `std::unique_ptr` / `std::shared_ptr` 管理资源）。

语法：

```cpp
类型 *p = new 构造器;
delete p;

// 数组
类型 *p = new 类型[size];
delete[] p;
```

> 不要 `delete` 万能指针（`void *`），因为编译器不知道对象类型，无法调用析构函数且属于未定义行为。

### `const` 修饰的静态成员变量

- `const` 修饰的静态成员变量只读，在内存中只有一份
- 整型或枚举类型的 `const static` 成员变量可以直接在类内初始化（若需要取地址或 ODR-used，C++17 之前仍需在类外提供定义）
- 可以通过类的作用域访问
- 可以通过对象访问
- 静态成员函数可以访问 `const` 修饰的静态成员变量

### 成员变量和成员函数分开存储

- 普通成员变量占用对象空间大小
- 静态成员变量不占用对象空间大小
- 普通成员函数不占用对象空间大小
- 静态成员函数不占用对象空间大小

> 在 C++ 中，类内的成员变量和成员函数分开存储，只有非静态成员变量才属于类的对象上。

```cpp
#include <iostream>

using namespace std;

class Person {
public:
    Person() { mA = 0; }

    int mA;

    static int mB;

    void func() { cout << "mA:" << this->mA << endl; }

    static void sfunc() {}
};

int main() {

    cout << sizeof(Person) << endl;

    return 0;
}
```

输出结果：

![](assets/img-008.png)

> 一个空类对象至少占 1 个字节，以保证每个独立对象在内存中都拥有唯一地址。

### `this` 指针

`this` 指针是一个指向当前对象自身的隐含指针。

### 空指针访问成员函数

> [!WARNING]
> **未定义行为（Undefined Behavior）警告**：根据 C++ 标准，通过空指针（`nullptr`）调用**任何非静态成员函数**都属于**未定义行为（UB）**，即便函数体内没有访问成员变量，或者像下面示例那样写了 `if (this == nullptr)` 判空也不合法！
> 之所以在未开启优化的某些编译器上「看起来能运行」，只是因为普通非虚成员函数在底层被翻译为传入 `this` 指针的普通函数调用；一旦开启编译优化（如 GCC / Clang 的 `-O2`），编译器会假定合法 C++ 程序中 `this` 永不为空，从而直接将 `if (this == nullptr)` 分支优化删除，导致程序崩溃。**工程代码中切勿依赖此写法，务必在调用成员函数前于外部判空。**

下面代码仅用于演示传统教材中常见的反例：

```cpp
#include <iostream>

using namespace std;

class Person {
public:
    void ShowClassName() { cout << "我是Person类!" << endl; }

    void ShowPerson() {
        // 警告：在 C++ 标准下，通过 nullptr 调用成员函数本身已是 UB，
        // 开启优化后编译器可能会直接删掉这里的判空！
        if (this == nullptr) {
            return;
        }
        cout << mAge << endl;
    }

public:
    int mAge;
};

int main() {

    Person *p = nullptr;
    // 以下两行均为未定义行为（UB），仅作原理反例展示，实际开发中禁止这样写！
    p->ShowClassName();
    p->ShowPerson();

    return 0;
}
```

输出结果：

![](assets/img-009.png)

### `const` 修饰成员函数

- 在非静态成员函数参数列表后面加上 `const`，称为**常成员函数**（此时隐含的 `this` 指针类型变为 `const 类名 *const`）
- 常成员函数内不可以修改普通成员变量
- 成员变量声明时加关键字 `mutable` 后，在常成员函数中依然可以修改

> 注意：函数末尾的 `const` 限定符与 `mutable` 关键字**仅适用于类的非静态成员函数与非静态成员变量**，不能用于普通非成员函数或静态成员函数（静态成员函数没有 `this` 指针）。

## 友元

友元可以让一个函数、类或者一个类的成员函数访问另外一个类的私有成员。

有 3 种友元：

- 全局函数做友元
- 类做友元
- 成员函数做友元

### 全局函数做友元

```cpp
#include <iostream>
#include <string>

using namespace std;

class Building {
    friend void goodGay(Building *building);

public:
    Building() {
        this->m_SittingRoom = "客厅";
        this->m_BedRoom = "卧室";
    }

public:
    string m_SittingRoom;

private:
    string m_BedRoom;
};

void goodGay(Building *building) {
    cout << "好基友正在访问：" << building->m_SittingRoom << endl;
    cout << "好基友正在访问：" << building->m_BedRoom << endl;
}

int main() {

    Building b;
    goodGay(&b);

    return 0;
}
```

输出结果：

![](assets/img-010.png)

### 类做友元

```cpp
#include <iostream>
#include <string>

using namespace std;

class Building;

class goodGay {
public:
    goodGay();
    void visit();

private:
    Building *building;
};

class Building {

    friend class goodGay;

public:
    Building();

public:
    string m_SittingRoom;

private:
    string m_BedRoom;
};

Building::Building() {
    this->m_SittingRoom = "客厅";
    this->m_BedRoom = "卧室";
}

goodGay::goodGay() { building = new Building; }

void goodGay::visit() {
    cout << "好基友正在访问：" << building->m_SittingRoom << endl;
    cout << "好基友正在访问：" << building->m_BedRoom << endl;
}

int main() {

    goodGay gg;
    gg.visit();

    return 0;
}
```

输出结果：

![](assets/img-011.png)

### 成员函数做友元

```cpp
#include <iostream>
#include <string>

using namespace std;

class Building;

class goodGay {
public:
    goodGay();
    void visit();
    void visit2();

private:
    Building *building;
};

class Building {
    friend void goodGay::visit();

public:
    Building();

public:
    string m_SittingRoom;
private:
    string m_BedRoom;
};

Building::Building() {
    this->m_SittingRoom = "客厅";
    this->m_BedRoom = "卧室";
}

goodGay::goodGay() { building = new Building; }

void goodGay::visit() {
    cout << "好基友正在访问" << building->m_SittingRoom << endl;
    cout << "好基友正在访问" << building->m_BedRoom << endl;
}

void goodGay::visit2() {
    cout << "好基友正在访问" << building->m_SittingRoom << endl;
}

int main() {

    goodGay gg;
    gg.visit();

    return 0;
}
```

输出结果：

![](assets/img-012.png)

## 继承

通过继承机制可以利用已有的数据类型来定义新的数据类型，新的类不仅拥有旧类的成员，还拥有新定义的成员。

一个 B 类继承于 A 类，或称从类 A 派生类 B。这样的话，类 A 称为基类，类 B 称为派生类。

派生类中的成员包含两大部分：一类是从基类继承过来的，一类是自己增加的成员。从基类继承过来的表现其共性，而新增的成员体现了其个性。

### 继承的语法

```cpp
class 派生类 : 继承方式 基类 {}
```

**C++ 中的成员权限和继承方式：**

|     继承方式     | 基类的 `public` 成员  | 基类的 `protected` 成员 | 基类的 `private` 成员 |
| :--------------: | :-------------------: | :---------------------: | :-------------------: |
|  `public` 继承   |  仍为 `public` 成员   |  仍为 `protected` 成员  |        不可见         |
| `protected` 继承 | 变为 `protected` 成员 |  变为 `protected` 成员  |        不可见         |
|  `private` 继承  |  变为 `private` 成员  |   变为 `private` 成员   |        不可见         |

示例：

```cpp
#include <iostream>

using namespace std;

class Animal {
public:
    int age;

    void print() { cout << age << endl; }
};

class Dog : public Animal {
public:
    int tail_len;
};

int main() {
    Dog d;
    return 0;
}
```

### 继承中的对象模型

在 C++ 编译器的内部可以理解为结构体，子类是由父类成员叠加子类新成员而成。

```cpp
#include <iostream>

using namespace std;

class Aclass {
public:
    int mA;
    int mB;
};

class Bclass : public Aclass {
public:
    int mC;
};

class Cclass : public Bclass {
public:
    int mD;
};

int main() {

    cout << "A size:" << sizeof(Aclass) << endl; // 8
    cout << "B size:" << sizeof(Bclass) << endl; // 12
    cout << "C size:" << sizeof(Cclass) << endl; // 16

    return 0;
}
```

输出结果：

![](assets/img-013.png)

### 非自动继承的函数

子类不会自动继承父类的构造函数、析构函数和 `operator=` 函数（C++11 起可通过 `using Base::Base;` 显式继承基类构造函数）。

### 继承中构造和析构顺序

子类对象在创建时会首先调用父类的构造函数，父类构造函数执行完毕后，才会调用子类的构造函数。

当父类构造函数有参数时，需要在子类初始化列表中显式调用父类构造函数。

析构函数调用顺序和构造函数相反。

示例：

```cpp
#include <iostream>

using namespace std;

class Base {
public:
    Base() { cout << "Base构造函数!" << endl; }
    ~Base() { cout << "Base析构函数!" << endl; }
};

class Son : public Base {
public:
    Son() { cout << "Son构造函数!" << endl; }
    ~Son() { cout << "Son析构函数!" << endl; }
};

int main() {

    Son s;

    return 0;
}
```

输出结果：

![](assets/img-014.png)

### 继承同名成员处理方式

如果子类和父类有同名的成员变量和成员函数，继承时，父类的成员变量和成员函数会被隐藏：

- 访问子类同名成员，直接访问即可
- 访问父类同名成员，需要加作用域

示例：

```cpp
#include <iostream>

using namespace std;

class Base {
public:
    Base() { m_A = 100; }

    void func() { cout << "Base - func()调用" << endl; }

    void func(int a) { cout << "Base - func(int a)调用" << endl; }

public:
    int m_A;
};

class Son : public Base {
public:
    Son() { m_A = 200; }

    void func() { cout << "Son - func()调用" << endl; }

public:
    int m_A;
};

int main() {

    Son s;

    cout << "Son下的m_A = " << s.m_A << endl;
    cout << "Base下的m_A = " << s.Base::m_A << endl;

    s.func();
    s.Base::func();
    s.Base::func(10);

    return 0;
}
```

输出结果：

![](assets/img-015.png)

### 继承同名静态成员处理方式

继承时，子类和父类有同名的静态成员函数或静态成员变量，父类中的静态成员函数或静态成员变量会被隐藏：

- 访问子类同名成员，直接访问即可
- 访问父类同名成员，需要加作用域

示例：

```cpp
#include <iostream>

using namespace std;

class Base {
public:
    static void func() { cout << "Base - static void func()" << endl; }
    static void func(int a) {
        cout << "Base - static void func(int a)" << endl;
    }

    static int m_A;
};

int Base::m_A = 100;

class Son : public Base {
public:
    static void func() { cout << "Son - static void func()" << endl; }
    static int m_A;
};

int Son::m_A = 200;

int main() {

    cout << "通过对象访问：" << endl;
    Son s;
    s.func();
    s.Base::func();

    cout << "通过类名访问：" << endl;
    Son::func();
    Son::Base::func();

    Son::Base::func(100);

    return 0;
}
```

输出结果：

![](assets/img-016.png)

### 多继承

C++ 允许**一个类继承多个类**。

语法：

```cpp
class 子类 : 继承方式 父类1, 继承方式 父类2...
```

多继承可能会引发父类中有同名成员出现，需要加作用域区分。

> 实际开发中不建议使用多继承（多用于纯接口继承）。

示例：

```cpp
#include <iostream>

using namespace std;

class Base1 {
public:
    Base1() { m_A = 100; }

public:
    int m_A;
};

class Base2 {
public:
    Base2() { m_A = 200; }

public:
    int m_A;
};

class Son : public Base2, public Base1 {
public:
    Son() {
        m_C = 300;
        m_D = 400;
    }

public:
    int m_C;
    int m_D;
};

void test01() {}

int main() {

    Son s;
    cout << "sizeof Son = " << sizeof(s) << endl;
    cout << s.Base1::m_A << endl;
    cout << s.Base2::m_A << endl;

    return 0;
}
```

输出结果：

![](assets/img-017.png)

### 菱形继承

菱形继承：两个派生类继承同一个基类，又有某个类同时继承这两个派生类，这种继承被称为菱形继承，或者钻石继承。

示例：

```cpp
#include <iostream>

using namespace std;

class Animal {
public:
    int m_Age;
};

class Sheep : virtual public Animal {};
class Tuo : virtual public Animal {};

class SheepTuo : public Sheep, public Tuo {};

int main() {

    SheepTuo st;
    st.Sheep::m_Age = 100;
    st.Tuo::m_Age = 200;

    cout << "st.Sheep::m_Age = " << st.Sheep::m_Age << endl;
    cout << "st.Tuo::m_Age = " << st.Tuo::m_Age << endl;
    cout << "st.m_Age = " << st.m_Age << endl;

    return 0;
}
```

输出结果：

![](assets/img-018.png)

**虚继承的实现原理：**

![](assets/img-019.png)

## 多态

### 多态的基本概念

多态分为两类：

- 静态多态：函数重载、运算符重载（见 @ref(cpp-operator-overloading::sec-texel-post, text="运算符重载")）与模板（见 @ref(cpp-template::sec-texel-post, text="Template")）属于静态多态
- 动态多态：派生类和虚函数实现运行时多态

静态多态和动态多态区别：

- 静态多态的函数地址早绑定：编译阶段确定函数地址
- 动态多态的函数地址晚绑定：运行阶段通过虚函数表动态派发

多态满足条件：

- 有继承关系
- 子类重写父类中的虚函数

多态使用条件：

- 父类指针或引用指向子类对象

重写：子类中定义与父类虚函数函数名、参数列表、常量性完全一致（返回值相同或协变）的函数，称为重写（现代 C++ 建议显式标注 `override`）。

### 纯虚函数和抽象类

在多态中，通常父类中虚函数的实现是毫无意义的，主要都是调用子类重写的内容，因此可以将虚函数改为**纯虚函数**。

纯虚函数语法：

```cpp
virtual 返回值类型 函数名(参数列表) = 0;
```

当类中有了纯虚函数，这个类也称为抽象类。

**抽象类特点**：

- 无法实例化对象。
- 子类必须重写抽象类中的纯虚函数，否则也属于抽象类。

### 虚析构和纯虚析构

多态使用时，如果子类中有属性开辟到堆区，那么通过父类指针释放子类对象时无法调用到子类的析构代码。

解决方式：将父类中的析构函数改为**虚析构**或者**纯虚析构**。

虚析构和纯虚析构共性：

- 可以解决父类指针释放子类对象的问题
- 都需要有具体的函数实现（纯虚析构必须在类外提供函数体定义）

虚析构和纯虚析构区别：

- 如果是纯虚析构，该类属于抽象类，无法实例化对象

虚析构语法：

```cpp
virtual ~类名() {}
```

> 1. 虚析构或纯虚析构用来解决通过父类指针释放子类对象的问题。
> 2. 如果基类不打算被多态删除，可以不写为虚析构；一旦类用于多态继承，基类析构函数应声明为 `public virtual`（或 `protected` 非虚）。
> 3. 拥有纯虚析构函数的类也属于抽象类。

## 延伸阅读

- 下一篇：@ref(cpp-operator-overloading::sec-texel-post, text="运算符重载")
- 泛型与编译期静态多态（CRTP）：@ref(cpp-template::sec-texel-post, text="Template")、@ref(cpp-template-metaprogramming::sec-texel-post, text="C++ 模板元编程基础")
- 标准库容器与并发编程：@ref(cpp-stl::sec-texel-post, text="STL")、@ref(cpp-concurrency::sec-texel-post, text="C++ 并发编程（从 C++11 到 C++17）")
- 工程实战路线：@ref(notes::ch-notes-unreal-learning-path, text="Unreal Engine 学习路径")
