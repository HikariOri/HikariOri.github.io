---
id: ch-cat-categories
title: 范畴与态射
---

# 范畴与态射

先把同学映到小组，再把小组映到教室，就能沿两条箭头找到每位同学的教室。若两条箭头都要求保持结构，接起来以后还满足这个要求吗？

## 态射的源、靶与复合 {#sec-cat-compose}

::: proposition {#prop-cat-composition title="幺半群同态的复合仍是同态"}
设 $f\colon M\to N$ 和 $g\colon N\to P$ 都是幺半群同态。则 $g\circ f\colon M\to P$ 也是幺半群同态。
:::

::: proof
分别用 $\ast,\diamond,\bullet$ 记三个运算。先用 $f$ 的同态条件，再用 $g$ 的同态条件，得到

$$
\begin{aligned}
\left(g\circ f\right)\left(x\ast y\right)
&=g\left(f\left(x\ast y\right)\right)\\
&=g\left(f\left(x\right)\diamond f\left(y\right)\right)\\
&=g\left(f\left(x\right)\right)\bullet g\left(f\left(y\right)\right).
\end{aligned}
$$ {numbered=false}

单位元沿 $e_M\mapsto e_N\mapsto e_P$ 传递，因此两个条件都成立。
:::

::: example {#ex-cat-composition title="从名单到教室"}
设 $X=\{a,b\}$ 为同学集合，$Y=\{r,s\}$ 为小组集合，$Z=\{101,102\}$ 为教室集合。按人查组的函数 $f\colon X\to Y$ 和按组查教室的函数 $g\colon Y\to Z$ 满足

$$
\begin{aligned}
f(a)&=f(b)=r,\\
g(r)&=101,\quad g(s)=102.
\end{aligned}
$$ {numbered=false}

名单 $\left\{a,b\right\}$ 经 $f_*$ 变成 $\left\{r\right\}$，再经 $g_*$ 变成 $\left\{101\right\}$。复合映射 $g_*\circ f_*$ 依然保持并和空集。
:::

## 范畴的公理 {#sec-cat-category}

::: definition {#def-cat-category title="范畴"}
一个**范畴** $\mathcal C$ 有对象以及对象之间的**态射**（morphism）。每个态射有指定的源和靶。记 $f\colon A\to B$，读作从 $A$ 到 $B$ 的态射。若任意两个固定对象之间的态射组成集合，称该范畴为**局部小范畴**（locally small category）。本篇只讨论这种情形，记这个态射集为 $\Hom_{\mathcal C}\left(A,B\right)$。

- 若 $f\colon A\to B$、$g\colon B\to C$，就有指定的复合 $g\circ f\colon A\to C$。
- 每个对象 $A$ 有恒等态射 $1_A\colon A\to A$。任意 $f\colon A\to B$ 满足 $1_B\circ f=f=f\circ1_A$。
- 对可依次复合的 $f,g,h$，有结合律 $\left(h\circ g\right)\circ f=h\circ\left(g\circ f\right)$。
:::

写 $g\circ f$ 时先走 $f$。若 $f$ 的靶与 $g$ 的源不同，这个复合就没有定义。所有对象合起来可能构成真类，例如所有集合。以上只要求固定源和靶后的态射构成集合 [@leinster-basic]。

| 范畴 | 对象 | 态射 |
| --- | --- | --- |
| $\mathbf{Set}$ | 集合 | 函数 |
| $\mathbf{Pos}$ | 偏序集 | 保序映射 |
| $\mathbf{Mon}$ | 幺半群 | 保持运算与单位元的同态 |
| $\mathbf{Vect}_K$ | 域 $K$ 上的向量空间 | $K$ 线性映射 |

这些例子的复合都是函数复合。验证一个这样的范畴时，还要检查恒等函数符合要求，并检查复合仍在允许的映射中。@ref(prop-cat-composition) 完成了 $\mathbf{Mon}$ 的后一项检查。

## 偏序集及其诱导范畴 {#sec-cat-thin}

::: example {#ex-cat-order-category title="把整除关系看成箭头"}
在 $\mathbf{Pos}$ 中，整除偏序整体是一个对象。换一个做法，把每个正整数当作对象，当且仅当 $m$ 整除 $n$ 时放一条箭头 $m\to n$。

自反性给出恒等态射。传递性保证 $2\to6$ 与 $6\to12$ 可以复合成 $2\to12$。每对对象之间至多有一条态射，所以只要起点、终点相同，复合的结果就相同。结合律与单位律随之成立。
:::

用同样的方法，每个偏序集都给出一个范畴。这里的箭头记录比较关系。$2\to12$ 的含义已经由整除性确定，无须给数字 $2$ 添上任何内部元素。

::: example {#ex-cat-one-object title="单对象范畴与幺半群"}
取唯一对象 $\star$，令它到自身的态射为所有自然数，复合规定为 $m\circ n=m+n$。恒等态射为 $0$，结合律来自加法结合律。这个范畴只有一个对象，却有无穷多条态射。

更一般地，给定幺半群 $(M,\ast,e)$，取唯一对象 $\star$，令 $\Hom(\star,\star)=M$，规定 $g\circ f=g\ast f$、$1_\star=e$。范畴公理正好化为结合律和左右单位律。

反过来，任意单对象范畴中所有态射都能相互复合，因此态射集以复合作运算、以唯一对象的恒等态射作单位元，就构成幺半群。若其中每个态射都可逆，就得到群。一般把每个态射都可逆的范畴称为**群胚**（groupoid）。

:::

## 交换图与路径复合 {#sec-cat-commuting}

图中两条从同一对象出发、到达同一对象的指定路径给出相同的复合态射，就说这两条路径交换。对三角形 $A\xrightarrow{f} B\xrightarrow{g} C$ 和 $h\colon A\to C$，需要检验 $g\circ f=h$。

::: example {#ex-cat-parallel title="起点和终点相同还不够"}
在 $\mathbf{Set}$ 中取三个对象都为 $\ZZ$，令 $f\left(n\right)=n+1$，$g\left(n\right)=2n$。若 $h\left(n\right)=2n+2$，则三角形交换。若把 $h$ 换成 $n\mapsto2n+1$，只取 $n=0$ 就能看出两条路分别给出 $2$ 和 $1$。
:::

## 同构与逆态射 {#sec-cat-inverse}

::: definition {#def-cat-iso title="同构态射"}
若对 $f\colon A\to B$ 存在 $g\colon B\to A$，满足 $g\circ f=1_A$ 和 $f\circ g=1_B$，则称 $f$ 为同构，记对象之间的关系为 $A\cong B$。
:::

::: proposition {#prop-cat-inverse title="逆态射唯一"}
若 $g,h$ 都是 $f$ 的双侧逆，则 $g=h$。
:::

::: proof
只用单位律和结合律就能逐步变形。

$$
\begin{aligned}
g&=g\circ1_B\\
&=g\circ\left(f\circ h\right)\\
&=\left(g\circ f\right)\circ h\\
&=1_A\circ h\\
&=h.
\end{aligned}
$$ {numbered=false}
:::

::: example {#ex-cat-pos-iso title="整除偏序中的同构"}
在正整数的整除范畴中，若 $m,n$ 同构，必须既有 $m\mid n$ 又有 $n\mid m$，故 $m=n$。反过来相等时有恒等态射。这个例子中，同构对象只能是相同的对象。
:::

::: exercise {#ex-cat-inverse-one-way title="单侧逆与同构"}
在 $\mathbf{Set}$ 中令 $i\colon\left\{0\right\}\to\left\{0,1\right\}$ 为包含映射，$p$ 为反方向唯一的函数。分别计算两个复合，判断 $i$ 是否为同构。
:::

::: solution {fold="closed"}
$p\circ i$ 把 $0$ 送回 $0$，是恒等映射。$i\circ p$ 把 $1$ 也送到 $0$，并非恒等映射。任何反方向的函数都只能是 $p$，故 $i$ 没有双侧逆。
:::
