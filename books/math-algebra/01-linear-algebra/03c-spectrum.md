---
id: ch-la-spectrum
title: 特征值、对角化与谱定理
---

# 特征值、对角化与谱定理

在 @ref(ex-la-basis-similarity) 中，换一组基就把矩阵化成了对角形。若只给原矩阵，应该怎样找到这样的基？若特征方程有重根，又怎样判断能否找到足够多的方向？

## 特征向量与不变直线 {#sec-la-eigenvalues}

### 特征值、对角化与相似不变量

把任意非零向量送入变换，输出一般会离开它张成的直线。若输出仍在这条直线上，就可以用一个数描述变换在这个方向上的作用。这个数还可能为零。

::: definition {#def-la-eigen title="特征值、特征向量与特征空间"}
设 $\mathbf{A} \in \FF^{n \times n}$ 为方阵。若存在标量 $\lambda \in \FF$ 与非零向量 $\mathbf{v} \in \FF^n$ 使得

$$
\mathbf{A}\mathbf{v} = \lambda \mathbf{v},
$$ {#eq-la-eigen}

则称 $\lambda$ 为 $\mathbf{A}$ 的特征值（Eigenvalue），$\mathbf{v}$ 为对应于 $\lambda$ 的特征向量（Eigenvector）。由 $\left(\mathbf{A} - \lambda \mathbf{I}\right)\mathbf{v} = \mathbf{0}$ 有非零解可知，$\lambda$ 恰为特征多项式 $p_{\mathbf{A}}\left(\lambda\right) = \det\left(\lambda \mathbf{I} - \mathbf{A}\right)$ 的根。对应于 $\lambda$ 的特征空间定义为 $E_\lambda = \ker\left(\mathbf{A} - \lambda \mathbf{I}\right)$。
:::

特征值作为特征多项式根的重数称为代数重数（algebraic multiplicity）$m_a$，特征空间的维数称为几何重数（geometric multiplicity）$m_g$。先取该特征空间的基，再扩充为全空间的基。新矩阵是左上块为 $\lambda I_{m_g}$ 的分块上三角阵，故特征多项式含因子 $\left(t-\lambda\right)^{m_g}$。这证明了 $1\le m_g\le m_a$。

对实或复方阵，以下在复数域中列出全部根，按代数重数计为 $\lambda_1,\ldots,\lambda_n$。所有不同的根组成谱（spectrum）$\sigma\left(A\right)$，其中最大的模称为谱半径（spectral radius），记作 $\rho\left(A\right)$。在 $\det\left(tI-A\right)$ 中，$t^{n-1}$ 项只能来自对角线乘积，其系数为 $-\tr A$，常数项为 $\left(-1\right)^n\det A$。与根的乘积展开比较得

$$
\begin{aligned}
\tr A&=\sum_{i=1}^n\lambda_i,\\
\det A&=\prod_{i=1}^n\lambda_i.
\end{aligned}
$$ {#eq-la-tr-det-eigen}

不同特征空间的和是直和。设 $\mu_1,\ldots,\mu_s$ 两两不同，$w_i\in E_{\mu_i}$ 且 $\displaystyle\sum_iw_i=0$。对等式施加 $\displaystyle\prod_{j\ne i}\left(A-\mu_j I\right)$，除第 $i$ 项外全部消失，留下

$$
\left(\prod_{j\ne i}\left(\mu_i-\mu_j\right)\right)w_i=0.
$$ {numbered=false}

括号内非零，故每个 $w_i=0$。因此可取到的线性无关特征向量的最大个数是各几何重数之和。只有特征多项式在所选域上分裂且每个几何重数都达到对应的代数重数时，这个和才等于 $n$。

::: example {#ex-la-rank-eigen-count title="特征值与秩的关系"}
矩阵 $\begin{bmatrix}0&1\\0&0\end{bmatrix}$ 的两个特征值都是零，但第二列非零，秩为 $1$。若矩阵可对角化，秩就等于按代数重数计算的非零特征值个数，因为左右乘以可逆矩阵不改变秩。这个条件足够，却不必要。例如下文的 @ref(ex-la-repeated-root) 中，第二个矩阵可逆，虽不能对角化，秩和非零特征值个数仍然都是 $2$。
:::

若 $n$ 阶方阵 $\mathbf{A}$ 具有 $n$ 个线性无关的特征向量 $\mathbf{v}_1, \dots, \mathbf{v}_n$（等价于特征多项式在所用数域上分裂且每个特征值均满足 $m_g\left(\lambda\right) = m_a\left(\lambda\right)$），将它们排成可逆矩阵 $\mathbf{P} = \left[\mathbf{v}_1, \dots, \mathbf{v}_n\right]$ 并令 $\boldsymbol{\Lambda} = \diag\left(\lambda_1, \dots, \lambda_n\right)$，则 $\mathbf{A}\mathbf{P} = \mathbf{P}\boldsymbol{\Lambda}$ 给出特征分解（对角化）

$$
\mathbf{A} = \mathbf{P} \boldsymbol{\Lambda} \mathbf{P}^{-1}.
$$ {#eq-la-diag}

::: example {#ex-la-running-eigen title="从特征方程找回那组基"}
对 @ref(eq-la-running-matrix) 的矩阵计算

$$
\begin{aligned}
\det\left(\lambda\mathbf I-\mathbf A\right)
&=\left(\lambda-1\right)\left(\lambda-4\right)-4\\
&=\lambda\left(\lambda-5\right).
\end{aligned}
$$ {numbered=false}

取 $\lambda=5$ 时，第一行要求 $-4x+2y=0$，可取 $\mathbf u=\left(1,2\right)^{\mathsf T}$。取 $\lambda=0$ 时，要求 $x+2y=0$，可取 $\mathbf v=\left(-2,1\right)^{\mathsf T}$。两个方向互相垂直。将它们依次作为列，正好得到前面的 $\mathbf P$。
:::

::: example {#ex-la-repeated-root title="同一个重根，两种结论"}
比较两个矩阵

$$
\mathbf D=\begin{bmatrix}2&0\\0&2\end{bmatrix},
\qquad
\mathbf J=\begin{bmatrix}2&1\\0&2\end{bmatrix}.
$$ {numbered=false}

两者的特征多项式都是 $\left(\lambda-2\right)^2$。对 $\mathbf D$，任意非零向量都是特征向量。对 $\mathbf J$，从 $\left(\mathbf J-2\mathbf I\right)\mathbf x=\mathbf0$ 得 $x_2=0$，只有一维特征空间。因而只有前者能选出两个线性无关的特征向量。
:::

相邻的 $P^{-1}P$ 相消，故 $A^k=P\Lambda^kP^{-1}$。有时只需研究一个特征向量就能限制谱的位置。

- 若 $P^2=P$，则 $\lambda^2=\lambda$，特征值只能是 $0$ 或 $1$。
- 实正交矩阵在复数域上也保长，故与酉矩阵一样，特征值的模均为 $1$。
- 对实反对称矩阵，$v^{\mathrm H}Av$ 的共轭等于其相反数。若 $Av=\lambda v$ 且 $v\ne0$，则 $\operatorname{Re}\lambda=0$。
- 对秩一方阵 $uv^{\mathsf T}$，选 $u$ 为第一个基向量，所有输出都沿 $u$，故新矩阵仅首行可能非零，首元为 $v^{\mathsf T}u$。若它为零，全部特征值都为零。

::: example {#exa-la-eigen-dynamics title="特征值在差分方程、微分方程组与马尔可夫稳态中的应用"}
对可对角化的矩阵，特征基将线性演化分解为若干标量递推或微分方程。以下分别考察差分方程、常微分方程与有限状态马尔可夫链 [@strang-la]。

1. **差分方程与斐波那契数列**　将递推关系 $F_{k+2} = F_{k+1} + F_k$（$F_0 = 0, F_1 = 1$）写成向量形式 $\mathbf{u}_{k+1} = \mathbf{A}\mathbf{u}_k$，其中

$$
\mathbf{u}_k = \begin{bmatrix} F_{k+1} \\ F_k \end{bmatrix},
\qquad
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

   由 $\tr\left(\mathbf{A}\right) = 1$ 与 $\det\left(\mathbf{A}\right) = -1$ 立得特征值 $\lambda_1 = \frac{1 + \sqrt{5}}{2} \approx 1.618$（黄金分割比）与 $\lambda_2 = \frac{1 - \sqrt{5}}{2} \approx -0.618$，对应特征向量 $\mathbf{x}_i = \left(\lambda_i, 1\right)^{\mathsf{T}}$。将初值 $\mathbf{u}_0 = \left(1, 0\right)^{\mathsf{T}} = c_1 \mathbf{x}_1 + c_2 \mathbf{x}_2$ 展开（$c_1 = -c_2 = 1 / \sqrt{5}$），立得封闭解 $F_k = \frac{1}{\sqrt{5}}\left(\lambda_1^k - \lambda_2^k\right)$。由于 $\left\lvert \lambda_2 \right\rvert < 1$，长期增长完全由主导特征值 $\lambda_1$ 控制；一般地，对可对角化矩阵，离散系统 $\mathbf{u}_k = \mathbf{A}^k \mathbf{u}_0$ 对任意初值均趋于零当且仅当谱半径 $\rho\left(\mathbf{A}\right) = \max_i \left\lvert \lambda_i \right\rvert < 1$。
2. **一阶线性微分方程组**　设 $A$ 在复数域上可对角化，$v_i$ 是特征基。写 $u\left(t\right)=\displaystyle\sum_i z_i\left(t\right)v_i$。方程 $u'=Au$ 等价于 $z_i'=\lambda_i z_i$。记 $c_i=z_i\left(0\right)$，得

$$
\begin{aligned}
u\left(t\right)&=\mathrm e^{At}u\left(0\right)\\
&=\sum_{i=1}^n c_i\mathrm e^{\lambda_i t}v_i.
\end{aligned}
$$ {numbered=false}

   因 $\left|\mathrm e^{\left(a+b\mathrm i\right)t}\right|=\mathrm e^{at}$，所有初值对应的解均趋于零，当且仅当全部特征值的实部严格为负。若 $\lambda_1=0$ 是单根，其余特征值的实部均为负，则解趋于 $c_1v_1$，其中 $c_1$ 取决于初值，可能为零。若存在实部为正的特征值，则系统不稳定，但只有在增长模态上有非零分量的初值才产生指数增长。例如 $A=\diag\left(1,-1\right)$ 时，初值 $\left(0,1\right)^{\mathsf T}$ 对应的解仍趋于零。

实二阶系统渐近稳定当且仅当 $\tr A<0$ 且 $\det A>0$。两实根的和为负且积为正时均为负，共轭非实根的实部均为迹的一半。不可对角化的重根情形，写 $A=\lambda I+N$，由 @ref(thm-la-cayley-hamilton) 得 $N^2=0$。直接求导可验证解为 $\mathrm e^{\lambda t}\left(I+tN\right)u\left(0\right)$，故结论仍成立。

3. **列随机矩阵与稳态分布**　设 $A$ 为非负实方阵，每列元素之和为 $1$。由 $\mathbf1^{\mathsf T}\left(A-I\right)=0$ 知 $A-I$ 奇异，故 $1$ 是特征值。又因三角不等式给出

$$
\begin{aligned}
\left\lVert Ax\right\rVert_1
&\le\sum_j\left(\sum_i a_{ij}\right)\left|x_j\right|\\
&=\left\lVert x\right\rVert_1,
\end{aligned}
$$ {numbered=false}

对任意复特征向量 $x$ 都有 $\left|\lambda\right|\left\lVert x\right\rVert_1\le\left\lVert x\right\rVert_1$。因此 $\left|\lambda\right|\le1$，谱半径恰为 $1$。

若所有元素严格为正，由 @ref(thm-ma-pf)，特征值 $1$ 为单根，有唯一归一化的正稳态向量 $\pi$，其余特征值的模均小于 $1$。分量和为零的向量构成不变子空间，它与 $\Span\left(\pi\right)$ 互补，限制矩阵的谱半径小于 $1$。对概率初值 $u_0$，由 @ref(ex-la-62)，$A^k\left(u_0-\pi\right)\to0$，故 $A^ku_0\to\pi$。若只要求非负，交换两个坐标的矩阵就能使两个标准基向量交替出现。
:::

读 @ref(fig-la-map-of-eigenvalues) 时，先区分实轴、虚轴、单位圆周与闭圆盘。图中的区域表示特征值可能出现的位置。投影矩阵可以只取 $0$ 或只取 $1$，正交矩阵的谱也只是单位圆周上的有限点集 [@hiranabe-art-la]。图中对称的投影矩阵指正交投影。读正定条件时须限定 $x\ne0$，因为 $x=0$ 时二次型恒为零。

![十二类常见实方阵的特征值在复平面上的几何分布图（引自 Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu，CC BY-NC 4.0）](../assets/figures/la_map_of_eigenvalues.png) {#fig-la-map-of-eigenvalues caption="十二类常见实方阵的特征值在复平面上的几何分布图（图源：Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu）"}

与矩阵变换相联系，矩阵空间上存在四种经典等价关系（参见 @ref(math-foundations::def-sets-equiv-relation)），它们所保持的不变量归纳于 @ref(tab-la-matrix-relations)。

::: table {#tab-la-matrix-relations caption="矩阵的相似、合同、等价与正交相似关系对比（$\\mathbf{P}, \\mathbf{Q}$ 可逆，正交相似中 $\\mathbf{Q}^{\\mathsf{T}} \\mathbf{Q} = \\mathbf{I}$）"}
| **等价关系** | **变换形式** | **主要保持的不变量** |
| --- | --- | --- |
| 相似（Similarity） | $\mathbf{B} = \mathbf{P}^{-1} \mathbf{A} \mathbf{P}$ | 特征多项式、特征值、迹、行列式、秩 |
| 合同（Congruence） | $\mathbf{B} = \mathbf{P}^{\mathsf{T}} \mathbf{A} \mathbf{P}$ | 秩；实对称情形下保持正负零惯性指数 |
| 等价（Equivalence） | $\mathbf{B} = \mathbf{P} \mathbf{A} \mathbf{Q}$ | 秩（矩形矩阵亦适用） |
| 正交相似（Orthogonal Similarity） | $\mathbf{B} = \mathbf{Q}^{\mathsf{T}} \mathbf{A} \mathbf{Q}$ | 特征值、奇异值、对称性与欧氏几何结构 |
:::

在 Sheldon Axler 倡导的「无行列式」算子视角下，刻画特征值存在性、对角化条件与算子结构的核心代数工具并非特征多项式，而是**不变子空间**（invariant subspace）与**极小多项式**[@axler-ladw]。设 $T \colon V \to V$ 为有限维线性算子，若子空间 $U \subseteq V$ 满足 $T\left(U\right) \subseteq U$，称 $U$ 为 $T$-不变子空间（例如 $\ker\left(T\right)$、$\im\left(T\right)$ 与所有特征空间 $E_\lambda$ 均为不变子空间；一维不变子空间恰好由特征向量张成）。

::: theorem {#thm-la-minimal-poly title="极小多项式、无行列式特征值存在性与对角化判据"}
设 $V$ 为 $n$ 维向量空间（$n \geq 1$），$T \colon V \to V$ 为线性算子。则存在唯一的首一（最高次项系数为 $1$）非零多项式 $m_T\left(z\right)$，其次数最小（且 $\deg\left(m_T\right) \leq n$）并满足 $m_T\left(T\right) = 0$，称为 $T$ 的**极小多项式（Minimal Polynomial）**。它具有以下四条核心性质：

1. **特征值与零点完全一致**：标量 $\lambda \in \FF$ 是 $T$ 的特征值，当且仅当 $m_T\left(\lambda\right) = 0$；
2. **无行列式特征值存在性**：当 $\FF = \CC$ 时，任取非零向量 $\mathbf{v} \in V$，由向量组 $\mathbf{v}, T\mathbf{v}, \dots, T^n\mathbf{v}$ 线性相关必存在非零多项式使 $p\left(T\right)\mathbf{v} = \mathbf{0}$；将 $\displaystyle p\left(z\right) = c\prod_{k=1}^d \left(z - \lambda_k\right)$ 在 $\CC$ 上分解，必有某个因子 $T - \lambda_k I$ 非单射，从而**不依赖行列式**即证任意有限维复算子必有特征值。当 $\FF = \RR$ 且 $\dim\left(V\right)$ 为奇数时，由实系数特征多项式的次数为奇数且首项系数为正，知其在正负无穷处异号，故由介值定理知它有实根，推知奇数维实向量空间上的线性算子必有实特征值；
3. **整除刻画**：对任意多项式 $q\left(z\right)$，$q\left(T\right) = 0$ 当且仅当 $m_T\left(z\right)$ 整除 $q\left(z\right)$（特别地，极小多项式整除特征多项式 $p_T\left(z\right)$）；
4. **对角化充要条件**：算子 $T$ 可对角化，当且仅当其极小多项式在域 $\FF$ 上可分解为**两两互异的一次因式之积**：$m_T\left(z\right) = \left(z - \lambda_1\right)\left(z - \lambda_2\right)\cdots\left(z - \lambda_m\right)$（$\lambda_i$ 互不相同）。
:::

::: proof
**消去多项式的存在性**　设 $A$ 是 $T$ 的矩阵。把 $\adj\left(zI-A\right)$ 写成 $\displaystyle\sum_{j=0}^{n-1}z^j B_j$。在经典伴随矩阵恒等式中展开左侧，得到

$$
\sum_j\left(z^{j+1}B_j-z^jAB_j\right)=p_A\left(z\right)I.
$$ {numbered=false}

按幂次比较矩阵系数，再将每个 $z^j C$ 线性地替换为 $A^j C$。左端各项成对抵消，因为 $A^{j+1}B_j=A^jAB_j$。右端即 $p_A\left(A\right)$。这个论证没有交换 $A$ 和 $B_j$ 的次序。复数域上的另一证明见 @ref(thm-la-cayley-hamilton)。

因此存在次数不超过 $n$ 的首一消去多项式。取次数最小者 $m_T$。将任意消去多项式除以 $m_T$，余式也消去 $T$，故只能为零。这同时给出整除性与唯一性。

若 $Tv=\lambda v$ 且 $v\ne0$，则 $0=m_T\left(T\right)v=m_T\left(\lambda\right)v$。反之若 $m_T=\left(z-\lambda\right)q$，由最小性可取 $v$ 使 $q\left(T\right)v\ne0$，此向量即为特征向量。在复数域上也可直接对 $v,Tv,\ldots,T^nv$ 的线性相关式取次数最低的非零多项式，将其分解为一次因式，再用同样方法得到特征向量。

若 $T$ 可对角化，各不同特征值对应的一次因式之积消去 $T$，故极小多项式作为它的因式也分裂且无重根。反之，若 $m_T$ 的全部根 $\lambda_1,\ldots,\lambda_s$ 两两不同且在所选域中，取

$$
p_i\left(z\right)=\prod_{j\ne i}\frac{z-\lambda_j}{\lambda_i-\lambda_j}.
$$ {numbered=false}

$\displaystyle\sum_i p_i-1$ 次数小于 $s$，在这 $s$ 个根处全为零，故恒为零。又 $\left(z-\lambda_i\right)p_i$ 是 $m_T$ 的倍数，因此 $p_i\left(T\right)v$ 属于第 $i$ 个特征空间。它们之和为 $v$，所以各特征空间的基合起来就是一组特征基。
:::

如果两个算子可交换，一个算子就保持另一个算子的每个特征空间。

::: proposition {#prop-la-commuting-ops title="可交换算子的同时上三角化与同时对角化"}
设 $S, T \colon V \to V$ 为非零有限维向量空间上的线性算子。若 $S T = T S$，则 $S$ 的每个特征空间 $E\left(\lambda, S\right)$ 均为 $T$-不变子空间，并由此推出两条重要结论[@axler-ladw]：

1. **同时对角化充要条件**：设 $S$ 与 $T$ 各自可对角化，则 $S$ 与 $T$ 可交换（$ST = TS$）当且仅当二者可**同时对角化**（即存在同一组由公共特征向量构成的基将 $S$ 与 $T$ 同时化为对角矩阵）；
2. **复数域同时上三角化**：当 $\FF = \CC$ 时，任意一对可交换算子 $S, T$ 存在公共特征向量，且存在同一组基使二者同时表示为上三角矩阵（进而 $S + T$ 的特征值与 $ST$ 的特征值分别是 $S, T$ 特征值的对应和与积）。
:::

::: proof
若 $Sv=\lambda v$，则 $S\left(Tv\right)=T\left(Sv\right)=\lambda Tv$。当 $T$ 可对角化时，其在每个 $S$ 特征空间上的限制也可对角化，因为限制的极小多项式整除 $m_T$。合并各限制的特征基得到公共特征基。反向由对角矩阵可交换即得。

在非零复空间中，先取 $S$ 的一个非零特征空间，再取 $T$ 在其上限制的特征向量。该向量生成公共不变直线 $L$。一维时已证。否则两者在 @ref(sec-la-quotient, text="商空间") $V/L$ 上诱导的算子仍可交换，由归纳假设可同时上三角化。将商空间基的各向量取代表元，并在首位加入公共特征向量。每个代表元的像都只涉及本项及其前面的代表元和 $L$ 中的向量，故两矩阵同时上三角。其和与积的对角元就是对应对角元之和与积。
:::

## 实对称矩阵的谱定理 {#sec-la-symmetric-spectrum}

平面直角旋转没有实特征向量。对实对称矩阵则可以找到一组由实特征向量组成的标准正交基。证明的关键是找到一个实特征方向后，它的正交补在变换下也保持不变 [@axler-ladw; @horn-johnson-matrix]。

::: lemma {#lem-la-sym-real-orth title="实对称矩阵特征值的实性与特征向量的正交性"}
设 $\mathbf{A} \in \RR^{n \times n}$ 为实对称矩阵（$\mathbf{A}^{\mathsf{T}} = \mathbf{A}$）。则：

1. $\mathbf{A}$ 的全部复特征值均为实数，且对应存在实特征向量；
2. 对应于不同特征值 $\lambda_1 \neq \lambda_2$ 的特征向量 $\mathbf{v}_1, \mathbf{v}_2$ 必相互正交。
:::

::: proof
（1）设 $\lambda \in \CC$ 与非零向量 $\mathbf{v} \in \CC^n$ 满足 $\mathbf{A}\mathbf{v} = \lambda \mathbf{v}$。因 $\mathbf{A}$ 为实对称矩阵，有 $\mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathsf{T}} = \mathbf{A}$。将等式左乘 $\mathbf{v}^{\mathrm{H}}$ 并对其取共轭转置：

$$
\begin{aligned}
\lambda\left\lVert v\right\rVert_2^2
&=v^{\mathrm H}Av\\
&=v^{\mathrm H}A^{\mathrm H}v\\
&=\overline\lambda\left\lVert v\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

由于 $\left\lVert \mathbf{v} \right\rVert_2^2 > 0$，必有 $\lambda = \overline{\lambda}$，即 $\lambda \in \RR$。既然 $\mathbf{A} - \lambda \mathbf{I}$ 是实矩阵且奇异，齐次实线性方程组 $\left(\mathbf{A} - \lambda \mathbf{I}\right)\mathbf{x} = \mathbf{0}$ 必存在非零实解，即对应存在实特征向量。

（2）设 $\mathbf{A}\mathbf{v}_1 = \lambda_1 \mathbf{v}_1$，$\mathbf{A}\mathbf{v}_2 = \lambda_2 \mathbf{v}_2$ 且 $\lambda_1 \neq \lambda_2$。利用对称性计算内积：

$$
\begin{aligned}
\lambda_1 v_1^{\mathrm H}v_2
&=\left(Av_1\right)^{\mathrm H}v_2\\
&=v_1^{\mathrm H}Av_2\\
&=\lambda_2v_1^{\mathrm H}v_2.
\end{aligned}
$$ {numbered=false}

这里用到了 $\lambda_1$ 为实数。两特征值不同，故 $v_1^{\mathrm H}v_2=0$。对实特征向量这就是点积为零。
:::

::: theorem {#thm-la-spectral title="实对称矩阵的谱定理（Spectral Theorem）"}
任意实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$ 均可正交对角化：存在实正交矩阵 $\mathbf{Q} \in \RR^{n \times n}$（$\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}_n$）与实对角矩阵 $\boldsymbol{\Lambda} = \diag\left(\lambda_1, \dots, \lambda_n\right)$ 使得

$$
\mathbf{A} = \mathbf{Q} \boldsymbol{\Lambda} \mathbf{Q}^{\mathsf{T}} = \sum_{i=1}^n \lambda_i \mathbf{q}_i \mathbf{q}_i^{\mathsf{T}},
$$ {#eq-la-spectral}

其中 $\mathbf{q}_1, \dots, \mathbf{q}_n$ 为 $\mathbf{Q}$ 的列向量，构成 $\RR^n$ 中由 $\mathbf{A}$ 的特征向量组成的标准正交基。

在复数域上，复方阵 $\mathbf{A} \in \CC^{n \times n}$ 可酉对角化为 $\mathbf{A} = \mathbf{U} \boldsymbol{\Lambda} \mathbf{U}^{\mathrm{H}}$（$\mathbf{U}^{\mathrm{H}} \mathbf{U} = \mathbf{I}_n$）当且仅当 $\mathbf{A}$ 为正规矩阵（$\mathbf{A} \mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathrm{H}} \mathbf{A}$）；埃尔米特矩阵（$\mathbf{A}^{\mathrm{H}} = \mathbf{A}$）是其特例且特征值全为实数。
:::

::: proof
对矩阵阶数 $n$ 施数学归纳法。当 $n = 1$ 时，$\mathbf{A} = \left[\lambda_1\right]$ 取 $\mathbf{Q} = \left[1\right]$ 结论平凡成立。

假设结论对所有 $\left(n - 1\right)$ 阶实对称矩阵成立。给定 $n$ 阶实对称矩阵 $\mathbf{A}$，由代数基本定理，$\mathbf{A}$ 的特征多项式在 $\CC$ 上至少有一个根 $\lambda_1$；再由 @ref(lem-la-sym-real-orth)，必有 $\lambda_1 \in \RR$ 且存在实单位特征向量 $\mathbf{q}_1 \in \RR^n$ 满足 $\mathbf{A}\mathbf{q}_1 = \lambda_1 \mathbf{q}_1$ 与 $\left\lVert \mathbf{q}_1 \right\rVert_2 = 1$。

将 $\left\{\mathbf{q}_1\right\}$ 扩充为 $\RR^n$ 的一组标准正交基 $\left\{\mathbf{q}_1, \mathbf{u}_2, \dots, \mathbf{u}_n\right\}$（可通过基扩张后施以 Gram–Schmidt 正交化实现），令正交矩阵 $\mathbf{Q}_1 = \left[\mathbf{q}_1, \mathbf{U}_1\right]$，其中 $\mathbf{U}_1 = \left[\mathbf{u}_2, \dots, \mathbf{u}_n\right] \in \RR^{n \times \left(n - 1\right)}$ 满足 $\mathbf{U}_1^{\mathsf{T}} \mathbf{q}_1 = \mathbf{0}$ 且 $\mathbf{U}_1^{\mathsf{T}} \mathbf{U}_1 = \mathbf{I}_{n-1}$。计算正交相似矩阵：

$$
\begin{aligned}
&Q_1^{\mathsf T}AQ_1\\
&=\begin{bmatrix}
q_1^{\mathsf T}Aq_1&q_1^{\mathsf T}AU_1\\
U_1^{\mathsf T}Aq_1&U_1^{\mathsf T}AU_1
\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

因 $\mathbf{A}\mathbf{q}_1 = \lambda_1 \mathbf{q}_1$，有 $\mathbf{q}_1^{\mathsf{T}} \mathbf{A} \mathbf{q}_1 = \lambda_1$ 且 $\mathbf{U}_1^{\mathsf{T}} \mathbf{A} \mathbf{q}_1 = \lambda_1 \mathbf{U}_1^{\mathsf{T}} \mathbf{q}_1 = \mathbf{0}$；又由 $\mathbf{Q}_1^{\mathsf{T}} \mathbf{A} \mathbf{Q}_1$ 对称，右上块 $\mathbf{q}_1^{\mathsf{T}} \mathbf{A} \mathbf{U}_1 = \left(\mathbf{U}_1^{\mathsf{T}} \mathbf{A} \mathbf{q}_1\right)^{\mathsf{T}} = \mathbf{0}^{\mathsf{T}}$。记 $\mathbf{B} = \mathbf{U}_1^{\mathsf{T}} \mathbf{A} \mathbf{U}_1 \in \RR^{\left(n - 1\right) \times \left(n - 1\right)}$，它显然仍是实对称矩阵，故

$$
\mathbf{Q}_1^{\mathsf{T}} \mathbf{A} \mathbf{Q}_1 = \begin{bmatrix} \lambda_1 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{B} \end{bmatrix}.
$$ {numbered=false}

由归纳假设，存在 $\left(n - 1\right)$ 阶实正交矩阵 $\mathbf{Q}_2$ 与实对角矩阵 $\boldsymbol{\Lambda}_2 = \diag\left(\lambda_2, \dots, \lambda_n\right)$ 使 $\mathbf{Q}_2^{\mathsf{T}} \mathbf{B} \mathbf{Q}_2 = \boldsymbol{\Lambda}_2$。令分块正交矩阵

$$
\mathbf{Q} = \mathbf{Q}_1 \begin{bmatrix} 1 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{Q}_2 \end{bmatrix},
$$ {numbered=false}

易验 $\mathbf{Q}^{\mathsf{T}} \mathbf{Q} = \mathbf{I}_n$，且

$$
\begin{aligned}
Q^{\mathsf T}AQ
&=\begin{bmatrix}\lambda_1&0\\0&Q_2^{\mathsf T} B Q_2\end{bmatrix}\\
&=\diag\left(\lambda_1,\Lambda_2\right).
\end{aligned}
$$ {numbered=false}

两端左乘 $\mathbf{Q}$、右乘 $\mathbf{Q}^{\mathsf{T}}$ 即得 $\mathbf{A} = \mathbf{Q} \boldsymbol{\Lambda} \mathbf{Q}^{\mathsf{T}}$，按外积展开即为 @ref(eq-la-spectral)。

**复数情形**　若 $A=U\Lambda U^{\mathrm H}$，直接相乘可知 $A$ 与 $A^{\mathrm H}$ 可交换。反过来，设 $A$ 正规。取单位特征向量 $q$，记 $B=A-\lambda I$，则 $B$ 也正规，因而

$$
\begin{aligned}
\left\lVert B^{\mathrm H}q\right\rVert_2^2&=q^{\mathrm H}BB^{\mathrm H}q\\
&=q^{\mathrm H}B^{\mathrm H}Bq=0.
\end{aligned}
$$ {numbered=false}

所以 $A^{\mathrm H}q=\overline\lambda q$。以 $q$ 为首列扩充成酉矩阵后，变换所得矩阵的第一行和第一列除首元外均为零，剩余对角块仍正规。按阶数归纳即可酉对角化。若 $A$ 还自伴，则对角矩阵也自伴，故对角元全为实数。
:::

在特征基下，各坐标分别乘以 $\lambda_i$。负值会反向，零值会消去相应分量。令 $P_i=q_iq_i^{\mathsf T}$ 为到第 $i$ 条特征直线的正交投影。由 $q_i^{\mathsf T}q_j=\delta_{ij}$ 得到单位分解（resolution of the identity）[@hiranabe-art-la]。

$$
\begin{aligned}
A&=\sum_i\lambda_i P_i,\\
I&=\sum_iP_i,\\
P_iP_j&=\delta_{ij}P_i,\\
P_i^{\mathsf T}&=P_i.
\end{aligned}
$$ {#eq-la-spectral-proj}

即这组正交投影算子各自对称幂等、两两正交且总和等于恒等算子，将空间完整正交拆解为 $n$ 条互不干扰的一维不变子空间。

在算子理论框架下，正规算子与正算子还具有若干等价且极具洞察力的几何与代数刻画[@axler-ladw]。

::: example {#ex-la-projector-eigen title="把谱分解读成投影"}
将 @ref(ex-la-running-eigen) 的第一列单位化，记 $\mathbf q=\mathbf u/\sqrt5$。另一列对应的特征值为零，故谱分解只剩

$$
\mathbf A=5\mathbf q\mathbf q^{\mathsf T}.
$$ {numbered=false}

先投影到 $\mathbf u$ 所在直线，再把投影放大五倍，就实现了整个变换。由 $\mathbf q^{\mathsf T}\mathbf q=1$ 还可算得 $\mathbf A^2=5\mathbf A$。
:::

::: proposition {#prop-la-normal-positive title="正规算子与正算子的等价刻画"}
设 $T$ 为有限维内积空间 $V$ 上的线性算子，$T^*$ 为其伴随算子（@ref(prop-la-adjoint-props)）：

1. **正规算子（Normal Operator，$T T^* = T^* T$）**：实数域上（a）（b）等价，复数域上再与（c）等价。（a）$T$ 为正规算子；（b）对一切 $\mathbf{v} \in V$ 成立 $\left\lVert T\mathbf{v} \right\rVert = \left\lVert T^*\mathbf{v} \right\rVert$（由此立得 $T\mathbf{v} = \lambda\mathbf{v} \iff T^*\mathbf{v} = \overline{\lambda}\mathbf{v}$ 且不同特征值的特征向量正交）；（c）复数域上 $T$ 的实部 $\frac{1}{2}\left(T + T^*\right)$ 与虚部 $\frac{1}{2\mathrm{i}}\left(T - T^*\right)$（均为自伴算子）满足交换律；
2. **正算子（positive operator）**　以下三条等价。（a）$T$ 自伴且对所有 $v$ 有 $\left\langle Tv,v\right\rangle\ge0$，此时称 $T$ 为正算子。（b）存在唯一正算子 $R$ 使 $R^2=T$。（c）存在算子 $S$ 使 $T=S^*S$。
:::

::: proof
设 $D=T^*T-TT^*$，则 $D$ 自伴，二次型为两范数平方之差。若该差恒零，对 $D$ 的每个单位特征向量取值可知其特征值全为零，由谱定理得 $D=0$。反方向由定义即得。对正规算子 $T-\lambda I$ 应用范数等式即得特征向量结论，再由伴随恒等式得不同特征空间正交。复数域上写 $T=A+\mathrm iB$，其中 $A,B$ 是上述实部和虚部。展开得 $TT^*-T^*T=2\mathrm i\left(BA-AB\right)$，故二者可交换等价于正规性。

由自伴算子的谱定理，在每个特征空间上以 $\sqrt{\lambda}$ 数乘得到正平方根。任一正平方根 $R$ 都与 $T=R^2$ 可交换，因而保持各特征空间，其在该空间上的特征值只能为 $\sqrt{\lambda}$，故唯一。此时 $T=R^*R$。反之 $S^*S$ 自伴且二次型为 $\left\lVert Sv\right\rVert^2\ge0$。
:::

### 凯莱–哈密顿定理

除了特征值本身，任意方阵还满足一条普适的矩阵多项式恒等式。

::: theorem {#thm-la-cayley-hamilton title="凯莱–哈密顿定理（Cayley–Hamilton Theorem）"}
设 $A\in\CC^{n\times n}$ 的特征多项式为 $p_A\left(\lambda\right)=\det\left(\lambda I_n-A\right)$。记 $\lambda^j$ 的系数为 $c_j$，其中 $c_n=1$。约定 $A^0=I_n$，则

$$
p_A\left(A\right)=\sum_{j=0}^n c_j A^j=0.
$$ {#eq-la-cayley-hamilton}
:::

::: proof
把 $\lambda$ 看成标量不定元。令 $B\left(\lambda\right)=\adj\left(\lambda I_n-A\right)$。它的每个元素都是带符号的 $n-1$ 阶子式，次数至多为 $n-1$。于是有常矩阵 $B_j$ 使

$$
B\left(\lambda\right)=\sum_{j=0}^{n-1}\lambda^jB_j.
$$ {numbered=false}

由伴随矩阵恒等式 @ref(eq-la-adj-id)，

$$
\left(\lambda I_n-A\right)B\left(\lambda\right)=p_A\left(\lambda\right)I_n.
$$ {numbered=false}

约定 $B_{-1}=B_n=0$。比较 $\lambda^j$ 的系数，再在等式两边**左乘** $A^j$，对 $0\le j\le n$ 得

$$
\begin{aligned}
c_j I_n&=B_{j-1}-AB_j,\\
c_j A^j&=A^jB_{j-1}-A^{j+1}B_j.
\end{aligned}
$$ {numbered=false}

将第二式从 $j=0$ 加到 $n$。右端每项的负项恰与下一项的正项抵消，首尾只剩 $B_{-1}-A^{n+1}B_n=0$。左端正是 $p_A\left(A\right)$。整个推导没有交换 $A$ 与 $B_j$ 的次序，因而无须预先假设它们可交换。
:::

由 @ref(eq-la-cayley-hamilton) 可将 $A^n$ 写成 $I_n,A,\ldots,A^{n-1}$ 的线性组合。反复使用这个关系就能把更高次幂也降到 $n$ 次以下。若 $A$ 可逆，则 $c_0=\left(-1\right)^n\det A\ne0$。将矩阵等式左乘 $A^{-1}$ 并移项，得到

$$
A^{-1}=-\frac{1}{c_0}\sum_{j=1}^n c_j A^{j-1}.
$$ {numbered=false}

例如，任意二阶方阵都满足 $A^2-\tr\left(A\right)A+\det\left(A\right)I_2=0$。对 @ref(eq-la-running-matrix) 中的矩阵，迹为 $5$，行列式为 $0$，故 $A^2=5A$。归纳得 $A^m=5^{m-1}A$（$m\ge1$）。这里可以降幂，却不能用上式求逆。

::: exercise {#ex-la-repeated-check title="从幂看出重根的区别"}
令 $\mathbf N=\mathbf J-2\mathbf I$，其中 $\mathbf J$ 见 @ref(ex-la-repeated-root)。求 $\mathbf N^2$，再算 $\mathbf J^3$。
:::

::: solution {fold="closed"}
$\mathbf N$ 只有右上角为 $1$，直接相乘得 $\mathbf N^2=\mathbf0$。展开 $\left(2\mathbf I+\mathbf N\right)^3$ 后仅余 $8\mathbf I+12\mathbf N$。若只把特征值立方写在对角线上，就会漏掉右上角的 $12$。
:::
