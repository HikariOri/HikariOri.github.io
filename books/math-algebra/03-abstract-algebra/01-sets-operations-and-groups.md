---
id: ch-alg-groups-basics
title: "集合、二元运算与群论基础"
---

# 集合、二元运算与群论基础

给正六边形的顶点沿逆时针方向标上 $0,1,\ldots,5$。每次逆时针转过一个顶点，从 $0$ 出发，六次才回到原位。每次转过两个顶点，三次就回来了。为什么有的步长能走遍全部顶点，有的步长只能走到其中一半？

先把旋转看成对顶点的变换。连续做两次旋转，可以合成一次旋转。再把旋转看成对编号做加法，走到 $5$ 以后就从 $0$ 接着数。同一个问题有了两种算法。抽象代数（abstract algebra）研究这些运算有哪些共同的规律，以及怎样利用这些规律在不同对象之间传递结论 [@dummit-foote; @artin-algebra]。

## 集合与二元运算 {#sec-alg-sets-ops}

### 哪些输入可以参加运算

沿用 @ref(math-foundations::part-sets, text="《数学基础》的集合记号") [@halmos-naive-set-theory]。自然数集 $\NN$ 包含 $0$，正整数集记作 $\NN^+$。它们和整数集、有理数集、实数集、复数集依次满足

