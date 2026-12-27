---
id: ch-lang-notation
title: 数学语言与符号
---

# 数学语言与符号

本章以正奇数 $2k-1$ 及其前 $n$ 项和为例，介绍变量的取值范围、映射、求和记号以及定义与命题的区别。

## 数学对象与取值范围 {#sec-lang-objects}

::: example {#ex-lang-odd-sum title="正奇数的通项与部分和"}
记正整数集为 $\NN^+$。设 $k$ 为正整数，则表达式（expression）$2k-1$ 表示第 $k$ 个正奇数。记前 $n$ 个正奇数之和为 $S_n$。

$$
\begin{aligned}
S_3&=1+3+5=9,\\
S_n&=n^2,\qquad n\in\NN^+.
\end{aligned}
$$ {numbered=false}

第一式是计算结果。第二式断言等式对所有正整数成立，不能仅凭有限次计算得出。证明见 @ref(ex-lang-induct-odd)。
:::

数学对象（mathematical object）包括数、集合、映射等。表达式 $2k-1$ 表示一个数，而「$2k-1$ 是奇数」陈述了这个数的性质。

本书约定 $\NN=\left\{0,1,2,\dots\right\}$，$\NN^+=\left\{1,2,\dots\right\}$。$\ZZ$、$\QQ$、$\RR$、$\CC$ 依次表示整数集、有理数集、实数集与复数集。

::: example {#ex-lang-domain title="取值范围对方程解集的影响"}
方程 $x^2=2$ 在 $\ZZ$ 中无解，在 $\RR$ 中有两个解 $x=\pm\sqrt{2}$，在非负实数集中仅有一个解 $x=\sqrt{2}$。
:::

### 常量、变量与参数

考察函数族 $f_a\left(x\right)=ax+1$，其中 $a,x\in\RR$。对固定的 $a$，$x$ 是变量（variable），$a$ 是参数（parameter），$1$ 是常量（constant）。例如 $a=2$ 时，$f_2\left(x\right)=2x+1$。若固定 $x=2$，则 $f_a\left(2\right)=2a+1$ 可视为以 $a$ 为变量的函数。

## 定义符号与等式记号 {#sec-lang-equality}

::: table {#tab-lang-equality caption="定义、相等、恒等与近似符号"}
| 符号 | 含义 | 示例 |
| --- | --- | --- |
| $\coloneqq$ | 定义（definition） | $S_n\coloneqq 1+3+\cdots+\left(2n-1\right)$ |
| $=$ | 相等（equality） | $S_3=9$ |
| $\equiv$ | 恒等（identity） | $\left(x+1\right)^2\equiv x^2+2x+1$ |
| $\approx$ | 近似相等（approximate equality） | $\sqrt{2}\approx 1.414$ |
:::

恒等式也可用 $=$ 表示。符号的含义取决于上下文，例如数论中的 $7\equiv 1\pmod{3}$ 表示 $7$ 与 $1$ 模 $3$ 同余。

::: example {#ex-lang-cancel title="约分与取值限制"}
对实数 $x\ne 1$，可以约去非零因子 $x-1$：

$$
\frac{x^2-1}{x-1}
=\frac{\left(x-1\right)\left(x+1\right)}{x-1}
=x+1.
$$ {numbered=false}

当 $x=1$ 时，原式的分母为 $0$，故约分后仍须保留条件 $x\ne 1$。
:::

## 集合与映射的记法 {#sec-lang-sets}

::: definition {#def-lang-member title="属于与包含"}
$x\in A$ 表示 $x$ 是集合（set）$A$ 的元素（element）。$B\subseteq A$ 表示集合 $B$ 中的每个元素都属于集合 $A$，称 $B$ 为 $A$ 的子集（subset），允许 $B=A$。不含任何元素的集合称为空集（empty set），记为 $\emptyset$。
:::

::: example {#ex-lang-braces title="集合作为集合的元素"}
设集合 $A=\left\{1,2\right\}$。

- $1\in A$，因为 $1$ 是集合 $A$ 的元素。
- $\left\{1\right\}\subseteq A$，因为集合 $\left\{1\right\}$ 的唯一元素 $1$ 属于集合 $A$。
- $\left\{1\right\}\notin A$，因为集合 $A$ 只有两个元素 $1,2$，不含集合 $\left\{1\right\}$ 这个元素。

若考察集合 $B=\left\{\left\{1\right\},2\right\}$，则 $\left\{1\right\}\in B$，但 $1\notin B$。
:::

在集合的描述法（set-builder notation）$\left\{x\in U\mid P\left(x\right)\right\}$ 中，竖线左侧指定变量及其取值范围，右侧给出筛选条件。对每个 $u\in U$，$u$ 属于这个集合当且仅当 $P(u)$ 成立。

::: example {#ex-lang-arrows title="映射的定义域、陪域与像"}
定义映射（mapping）

$$
f\colon\NN^+\to\NN^+,\qquad k\mapsto 2k-1.
$$ {numbered=false}

$\to$ 的左、右两侧分别为定义域（domain）和陪域（codomain）。$\mapsto$ 表示元素的对应关系，例如 $3\mapsto 5$，即 $f\left(3\right)=5$。

映射 $f$ 的像（image）为正奇数集，严格包含于陪域。例如 $2\in\NN^+$，但不存在正整数 $k$ 使 $2k-1=2$。
:::

## 累加与累乘 {#sec-lang-indices}

::: definition {#def-lang-fold title="有限求和与求积"}
设 $m,n$ 为整数，$m\le n$。给定实数列 $\left(a_k\right)_{k\in\ZZ}$。在 $a_k$ 中，$k$ 是下标（subscript）。在下列累加与累乘运算中，$k$ 依次取整数 $m,m+1,\ldots,n$，分别称为求和指标（index of summation）与求积指标（index of product）。

$$
\begin{aligned}
\sum_{k=m}^{n}a_k&=a_m+\cdots+a_n,\\
\prod_{k=m}^{n}a_k&=a_m\cdots a_n.
\end{aligned}
$$ {numbered=false}

两端都计入，共有 $n-m+1$ 项。若指标范围为空，约定空和为 $0$，空积为 $1$。这两个值分别使原来的和、积保持不变。
:::

::: example {#ex-lang-shift title="求和指标的平移"}
令 $j=k-1$。当 $k$ 依次取 $1,\ldots,n$ 时，$j$ 依次取 $0,\ldots,n-1$，所以

$$
S_n=\sum_{k=1}^{n}\left(2k-1\right)
=\sum_{j=0}^{n-1}\left(2j+1\right).
$$ {numbered=false}

取 $n=3$，两边都展开成 $1+3+5$。如果只改下界而忘记调整通项，第一项就会变成 $-1$。

求和指标是约束变量（bound variable）。将 $k$ 一致地改记为未占用的字母不改变和的值。上界 $n$ 是自由变量（free variable），例如 $S_4-S_3=7$。
:::

::: exercise {#ex-lang-product-index title="求积指标的平移"}
展开乘积 $\displaystyle\prod_{j=0}^{2}\left(2j+1\right)$，并将其改写为求积指标从 $1$ 开始的形式。
:::

::: solution {fold="closed"}
当 $j$ 依次取 $0,1,2$ 时，各因子依次为 $1,3,5$。令 $k=j+1$，则 $j=k-1$，故 $2j+1=2k-1$。上下限同时增加 $1$，得到

$$
\begin{aligned}
\prod_{j=0}^{2}\left(2j+1\right)
&=\prod_{k=1}^{3}\left(2k-1\right)\\
&=1\cdot3\cdot5\\
&=15.
\end{aligned}
$$ {numbered=false}

两种表示的首项均为 $1$，末项均为 $5$，共有 $3$ 个因子。
:::

### 无穷级数与无穷乘积

对实数列 $\left(a_k\right)_{k\ge 1}$，无穷级数（infinite series）与无穷乘积（infinite product）分别通过部分和与部分积的极限定义。相应极限存在且有限时，

$$
\begin{aligned}
\sum_{k=1}^{\infty}a_k&=\lim_{n\to\infty}\sum_{k=1}^n a_k,\\
\prod_{k=1}^{\infty}a_k&=\lim_{n\to\infty}\prod_{k=1}^n a_k.
\end{aligned}
$$ {numbered=false}

无穷乘积的收敛通常还要求极限非零。收敛条件在《分析学》中讨论。

## 定义、命题与定理 {#sec-lang-reading}

定义（definition）规定术语的含义。命题（proposition）是具有确定真值的陈述。经证明的主要结论称为定理（theorem），辅助结论称为引理（lemma），由已有结果直接得到的结论称为推论（corollary）。

::: example {#ex-lang-theorem title="偶数加法的封闭性"}
**定义**　若存在 $k\in\ZZ$ 使 $n=2k$，则称整数 $n$ 为偶数。

**命题**　两个偶数之和仍是偶数。

**假设**　任取两个偶数 $a,b$。按定义，存在整数 $r,s$ 使 $a=2r$、$b=2s$。

**目标**　找到一个整数 $t$，使 $a+b=2t$。

**论证**　将 $a,b$ 的表达式代入，得

$$
a+b=2r+2s=2(r+s).
$$ {numbered=false}

由于整数之和仍是整数，取 $t=r+s$ 即可。由偶数的定义，$a+b$ 是偶数。
:::

## 常用逻辑符号

命题内部用 $\neg,\land,\lor,\oplus,\to,\leftrightarrow$ 分别表示否定、合取、析取、异或、蕴含与双条件。证明中用 $\Rightarrow$ 表示推出，用 $\Leftrightarrow$ 表示当且仅当。逻辑等价记为 $\equiv$。各联结词的真值条件见 @ref(ch-lang-propositions)。

在数理逻辑中，语义蕴含（semantic entailment）$\Gamma\models Q$ 表示满足前提集 $\Gamma$ 的每个模型都满足 $Q$。形式可推导性（syntactic derivability）$\Gamma\vdash Q$ 表示可在指定系统中从 $\Gamma$ 推导出 $Q$。详见 @ref(def-logic-entailment) 与 @ref(def-logic-derivation)。
