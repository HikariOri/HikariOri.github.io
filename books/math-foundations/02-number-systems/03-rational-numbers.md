---
id: ch-num-rationals
title: 有理数与形式商
---

# 有理数与形式商

整数能完成任意两数的减法，但方程 $3x=1$ 在整数里仍无解。我们沿用构造整数时的做法，先用一对数记录运算，再规定什么时候两份记录等价。这次必须排除分母为零的记录。

## 用交叉乘积比较分数 {#sec-num-fractions}

::: definition {#def-num-rational title="有理数"}
取 $D=\ZZ\times\NN^+$。在 $D$ 上规定

$$
\left(a,b\right)\sim\left(c,d\right)
\iff ad=bc.
$$ {#eq-num-fractions}

令 $\QQ=D/{\sim}$，把 $\left(a,b\right)$ 的等价类写成 $\dfrac{a}{b}$。采用正分母，便于直接比较大小。若原记录分母为负，将分子和分母同时变号即可。
:::

::: example {#ex-num-cross-product title="不用除法判断两份记录是否相同"}
$\left(-2,3\right)$ 与 $\left(-8,12\right)$ 的交叉乘积分别是 $\left(-2\right)\cdot12=-24$ 和 $3\cdot\left(-8\right)=-24$，因此它们代表同一个有理数。
:::

![将同样的长度分别三等分和十二等分，取两份与取八份的长度相同](../assets/figures/num-fraction.svg) {#fig-num-fraction caption="先看两份记录的绝对值。每一大格再分成四小格，原来的两份就变成八份。两份记录的分子同为负数，所以符号也相同。"}

**核对等价关系**　自反性来自 $ab=ba$，对称性来自等号两端可以交换。为检验传递性，设 $ad=bc$，$cf=de$。则

$$
\left(af\right)d=\left(ad\right)f
=b\left(cf\right)=b\left(de\right)=\left(be\right)d.
$$ {numbered=false}

因 $d\ne0$，消去 $d$ 得 $af=be$。这里可以看到非零条件在何处起作用。

::: example {#ex-num-zero-denominator title="分母非零的必要性"}
若把全部整数对都放进来，$\left(0,0\right)$ 与任何记录的交叉乘积都为零。于是

$$
\left(1,1\right)\sim\left(0,0\right),\qquad
\left(0,0\right)\sim\left(2,1\right),
$$ {numbered=false}

但 $\left(1,1\right)$ 与 $\left(2,1\right)$ 并不等价。连传递性都失败了。
:::

## 从通分到良定义 {#sec-num-rational-ops}

::: definition {#def-num-rational-ops title="加法、乘法与次序"}
设 $b,d>0$，定义

$$
\begin{aligned}
\frac ab+\frac cd&=\frac{ad+bc}{bd},\\
\frac ab\cdot\frac cd&=\frac{ac}{bd},\\
\frac ab\leq\frac cd&\iff ad\leq bc.
\end{aligned}
$$ {#eq-num-rational-ops}
:::

::: proposition {#prop-num-rational-ops title="分数运算与比较良定义"}
更换任意一个分数的代表元，和、积与比较结果都不变。
:::

::: proof
先把 $\left(a,b\right)$ 换成 $\left(ta,tb\right)$，其中 $t$ 为正整数。代入 @ref(eq-num-rational-ops)，和与积的分子、分母都同乘了 $t$，仍表示原来的数。比较式两侧也同乘了正数 $t$，方向不变。第二个分数也可以这样处理。

现在设 $a/b=a'/b'$。将前者同乘 $b'$，后者同乘 $b$，得到的分母都是 $bb'$，分子由 $ab'=a'b$ 也相同。因此任意两份等价记录都能扩成同一份记录，前面的检验已经覆盖所有更换方式。
:::

::: example {#ex-num-rational-add title="换一种表示再算一遍"}
分别用 $1/2$ 和 $2/4$ 与 $1/3$ 相加。

$$
\begin{aligned}
\frac12+\frac13&=\frac{3+2}{6}=\frac56,\\
\frac24+\frac13&=\frac{6+4}{12}=\frac{10}{12}.
\end{aligned}
$$ {numbered=false}

核对 $5\cdot12=6\cdot10$。得到的整数对不同，代表的和相同。
:::

## 有序域与整数嵌入 {#sec-num-ordered-field}

通过 $n\mapsto n/1$，整数的加法、乘法和大小顺序保持不变。例如 $m/1+n/1=\left(m+n\right)/1$。零元与单位元分别是 $0/1$ 和 $1/1$。

每个 $a/b$ 都有相反数 $\left(-a\right)/b$。当 $a>0$ 时乘法逆元为 $b/a$，当 $a<0$ 时用 $\left(-b\right)/\left(-a\right)$ 保持分母为正。两种情形下乘积均为 $1$。因此 $3x=1$ 现在有解 $x=1/3$。

加法与乘法的交换律、结合律和分配律可以通分后归结为整数的运算律。以分配律为例，设 $b,d,f$ 都是正整数。先加再乘得到

$$
\frac ab\left(\frac cd+\frac ef\right)
=\frac{a(cf+de)}{bdf}.
$$ {numbered=false}

先乘再加，直接套用分数加法定义，分母中会多出一个因子 $b$。

$$
\begin{aligned}
\frac{ac}{bd}+\frac{ae}{bf}
&=\frac{ac\cdot bf+ae\cdot bd}{b^2df}\\
&=\frac{b\cdot a(cf+de)}{b\cdot bdf}\\
&=\frac{a(cf+de)}{bdf}.
\end{aligned}
$$ {numbered=false}

最后一步成立，因为分子与分母同时乘以正整数 $b$ 不改变等价类。两种算法所得的记录可以不同，但代表同一个有理数。

比较时先通到同一正分母，就可以比较整数分子。两边加上同一个数保持次序，同乘正数也保持次序。满足这些域运算和序相容条件的结构称为**有序域**（ordered field）。

## 有理数的非完备性 {#sec-num-density}

::: proposition {#prop-num-density title="任意两个不同有理数之间都有有理数"}
若 $p,q\in\QQ$ 且 $p<q$，则存在 $r\in\QQ$ 使 $p<r<q$。
:::

::: proof
取 $r=\left(p+q\right)/2$。由有理数的运算封闭性知 $r\in\QQ$，且 $r-p=q-r=\left(q-p\right)/2>0$。
:::

::: example {#ex-num-gap title="有理数的稠密性与完备性"}
从 $1$ 和 $2$ 开始，每次比较中点的平方与 $2$，保留平方分居两侧的半段。

| 中点 | 平方 | 保留区间 |
| --- | --- | --- |
| $3/2$ | $9/4>2$ | $\left[1,3/2\right]$ |
| $5/4$ | $25/16<2$ | $\left[5/4,3/2\right]$ |
| $11/8$ | $121/64<2$ | $\left[11/8,3/2\right]$ |

每个中点都是有理数。由 @ref(ex-lang-root-two)，没有一个能满足 $x^2=2$。即使可以不断插入新的有理数，也不保证存在有理数填上这道缺口。下一章会直接用缺口左侧的全部有理数构造一个实数。
:::

::: exercise {#ex-num-check-rational-numbers title="在两个分数之间插入一个数"}
给出 $2/5$ 与 $3/7$ 之间的一个有理数，用交叉相乘验算。
:::

::: solution {fold="closed"}
通分得 $14/35$ 与 $15/35$，中点为 $29/70$。因为 $2\cdot70<5\cdot29$ 且 $29\cdot7<70\cdot3$，它严格位于两者之间。
:::
