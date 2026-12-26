---
id: ch-lang-practice
title: 数学语言与证明方法习题
---

# 数学语言与证明方法习题

建议先写出完整的判断依据，再展开解答。约定 $\NN^+$ 从 $1$ 开始。

## 从符号到陈述 {#sec-lang-practice-symbols}

::: exercise {#ex-lang-product title="求积换指标"}
展开 $\displaystyle\prod_{j=0}^{2}\left(2j+1\right)$，再把下界改成 $1$，保持乘积中每一项不变。
:::

::: solution {fold="closed"}
三个因子依次为 $1,3,5$，乘积为 $15$。令 $k=j+1$，则 $j=k-1$，新指标依次取 $1,2,3$，原式可写为 $\displaystyle\prod_{k=1}^{3}\left(2k-1\right)$。
:::

::: exercise {#ex-lang-domain-practice title="等式在哪些实数上成立？"}
有人把 $\sqrt{x^2}$ 化为 $x$，另有人把 $\left(x^2-4\right)/\left(x-2\right)$ 化为 $x+2$。分别给出等式成立的全部实数范围。
:::

::: solution {fold="closed"}
第一式的左边是 $\left\lvert x\right\rvert$，所以恰在 $x\geq0$ 时成立。第二式的分子是 $\left(x-2\right)\left(x+2\right)$，当且仅当 $x\ne2$ 时原式有定义，且此时可以约去 $x-2$。
:::

## 判断推理方向 {#sec-lang-practice-logic}

::: exercise {#ex-lang-card-practice title="把卡片规则改成双向等价"}
仍看 A、B、4、7 四张卡片。若规则是「字母是 A 当且仅当数字为偶数」，哪些必须翻？为每一张给出可能违反规则的背面。
:::

::: solution {fold="closed"}
四张都要翻。A 背面是奇数或 7 背面是 A 会违反原方向。B 背面是偶数或 4 背面是 B 会违反新增的反向要求。只要有一张未翻，就不能排除对应的违规情形。
:::

::: exercise {#ex-lang-negate-even title="否定时保留取值范围"}
写出「每个正整数都有比它大的偶数」的否定，并判断原命题的真假。
:::

::: solution {fold="closed"}
否定为「存在一个正整数 $n$，所有偶数 $m$ 都满足 $m\leq n$」。给定任意正整数 $n$，取 $m=2n$，它是偶数且严格大于 $n$。所以原命题为真。
:::

::: exercise {#ex-lang-bound title="逐项有界与统一有界"}
对正整数数列 $a_n=n$，分别判断下列两句的真假。

1. $\forall n\in\NN^+,\ \exists M\in\NN^+,\ a_n\leq M$。
2. $\exists M\in\NN^+,\ \forall n\in\NN^+,\ a_n\leq M$。
:::

::: solution {fold="closed"}
第一句真，每次取 $M=n$。第二句假，无论先给出哪个 $M$，都能取 $n=M+1$ 使 $a_n>M$。第二句才要求一个统一上界。
:::

## 写出证明 {#sec-lang-practice-proof}

::: exercise {#ex-lang-proof-gap title="只证明了一半"}
有人写道「若 $n$ 是奇数，则 $n^2$ 是奇数，因此平方为奇数的整数必为奇数」。指出推理缺口，并补证目标。
:::

::: solution {fold="closed"}
已证明的方向是由 $n$ 奇推出 $n^2$ 奇，目标却是逆命题。对目标作逆否证明。若 $n=2k$，则 $n^2=2\left(2k^2\right)$ 是偶数。因此平方为奇数时，整数 $n$ 必为奇数。
:::

::: exercise {#ex-lang-bijection-practice title="构造并验证唯一性"}
给定实数 $y$，证明恰有一个实数 $x$ 满足 $3x+2=y$。若把 $x,y$ 都限制在整数中，对每个 $y$ 仍成立吗？
:::

::: solution {fold="closed"}
取 $x=\left(y-2\right)/3$，代回即得 $3x+2=y$。若 $u,v$ 都是解，则 $3u+2=3v+2$，于是 $u=v$。限制在整数中时取 $y=0$，唯一的实数解是 $-2/3$，故不存在整数解。
:::

::: exercise {#ex-lang-induct-sum title="给归纳步骤找出新增的一项"}
证明对所有正整数 $n$ 都有 $\displaystyle\sum_{j=1}^{n}j=n\left(n+1\right)/2$。请指出在哪一步使用了归纳假设。
:::

::: solution {fold="closed"}
$n=1$ 时两边都是 $1$。设结论对 $k$ 成立。把新添的一项单独写出，再在第二行代入归纳假设。

$$
\begin{aligned}
\sum_{j=1}^{k+1}j
&=\sum_{j=1}^{k}j+\left(k+1\right)\\
&=\frac{k\left(k+1\right)}{2}+\left(k+1\right)\\
&=\frac{\left(k+1\right)\left(k+2\right)}{2}.
\end{aligned}
$$ {numbered=false}

这正是 $n=k+1$ 的目标式，故结论对所有正整数成立。
:::

学完集合运算后，可回到 @ref(ex-sets-25) 至 @ref(ex-sets-30)，用集合语言重新练习上述方法。
