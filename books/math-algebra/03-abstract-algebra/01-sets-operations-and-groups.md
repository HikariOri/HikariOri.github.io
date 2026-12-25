---
id: ch-alg-groups-basics
title: "集合、二元运算与群论基础"
---

# 集合、二元运算与群论基础

抽象代数（Abstract Algebra）是现代数学的核心分支之一，其研究对象并非局限于具体的数值计算或多项式方程，而是从各种具体数学对象中抽离出共同的运算公理，系统考察代数结构（Algebraic Structure）本身的内在规律以及不同结构之间的保持运算的映射[@dummit-foote; @artin-algebra]。从整数的加减乘除、三维空间中的刚体旋转、矩阵乘法、多项式运算，到现代公钥密码学中的椭圆曲线点群、有限域、数字签名与零知识证明，本质上均可在统一的群、环、域与双线性映射框架下加以刻画[@katz-lindell; @boneh-shoup]。本章从集合与二元运算的基本公理出发，依次建立原群、半群、幺半群、群与阿贝尔群的层次体系，并结合整数模运算与同余理论深入剖析循环群的结构性质。

## 抽象代数体系、集合与二元运算 {#sec-alg-sets-ops}

### 抽象代数的核心脉络

贯穿整部抽象代数理论的主线可浓缩为三个关键词：结构（Structure）、映射（Mapping）与构造（Construction）。群、环、域与向量空间通过公理刻画不同的代数结构；群同态、环同态、线性映射与双线性映射揭示结构之间的联系与不变性；子群、商群、商环、有限扩张域与张量积则提供由已知结构生成新结构的系统方法。@ref(tab-alg-core-terms) 按由浅入深的逻辑顺序汇总了本篇将依次展开的核心概念。

