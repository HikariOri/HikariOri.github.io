---
id: ch-ma-spectral-decomp
title: "谱理论、若尔当标准形与核心矩阵分解"
---

# 谱理论、若尔当标准形与核心矩阵分解

只知道特征值，能不能算出矩阵的高次幂？先比较 $2I_2$ 和 $J=\begin{bmatrix}2&1\\0&2\end{bmatrix}$。它们的特征多项式都是 $\left(t-2\right)^2$。但 $2I_2$ 的平方仍是对角阵，$J^2$ 的右上角却变成 $4$。要解释这一项，必须知道特征向量能否张成全空间，以及缺少的方向如何被映到特征空间。

先用舒尔分解读出特征值，再沿若尔当链追踪上例中多出的一项。若只想估计特征值，可以直接考察矩阵元素或二次型。最后转向矩形矩阵，比较求最小二乘解和构造低秩近似时各自需要的正交基 [@horn-johnson-matrix; @golub-vanloan; @trefethen-bau]。

## 特征值的重数、舒尔分解与若尔当标准形 {#sec-ma-spectral-jordan}

### 特征值、重数与对角化

设 $A\in\CC^{n\times n}$。按 @ref(def-la-eigen)，存在 $v\ne0$ 使 $Av=\lambda v$，等价于 $\lambda I-A$ 奇异。因此特征值恰是特征多项式 $p_A\left(t\right)=\det\left(tI-A\right)$ 的根。它们构成的集合称为**谱**（spectrum），记作 $\Spec\left(A\right)$ 或 $\sigma\left(A\right)$。

$$
\sigma\left(A\right)=\left\{\lambda\in\CC\mid p_A\left(\lambda\right)=0\right\}.
$$ {numbered=false}

谱半径定义为 $\rho\left(A\right) \coloneqq \max_{\lambda \in \sigma\left(A\right)} \left\lvert \lambda \right\rvert$。由 @ref(thm-ma-neumann-gelfand)，对离散时间线性系统 $x_{k+1} = A x_k$，当且仅当 $\rho\left(A\right) < 1$ 时，对任意初始状态 $x_0$ 均有 $x_k = A^k x_0 \to 0$。

对每个特征值 $\lambda \in \sigma\left(A\right)$，其在 $p_{ A}\left(t\right)$ 中作为根的重数称为代数重数（Algebraic Multiplicity），记作 $m_a\left(\lambda\right)$；其对应特征空间的维数称为几何重数（Geometric Multiplicity），记作 $m_g\left(\lambda\right) \coloneqq \dim\ker\left(A - \lambda I\right)$。恒有基本不等式

$$
1 \leq m_g\left(\lambda\right) \leq m_a\left(\lambda\right).
$$ {numbered=false}

要看出右侧的不等式，先把特征空间的一组基扩充为全空间的基。新矩阵是分块上三角阵，左上角为 $\lambda I_d$，其中 $d=m_g\left(\lambda\right)$。所以特征多项式含因子 $\left(t-\lambda\right)^d$。

不同特征值的特征空间之和为直和，且各代数重数之和为 $n$。因此，存在特征基当且仅当每个特征值的几何重数都等于代数重数。此时令 $P$ 的列为这组基，$\Lambda$ 为相应的特征值对角阵，便有 $AP=P\Lambda$。对非负整数 $k$，中间的 $P^{-1}P$ 逐对抵消，得到第一式。将它代入指数级数得到第二式。第三式还要求所有特征值非零。

$$
\begin{aligned}
A^k&=P\Lambda^kP^{-1},\\
\mathrm e^A&=P\mathrm e^\Lambda P^{-1},\\
A^{-1}&=P\Lambda^{-1}P^{-1}.
\end{aligned}
$$ {numbered=false}

::: example {#exa-ma-diag-power title="利用特征分解求高次矩阵幂"}
取 $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$。两行元素之和都为 $3$，故 $\left(1,1\right)^{\mathsf T}$ 是特征值 $3$ 的特征向量。两列之差为 $\left(1,-1\right)^{\mathsf T}$，这给出特征值 $1$ 的特征向量。将它们分别除以 $\sqrt2$，按列排成正交矩阵 $Q$。由 $Q^{-1}=Q^{\mathsf T}$ 得

$$
\begin{aligned}
A^k&=Q\diag\left(3^k,1\right)Q^{\mathsf T}\\
&=\frac12\begin{bmatrix}3^k+1&3^k-1\\3^k-1&3^k+1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}
取 $k=0$ 恢复单位矩阵，取 $k=1$ 恢复原矩阵。无论 $k$ 多大，两坐标相等的分量被放大 $3^k$ 倍，两坐标相反的分量保持不变。
:::

### 舒尔三角化 {#sec-la-other-decomp}

若找不到足够多的特征向量，还能否用标准正交基把矩阵化简？先选一个单位特征向量作为第一列，再在它的正交补中选一组标准正交基。这样已经可以消去第一列主对角元下方的所有元素。

