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

特征值 $\lambda$ 作为特征多项式根的重数称为代数重数（Algebraic Multiplicity）$m_a\left(\lambda\right)$，特征空间的维数 $\dim\left(E_\lambda\right)$ 称为几何重数（Geometric Multiplicity）$m_g\left(\lambda\right)$，恒满足 $1 \leq m_g\left(\lambda\right) \leq m_a\left(\lambda\right)$。$\mathbf{A}$ 的全体复特征值构成其谱（Spectrum）$\sigma\left(\mathbf{A}\right) = \left\{\lambda_1, \dots, \lambda_n\right\}$，最大模长称为谱半径（Spectral Radius）$\rho\left(\mathbf{A}\right) = \max_i \left\lvert \lambda_i \right\rvert$。按代数重数计，比较特征多项式展开系数即得两条核心不变量恒等式：

$$
\tr\left(\mathbf{A}\right) = \sum_{i=1}^n \lambda_i, \qquad \det\left(\mathbf{A}\right) = \prod_{i=1}^n \lambda_i.
$$ {#eq-la-tr-det-eigen}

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

对角化将矩阵高次幂瞬间简化为 $\mathbf{A}^k = \mathbf{P} \boldsymbol{\Lambda}^k \mathbf{P}^{-1}$，从而彻底解耦线性离散动力系统 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k$ 与连续微分方程 $\frac{\mathrm{d} \mathbf{x}}{\mathrm{d} t} = \mathbf{A}\mathbf{x}$。无需展开特征多项式，几类常见特殊矩阵的特征值即可直接由几何直觉读出：投影矩阵（$\mathbf{P}^2 = \mathbf{P}$）的特征值只能为 $0$ 或 $1$；实正交/复酉矩阵保持向量长度不变，故全部特征值落在复平面单位圆上（$\left\lvert \lambda_i \right\rvert = 1$）；反对称矩阵（$\mathbf{A}^{\mathsf{T}} = -\mathbf{A}$）的特征值全为纯虚数或零；秩一矩阵 $\mathbf{u}\mathbf{v}^{\mathsf{T}}$ 恰有一个特征值 $\lambda_1 = \mathbf{v}^{\mathsf{T}}\mathbf{u}$（对应特征向量 $\mathbf{u}$）以及 $n - 1$ 个零特征值。

::: example {#exa-la-eigen-dynamics title="特征值在差分方程、微分方程组与马尔可夫稳态中的应用"}
对可对角化的矩阵，特征基将线性演化分解为若干标量递推或微分方程。以下分别考察差分方程、常微分方程与有限状态马尔可夫链 [@strang-la]。

1. **差分方程与斐波那契数列**：将递推关系 $F_{k+2} = F_{k+1} + F_k$（$F_0 = 0, F_1 = 1$）写成向量形式 $\mathbf{u}_{k+1} = \mathbf{A}\mathbf{u}_k$，其中

$$
\mathbf{u}_k = \begin{bmatrix} F_{k+1} \\ F_k \end{bmatrix},
\qquad
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

   由 $\tr\left(\mathbf{A}\right) = 1$ 与 $\det\left(\mathbf{A}\right) = -1$ 立得特征值 $\lambda_1 = \frac{1 + \sqrt{5}}{2} \approx 1.618$（黄金分割比）与 $\lambda_2 = \frac{1 - \sqrt{5}}{2} \approx -0.618$，对应特征向量 $\mathbf{x}_i = \left(\lambda_i, 1\right)^{\mathsf{T}}$。将初值 $\mathbf{u}_0 = \left(1, 0\right)^{\mathsf{T}} = c_1 \mathbf{x}_1 + c_2 \mathbf{x}_2$ 展开（$c_1 = -c_2 = 1 / \sqrt{5}$），立得封闭解 $F_k = \frac{1}{\sqrt{5}}\left(\lambda_1^k - \lambda_2^k\right)$。由于 $\left\lvert \lambda_2 \right\rvert < 1$，长期增长完全由主导特征值 $\lambda_1$ 控制；一般地，对可对角化矩阵，离散系统 $\mathbf{u}_k = \mathbf{A}^k \mathbf{u}_0$ 对任意初值均趋于零当且仅当谱半径 $\rho\left(\mathbf{A}\right) = \max_i \left\lvert \lambda_i \right\rvert < 1$。
2. **一阶线性常微分方程组与稳定性**：设系数矩阵在复数域上可对角化。对耦合系统 $\frac{\mathrm{d}\mathbf{u}}{\mathrm{d}t} = \mathbf{A}\mathbf{u}$，作特征基坐标替换 $\mathbf{u} = \mathbf{P}\mathbf{v}$ 将其解耦为 $n$ 个独立标量方程 $\frac{\mathrm{d}v_i}{\mathrm{d}t} = \lambda_i v_i$，解得

$$
\mathbf{u}\left(t\right) = \mathrm{e}^{\mathbf{A}t}\mathbf{u}\left(0\right) = \mathbf{P}\mathrm{e}^{\boldsymbol{\Lambda} t}\mathbf{P}^{-1}\mathbf{u}\left(0\right) = \sum_{i=1}^n c_i \mathrm{e}^{\lambda_i t}\mathbf{v}_i.
$$ {numbered=false}

   因 $\left|\mathrm e^{\left(a+b\mathrm i\right)t}\right|=\mathrm e^{at}$，所有初值对应的解均趋于零，当且仅当全部特征值的实部严格为负。若零特征值为单根且其余特征值的实部均为负，则解趋于 $c_1v_1$，其中 $c_1$ 取决于初值，可能为零。若存在实部为正的特征值，则系统不稳定，但只有在增长模态上有非零分量的初值才产生指数增长。例如 $A=\diag\left(1,-1\right)$ 时，初值 $\left(0,1\right)^{\mathsf T}$ 对应的解仍趋于零。

   对实二阶系统，渐近稳定当且仅当 $\tr A<0$ 且 $\det A>0$。这是因为两实根的和为负且积为正时均为负，而共轭非实根的实部均为迹的一半。
3. **马尔可夫矩阵（列随机矩阵）与稳态分布**：若方阵 $\mathbf{A}$ 所有元素非负且每列之和为 $1$（$\mathbf{1}^{\mathsf{T}}\mathbf{A} = \mathbf{1}^{\mathsf{T}}$），则矩阵 $\mathbf{A} - \mathbf{I}$ 每列之和为零，故 $\mathbf{1}^{\mathsf{T}}\left(\mathbf{A} - \mathbf{I}\right) = \mathbf{0}^{\mathsf{T}}$，必有 $\lambda_1 = 1$ 为特征值；且其余特征值均满足 $\left\lvert \lambda_i \right\rvert \leq 1$。当 $\mathbf{A}$ 元素严格为正时，由 @ref(thm-ma-pf) 得 $1$ 是单特征值，且$\left\lvert \lambda_i \right\rvert < 1$（$i \geq 2$），从而任意概率初值 $\mathbf{u}_0$ 经迭代 $\mathbf{u}_k = \mathbf{A}^k \mathbf{u}_0$ 保持总量 $\mathbf{1}^{\mathsf{T}}\mathbf{u}_k = 1$ 不变，并在 $k \to \infty$ 时收敛至对应于 $\lambda_1 = 1$ 的唯一稳态分布 $\mathbf{u}_\infty = c_1 \mathbf{v}_1$。
:::

将上述各类实方阵的特征值在复平面 $\CC$ 中的分布几何汇于一图，便得到 Kenji Hiranabe 绘制的「特征值分布图」（@ref(fig-la-map-of-eigenvalues)）[@hiranabe-art-la]：零矩阵与幂零矩阵收缩于原点、实对称阵落于实轴、正定阵落于正实半轴、反对称阵落于虚轴、正交阵落于单位圆周、马尔可夫阵落于单位闭圆盘且必含 $\lambda = 1$、投影阵仅取 $\left\{0, 1\right\}$，一图即可建立对十二类核心方阵谱位置的直觉锚点。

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
先说明对任意域都适用的消去关系。设 $A$ 是 $T$ 的矩阵，将伴随矩阵写成 $\operatorname{adj}\left(zI-A\right)=\sum_j z^j B_j$。在恒等式 $\left(zI-A\right)\sum_j z^j B_j=p_A\left(z\right)I$ 中把每项 $z^j C$ 替换为 $A^jC$，左端逐项抵消，故 $p_A\left(A\right)=0$。复数域上的另一证明见 @ref(thm-la-cayley-hamilton)。

因此存在次数不超过 $n$ 的首一消去多项式。取次数最小者 $m_T$。将任意消去多项式除以 $m_T$，余式也消去 $T$，故只能为零。这同时给出整除性与唯一性。

若 $Tv=\lambda v$ 且 $v\ne0$，则 $0=m_T\left(T\right)v=m_T\left(\lambda\right)v$。反之若 $m_T=\left(z-\lambda\right)q$，由最小性可取 $v$ 使 $q\left(T\right)v\ne0$，此向量即为特征向量。在复数域上也可直接对 $v,Tv,\ldots,T^nv$ 的线性相关式取次数最低的非零多项式，将其分解为一次因式，再用同样方法得到特征向量。

若 $T$ 可对角化，其不同特征值对应的一次因式之积消去 $T$。反之若 $m_T$ 分裂且无重根，取各根的拉格朗日插值基多项式 $p_i$。由 $\sum_i p_i=1$ 且 $\left(z-\lambda_i\right)p_i$ 是 $m_T$ 的倍数，每个向量均为各特征空间中向量 $p_i\left(T\right)v$ 的和，故可对角化。
:::

当两个线性算子满足交换律时，它们的谱结构之间亦呈现高度协同。

::: proposition {#prop-la-commuting-ops title="可交换算子的同时上三角化与同时对角化"}
设 $S, T \colon V \to V$ 为非零有限维向量空间上的线性算子。若 $S T = T S$，则 $S$ 的每个特征空间 $E\left(\lambda, S\right)$ 均为 $T$-不变子空间，并由此推出两条重要结论[@axler-ladw]：

1. **同时对角化充要条件**：设 $S$ 与 $T$ 各自可对角化，则 $S$ 与 $T$ 可交换（$ST = TS$）当且仅当二者可**同时对角化**（即存在同一组由公共特征向量构成的基将 $S$ 与 $T$ 同时化为对角矩阵）；
2. **复数域同时上三角化**：当 $\FF = \CC$ 时，任意一对可交换算子 $S, T$ 存在公共特征向量，且存在同一组基使二者同时表示为上三角矩阵（进而 $S + T$ 的特征值与 $ST$ 的特征值分别是 $S, T$ 特征值的对应和与积）。
:::

::: proof
若 $Sv=\lambda v$，则 $S\left(Tv\right)=T\left(Sv\right)=\lambda Tv$。当 $T$ 可对角化时，其在每个 $S$ 特征空间上的限制也可对角化，因为限制的极小多项式整除 $m_T$。合并各限制的特征基得到公共特征基。反向由对角矩阵可交换即得。

在非零复空间中，先取 $S$ 的一个非零特征空间，再取 $T$ 在其上限制的特征向量。该向量生成公共不变直线。商空间上的诱导算子仍可交换，按维数归纳得到商空间的同时上三角化基。将基向量提升到原空间，并在首位加入公共特征向量即可。
:::

## 实对称矩阵的谱定理 {#sec-la-symmetric-spectrum}

一般实方阵未必可对角化，甚至可能没有实特征值（如平面 $90^\circ$ 旋转矩阵）。然而，一旦矩阵具有对称性，其谱结构便呈现出无与伦比的完美秩序——这就是线性代数中最璀璨的瑰宝之一：谱定理[@axler-ladw; @horn-johnson-matrix]。

::: lemma {#lem-la-sym-real-orth title="实对称矩阵特征值的实性与特征向量的正交性"}
设 $\mathbf{A} \in \RR^{n \times n}$ 为实对称矩阵（$\mathbf{A}^{\mathsf{T}} = \mathbf{A}$）。则：

1. $\mathbf{A}$ 的全部复特征值均为实数，且对应存在实特征向量；
2. 对应于不同特征值 $\lambda_1 \neq \lambda_2$ 的特征向量 $\mathbf{v}_1, \mathbf{v}_2$ 必相互正交。
:::

::: proof
（1）设 $\lambda \in \CC$ 与非零向量 $\mathbf{v} \in \CC^n$ 满足 $\mathbf{A}\mathbf{v} = \lambda \mathbf{v}$。因 $\mathbf{A}$ 为实对称矩阵，有 $\mathbf{A}^{\mathrm{H}} = \mathbf{A}^{\mathsf{T}} = \mathbf{A}$。将等式左乘 $\mathbf{v}^{\mathrm{H}}$ 并对其取共轭转置：

$$
\lambda \left\lVert \mathbf{v} \right\rVert_2^2 = \mathbf{v}^{\mathrm{H}} \mathbf{A} \mathbf{v} = \left(\mathbf{v}^{\mathrm{H}} \mathbf{A} \mathbf{v}\right)^{\mathrm{H}} = \mathbf{v}^{\mathrm{H}} \mathbf{A}^{\mathrm{H}} \mathbf{v} = \mathbf{v}^{\mathrm{H}} \mathbf{A} \mathbf{v} = \overline{\lambda} \left\lVert \mathbf{v} \right\rVert_2^2.
$$ {numbered=false}

由于 $\left\lVert \mathbf{v} \right\rVert_2^2 > 0$，必有 $\lambda = \overline{\lambda}$，即 $\lambda \in \RR$。既然 $\mathbf{A} - \lambda \mathbf{I}$ 是实矩阵且奇异，齐次实线性方程组 $\left(\mathbf{A} - \lambda \mathbf{I}\right)\mathbf{x} = \mathbf{0}$ 必存在非零实解，即对应存在实特征向量。

（2）设 $\mathbf{A}\mathbf{v}_1 = \lambda_1 \mathbf{v}_1$，$\mathbf{A}\mathbf{v}_2 = \lambda_2 \mathbf{v}_2$ 且 $\lambda_1 \neq \lambda_2$。利用对称性计算内积：

$$
\begin{aligned}
\lambda_1 \left(\mathbf{v}_1^{\mathsf{T}} \mathbf{v}_2\right) &= \left(\mathbf{A}\mathbf{v}_1\right)^{\mathsf{T}} \mathbf{v}_2 \\
  &= \mathbf{v}_1^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{v}_2 \\
  &= \mathbf{v}_1^{\mathsf{T}} \mathbf{A} \mathbf{v}_2 \\
  &= \lambda_2 \left(\mathbf{v}_1^{\mathsf{T}} \mathbf{v}_2\right).
\end{aligned}
$$ {numbered=false}

整理得 $\left(\lambda_1 - \lambda_2\right)\left(\mathbf{v}_1^{\mathsf{T}} \mathbf{v}_2\right) = 0$，因 $\lambda_1 \neq \lambda_2$，故 $\mathbf{v}_1^{\mathsf{T}} \mathbf{v}_2 = 0$。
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
\mathbf{Q}_1^{\mathsf{T}} \mathbf{A} \mathbf{Q}_1 = \begin{bmatrix} \mathbf{q}_1^{\mathsf{T}} \\ \mathbf{U}_1^{\mathsf{T}} \end{bmatrix} \mathbf{A} \begin{bmatrix} \mathbf{q}_1 & \mathbf{U}_1 \end{bmatrix}
    = \begin{bmatrix} \mathbf{q}_1^{\mathsf{T}} \mathbf{A} \mathbf{q}_1 & \mathbf{q}_1^{\mathsf{T}} \mathbf{A} \mathbf{U}_1 \\ \mathbf{U}_1^{\mathsf{T}} \mathbf{A} \mathbf{q}_1 & \mathbf{U}_1^{\mathsf{T}} \mathbf{A} \mathbf{U}_1 \end{bmatrix}.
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
\mathbf{Q}^{\mathsf{T}} \mathbf{A} \mathbf{Q} = \begin{bmatrix} 1 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{Q}_2^{\mathsf{T}} \end{bmatrix}
              \begin{bmatrix} \lambda_1 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{B} \end{bmatrix}
              \begin{bmatrix} 1 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \mathbf{Q}_2 \end{bmatrix}
            = \begin{bmatrix} \lambda_1 & \mathbf{0}^{\mathsf{T}} \\ \mathbf{0} & \boldsymbol{\Lambda}_2 \end{bmatrix} = \boldsymbol{\Lambda}.
$$ {numbered=false}

两端左乘 $\mathbf{Q}$、右乘 $\mathbf{Q}^{\mathsf{T}}$ 即得 $\mathbf{A} = \mathbf{Q} \boldsymbol{\Lambda} \mathbf{Q}^{\mathsf{T}}$，按外积展开即为 @ref(eq-la-spectral)。
:::

谱定理的几何意义极为直观：任何实对称线性变换本质上都是在某组相互垂直的主轴方向（$\mathbf{q}_1, \dots, \mathbf{q}_n$）上独立施加纯拉伸（倍率 $\lambda_i$），毫无旋转或剪切耦合。若记 $\mathbf{P}_i = \mathbf{q}_i \mathbf{q}_i^{\mathsf{T}}$ 为向第 $i$ 条特征直线投射的秩一正交投影矩阵，则谱展开 @ref(eq-la-spectral)（对应@ref(tab-la-mul-patterns) 模式 P4）同时伴随一组完备的**单位分解（Resolution of the Identity）**恒等式[@hiranabe-art-la]：

$$
\mathbf{A} = \sum_{i=1}^n \lambda_i \mathbf{P}_i,
\qquad
\sum_{i=1}^n \mathbf{P}_i = \mathbf{Q}\mathbf{Q}^{\mathsf{T}} = \mathbf{I}_n,
\qquad
\mathbf{P}_i \mathbf{P}_j = \delta_{ij} \mathbf{P}_i,
\qquad
\mathbf{P}_i^{\mathsf{T}} = \mathbf{P}_i,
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

1. **正规算子（Normal Operator，$T T^* = T^* T$）**：以下三条等价：（a）$T$ 为正规算子；（b）对一切 $\mathbf{v} \in V$ 成立 $\left\lVert T\mathbf{v} \right\rVert = \left\lVert T^*\mathbf{v} \right\rVert$（由此立得 $T\mathbf{v} = \lambda\mathbf{v} \iff T^*\mathbf{v} = \overline{\lambda}\mathbf{v}$ 且不同特征值的特征向量正交）；（c）复数域上 $T$ 的实部 $\frac{1}{2}\left(T + T^*\right)$ 与虚部 $\frac{1}{2\mathrm{i}}\left(T - T^*\right)$（均为自伴算子）满足交换律；
2. **正算子（Positive Operator）**：若 $T$ 自伴且对一切 $\mathbf{v} \in V$ 满足 $\left\langle T\mathbf{v}, \mathbf{v} \right\rangle \geq 0$（对应矩阵半正定），则以下三条等价：（a）$T$ 为正算子；（b）$T$ 存在**唯一的正平方根** $\sqrt{T}$（即唯一正算子 $R$ 使 $R^2 = T$）；（c）存在线性算子 $S$ 使 $T = S^* S$。
:::

::: proof
两范数平方之差是自伴算子 $T^*T-TT^*$ 的二次型。由极化恒等式，该二次型恒零当且仅当算子为零。对正规算子 $T-\lambda I$ 应用范数等式即得特征向量结论，再由伴随恒等式得不同特征空间正交。复数域上写 $T=A+\mathrm{i}B$，展开交换子即得 $TT^*=T^*T$ 等价于 $AB=BA$。

由自伴算子的谱定理，在每个特征空间上以 $\sqrt{\lambda}$ 数乘得到正平方根。任一正平方根 $R$ 都与 $T=R^2$ 可交换，因而保持各特征空间，其在该空间上的特征值只能为 $\sqrt{\lambda}$，故唯一。此时 $T=R^*R$。反之 $S^*S$ 自伴且二次型为 $\left\lVert Sv\right\rVert^2\ge0$。
:::

### 凯莱–哈密顿定理

除了特征值本身，任意方阵还满足一条普适的矩阵多项式恒等式。

::: theorem {#thm-la-cayley-hamilton title="凯莱–哈密顿定理（Cayley–Hamilton Theorem）"}
设 $\mathbf{A} \in \CC^{n \times n}$ 的特征多项式为 $p_{\mathbf{A}}\left(\lambda\right) = \det\left(\lambda \mathbf{I}_n - \mathbf{A}\right) = \lambda^n + c_{n-1}\lambda^{n-1} + \dots + c_1 \lambda + c_0$。将矩阵 $\mathbf{A}$ 代入自身特征多项式，恒有矩阵零等式

$$
p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{A}^n + c_{n-1} \mathbf{A}^{n-1} + \dots + c_1 \mathbf{A} + c_0 \mathbf{I}_n = \mathbf{0}.
$$ {#eq-la-cayley-hamilton}
:::

::: proof

使用 @ref(thm-ma-schur) 的舒尔三角化。存在酉矩阵 $\mathbf{Q}$ 使 $\mathbf{A} = \mathbf{Q} \mathbf{T} \mathbf{Q}^{\mathrm{H}}$，其中 $\mathbf{T}$ 为上三角矩阵，其主对角线元素恰好是 $\mathbf{A}$ 的全部特征值 $\lambda_1, \dots, \lambda_n$，从而 $\displaystyle p_{\mathbf{A}}\left(\lambda\right) = \prod_{i=1}^n \left(\lambda - \lambda_i\right)$ 且 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{Q}\,p_{\mathbf{A}}\left(\mathbf{T}\right)\,\mathbf{Q}^{\mathrm{H}}$。只需证明上三角矩阵满足 $\displaystyle \prod_{i=1}^n \left(\mathbf{T} - \lambda_i \mathbf{I}\right) = \mathbf{0}$。

记矩阵 $\mathbf{T}_k = \mathbf{T} - \lambda_k \mathbf{I}$，可见 $\mathbf{T}_k$ 为上三角矩阵且其第 $\left(k, k\right)$ 元素为 $0$。对 $k = 1, \dots, n$ 依次检验乘积 $\mathbf{M}_k = \left(\mathbf{T} - \lambda_1 \mathbf{I}\right)\left(\mathbf{T} - \lambda_2 \mathbf{I}\right)\cdots\left(\mathbf{T} - \lambda_k \mathbf{I}\right)$ 的前 $k$ 列：当 $k = 1$ 时，$\mathbf{M}_1 = \mathbf{T} - \lambda_1 \mathbf{I}$ 的第 $1$ 列全为零；假设 $\mathbf{M}_{k-1}$ 的前 $k - 1$ 列全为零，而 $\mathbf{T} - \lambda_k \mathbf{I}$ 的第 $k$ 列仅在前 $k - 1$ 行可能有非零元素（其第 $k$ 行及以下全为零），故矩阵乘积 $\mathbf{M}_k = \mathbf{M}_{k-1}\left(\mathbf{T} - \lambda_k \mathbf{I}\right)$ 的第 $k$ 列是 $\mathbf{M}_{k-1}$ 前 $k - 1$ 列的线性组合，必为零向量，且前 $k - 1$ 列仍保持全零。归纳至 $k = n$ 即得 $p_{\mathbf{A}}\left(\mathbf{T}\right) = \mathbf{M}_n = \mathbf{0}$，从而 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{0}$。
:::

凯莱–哈密顿定理表明，任意 $n$ 阶矩阵的高次幂 $\mathbf{A}^m$（$m \geq n$）均可递归降阶为 $\mathbf{I}, \mathbf{A}, \dots, \mathbf{A}^{n-1}$ 的线性组合；若 $\mathbf{A}$ 可逆（即 $c_0 = \left(-1\right)^n \det\left(\mathbf{A}\right) \neq 0$）， @ref(eq-la-cayley-hamilton) 还可将逆矩阵表为 $\mathbf{A}$ 的 $\left(n - 1\right)$ 次多项式。

::: exercise {#ex-la-repeated-check title="从幂看出重根的区别"}
令 $\mathbf N=\mathbf J-2\mathbf I$，其中 $\mathbf J$ 见 @ref(ex-la-repeated-root)。求 $\mathbf N^2$，再算 $\mathbf J^3$。
:::

::: solution {fold="closed"}
$\mathbf N$ 只有右上角为 $1$，直接相乘得 $\mathbf N^2=\mathbf0$。展开 $\left(2\mathbf I+\mathbf N\right)^3$ 后仅余 $8\mathbf I+12\mathbf N$。若只把特征值立方写在对角线上，就会漏掉右上角的 $12$。
:::