::: table {#tab-alg-core-terms caption="抽象代数核心概念体系"}
| **英文术语** | **中文名称** | **核心研究内容** |
| --- | --- | --- |
| Set | 集合 | 确定且互异的元素构成的整体 |
| Binary Operation | 二元运算 | 将集合中两个有序元素结合为新元素的规则 |
| Semigroup | 半群 | 配备满足结合律的二元运算的集合 |
| Monoid | 幺半群 | 存在单位元的半群 |
| Group | 群 | 每个元素均存在逆元的幺半群 |
| Subgroup | 子群 | 群内部对同一运算封闭并成群的子集 |
| Cyclic Group | 循环群 | 可由单个生成元反复运算生成的群 |
| Abelian Group | 阿贝尔群 | 群运算满足交换律的交换群 |
| Group Homomorphism | 群同态 | 保持群运算结构的群间映射 |
| Normal Subgroup | 正规子群 | 左右陪集一致、可用于构造商群的子群 |
| Quotient Group | 商群 | 按正规子群的陪集划分构成的新群 |
| Ring | 环 | 同时具备加法与乘法且满足分配律的结构 |
| Ideal | 理想 | 具有乘法吸收性、用于构造商环的加法子群 |
| Polynomial Ring | 多项式环 | 以环中元素为系数的形式多项式构成的环 |
| Quotient Ring | 商环 | 环按理想划分同余类而形成的新环 |
| Field | 域 | 非零元素均可作除法（求乘法逆元）的交换环 |
| Finite Field | 有限域 | 元素个数有限（必为素数幂）的域 |
| Field Extension | 域扩张 | 在基域上扩充元素得到的更大域 |
| Vector Space | 向量空间 | 定义在一般域上的线性代数结构 |
| Bilinear Map | 双线性映射 | 固定任一变元后对另一变元呈线性的二元映射 |
| Bilinear Pairing | 双线性配对 | 密码学中连接源群与目标群的双线性非退化映射 |
:::

### 基础数系与二元运算

集合论的基本记号与运算已在 @ref(math-foundations::part-sets, text="《数学基础》集合论") 系统建立[@halmos-naive-set-theory]。本篇沿用全书统一的数系记号，即自然数集 $\NN = \left\{0, 1, 2, \dots\right\}$、正整数集 $\NN^+ = \left\{1, 2, 3, \dots\right\}$、整数集 $\ZZ$、有理数集 $\QQ$、实数集 $\RR$ 与复数集 $\CC$，它们构成严格递增的包含链

$$
\NN \subseteq \ZZ \subseteq \QQ \subseteq \RR \subseteq \CC.
$$ {#eq-alg-number-chain}

此外，抽象代数与密码学中最常使用的两类有限集合分别是模 $n$ 剩余类集合 $\ZZ_n = \left\{0, 1, \dots, n - 1\right\}$（以最小非负整数作为代表元）以及含 $q$ 个元素的有限域 $\FF_q$（如 $\FF_5$）。

要赋予一个纯粹的集合以代数结构，首先需要在集合上引入运算规则。

::: definition {#def-alg-binary-op title="二元运算"}
设 $S$ 为非空集合。从笛卡尔积 $S \times S$ 到 $S$ 的任意映射

$$
* \colon S \times S \to S, \qquad \left(a, b\right) \mapsto a * b
$$ {#eq-alg-binary-op}

  称为集合 $S$ 上的一个二元运算（Binary Operation）。
:::

需要强调的是，符号 $*$ 仅代表抽象的运算规则，而不必理解为普通数的乘法。@ref(tab-alg-binary-op-examples) 列举了不同数学与工程领域中的典型二元运算，表明抽象代数中的元素既可以是数，也可以是矩阵、逻辑值、空间变换或代数曲线上的点。

::: table {#tab-alg-binary-op-examples caption="常见数学对象上的二元运算实例"}
| **承载集合** | **二元运算** | **运算示例** |
| --- | --- | --- |
| 整数集 $\ZZ$ | 整数加法 | $2 + 3 = 5$ |
| 整数集 $\ZZ$ | 整数乘法 | $2 \times 3 = 6$ |
| $n$ 阶实方阵 $M_n\left(\RR\right)$ | 矩阵乘法 | $\mathbf{A}\mathbf{B} = \mathbf{C}$ |
| 布尔集合 $\left\{0, 1\right\}$ | 按位异或（XOR） | $1 \oplus 1 = 0$ |
| 三维空间旋转集合 | 旋转复合 | $\mathbf{R}_1 \mathbf{R}_2 = \mathbf{R}_3$ |
| 椭圆曲线点集 $E\left(F\right)$ | 曲线点加法 | $P + Q = R$ |
:::

### 二元运算的五项基本性质

围绕二元运算 $* \colon S \times S \to S$，下列五项性质是划分一切代数结构的基本尺度：

1. 封闭性（Closure）：对任意 $a, b \in S$，均有 $a * b \in S$。严格而言，封闭性已蕴含在映射 $* \colon S \times S \to S$ 的定义之中；例如整数加法满足封闭性，但整数除法不满足封闭性，因为 $1 \div 2 = 1/2 \notin \ZZ$。
2. 结合律（Associativity）：对任意 $a, b, c \in S$，均有 $\left(a * b\right) * c = a * \left(b * c\right)$。结合律允许在不改变元素先后顺序的前提下自由调整括号位置，从而使多重连乘 $a_1 * a_2 * \dots * a_k$ 良定义。
3. 交换律（Commutativity）：对任意 $a, b \in S$，均有 $a * b = b * a$。结合律与交换律是彼此独立的性质：例如整数加法同时满足二者，而矩阵乘法满足结合律却一般不满足交换律（$\mathbf{A}\mathbf{B} \neq \mathbf{B}\mathbf{A}$）。
4. 单位元（Identity Element）：存在元素 $e \in S$，使得对任意 $a \in S$ 均有 $e * a = a * e = a$。不同结构中的单位元形式各异，@ref(tab-alg-identity-examples) 给出了若干典型例子。
5. 逆元（Inverse Element）：在存在单位元 $e$ 的前提下，若对给定 $a \in S$ 存在 $a^{-1} \in S$ 使得 $a * a^{-1} = a^{-1} * a = e$，则称 $a^{-1}$ 为 $a$ 的逆元。例如在整数加法中 $3$ 的逆元为 $-3$，在非零实数乘法中 $3$ 的逆元为 $1/3$，在可逆矩阵乘法中 $\mathbf{A}$ 的逆元为逆矩阵 $\mathbf{A}^{-1}$。

::: table {#tab-alg-identity-examples caption="常见二元运算对应的单位元"}
| **二元运算** | **单位元** |
| --- | --- |
| 数的加法 | $0$ |
| 数的乘法 | $1$ |
| 矩阵乘法 | 单位矩阵 $\mathbf{I}$ |
| 三维旋转复合 | 恒等变换（不旋转） |
| 椭圆曲线点加法 | 无穷远点 $\mathcal{O}$ |
:::

## 从原群到阿贝尔群 {#sec-alg-group-axioms}

### 代数结构的公理层级

通过向配备单个二元运算的集合逐步施加上述公理，便自然形成从原群到阿贝尔群的公理层级，如@ref(tab-alg-group-hierarchy) 所示。

::: table {#tab-alg-group-hierarchy caption="单二元运算代数结构的公理层级（“不要求”指公理不强制要求，并非必然不成立）"}
| **代数结构** | **封闭性** | **结合律** | **单位元** | **逆元** | **交换律** |
| --- | --- | --- | --- | --- | --- |
| 原群（Magma） | 是 | 不要求 | 不要求 | 不要求 | 不要求 |
| 半群（Semigroup） | 是 | 是 | 不要求 | 不要求 | 不要求 |
| 幺半群（Monoid） | 是 | 是 | 是 | 不要求 | 不要求 |
| 群（Group） | 是 | 是 | 是 | 是 | 不要求 |
| 阿贝尔群（Abelian Group） | 是 | 是 | 是 | 是 | 是 |
:::

::: definition {#def-alg-group title="群与阿贝尔群"}
设 $G$ 为非空集合，$* \colon G \times G \to G$ 为 $G$ 上的二元运算。若有序对 $\left(G, *\right)$ 满足下列四条公理，则称 $\left(G, *\right)$ 为一个群（Group）：

1. 封闭性：对任意 $a, b \in G$，有 $a * b \in G$；
2. 结合律：对任意 $a, b, c \in G$，有 $\left(a * b\right) * c = a * \left(b * c\right)$；
3. 单位元存在性：存在 $e \in G$，使得对任意 $a \in G$，有 $e * a = a * e = a$；
4. 逆元存在性：对任意 $a \in G$，存在 $a^{-1} \in G$，使得 $a * a^{-1} = a^{-1} * a = e$。

  若群 $\left(G, *\right)$ 进一步满足交换律（即对任意 $a, b \in G$ 有 $a * b = b * a$），则称其为阿贝尔群（Abelian Group）或交换群（Commutative Group）。
:::

在不致混淆时，通常简记 $a * b$ 为 $ab$（称为乘法记号）；当所研究的群为阿贝尔群且语境明确时，也常将运算记作 $+$、单位元记作 $0$、逆元记作 $-a$（称为加法记号）。需要留意，群的单位元记作斜体 $e$，以便与自然对数底 $\mathrm{e}$ 相区分。

::: proposition {#prop-alg-group-basic title="群的基本运算性质"}
设 $G$ 为一个群，则以下性质成立：

1. 群的单位元唯一；
2. 对任意 $a \in G$，其逆元 $a^{-1}$ 唯一，且 $\left(a^{-1}\right)^{-1} = a$；
3. 对任意 $a, b \in G$，乘积的逆元满足穿脱律 $\left(ab\right)^{-1} = b^{-1} a^{-1}$；
4. 左右消去律成立：若 $ab = ac$，则 $b = c$；若 $ba = ca$，则 $b = c$。
:::

::: proof
若 $e_1, e_2$ 均为 $G$ 的单位元，则 $e_1 = e_1 e_2 = e_2$，证得单位元唯一。若 $b, c \in G$ 均满足 $ab = ba = e$ 与 $ac = ca = e$，则由结合律得 $b = be = b\left(ac\right) = \left(ba\right)c = ec = c$，故逆元唯一；由 $a^{-1} a = a a^{-1} = e$ 直接得 $\left(a^{-1}\right)^{-1} = a$。进一步计算得

$$
\left(ab\right)\left(b^{-1} a^{-1}\right) = a\left(b b^{-1}\right)a^{-1} = a e a^{-1} = a a^{-1} = e,
$$ {numbered=false}

  同理 $\left(b^{-1} a^{-1}\right)\left(ab\right) = e$，由逆元唯一性即得 $\left(ab\right)^{-1} = b^{-1} a^{-1}$。最后，若 $ab = ac$，两边同时左乘 $a^{-1}$ 得 $b = eb = \left(a^{-1}a\right)b = a^{-1}\left(ab\right) = a^{-1}\left(ac\right) = \left(a^{-1}a\right)c = c$；右消去律同理右乘 $a^{-1}$ 可证。
:::

### 群的典型实例与几何意义

::: example {#exa-alg-z-and-so3 title="整数加法群与三维旋转群"}
考察整数集在普通加法下构成的结构 $\left(\ZZ, +\right)$：两整数之和仍为整数，加法满足结合律与交换律，单位元为 $0$，且任一整数 $a$ 具有加法逆元 $-a$，故 $\left(\ZZ, +\right)$ 为阿贝尔群。相反，$\left(\ZZ, \times\right)$ 虽为交换幺半群（单位元为 $1$），却不是群，因为 $0$ 无乘法逆元，且如 $2$ 的乘法逆元 $1/2$ 不属于 $\ZZ$。

  在计算机图形学、机器人学与刚体力学中，三维空间的全部定向保持旋转构成特殊正交群

$$
\mathrm{SO}\left(3\right) = \left\{\mathbf{R} \in \RR^{3 \times 3} \mid \mathbf{R}^{\mathsf{T}}\mathbf{R} = \mathbf{I},\, \det\mathbf{R} = 1\right\},
$$ {#eq-alg-so3}

  其群运算为矩阵乘法，单位元为单位矩阵 $\mathbf{I}$，逆元为转置矩阵 $\mathbf{R}^{-1} = \mathbf{R}^{\mathsf{T}}$。若进一步将三维旋转与空间平移结合，则构成刚体变换的特殊欧氏群 $\mathrm{SE}\left(3\right)$。由于三维空间中绕不同轴的旋转先后顺序会影响最终姿态，$\mathrm{SO}\left(3\right)$ 与 $\mathrm{SE}\left(3\right)$ 均为典型的非阿贝尔群。
:::

::: definition {#def-alg-order title="群的阶与元素的阶"}
群 $G$ 中所含元素的个数称为群的阶（Order），记作 $\left\lvert G \right\rvert$。若 $\left\lvert G \right\rvert < \infty$，称 $G$ 为有限群（Finite Group）；否则称为无限群（Infinite Group）。

  对群元素 $g \in G$，定义其阶（Order of an Element）为使 $g$ 的正整数次幂等于单位元的最小正整数（乘法记号下）：

$$
\ord\left(g\right) \coloneqq \min\left\{n \in \NN^+ \mid g^n = e\right\}.
$$ {#eq-alg-elem-order}

  若不存在这样的正整数 $n$，则称 $g$ 为无限阶元素，记作 $\ord\left(g\right) = \infty$。在加法记号下，@ref(eq-alg-elem-order)中的 $g^n = e$ 相应改写为 $n g = 0$。
:::

在有限群中，任一元素 $g$ 的所有正整数幂 $g, g^2, g^3, \dots$ 必出现重复；由鸽巢原理存在正整数 $i < j$ 使 $g^i = g^j$，消去后得 $g^{j-i} = e$，故有限群的每个元素皆具有有限阶。@ref(tab-alg-abelian-examples) 对比了若干常见群的交换性。

::: table {#tab-alg-abelian-examples caption="常见群的阿贝尔性对照"}
| **群结构** | **是否为阿贝尔群** |
| --- | --- |
| 整数加法群 $\left(\ZZ, +\right)$、实数加法群 $\left(\RR, +\right)$ | 是 |
| 非零实数乘法群 $\left(\RR^\times, \times\right)$ | 是 |
| 模 $n$ 加法群 $\left(\ZZ_n, +\right)$ 与一切循环群 | 是 |
| 椭圆曲线点加法群 $\left(E\left(F\right), +\right)$ | 是 |
| 二维旋转群 $\mathrm{SO}\left(2\right)$ | 是 |
| 三维旋转群 $\mathrm{SO}\left(3\right)$ | 否 |
| 一般线性群 $\mathrm{GL}\left(n, \RR\right)$（$n \geq 2$） | 否 |
:::

## 模运算、同余理论与循环群 {#sec-alg-modular-cyclic}

### 模同余、欧几里得算法与数论定理

模运算是有限群、有限域与公钥密码学最直接的算术引擎。固定正整数 $n \in \NN^+$，称整数 $a, b \in \ZZ$ 模 $n$ 同余（Congruent Modulo $n$），记作

$$
a \equiv b \pmod{n},
$$ {#eq-alg-congruence}

当且仅当 $n \mid \left(a - b\right)$（即存在 $k \in \ZZ$ 使 $a - b = k n$）。例如 $7 \bmod 5 = 2$，且 $17 \equiv 2 \pmod{5}$。模 $n$ 同余关系是 $\ZZ$ 上的等价关系（参见 @ref(math-foundations::part-sets, text="《数学基础》集合论")），它将整数集划分为 $n$ 个等价类（称为模 $n$ 剩余类），记作 $\ZZ_n = \left\{\left[0\right], \left[1\right], \dots, \left[n - 1\right]\right\}$，在不致混淆时亦直接以代表元写作 $\ZZ_n = \left\{0, 1, \dots, n - 1\right\}$。

若 $a \equiv b \pmod{n}$ 且 $c \equiv d \pmod{n}$，则由 $\left(a + c\right) - \left(b + d\right) = \left(a - b\right) + \left(c - d\right)$ 与 $ac - bd = a\left(c - d\right) + d\left(a - b\right)$ 立得

$$
a + c \equiv b + d \pmod{n}, \qquad ac \equiv bd \pmod{n}, \qquad a^k \equiv b^k \pmod{n} \quad \left(\forall k \in \NN^+\right),
$$ {#eq-alg-cong-compat}

这确保了模加法与模乘法不依赖于剩余类代表元的选取，因而是良定义的（Well-defined）。以 $n = 5$ 为例，$\left(\ZZ_5, +\right)$ 构成 $5$ 阶阿贝尔群，其完整运算表（凯莱表，Cayley Table）列于@ref(tab-alg-z5-add)，其中 $2 + 3 \equiv 0 \pmod{5}$ 表明 $2$ 与 $3$ 互为加法逆元。

::: table {#tab-alg-z5-add caption="模 $5$ 加法群 $\\left(\\ZZ_5, +\\right)$ 的运算表"}
| $+$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $1$ | $1$ | $2$ | $3$ | $4$ | $0$ |
| $2$ | $2$ | $3$ | $4$ | $0$ | $1$ |
| $3$ | $3$ | $4$ | $0$ | $1$ | $2$ |
| $4$ | $4$ | $0$ | $1$ | $2$ | $3$ |
:::

在模乘法下，并非所有元素皆有逆元。判定与求解模逆元的基石是欧几里得算法（Euclidean Algorithm）与贝祖等式。

::: theorem {#thm-alg-bezout title="贝祖等式与模逆元判定"}
对任意不全为零的整数 $a, b \in \ZZ$，存在整数 $x, y \in \ZZ$ 使得

$$
ax + by = \gcd\left(a, b\right).
$$ {#eq-alg-bezout}

  特别地，整数 $a$ 在模 $n$ 下存在乘法逆元（即存在 $a^{-1} \in \ZZ$ 使 $a a^{-1} \equiv 1 \pmod{n}$）当且仅当 $\gcd\left(a, n\right) = 1$。
:::

::: proof
令 $S = \left\{au + bv > 0 \mid u, v \in \ZZ\right\}$。因 $a, b$ 不全为零，$S$ 非空；由自然数的良序性，$S$ 存在最小正整数 $d = ax + by$。对 $a$ 施带余除法写作 $a = qd + r$（$0 \leq r < d$），则 $r = a\left(1 - qx\right) + b\left(-qy\right)$；若 $r > 0$ 则 $r \in S$ 且 $r < d$，与 $d$ 的最小性矛盾，故 $r = 0$，即 $d \mid a$。同理 $d \mid b$。另一方面，任意公约数 $c \mid a, c \mid b$ 必整除 $ax + by = d$，故 $d = \gcd\left(a, b\right)$。将 $b$ 取作 $n$，即知 $ax \equiv 1 \pmod{n}$ 有解当且仅当存在整数 $x, y$ 使 $ax + ny = 1$，而这等价于 $\gcd\left(a, n\right) = 1$。
:::

实际计算中，通过扩展欧几里得算法（Extended Euclidean Algorithm）反向回代辗转相除的各步余式，即可在 $O\left(\log \min\left(\left\lvert a \right\rvert, \left\lvert b \right\rvert\right)\right)$ 步内同时求得 $\gcd\left(a, b\right)$ 与贝祖系数 $\left(x, y\right)$。由此可直接确立模 $n$ 可逆剩余类构成的乘法群

$$
\ZZ_n^\times \coloneqq \left\{\left[a\right] \in \ZZ_n \mid \gcd\left(a, n\right) = 1\right\}, \qquad \left\lvert \ZZ_n^\times \right\rvert = \varphi\left(n\right),
$$ {#eq-alg-zn-units}

其中 $\varphi\left(n\right)$ 为欧拉函数（Euler's Totient Function），表示 $1$ 至 $n$ 中与 $n$ 互素的整数个数。在下一章证明拉格朗日定理（@ref(thm-alg-lagrange)）后，可立即导出两条著名的数论定理：

- 欧拉定理（Euler's Theorem）：若 $\gcd\left(a, n\right) = 1$，则 $a^{\varphi\left(n\right)} \equiv 1 \pmod{n}$；
- 费马小定理（Fermat's Little Theorem）：若 $p$ 为素数且 $p \nmid a$，则 $a^{p-1} \equiv 1 \pmod{p}$，从而 $a^{-1} \equiv a^{p-2} \pmod{p}$。

此外，联立多个互素模数的同余方程组由中国剩余定理刻画。

::: theorem {#thm-alg-crt title="中国剩余定理（Chinese Remainder Theorem）"}
设正整数 $n_1, n_2, \dots, n_k$ 两两互素，记 $N = \prod_{i=1}^k n_i$。则对任意整数 $a_1, a_2, \dots, a_k$，同余方程组

$$
x \equiv a_i \pmod{n_i}, \qquad i = 1, 2, \dots, k
$$ {#eq-alg-crt-system}

  在模 $N$ 意义下存在唯一解。具体而言，记 $N_i = N / n_i$，取 $y_i \equiv N_i^{-1} \pmod{n_i}$，则唯一解为

$$
x \equiv \sum_{i=1}^k a_i N_i y_i \pmod{N}.
$$ {#eq-alg-crt-sol}
:::

::: proof
因 $n_1, \dots, n_k$ 两两互素，有 $\gcd\left(N_i, n_i\right) = 1$，故模逆元 $y_i$ 存在。对任一 $j$，当 $i \neq j$ 时 $n_j \mid N_i$，故@ref(eq-alg-crt-sol)满足 $x \equiv a_j N_j y_j \equiv a_j \pmod{n_j}$。若 $x'$ 亦为解，则对一切 $i$ 均有 $n_i \mid \left(x - x'\right)$；再由两两互素性得 $N \mid \left(x - x'\right)$，即 $x \equiv x' \pmod{N}$。
:::

### 循环群与生成元

在所有群结构中，结构最为简洁且在现代密码学中应用最广泛的当属循环群。

::: definition {#def-alg-cyclic title="循环群与生成元"}
若群 $G$ 中存在元素 $g \in G$，使得 $G$ 的每一个元素均可表示为 $g$ 的整数次幂（加法记号下为整数倍），即

$$
G = \langle g \rangle \coloneqq \left\{g^k \mid k \in \ZZ\right\} \qquad \text{（加法记号下 } G = \left\{kg \mid k \in \ZZ\right\}\text{）},
$$ {#eq-alg-cyclic-gen}

  则称 $G$ 为循环群（Cyclic Group），称 $g$ 为 $G$ 的一个生成元（Generator）。
:::

例如在模 $6$ 加法群 $\ZZ_6 = \left\{0, 1, 2, 3, 4, 5\right\}$ 中，元素 $1$ 可通过连续相加生成全部元素，故 $\ZZ_6 = \langle 1 \rangle$；元素 $5$ 同样生成整个群；而元素 $2$ 仅生成真子群 $\langle 2 \rangle = \left\{0, 2, 4\right\}$。在现代密码学中，迪菲－赫尔曼（Diffie-Hellman）密钥交换、椭圆曲线密码学与 BLS 签名均构建在特定大素数阶循环群之上[@katz-lindell; @boneh-shoup]。

::: proposition {#prop-alg-cyclic-properties title="循环群的结构与元素阶公式"}
循环群具有以下基本性质：

**(1)** 任意循环群必为阿贝尔群；

**(2)** 设 $g \in G$ 为有限阶元素且 $\ord\left(g\right) = n$，则 $g^k = e \iff n \mid k$，且对任意整数 $m$ 有

$$
\ord\left(g^m\right) = \frac{n}{\gcd\left(n, m\right)};
$$ {#eq-alg-cyclic-order}

**(3)** 特别地，在模 $n$ 加法循环群 $\ZZ_n$ 中，$\ord\left(a\right) = n / \gcd\left(n, a\right)$，因此 $a$ 是 $\ZZ_n$ 的生成元当且仅当 $\gcd\left(n, a\right) = 1$，从而 $\ZZ_n$ 恰有 $\varphi\left(n\right)$ 个生成元。
:::

::: proof
若 $G = \langle g \rangle$，任取 $a = g^r, b = g^s \in G$，则 $ab = g^{r+s} = g^{s+r} = ba$，故 $G$ 为阿贝尔群。对第二条，设 $g^k = e$，写 $k = qn + r$（$0 \leq r < n$），则 $g^r = g^{k - qn} = e$，由 $n = \ord\left(g\right)$ 的最小性必有 $r = 0$，即 $n \mid k$。令 $d = \gcd\left(n, m\right)$，则 $\left(g^m\right)^t = e \iff n \mid mt \iff \left(n / d\right) \mid \left(m / d\right)t$；因 $\gcd\left(n / d, m / d\right) = 1$，这等价于 $\left(n / d\right) \mid t$，故最小正整数 $t$ 为 $n / d$，即@ref(eq-alg-cyclic-order)成立。第三条直接令 $G = \left(\ZZ_n, +\right)$、生成元取 $1$ 即得。
:::

::: remark
尽管所有循环群都是阿贝尔群，反之却不成立。最经典的反例是克莱因四元群（Klein Four-Group）$V_4 \cong \ZZ_2 \times \ZZ_2 = \left\{\left(0, 0\right), \left(0, 1\right), \left(1, 0\right), \left(1, 1\right)\right\}$（按分量模 $2$ 加法）：它是 $4$ 阶阿贝尔群，但每个非零元素的阶均为 $2$，不存在 $4$ 阶元素，因而无法由单个元素生成。
:::
