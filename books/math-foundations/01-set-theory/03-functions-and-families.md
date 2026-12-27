---
id: ch-sets-functions-families
title: "函数与映射"
---

# 函数与映射

知道一个实数的平方是 $4$，能还原这个数吗？它可能是 $2$，也可能是 $-2$。如果事先知道输入非负，答案就只有一个。再把问题换成「哪些实数的平方等于 $-1$」，这次连一个答案都找不到。

这三个问题用的是同一个公式。要解释答案个数为什么不同，需要同时看**允许输入哪些数、约定在哪个集合里寻找输出，以及每个输入怎样对应到输出**。

## 从二元关系到函数 {#sec-sets-functions}

在 @ref(def-sets-relation) 中，从 $X$ 到 $Y$ 的二元关系是 $X\times Y$ 的子集。画成箭头图时，一个点可以没有出箭头，也可以有好几条。要让关系表示一次确定的计算，每个输入就必须恰好发出一条箭头。

::: definition {#def-sets-function title="函数与图像"}
从集合 $X$ 到集合 $Y$ 的**函数**或**映射** $f\colon X\to Y$ 由定义域 $X$、陪域 $Y$ 以及图像 $\Gamma_f\subseteq X\times Y$ 确定。图像满足

$$
\forall x\in X,\quad \exists! y\in Y,\quad
\left(x,y\right)\in\Gamma_f.
$$ {#eq-sets-function}

符号 $\exists!$ 表示「存在且唯一」。与 $x$ 对应的这个 $y$ 记为 $f\left(x\right)$。所有实际出现的输出组成**值域**

$$
f\left(X\right)=\left\{f\left(x\right)\mid x\in X\right\}\subseteq Y.
$$ {numbered=false}
:::

这里采用指定陪域的约定。比较两个映射时，要核对定义域、陪域和逐点取值 [@halmos-naive-set-theory; @enderton-set-theory]。

::: example {#ex-sets-relation-function title="函数的判定"}
取 $X=\left\{1,2\right\}$，$Y=\left\{a,b\right\}$。比较三个关系。

- $\left\{\left(1,a\right),\left(2,a\right)\right\}$ 定义了函数。两个输入共用输出 $a$，值域只有 $\left\{a\right\}$。
- $\left\{\left(1,a\right)\right\}$ 漏掉了输入 $2$，不满足存在性。
- $\left\{\left(1,a\right),\left(1,b\right),\left(2,b\right)\right\}$ 给输入 $1$ 指定了两个输出，不满足唯一性。
:::

## 单射、满射与双射 {#sec-sets-injections}

从输出端看，每个点收到几条箭头？把「至多一条」和「至少一条」分开，就得到两种可以独立判断的性质。

::: definition {#def-sets-inj-surj-bij title="单射、满射与双射"}
设 $f\colon X\to Y$。

- **单射**（injection）要求每个 $y\in Y$ 至多对应一个输入。即对任意 $u,v\in X$，若 $f\left(u\right)=f\left(v\right)$，则 $u=v$。
- **满射**（surjection）要求每个 $y\in Y$ 至少对应一个输入。等价地，$f\left(X\right)=Y$。
- **双射**（bijection）同时满足上述两条，每个 $y\in Y$ 恰好对应一个输入。
:::

![左图有输出未被命中，中图有两个输入指向同一点，右图每个输出恰好收到一条箭头](../assets/figures/fig-sets-mapping.svg) {#fig-sets-mapping caption="从陪域 Y 看每个点收到几条箭头。左图双圈处没有箭头，中图双圈处有两条，右图每个点恰有一条。"}

::: example {#ex-sets-square-domains title="平方映射的单射性与满射性"}
令 $P=\left[0,+\infty\right)$。下列四个映射都按 $x\mapsto x^2$ 计算。

| 映射 | 单射 | 满射 | 判断依据 |
| --- | --- | --- | --- |
| $\RR\to\RR$ | 否 | 否 | $2$ 与 $-2$ 同像，$-1$ 没有对应的输入 |
| $\RR\to P$ | 否 | 是 | 每个 $y\in P$ 都有非负平方根 |
| $P\to\RR$ | 是 | 否 | 非负输入由平方唯一确定，仍取不到负值 |
| $P\to P$ | 是 | 是 | 每个 $y\in P$ 恰好对应 $\sqrt{y}$ |

把陪域缩到实际值域可以得到满射。要消除重合的输出，还要从每组同像的输入中至多保留一个。
:::

**有限集的计数检验**　若 $X,Y$ 是有限集，存在单射 $X\to Y$ 当且仅当 $\left\lvert X\right\rvert\leq\left\lvert Y\right\rvert$。当 $Y\ne\emptyset$ 时，存在满射当且仅当 $\left\lvert X\right\rvert\geq\left\lvert Y\right\rvert$。若 $Y=\emptyset$，只有 $X=\emptyset$ 时才有这样的函数。

两个有限集等大时，每个输入发出一条箭头，输出端只要没有重合就一定没有遗漏，反过来也成立。因此单射、满射、双射三者等价。无限集上要小心，例如正整数上的后继映射 $n\mapsto n+1$ 是单射，却漏掉了 $1$。

## 复合与可逆性 {#sec-sets-composition}

### 映射的复合次序

给定 $f\colon X\to Y$ 与 $g\colon Y\to Z$，先做 $f$，再做 $g$，得到**复合映射**

$$
g\circ f\colon X\to Z,\qquad
\left(g\circ f\right)\left(x\right)=g\left(f\left(x\right)\right).
$$ {numbered=false}

::: example {#ex-sets-compose-order title="映射复合的非交换性"}
取实数上的两个函数 $f\left(x\right)=x^2$ 和 $g\left(x\right)=x+1$。两种顺序都可以复合，但

$$
\begin{aligned}
\left(g\circ f\right)\left(2\right)&=2^2+1=5,\\
\left(f\circ g\right)\left(2\right)&=\left(2+1\right)^2=9.
\end{aligned}
$$ {numbered=false}

一个输入就足以说明两个复合映射不同。
:::

复合一般不能交换顺序，却可以改变分组。若 $h\colon Z\to W$，则 $h\circ\left(g\circ f\right)$ 与 $\left(h\circ g\right)\circ f$ 都把 $x$ 送到 $h\left(g\left(f\left(x\right)\right)\right)$。这就是复合的结合律。

### 左逆与右逆

恒等映射 $\operatorname{id}_X$ 把每个 $x\in X$ 送回自身。给定 $f\colon X\to Y$ 和 $g\colon Y\to X$，有两种不同的往返检验。

- 若 $g\circ f=\operatorname{id}_X$，称 $g$ 为 $f$ 的**左逆**（left inverse）。每个输入都能还原，因此 $f$ 必为单射。
- 若 $f\circ g=\operatorname{id}_Y$，称 $g$ 为 $f$ 的**右逆**（right inverse）。每个目标 $y$ 都能由 $g\left(y\right)$ 产生，因此 $f$ 必为满射。

::: example {#ex-sets-square-root-section title="平方映射的可逆性"}
取 $f\colon\RR\to P$ 为平方映射，$g\colon P\to\RR$ 为非负平方根映射。先开平方再平方，对任意 $y\in P$ 都有

$$
f\left(g\left(y\right)\right)=\left(\sqrt y\right)^2=y.
$$ {numbered=false}

反过来，$g\left(f\left(x\right)\right)=\sqrt{x^2}=\left\lvert x\right\rvert$。输入 $-2$ 返回的是 $2$。所以 $g$ 是右逆，却不是左逆。
:::

### 可逆映射与双射

::: proposition {#prop-sets-bijection-inverse title="双射与可逆性的等价"}
映射 $f\colon X\to Y$ 是双射，当且仅当存在 $g\colon Y\to X$ 同时满足

$$
\begin{aligned}
g\circ f&=\operatorname{id}_X,\\
f\circ g&=\operatorname{id}_Y.
\end{aligned}
$$ {#eq-sets-inverse-cond}

此时 $g$ 唯一，称为 $f$ 的**逆映射**（inverse mapping），记作 $f^{-1}$。
:::

**证明思路**　试着把所有箭头反向。满射保证每个新起点都有箭头可走，单射保证走法唯一。

::: proof
**由双射构造逆映射**　对每个 $y\in Y$，存在唯一的 $x\in X$ 满足 $f\left(x\right)=y$。定义 $g\left(y\right)=x$，于是 $f\left(g\left(y\right)\right)=y$。对任意 $x\in X$，映到 $f\left(x\right)$ 的唯一输入就是 $x$，故 $g\left(f\left(x\right)\right)=x$。

**由左逆推出单射**　若 $f\left(u\right)=f\left(v\right)$，在两边作用 $g$ 得

$$
u=g\left(f\left(u\right)\right)=g\left(f\left(v\right)\right)=v.
$$ {numbered=false}

**由右逆推出满射**　任取 $y\in Y$，选 $x=g\left(y\right)$，就有 $f\left(x\right)=y$。

**唯一性**　如果 $g,h$ 都满足 @ref(eq-sets-inverse-cond)，则由结合律，

$$
\begin{aligned}
g&=g\circ\operatorname{id}_Y\\
 &=g\circ\left(f\circ h\right)\\
 &=\left(g\circ f\right)\circ h\\
 &=\operatorname{id}_X\circ h=h.
\end{aligned}
$$ {numbered=false}
:::

::: example {#ex-sets-inverse-shift title="从输出还原输入"}
设 $f\colon\RR\to\RR$，$f\left(x\right)=3x-2$。由 $y=3x-2$ 解出 $x=\left(y+2\right)/3$。令 $g\left(y\right)=\left(y+2\right)/3$，检验两个方向：

$$
\begin{aligned}
g\left(f\left(x\right)\right)&=\frac{3x-2+2}{3}=x,\\
f\left(g\left(y\right)\right)&=3\cdot\frac{y+2}{3}-2=y.
\end{aligned}
$$ {numbered=false}

由 @ref(prop-sets-bijection-inverse)，$f$ 为双射，$g=f^{-1}$。
:::

## 像与原像 {#sec-sets-images}

### 像与原像的定义

::: definition {#def-sets-image-preimage title="像与原像"}
设 $f\colon X\to Y$。给定 $A\subseteq X$，把 $A$ 中各元素的输出收集起来，得到 $A$ 的**像**

$$
f\left(A\right)=\left\{f\left(x\right)\mid x\in A\right\}.
$$ {numbered=false}

给定 $B\subseteq Y$，找出所有输出落在 $B$ 中的输入，得到 $B$ 的**原像**

$$
f^{-1}\left(B\right)=\left\{x\in X\mid f\left(x\right)\in B\right\}.
$$ {#eq-sets-preimage}
:::

::: example {#ex-sets-square-preimage title="平方映射下，一个区间的原像可以分成两段"}
设 $f\colon\RR\to\RR$，$f\left(x\right)=x^2$。先取 $A=\left\{-2,-1,0,1,2\right\}$。五个输入依次给出 $4,1,0,1,4$，相同的输出在集合中只出现一次，因此 $f\left(A\right)=\left\{0,1,4\right\}$。

反过来，给定输出区间 $B=\left[1,4\right]$，这次要在整个定义域中寻找输入。

$$
\begin{aligned}
x\in f^{-1}\left(B\right)
&\iff 1\leq x^2\leq 4\\
&\iff 1\leq\left\lvert x\right\rvert\leq 2\\
&\iff -2\leq x\leq-1\ \text{或}\ 1\leq x\leq 2.
\end{aligned}
$$ {numbered=false}

所以 $f^{-1}\left(B\right)=\left[-2,-1\right]\cup\left[1,2\right]$。只写正半轴上的区间会漏掉一半答案。
:::

![抛物线在高度 1 到 4 之间的两段分别投影到负半轴和正半轴](../assets/figures/sets-square-preimage.svg) {#fig-sets-square-preimage caption="先找水平带内的两段抛物线，再沿虚线向下投影。横轴上两段粗线合起来才是整个原像，四个端点都要保留。"}

**原像不要求逆映射存在**　在上例中，$f^{-1}\left(\left\{4\right\}\right)=\left\{-2,2\right\}$ 是一个集合。若把 $f^{-1}$ 理解为从实数到实数的逆函数，就无法给 $4$ 指定唯一的返回值。

### 像与交运算的关系

::: example {#ex-sets-image-collision title="两个不相交的集合有相同的像"}
仍取平方映射，令 $A=\left\{-1\right\}$，$B=\left\{1\right\}$。先交再取像得到空集，先取像再交却得到一个点。

$$
\begin{aligned}
f\left(A\cap B\right)&=f\left(\emptyset\right)=\emptyset,\\
f\left(A\right)\cap f\left(B\right)&=\left\{1\right\}.
\end{aligned}
$$ {numbered=false}

输出 $1$ 分别来自两个不同的输入。若要让它属于左边的集合，就必须找到**同一个输入**同时属于 $A$ 和 $B$。
:::

::: proposition {#prop-sets-image-preimage title="像与并、交运算"}
对任意 $f\colon X\to Y$ 和 $A,B\subseteq X$，都有

$$
\begin{aligned}
f\left(A\cup B\right)&=f\left(A\right)\cup f\left(B\right),\\
f\left(A\cap B\right)&\subseteq f\left(A\right)\cap f\left(B\right).
\end{aligned}
$$ {numbered=false}

第二式对**所有** $A,B$ 都取等号，当且仅当 $f$ 是单射。
:::

::: proof
**并集**　$y$ 来自 $A\cup B$ 中的某个输入，等价于它来自 $A$ 中的某个输入或 $B$ 中的某个输入。这正是右边并集的成员条件。

**交集的一般包含关系**　若 $y=f\left(x\right)$ 且 $x\in A\cap B$，则同一个 $x$ 既能证明 $y\in f\left(A\right)$，也能证明 $y\in f\left(B\right)$。

**单射足以保证反向包含**　若 $y\in f\left(A\right)\cap f\left(B\right)$，则有 $a\in A$ 和 $b\in B$ 使 $f\left(a\right)=y=f\left(b\right)$。单射性给出 $a=b$，所以 $a\in A\cap B$，从而 $y\in f\left(A\cap B\right)$。

**必要性**　若 $f$ 不是单射，取两个不同的同像元素 $a,b$。令 $A=\left\{a\right\}$，$B=\left\{b\right\}$。左边为空，右边包含 $f\left(a\right)$，因此等式不可能对所有子集都成立。
:::

::: example {#ex-sets-image-intersection title="用单射性把两次求像化为一次"}
取 $f\left(x\right)=3x-2$，$A=\left[0,3\right]$，$B=\left[2,5\right]$。由 @ref(ex-sets-inverse-shift) 知 $f$ 是单射。先交再取像，只需计算一个区间。

$$
f\left(A\right)\cap f\left(B\right)
=f\left(\left[2,3\right]\right)=\left[4,7\right].
$$ {numbered=false}

分别计算也能核对结果。两个像为 $\left[-2,7\right]$ 与 $\left[4,13\right]$，交集恰为 $\left[4,7\right]$。
:::

### 补集与全集的选取

若 $f$ 是单射，$A$ 与 $X\setminus A$ 的像互不相交，合起来恰好覆盖 $f\left(X\right)$。因此

$$
f\left(X\setminus A\right)=f\left(X\right)\setminus f\left(A\right).
$$ {numbered=false}

若把右边的全集换成 $Y$，还要保证 $f\left(X\right)=Y$。事实上，取 $A=\emptyset$ 就能看出满射性是必要的。

::: example {#ex-sets-complement-range title="陪域中多出的一个点"}
设 $X=\left\{1,2\right\}$，$Y=\left\{a,b,c\right\}$，$f$ 依次把 $1,2$ 映到 $a,b$。取 $A=\left\{1\right\}$，则

$$
\begin{aligned}
f\left(X\setminus A\right)&=\left\{b\right\},\\
Y\setminus f\left(A\right)&=\left\{b,c\right\}.
\end{aligned}
$$ {numbered=false}

多出的 $c$ 根本没有输入能到达。将陪域缩到 $\left\{a,b\right\}$ 后，两边就相等了。
:::

### 原像对集合运算的保持性

::: proposition {#prop-sets-preimage-ops title="原像保持并、交与补"}
给定任意 $f\colon X\to Y$ 和 $B,C\subseteq Y$，有

$$
\begin{aligned}
f^{-1}\left(B\cup C\right)&=f^{-1}\left(B\right)\cup f^{-1}\left(C\right),\\
f^{-1}\left(B\cap C\right)&=f^{-1}\left(B\right)\cap f^{-1}\left(C\right),\\
f^{-1}\left(Y\setminus B\right)&=X\setminus f^{-1}\left(B\right).
\end{aligned}
$$ {#eq-sets-preimage-ops}
:::

::: proof
固定 $x\in X$，它的输出只有一个。以交集为例，

$$
\begin{aligned}
x\in f^{-1}\left(B\cap C\right)
&\iff f\left(x\right)\in B\cap C\\
&\iff f\left(x\right)\in B\ \text{且}\ f\left(x\right)\in C\\
&\iff x\in f^{-1}\left(B\right)\cap f^{-1}\left(C\right).
\end{aligned}
$$ {numbered=false}

将「且」换成「或」即得到并集公式。对于补集，$f\left(x\right)\notin B$ 等价于 $x\notin f^{-1}\left(B\right)$，恰好给出最后一式。
:::

::: example {#ex-sets-outside-band title="用原像求区间外的输入"}
沿用 @ref(ex-sets-square-preimage) 的平方映射。哪些 $x$ 满足 $x^2<1$ 或 $x^2>4$？这等价于输出不在 $\left[1,4\right]$ 中。由 @ref(eq-sets-preimage-ops)，将已求出的两段区间在实轴上取补，得到

$$
\left(-\infty,-2\right)\cup\left(-1,1\right)\cup\left(2,+\infty\right).
$$ {numbered=false}
:::

这种逐点判断也适用于任意多个集合，见 @ref(sec-sets-families)。在概率论中，若随机变量 $Z$ 记录一次试验的数值结果，事件「结果落在 $B$ 中」就是样本空间中的原像 $Z^{-1}\left(B\right)$。拓扑学也用原像刻画连续性，要求每个开集的原像都是开集。

## 限制、延拓与纤维 {#sec-sets-fibers}

### 缩小与扩大定义域

::: definition {#def-sets-restriction title="限制与延拓"}
给定 $f\colon X\to Y$ 和 $S\subseteq X$，只保留 $S$ 中的输入，陪域和取值规则不变，就得到**限制** $f|_S\colon S\to Y$。

若 $X\subseteq D$ 且 $F\colon D\to Y$ 满足 $F|_X=f$，则称 $F$ 为 $f$ 在 $D$ 上的**延拓**。
:::

::: example {#ex-sets-extensions title="同一个限制可以有不同的延拓"}
在非负实数上给定 $u\left(x\right)=x$，陪域取 $\RR$。实数上的恒等函数和绝对值函数都延拓了 $u$，因为两者在非负半轴上一致。它们在 $-1$ 处分别取 $-1$ 和 $1$。原函数没有指定负半轴上的取值。
:::

### 把同像的输入分成一组

::: definition {#def-sets-fiber title="纤维"}
映射 $f\colon X\to Y$ 在 $y\in Y$ 处的**纤维**是单点集的原像

$$
F_y=f^{-1}\left(\left\{y\right\}\right)
=\left\{x\in X\mid f\left(x\right)=y\right\}.
$$ {numbered=false}
:::

::: example {#ex-sets-square-fibers title="平方映射的三种纤维"}
对于实数到实数的平方映射，$F_{-1}=\emptyset$，$F_0=\left\{0\right\}$，$F_4=\left\{-2,2\right\}$。空纤维说明它不是满射，含两个元素的纤维说明它不是单射。
:::

令 $u\sim_f v$ 表示 $f\left(u\right)=f\left(v\right)$。等号的自反性、对称性与传递性使 $\sim_f$ 成为等价关系。每个 $x$ 的等价类恰为 $F_{f\left(x\right)}$，所以所有非空纤维构成 $X$ 的一个划分。

**商映射**（quotient map） $q$ 把元素送到它所属的等价类。原映射可以分三步完成：

$$
X\xrightarrow{q}X/{\sim_f}
\xrightarrow{\bar f}f\left(X\right)
\xrightarrow{\iota}Y.
$$ {numbered=false}

第一步取等价类。第二步令 $\bar f\left(\left[x\right]\right)=f\left(x\right)$，同一个类中的代表元给出相同的值，所以定义与代表元的选择无关。不同类的输出不同，每个实际输出都对应一个类，故 $\bar f$ 是双射。最后一步 $\iota$ 是包含映射。

例如在平方映射下，$-2$ 和 $2$ 先进入同一个类 $\left\{-2,2\right\}$，这个类再对应到唯一的值 $4$。

## 函数空间与示性函数 {#sec-sets-function-space}

::: definition {#def-sets-function-space title="函数空间"}
从 $X$ 到 $Y$ 的所有映射组成一个集合，记为

$$
Y^X=\left\{f\mid f\colon X\to Y\right\}.
$$ {#eq-sets-function-space}
:::

若 $X$ 有 $m$ 个元素，$Y$ 有 $n$ 个元素，每个输入都能独立选择 $n$ 种输出之一，因此共有 $n^m$ 个函数。若 $X=\emptyset$，无论 $Y$ 是否为空，都恰有一个函数，其图像为空集。因此在函数计数中约定 $0^0=1$。若 $X\ne\emptyset$ 而 $Y=\emptyset$，则任取一个输入都找不到输出，函数个数为零。

::: definition {#def-sets-indicator title="示性函数"}
对 $A\subseteq X$，其**示性函数**（indicator function） $\mathbf{1}_A\colon X\to\left\{0,1\right\}$ 记录元素是否属于 $A$：

$$
\mathbf{1}_A\left(x\right)=
\begin{cases}
1,&x\in A,\\
0,&x\notin A.
\end{cases}
$$ {#eq-sets-indicator}
:::

::: example {#ex-sets-subset-bits title="用三个二进制位记录子集"}
依次检查 $X=\left\{a,b,c\right\}$ 中的 $a,b,c$。子集 $\left\{a,c\right\}$ 对应 $101$，反过来 $011$ 对应 $\left\{b,c\right\}$。所有三位串共有 $2^3=8$ 个，恰好列出了全部子集。
:::

对任意集合 $X$，把 $A$ 送到 $\mathbf{1}_A$，再把函数 $u$ 送到 $u^{-1}\left(\left\{1\right\}\right)$，两个操作互逆。这就建立了幂集 $\mathcal P\left(X\right)$ 与函数空间 $\left\{0,1\right\}^X$ 之间的双射。

示性函数还能把集合运算写成逐点的算术运算。下式中的补集相对于 $X$。

$$
\begin{aligned}
\mathbf{1}_{A\cap B}&=\mathbf{1}_A\mathbf{1}_B,\\
\mathbf{1}_{A\cup B}&=\mathbf{1}_A+\mathbf{1}_B-\mathbf{1}_A\mathbf{1}_B,\\
\mathbf{1}_{A^c}&=1-\mathbf{1}_A.
\end{aligned}
$$ {#eq-sets-indicator-ops}

例如 $x$ 同时属于 $A$ 和 $B$ 时，直接相加会得到 $2$。减去交集对应的乘积，恰好把这个点只计一次。这也解释了容斥原理中为什么要减去交集。

## 随堂练习 {#sec-sets-mapping-review}

::: exercise {#ex-sets-absolute-review title="换成绝对值函数"}
设 $f\colon\RR\to\RR$，$f\left(x\right)=\left\lvert x\right\rvert$，$A=\left[-3,-1\right]$，$B=\left[1,2\right]$。

1. 分别计算 $f\left(A\cap B\right)$ 和 $f\left(A\right)\cap f\left(B\right)$。
2. 求 $f^{-1}\left(B\right)$，解释它为什么包含负数。
3. 将定义域限制为非负实数，陪域不变。新映射是否保持任意两个子集的交？是否保持相对于整个陪域的补集？
:::

::: solution {fold="closed"}
1. 输入区间不相交，所以第一项为空集。两个像分别为 $\left[1,3\right]$ 和 $\left[1,2\right]$，交集为 $\left[1,2\right]$。
2. 正负两个方向上与原点距离在 $1$ 到 $2$ 之间的点都满足条件，故原像为 $\left[-2,-1\right]\cup\left[1,2\right]$。
3. 限制后的映射是单射，因此保持交集。但它仍取不到负值。取空集为待求补的子集，定义域内的补集的像为非负半轴，空集的像在陪域内的补集却是整条实轴。
:::

继续练习可选 @ref(ex-sets-57)（复合映射）、@ref(ex-sets-58)（单侧逆）和 @ref(ex-sets-59)（等价类）。下一章让映射的每个输出本身成为一个集合，由此引出集合族。