$$
\NN^+\subsetneq\NN\subsetneq\ZZ\subsetneq\QQ
\subsetneq\RR\subsetneq\CC.
$$ {#eq-alg-number-chain}

例如，$2-5$ 在整数集中有结果，在自然数集中就找不到结果。要判断减法能否作为一个集合上的运算，必须先说清楚允许哪些输入和输出。

::: definition {#def-alg-binary-op title="二元运算"}
设 $S$ 是非空集合。$S$ 上的**二元运算**（binary operation）是一个映射

$$
\begin{gathered}
* \colon S\times S\longrightarrow S,\\
\left(a,b\right)\longmapsto a*b.
\end{gathered}
$$ {#eq-alg-binary-op}

每个有序对都必须有唯一的结果。若运算原来定义在较大的集合上，把输入限制在 $S$ 中时，结果总落在 $S$ 中，就称 $S$ 对该运算**封闭**（closed）。
:::

整数除法有两个障碍。输入 $\left(1,0\right)$ 时除法没有定义。即使去掉零作除数的情形，$1/2$ 仍然不在 $\ZZ$ 中。改在非零有理数集 $\QQ^\times$ 上做除法，两个障碍就都消失了。

::: table {#tab-alg-binary-op-examples caption="运算的输入与输出"}
| 集合 | 运算 | 一个结果 |
| --- | --- | --- |
| 整数 | 加法或乘法 | $2+3=5$，$2\cdot3=6$ |
| $\left\{0,1\right\}$ | 异或 | $1\oplus1=0$ |
| $n$ 阶实方阵 | 矩阵乘法 | $\mathbf{A}\mathbf{B}$ 仍是 $n$ 阶方阵 |
| 正六边形的旋转 | 复合 | 两次转一格等于转两格 |
:::

### 运算顺序和括号

**交换律**（commutativity）问能否交换两个输入，即 $a*b=b*a$。**结合律**（associativity）问三个输入的次序不变时，能否移动括号，即

$$
\left(a*b\right)*c=a*\left(b*c\right).
$$ {numbered=false}

两个等式都要求对所有允许的输入成立。取实数的平均值 $a*b=\left(a+b\right)/2$ 满足交换律，但 $\left(0*0\right)*4=2$，而 $0*\left(0*4\right)=1$。反过来，映射的复合满足结合律，因为两种加括号的方式对任意 $x$ 都给出 $f\left(g\left(h\left(x\right)\right)\right)$。复合却可能不交换。

例如在正六边形上，记逆时针转一格为 $r$，关于过顶点 $0,3$ 的直线作反射为 $s$。约定 $rs$ 表示先做 $s$ 再做 $r$。只看顶点 $0$ 就能区分这两个复合变换。

$$
\begin{aligned}
rs\left(0\right)&=r\left(0\right)=1,\\
sr\left(0\right)&=s\left(1\right)=5.
\end{aligned}
$$ {numbered=false}

### 怎样撤销一次运算

若存在 $e\in S$，对所有 $a\in S$ 都有 $e*a=a*e=a$，就称 $e$ 为**单位元**（identity element）。固定这样的 $e$，若 $b*a=a*b=e$，就称 $b$ 是 $a$ 的**逆元**（inverse）。这两个定义都要求左右两边同时成立。

::: table {#tab-alg-identity-examples caption="单位元和逆元取决于所用的运算"}
| 运算 | 单位元 | 怎样撤销 |
| --- | --- | --- |
| 整数加法 | $0$ | 加上相反数 |
| 非零实数乘法 | $1$ | 乘以倒数 |
| 可逆方阵乘法 | $\mathbf{I}$ | 乘以逆矩阵 |
| 旋转复合 | 恒等变换 | 反向转过同样的角度 |
:::

::: exercise {#ex-alg-one-side title="有一侧的单位元够吗"}
在至少有两个元素的集合 $S$ 上规定 $a*b=a$。验证结合律，找出所有右单位元，并判断左单位元是否存在。

**提示**　先固定第二个输入，再固定第一个输入。
:::

::: solution {fold="closed"}
两种括号都给出 $a$。任取 $e\in S$ 都有 $a*e=a$，所以每个元素都是右单位元。若 $e$ 是左单位元，则对所有 $a$ 都有 $a=e*a=e$，这与集合中至少有两个元素矛盾。
:::

## 从原群到阿贝尔群 {#sec-alg-group-axioms}

@ref(math-foundations::sec-cat-monoid, text="《数学基础》中的幺半群") 已经给出了复合运算的例子。现在沿着 @ref(tab-alg-group-hierarchy) 逐行增加要求，上一行的条件在下一行继续有效。

::: table {#tab-alg-group-hierarchy caption="从一种二元运算出发逐步增加条件"}
| 名称 | 新增要求 | 例子 |
| --- | --- | --- |
| 原群（magma） | 给定二元运算 | 实数减法 |
| 半群（semigroup） | 结合律 | 正整数加法 |
| 幺半群（monoid） | 存在单位元 | 自然数加法 |
| 群（group） | 每个元素有逆元 | 六边形的全部对称变换 |
| 阿贝尔群（abelian group） | 交换律 | 整数加法 |
:::

::: definition {#def-alg-group title="群与阿贝尔群"}
非空集合 $G$ 上的二元运算满足结合律，有单位元，且每个元素都有逆元，就称 $\left(G,*\right)$ 为**群**。若还满足交换律，就称其为**阿贝尔群**，也称交换群。
:::

正六边形的对称变换是把它映到自身的平面等距变换。复合仍保持距离且把六边形映到自身。恒等变换属于其中，每个变换的逆也保持距离且把六边形映到自身。结合律来自映射复合，所以它们构成群。前面已经算出 $rs\ne sr$，故这个群不交换。若只取绕中心的旋转，复合就对应角度相加，交换律成立。

### 从公理推出的运算法则

采用乘法记号 $ab=a*b$。一旦有结合律，就可以把连续乘积中的括号省去，但因子的次序要保留。

::: proposition {#prop-alg-group-basic title="群的基本运算性质"}
群的单位元唯一，每个元素的逆元也唯一。记 $a$ 的逆元为 $a^{-1}$，则

$$
\left(a^{-1}\right)^{-1}=a,\qquad
\left(ab\right)^{-1}=b^{-1}a^{-1}.
$$ {numbered=false}

群满足左消去律和右消去律，即 $ab=ac$ 或 $ba=ca$ 都能推出 $b=c$。
:::

::: proof
若 $e,f$ 都是单位元，分别用它们的定义得 $e=ef=f$。若 $b,c$ 都是 $a$ 的逆元，则

$$
b=be=b\left(ac\right)=\left(ba\right)c=ec=c.
$$ {numbered=false}

这里实际只用了 $ba=e$ 和 $ac=e$。又因 $a$ 是 $a^{-1}$ 的逆元，由唯一性即得第一式。对第二式，在两个方向上分别相乘，

$$
\begin{aligned}
\left(ab\right)\left(b^{-1}a^{-1}\right)&=a\left(bb^{-1}\right)a^{-1}=e,\\
\left(b^{-1}a^{-1}\right)\left(ab\right)&=b^{-1}\left(a^{-1}a\right)b=e.
\end{aligned}
$$ {numbered=false}

若 $ab=ac$，两边同乘 $a^{-1}$ 时要乘在左边，得到 $\left(a^{-1}a\right)b=\left(a^{-1}a\right)c$，故 $b=c$。从 $ba=ca$ 出发，在右边乘 $a^{-1}$ 即可。
:::

::: exercise {#ex-alg-undo title="从哪一边消去"}
在任意群中解方程 $axb=c$，证明解唯一。若换成 $b^{-1}ca^{-1}$，还一定是解吗？

**提示**　用正六边形的旋转和反射检验交换因子次序的影响。
:::

::: solution {fold="closed"}
先左乘 $a^{-1}$，再右乘 $b^{-1}$，任何解都必须是 $x=a^{-1}cb^{-1}$。代回去得 $aa^{-1}cb^{-1}b=c$，因此解存在且唯一。

取 $a=r,b=s,c=e$。正确的解是 $\left(sr\right)^{-1}$，交换次序后得到 $\left(rs\right)^{-1}$。若两者相同，再取逆便有 $sr=rs$，与顶点 $0$ 的计算矛盾。
:::

### 整数加法与空间旋转

::: example {#exa-alg-z-and-so3 title="整数加法群与三维旋转群"}
整数加法封闭，满足结合律与交换律，$0$ 是单位元，$-a$ 是 $a$ 的逆元。换成乘法后，$2$ 的倒数不在整数集中，因此整数乘法只给出交换幺半群。

三维空间中固定原点的旋转用特殊正交群（special orthogonal group）表示。设 $\mathbf{R}$ 为三阶实矩阵，$\mathbf{I}$ 为三阶单位矩阵。$\mathbf{R}$ 属于 $\mathrm{SO}\left(3\right)$ 当且仅当

$$
\mathbf{R}^{\mathsf{T}}\mathbf{R}=\mathbf{I},\quad
\det \mathbf{R}=1.
$$ {#eq-alg-so3}

若 $\mathbf{A},\mathbf{B}$ 满足这两个条件，则

$$
\begin{aligned}
\left(\mathbf{A}\mathbf{B}\right)^{\mathsf{T}}\left(\mathbf{A}\mathbf{B}\right)
&=\mathbf{B}^{\mathsf{T}}\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\right)\mathbf{B}\\
&=\mathbf{B}^{\mathsf{T}}\mathbf{B}=\mathbf{I},\\
\det\left(\mathbf{A}\mathbf{B}\right)&=\det \mathbf{A}\det \mathbf{B}=1.
\end{aligned}
$$ {numbered=false}

结合律来自矩阵乘法，$\mathbf{I}$ 是单位元，$\mathbf{R}^{-1}=\mathbf{R}^{\mathsf{T}}$ 仍为行列式等于 $1$ 的正交矩阵。

按右手定则，令 $\mathbf{X},\mathbf{Z}$ 分别绕 $x,z$ 轴转 $90^\circ$。先绕 $z$ 轴把 $\mathbf{e}_1$ 转到 $\mathbf{e}_2$，再绕 $x$ 轴就到 $\mathbf{e}_3$。调换顺序，第一步固定 $\mathbf{e}_1$，第二步才到 $\mathbf{e}_2$。所以 $\mathbf{X}\mathbf{Z}\ne \mathbf{Z}\mathbf{X}$。允许再作平移得到的特殊欧氏群 $\mathrm{SE}\left(3\right)$ 包含所有这些旋转，也不交换。
:::

### 重复多少次能回到原位

规定 $g^0=e$，$g^m$ 表示 $m$ 个 $g$ 的乘积，$g^{-m}=\left(g^{-1}\right)^m$，其中 $m$ 为正整数。把同号的幂拼接，异号的幂逐对消去相邻的 $g$ 与 $g^{-1}$，就得到任意整数指数下的 $g^a g^b=g^{a+b}$。反复使用此式并注意 $\left(g^a\right)^{-1}=g^{-a}$，还有 $\left(g^a\right)^b=g^{ab}$。

::: definition {#def-alg-order title="群的阶与元素的阶"}
群 $G$ 的**阶**（order）是元素个数 $\left\lvert G\right\rvert$。对 $g\in G$，把使 $g$ 的幂回到单位元的正整数收集成集合 $T_g=\left\{m\in\NN^+\mid g^m=e\right\}$。若 $T_g$ 非空，$g$ 的**阶**定义为

$$
\ord\left(g\right)=\min T_g.
$$ {#eq-alg-elem-order}

若没有这样的正整数，记 $\ord\left(g\right)=\infty$。在加法记号下，@ref(eq-alg-elem-order) 中的条件写成 $mg=0$。
:::

若 $\left\lvert G\right\rvert=N$，则 $e,g,\ldots,g^N$ 共 $N+1$ 项，必有 $g^i=g^j$ 且 $i<j$。左乘 $g^{-i}$ 得 $g^{j-i}=e$，所以阶不超过 $N$。下一章的 @ref(thm-alg-lagrange) 还能推出它整除 $N$。无限群中也有有限阶元素，例如非零实数乘法群中 $-1$ 的阶为 $2$，而 $2$ 的阶为无穷。

::: table {#tab-alg-abelian-examples caption="判断交换性时可以比较两次操作的次序"}
| 群 | 交换吗 | 理由 |
| --- | --- | --- |
| 整数或实数加法群 | 是 | 加法交换 |
| 非零实数乘法群 | 是 | 乘法交换 |
| $\mathrm{SO}\left(2\right)$ | 是 | 旋转角相加 |
| $\mathrm{SO}\left(3\right)$ | 否 | 绕不同轴转动可改变结果 |
| $\mathrm{GL}\left(n,\RR\right)$，$n\ge2$ | 否 | 交换两轴与只伸长第一轴不交换 |
:::

## 模运算、同余与循环群 {#sec-alg-modular-cyclic}

### 为什么可以只算余数

固定正整数 $n$。带余除法 $a=qn+r$ 中满足 $0\le r<n$ 的整数 $r$ 唯一，记作 $a\bmod n$。例如 $-7=\left(-2\right)\cdot5+3$，所以 $-7\bmod5=3$。两个整数**模 $n$ 同余**（congruent modulo $n$）的定义是

$$
a\equiv b\pmod n\Leftrightarrow n\mid\left(a-b\right).
$$ {#eq-alg-congruence}

同余等价于余数相同。因为两数之差与两余数之差只相差 $n$ 的倍数，而绝对值小于 $n$ 的 $n$ 的倍数只有 $0$。因此同余是等价关系。把与 $a$ 同余的所有整数合成一个**剩余类**（residue class）$\left[a\right]$，共有 $n$ 个类，组成集合

$$
\ZZ_n=\ZZ/n\ZZ=\left\{\left[0\right],\left[1\right],\ldots,\left[n-1\right]\right\}.
$$ {numbered=false}

规定 $\left[a\right]+\left[b\right]=\left[a+b\right]$，$\left[a\right]\left[b\right]=\left[ab\right]$。同一个类有无穷多个代表元，任选代表元会得到同一个结果吗？设 $a\equiv a'$、$b\equiv b'$（模 $n$），则

$$
\begin{aligned}
a+b&\equiv a'+b'\pmod n,\\
ab&\equiv a'b'\pmod n.
\end{aligned}
$$ {#eq-alg-cong-compat}

第一行把两个差相加即可。第二行把 $ab-a'b'$ 写成 $\left(a-a'\right)b+a'\left(b-b'\right)$，两项都是 $n$ 的倍数。因此这两个运算都**良定义**（well-defined）。下面常用最小非负代表元代替类的记号。

### 从凯莱表能看出什么

整数加法的结合律和交换律传到剩余类上，单位元为 $\left[0\right]$，$\left[a\right]$ 的逆元是 $\left[-a\right]$。因此 $\left(\ZZ_n,+\right)$ 是 $n$ 阶阿贝尔群。把第 $a$ 行、第 $b$ 列填成 $a*b$，得到这个运算的**凯莱表**（Cayley table）。

::: table {#tab-alg-z5-add caption="模 5 加法的凯莱表"}
| $+$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $1$ | $1$ | $2$ | $3$ | $4$ | $0$ |
| $2$ | $2$ | $3$ | $4$ | $0$ | $1$ |
| $3$ | $3$ | $4$ | $0$ | $1$ | $2$ |
| $4$ | $4$ | $0$ | $1$ | $2$ | $3$ |
:::

在 @ref(tab-alg-z5-add) 中，标为 $0$ 的行和列都重现表头，说明 $0$ 是单位元。第 $2$ 行的 $0$ 位于第 $3$ 列，反过来也成立，所以 $2$ 和 $3$ 互逆。表关于主对角线对称，说明加法交换。

群的消去律保证每行每列都没有重复值。在有限群中，每行每列因而恰好列出所有元素一次。结合律还要求对每个三元组比较两条查表路径。左边先查 $a*b$，拿结果作行标再查第 $c$ 列。右边先查 $b*c$，拿结果作列标再查第 $a$ 行。

::: exercise {#ex-alg-table-test title="这张表能定义群吗"}
以下运算表的每行每列都没有重复值。找出单位元和每个元素的双侧逆元，再检验结合律。

| $*$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| $1$ | $1$ | $0$ | $3$ | $4$ | $2$ |
| $2$ | $2$ | $4$ | $0$ | $1$ | $3$ |
| $3$ | $3$ | $2$ | $4$ | $0$ | $1$ |
| $4$ | $4$ | $3$ | $1$ | $2$ | $0$ |

**提示**　若先算 $1*1$，再与 $2$ 运算，结果会是什么？
:::

::: solution {fold="closed"}
$0$ 是双侧单位元。主对角线全是 $0$，所以每个元素都是自己的逆元。但

$$
\begin{aligned}
\left(1*1\right)*2&=0*2=2,\\
1*\left(1*2\right)&=1*3=4.
\end{aligned}
$$ {numbered=false}

因此结合律不成立，表中运算不能定义群。实验 1 用同样的查表规则遍历两张表各自的 $125$ 个三元组。
:::

### 哪些剩余类能作除数

以下取 $n\ge2$。模 $6$ 加法中可以消去 $2$，乘法中却有 $2\cdot3\equiv2\cdot0\pmod6$。若 $2$ 有乘法逆元，就会推出 $3\equiv0\pmod6$。下面给出判断乘法逆元的一般方法。

::: theorem {#thm-alg-bezout title="贝祖等式与模逆元判定"}
设整数 $a,b$ 不全为零，则存在整数 $x,y$ 满足贝祖等式（Bézout's identity）

$$
ax+by=\gcd\left(a,b\right).
$$ {#eq-alg-bezout}

特别地，$\left[a\right]$ 在模 $n$ 乘法下可逆，当且仅当 $\gcd\left(a,n\right)=1$。
:::

::: proof
先对绝对值作欧几里得算法（Euclidean algorithm）。若 $u=qv+r$，则 $u,v$ 的公约数都整除 $r=u-qv$，而 $v,r$ 的公约数都整除 $u$。所以把 $\left(u,v\right)$ 换成 $\left(v,r\right)$ 保持最大公约数不变。非零余数严格递减，最终得到 $\left(d,0\right)$，其中 $d$ 就是所求最大公约数。

起初 $\left\lvert a\right\rvert,\left\lvert b\right\rvert$ 都是 $a,b$ 的整数线性组合。每次取余只用减法和整数倍，故最后的 $d$ 也是这样的组合。若起初有一个数为零，直接取另一个数的绝对值即可。

取 $b=n$。若最大公约数是 $1$，则 $ax+ny=1$ 给出 $\left[a\right]\left[x\right]=\left[1\right]$。反过来，若 $ax\equiv1\pmod n$，则某个整数 $y$ 使 $ax+ny=1$，所以 $a,n$ 的正公约数只能是 $1$。
:::

例如求 $12$ 模 $35$ 的乘法逆元。先作两次除法，再用前一步的余数表达式回代，

$$
\begin{aligned}
35&=2\cdot12+11,\\
12&=1\cdot11+1,\\
1&=12-\left(35-2\cdot12\right)\\
 &=3\cdot12-35.
\end{aligned}
$$ {numbered=false}

因此逆元为 $\left[3\right]$。这种同时求出系数的做法叫**扩展欧几里得算法**。当两数均非零时，令 $v$ 为较小的绝对值。第一次余数若超过 $v/2$，下一次余数就小于 $v/2$。所以至多每两次除法就能把较小的数减半或结束，除法次数为 $O\left(1+\log v\right)$。

所有可逆类组成乘法群

$$
\ZZ_n^\times=\left\{\left[a\right]\in\ZZ_n\mid\gcd\left(a,n\right)=1\right\}.
$$ {#eq-alg-zn-units}

事实上，两个可逆类的乘积有逆元，按相反次序乘它们的逆元即可。单位元 $\left[1\right]$ 和每个可逆类的逆元也在其中，结合律、交换律来自整数乘法。这个群的阶记为 $\varphi\left(n\right)$，即**欧拉函数**（Euler's totient function）在 $n$ 处的值。

若 $\gcd\left(a,n\right)=1$，用 $\left[a\right]$ 乘遍群中元素只会改变排列，因为乘 $\left[a\right]^{-1}$ 能还原每个元素。记所有可逆类的乘积为 $P$，由交换律有 $\left[a\right]^{\varphi\left(n\right)}P=P$。消去可逆的 $P$，得到**欧拉定理**

$$
a^{\varphi\left(n\right)}\equiv1\pmod n.
$$ {numbered=false}

素数 $p$ 的非零剩余类都可逆，故 $\varphi\left(p\right)=p-1$。当 $p\nmid a$ 时就有**费马小定理** $a^{p-1}\equiv1\pmod p$，从而 $\left[a\right]^{-1}=\left[a^{p-2}\right]$。

### 线性同余方程能否约分

考虑 $ax\equiv b\pmod n$。记 $d=\gcd\left(a,n\right)$。若有解，则 $ax-b$ 是 $n$ 的倍数，故 $d\mid b$。反过来，若 $d\mid b$，由整除的定义，

$$
\begin{aligned}
ax&\equiv b\pmod n\\
&\Updownarrow\\
\frac a d x&\equiv\frac b d\pmod{n/d}.
\end{aligned}
$$ {numbered=false}

约分后，未知数的系数与新模数互素，因此解在模 $n/d$ 下唯一。若 $d=n$，新模数为 $1$，所有整数同属一个类，结论仍成立。取一个解 $x_0$，还原到模 $n$，有恰好 $d$ 个不同的解类

$$
\left[x_0+j\left(n/d\right)\right],\qquad 0\le j<d.
$$ {numbered=false}

这是因为两个这样的代表元模 $n$ 同余恰好等价于两个下标模 $d$ 同余。例如 $4x\equiv2\pmod6$ 化成 $2x\equiv1\pmod3$，解得 $x\equiv2\pmod3$。原模数下的两个解是 $2,5$。

### 怎样合并不同模数下的条件

要找一个数使它模 $3$ 余 $2$、模 $5$ 余 $1$，可以先找两个数。一个在模 $3$ 时等于 $1$、模 $5$ 时等于 $0$，另一个恰好相反。取 $10$ 和 $6$ 就符合要求，于是 $2\cdot10+1\cdot6=26$ 同时满足两个条件。下面把这个方法推广到任意多个两两互素的模数。

::: theorem {#thm-alg-crt title="中国剩余定理"}
设 $n_1,\ldots,n_k$ 是两两互素且大于 $1$ 的整数，$N=n_1\cdots n_k$。对任意整数 $a_1,\ldots,a_k$，以下 $k$ 个条件（$1\le i\le k$）组成的同余方程组

$$
x\equiv a_i\pmod{n_i}
$$ {#eq-alg-crt-system}

在模 $N$ 下有唯一解。令 $N_i=N/n_i$，取 $y_i$ 使 $N_i y_i\equiv1\pmod{n_i}$，则解为

$$
x\equiv\sum_{i=1}^k a_iN_i y_i\pmod N.
$$ {#eq-alg-crt-sol}
:::

::: proof
因模数两两互素，$N_i$ 的每个因子 $n_j$（$j\ne i$）模 $n_i$ 都可逆，乘积也可逆，故 $y_i$ 存在。对固定的 $j$，在 @ref(eq-alg-crt-sol) 右边取模 $n_j$。只要 $i\ne j$，$N_i$ 就含有因子 $n_j$，该项为零。剩下的一项同余于 $a_j$，故所有条件都满足。

若 $x,x'$ 都是解，则每个 $n_i$ 都整除 $x-x'$。先写 $x-x'=n_1t$。对 $i\ge2$，因 $n_1$ 模 $n_i$ 可逆，可消去它，得到 $n_i\mid t$。重复这一步就能逐个提出全部模数，故 $N\mid\left(x-x'\right)$。反过来，加上 $N$ 的任意整数倍仍为解。
:::

这就是中国剩余定理（Chinese remainder theorem）。开头例子的全部解为 $11+15t$，其中 $t\in\ZZ$。若模数有公因子，两个余数在这个公因子下必须同余。例如模 $4$ 余 $1$ 的数是奇数，不可能模 $6$ 余 $2$。

### 循环群与生成元

回到正六边形。把顶点 $k$ 送到 $k+1$（模 $6$）的旋转是 $r$，转过 $m$ 格就是 $r^m$，负数表示反向转。于是 $\left[m\right]\mapsto r^m$ 把模 $6$ 加法和旋转复合联系起来。相差六的倍数的步数给出同一旋转，不同余数把顶点 $0$ 送到不同位置。这个对应是一一的，并且把和送到复合，正是 @ref(math-foundations::sec-cat-isomorphism, text="同构") 的一个例子。

::: definition {#def-alg-cyclic title="循环群与生成元"}
给定群 $G$ 中的元素 $g$，记

$$
\left\langle g\right\rangle=\left\{g^m\mid m\in\ZZ\right\}.
$$ {#eq-alg-cyclic-gen}

它包含单位元，对乘法和取逆封闭，因而本身是群，称为 $g$ 生成的**循环子群**。若 $G=\left\langle g\right\rangle$，就称 $G$ 是**循环群**（cyclic group），$g$ 是它的一个**生成元**（generator）。
:::

在加法记号下，$\left\langle g\right\rangle$ 由所有整数倍 $mg$ 组成。例如 $\ZZ=\left\langle1\right\rangle$，若只用非负整数倍，就会漏掉所有负数。在 $\ZZ_6$ 中不断加 $1$ 能走遍六个类，而不断加 $2$ 从 $0$ 出发得到 $0,2,4,0,\ldots$。@ref(fig-alg-steps) 把两种步长放在相同的顶点编号上作比较。

![从顶点 0 出发，每次加 1 走完六个顶点，每次加 2 只走过 0、2、4](../assets/figures/alg_steps_mod6.png) {#fig-alg-steps caption="模 6 加法中从 0 出发的两条路径。箭头表示一次加法，空心点表示没有到达的顶点。"}

::: proposition {#prop-alg-cyclic-properties title="循环群的结构与元素阶公式"}
循环群都是阿贝尔群。若 $\ord\left(g\right)=n$ 有限，则 $g^k=e$ 当且仅当 $n\mid k$，并且对任意 $m\in\ZZ$ 有

$$
\ord\left(g^m\right)=\frac{n}{\gcd\left(n,m\right)}.
$$ {#eq-alg-cyclic-order}

因此模 $n$ 加法群中 $\left[m\right]$ 的阶为 $n/\gcd\left(n,m\right)$。它是生成元当且仅当 $\gcd\left(n,m\right)=1$，共有 $\varphi\left(n\right)$ 个生成元。
:::

::: proof
同一个元素的两个幂相乘有 $g^a g^b=g^{a+b}=g^{b+a}=g^b g^a$。在循环群中，这就涵盖了群中任意两个元素。

若 $n\mid k$，则 $g^k$ 是 $g^n=e$ 的整数次幂。反过来，若 $g^k=e$，作带余除法 $k=qn+r$，其中 $0\le r<n$。于是 $g^r=g^k\left(g^n\right)^{-q}=e$。由阶的最小性，只有 $r=0$ 才可能。因此两个幂相等恰好等价于指数模 $n$ 同余，$\left\langle g\right\rangle$ 恰有 $n$ 个元素。

求 $g^m$ 的阶，就是找使 $n\mid mt$ 的最小正整数 $t$。令 $d=\gcd\left(n,m\right)$，则

$$
n\mid mt\iff \left(n/d\right)\mid \left(m/d\right)t.
$$ {numbered=false}

因 $m/d$ 与 $n/d$ 互素，贝祖等式给出 $u\left(m/d\right)+v\left(n/d\right)=1$。乘以 $t$ 即知右侧的整除条件推出 $\left(n/d\right)\mid t$，逆向显然。最小正整数 $t$ 就是 $n/d$。

在 $\ZZ_n$ 中取 $g=\left[1\right]$，它的阶为 $n$，$m$ 倍就是 $\left[m\right]$。要生成全部 $n$ 个类，阶必须且只需等于 $n$，故结论成立。
:::

::: exercise {#ex-alg-step-count title="步长和起点"}
在模 $12$ 加法中，从 $1$ 出发每次加 $8$，首次回到起点要走几步？能否到达 $5$ 和 $6$？找出能走遍所有位置的步长类。

**提示**　先减去起点，把问题化成从 $0$ 出发的整数倍问题。
:::

::: solution {fold="closed"}
步长 $8$ 的阶为 $12/\gcd\left(12,8\right)=3$。从 $1$ 出发的路径为 $1,9,5,1$，所以能到 $5$，不能到 $6$。起点只把所有位置同时平移。步长与 $12$ 互素时才能遍历全部位置，符合条件的是 $1,5,7,11$。
:::

在 $\ZZ_6$ 中，$1,5$ 既是加法群的生成元，又是乘法下的可逆元。前者问重复相加能否走遍六个类，后者问能否乘上某个类得到 $1$。两个问题都归结到互素性，而加法逆元对每个类都存在。

::: remark
阿贝尔群未必循环。例如克莱因四元群（Klein four-group）$V_4=\ZZ_2\times\ZZ_2$ 按分量作模 $2$ 加法。它有四个元素，每个非零元素加上自身就回到零，阶都是 $2$，没有元素能生成整个群。
:::

### 从一个运算到更多结构

在模 $6$ 加法群中，由 $2$ 生成的三个元素构成子群。剩下三个元素恰好是把这个子群整体加上 $1$ 得到的。下一章从这种平移出发研究陪集。后面各章还会把乘法加入进来，追问哪些元素能作除数。@ref(tab-alg-core-terms) 列出各章常用的术语，便于回查。

::: table {#tab-alg-core-terms caption="本篇常用的代数结构与映射"}
| **英文术语** | **中文名称** | **核心研究内容** |
| --- | --- | --- |
| Set | 集合 | 给出参与运算的对象 |
| Binary Operation | 二元运算 | 给每个有序对指定集合中的唯一结果 |
| Semigroup | 半群 | 配备满足结合律的二元运算的集合 |
| Monoid | 幺半群 | 存在单位元的半群 |
| Group | 群 | 每个元素均存在逆元的幺半群 |
| Subgroup | 子群 | 群内部对同一运算封闭并成群的子集 |
| Cyclic Group | 循环群 | 可由一个元素的所有整数次幂构成的群 |
| Abelian Group | 阿贝尔群 | 运算满足交换律的群 |
| Group Homomorphism | 群同态 | 保持群运算结构的群间映射 |
| Normal Subgroup | 正规子群 | 左右陪集一致、可用于构造商群的子群 |
| Quotient Group | 商群 | 按正规子群的陪集划分构成的新群 |
| Ring | 环 | 加法成交换群，乘法结合、有单位元，满足左右分配律 |
| Ideal | 理想 | 具有乘法吸收性、用于构造商环的加法子群 |
| Polynomial Ring | 多项式环 | 以环中元素为系数的形式多项式构成的环 |
| Quotient Ring | 商环 | 环按理想划分同余类而形成的新环 |
| Field | 域 | 零和一不同，非零元均可逆的交换环 |
| Finite Field | 有限域 | 元素个数有限（必为素数幂）的域 |
| Field Extension | 域扩张 | 一个域包含另一个域作为子域 |
| Vector Space | 向量空间 | 定义在一般域上的线性代数结构 |
| Bilinear Map | 双线性映射 | 固定任一变元后对另一变元呈线性的二元映射 |
| Bilinear Pairing | 双线性配对 | 例如向量空间与对偶空间之间的求值映射 |
:::
