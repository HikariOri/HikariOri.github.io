---
id: ch-cat-structures
title: 数学结构
---

# 数学结构

设 $X=\left\{a,b\right\}$ 是两位同学组成的集合。每天的出勤名单都是 $X$ 的子集。两天的名单可以比较谁包含谁，也可以合并成至少来过一天的名单。我们一直在使用同样的四张名单，却在问不同的问题。

## 底集与附加结构 {#sec-cat-data}

::: definition {#def-cat-structure title="底集与结构"}
承载数学对象的集合称为**底集**（underlying set）。在底集上指定运算、关系或特殊元素，并要求它们满足给定的公理，就得到一类常见的数学结构。

底集 $M$ 上的二元运算是函数 $M\times M\to M$，二元关系是 $M\times M$ 的子集。前者要求每对输入有唯一的输出，后者只判断一对输入是否满足条件。
:::

::: example {#ex-cat-roster title="四张名单，三种读法"}
这里的底集是幂集 $M=\mathcal P\left(X\right)$。记 $A=\left\{a\right\}$，$B=\left\{b\right\}$。

| 指定的数据 | 对 $A,B$ 提出的问题 | 结果 |
| --- | --- | --- |
| 包含关系 $\subseteq$ | $A$ 是否包含于 $B$ | 否 |
| 并运算 $\cup$ | 谁至少来过一天 | $X$ |
| 交运算 $\cap$ | 谁两天都来过 | $\varnothing$ |

$X$ 有两个元素，$M$ 有四个元素。空名单 $\varnothing$ 是 $M$ 的一个元素，表示当天没人来。
:::

公理决定哪些数据可以一起使用。例如偏序要求自反、反对称和传递，详见 @ref(def-sets-orders)。若要把两天的记录逐步合并为一周的记录，还得知道怎样改变括号而不改变结果。

## 运算与单位元 {#sec-cat-monoid}

::: definition {#def-cat-monoid title="幺半群"}
若集合 $M$ 上的二元运算 $\ast$ 满足结合律，并有元素 $e$ 满足左右单位律，就称 $\left(M,\ast,e\right)$ 为**幺半群**。对任意 $x,y,z\in M$，要求

$$
\begin{aligned}
\left(x\ast y\right)\ast z&=x\ast\left(y\ast z\right),\\
e\ast x&=x,\\
x\ast e&=x.
\end{aligned}
$$ {numbered=false}

若每个元素还有双侧逆元，就得到群。交换律是可以另加的条件。
:::

::: example {#ex-cat-two-units title="同一底集上的两个单位元"}
在 $M=\mathcal P\left(X\right)$ 上，并和交都满足结合律，但它们各自的单位元不同。

| $S$ | $S\cup\varnothing$ | $S\cap X$ | $S\cup X$ | $S\cap\varnothing$ |
| --- | --- | --- | --- | --- |
| $\varnothing$ | $\varnothing$ | $\varnothing$ | $X$ | $\varnothing$ |
| $A$ | $A$ | $A$ | $X$ | $\varnothing$ |
| $B$ | $B$ | $B$ | $X$ | $\varnothing$ |
| $X$ | $X$ | $X$ | $X$ | $\varnothing$ |

前两列运算都原样返回输入，后两列都抹去了输入的差别。于是逐日累计至少来过一天的人时应从空名单开始，累计每天都来的人时应从全体名单开始。
:::

::: proposition {#prop-cat-unit title="固定运算的单位元唯一"}
同一二元运算至多有一个双侧单位元。
:::

::: proof
设 $e,u$ 都是单位元。按 $e$ 的左单位律，$e\ast u=u$。按 $u$ 的右单位律，$e\ast u=e$。故 $e=u$。
:::

::: example {#ex-cat-one-sided title="双侧单位元的必要性"}
在 $\left\{0,1\right\}$ 上定义 $x\ast y=y$。任意元素都满足左单位律。若存在右单位元 $u$，则对所有 $x$ 都有 $x=x\ast u=u$，与 $0\ne1$ 矛盾。
:::

## 子结构与封闭性 {#sec-cat-substructure}

要在子集 $N\subseteq M$ 上沿用原来的二元运算，必须对每个 $x,y\in N$ 都有 $x\ast y\in N$。若原结构指定了常量，子结构还要包含这些常量。例如子幺半群必须含有原来的单位元。若只指定二元关系 $R$，则在 $N$ 上取限制 $R\cap(N\times N)$。

还要检查限制后的结构是否仍满足所要求的公理。例如 $\NN\subseteq\ZZ$ 含有加法单位元 $0$，且对加法封闭，因此是加法子幺半群。但 $1$ 的加法逆元 $-1$ 不属于 $\NN$，所以它不是 $\ZZ$ 的加法子群。

::: example {#ex-cat-substructure title="只保留部分名单"}
在并运算下，$\left\{\varnothing,A,X\right\}$ 包含单位元，任意两项的并都在其中，因此是子幺半群。结合律直接从原结构继承。

去掉 $X$，再加入 $B$，得到 $\left\{\varnothing,A,B\right\}$。这次 $A\cup B=X$ 超出范围。若仅保留包含关系，三张名单仍组成偏序集。
:::

## 运算诱导的偏序 {#sec-cat-join-order}

在名单中，判断 $S\subseteq T$ 只需检查 $S\cup T=T$。把这个观察推广，就能从一种运算恢复出一种关系。

::: theorem {#thm-cat-induced-order title="由交换、结合、幂等的运算得到偏序"}
设二元运算 $\vee$ 满足交换律、结合律和幂等律 $x\vee x=x$。规定 $x\preceq y$ 当且仅当 $x\vee y=y$。则 $\preceq$ 是偏序，且 $x\vee y$ 是 $x,y$ 的最小上界。
:::

::: proof
幂等律给出自反性。若 $x\vee y=y$ 且 $y\vee x=x$，由交换律得 $x=y$。若 $x\preceq y$ 且 $y\preceq z$，则

$$
\begin{aligned}
x\vee z&=x\vee\left(y\vee z\right)\\
&=\left(x\vee y\right)\vee z\\
&=y\vee z\\
&=z.
\end{aligned}
$$ {numbered=false}

这就证明了传递性。由结合律和幂等律，$x\vee\left(x\vee y\right)=x\vee y$，交换 $x,y$ 可得另一个上界条件。若 $u$ 是共同上界，则

$$
\begin{aligned}
\left(x\vee y\right)\vee u&=x\vee\left(y\vee u\right)\\
&=x\vee u\\
&=u.
\end{aligned}
$$ {numbered=false}

故 $x\vee y\preceq u$，最小性成立。
:::

::: example {#ex-cat-lcm title="最小公倍数与整除偏序"}
在正整数上取 $x\vee y=\lcm\left(x,y\right)$。两个数的公倍数与排列次序无关，故运算可交换。一个数与自身的最小公倍数就是它本身，故运算幂等。为验证结合律，注意对任意正整数 $m$，

$$
\lcm(x,y)\mid m
\quad\Leftrightarrow\quad (x\mid m)\land(y\mid m).
$$ {numbered=false}

所以 $\lcm(\lcm(x,y),z)$ 与 $\lcm(x,\lcm(y,z))$ 的正倍数都恰好是 $x,y,z$ 的公倍数。两者互相整除，因而相等。由于 $\lcm\left(x,y\right)=y$ 等价于 $x$ 整除 $y$，得到的是 @ref(sec-sets-hasse) 中的整除偏序。比如 $4$ 与 $6$ 互不可比，最小上界为 $12$。
:::

::: exercise {#ex-cat-intersection-order title="把并换成交"}
若在幂集上用交运算定义 $S\preceq T$ 当且仅当 $S\cap T=T$，所得偏序的最小元和最大元分别是什么？
:::

::: solution {fold="closed"}
条件等价于 $S\supseteq T$，所以顺序与通常的包含序相反。全体名单 $X$ 是最小元，空名单是最大元。此时 $A$ 和 $B$ 的最小上界为 $\varnothing$。
:::
