---
id: ch-num-integers
title: 整数与形式差
---

# 整数与形式差

一笔账收入 $2$ 元，支出 $5$ 元。另一笔收入 $4$ 元，支出 $7$ 元。我们想说两笔账的净额相同，可是自然数中还没有负数。怎样只用自然数的加法核对这件事？

## 先比较两对记录 {#sec-num-formal-difference}

把两笔账各自的收入与对方的支出相加，得到 $2+7=5+4$。这个检验不需要先做减法。

::: definition {#def-num-int-equivalence title="自然数对的等价关系"}
在 $\NN\times\NN$ 上规定

$$
\left(a,b\right)\sim\left(c,d\right)
\iff a+d=b+c.
$$ {#eq-num-formal-difference}
:::

::: proposition {#prop-num-int-equivalence title="交叉相加给出等价关系"}
@ref(eq-num-formal-difference) 定义的关系自反、对称且传递。
:::

::: proof
自反性由 $a+b=b+a$ 得到。交换两对的位置时，$a+d=b+c$ 等价于 $c+b=d+a$，所以关系对称。

传递性需要消去中间一对。若 $a+d=b+c$ 且 $c+f=d+e$，则将两式相加并重排得到

$$
\left(a+f\right)+\left(c+d\right)
=\left(b+e\right)+\left(c+d\right).
$$ {numbered=false}

消去公共加数得 $a+f=b+e$，恰是第一对与第三对等价的条件。
:::

整数集定义为商集 $\ZZ=\left(\NN\times\NN\right)/{\sim}$。用 $\left[a,b\right]$ 表示一整个等价类，本章的方括号不表示区间。

::: example {#ex-num-int-canonical title="怎样找到最简记录？"}
从两栏同时扣去相同的数，交叉和条件仍成立。例如 $\left[4,7\right]=\left[2,5\right]=\left[0,3\right]$。任意一对都可同时扣去两栏中较小的数，得到 $\left[n,0\right]$ 或 $\left[0,n\right]$。

同一方向的两种最简记录只有在 $n$ 相同时才等价。不同方向的 $\left[m,0\right]$ 与 $\left[0,n\right]$ 等价要求 $m+n=0$，只能两者都为零。因此零也只有一个。
:::

![收入与支出一一抵消后，三份记录都剩下三个支出点](../assets/figures/num-integer-pairs.svg) {#fig-num-integer-pairs caption="一道竖线连接一对可以同时扣去的收支。三份记录中，未能配对的都是下排的三个点。"}

## 运算为什么与代表元无关 {#sec-num-int-well-defined}

::: definition {#def-num-int-ops title="整数加法、相反数与乘法"}
把两份账的收入与支出分别相加，交换两栏得到相反数。乘法将同号的乘积放在第一栏，异号的乘积放在第二栏。

$$
\begin{aligned}
\left[a,b\right]+\left[c,d\right]&=\left[a+c,b+d\right],\\
-\left[a,b\right]&=\left[b,a\right],\\
\left[a,b\right]\cdot\left[c,d\right]&=\left[ac+bd,ad+bc\right].
\end{aligned}
$$ {#eq-num-int-operations}
:::

**良定义**要求用同一整数的不同记录去算，结果仍代表同一个整数。

::: example {#ex-num-bad-rule title="一个看似自然却会失败的规则"}
假如只把两栏分别相乘，规定结果为 $\left[ac,bd\right]$。用 $\left[1,0\right]$ 和 $\left[2,1\right]$ 分别与 $\left[1,0\right]$ 运算，得到 $\left[1,0\right]$ 和 $\left[2,0\right]$。输入相同，结果不同，故这条规则无法定义整数上的运算。
:::

::: proposition {#prop-num-int-ops title="整数运算良定义"}
@ref(eq-num-int-operations) 的三个结果都与代表元的选择无关。
:::

::: proof
同一等价类中的记录都可以从唯一最简记录出发，给两栏加上同一个自然数得到。因此只需检查把 $\left(a,b\right)$ 换成 $\left(a+t,b+t\right)$ 的影响。

相加时，结果两栏各多 $t$。取相反数时，两栏互换后仍各多 $t$。相乘时，

$$
\begin{aligned}
\left(a+t\right)c+\left(b+t\right)d&=ac+bd+t\left(c+d\right),\\
\left(a+t\right)d+\left(b+t\right)c&=ad+bc+t\left(c+d\right).
\end{aligned}
$$ {numbered=false}

两栏增加的量相同，故结果等价。加法和乘法公式对两对输入对称，因此更换第二对的代表元也不影响结果。
:::

::: example {#ex-num-negative-product title="负数乘负数的符号从何而来？"}
用 $\left[0,2\right]$ 表示 $-2$，用 $\left[0,3\right]$ 表示 $-3$。代入乘法公式，同号乘积贡献 $2\cdot3$，异号乘积都是零，得到 $\left[6,0\right]$。把第一对换成 $\left[1,3\right]$ 再算，得到 $\left[9,3\right]$，约简后仍是 $\left[6,0\right]$。
:::

## 自然数怎样嵌入整数 {#sec-num-int-embedding}

令 $\iota\left(n\right)=\left[n,0\right]$。交叉和条件说明它是单射。将第二栏取零代入运算公式，得到

$$
\begin{aligned}
\iota\left(m\right)+\iota\left(n\right)&=\iota\left(m+n\right),\\
\iota\left(m\right)\iota\left(n\right)&=\iota\left(mn\right).
\end{aligned}
$$ {numbered=false}

因此自然数可以和它的像认作同一个数。每个整数与其相反数相加得到 $\left[a+b,a+b\right]=\left[0,0\right]$，所以减法现在总有意义。

规定 $\left[a,b\right]\leq\left[c,d\right]$ 当且仅当 $a+d\leq b+c$。任一代表元两栏同时增加相同的数，不等式两边也增加相同的数，次序不变。

::: exercise {#ex-num-check-integers title="用形式差做减法"}
只用有序对验证 $2-5=-3$，再比较 $-3$ 和 $-2$。
:::

::: solution {fold="closed"}
$\left[2,0\right]+\left[0,5\right]=\left[2,5\right]=\left[0,3\right]$。比较 $\left[0,3\right]$ 与 $\left[0,2\right]$ 时，$0+2<3+0$，所以 $-3<-2$。
:::
