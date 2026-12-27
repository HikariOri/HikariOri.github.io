---
id: ch-cat-practice
title: 数学结构与范畴论综合习题
---

# 数学结构与范畴论综合习题

前四题练习判断结构和映射，接着四题练习复合与自然性，最后四题练习用泛性质确定态射。遇到「存在唯一」时，尝试把存在性和唯一性分成两段来写。

## 结构与映射 {#sec-cat-practice-maps}

::: exercise {#ex-cat-practice-monoid title="两种运算的单位元"}
取 $D=\left\{1,2,3,6\right\}$。以最大公因数和最小公倍数分别为运算，说明它们各自给出幺半群，并找出单位元。
:::

::: solution {fold="closed"}
$D$ 恰是 $6$ 的全部正因数。两个正因数的最大公因数和最小公倍数仍整除 $6$，故两种运算都封闭。三数依次取最大公因数，结果总是三数的最大公因数，因而与括号无关。最小公倍数同理。对任意 $d\in D$，有 $\gcd\left(d,6\right)=d$ 和 $\lcm\left(d,1\right)=d$。由交换律，单位元分别是 $6$ 和 $1$。
:::

::: exercise {#ex-cat-practice-closure title="非空子集的并"}
设 $X$ 至少有两个元素。它的全体非空子集在并运算下封闭吗？是否有单位元？
:::

::: solution {fold="closed"}
任取非空子集 $A,B$。因 $A\subseteq A\cup B$ 且 $A\ne\varnothing$，故 $A\cup B\ne\varnothing$，运算封闭。若有单位元 $E$，对每个 $x\in X$ 都应有 $E\cup\left\{x\right\}=\left\{x\right\}$，所以 $E$ 包含于每个单元素集。任选两个不同的元素，就推出 $E=\varnothing$，与非空条件冲突。
:::

::: exercise {#ex-cat-practice-counting title="把名单换成人数"}
设 $X=\left\{a,b\right\}$，给 $\mathcal P\left(X\right)$ 配备并运算。将 $S$ 送到 $\left|S\right|$，目标取自然数加法幺半群。这个映射是同态吗？若目标运算改成取最大值呢？
:::

::: solution {fold="closed"}
取 $S=T=\left\{a\right\}$，并集人数为 $1$，两个人数相加为 $2$。改用最大值后，取 $S=\left\{a\right\}$、$T=\left\{b\right\}$，并集人数为 $2$，两个人数的最大值为 $1$。两个版本都保持单位元，也都保序，但都没有保持指定的二元运算。
:::

::: exercise {#ex-cat-practice-union title="保持并的映射的刻画"}
设 $X$ 有限，$h\colon\mathcal P\left(X\right)\to\mathcal P\left(Y\right)$ 保持空集和二元并。证明 $h$ 由它在单元素集上的值唯一决定。何时存在 $f\colon X\to Y$ 使 $h=f_*$？
:::

::: solution {fold="closed"}
把 $S$ 写成全部单元素子集的并。有限次使用保持并的条件，就得到

$$
h\left(S\right)=\bigcup_{x\in S}h\left(\left\{x\right\}\right).
$$ {numbered=false}

当 $S$ 为空时，等式来自保持空集。若 $h=f_*$，每个 $h\left(\left\{x\right\}\right)$ 都恰有一个元素。反过来，若此条件成立，把这个唯一元素记作 $f\left(x\right)$，代回上式即得 $h=f_*$。

对照实验，若 $X,Y$ 都恰有两个元素，任意给两张单人名单各指定一个 $Y$ 的子集，就能由上式定义 $h$。它保持空集，而把 $S\cup T$ 中的单元素集按来自 $S$ 或 $T$ 分组，便得 $h(S\cup T)=h(S)\cup h(T)$。每张单人名单有四个候选像，故共有 $4^2=16$ 个同态。其中像都为单元素集的有 $2^2=4$ 个，恰好对应四个函数 $X\to Y$。

有限性用在将 $S$ 写成有限并这一步。若 $X=\NN$、$Y=\{r\}$，规定有限子集的像为空集，无限子集的像为 $Y$。两个集合的并为无限集当且仅当至少一个为无限集，故此映射保持二元并和空集。它在所有单元素集上的值与恒为空集的映射相同，在 $\NN$ 上的值却不同。
:::

## 复合与自然性 {#sec-cat-practice-functors}

::: exercise {#ex-cat-practice-group title="单对象群胚与群"}
把幺半群 $M$ 按 @ref(ex-cat-one-object) 看作只有一个对象的范畴。证明每个态射都是同构当且仅当 $M$ 是群。
:::

::: solution {fold="closed"}
态射 $x$ 的逆态射 $y$ 要求 $y\ast x=e$ 且 $x\ast y=e$。这两式正是 $y$ 为 $x$ 的双侧逆元的条件。对每个 $x$ 都能找到这样的 $y$，就是幺半群成为群所需的条件。
:::

::: exercise {#ex-cat-practice-pos-functor title="偏序之间的函子"}
把两个偏序集 $P,Q$ 分别看成范畴。给定对象映射 $F\colon P\to Q$，证明它可以扩充为函子当且仅当它保序，并说明扩充为何唯一。
:::

::: solution {fold="closed"}
若已有函子，$x\le y$ 给出箭头 $x\to y$，所以必须有 $F\left(x\right)\to F\left(y\right)$，即映射保序。若映射保序，目标箭头存在且唯一，函子在态射上的取值随之确定。恒等和复合的两边各有相同的源与靶，由唯一性自动相等。
:::

::: exercise {#ex-cat-practice-natural title="空集与自然性"}
给每个集合 $X$ 指定函数 $\epsilon_X\colon X\to\mathcal P\left(X\right)$，将每个元素送到空集。它们是否给出从恒等函子到协变幂集函子的自然变换？
:::

::: solution {fold="closed"}
对任意 $f\colon X\to Y$ 和 $x\in X$，先写空名单再取像，结果是空集。先求 $f\left(x\right)$ 再写空名单，结果也是空集。$X$ 为空时两个复合都是同一个空函数。因此自然性对每个 $f$ 成立。
:::

::: exercise {#ex-cat-practice-classify title="自然变换的分类"}
分类所有从集合范畴的恒等函子到协变幂集函子的自然变换。提示，先考虑单元素集 $E=\left\{\star\right\}$，再用函数 $i_x\colon E\to X$ 指定 $x$。
:::

::: solution {fold="closed"}
$\eta_E\left(\star\right)$ 只有两个候选值，空集或 $E$。任取 $x\in X$，令 $i_x\left(\star\right)=x$。自然性强制

$$
\eta_X\left(x\right)
=\left(i_x\right)_*\left(\eta_E\left(\star\right)\right).
$$ {numbered=false}

第一种选择使所有输出都为空，第二种选择使所有输出都为 $\left\{x\right\}$。空集上的分量也没有额外选择。由上一题和 @ref(ex-cat-singleton)，两种方案确实都成立。
:::

## 泛性质 {#sec-cat-practice-universal}

::: exercise {#ex-cat-practice-point title="只用一行记录来测试积"}
在集合范畴中，给定 $p\colon P\to A$ 和 $q\colon P\to B$。若只对单元素集 $X$ 检查积的泛性质，并且所有测试都通过，能推出它们构成积吗？
:::

::: solution {fold="closed"}
可以。取 $E=\{\star\}$。任意 $a\in A,b\in B$ 分别确定从 $E$ 出发的两个函数。测试通过，意味着恰有一个 $z\in P$ 使 $p(z)=a$ 且 $q(z)=b$。

**存在性**　给定 $f\colon X\to A$ 与 $g\colon X\to B$，对每个 $x\in X$ 取与 $(f(x),g(x))$ 对应的唯一元素作为 $h(x)$。这样便定义了函数 $h\colon X\to P$，且 $p\circ h=f$、$q\circ h=g$。

**唯一性**　若 $k$ 也满足这两个等式，则 $k(x)$ 与 $h(x)$ 对应同一对坐标。由单元素集上的唯一性，逐点有 $k(x)=h(x)$，故 $k=h$。

若 $X$ 为空，唯一的空函数已满足要求。若 $A$ 或 $B$ 为空，给定的投影迫使 $P$ 为空，能够同时给出 $f,g$ 的 $X$ 也只能为空。以上论证依赖集合中逐点定义函数的方式，不能直接推广到任意范畴。
:::

::: exercise {#ex-cat-practice-divisibility title="在整除范畴里找余积"}
求正整数按整除排列时 $8,12$ 的余积，并用箭头条件解释为什么 $48$ 不行。
:::

::: solution {fold="closed"}
两条入射箭头要求候选数是公倍数。对任意公倍数 $n$，还要求从候选数到 $n$ 有箭头，即候选数整除每个公倍数。所以余积是 $24$。取 $n=24$，从 $48$ 到 $24$ 没有箭头，故 $48$ 失败。
:::

::: exercise {#ex-cat-practice-empty-product title="与终对象取积"}
设 $\mathcal C$ 有终对象 $1$。证明对每个对象 $A$，可以用 $A$ 自身作 $A$ 与 $1$ 的积。明确写出投影和配对态射。
:::

::: solution {fold="closed"}
取投影 $1_A\colon A\to A$ 和唯一态射 $u\colon A\to1$。给定 $f\colon X\to A$、$g\colon X\to1$，取 $h=f$。第一条投影等式成立，第二条由 $u\circ f$ 与 $g$ 都指向终对象且源相同得到。若有另一条解 $k$，则 $k=1_A\circ k=f$，故唯一。
:::

::: exercise {#ex-cat-practice-diagonal title="两列都是自己"}
设 $A\times A$ 有投影 $p,q$。证明存在唯一的 $\Delta_A\colon A\to A\times A$，使两条投影都还原恒等态射。在集合范畴中写出它的公式，并验证对 $f\colon A\to B$ 有 $\left(f\times f\right)\circ\Delta_A=\Delta_B\circ f$。
:::

::: solution {fold="closed"}
在积的定义中取 $X=A$，两条给定态射都取 $1_A$。泛性质立即给出唯一的 $\Delta_A=\left\langle1_A,1_A\right\rangle$。在集合中它把 $a$ 送到 $\left(a,a\right)$。让 $f\times f$ 分别作用在两个坐标上，则等式两边都把 $a$ 送到 $\left(f\left(a\right),f\left(a\right)\right)$。这又是一张自然性方块。
:::
