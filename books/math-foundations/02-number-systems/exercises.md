---
id: ch-num-practice
title: 数系构造习题
---

# 数系构造习题

每题先指出可以使用哪些旧数系中的运算。构造新数时，不能把正在定义的运算偷偷用进证明。

## 从递归到商集 {#sec-num-practice-quotient}

::: exercise {#ex-num-assoc title="自然数加法的结合律"}
固定自然数 $a,b$，对 $c$ 归纳，证明 $\left(a+b\right)+c=a+\left(b+c\right)$。
:::

::: solution {fold="closed"}
$c=0$ 时两边都为 $a+b$。若对 $c$ 已成立，就有

$$
\begin{aligned}
\left(a+b\right)+S\left(c\right)
&=S\left(\left(a+b\right)+c\right)\\
&=S\left(a+\left(b+c\right)\right)\\
&=a+\left(b+S\left(c\right)\right).
\end{aligned}
$$ {numbered=false}

第一步和最后一步使用递归定义，中间使用归纳假设。
:::

::: exercise {#ex-num-int-check title="不同的记账方式"}
从 $\left[3,8\right]$ 和 $\left[5,2\right]$ 算出和与积，再把两个输入都换成最简记录重算。
:::

::: solution {fold="closed"}
和为 $[3+5,8+2]=[8,10]=[0,2]$。乘积的两栏分别由同号项与异号项组成。

$$
\begin{aligned}
[3,8]\cdot[5,2]
&=[3\cdot5+8\cdot2,3\cdot2+8\cdot5]\\
&=[31,46]=[0,15].
\end{aligned}
$$ {numbered=false}

最简输入为 $\left[0,5\right]$ 和 $\left[3,0\right]$，再算得到 $\left[3,5\right]$ 和 $\left[0,15\right]$，分别与原结果等价。
:::

::: exercise {#ex-num-rep-failure title="代表元与良定义性"}
尝试在整数等价类上定义 $w\left(\left[a,b\right]\right)=a+b$。它是良定义的吗？改成 $\left\lvert a-b\right\rvert$ 呢？
:::

::: solution {fold="closed"}
$\left[0,0\right]=\left[1,1\right]$，但两栏之和分别为 $0,2$，所以第一条失败。第二条可用自然数中较大者减较小者计算。给两栏同时加上任意自然数，距离不变，故由最简表示可知它良定义。
:::

::: exercise {#ex-num-fraction-rule title="分子和分母分别相加"}
若规定 $a/b$ 与 $c/d$ 的新运算结果为 $\left(a+c\right)/\left(b+d\right)$，它是否与代表元无关？
:::

::: solution {fold="closed"}
取 $1/2$ 与 $1/3$，得到 $2/5$。将第一个数换成 $2/4$，得到 $3/7$。因为 $2\cdot7\ne3\cdot5$，这两个结果不同。
:::

## 分割、完备性与复数 {#sec-num-practice-complete}

::: exercise {#ex-num-irr-cut-negative title="正平方根分割的下闭性"}
若直接取 $A=\left\{q\in\QQ\mid q^2<2\right\}$，它是否是下分割？指出失败条件并给出两个有理数作证。
:::

::: solution {fold="closed"}
$0\in A$，但更小的 $-2$ 不属于 $A$，所以它不向下封闭。@ref(eq-num-root-cut) 用额外的条件 $q<0$ 正是为了解决这个问题。
:::

::: exercise {#ex-num-cut-intersection title="分割的交与下确界"}
对每个正整数 $n$ 取 $L_{1/n}$，求所有这些分割的交集。它是否满足分割定义？这族分割的下确界是什么？
:::

::: solution {fold="closed"}
所有非正有理数都在交集中。对任一正有理数 $q$，取 $n>1/q$ 即可使 $q\notin L_{1/n}$。因此交集有最大元 $0$，不满足分割定义。任何作为下界的分割必须包含于该交集，又不能含 $0$，否则 $0$ 会是它的最大元。于是最大下界为 $L_0$。
:::

::: exercise {#ex-num-cauchy-margin title="近似值与端点"}
列 $a_n=1/n$ 和常值列 $b_n=0$ 表示同一实数。若把一列对应的下集定义为「所有最终严格小于该列的有理数」，这两列在 $q=0$ 处会给出什么结果？
:::

::: solution {fold="closed"}
对每个正整数 $n$，都有 $0<a_n$，却没有 $0<b_n$。这种规则依赖代表元。要求存在固定 $\delta>0$ 使 $q+\delta$ 最终严格小于序列值，两列就都排除了 $0$。
:::

::: exercise {#ex-num-complex-metric title="复数乘法对距离的影响"}
利用共轭证明 $\left\lvert zw\right\rvert=\left\lvert z\right\rvert\left\lvert w\right\rvert$，并求乘以 $1+\mathrm i$ 后点到原点的距离变成原来的多少倍。
:::

::: solution {fold="closed"}
设 $z=a+b\mathrm i$、$w=c+d\mathrm i$。按乘法公式，

$$
\begin{aligned}
\overline{zw}
&=(ac-bd)-(ad+bc)\mathrm i\\
&=(a-b\mathrm i)(c-d\mathrm i)\\
&=\overline z\,\overline w.
\end{aligned}
$$ {numbered=false}

利用 $u\overline u=|u|^2$ 及复数乘法的交换律、结合律，得到

$$
\left\lvert zw\right\rvert^2
=zw\,\overline z\,\overline w
=\left\lvert z\right\rvert^2\left\lvert w\right\rvert^2.
$$ {numbered=false}

两边非负，取非负平方根得所求。因为 $\left\lvert1+\mathrm i\right\rvert=\sqrt2$，距离变为原来的 $\sqrt2$ 倍。
:::
