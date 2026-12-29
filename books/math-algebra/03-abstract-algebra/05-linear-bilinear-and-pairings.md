---
id: ch-alg-pairings
title: "线性代数结构、椭圆曲线群与双线性配对"
---

# 线性代数结构、椭圆曲线群与双线性配对

在四元域里，平方映射 $x\mapsto x^2$ 保持加法。它是线性映射吗？再看乘法 $\left(x,y\right)\mapsto xy$。固定 $y$ 时，它对 $x$ 线性。固定 $x$ 时，它对 $y$ 也线性。能否把 $\left(x,y\right)$ 当成一个向量，直接把乘法写成矩阵乘法？

这两个问题分别涉及标量的选择和输入的组织方式。本章沿用 @ref(part-la) 的列向量约定，从 @ref(exa-alg-f4-construct) 的两个坐标出发，学习如何检验线性与双线性。后两节为选读，先说明曲线上的点怎样相加，再看群中的双线性如何给出可验证的等式。

## 一般域上的向量空间与双线性映射 {#sec-alg-vector-bilinear}

### 同一个集合可以有不同的标量域

::: definition {#def-alg-vector-space title="一般域上的向量空间"}
设 $F$ 是域，$\left(V,+\right)$ 是阿贝尔群。给定标量乘法 $F\times V\to V$，把 $\left(a,v\right)$ 的像记作 $av$。若对任意 $a,b\in F$ 和 $u,v\in V$ 都有

$$
\begin{aligned}
a\left(u+v\right)&=au+av,\\
\left(a+b\right)v&=av+bv,\\
a\left(bv\right)&=\left(ab\right)v,\\
1_Fv&=v,
\end{aligned}
$$ {#eq-alg-vs-axioms}

就称 $V$ 为 $F$ 上的**向量空间**（vector space），$F$ 为**标量域**。
:::

例如在 $\FF_4$ 中，若只用 $0,1$ 作标量，就需要 $1,\alpha$ 两个基向量。若四个元素都可作标量，任意 $x$ 已经等于 $x\cdot1$，单个 $1$ 就是一组基。说到维数，必须交代系数可以从哪里取。

::: table {#tab-alg-vs-examples caption="向量空间的维数取决于标量域"}
| 空间 | 标量域 | 基与维数 |
| --- | --- | --- |
| $F^n$ | $F$ | 标准基，维数为 $n$ |
| $\CC$ | $\RR$ | $1,\mathrm{i}$，维数为 $2$ |
| $\CC$ | $\CC$ | $1$，维数为 $1$ |
| $\FF_{p^n}$ | $\FF_p$ | 取扩张的一组基，维数为 $n$ |
| $M_n\left(F\right)$ | $F$ | 各位置的矩阵单位，维数为 $n^2$ |
| $F\left[x\right]$ | $F$ | $1,x,x^2,\ldots$，无限维 |
:::

表中的 $p$ 为素数，$n$ 为正整数。取 $F=\FF_p$ 时，$F^n$ 和 $\FF_{p^n}$ 都有 $p^n$ 个元素。选基后它们作为向量空间同构。若给坐标空间配上逐坐标乘法，当 $n>1$ 时前两个标准基向量的乘积为零。域里没有这样的非零因子。

把标量域放宽到含幺环 $R$，保留 @ref(eq-alg-vs-axioms) 的次序，得到**左模**（left module）。例如模 $4$ 的剩余类在整数倍加法下构成 $\ZZ$ 模。非零元素 $2$ 的类乘以非零整数 $2$ 得零。在向量空间中，非零标量有逆元，不可能出现这一现象。

### 保持加法还要保持哪些数乘

设 $V,W$ 都是 $F$ 上的向量空间。若对任意 $u,v\in V$ 与 $a,b\in F$ 都有

$$
T\left(au+bv\right)=aT\left(u\right)+bT\left(v\right),
$$ {#eq-alg-linear-map}

则称 $T\colon V\to W$ 为 $F$ 上的**线性映射**（linear map）。取 $a=b=1$ 得加法的保持性，取 $b=0$ 得数乘的保持性。反过来，先拆开和，再提出标量，就能从这两条性质恢复上式。

::: example {#exa-alg-f4-linear title="平方映射的两种判定"}
令 $\phi\left(x\right)=x^2$，其中 $x\in\FF_4$。由 @ref(thm-alg-frobenius)，$\phi$ 保持加法，且固定 $\FF_2$ 的每个元素。因此对 $a\in\FF_2$ 有 $\phi\left(ax\right)=a\phi\left(x\right)$，它在 $\FF_2$ 上线性。

在有序基 $1,\alpha$ 下，$\phi\left(1\right)=1$，$\phi\left(\alpha\right)=1+\alpha$。把两个像的坐标依次放入两列，得到

$$
\begin{bmatrix}1&1\\0&1\end{bmatrix}
\begin{bmatrix}u\\v\end{bmatrix}
=\begin{bmatrix}u+v\\v\end{bmatrix}.
$$

若改用 $\FF_4$ 作标量域，取标量 $\alpha$ 和向量 $1$。此时 $\phi\left(\alpha\cdot1\right)=\alpha+1$，而 $\alpha\phi\left(1\right)=\alpha$，故 $\phi$ 在 $\FF_4$ 上不线性。
:::

上例中用基向量的像确定矩阵的理由适用于任意域。设 $V,W$ 有限维并各自选定有序基。把 $V$ 的基记作 $e_1,\ldots,e_n$。若 $v=\displaystyle\sum_{i=1}^n x_i e_i$，则

$$
T\left(v\right)=\sum_{i=1}^n x_iT\left(e_i\right).
$$

因此第 $i$ 列必须是 $T\left(e_i\right)$ 在所选目标基下的坐标。反过来，任意给定这些列，右边就唯一确定一个线性映射。这里没有用到长度、角度或大小关系 [@strang-la; @axler-ladw]。

@ref(thm-la-rank-nullity-map) 的证明也适用于一般域。先取核的一组基，再把它扩充成 $V$ 的基。新增的基向量的像张成整个像空间，因为原来那些基向量都映成零。如果新增向量的某个线性组合映成零，组合本身就在核内，能由原来那些基向量表示。由整组基的线性无关性，新增向量的系数只能全为零。记像空间的维数为 $\rank T$，就得到秩与零化度的关系

$$
\dim_F V=\dim_F\ker T+\rank T.
$$

::: exercise {#ex-alg-f4-projection title="取常数项对哪个域线性"}
把 $L\left(u+v\alpha\right)=u$ 的值也看作四元域中的元素，其中 $u,v\in\FF_2$。写出它在有序基 $1,\alpha$ 下的矩阵，求核与像。它在 $\FF_4$ 上线性吗？

**提示**　先算 $L\left(1\right)$ 和 $L\left(\alpha\right)$。改用四元域作标量域时，再比较两者。
:::

::: solution {fold="closed"}
取坐标保持逐项加法与二元域的数乘。两个基向量的像依次是 $1,0$，矩阵为 $\begin{bmatrix}1&0\\0&0\end{bmatrix}$。核是 $\left\{0,\alpha\right\}$，像是 $\left\{0,1\right\}$，在二元域上的维数都是 $1$。由于 $L\left(\alpha\right)=0$，而 $\alpha L\left(1\right)=\alpha$，它在四元域上不线性。
:::

### 分别固定一个输入

::: definition {#def-alg-bilinear-map title="双线性映射与双线性形式"}
设 $V,W,U$ 是同一域 $F$ 上的向量空间。称 $B\colon V\times W\to U$ 为**双线性映射**（bilinear map），如果固定任意一个输入后，关于另一输入的映射都是 $F$ 线性的。

具体地，取 $a,b\in F$，$u,u_1,u_2\in V$ 和 $v,v_1,v_2\in W$。固定 $v$ 时要求

$$
\begin{aligned}
&B\left(au_1+bu_2,v\right)\\
&=aB\left(u_1,v\right)+bB\left(u_2,v\right).
\end{aligned}
$$ {#eq-alg-bilin-left}

固定 $u$ 时要求

$$
\begin{aligned}
&B\left(u,av_1+bv_2\right)\\
&=aB\left(u,v_1\right)+bB\left(u,v_2\right).
\end{aligned}
$$ {#eq-alg-bilin-right}

当 $U=F$ 时，称这样的映射为**双线性形式**（bilinear form）。特别常见的是 $V=W$ 的情形。
:::

依次提出第一、第二个位置的标量，得到

$$
B\left(au,bv\right)=abB\left(u,v\right).
$$ {#eq-alg-bilin-scale}

令任一标量为零可得 $B\left(0,v\right)=B\left(u,0\right)=0$。若两个位置各有一项和，就要依次对两个位置展开。

$$
\begin{aligned}
&B\left(u_1+u_2,v_1+v_2\right)\\
&=B\left(u_1,v_1\right)+B\left(u_1,v_2\right)\\
&\quad+B\left(u_2,v_1\right)+B\left(u_2,v_2\right).
\end{aligned}
$$

中间的两个交叉项说明，把两个输入合起来看成直积空间的一个元素时，通常不能直接使用线性映射的加法公式。

::: exercise {#ex-alg-joint-linear title="同时满足两种线性"}
设 $B$ 是双线性映射。若它作为 $V\times W$ 上的映射还保持加法，证明 $B$ 恒为零。这个结论在特征为 $2$ 时是否成立？

**提示**　把 $\left(u,v\right)$ 写成两个各有一个零分量的向量之和。
:::

::: solution {fold="closed"}
由直积空间中的加法，$B\left(u,v\right)=B\left(u,0\right)+B\left(0,v\right)$。右边两项由双线性都为零。这个证明没有除以 $2$，在特征为 $2$ 时仍然成立。
:::

::: table {#tab-alg-bilinear-examples caption="固定一个输入后如何检验线性"}
| 映射 | 判定依据 |
| --- | --- |
| 域乘法 $xy$ | 两边分别使用分配律和乘法结合律 |
| 实向量点积 $u^{\mathsf T}v$ | 固定一边后，是另一边各坐标的线性组合 |
| 实三维叉积 $u\times v$ | 每个分量都是两个坐标乘积之差，各乘积从两边各取一个坐标 |
| 矩阵乘法 $AB$ | 尺寸相容时，每个分量是两边坐标乘积的和 |
| 外积矩阵 $uv^{\mathsf T}$ | 第 $i$ 行第 $j$ 列的元素为 $u_iv_j$ |
| 向量加法 $u+v$ | 固定非零 $v$，输入零得到 $v$，不满足线性 |
| 实向量间的距离 | 固定非零 $v$，零向量到它的距离为正，不满足线性 |
:::

### 用基向量对确定双线性形式

::: proposition {#prop-alg-form-matrix title="双线性形式的矩阵"}
设 $V,W$ 在 $F$ 上的有序基分别为 $e_1,\ldots,e_m$ 和 $f_1,\ldots,f_n$。设 $x,y$ 是 $u,v$ 在各自基下的坐标列。每个双线性形式都唯一地写成

$$
B\left(u,v\right)=x^{\mathsf T}Ay,
$$

其中 $A$ 是 $m\times n$ 矩阵，$A_{ij}=B\left(e_i,f_j\right)$。
:::

::: proof
先按第一组基展开 $u$，再按第二组基展开 $v$。记 $A_{ij}=B\left(e_i,f_j\right)$，得到

$$
\begin{aligned}
B\left(u,v\right)&=\sum_{i=1}^m x_iB\left(e_i,v\right)\\
&=\sum_{i=1}^m\sum_{j=1}^n x_i A_{ij}y_j.
\end{aligned}
$$

末式正是矩阵乘积。反过来，任意矩阵给出的这个式子对两个位置分别线性。依次代入每一对基向量就能读出对应的矩阵元，故矩阵唯一。
:::

在实坐标空间中，取标准基和单位矩阵就得到点积。对复向量，这里的转置仍然不取共轭。通常的复内积对其中一个变量是共轭线性的。

若每个非零 $u$ 都能找到 $v$ 使 $B\left(u,v\right)\ne0$，且每个非零 $v$ 也能找到这样的 $u$，就称 $B$ **非退化**（nondegenerate）。固定 $v$ 时，$B\left(u,v\right)$ 对所有 $u$ 都为零，恰好意味着 $Ay=0$。逐个代入第一组基向量就能读出该列的每个分量。同理，固定 $u$ 时相应条件为 $A^{\mathsf T}x=0$。所以非退化等价于矩阵及其转置的核都为零。这要求秩同时为 $m$ 和 $n$，即 $m=n$ 且 $A$ 可逆。

::: example {#exa-alg-f5-area title="五元域上的行列式形式"}
在 $\FF_5^2$ 上，把两个坐标列并成矩阵，令

$$
B\left(u,v\right)=u_1v_2-u_2v_1.
$$

固定 $v$ 时，$u_1,u_2$ 的系数是 $v_2,-v_1$。固定 $u$ 时，$v_1,v_2$ 的系数是 $-u_2,u_1$。两边都是坐标的线性组合，因此它双线性。取标准基得到

$$
A=\begin{bmatrix}0&1\\-1&0\end{bmatrix}.
$$

因为 $\det A=1$，它非退化。取 $u=\left(1,2\right)^{\mathsf T}$，$v=\left(3,1\right)^{\mathsf T}$，得到 $B\left(u,v\right)=1-6=0$。这与非退化并不矛盾。此处 $v=3u$，换成第二个标准基向量，就有 $B\left(u,e_2\right)=1$。
:::

::: exercise {#ex-alg-one-slot title="只验一个位置会漏掉什么"}
在 $\FF_5$ 上令 $C\left(x,y\right)=x^2y$。哪个位置总满足线性？用两个具体输入证明另一个位置不满足加法公式。

**提示**　固定 $y=1$，比较先相加再平方与先平方再相加。
:::

::: solution {fold="closed"}
固定 $x$ 时，$C\left(x,y\right)$ 就是 $y$ 的 $x^2$ 倍。固定 $y=1$ 时，$C\left(1+1,1\right)=4$，而 $C\left(1,1\right)+C\left(1,1\right)=2$。因此只对第二个位置线性还不够。
:::

### 从坐标乘积到张量积

在上例中，把 $u_iv_j$ 排成外积矩阵 $M=uv^{\mathsf T}$。只要知道 $M$，取 $M_{12}-M_{21}$ 就能得到 $B\left(u,v\right)$。取两个矩阵元的差是线性运算。它甚至可以作用在任意二阶方阵上，包括无法写成单个外积的单位矩阵。后者秩为 $2$，而单个外积的列都在同一向量张成的空间里。

这一做法把双线性运算分成两步。先形成纯张量 $u\otimes v$，再施行一个线性映射 $\widetilde B$，使得

$$
\widetilde B\left(u\otimes v\right)=B\left(u,v\right).
$$

在选定的两组基下，纯张量的坐标可排成外积矩阵。为什么每个双线性映射都这样唯一地确定一个线性映射，换基后这些坐标又如何变化，见 @ref(sec-la-tensors) 和 @ref(prop-la-tensor-universal)。

## 选读一　椭圆曲线上的点加法 {#sec-alg-elliptic-curves}

### 先看一条水平弦

在实曲线 $y^2=x^3-x+1$ 上，取 $P=\left(-1,1\right)$ 和 $Q=\left(0,1\right)$。两点确定直线 $y=1$。代回原方程得 $x^3-x=0$，三个根是 $-1,0,1$。第三个交点为 $\left(1,1\right)$。把它关于横轴反射，得到点 $\left(1,-1\right)$。我们把这个点定义为 $P+Q$。

若直接把两点的坐标分别相加，结果 $\left(-1,2\right)$ 已经不在曲线上。弦与曲线的第三个交点给出了一种留在曲线上的运算。为了处理竖直线，还需补进一个点。

::: definition {#def-alg-ec title="短魏尔斯特拉斯方程与有理点"}
本节设 $F$ 的特征既非 $2$ 也非 $3$。取 $a,b\in F$，考察短魏尔斯特拉斯方程（short Weierstrass equation）

$$
E\colon y^2=x^3+ax+b.
$$ {#eq-alg-weierstrass}

当判别式满足

$$
\Delta_E=-16\left(4a^3+27b^2\right)\ne0
$$ {#eq-alg-ec-nonsing}

时，这个方程连同无穷远点 $\mathcal O$ 给出一条**椭圆曲线**（elliptic curve）。它的 $F$ **有理点**（rational point）组成集合 $E\left(F\right)$，其中包括所有坐标都在 $F$ 中的解和 $\mathcal O$。
:::

为什么要求判别式非零？记 $f\left(x\right)=x^3+ax+b$。有限点处若方程 $y^2-f\left(x\right)=0$ 的两个偏导数同时为零，必有 $y=0$ 且 $f\left(x\right)=f'\left(x\right)=0$。这个条件要在代数闭包中检查。若公共根是 $t$，则 $a=-3t^2$，$b=2t^3$，代入就得 $4a^3+27b^2=0$。反过来，若这个和为零，当 $a=0$ 时有 $b=0$，可取 $t=0$。当 $a\ne0$ 时，取 $t=-3b/\left(2a\right)$，直接代入可得 $t^2=-a/3$ 和 $2t^3=b$。因此该条件恰好排除了所有有限奇点。

在射影坐标中，非零三元组按非零倍数视为同一点。令 $x=X/Z$，$y=Y/Z$，清去分母得到

$$
Y^2Z=X^3+aXZ^2+bZ^3.
$$

当 $Z=0$ 时必有 $X=0$，剩下唯一的点 $\mathcal O=\left[0:1:0\right]$。把方程右边移到左边，对 $Z$ 求偏导，在这个代表元处得 $1$，所以无穷远点也非奇异。

### 弦、切线和竖直线

规定 $\mathcal O$ 为单位元。有限点 $P=\left(x_1,y_1\right)$ 的逆元是 $-P=\left(x_1,-y_1\right)$。计算 $P+Q$ 时，先处理含单位元的情形，再判断 $Q=-P$。后一种情形直接得到 $\mathcal O$。特别地，若 $y_1=0$，则 $P=-P$，此时 $P+P=\mathcal O$。

现在设 $Q=\left(x_2,y_2\right)$ 且 $Q\ne-P$。若两点不同，横坐标也必不同，因为同一横坐标下的两个纵坐标至多相差一个符号。若两点重合，就有 $y_1\ne0$。因此两个分式在各自的适用范围内都有意义。

$$
\lambda=
\begin{cases}
\dfrac{y_2-y_1}{x_2-x_1},&P\ne Q,\\
\dfrac{3x_1^2+a}{2y_1},&P=Q.
\end{cases}
$$ {#eq-alg-ec-slope}

第二行可以直接从重根条件推出。记直线的纵坐标为 $\ell\left(x\right)=y_1+\lambda\left(x-x_1\right)$。代入曲线方程，令

$$
g\left(x\right)=f\left(x\right)-\ell\left(x\right)^2.
$$

若希望 $x_1$ 至少出现两次，就要求 $g'\left(x_1\right)=3x_1^2+a-2\lambda y_1=0$。这给出了切线的斜率，整个推导只用多项式运算。

展开 $g$，三次项系数为 $1$，二次项系数为 $-\lambda^2$。按重数计，三根之和为 $\lambda^2$。已知其中两个根 $x_1,x_2$，就能得到第三个交点的横坐标。代回直线再将纵坐标取负，得到和点 $P+Q=\left(x_3,y_3\right)$，

$$
\begin{aligned}
x_3&=\lambda^2-x_1-x_2,\\
y_3&=\lambda\left(x_1-x_3\right)-y_1.
\end{aligned}
$$ {#eq-alg-ec-add}

交换两点不改变所用的直线，所以点加法可交换。结合律还需单独证明。这里引用椭圆曲线群律定理，按上述规则定义的加法使 $E\left(F\right)$ 成为阿贝尔群。一般位置的几何证明及涵盖特殊情形的代数验证见 [Sutherland 的椭圆曲线讲义第 2 讲，第 2–4 页](https://math.mit.edu/classes/18.783/2021/LectureNotes2.pdf)。

::: exercise {#ex-alg-vertical title="倍点时为什么不能总用斜率公式"}
考察实曲线 $y^2=x^3-x$ 上的点 $P=\left(1,0\right)$。曲线是否非奇异？求 $P+P$。

**提示**　先检验判别式，再比较 $P$ 和 $-P$。
:::

::: solution {fold="closed"}
这里 $a=-1,b=0$，判别式为 $64$。曲线非奇异。因为 $-P=P$，有 $P+P=\mathcal O$。切线竖直，斜率公式的分母为零，这与曲线出现奇点是两个不同的问题。
:::

### 在十七元域中核对点加法

在 $\FF_{17}$ 上取

$$
E\colon y^2=x^3+2x+2.
$$ {#eq-alg-ec-f17}

此时 $4a^3+27b^2=140$，模 $17$ 余 $4$。所有坐标运算都在 $\FF_{17}$ 中进行，除以非零元素就是乘它的逆元。

::: example {#exa-alg-f17-double title="在有限域中计算一个倍点"}
取 $P=\left(5,1\right)$。因为 $5^3+2\cdot5+2=137$，模 $17$ 余 $1$，所以 $P$ 在曲线上。由 $2\cdot9=1$ 和 $3\cdot5^2+2=9$（在 $\FF_{17}$ 中），得 $\lambda=9\cdot9=13$。代入 @ref(eq-alg-ec-add) 得

$$
\begin{aligned}
x_3&=13^2-5-5=6,\\
y_3&=13\left(5-6\right)-1=3.
\end{aligned}
$$

最后检验 $3^2=9$，而 $6^3+2\cdot6+2$ 模 $17$ 也余 $9$。所以 $P+P=\left(6,3\right)$。
:::

实验 2 逐个检查横坐标。下表只列有解的情形，右列每个数 $y$ 还对应另一个解 $17-y$。没有一项是零。

::: table {#tab-alg-f17-points caption="十七元域中有解的横坐标与较小的纵坐标代表元"}
| 横坐标 $x$ | 对应的 $y$ |
| --- | --- |
| $0,3,5$ | $6,1,1$ |
| $6,7,9$ | $3,6,1$ |
| $10,13,16$ | $6,7,4$ |
:::

![实曲线上的水平弦和反射点，十七元域上逐个枚举的有限点](../assets/figures/alg_elliptic_curve_group.png) {#fig-alg-elliptic-curve caption="实验 2。上图用水平弦求两个实点的和。下图以 0 至 16 为坐标代表元，标出一个点和它的倍点。无穷远点没有画在坐标平面内。"}

两幅图使用不同的曲线。上图关于横轴反射对应纵坐标取负。下图中同一横坐标的两个纵坐标之和为 $17$，这同样表示互为相反数。这里不能把屏幕上两点之间的连线斜率当作有限域中的商。

表中有 $9$ 个横坐标，各有两个纵坐标，连同 $\mathcal O$ 共有 $19$ 个点。这个数是素数，故由 @ref(thm-alg-lagrange) 可知每个非单位元的阶都为 $19$。

::: theorem {#thm-alg-hasse title="哈塞定理"}
设 $E$ 是有限域 $\FF_q$ 上的椭圆曲线，记 $N=\lvert E\left(\FF_q\right)\rvert$，其中包括无穷远点。则

$$
\lvert N-\left(q+1\right)\rvert\le 2\sqrt q.
$$ {#eq-alg-hasse}
:::

这里引用定理作计数检验。证明利用弗罗贝尼乌斯自同态的次数，见 [Sutherland 的椭圆曲线讲义第 8 讲，定理 8.1](https://math.mit.edu/classes/18.783/2015/LectureNotes8.pdf)。本例中 $N=19$，$q+1=18$，偏差为 $1$，满足上界。若漏掉无穷远点，误得的 $18$ 也在范围内，所以通过上界检查并不能保证计数正确。

### 坐标域和整数倍

对任意阿贝尔群，把 $P$ 重复相加 $k$ 次记作 $\left[k\right]P$，称为**标量乘法**（scalar multiplication）。约定 $\left[0\right]P=\mathcal O$ 且 $\left[-k\right]P=-\left[k\right]P$。例如 $\left[3\right]P=\left[2\right]P+P$。整数倍只用到了群加法。

若 $P$ 的阶为 $r$，那么 $\left[k+r\right]P=\left[k\right]P$。在 $P$ 生成的循环子群里，整数倍只依赖整数模 $r$ 的类。若 $r$ 为素数，就可以把这些类看成标量域 $\FF_r$ 的元素。整数倍的分配律与复合律正好满足 @ref(eq-alg-vs-axioms)。本例中点的坐标在 $\FF_{17}$，而群的标量在 $\FF_{19}$。例如 $\left[19\right]P=\mathcal O$，但 $\left[17\right]P\ne\mathcal O$。

给定 $P$ 和整数 $k$ 求 $\left[k\right]P$，与给定生成元 $P$ 和群元素求出其标量，是方向相反的两个问题。后一个问题称为椭圆曲线离散对数问题（ECDLP）。倍点与点加的计算例见 @ref(math-applied::sec-crypto-ecc, text="椭圆曲线密码学与 ECDH")。下节只需用到整数倍的运算规则。

## 选读二　双线性配对与验证等式 {#sec-alg-bilinear-pairings}

### 把目标群写成乘法群

在 @ref(eq-alg-bilin-scale) 中，两个输入分别乘以 $a,b$，输出就乘以 $ab$。若把输出空间的加法改用乘法记号，零向量就对应单位元，整数倍就写成幂。这正是理解配对公式的关键。

::: definition {#def-alg-pairing title="素数阶循环群上的双线性配对"}
设 $G_1,G_2,G_T$ 都是素数 $r$ 阶的循环群。前两个群采用加法记号，目标群 $G_T$ 采用乘法记号，单位元记作 $1$。考察映射

$$
e\colon G_1\times G_2\to G_T.
$$ {#eq-alg-pairing-map}

若固定任一输入后，关于另一输入的映射都是群同态，就称 $e$ 为**双线性配对**（bilinear pairing）。换言之，对 $P,P'\in G_1$ 和 $Q,Q'\in G_2$ 都有

$$
\begin{aligned}
&e\left(P+P',Q\right)\\
&\quad=e\left(P,Q\right)e\left(P',Q\right),\\
&e\left(P,Q+Q'\right)\\
&\quad=e\left(P,Q\right)e\left(P,Q'\right).
\end{aligned}
$$

若对生成元 $P,Q$ 有 $e\left(P,Q\right)\ne1$，称配对**非退化**。密码学中使用的配对还要求能高效计算 [@boneh-shoup]。
:::

由同态性质，$e\left(0,Q\right)=e\left(P,0\right)=1$。对非负整数 $a,b$，先把第一个位置的和拆开，再拆第二个位置，就得到

$$
e\left(\left[a\right]P,\left[b\right]Q\right)=e\left(P,Q\right)^{ab}.
$$ {#eq-alg-pairing-bilin}

同态把逆元送到逆元，所以负整数也适用。三个群的阶都是 $r$，任一整数换成同一个模 $r$ 剩余类里的其他代表元，等式都不变。因此可以取 $a,b\in\FF_r$。

若 $P,Q$ 是生成元且 $g=e\left(P,Q\right)\ne1$，由素数阶条件，$g$ 也有阶 $r$。换一对生成元相当于取非零的 $a,b$，此时 $ab\ne0$，故 $g^{ab}\ne1$。这说明非退化性与生成元的选择无关。

![从生成元对出发，先做标量乘法再配对，或先配对再取幂，结果相同](../assets/figures/fig-alg-pairing-diagram.svg) {#fig-alg-pairing-diagram caption="沿两条路径都得到同一个目标群元素。左侧对两个输入分别作标量乘法，右侧以两标量的积为指数取幂。"}

::: example {#exa-alg-toy-pairing title="两个模数各管哪一步"}
取两个源群都是模 $5$ 的加法群。在 $\FF_{11}^{\times}$ 中，从 $3^0$ 开始依次乘 $3$，得到 $1,3,9,5,4,1$。所以 $G_T=\langle3\rangle$ 的阶为 $5$。定义

$$
e\left(x,y\right)=3^{xy}\bmod 11.
$$

先检验定义与代表元无关。把 $x$ 换成 $x+5$，指数增加 $5y$，结果多乘的因子是 $\left(3^5\right)^y=1$。换 $y$ 的代表元也一样。指数的加法对应幂的乘法，故两个位置都保持群运算。又 $e\left(1,1\right)=3\ne1$，所以这个配对非退化。

例如 $e\left(2,4\right)$ 的指数是 $8$，模 $5$ 余 $3$，相应的值是 $3^3$ 模 $11$ 的余数 $5$。这个小例子只用来核对群运算。
:::

::: exercise {#ex-alg-pairing-zero title="群同态条件能否排除常值映射"}
在上例中，把 $e$ 改为恒取 $1$ 的映射。它满足两个同态等式吗？它与原配对在哪条条件上不同？

**提示**　取两个生成元，比较它们的像。
:::

::: solution {fold="closed"}
两个等式都变为 $1=1\cdot1$，所以常值映射双线性。但 $e\left(1,1\right)=1$，不满足非退化性。此时无论怎样改变输入，输出都不会变化。
:::

### 两个配对值相等说明什么

以下取非退化配对，固定生成元 $P\in G_1$ 和 $Q\in G_2$。对 $a,b,c\in\FF_r$，令 $A=\left[a\right]P$，$B=\left[b\right]Q$，$C=\left[c\right]P$。比较

$$
e\left(A,B\right)=e\left(C,Q\right).
$$ {#eq-alg-hidden-mul}

记 $g=e\left(P,Q\right)$，左边为 $g^{ab}$，右边为 $g^c$。因为 $g$ 的阶恰好是 $r$，两边相等当且仅当 $ab=c$ 在 $\FF_r$ 中成立。这里有两个独立的理由。双线性给出幂的表达式，非退化性与素数阶条件让我们能从幂相等推出指数在标量域中相等。

下面两例只推导按定义构造的输入为什么满足验证等式。关于群元素的编码、输入检查与协议条件，可继续读 @ref(math-applied::sec-crypto-signatures, text="数字签名体系与双线性配对") 及相应规范。

::: example {#exa-alg-bls title="BLS 签名的验证等式"}
采用签名在 $G_1$、公钥在 $G_2$ 的约定。设消息 $m$ 按方案规定的映射得到 $H\left(m\right)\in G_1$。取非零标量 $s\in\FF_r$，公钥为 $K=\left[s\right]Q$，签名为 $\sigma=\left[s\right]H\left(m\right)$。验证等式为

$$
e\left(\sigma,Q\right)=e\left(H\left(m\right),K\right).
$$ {#eq-alg-bls-verify}

左边从第一个位置提出 $s$，右边从第二个位置提出 $s$，都得到 $e\left(H\left(m\right),Q\right)^s$。

若有 $k$ 份这样的签名，记 $S=\displaystyle\sum_{i=1}^k\sigma_i$。记 $H_i=H\left(m_i\right)$，由第一个位置的同态性质，

$$
\begin{aligned}
e\left(S,Q\right)&=\prod_{i=1}^k e\left(\sigma_i,Q\right)\\
&=\prod_{i=1}^k e\left(H_i,K_i\right).
\end{aligned}
$$

这个代数恒等式本身没有规定哪些输入可以一起验证。BLS 基本方案要求聚合中的各条消息互不相同。对同一消息进行快速聚合验证时，持有证明方案要求事先验证每个公钥对应的持有证明。两种情形的前提见 [BLS 签名草案第 3.1、3.3 节](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-bls-signature-07#section-3)。
:::

::: example {#exa-alg-kzg title="KZG 多项式承诺中的带余除法"}
设 $f\in\FF_r\left[x\right]$ 的次数至多为 $d$，其中 $d\ge1$。给定 $z\in\FF_r$，若 $y=f\left(z\right)$，则由 @ref(thm-alg-poly-division) 有

$$
f\left(x\right)-y=\left(x-z\right)q\left(x\right).
$$

例如取 $d\ge2$，令 $f\left(x\right)=x^2+2x+3$，取 $z=1$ 得 $y=6$，且 $f\left(x\right)-6=\left(x-1\right)\left(x+3\right)$。这个等式在 $\FF_r$ 中按模 $r$ 的算术理解。

在 KZG 承诺中，公开参数包含 $P_i=\left[\tau^i\right]P$（$0\le i\le d$，$P_0=P$），以及 $Q$ 和 $T=\left[\tau\right]Q$。参数以群元素形式给出，无须知道标量 $\tau$。设 $a_i$ 是 $f$ 的第 $i$ 次项系数，则承诺为

$$
C=\sum_{i=0}^d \left[a_i\right]P_i=\left[f\left(\tau\right)\right]P.
$$

对商多项式按相同方式得到 $\pi=\left[q\left(\tau\right)\right]P$。在上面的二次例子中，$\pi=P_1+\left[3\right]P$。要核对的等式是

$$
\begin{aligned}
&e\left(C-\left[y\right]P,Q\right)\\
&\quad=e\left(\pi,T-\left[z\right]Q\right).
\end{aligned}
$$ {#eq-alg-kzg-verify}

左边是 $g$ 的 $f\left(\tau\right)-y$ 次幂，右边是 $g$ 的 $q\left(\tau\right)\left(\tau-z\right)$ 次幂。把 $x=\tau$ 代入最初的多项式恒等式就得到这两个指数相等。验证时只需使用给定的群元素。相应的输入与验证步骤见 [以太坊执行规范中的 KZG 验证](https://ethereum.github.io/execution-specs/src/ethereum/crypto/kzg.py.html)。
:::

### 目标群与有限域扩张

最后把目标群放回第四章的有限域中。设 $p,r$ 是不同的素数，希望 $\FF_{p^n}^\times$ 含有 $r$ 阶子群。由 @ref(thm-alg-finite-field-class)，这个乘法群是 $p^n-1$ 阶循环群。拉格朗日定理给出必要条件 $r\mid\left(p^n-1\right)$。反过来，若满足整除条件，取生成元的 $\left(p^n-1\right)/r$ 次幂就得到 $r$ 阶元素。

当 $r$ 是 $E\left(\FF_p\right)$ 的群阶的素因子时，满足上述条件的最小正整数称为曲线相对于 $r$ 的**嵌入度**（embedding degree），

$$
k=\min\left\{n\ge1:r\mid p^n-1\right\}.
$$ {#eq-alg-embedding-deg}

因为 $p$ 在模 $r$ 的乘法群中有有限阶，所以这样的 $k$ 存在。这个条件只回答目标域的乘法群里有没有所需的子群。它本身没有定义配对映射。

例如当 $k=12$ 时，由 @ref(prop-alg-ff-subfields) 可以在同一代数闭包内选取扩张塔

$$
\FF_p\subseteq\FF_{p^2}\subseteq\FF_{p^6}\subseteq\FF_{p^{12}}.
$$

相邻两层的次数分别为 $2,3,2$。由 @ref(thm-alg-tower-law)，总次数为 $2\cdot3\cdot2=12$。这与本章开头的四元域例子一样，选好每层的基，就可以用下层的元素作为上层的坐标。

::: table {#tab-alg-cs-applications caption="从应用问题回到本篇的代数运算"}
| 问题 | 对应的代数结构 |
| --- | --- |
| 如何表示有限域中的一个字节？ | 在二元域上取八次不可约多项式的商环 |
| 如何从互素模数下的余数恢复整数类？ | 中国剩余定理给出环同构 |
| 如何从不同位置的取值恢复低次多项式？ | 有限域上的多项式插值与根数上界 |
| 如何核对签名的验证等式？ | 配对的两个位置都保持群运算 |
| 如何核对多项式承诺的求值等式？ | 带余除法给出恒等式，双线性把它写成群元素间的等式 |
| 如何描述旋转对空间中各点的作用？ | 旋转群、群作用与线性映射 |
:::
