---
id: ch-alg-fields
title: "域、有限域、域扩张与伽罗瓦基础"
---

# 域、有限域、域扩张与伽罗瓦基础

在各种代数结构中，域（Field）是允许自由施行加、减、乘与非零除法的理想舞台。有理数域 $\QQ$、实数域 $\RR$ 与复数域 $\CC$ 支撑了古典数学分析，而元素个数有限的有限域（Finite Field，又称伽罗瓦域，Galois Field）及其扩张域则是现代编码理论、对称加密（如 AES）、椭圆曲线密码学与零知识证明的核心算术底座[@dummit-foote; @katz-lindell; @boneh-shoup]。本章系统阐明域的特征、有限域的分类与构造、域扩张与塔式定理，并引入弗罗贝尼乌斯自同构与伽罗瓦理论的基本框架。

## 域的结构与有限域基础 {#sec-alg-fields-finite}

### 域的定义与代数结构谱系

::: definition {#def-alg-field title="域（Field）"}
三元组 $\left(F, +, \cdot\right)$ 称为一个域（Field），若它满足：

1. $\left(F, +\right)$ 构成以 $0$ 为单位元的阿贝尔群；
2. $\left(F \setminus \left\{0\right\}, \cdot\right)$ 构成以 $1$ 为单位元的阿贝尔群（隐含要求 $0 \neq 1$）；
3. 乘法对加法满足分配律：$a\left(b + c\right) = ab + ac$。
:::

简言之，域就是每个非零元素都具有乘法逆元的含幺交换环。@ref(tab-alg-group-ring-field) 横向对比了群、环、域三类基本结构的公理要求，@ref(tab-alg-common-fields) 则汇总了若干常见对象是否为域的判定理由；从单运算到双运算、从一般群到有限域的完整公理层次如@ref(fig-alg-structure-hierarchy) 所示。

::: table {#tab-alg-group-ring-field caption="群、环、域的核心公理对比"}
| **结构性质** | **群（Group）** | **环（Ring）** | **域（Field）** |
| --- | --- | --- | --- |
| 二元运算数量 | $1$ | $2$ | $2$ |
| 运算封闭性与结合律 | 是 | 是 | 是 |
| 加法交换律、零元与加法逆元 | 不一定涉及 | 是 | 是 |
| 乘法单位元（本篇含幺环约定） | 不一定涉及 | 是 | 是（且 $1 \neq 0$） |
| 乘法交换律 | 不一定涉及 | 不要求 | 是 |
| 非零元素乘法逆元 | 不一定涉及 | 不要求 | 是 |
| 乘法对加法的分配律 | 不涉及 | 是 | 是 |
:::

::: table {#tab-alg-common-fields caption="常见代数结构是否为域的判定"}
| **结构** | **是否为域** | **原因说明** |
| --- | --- | --- |
| $\ZZ$ | 否 | $2$ 等非 $\pm 1$ 整数无乘法逆元 |
| $\QQ, \RR, \CC$ | 是 | 一切非零数均可求倒数 |
| $\ZZ_5, \ZZ_7$ | 是 | 模数为素数，非零剩余类均与模数互素 |
| $\ZZ_6$ | 否 | 存在非零零因子（$2 \times 3 \equiv 0 \pmod{6}$） |
| $\RR\left[x\right]$ | 否 | 非常数多项式 $x$ 无乘法逆元 |
:::

![从群、环到域与有限扩张域的公理演进关系](../assets/figures/fig-alg-structure-hierarchy.svg) {#fig-alg-structure-hierarchy caption="从群、环到域与有限扩张域的公理演进关系"}

### 域的特征

::: definition {#def-alg-characteristic title="特征（Characteristic）"}
设 $F$ 为域（或一般含幺环），记 $n \cdot 1_F \coloneqq \underbrace{1_F + \dots + 1_F}_{n\text{ 次}}$。记 $T=\left\{n\in\NN^+\mid n\cdot1_F=0_F\right\}$。若 $T$ 非空，则 $F$ 的特征是其中最小的正整数

$$
\Char\left(F\right) \coloneqq \min T.
$$ {#eq-alg-characteristic}

若不存在这样的正整数，则定义 $\Char\left(F\right) \coloneqq 0$。
:::

例如 $\Char\left(\QQ\right) = \Char\left(\RR\right) = \Char\left(\CC\right) = 0$，而在 $\FF_5$ 中 $1 + 1 + 1 + 1 + 1 = 0$，故 $\Char\left(\FF_5\right) = 5$。

::: proposition {#prop-alg-char-prime title="域的特征只能是 $0$ 或素数"}
对任意域（更一般地，任意整环）$F$，$\Char\left(F\right)$ 要么等于 $0$，要么是一个素数 $p$。
:::

::: proof
设 $\Char\left(F\right) = n > 0$。因 $1_F \neq 0_F$，有 $n \geq 2$。若 $n$ 为合数，写作 $n = rs$（$1 < r, s < n$），则由分配律得 $\left(r \cdot 1_F\right)\left(s \cdot 1_F\right) = \left(rs\right) \cdot 1_F = n \cdot 1_F = 0_F$。因 $F$ 无非零零因子，必有 $r \cdot 1_F = 0_F$ 或 $s \cdot 1_F = 0_F$，均与 $n$ 的最小性矛盾。故 $n$ 必为素数。
:::

### 有限域的结构与算术

元素个数为有限值 $q$ 的域称为有限域（Finite Field）或伽罗瓦域（Galois Field），记作 $\FF_q$ 或 $\GF\left(q\right)$。最基本的一类有限域是当 $p$ 为素数时形成的素域（Prime Field）$\FF_p = \ZZ / p\ZZ = \left\{0, 1, \dots, p - 1\right\}$，其加减乘运算均在模 $p$ 下执行，而除法通过乘以乘法逆元定义：$a / b \coloneqq a \cdot b^{-1} \bmod p$。@ref(tab-alg-f5-tables) 列出了 $\FF_5$ 的完整加法表与乘法表。例如在 $\FF_5$ 中，因为 $2 \times 3 = 6 \equiv 1 \pmod{5}$，所以 $2^{-1} = 3$，由此 $4 \div 2 = 4 \times 3 \bmod 5 = 2$，而 $1 \div 2 = 3$。

::: table {#tab-alg-f5-tables caption="有限域 $\\FF_5$ 的加法表（左）与乘法表（右）"}
| $+$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $1$ | $1$ | $2$ | $3$ | $4$ | $0$ |
| $2$ | $2$ | $3$ | $4$ | $0$ | $1$ |
| $3$ | $3$ | $4$ | $0$ | $1$ | $2$ |
| $4$ | $4$ | $0$ | $1$ | $2$ | $3$ |
:::

在算法实现中，素域逆元既可通过扩展欧几里得算法计算，也可由费马小定理直接写作 $a^{-1} \equiv a^{p-2} \pmod{p}$（配合快速模幂）。那么，除素数之外，还有哪些正整数 $q$ 可以成为有限域的阶？下述基本定理给出了完整答案[@dummit-foote]。

::: theorem {#thm-alg-finite-field-class title="有限域的存在性、唯一性与乘法群结构"}
1. 任意有限域 $\FF_q$ 的元素个数必为某个素数幂，即

$$
q = p^n,\quad n \in \NN^+,
$$ {#eq-alg-ff-order}

其中 $p = \Char\left(\FF_q\right)$。反之，对每一个素数幂 $q = p^n$，均存在阶为 $q$ 的有限域，且在域同构意义下唯一。

2. 有限域 $\FF_q$ 的加法群 $\left(\FF_q, +\right)$ 阶为 $q$（同构于 $\ZZ_p^n$），而其非零元素构成的乘法群 $\left(\FF_q^\times, \cdot\right)$ 阶为 $q - 1$，并且必然是循环群。乘法群的生成元称为本原元（Primitive Element）或原根（Primitive Root）。

3. 对任意 $a \in \FF_q^\times$ 有 $a^{q-1} = 1$（从而 $a^{-1} = a^{q-2}$）；对所有 $a \in \FF_q$ 均有 $a^q = a$，且多项式 $x^q - x$ 在 $\FF_q\left[x\right]$ 中恰好完全分解为

$$
x^q - x = \prod_{a \in \FF_q} \left(x - a\right).
$$ {#eq-alg-ff-poly}
:::

@ref(tab-alg-ff-existence) 列举了若干小整数作为有限域阶的存在性。务必警惕：当 $n > 1$ 时，$\FF_{p^n} \not\cong \ZZ_{p^n}$！例如 $\ZZ_4$ 中 $2 \times 2 \equiv 0 \pmod{4}$ 存在零因子，故 $\ZZ_4$ 不是域，而 $\FF_4$ 无非零零因子；至于 $q = 6$ 或 $10$，则根本不存在相应阶数的有限域。以 $\FF_7^\times$ 为例，计算 $3$ 的各次幂模 $7$ 依次为 $3^0 = 1,\, 3^1 = 3,\, 3^2 = 2,\, 3^3 = 6,\, 3^4 = 4,\, 3^5 = 5,\, 3^6 = 1$，遍历了全部 $6$ 个非零元素，故 $\FF_7^\times = \langle 3 \rangle$，$3$ 即 $\FF_7^\times$ 的一个原根。

::: table {#tab-alg-ff-existence caption="小规模有限域的存在性对照"}
| **元素数量 $q$** | $2$ | $3$ | $4 = 2^2$ | $5$ | $6$ | $7$ | $8 = 2^3$ | $9 = 3^2$ | $10$ | $256 = 2^8$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **是否存在 $\FF_q$** | 是 | 是 | 是 | 是 | 否 | 是 | 是 | 是 | 否 | 是 |
:::

读 @ref(fig-alg-cayley-f4) 时，先遮住两张乘法表中标为 $0$ 的行和列。左表中 $2\cdot3\equiv0\pmod6$，所以模 $6$ 的非零类中有零因子。右表中令 $\alpha$ 为 $x$ 在商环中的类，则 $\alpha^2=\alpha+1$，故 $\alpha\left(\alpha+1\right)=1$。右表剩下的九个乘积都非零，每一行也都恰有一个 $1$。

![模 6 乘法表与四元域乘法表。方框标出两个非零元素相乘等于零的位置。](../assets/figures/alg_cayley_table_z6_f4.png) {#fig-alg-cayley-f4 caption="模 6 乘法表与四元域乘法表。方框标出两个非零元素相乘等于零的位置。"}

## 域扩张与有限扩张域的构造 {#sec-alg-extensions}

### 域扩张、代数元与塔式定理

::: definition {#def-alg-field-ext title="域扩张与扩张次数"}
若域 $F$ 是域 $K$ 的子域（即 $F \subseteq K$ 且运算一致），则称 $K$ 为 $F$ 的扩张域（Extension Field），$F$ 为基域（Base Field），记作 $K / F$（此处斜杠仅表示扩张关系，而非商环或除法）。将 $K$ 视为基域 $F$ 上的向量空间，其维数定义为该域扩张的扩张次数（Extension Degree）：

$$
\left[K : F\right] \coloneqq \dim_F K.
$$ {#eq-alg-ext-degree}

  若 $\left[K : F\right] < \infty$，称 $K / F$ 为有限扩张（Finite Extension）。
:::

例如 $\CC = \RR\left(\mathrm{i}\right) = \left\{a + b\mathrm{i} \mid a, b \in \RR\right\}$ 以 $\left\{1, \mathrm{i}\right\}$ 为 $\RR$-基，故 $\left[\CC : \RR\right] = 2$；同样地，$\QQ\left(\sqrt{2}\right) = \left\{a + b\sqrt{2} \mid a, b \in \QQ\right\}$ 满足 $\left[\QQ\left(\sqrt{2}\right) : \QQ\right] = 2$。

若扩张域中的元素 $\alpha \in K$ 是某个非零基域多项式 $f\left(x\right) \in F\left[x\right]$ 的根，则称 $\alpha$ 为 $F$ 上的代数元（Algebraic Element）；所有以 $\alpha$ 为根的非零多项式中，唯一的首一最低次多项式称为 $\alpha$ 在 $F$ 上的最小多项式（Minimal Polynomial），该多项式必然在 $F\left[x\right]$ 中不可约，且 $\left[F\left(\alpha\right) : F\right] = \deg m_\alpha\left(x\right)$。若 $\alpha$ 不是任何非零 $F$-多项式的根，则称其为超越元（Transcendental Element），如 $\pi$ 与 $\mathrm{e}$ 在 $\QQ$ 上均为超越元。若 $K$ 中每个元素都是 $F$ 上的代数元，称 $K / F$ 为代数扩张（Algebraic Extension）；易证一切有限扩张皆为代数扩张。

多层嵌套扩张的次数遵循乘法法则，称为塔式定理。

::: theorem {#thm-alg-tower-law title="塔式定理（Tower Law）"}
设 $F \subseteq K \subseteq L$ 为域的包含塔，且 $\left[K : F\right] < \infty$、$\left[L : K\right] < \infty$，则 $L / F$ 亦为有限扩张，并且

$$
\left[L : F\right] = \left[L : K\right] \cdot \left[K : F\right].
$$ {#eq-alg-tower-law}
:::

::: proof
设 $\left\{\alpha_1, \dots, \alpha_m\right\}$ 为 $K$ 在 $F$ 上的一组基（$m = \left[K : F\right]$），$\left\{\beta_1, \dots, \beta_n\right\}$ 为 $L$ 在 $K$ 上的一组基（$n = \left[L : K\right]$）。我们验证乘积族 $\left\{\alpha_i \beta_j \mid 1 \leq i \leq m,\, 1 \leq j \leq n\right\}$ 是 $L$ 在 $F$ 上的一组基。首先，任取 $z \in L$，可写为 $\displaystyle z = \sum_{j=1}^n c_j \beta_j$（$c_j \in K$），再将每个 $c_j$ 展开为 $\displaystyle c_j = \sum_{i=1}^m a_{ij} \alpha_i$（$a_{ij} \in F$），代入得 $\displaystyle z = \sum_{i, j} a_{ij} \alpha_i \beta_j$，故该族张成 $L$。其次，若 $\displaystyle \sum_{i, j} a_{ij} \alpha_i \beta_j = 0$（$a_{ij} \in F$），改写为 $\displaystyle \sum_{j=1}^n \left(\sum_{i=1}^m a_{ij} \alpha_i\right) \beta_j = 0$；由 $\left\{\beta_j\right\}$ 在 $K$ 上线性无关得每个括号 $\displaystyle \sum_{i=1}^m a_{ij} \alpha_i = 0$，再由 $\left\{\alpha_i\right\}$ 在 $F$ 上线性无关推出所有 $a_{ij} = 0$。故该族含 $mn$ 个线性无关向量，即 $\left[L : F\right] = mn$。
:::

塔式定理直接解释了@ref(thm-alg-finite-field-class) 中有限域阶必为素数幂的原因：任何有限域 $K$ 的特征为某素数 $p$，故包含素域 $\FF_p$；若 $\dim_{\FF_p} K = n$，则 $K \cong \FF_p^n$（作为向量空间），故 $\left\lvert K \right\rvert = p^n$。同理可推出有限域的子域格准则：在同一代数闭包中，$\FF_{p^m} \subseteq \FF_{p^n} \iff m \mid n$。

### 有限扩张域的显式构造

结合@ref(thm-alg-irred-field) 与有限域的唯一性，对于任意素数 $p$ 及 $\FF_p\left[x\right]$ 中的任意 $n$ 次不可约多项式 $f\left(x\right)$，其商环均给出 $p^n$ 元有限域的一个具体实现：

$$
\FF_{p^n} \cong \FF_p\left[x\right] / \left(f\left(x\right)\right).
$$ {#eq-alg-ff-construction}

::: example {#exa-alg-f4-construct title="四元有限域 $\\FF_4$ 的完整构造"}
在 $\FF_2\left[x\right]$ 中选取二次不可约多项式 $f\left(x\right) = x^2 + x + 1$，构造商域 $\FF_4 = \FF_2\left[x\right] / \left(x^2 + x + 1\right)$。记 $\alpha = \left[x\right]$，则满足关系 $\alpha^2 + \alpha + 1 = 0$；因特征为 $2$ 有 $-1 = 1$，化简得 $\alpha^2 = \alpha + 1$。所有元素均可唯一表示为 $a + b\alpha$（$a, b \in \FF_2$），共 $2^2 = 4$ 个元素：$0, 1, \alpha, \alpha + 1$。其完整加法表与乘法表列于@ref(tab-alg-f4-tables)。特别地，$\alpha\left(\alpha + 1\right) = \alpha^2 + \alpha = \left(\alpha + 1\right) + \alpha = 1$，故 $\alpha^{-1} = \alpha + 1$，每个非零元均可逆且无零因子。
:::

::: table {#tab-alg-f4-tables caption="有限扩张域 $\\FF_4 = \\FF_2\\left[x\\right] / \\left(x^2 + x + 1\\right)$ 的加法表（左）与乘法表（右）"}
| $+$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| $1$ | $1$ | $0$ | $\alpha + 1$ | $\alpha$ |
| $\alpha$ | $\alpha$ | $\alpha + 1$ | $0$ | $1$ |
| $\alpha + 1$ | $\alpha + 1$ | $\alpha$ | $1$ | $0$ |
:::

@ref(tab-alg-ff-constructions) 汇总了若干工程与密码学中常用的有限扩张域构造，其中 $\FF_{256}$ 的模多项式 $x^8 + x^4 + x^3 + x + 1$ 正是高级加密标准（AES）字节代换与列混合运算所采用的标准定义[@katz-lindell]。

::: table {#tab-alg-ff-constructions caption="常用有限扩张域的标准商环构造"}
| **有限域** | **商环构造** | **典型用途** |
| --- | --- | --- |
| $\FF_4$ | $\FF_2\left[x\right] / \left(x^2 + x + 1\right)$ | 最小非素有限域范例 |
| $\FF_8$ | $\FF_2\left[x\right] / \left(x^3 + x + 1\right)$ | 纠错码与二元域算术示例 |
| $\FF_9$ | $\FF_3\left[x\right] / \left(x^2 + 1\right)$ | 奇特征二次扩张示例 |
| $\FF_{256}$ | $\FF_2\left[x\right] / \left(x^8 + x^4 + x^3 + x + 1\right)$ | AES 对称加密标准有限域 |
:::

## 弗罗贝尼乌斯自同构与伽罗瓦理论导引 {#sec-alg-galois}

### 分裂域与弗罗贝尼乌斯自同构

给定基域 $F$ 上的非常数多项式 $f\left(x\right) \in F\left[x\right]$，若扩张域 $K / F$ 是包含 $f\left(x\right)$ 全部根并使 $f\left(x\right)$ 分解为一次因子之积的最小扩张域，则称 $K$ 为 $f\left(x\right)$ 在 $F$ 上的分裂域（Splitting Field）。例如 $x^2 - 2$ 在 $\QQ$ 上的分裂域为 $\QQ\left(\sqrt{2}\right)$（次数 $2$），而 $x^3 - 2$ 在 $\QQ$ 上的分裂域除实根 $\sqrt[3]{2}$ 外还需添加本原三次单位根 $\omega = \mathrm{e}^{2\pi\mathrm{i} / 3}$，即 $\QQ\left(\sqrt[3]{2}, \omega\right)$（次数 $6$）。包含 $F\left[x\right]$ 中一切非常数多项式全部根的最小代数扩张称为 $F$ 的代数闭包（Algebraic Closure），记作 $\overline{F}$（例如 $\overline{\RR} = \CC$）。

在正特征有限域中，存在一个极为优雅且在密码学快速配对计算中居核心地位的域自同构。

::: theorem {#thm-alg-frobenius title="弗罗贝尼乌斯自同构（Frobenius Automorphism）"}
设 $F = \FF_{p^n}$ 为特征 $p$ 的有限域，定义弗罗贝尼乌斯映射 $\phi \colon F \to F$ 为

$$
\phi\left(x\right) \coloneqq x^p.
$$ {#eq-alg-frobenius}

  则 $\phi$ 是保持素域 $\FF_p$ 逐点不动的域自同构，满足 $\phi^n = \operatorname{id}_F$，且其精确阶为 $n$。
:::

::: proof
对任意 $a, b \in F$，由二项式定理 $\displaystyle \left(a + b\right)^p = \sum_{k=0}^p \binom{p}{k} a^k b^{p-k}$。当 $1 \leq k \leq p - 1$ 时，素数 $p$ 整除 $\binom{p}{k} = p! / \left(k!\left(p - k\right)!\right)$，故在特征 $p$ 下中间项悉数为零，立得

$$
\phi\left(a + b\right) = \left(a + b\right)^p = a^p + b^p = \phi\left(a\right) + \phi\left(b\right).
$$ {numbered=false}

  显然 $\phi\left(ab\right) = \left(ab\right)^p = a^p b^p = \phi\left(a\right)\phi\left(b\right)$ 且 $\phi\left(1\right) = 1$，故 $\phi$ 为环同态。由于域的同态若非零必为单射（核仅含 $0$），而 $F$ 为有限集，单射即双射，故 $\phi$ 为域自同构。由费马小定理对所有 $c \in \FF_p$ 有 $c^p = c$，故 $\phi$ 逐点固定 $\FF_p$。反复复合 $k$ 次得 $\phi^k\left(x\right) = x^{p^k}$；据@ref(eq-alg-ff-poly)知 $\phi^n\left(x\right) = x^{p^n} = x$，而对 $1 \leq k < n$，多项式 $x^{p^k} - x$ 至多有 $p^k < p^n$ 个根，故 $\phi^k \neq \operatorname{id}_F$。因此 $\ord\left(\phi\right) = n$。
:::

### 伽罗瓦群、迹与范数

::: definition {#def-alg-galois-group title="伽罗瓦群（Galois Group）"}
设 $K / F$ 为域扩张。$K$ 上所有保持基域 $F$ 逐点不动的域自同构在映射复合下构成一个群，记作 $\Aut\left(K / F\right)$；当 $K / F$ 为伽罗瓦扩张（即正规且可分扩张，包含所有有限域扩张以及特征 $0$ 下任意多项式的分裂域）时，称该群为扩张的伽罗瓦群（Galois Group），记作

$$
\Gal\left(K / F\right) \coloneqq \left\{\sigma \in \Aut\left(K\right) \mid \forall c \in F,\, \sigma\left(c\right) = c\right\}.
$$ {#eq-alg-galois-group}
:::

伽罗瓦理论基本定理（Fundamental Theorem of Galois Theory）建立了有限伽罗瓦扩张 $K / F$ 的全部中间子域 $F \subseteq E \subseteq K$ 与伽罗瓦群 $\Gal\left(K / F\right)$ 的全部子群 $H \leq \Gal\left(K / F\right)$ 之间的反包含一一对应：$E \leftrightarrow \Gal\left(K / E\right)$，且 $\left[K : E\right] = \left\lvert \Gal\left(K / E\right) \right\rvert$，其中正规子群恰好对应正规中间扩张[@dummit-foote; @artin-algebra]。

::: example {#exa-alg-galois-examples title="双二次扩张与有限域的伽罗瓦群"}
考察扩张 $K = \QQ\left(\sqrt{2}, \sqrt{3}\right) / \QQ$。因 $\sqrt{3} \notin \QQ\left(\sqrt{2}\right)$，由塔式定理知 $\left[K : \QQ\right] = 4$，基为 $\left\{1, \sqrt{2}, \sqrt{3}, \sqrt{6}\right\}$。任一 $\QQ$-自同构必须将 $\sqrt{2}$ 映至 $\pm \sqrt{2}$、将 $\sqrt{3}$ 映至 $\pm \sqrt{3}$，共有 $4$ 种组合（恒等映射、$\sigma \colon \sqrt{2} \mapsto -\sqrt{2}$、$\tau \colon \sqrt{3} \mapsto -\sqrt{3}$ 及 $\sigma\tau$），均满足平方为恒等映射，故 $\Gal\left(K / \QQ\right) \cong \ZZ_2 \times \ZZ_2$。

  对于有限域扩张 $\FF_{p^n} / \FF_p$，由@ref(thm-alg-frobenius) 知其伽罗瓦群恰是由弗罗贝尼乌斯自同构 $\phi$ 生成的 $n$ 阶循环群：

$$
\Gal\left(\FF_{p^n} / \FF_p\right) = \langle \phi \rangle \cong \ZZ_n.
$$ {#eq-alg-ff-galois}

  借此可定义有限域扩张的迹（Trace）与范数（Norm）映射 $\operatorname{Tr}, \operatorname{N} \colon \FF_{p^n} \to \FF_p$：

$$
\operatorname{Tr}\left(a\right) \coloneqq \sum_{i=0}^{n-1} a^{p^i}, \qquad \operatorname{N}\left(a\right) \coloneqq \prod_{i=0}^{n-1} a^{p^i} = a^{\left(p^n - 1\right) / \left(p - 1\right)}.
$$ {#eq-alg-trace-norm}

  它们在 $\phi$ 作用下保持不变，因而取值必落入基域 $\FF_p$，在配对密码学压缩表示与编码理论中应用广泛。
:::