::: theorem {#thm-ma-schur title="Schur 酉三角化定理"}
对任意复方阵 $A \in \CC^{n \times n}$，存在酉矩阵 $U \in \CC^{n \times n}$ 与上三角矩阵 $T \in \CC^{n \times n}$，使得

$$
A = U T U^{\mathrm{H}},
$$ {#eq-ma-schur}

其中 $T$ 的主对角元素恰为 $A$ 的全部特征值（可按任意给定顺序排列）。对实方阵 $A \in \RR^{n \times n}$，存在实正交矩阵 $Q$ 使 $Q^{\mathsf{T}} A Q$ 为拟上三角的实 Schur 形式，其对角块为 $1 \times 1$ 实块（实特征值）或 $2 \times 2$ 实块（共轭复特征值对）。
:::

::: proof
**复数情形**　对阶数归纳。一阶时结论成立。复数域上特征多项式分裂为一次因子，按指定次序取第一个特征值 $\lambda_1$ 及其单位特征向量 $u_1$。用 @ref(thm-la-gram-schmidt) 将它扩充为标准正交基，按列排成 $U_1=\begin{bmatrix}u_1&V_1\end{bmatrix}$。由 $Au_1=\lambda_1u_1$ 及 $V_1^{\mathrm H}u_1=0$ 得

$$
U_1^{\mathrm{H}} A U_1 = \begin{bmatrix} \lambda_1 & w^{\mathrm{H}} \\ 0 & A_1 \end{bmatrix},
$$ {numbered=false}

分块三角阵的特征多项式为对角块特征多项式之积，故 $A_1$ 的特征值恰为余下的 $n-1$ 个，按重数计。由归纳假设，存在酉矩阵 $U_2$ 将 $A_1$ 按指定的剩余次序三角化。取 $U=U_1\diag\left(1,U_2\right)$ 即可。

**实数情形**　若有实特征值，取实单位特征向量，同样可分离出一阶块。否则取非实特征值 $a+\mathrm i b$ 及特征向量 $u+\mathrm i v$，其中 $u,v$ 为实向量。比较实部与虚部，得

$$
Au=au-bv,\qquad Av=bu+av.
$$ {numbered=false}

$u,v$ 线性无关，否则特征向量是实向量的复数倍，实矩阵就会把一个非零实向量映到非实向量。上式说明它们张成实不变平面。在平面内选标准正交基，再扩充到全空间，便分离出一个二阶块，其特征值为 $a\pm\mathrm i b$。对右下角较小的实方阵重复，直到余块为空。
:::

::: proposition {#thm-la-schur title="舒尔形式下的特征值"}
在 @ref(thm-ma-schur) 的复舒尔分解中，酉相似不改变特征多项式。三角矩阵的行列式等于对角元的乘积，所以

$$
p_A\left(z\right)=\prod_{j=1}^n\left(z-T_{jj}\right).
$$ {#eq-la-schur}

这解释了为什么不必先找到一组特征向量就能读出所有特征值。
:::

把 $AU=UT$ 按列展开，第 $j$ 列满足 $Au_j\in\Span\left\{u_1,\ldots,u_j\right\}$。所以前 $j$ 列张成不变子空间，单独的 $u_j$ 却未必是特征向量。开篇的 $J$ 已经是上三角阵，取 $U=I$ 就有 $Je_2=e_1+2e_2$。若 $A$ 正规，@ref(thm-ma-normal-spectral) 保证可把 $T$ 取成对角阵。

### 用不变子空间证明特征方程

::: theorem {#thm-ma-cayley-hamilton title="Cayley–Hamilton 定理"}
任意方阵 $A \in \CC^{n \times n}$ 均满足自身的特征方程，即

$$
p_{ A}\left(A\right) = 0.
$$ {#eq-ma-cayley-hamilton}
:::

::: proof
这里给出与 @ref(thm-la-cayley-hamilton) 不同的证明。由 @ref(thm-ma-schur) 写 $A=UTU^{\mathrm H}$，其中 $T$ 上三角。令 $V_0=\{0\}$，$V_k=\Span\{e_1,\ldots,e_k\}$。因为 $T-t_{kk}I$ 的第 $k$ 列从第 $k$ 行起全为零，它把 $V_k$ 映入 $V_{k-1}$。在乘积

$$
p_A\left(T\right)=\prod_{k=1}^n\left(T-t_{kk}I\right)
$$ {numbered=false}

中，最右端的因子先把 $V_n$ 映入 $V_{n-1}$，依次作用最终映入 $V_0$。故 $p_A\left(T\right)=0$，从而 $p_A\left(A\right)=Up_A\left(T\right)U^{\mathrm H}=0$。
:::

对二阶矩阵 $A$，Cayley–Hamilton 定理给出 $A^2 - \tr\left(A\right) A + \det\left(A\right) I = 0$；若 $A$ 可逆，立得解析求逆公式 $A^{-1} = \left(\tr\left(A\right) I - A\right) / \det\left(A\right)$。一般地，任意高次幂 $A^k$（$k \geq n$）均可化简为 $I, A, \dots, A^{n-1}$ 的线性组合。

### 广义特征向量与若尔当基

回到开篇的 $J$。它的特征值 $2$ 有代数重数 $2$，但 $\ker\left(J-2I\right)=\Span\{e_1\}$ 只有一维。这样的矩阵称为亏损矩阵（defective matrix）。令 $N=J-2I$。虽然 $e_2$ 不是特征向量，却有 $Ne_2=e_1$、$N^2e_2=0$。这给出了第二个基向量。

对算子 $T$ 和特征值 $\lambda$，若非零向量 $v$ 满足 $\left(T-\lambda I\right)^kv=0$，其中 $k$ 为某个正整数，就称它为**广义特征向量**（generalized eigenvector）。使等式成立的最小 $k$ 称为它的阶。普通特征向量恰为一阶广义特征向量 [@axler-ladw]。

::: theorem {#thm-la-gen-eigenspace title="幂零算子与广义特征空间分解定理"}
设 $V$ 是 $n$ 维复向量空间，$n\ge1$。设 $T\colon V\to V$ 是线性算子，$\lambda_1,\ldots,\lambda_m$ 列出它的全部不同特征值，允许有重根。记 $G_i=G\left(\lambda_i,T\right)$ 为与 $\lambda_i$ 对应的全部广义特征向量和零向量组成的集合。

1. 若 $V$ 上的线性算子 $N$ 幂零，则 $N^n=0$，它的谱为 $\{0\}$，且在适当基下为严格上三角阵。任意 $T$ 都有 $V=\ker T^n\oplus\im T^n$。
2. $G_i=\ker\left(T-\lambda_i I\right)^n$ 是 $T$ 的不变子空间。全空间有直和分解

$$
V=\bigoplus_{i=1}^m G_i.
$$ {#eq-la-gen-eigenspace}

在 $G_i$ 上，$T-\lambda_i I$ 的限制是幂零算子，且 $\dim G_i=m_a\left(\lambda_i\right)$。
:::

::: proof
**核何时停止增长**　记 $K_j=\ker T^j$，从 $K_0=\{0\}$ 开始，逐项有 $K_j\subseteq K_{j+1}$。若 $K_j=K_{j+1}$，对 $v\in K_{j+2}$ 有 $Tv\in K_{j+1}=K_j$，故 $v\in K_{j+1}$。如此递推，以后的核都相同。维数每次严格增加至少一维，故至迟在 $K_n$ 稳定。

若 $T=N$ 幂零，核最终是全空间，因此 $N^n=0$。又 $NK_j\subseteq K_{j-1}$，沿这条核空间链逐层扩充基，每个基向量的像都由更早的基向量表示，所以矩阵严格上三角，谱为 $\{0\}$。

一般地，若 $T^nv\in\ker T^n$，则 $v\in K_{2n}=K_n$，即 $T^nv=0$。这证明 $\ker T^n$ 与 $\im T^n$ 的交为零。两者维数之和为 $n$，故直和等于 $V$。

**按特征值分解**　对 $T-\lambda_i I$ 使用核稳定性即得 $G_i=\ker\left(T-\lambda_i I\right)^n$。它在 $T$ 下不变，因为 $T$ 和自己的多项式可交换。记 $p_i\left(t\right)=\left(t-\lambda_i\right)^n$。它们两两互素，乘积是特征多项式的倍数，故由 @ref(thm-ma-cayley-hamilton) 消去 $T$。

先看两个互素因子 $p,q$，设 $p\left(T\right)q\left(T\right)=0$。由多项式的贝祖等式，存在 $a,b$ 使 $ap+bq=1$，所以

$$
\begin{aligned}
v&=a\left(T\right)p\left(T\right)v\\
&\quad+b\left(T\right)q\left(T\right)v.
\end{aligned}
$$ {numbered=false}

第一项被 $q\left(T\right)$ 消去，第二项被 $p\left(T\right)$ 消去。若 $v$ 同时属于两个核，等式右边为零，故分解唯一。先取 $p=p_1$、$q=p_2\cdots p_m$，再在 $\ker q\left(T\right)$ 内重复，即得 @ref(eq-la-gen-eigenspace)。

**比较重数**　在 $G_i$ 上，$T-\lambda_i I$ 的 $n$ 次幂为零。由前面的严格上三角表示，$T$ 在这个空间上的特征多项式是 $\left(t-\lambda_i\right)^{\dim G_i}$。全空间的特征多项式为各块特征多项式之积，比较指数即得结论。
:::

### 若尔当块的构造与计数

每个 $G_i$ 上只剩一个问题。能否把幂零算子分成几条彼此独立的链，每次作用只沿链移动一步？

::: theorem {#thm-ma-jordan title="若尔当标准形定理（Jordan Canonical Form）"}
对任意复方阵 $A \in \CC^{n \times n}$，存在可逆矩阵 $P \in \CC^{n \times n}$ 使得

$$
\begin{aligned}
A&=PJP^{-1},\\
J&=\bigoplus_{i=1}^s J_{m_i}\left(\mu_i\right).
\end{aligned}
$$ {#eq-ma-jordan}

这里 $\mu_i$ 允许重复，$\displaystyle\sum_i m_i=n$。每个 $m$ 阶若尔当块（Jordan block）为 $J_m\left(\mu\right)=\mu I_m+N_m$，其中 $N_m$ 的第一条上对角线全为 $1$，其余元素为零。例如

$$
J_3\left(\mu\right)=\begin{bmatrix}
\mu&1&0\\0&\mu&1\\0&0&\mu
\end{bmatrix}.
$$ {numbered=false}

除了各块的排列次序以外，$J$ 由 $A$ 唯一确定。
:::

::: proof
由 @ref(thm-la-gen-eigenspace)，只需在每个广义特征空间上为幂零算子 $N=A-\lambda I$ 构造链基。记 $K_j=\ker N^j$，$K_0=\left\{0\right\}$，记核首次达到整个广义特征空间的下标为 $\ell$。按 @ref(sec-la-quotient, text="商空间") 的定义，$K_j/K_{j-1}$ 只记录本层新增的方向。对 $2\le j\le\ell$，$N$ 诱导单射

$$
K_j/K_{j-1}\longrightarrow K_{j-1}/K_{j-2}.
$$ {numbered=false}

若代表元相差 $w\in K_{j-1}$，则其像相差 $Nw\in K_{j-2}$，因此这个映射与代表元选择无关。若 $Nv\in K_{j-2}$，则 $N^{j-1}v=0$，故 $v\in K_{j-1}$，这证明了单射性。

先取最高层商空间的一组基及其代表元。每下降一层，将上一层代表元的像保留，再补足本层商空间的一组基。单射性保证保留的像在本层商空间中线性无关。从最底层往上看，每层选出的代表元恰好把 $K_{j-1}$ 的基扩充为 $K_j$ 的基。

每个新补入的向量 $v\in K_j$ 生成一条链，按 $N^{j-1}v,\ldots,Nv,v$ 排列。在这条链上 $N$ 的矩阵仅在第一条上对角线上为 $1$，加回 $\lambda I$ 得若尔当块。长度至少为 $j$ 的链数为 $\dim K_j-\dim K_{j-1}$，故各阶块数唯一确定。
:::

对固定特征值 $\lambda$，记 $d_j=\dim\ker\left(A-\lambda I\right)^j$，其中 $d_0=0$。一个 $m$ 阶块对 $d_j$ 的贡献是 $\min\left(j,m\right)$，其他特征值的块没有贡献。于是 $b_j=d_j-d_{j-1}$ 是阶数至少为 $j$ 的块数，$b_j-b_{j+1}$ 是恰好 $j$ 阶的块数。总块数 $b_1$ 就是几何重数，块的阶数之和是代数重数。

::: example {#ex-ma-chain-count title="由核的增长读出链长"}
设 $A$ 只有特征值 $2$，$N=A-2I$。若 $d_1=2,d_2=4,d_3=5$ 且 $N^3=0$，则第一层有两条链，第二层仍有两条，第三层只剩一条。因此两条链的长度是 $3$ 与 $2$。

![两条若尔当链，作用一次幂零算子时每个向量向左移一格，最左端的向量映为零](../assets/figures/ma-jordan-chains.svg) {#fig-ma-jordan-chains caption="按列数向量得到 2、2、1，按行读链长得到 3、2。"}

取 $v_3$ 使 $N^2v_3\ne0$，令 $v_2=Nv_3$、$v_1=Nv_2$。再在 $K_2$ 中选取 $w_2$，使它的陪集与 $v_2$ 的陪集构成 $K_2/K_1$ 的基。则 $w_1=Nw_2$ 与 $v_1$ 独立。按 $v_1,v_2,v_3,w_1,w_2$ 排列，就得到图中的两块。箭头向左，每个非零的像都是前一个基向量，所以矩阵中的 $1$ 写在主对角线上方。
:::

### 若尔当块的幂与极小多项式

对非负整数 $k$，因 $\lambda I_m$ 与 $N_m$ 可交换，且 $N_m^m=0$，二项式展开只须保留前 $m$ 项。约定标量的零次幂为 $1$，包括 $\lambda=0$ 的情形。

$$
J_m\left(\lambda\right)^k = \sum_{j=0}^{\min\left(k, m-1\right)} \binom{k}{j} \lambda^{k-j} N_m^j.
$$ {#eq-ma-jordan-power}

例如对 $k\ge1$，$J_2\left(2\right)^k$ 的右上角为 $k2^{k-1}$，这解释了开篇的计算。理论上知道链长就能求幂，数值上却很难从近似数据辨认链长。把 $J_2\left(2\right)$ 左下角的零改为 $\varepsilon>0$，特征值就变为 $2\pm\sqrt\varepsilon$，一个二阶块分裂为两个一阶块。若只要求特征值，可用 @ref(thm-ma-schur, text="舒尔分解")，无须判定相近的根是否重合。

使 $m_A\left(A\right)=0$ 的最低次数首一多项式称为**极小多项式**（也称最小多项式，见 @ref(thm-la-minimal-poly)）。它存在是因为特征多项式可以消去 $A$。将任意消去多项式除以 $m_A$，余式仍消去 $A$，次数却更低，故余式只能为零。这也说明 $m_A$ 唯一，且整除特征多项式。

在 $J=J_m\left(\lambda\right)$ 上，把非零多项式写成 $f\left(t\right)=\left(t-\lambda\right)^a g\left(t\right)$，其中 $g\left(\lambda\right)\ne0$。则 $f\left(J\right)=N_m^a g\left(J\right)$。由于 $g\left(J\right)$ 是对角元全为 $g\left(\lambda\right)$ 的上三角阵，它可逆。于是 $f\left(J\right)=0$ 当且仅当 $a\ge m$。这说明 $m_A$ 中各根的重数恰好是相应最大块的阶数。复方阵可对角化当且仅当极小多项式无重根。

在一般数域上，还须要求极小多项式在该域上分裂为一次因子。若不分裂，可改用有理标准形（rational canonical form），见 @ref(ex-ma-32)。其中相伴矩阵（companion matrix）表示多项式关系给出的递推，与由代数余子式构造的经典伴随矩阵含义不同 [@horn-johnson-matrix]。

::: exercise {#ex-ma-chain-ambiguity title="知道最大块和块数够不够"}
设七阶幂零矩阵 $N$ 的极小多项式为 $t^3$，且 $\dim\ker N=3$。列出所有可能的若尔当块大小。若还知道 $\rank N^2=1$，能否唯一确定块大小？
:::

::: solution {fold="closed"}
共有三块，最大块为三阶，阶数之和为 $7$。去掉一个三阶块后，余下两块的阶数之和为 $4$，故只有 $\left(3,3,1\right)$ 与 $\left(3,2,2\right)$ 两种可能。

平方后每个三阶块贡献秩 $1$，其余块贡献秩 $0$。所以 $\rank N^2=1$ 只允许第二种。也可以用核维数 $0,3,6,7$ 的相邻差 $3,3,1$ 来核对。再试用同一方法解 @ref(ex-ma-29) 和 @ref(ex-ma-30)。
:::

## 盖尔圆盘、变分原理与谱刻画 {#sec-ma-gershgorin-variational}

### 盖尔圆盘定理

能否不解特征方程就判定矩阵可逆？若每个对角元的模都大于同行其余元素的模之和，下面的定位结果就能将零排除在谱之外 [@horn-johnson-matrix]。

::: theorem {#thm-ma-gershgorin title="Gershgorin 盖尔圆定理"}
设 $A = \left(a_{ij}\right) \in \CC^{n \times n}$，记第 $i$ 行非对角元模长之和为 $\displaystyle R_i \coloneqq \sum_{j \neq i} \left\lvert a_{ij} \right\rvert$，构造闭圆盘 $D_i \coloneqq \left\{z \in \CC \mid \left\lvert z - a_{ii} \right\rvert\leq R_i\right\}$。则 $A$ 的全部特征值均位于这 $n$ 个盖尔圆盘的并集中：

$$
\sigma\left(A\right) \subseteq \bigcup_{i=1}^{n} D_i.
$$ {#eq-ma-gershgorin}

此外，若其中 $k$ 个圆盘的并集与其余 $n - k$ 个圆盘不相交，则这 $k$ 个圆盘的并集内按代数重数计恰好包含 $k$ 个特征值。对 $A^{\mathsf{T}}$ 应用同一结论可知，所有特征值亦同时落于列盖尔圆盘的并集中。
:::

::: proof
设 $A x = \lambda x$（$x \neq 0$），选取模长最大的分量下标 $p$，使 $\left\lvert x_p \right\rvert= \max_{1 \leq j \leq n}\left\lvert x_j \right\rvert> 0$。考察 $A x = \lambda x$ 的第 $p$ 行分量方程 $\displaystyle \left(\lambda - a_{pp}\right)x_p = \sum_{j \neq p} a_{pj} x_j$，两端取模并应用三角不等式得

$$
\begin{aligned}
\left\lvert \lambda - a_{pp} \right\rvert\left\lvert x_p \right\rvert&\leq \sum_{j \neq p} \left\lvert a_{pj} \right\rvert\left\lvert x_j \right\rvert\\
&\leq \left\lvert x_p \right\rvert\sum_{j \neq p} \left\lvert a_{pj} \right\rvert\\
&= R_p \left\lvert x_p \right\rvert.
\end{aligned}
$$ {numbered=false}

约去 $\left\lvert x_p\right\rvert$ 即得 $\lambda\in D_p$。转置不改变特征多项式，故列圆盘的结论也成立。

为证明计数结论，记 $D=\diag\left(a_{11},\ldots,a_{nn}\right)$，令 $A\left(t\right)=D+t\left(A-D\right)$，其中 $0\le t\le1$。由刚证的包含关系，每个特征值始终留在原有圆盘的并集内，因为半径变为 $tR_i$。两组互不相交的有限个闭圆盘的并集之间有正距离。

固定 $t_0$。若所选组中的根数在 $t_0$ 附近不恒定，可取 $t_j\to t_0$，使这一组总有同一个根数 $h$，与 $t_0$ 时不同。将这 $h$ 个根排在前面，其余根放在后面，均按重数列出。所有根都在固定的有界闭集内，可取子列使 $n$ 个坐标同时收敛。两组都是闭集且不相交，因此极限中恰有 $h$ 个坐标在所选组内。

把各特征多项式写成 $n$ 个首一一次因子的乘积，取极限。因为特征多项式的系数随 $t$ 连续，所得乘积正是 $A\left(t_0\right)$ 的特征多项式。于是所选组在 $t_0$ 时也有 $h$ 个根，与假设矛盾。因此根数局部恒定，在连通区间 $[0,1]$ 上便恒定。$t=0$ 时根就是各个对角元，所选组中恰有 $k$ 个。
:::

若每个 $\left\lvert a_{ii}\right\rvert>R_i$，则原点落在所有圆盘之外，所以严格行对角占优矩阵可逆。

::: example {#ex-ma-disjoint-disks title="实矩阵的三个圆盘为何各含一个实根"}
考察 @ref(fig-ma-gershgorin) 所对应的矩阵

$$
A = \begin{bmatrix} 1 & 0.5 & 0 \\ 0.4 & 3 & 0.4 \\ 0 & 0.5 & 5 \end{bmatrix}
$$ {numbered=false}

的三个行圆盘。圆心为 $1,3,5$，半径依次为 $0.5,0.8,0.5$。相邻圆心相距 $2$，大于半径之和 $1.3$。所以每个圆盘中按重数计恰有一个特征值。矩阵为实矩阵，非实特征值会与它的共轭同时出现，且两者到实圆心等距。这与每盘只有一个根矛盾，所以三个根均为实数。

还可以直接核算。记 $s=t-3$，沿首行展开得

$$
\begin{aligned}
p_A\left(t\right)&=\left(s+2\right)\left(s^2-2s-0.2\right)\\
&\quad-0.2\left(s-2\right)\\
&=s\left(s^2-4.4\right).
\end{aligned}
$$ {numbered=false}

故三个根为 $3-\sqrt{4.4}$、$3$ 和 $3+\sqrt{4.4}$，约为 $0.9024,3,5.0976$。

![三个圆盘的圆心为 1、3、5，三个实特征值分别位于各盘内的实轴上](../assets/figures/fig-ma-gershgorin.svg) {#fig-ma-gershgorin caption="三个分离的行盖尔圆盘。中间的特征值与圆心重合，两侧特征值略微偏离各自的圆心。"}
:::

@ref(fig-ma-gershgorin-disks) 对应配套实验中的三阶复矩阵。三个行盖尔圆盘也互不相交，故各含一个特征值。此时多项式的系数不再全是实数，上述共轭配对的论证不适用。

![三个互不相交的行盖尔圆盘，每个圆盘内都有一个特征值](../assets/figures/ma_gershgorin_disks.png) {#fig-ma-gershgorin-disks caption="复平面上的三个行盖尔圆盘。十字标出对角元，实心点标出数值计算所得的特征值。"}

::: exercise {#ex-ma-scaled-disks title="换一组坐标把相交的圆盘分开"}
令 $A=\begin{bmatrix}1&4\\1/4&5\end{bmatrix}$，$D=\diag\left(d,1\right)$，其中 $d>0$。原来的行圆盘能否分别计数？选取 $d$ 使 $D^{-1}AD$ 的两个行圆盘半径之和最小，并据此定位 $A$ 的特征值。
:::

::: solution {fold="closed"}
两圆心相距 $4$，原半径之和为 $4+1/4$，圆盘相交，不能直接逐盘计数。相似变换保持特征值和这里的两个对角元不变，非对角元变为 $4/d$ 与 $d/4$。两者乘积为 $1$，所以和至少为 $2$，在 $d=4$ 时取等。

此时半径均为 $1$，两盘分离。因矩阵为实矩阵，每盘各含一个实根，分别在 $[0,2]$ 和 $[4,6]$ 内。直接求根得到 $3\pm\sqrt5$，与估计相符。
:::

### 瑞利商与 Courant–Fischer 极小极大定理

盖尔圆盘只用到矩阵元素。若 $A$ 是埃尔米特矩阵，还可以从二次型在不同方向的取值恢复全部特征值。实对称矩阵的情形用 @ref(thm-la-spectral) 选取标准正交特征基，复数情形用 @ref(thm-ma-normal-spectral)。

::: definition {#def-ma-rayleigh title="瑞利商（Rayleigh Quotient）"}
设 $A \in \CC^{n \times n}$ 为埃尔米特矩阵，对任意非零向量 $x \in \CC^n$，定义瑞利商为

$$
R_{ A}\left(x\right) \coloneqq \frac{ x^{\mathrm{H}} A x}{ x^{\mathrm{H}} x}.
$$ {#eq-ma-rayleigh}
:::

写 $A=U\Lambda U^{\mathrm H}$，按降序记特征值为 $\lambda_1\ge\cdots\ge\lambda_n$。令 $y=U^{\mathrm H}x$，则

$$
R_A\left(x\right)=\frac{\sum_i\lambda_i\left\lvert y_i\right\rvert^2}{\sum_i\left\lvert y_i\right\rvert^2}.
$$ {numbered=false}

权重非负且归一化后总和为 $1$，所以

$$
\lambda_{\min}\left(A\right) \leq R_{ A}\left(x\right) \leq \lambda_{\max}\left(A\right),
$$ {numbered=false}

等号恰在 $x$ 属于相应极端特征值的特征空间时成立。瑞利商对非零数乘不变，故只需考虑单位向量。

$$
\begin{aligned}
\lambda_1&=\max_{\left\lVert x\right\rVert_2=1}x^{\mathrm H}Ax,\\
\lambda_n&=\min_{\left\lVert x\right\rVert_2=1}x^{\mathrm H}Ax.
\end{aligned}
$$ {#eq-ma-rayleigh-extrema}

例如 $A=\diag\left(3,1\right)$，取实单位向量 $x=\left(\cos\theta,\sin\theta\right)^{\mathsf T}$，就有 $R_A\left(x\right)=2+\cos\left(2\theta\right)$。沿两条坐标轴分别取得 $3$ 与 $1$。

也可将复坐标拆成实部与虚部，用实数乘子 $\lambda$ 处理单位长度约束。拉格朗日函数 $L=x^{\mathrm H}Ax-\lambda\left(x^{\mathrm H}x-1\right)$ 沿任意复方向 $h$ 的实方向导数为 $2\operatorname{Re}\left(h^{\mathrm H}\left(Ax-\lambda x\right)\right)$。若它恒为零，取 $h=Ax-\lambda x$ 就得到特征方程。下面进一步在不同维数的子空间上比较极值 [@horn-johnson-matrix]。

::: theorem {#thm-ma-courant-fischer title="Courant–Fischer 极小极大定理"}
设 $A\in\CC^{n\times n}$ 为埃尔米特矩阵，$\lambda_1\ge\cdots\ge\lambda_n$。固定 $1\le k\le n$，记 $d=n-k+1$，则

$$
\begin{aligned}
\lambda_k&=\max_{\dim S=k}\min_{0\ne x\in S}R_A\left(x\right)\\
&=\min_{\dim T=d}\max_{0\ne x\in T}R_A\left(x\right).
\end{aligned}
$$ {#eq-ma-courant-fischer}
:::

::: proof
令 $u_i$ 为按上述次序排列的标准正交特征向量，取

$$
\begin{aligned}
S_0&=\Span\{u_1,\ldots,u_k\},\\
T_0&=\Span\{u_k,\ldots,u_n\}.
\end{aligned}
$$ {numbered=false}

由瑞利商的加权平均式，$S_0$ 上最小值为 $\lambda_k$，$T_0$ 上最大值也是 $\lambda_k$，都在 $u_k$ 处达到。内层极值存在，因为只需在相应子空间的紧单位球面上取极值。

对任意 $k$ 维子空间 $S$，因 $k+d=n+1$，维数公式给出 $\dim\left(S\cap T_0\right)\ge1$。交中任意非零向量的瑞利商至多为 $\lambda_k$，所以 $S$ 上的最小值不超过 $\lambda_k$。而 $S_0$ 已达到该值，第一式得证。

同样，任一 $d$ 维子空间 $T$ 都与 $S_0$ 有非零交。交中非零向量的瑞利商至少是 $\lambda_k$，故 $T$ 上最大值不小于 $\lambda_k$。取 $T_0$ 即达下界，第二式得证。
:::

::: example {#exa-ma-middle-plane title="在哪个平面上能读出中间的特征值"}
令 $A=\diag\left(5,2,-1\right)$。由 @ref(eq-ma-courant-fischer)，所有二维子空间中，最小瑞利商最大可达 $2$。取前两个坐标轴张成的平面即可达到。

还能找到别的平面吗？令 $v=\left(e_1+e_3\right)/\sqrt2$。因为 $v^{\mathrm H}Av=2$，且 $e_2^{\mathrm H}Av=0$，在 $x=ae_2+bv\ne0$ 处有

$$
R_A\left(x\right)
=\frac{2\left\lvert a\right\rvert^2+2\left\lvert b\right\rvert^2}
{\left\lvert a\right\rvert^2+\left\lvert b\right\rvert^2}=2.
$$ {numbered=false}

这个平面同时达到两式的外层极值。中间特征值虽为单根，最优平面却不唯一，平面内的 $v$ 甚至不是特征向量。
:::

### 广义特征值问题

若分母用另一个正定二次型来度量长度，就会遇到一对矩阵的特征值问题。一般地，给定 $A,B\in\CC^{n\times n}$，求标量 $\lambda$ 与向量 $x$，使

$$
A x = \lambda B x, \qquad x \neq 0.
$$ {#eq-ma-gevp}

这里的“广义”指矩阵对 $\left(A,B\right)$。若尔当链中的广义特征向量则由单个算子的幂定义。若 $B$ 可逆，左乘 $B^{-1}$ 就得到普通特征值问题。但即使 $A,B$ 都是埃尔米特矩阵，$B^{-1}A$ 也未必是埃尔米特矩阵。若进一步有 $B\succ0$，写 $B=LL^{\mathrm H}$，令 $y=L^{\mathrm H}x$，并记 $L^{-\mathrm H}=\left(L^{\mathrm H}\right)^{-1}$。两边左乘 $L^{-1}$ 得

$$
\left(L^{-1}AL^{-\mathrm H}\right)y=\lambda y.
$$ {numbered=false}

括号中的矩阵等于其共轭转置，因此有实特征值和标准正交特征基 $y_i$。取 $x_i=L^{-\mathrm H}y_i$，便有 $x_i^{\mathrm H}Bx_j=y_i^{\mathrm H}y_j=\delta_{ij}$。这是说可以选到一组 $B$-标准正交的特征向量。重特征值对应的向量仍需在其特征空间内正交化。

对同一换元，令 $C=L^{-1}AL^{-\mathrm H}$，则广义瑞利商满足

$$
\frac{x^{\mathrm H}Ax}{x^{\mathrm H}Bx}
=\frac{y^{\mathrm H}Cy}{y^{\mathrm H}y}.
$$ {numbered=false}

可逆映射 $x\mapsto L^{\mathrm H}x$ 在同维子空间之间给出一一对应。因此 @ref(eq-ma-courant-fischer) 的两式对左边的商仍成立，给出矩阵对的广义特征值。见 @ref(ex-ma-23)。

例如在振动方程 $M\ddot x+Kx=0$ 中，若质量矩阵 $M$ 和刚度矩阵 $K$ 均实对称正定，代入 $x\left(t\right)=v\mathrm e^{\mathrm i\omega t}$ 得 $Kv=\omega^2Mv$。广义特征值就是固有角频率的平方。

若 $\det\left(A-\lambda B\right)$ 不恒为零，则称方阵对 $\left(A,B\right)$ 为正则矩阵对。相应的广义特征值问题可用 QZ 分解处理，见 @ref(tab-ma-decompositions)。当 $B$ 奇异时，用齐次方程 $\beta Ax=\alpha Bx$ 可以表示无穷特征值 [@golub-vanloan]。这里 $\alpha,\beta$ 不同时为零。取 $A=I_2$、$B=\diag\left(1,0\right)$，沿 $e_1$ 有 $\alpha/\beta=1$，沿 $e_2$ 则只能取 $\beta=0$，后者对应无穷特征值。

### 非正规矩阵与瞬态增长

方阵的**数值域**（numerical range）为 $W\left(A\right)=\{x^{\mathrm H}Ax\mid\left\lVert x\right\rVert_2=1\}$。取单位特征向量可知 $\sigma\left(A\right)\subseteq W\left(A\right)$。对正规矩阵，沿标准正交特征基展开可见，数值域恰为特征值的凸包。反过来，每组选定的凸组合权重都可由取坐标为权重的平方根来实现。对非正规矩阵，数值域可能大得多。

对连续系统 $\dot x=Ax$，决定所有解能否趋于零的是**谱横坐标** $\alpha\left(A\right)=\max_{\lambda\in\sigma\left(A\right)}\operatorname{Re}\lambda$。在每个若尔当块内，最后一个分量是常数乘 $\mathrm e^{\lambda t}$。从下往上逐行解方程，每次乘以 $\mathrm e^{-\lambda t}$ 后只需对下方一行已求出的多项式积分。因此各分量都是多项式乘 $\mathrm e^{\lambda t}$。若 $\alpha\left(A\right)<0$，各分量都趋于零。反之，沿实部非负的特征值对应的特征向量就能得到不趋于零的解。

长度是否从一开始就减小？直接求导得

$$
\frac{\mathrm d}{\mathrm dt}\left\lVert x\right\rVert_2^2
=2\operatorname{Re}\left(x^{\mathrm H}Ax\right).
$$ {numbered=false}

令 $H=\left(A+A^{\mathrm H}\right)/2$。右边等于 $2x^{\mathrm H}Hx$，故由 @ref(eq-ma-rayleigh-extrema)，单位初值的长度平方的最大初始增长率是 $2\lambda_{\max}\left(H\right)$。只要数值域中有实部为正的点，这个增长率就是正的，即使 $\alpha\left(A\right)<0$。

::: example {#exa-ma-nonnormal-transient title="非正规稳定系统的显著瞬态增长"}
取 $A=\begin{bmatrix}-1&100\\0&-2\end{bmatrix}$。它的特征值为 $-1,-2$，但在 $v=\left(1,1\right)^{\mathsf T}/\sqrt2$ 处，$v^{\mathsf T}Av=48.5>0$。

再看另一个初值 $x\left(0\right)=e_2$。先解 $x_2'=-2x_2$，得 $x_2\left(t\right)=\mathrm e^{-2t}$。第一式化为 $x_1'+x_1=100\mathrm e^{-2t}$，乘以积分因子 $\mathrm e^t$ 并积分，得

$$
\begin{aligned}
\mathrm e^t x_1\left(t\right)&=100\left(1-\mathrm e^{-t}\right),\\
x_1\left(t\right)&=100\left(\mathrm e^{-t}-\mathrm e^{-2t}\right).
\end{aligned}
$$ {numbered=false}

令 $s=\mathrm e^{-t}$，则 $x_1=100s\left(1-s\right)$，在 $s=1/2$ 即 $t=\ln2$ 时达到最大值 $25$。这个初值的长度起初还会略微下降，因为 $e_2^{\mathsf T}Ae_2=-2$。但在 $t=\ln 2$ 时，长度已超过 $25$，最后才趋于零。

从特征向量看，$e_2=100e_1- \left(100,-1\right)^{\mathsf T}$。两个大分量在初始时刻抵消，随后以不同速率衰减，抵消就被破坏了。参见 @ref(fig-ma-exp-transient) 中另一组同谱矩阵的比较。
:::

## 核心矩阵分解与摩尔–彭罗斯广义逆 {#sec-ma-decompositions}

要从矩阵中读出什么信息，决定了应当保留什么结构。@ref(tab-ma-decompositions) 中，行置换记为 $P$，一般可逆换基矩阵记为 $X$。正交或酉因子保持欧氏长度，一般可逆矩阵则没有这种保证。

::: table {#tab-ma-decompositions caption="矩阵分解的适用条件与用途"}
| 分解 | 形式 | 条件与用途 |
| --- | --- | --- |
| LU | $PA=LU$ | 非奇异方阵，重复求解 |
| QR | $A=QR$ | 直角坐标变换，最小二乘 |
| Cholesky | $A=LL^{\mathrm H}$ | 埃尔米特正定矩阵 |
| 分块 LDL | $PAP^{\mathrm H}=LDL^{\mathrm H}$ | 埃尔米特不定矩阵，可用二阶主元 |
| 特征分解 | $A=X\Lambda X^{-1}$ | 可对角化方阵，计算幂 |
| 舒尔分解 | $A=UTU^{\mathrm H}$ | 复方阵，酉三角化 |
| 若尔当分解 | $A=XJX^{-1}$ | 复方阵，研究链结构 |
| 奇异值分解 | $A=U\Sigma V^{\mathrm H}$ | 任意矩阵，低秩近似 |
| 极分解 | $A=UH$ | 方阵，分离伸缩与等距变换 |
| QZ | $Q^{\mathrm H}AZ=S$ 和 $Q^{\mathrm H}BZ=T$ | 正则矩阵对，广义特征值 |
| 非负分解 | $A\approx WH$ | 逐项非负数据的近似表示 |
:::

### 解方程时如何选择三角分解

消元和正交化的实矩阵介绍见 @ref(sec-la-lu-qr-chol)。这里先问分解能否复用，再看何时可以省去行交换。

**LU 与 Cholesky**　对非奇异方阵，带行交换的消元给出 $PA=LU$，其中 $L$ 是单位下三角阵，$U$ 是非奇异上三角阵。每次求解 $Ax=b$，只需先解 $Ly=Pb$，再解 $Ux=y$。对实稠密 $n$ 阶方阵，首次分解的运算量主项为 $\tfrac23 n^3$，随后每个右端的代价为 $O\left(n^2\right)$ [@golub-vanloan]。

若消元时各阶顺序主子式均非零，无须换行。把 $U$ 的对角元提到对角阵 $D$，就得 $A=LDM^{\mathsf T}$，其中 $L,M$ 均为单位下三角阵。该分解唯一，因为比较两种分解，移项后一个单位下三角阵等于一个上三角阵，只能同为单位阵，随后比较对角元即可。若 $A$ 为埃尔米特矩阵，对分解取共轭转置再利用唯一性，得 $A=LDL^{\mathrm H}$ 且 $D$ 为实对角阵。

若 $A\succ0$，每个顺序主子矩阵也正定，因为把向量末尾补零后，其二次型值不变。因此各阶顺序主子式非零，可以依次消元。由合同变换 $D=L^{-1}AL^{-\mathrm H}$ 知各主元均为正。将 $D$ 的正平方根吸收到 $L$ 中，就得到对角元为正的唯一 Cholesky 因子。反之，不定矩阵即使可逆也可能没有一阶非零对角主元，例如 $\begin{bmatrix}0&1\\1&0\end{bmatrix}$。这就是分块 LDL 允许二阶对角块的原因。

### 约化 QR 与最小二乘

设 $A\in\CC^{m\times n}$，$m\ge n$。对第 $j$ 列，先减去它在前 $j-1$ 个已选正交方向上的投影。若余量非零，将其单位化作为 $q_j$。若余量为零，在已有方向的正交补中任选一个单位向量作为 $q_j$，此时 $r_{jj}=0$。由于 $m\ge n$，这一步总能完成。于是 $Q^{\mathrm H}Q=I_n$，$R=Q^{\mathrm H}A$ 上三角，且 $A=QR$。

计算中也可用 Givens 旋转或 Householder 反射逐列消元。对非零向量 $v$，定义

$$
H = I - 2\frac{ v v^{\mathrm{H}}}{ v^{\mathrm{H}} v},
$$ {numbered=false}

记 $P=vv^{\mathrm H}/\left(v^{\mathrm H}v\right)$。由 $P=P^{\mathrm H}=P^2$ 得 $H^{\mathrm H}=H$ 及 $H^2=I$，所以 $H$ 酉。它反转 $v$ 方向，保持正交补中的向量不变。

**最小二乘**　@ref(thm-la-ols) 把问题归结为向 $\im A$ 作正交投影。现在手中有 $Q$，可以先沿 $\im Q$ 分解残差。令 $P=QQ^{\mathrm H}$，则

$$
b-Ax=Q\left(Q^{\mathrm H}b-Rx\right)+\left(I-P\right)b.
$$ {numbered=false}

右端两项正交，且 $Q$ 保持长度，故

$$
\begin{aligned}
\left\lVert Ax-b\right\rVert_2^2
&=\left\lVert Rx-Q^{\mathrm H}b\right\rVert_2^2\\
&\quad+\left\lVert \left(I-QQ^{\mathrm H}\right)b\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

第二项与 $x$ 无关。若 $A$ 满列秩，$\im Q=\im A$ 且 $R$ 可逆。令第一项为零就得到唯一解，即求解

$$
R x = Q^{\mathrm{H}} b,
$$ {numbered=false}

这样无须形成 $A^{\mathrm H}A$，避免了 @ref(eq-la-cond-square) 中的条件数平方。

::: example {#exa-ma-deficient-qr title="投到 Q 的列空间后还有残差吗"}
在 $\RR^3$ 中，取 $A=\begin{bmatrix}e_1&e_1\end{bmatrix}$，$b=e_1+e_2$。第二列减去投影后为零，补入 $e_2$ 得到一种约化 QR 分解

$$
Q=\begin{bmatrix}e_1&e_2\end{bmatrix},\qquad
R=\begin{bmatrix}1&1\\0&0\end{bmatrix}.
$$ {numbered=false}

虽然 $Pb=b$，但 $\im A$ 只有一维。方程 $Rx=Q^{\mathsf T}b$ 的第二行要求 $0=1$。由残差分解可知

$$
\left\lVert Ax-b\right\rVert_2^2
=\left(x_1+x_2-1\right)^2+1.
$$ {numbered=false}

最小残差的长度为 $1$，全部最小二乘解为 $\left(t,1-t\right)^{\mathsf T}$。其中哪一个最短？稍后用伪逆来回答。
:::

### 奇异值分解与输入、输出空间的正交基

任意矩形矩阵都可以分别选取输入和输出空间的标准正交基，使得每个输入基向量只沿一个输出方向伸缩或被消去。实数情形见 @ref(thm-la-svd)，下面给出复数情形及低秩近似的取等条件 [@horn-johnson-matrix; @trefethen-bau]。

::: theorem {#thm-ma-svd title="奇异值分解定理（SVD）"}
对任意复矩阵 $A \in \CC^{m \times n}$，存在酉矩阵 $U \in \CC^{m \times m}$、$V \in \CC^{n \times n}$ 以及非负矩形对角矩阵 $\Sigma \in \RR^{m \times n}$，使得

$$
A = U\Sigma V^{\mathrm{H}},
$$ {#eq-ma-svd}

记 $q=\min\left(m,n\right)$、$r=\rank A$。$\Sigma$ 的 $q$ 个对角元是按降序排列的奇异值 $\sigma_i=\sqrt{\lambda_i\left(A^{\mathrm H}A\right)}$，其中右侧特征值也按降序排列。恰有 $r$ 个奇异值为正。若 $u_i,v_i$ 分别为 $U,V$ 的第 $i$ 列，则对 $1\le i\le q$ 有 $Av_i=\sigma_i u_i$、$A^{\mathrm H}u_i=\sigma_i v_i$。矩阵可写成

$$
A = \sum_{i=1}^{r} \sigma_i u_i v_i^{\mathrm{H}}.
$$ {numbered=false}
:::

::: proof
由 $\ker\left(A^{\mathrm H}A\right)=\ker A$，埃尔米特半正定矩阵 $A^{\mathrm H}A$ 的正特征值恰有 $r$ 个。取按特征值降序排列的标准正交特征基 $v_1,\ldots,v_n$。对 $1\le i\le r$ 定义 $u_i=Av_i/\sigma_i$，则

$$
\begin{aligned}
u_i^{\mathrm{H}} u_j &= \frac{1}{\sigma_i\sigma_j} v_i^{\mathrm{H}} A^{\mathrm{H}} A v_j \\
&= \frac{\sigma_j^2}{\sigma_i\sigma_j}\delta_{ij} \\
&= \delta_{ij}.
\end{aligned}
$$ {numbered=false}

若 $j>r$，则 $\left\lVert Av_j\right\rVert_2^2=v_j^{\mathrm H}A^{\mathrm H}Av_j=0$。因此前 $r$ 个 $u_i$ 张成 $\im A$。将它们扩充为 $\CC^m$ 的标准正交基，新增向量属于 $\ker A^{\mathrm H}$。由构造有 $AV=U\Sigma$。右乘 $V^{\mathrm H}$ 得到分解式，再取共轭转置并右乘 $U$，即得 $A^{\mathrm H}U=V\Sigma^{\mathrm H}$。若 $A=0$，任选两组标准正交基即可，此时秩一展开为空和。若 $m<n$，$A^{\mathrm H}A$ 的最后 $n-m$ 个特征值必为零，按约定它们不计入这 $q$ 个奇异值。
:::

**完整、薄与紧分解**　完整分解保留两组基的所有列。薄分解只保留左右各 $q$ 列及 $q$ 阶对角块。紧分解只保留对应于正奇异值的 $r$ 列。前两种分解可保留零奇异值，三者都能准确恢复原矩阵。若 $k<r$，只保留前 $k$ 项才会引入截断误差。

### 最佳低秩近似与唯一性

让输入遍历所有单位向量，输出误差的最大长度就是谱范数误差。Frobenius 范数误差的平方则把各个标准基向量上的误差平方相加。两种准则都可以通过截断达到最优，它们对最优解的限制却不同。

::: theorem {#thm-ma-eckart-young title="Eckart–Young–Mirsky 最佳低秩近似定理"}
设 $A \in \CC^{m \times n}$ 的秩为 $r$，奇异值为 $\sigma_1 \geq \dots \geq \sigma_r > 0$。对任意 $1 \leq k < r$，截断奇异值分解 $\displaystyle A_k = \sum_{i=1}^{k}\sigma_i u_i v_i^{\mathrm{H}}$ 同时达到如下两个极小值：

$$
\begin{aligned}
&\min_{\rank B\le k}\left\lVert A-B\right\rVert_2\\
&=\left\lVert A-A_k\right\rVert_2=\sigma_{k+1},
\end{aligned}
$$ {#eq-ma-eym-2}

$$
\begin{aligned}
&\min_{\rank B\le k}\left\lVert A-B\right\rVert_{\mathrm F}\\
&=\left\lVert A-A_k\right\rVert_{\mathrm F}\\
&=\sqrt{\sum_{i=k+1}^r\sigma_i^2}.
\end{aligned}
$$ {#eq-ma-eym-frob}

当且仅当 $\sigma_k > \sigma_{k+1}$ 时，Frobenius 范数意义下的最佳秩-$k$ 近似唯一。
:::

::: proof
首先直接计算知 $\displaystyle A - A_k = \sum_{i=k+1}^{r}\sigma_i u_i v_i^{\mathrm{H}}$，故 $\left\lVert A - A_k \right\rVert_2 = \sigma_{k+1}$ 且 $\displaystyle \left\lVert A - A_k \right\rVert_{\mathrm{F}}^2 = \sum_{i=k+1}^{r}\sigma_i^2$。

对任意满足 $\rank\left(B\right) \leq k$ 的矩阵 $B$，由秩–零度定理知 $\dim\ker\left(B\right) \geq n - k$。考察 $\left(k + 1\right)$ 维子空间 $W \coloneqq \Span\left\{ v_1, \dots, v_{k+1}\right\}$，由维数公式 $\dim\left(\ker\left(B\right) \cap W\right) \geq 1$，故存在单位向量 $\displaystyle x = \sum_{i=1}^{k+1} c_i v_i \in \ker\left(B\right) \cap W$。于是

$$
\begin{aligned}
\left\lVert A - B \right\rVert_2^2 &\geq \left\lVert \left(A - B\right) x \right\rVert_2^2 \\
&= \left\lVert A x \right\rVert_2^2 \\
&= \sum_{i=1}^{k+1} \sigma_i^2 \left\lvert c_i \right\rvert^2 \\
&\geq \sigma_{k+1}^2 \sum_{i=1}^{k+1}\left\lvert c_i \right\rvert^2 \\
&= \sigma_{k+1}^2,
\end{aligned}
$$ {numbered=false}

从而证得谱范数版本 @ref(eq-ma-eym-2)。

**Frobenius 范数与唯一性**　令 $P$ 为到 $\im B$ 的正交投影，$d=\rank B\le k$。按列作正交分解，则

$$
\begin{aligned}
\left\lVert A-B\right\rVert_{\mathrm F}^2
&=\left\lVert \left(I-P\right)A\right\rVert_{\mathrm F}^2\\
&\quad+\left\lVert PA-B\right\rVert_{\mathrm F}^2.
\end{aligned}
$$ {numbered=false}

第一项是 $\left\lVert A\right\rVert_{\mathrm F}^2-\left\lVert PA\right\rVert_{\mathrm F}^2$。令 $a_i=\left\lVert Pu_i\right\rVert_2^2$，其中 $1\le i\le m$。则 $0\le a_i\le1$，且 $\displaystyle\sum_{i=1}^m a_i=\tr P=d$。在右奇异向量基下逐列求长度平方，得到

$$
\left\lVert PA\right\rVert_{\mathrm F}^2=\sum_{i=1}^r\sigma_i^2 a_i.
$$ {numbered=false}

前 $k$ 项未用的权重 $\displaystyle h=\sum_{i=1}^k\left(1-a_i\right)$ 至少等于其余各项的权重之和。前 $k$ 项每单位权重至少对应 $\sigma_k^2$，后面的每单位至多对应 $\sigma_{k+1}^2$。所以

$$
\begin{aligned}
&\sum_{i=1}^k\sigma_i^2-\left\lVert PA\right\rVert_{\mathrm F}^2\\
&\ge\left(\sigma_k^2-\sigma_{k+1}^2\right)h\ge0.
\end{aligned}
$$ {numbered=false}

代回即得 @ref(eq-ma-eym-frob)。若 $\sigma_k>\sigma_{k+1}$，达到最优必有 $h=0$ 且 $B=PA$。此时前 $k$ 个 $u_i$ 都在投影空间中，已占满其维数，故 $B=A_k$。若 $\sigma_k=\sigma_{k+1}$，用第 $k+1$ 项替换第 $k$ 项即可得到另一个同样好的近似。
:::

边界情形可以直接判定。$k=0$ 时只有零矩阵可选。$k\ge r$ 时取 $B=A$ 才能使误差为零。这里讨论的是近似矩阵的唯一性，同一矩阵的奇异向量仍可有多种选法。

::: example {#ex-ma-two-optima title="有奇异值间隙，最优近似仍可能不唯一"}
取 $A=\diag\left(3,1\right)$，$k=1$，考察 $B_t=\diag\left(3+t,0\right)$，其中 $-1\le t\le1$。残差为 $\diag\left(-t,1\right)$。它的谱范数恒为 $1$，所以每个 $B_t$ 都是谱范数下的最优解。Frobenius 范数却为 $\sqrt{1+t^2}$，只有 $t=0$ 才最小。定理中的唯一性判据针对后一个范数。把参数范围扩大到 $[-2,2]$，谱范数误差就是 $\max\left\{1,\left\lvert t\right\rvert\right\}$，图中水平的一段对应这一族最优解。

![横轴为 t，谱范数误差在负一到一之间保持为一，Frobenius 误差只在零点达到一](../assets/figures/ma-low-rank-errors.svg) {#fig-ma-low-rank-errors caption="对同一族秩一近似，实线从负一到一都达到最小值，虚线只在零点达到最小值。"}
:::

图像压缩常用前 $k$ 个奇异值的平方和占全部平方和的比例衡量保留的能量。该比例适用于非零矩阵。如何在误差与存储量之间取舍，见 @ref(ex-ma-48)。

### 伪逆与最小范数解

回顾 @ref(sec-la-generalized-inverse)，要从输出恢复输入，先投影到可达到的输出空间，再在核的正交补中求原像。由 $Av_i=\sigma_i u_i$ 可知，对每个正奇异值，只须将 $u_i$ 方向的分量除以 $\sigma_i$ 并移到 $v_i$ 方向。

只要求 $AGA=A$，就能保证对每个相容的右端 $b=Ax$，向量 $Gb$ 是方程的解。满足这一条件的 $G$ 称为广义逆，通常有许多个。例如 $A=[1\;0]$ 时，任意 $G=(1,t)^{\mathsf T}$ 都可行，但只有 $t=0$ 能让所有解 $Gb$ 都取到最小范数。对不相容的右端还要指定投影方式。下面的构造同时选定这两步。

::: definition {#def-ma-pinv title="Moore–Penrose 伪逆"}
设 $A \in \CC^{m \times n}$ 的奇异值分解为 $A = U\Sigma V^{\mathrm{H}}$，定义其 Moore–Penrose 伪逆为

$$
A^+ \coloneqq V\Sigma^+ U^{\mathrm{H}},
$$ {#eq-ma-pinv}

其中 $\Sigma^+ \in \RR^{n \times m}$ 由将 $\Sigma$ 的非零奇异值取倒数并转置得到，零奇异值保持为零。
:::

以下四条 Penrose 条件唯一确定矩阵 $A^+$。

$$
\begin{aligned}
AA^+A&=A,\\
A^+AA^+&=A^+,\\
\left(AA^+\right)^{\mathrm H}&=AA^+,\\
\left(A^+A\right)^{\mathrm H}&=A^+A.
\end{aligned}
$$ {numbered=false}

把奇异值分解代入，$\Sigma\Sigma^+$ 和 $\Sigma^+\Sigma$ 都是前 $r$ 个对角元为 $1$、其余元素为零的投影矩阵，因而四式成立。前者经 $U$ 换基得到投向 $\im A$ 的正交投影 $AA^+$，后者经 $V$ 换基得到投向 $\im A^{\mathrm H}$ 的正交投影 $A^+A$。

若 $G$ 也满足四式，则 $AG$ 是正交投影，且 $\im\left(AG\right)=\im A$，因为 $AGA=A$。同理 $GA$ 是正交投影，且 $\ker\left(GA\right)=\ker A$，故 $AG=AA^+$、$GA=A^+A$。因此 $G=GAG=A^+AG=A^+AA^+=A^+$。

使 $\left\lVert Ax-b\right\rVert_2$ 最小等价于 $Ax=AA^+b$。所有解都可写成 $A^+b+z$，其中 $z\in\ker A$。第一项属于 $\left(\ker A\right)^\perp$，故只在 $z=0$ 时范数最小。

回到 @ref(exa-ma-deficient-qr)。唯一正奇异值为 $\sqrt2$，对应的左、右奇异向量分别是 $e_1\in\RR^3$ 与 $\left(1,1\right)^{\mathsf T}/\sqrt2$。所以 $AA^+b=e_1$，$A^+b=\left(1/2,1/2\right)^{\mathsf T}$。直接计算 $t^2+\left(1-t\right)^2=2\left(t-1/2\right)^2+1/2$，也在 $t=1/2$ 处取到唯一最小值。

@ref(tab-ma-pinv) 给出了常用的计算式。

::: table {#tab-ma-pinv caption="不同秩条件下 Moore–Penrose 伪逆的显式形式"}
| **矩阵条件** | **伪逆表达式** |
| --- | --- |
| 非奇异方阵 | $A^+ = A^{-1}$ |
| 满列秩 | $A^+ = \left(A^{\mathrm{H}} A\right)^{-1} A^{\mathrm{H}}$ |
| 满行秩 | $A^+ = A^{\mathrm{H}}\left(A A^{\mathrm{H}}\right)^{-1}$ |
| 一般秩亏矩阵 | $A^+ = V\Sigma^+ U^{\mathrm{H}}$（由 SVD 计算） |
:::

对幂等矩阵 $P$，由 $P^2=P$ 可知 $I-P$ 也幂等，且 $P$ 在像上为恒等映射，在核上为零，故 $\tr P=\rank P$。什么时候 $P^+=P$？若成立，Penrose 条件要求 $PP^+=P$ 为埃尔米特矩阵。反过来，若 $P$ 为埃尔米特矩阵，把 $P$ 自身代入四式即可验证。因此恰好是正交投影满足这一等式。

::: proposition {#prop-ma-pinv-props title="Moore–Penrose 伪逆的核心代数性质与满秩分解公式"}
设 $A \in \CC^{m \times n}$，$B \in \CC^{p \times q}$，则伪逆满足如下基本恒等式[@petersen-matrix-cookbook]：

1. 对合、转置与共轭转置满足 $\left(A^+\right)^+=A$，$\left(A^{\mathsf T}\right)^+=\left(A^+\right)^{\mathsf T}$，$\left(A^{\mathrm H}\right)^+=\left(A^+\right)^{\mathrm H}$。对任意非零标量 $c$ 有 $\left(cA\right)^+=c^{-1}A^+$。

2. 正规方程化简律与投影迹律：

$$
\begin{aligned}
A^+&=\left(A^{\mathrm H}A\right)^+A^{\mathrm H}\\
&=A^{\mathrm H}\left(AA^{\mathrm H}\right)^+,\\
\left(A^{\mathrm H}A\right)^+&=A^+\left(A^{\mathrm H}\right)^+,\\
\tr\left(AA^+\right)&=\rank A,\\
\tr\left(A^+A\right)&=\rank A.
\end{aligned}
$$ {#eq-ma-pinv-gram}

3. 若 $A=CD$ 是秩为 $r>0$ 的满秩分解，即 $C\in\CC^{m\times r}$ 满列秩、$D\in\CC^{r\times n}$ 满行秩，令 $G_C=C^{\mathrm H}C$，$G_D=DD^{\mathrm H}$，则

$$
\begin{aligned}
A^+&=D^+C^+\\
&=D^{\mathrm H}G_D^{-1}G_C^{-1}C^{\mathrm H}.
\end{aligned}
$$ {#eq-ma-pinv-fullrank}

此外对 Kronecker 积恒有 $\left(A \otimes B\right)^+ = A^+ \otimes B^+$。
:::

::: proof
**变换和 Gram 矩阵**　交换 $A$ 与 $A^+$，或同时对二者取转置、共轭转置，四条条件仍成立。将二者分别乘以 $c$ 和 $1/c$ 也一样。由唯一性得到第一组恒等式。

在 $V$ 给出的基下，$A^{\mathrm H}A$ 的前 $r$ 个对角元为 $\sigma_i^2$，伪逆把它们变为 $\sigma_i^{-2}$。再右乘 $A^{\mathrm H}$，对应系数成为 $\sigma_i^{-1}$，即得 $A^+$。同理可从 $AA^{\mathrm H}$ 出发。将两个伪逆相乘，$A^+\left(A^{\mathrm H}\right)^+$ 在上述基下恰有同样的对角元 $\sigma_i^{-2}$，其余为零。两个正交投影的迹都等于其秩 $r$。

**满秩分解**　由满秩条件，$C^+C=DD^+=I_r$。令 $G=D^+C^+$，则 $AG=CC^+$、$GA=D^+D$ 都是正交投影。再乘一次得到 $AGA=A$ 和 $GAG=G$，故 $G=A^+$。代入 @ref(tab-ma-pinv) 即得 @ref(eq-ma-pinv-fullrank)。

**克罗内克积**　将 $A\otimes B$ 与 $A^+\otimes B^+$ 代入四式，利用相容的克罗内克积逐因子相乘、逐因子取共轭转置的性质，每式均归结为 $A,B$ 各自满足的条件，见 @ref(ex-ma-99)。
:::

::: example {#ex-ma-reverse-pinv title="伪逆何时不能颠倒次序"}
取 $A=\begin{bmatrix}1&1\end{bmatrix}$、$B=\left(1,0\right)^{\mathsf T}$。则 $AB=[1]$，但

$$
B^+A^+=\begin{bmatrix}1&0\end{bmatrix}
\frac12\begin{bmatrix}1\\1\end{bmatrix}=\frac12.
$$ {numbered=false}

@ref(eq-ma-pinv-fullrank) 中的满秩条件足以保证反序律，但并非必要。例如 $A=B=\diag\left(1,0\right)$ 时两因子均奇异，反序律仍成立。
:::

若 $P^2=P$，则 $P^+=P$ 当且仅当 $P$ 是正交投影。必要性来自 $P=PP^+$ 是正交投影。充分性可由 $P^2=P=P^{\mathrm H}$ 逐条验证。

### 极分解中的伸缩与等距变换

复数乘法可以分成非负伸缩和旋转。对方阵，先用右奇异向量选定伸缩方向，再把这些方向变到对应的左奇异向量，就得到同样的分解。

::: theorem {#thm-ma-polar title="极分解定理（Polar Decomposition）"}
任意复方阵 $A \in \CC^{n \times n}$ 均可分解为

$$
A = U H,
$$ {#eq-ma-polar}

其中 $U \in \CC^{n \times n}$ 为酉矩阵，$H = \left(A^{\mathrm{H}} A\right)^{1/2} \succeq 0$ 为唯一确定的埃尔米特半正定矩阵。当 $A$ 非奇异时，酉因子 $U = A H^{-1}$ 亦唯一。
:::

::: proof
由 SVD 定理写出 $A = W\Sigma V^{\mathrm{H}}$，令 $U \coloneqq W V^{\mathrm{H}}$ 与 $H \coloneqq V\Sigma V^{\mathrm{H}}$。显然 $U$ 为酉矩阵，$H$ 为埃尔米特半正定矩阵，且 $U H = W V^{\mathrm{H}} V\Sigma V^{\mathrm{H}} = A$、$H^2 = A^{\mathrm{H}} A$。因半正定矩阵的半正定平方根唯一（@ref(prop-ma-sqrt)），故 $H$ 唯一；当 $A$ 非奇异时 $H \succ 0$ 可逆，从而 $U = A H^{-1}$ 亦唯一。
:::

若 $A$ 奇异，$H$ 的核非零。取酉矩阵 $W$，在 $\im H$ 上为恒等，在 $\ker H$ 上为负恒等。则 $WH=H$，从而 $UW$ 是另一个酉因子。几何上，$H$ 沿一组正交方向作非负伸缩，$U$ 保持长度和内积。实数情形下的正交因子也可能反转定向，例如 $A=\diag\left(1,-1\right)$ 时可取 $H=I$、$U=A$。

### 非负矩阵分解

若数据 $A$ 逐项非负，可选定较小的 $k$，用两个逐项非负的矩阵 $W\in\RR^{m\times k}$、$H\in\RR^{k\times n}$ 近似分解 $A\approx WH$。这种非负矩阵分解（nonnegative matrix factorization，NMF）把每列数据表示为 $W$ 各列的非负组合。各成分只能相加，不能用负系数抵消。但这并不保证成分有唯一解释。例如对正对角阵 $D$，$\left(WD\right)\left(D^{-1}H\right)=WH$。固定一个因子时可解非负最小二乘问题，交替更新两个因子通常不能保证达到全局最优。

### 傅里叶矩阵的奇偶分解

令 $\omega_n=\mathrm e^{-2\pi\mathrm i/n}$。本节从 $0$ 开始编号，采用负指数约定，定义离散傅里叶变换（DFT）矩阵 [@strang-la]

$$
\left(F_n\right)_{jk} = \omega_n^{jk}, \qquad 0 \leq j, k \leq n - 1.
$$ {numbered=false}

第 $k$ 列与第 $l$ 列的内积为 $\displaystyle\sum_{j=0}^{n-1}\omega_n^{j\left(l-k\right)}$。若 $k=l$，和为 $n$。否则公比不为 $1$ 而其 $n$ 次幂是 $1$，几何级数之和为零。于是 $F_n^{\mathrm H}F_n=nI_n$，即 $F_n^{-1}=F_n^{\mathrm H}/n$。注意酉矩阵是 $F_n/\sqrt n$。

直接计算稠密矩阵–向量乘积 $F_n x$ 需要 $O\left(n^2\right)$ 次复数运算；当 $n = 2m$ 为偶数（特别是 $n = 2^p$）时，利用恒等式 $\omega_{2m}^2 = \omega_m$ 与 $\omega_{2m}^m = -1$，可将 $F_{2m}$ 精确分解为稀疏蝶形因子的乘积。

::: proposition {#prop-la-fft-factor title="Cooley–Tukey 快速傅里叶变换的矩阵分解"}
设 $n=2m$，令 $D_m$ 为对角元依次为 $\omega_{2m}^j$（$0\le j<m$）的对角阵。置换矩阵 $P$ 把偶数下标的分量按原次序排在前面，奇数下标的分量按原次序排在后面。记 $B_m$ 为合并两组结果的蝶形矩阵，则

$$
\begin{aligned}
F_{2m}&=B_m\diag\left(F_m,F_m\right)P,\\
B_m&=\begin{bmatrix}I_m&D_m\\I_m&-D_m\end{bmatrix}.
\end{aligned}
$$ {#eq-la-fft-factor}
:::

::: proof
令 $y=F_{2m}x$。对 $0\le j<m$，分别计算偶数项和奇数项的 $m$ 点变换

$$
\begin{aligned}
a_j&=\sum_{r=0}^{m-1}\omega_m^{jr}x_{2r},\\
b_j&=\sum_{r=0}^{m-1}\omega_m^{jr}x_{2r+1}.
\end{aligned}
$$ {numbered=false}

在 $y_j$ 的求和式中用 $\omega_{2m}^2=\omega_m$，偶数项直接给出 $a_j$，奇数项多出公因子 $\omega_{2m}^j$。把下标改成 $j+m$，每个偶数项不变，每个奇数项多乘 $\omega_{2m}^m=-1$，所以

$$
\begin{aligned}
y_j&=a_j+\omega_{2m}^j b_j,\\
y_{j+m}&=a_j-\omega_{2m}^j b_j.
\end{aligned}
$$ {numbered=false}

这就是 @ref(eq-la-fft-factor) 的两行分块乘法。
:::

若 $n=2^p$，每一层都能复用两行中的乘积。每层共有 $n/2$ 次复数乘法（计入乘以 $1$）和 $n$ 次复数加减，共 $\log_2 n$ 层。这种快速傅里叶变换（FFT）的运算量为 $O\left(n\log n\right)$。

::: exercise {#ex-ma-fft-four title="手算一次四点蝶形合并"}
用奇偶分解计算 $F_4x$，其中 $x=\left(1,2,3,4\right)^{\mathsf T}$。用第一行的直接求和与第二、四个输出的共轭关系检查结果。
:::

::: solution {fold="closed"}
偶数下标的输入为 $\left(1,3\right)$，奇数下标的输入为 $\left(2,4\right)$。二点变换分别取和与差，所以 $a=\left(4,-2\right)$、$b=\left(6,-2\right)$。因 $\omega_4=-\mathrm i$，有 $D_2b=\left(6,2\mathrm i\right)^{\mathsf T}$。逐项相加、相减得

$$
F_4x=\begin{bmatrix}10\\-2+2\mathrm i\\-2\\-2-2\mathrm i\end{bmatrix}.
$$ {numbered=false}

首项是 $1+2+3+4=10$。下标 $1$ 与 $3$ 对应的两行系数互为共轭，输入为实数，故这两个输出也应互为共轭。
:::
