---
id: ch-la-matrix-theory
title: "核心矩阵理论与谱分析"
---

# 核心矩阵理论与谱分析

第二章建立了抽象向量空间与线性映射的几何框架。本章回到具体矩阵，深入剖析支配一切矩阵运算的四根支柱：四大基本子空间与秩–零度结构、行列式与广义逆、线性方程组与最小二乘投影，以及特征值与实对称矩阵的谱定理[@strang-la; @horn-johnson-matrix]。

## 秩、四大基本子空间与行列式 {#sec-la-rank-det}

### 矩阵的秩与四大基本子空间

给定矩阵 $\mathbf{A} \in \RR^{m \times n}$，其列向量所张成的子空间称为列空间 $\operatorname{Col}\left(\mathbf{A}\right) = \im\left(\mathbf{A}\right) \subseteq \RR^m$，行向量（即 $\mathbf{A}^{\mathsf{T}}$ 的列向量）所张成的子空间称为行空间 $\operatorname{Row}\left(\mathbf{A}\right) = \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \subseteq \RR^n$。矩阵的秩（Rank）定义为列空间的维数：$\rank\left(\mathbf{A}\right) = \dim\left(\operatorname{Col}\left(\mathbf{A}\right)\right)$。基本行变换不改变行空间，也不改变列向量间的线性相关关系，且行阶梯形矩阵中主元个数同时等于非零行数与主元列数，由此得到一个看似平凡却极为深刻的基本事实：任意矩阵的行秩恒等于列秩，即 $\rank\left(\mathbf{A}\right) = \rank\left(\mathbf{A}^{\mathsf{T}}\right) \leq \min\left(m, n\right)$。

依据秩的大小，矩阵常划分为若干结构类型：若 $\rank\left(\mathbf{A}\right) = \min\left(m, n\right)$ 称满秩（Full Rank）；细分为满列秩（$\rank\left(\mathbf{A}\right) = n$）与满行秩（$\rank\left(\mathbf{A}\right) = m$）；若 $\rank\left(\mathbf{A}\right) < \min\left(m, n\right)$ 称秩亏（Rank Deficient）；若 $\rank\left(\mathbf{A}\right) = r \ll \min\left(m, n\right)$ 称低秩矩阵（Low-Rank Matrix）。Strang 与 Hiranabe 将列–行秩分解 $\mathbf{A} = \mathbf{C}\mathbf{R}$ 视作五大核心矩阵分解之首，它以最直观的方式同时给出列空间基、行空间基以及「列秩 $=$ 行秩」的构造性证明[@strang-la; @hiranabe-art-la]。

::: proposition {#prop-la-cr-decomp title="列–行秩分解（A = CR）与列秩等于行秩"}
对任意非零矩阵 $\mathbf{A} \in \RR^{m \times n}$，从左向右扫描其各列，保留所有无法被左侧已有列线性表出的独立列构成列满秩矩阵 $\mathbf{C} \in \RR^{m \times r}$，并将 $\mathbf{A}$ 的全部 $n$ 列用 $\mathbf{C}$ 的线性组合系数依次排成行满秩矩阵 $\mathbf{R} \in \RR^{r \times n}$（即 $\mathbf{A}$ 的行最简形删去零行所得），则有

$$
\mathbf{A} = \mathbf{C}\mathbf{R},
$$ {#eq-la-cr-decomp}

且由此立得列秩等于行秩：$\dim\left(\operatorname{Col}\left(\mathbf{A}\right)\right) = \dim\left(\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)\right) = r$。
:::

::: proof
按右乘列组合视角（@ref(tab-la-mul-patterns) 模式 P1），$\mathbf{A} = \mathbf{C}\mathbf{R}$ 表明 $\mathbf{A}$ 的每一列皆是 $\mathbf{C}$ 的 $r$ 个线性无关列的线性组合，故列秩为 $r$；按左乘行组合视角（模式 P2），同一等式 $\mathbf{A} = \mathbf{C}\mathbf{R}$ 表明 $\mathbf{A}$ 的每一行皆是 $\mathbf{R}$ 的 $r$ 个行的线性组合，故行秩不超过 $r$。反之，对 $\mathbf{A}^{\mathsf{T}}$ 重复同样论证得列秩不超过行秩，因此列秩与行秩必然相等且等于 $r$（$\mathbf{R}$ 的 $r$ 行亦必线性无关）。例如：

$$
\mathbf{A} = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 3 & 5 \end{bmatrix}
= \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}
\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}
= \mathbf{C}\mathbf{R},
$$ {numbered=false}

其中第 $3$ 列等于前两列之和，故 $\mathbf{C}$ 保留前两列，而 $\mathbf{R}$ 忠实记录各列的重构权重，清晰展现列秩与行秩均为 $2$。
:::

矩阵 $\mathbf{A}$ 及其转置 $\mathbf{A}^{\mathsf{T}}$ 在定义域 $\RR^n$ 与值域 $\RR^m$ 中共同刻画了四个基本子空间，它们之间的维数与正交直和关系构成了吉尔伯特·斯特朗（Gilbert Strang）所称的「线性代数基本定理」[@strang-la]。

::: theorem {#thm-la-four-subspaces title="线性代数基本定理与矩阵的秩–零度定理"}
设 $\mathbf{A} \in \RR^{m \times n}$ 且 $r = \rank\left(\mathbf{A}\right)$。则与 $\mathbf{A}$ 关联的四大基本子空间具有如下维数：

1. 行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \subseteq \RR^n$ 的维数为 $r$，零空间 $\ker\left(\mathbf{A}\right) \subseteq \RR^n$ 的维数为 $n - r$；
2. 列空间 $\operatorname{Col}\left(\mathbf{A}\right) \subseteq \RR^m$ 的维数为 $r$，左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right) \subseteq \RR^m$ 的维数为 $m - r$。

  它们在标准欧氏内积下分别构成正交补分解，并满足秩–零度等式：

$$
\RR^n  = \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \oplus \ker\left(\mathbf{A}\right), \qquad \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)^\perp = \ker\left(\mathbf{A}\right),
$$ {#eq-la-four-subspaces-1}

$$
\RR^m  = \operatorname{Col}\left(\mathbf{A}\right) \oplus \ker\left(\mathbf{A}^{\mathsf{T}}\right), \qquad \operatorname{Col}\left(\mathbf{A}\right)^\perp = \ker\left(\mathbf{A}^{\mathsf{T}}\right),
$$ {#eq-la-four-subspaces-2}

$$
\rank\left(\mathbf{A}\right)  + \operatorname{nullity}\left(\mathbf{A}\right) = n.
$$ {#eq-la-rank-nullity}

  此外，将映射 $\mathbf{x} \mapsto \mathbf{A}\mathbf{x}$ 限制在行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 上，给出从 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 到 $\operatorname{Col}\left(\mathbf{A}\right)$ 的线性同构。
:::

::: proof
将 $\mathbf{A}$ 视作线性映射 $T_{\mathbf{A}} \colon \RR^n \to \RR^m$，$T_{\mathbf{A}}\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x}$，则 $\im\left(T_{\mathbf{A}}\right) = \operatorname{Col}\left(\mathbf{A}\right)$ 且 $\ker\left(T_{\mathbf{A}}\right) = \ker\left(\mathbf{A}\right)$。直接应用@ref(thm-la-rank-nullity-map) 即得秩–零度等@ref(eq-la-rank-nullity)，从而 $\dim\left(\ker\left(\mathbf{A}\right)\right) = n - r$。将同样论证施于 $\mathbf{A}^{\mathsf{T}} \colon \RR^m \to \RR^n$ 并结合 $\rank\left(\mathbf{A}^{\mathsf{T}}\right) = r$，立得 $\dim\left(\ker\left(\mathbf{A}^{\mathsf{T}}\right)\right) = m - r$。

  下证正交补关系 @ref(eq-la-four-subspaces-1)。向量 $\mathbf{x} \in \ker\left(\mathbf{A}\right)$ 当且仅当 $\mathbf{A}\mathbf{x} = \mathbf{0}$，亦即 $\mathbf{A}$ 的每一行与 $\mathbf{x}$ 的点积均为零；由此 $\mathbf{x}$ 与行向量的一切线性组合正交，即 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)^\perp$。上述推导步步可逆，故 $\ker\left(\mathbf{A}\right) = \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)^\perp$。结合@ref(thm-la-projection) 的正交直和分解即得 $\RR^n = \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \oplus \ker\left(\mathbf{A}\right)$。以 $\mathbf{A}^{\mathsf{T}}$ 替换 $\mathbf{A}$ 即证@ref(eq-la-four-subspaces-2)。

  最后，考察限制映射 $\left.T_{\mathbf{A}}\right\rvert_{\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)} \colon \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \to \operatorname{Col}\left(\mathbf{A}\right)$。若 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 满足 $\mathbf{A}\mathbf{x} = \mathbf{0}$，则 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \cap \ker\left(\mathbf{A}\right) = \left\{\mathbf{0}\right\}$，故该限制映射为单射；又因两子空间维数均为 $r$，由秩–零度定理知它必为满射，因而是线性同构。
:::

在实际计算中，通过初等行变换将 $\mathbf{A}$ 化简为行最简形（Reduced Row Echelon Form, RREF）$\mathbf{R}$，便可一次性显式读出四大基本子空间的全部基向量。

::: proposition {#prop-la-rref-four-subspaces title="由行最简形显式构造四大基本子空间基"}
设 $\mathbf{A} \in \RR^{m \times n}$ 的秩为 $r$。经初等行变换（记总变换矩阵为可逆阵 $\mathbf{E} \in \RR^{m \times m}$，即 $\mathbf{E}\mathbf{A} = \mathbf{R}$）化为行最简形 $\mathbf{R}$；若按列置换将 $r$ 个主元列置于 $n - r$ 个自由列之前，$\mathbf{R}$ 呈分块结构

$$
\mathbf{R} = \begin{bmatrix}
  \mathbf{I}_r & \mathbf{F} \\
  \mathbf{0} & \mathbf{0}
\end{bmatrix},
\qquad
\mathbf{N} = \begin{bmatrix}
  -\mathbf{F} \\
  \mathbf{I}_{n-r}
\end{bmatrix}.
$$ {#eq-la-rref-block}

则四大基本子空间的一组基可按如下方式直接构造：

1. **列空间 $\operatorname{Col}\left(\mathbf{A}\right)$**：取原矩阵 $\mathbf{A}$ 的 $r$ 个主元列（须注意初等行变换会改变列空间，不可用 $\mathbf{R}$ 的列替代）；
2. **行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$**：取 $\mathbf{R}$ 的前 $r$ 个非零行（初等行变换仅做行的线性组合，行空间保持不变）；
3. **零空间 $\ker\left(\mathbf{A}\right)$**：取零空间矩阵 $\mathbf{N}$ 的 $n - r$ 个列（称为特解，依次令单个自由变量为 $1$、其余自由变量为 $0$ 回代主变量即得，验证满足 $\mathbf{R}\mathbf{N} = \mathbf{0}$）；
4. **左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$**：对增广矩阵执行高斯–若尔当消元 $\left[\mathbf{A} \mid \mathbf{I}_m\right] \to \left[\mathbf{R} \mid \mathbf{E}\right]$，因 $\mathbf{E}\mathbf{A} = \mathbf{R}$ 的最后 $m - r$ 行为零行，$\mathbf{E}$ 的最后 $m - r$ 行恰满足 $\mathbf{y}^{\mathsf{T}} \mathbf{A} = \mathbf{0}^{\mathsf{T}}$，构成 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$ 的一组基。
:::

四大基本子空间不仅是抽象代数概念，在物理网络与图论中各自对应清晰的守恒律与拓扑结构。

::: example {#exa-la-graph-incidence title="有向图关联矩阵、基尔霍夫定律与欧拉公式"}
考虑包含 $n$ 个节点与 $m$ 条有向边的连通电路网络（图），定义 $m \times n$ 关联矩阵（Incidence Matrix）$\mathbf{A}$：若第 $e$ 条边从节点 $u$ 指向节点 $v$，则第 $e$ 行在第 $u$ 列取 $-1$、第 $v$ 列取 $+1$、其余为 $0$[@strang-la]。设节点电势向量为 $\mathbf{x} \in \RR^n$、支路电流向量为 $\mathbf{y} \in \RR^m$，四大基本子空间便获得鲜明的物理与图论释义：

1. **零空间 $\ker\left(\mathbf{A}\right)$ 与电势差**：$\mathbf{e} = \mathbf{A}\mathbf{x}$ 的第 $e$ 分量为 $x_v - x_u$（边上的电势差）。由于每行元素之和为零，$\mathbf{A}\mathbf{x} = \mathbf{0}$ 要求连通图中所有节点电势相等，故 $\ker\left(\mathbf{A}\right) = \Span\left(\mathbf{1}\right)$（维数为 $1$，物理上对应接地参考电势的平移自由度），由此立得 $\rank\left(\mathbf{A}\right) = n - 1$（一般有 $c$ 个连通分量时 $\rank\left(\mathbf{A}\right) = n - c$）。
2. **行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 与生成树**：若干行（边）线性相关当且仅当它们构成闭环（环路上的电势差之和恒为零，即基尔霍夫电压定律 KVL）。因此，行空间的一组极大线性无关基恰对应图的**生成树（Spanning Tree）**——含 $n - 1$ 条无环边。
3. **左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$、基尔霍夫电流定律与欧拉公式**：方程 $\mathbf{A}^{\mathsf{T}} \mathbf{y} = \mathbf{0}$ 在每个节点处给出「流入电流之和等于流出电流之和」，即**基尔霍夫电流定律（KCL）**。其基向量对应网络中的独立环路电流，维数为 $m - r = m - \left(n - 1\right)$。由此直接导出平面连通图的经典**欧拉公式**：

$$
\text{节点数} - \text{边数} + \text{独立环路数} = n - m + \left(m - n + 1\right) = 1.
$$ {numbered=false}

4. **加权图拉普拉斯方程**：将电势差关系 $\mathbf{e} = \mathbf{A}\mathbf{x}$、欧姆定律 $\mathbf{y} = \mathbf{C}\mathbf{e}$（$\mathbf{C} = \diag\left(c_1, \dots, c_m\right) \succ \mathbf{0}$ 为各边电导）与带外部电流源 $\mathbf{f}$ 的平衡方程 $\mathbf{A}^{\mathsf{T}} \mathbf{y} = \mathbf{f}$ 联立，便得到应用数学的核心对称半正定方程——**加权图拉普拉斯系统**：

$$
\mathbf{A}^{\mathsf{T}} \mathbf{C} \mathbf{A} \mathbf{x} = \mathbf{f}.
$$ {#eq-la-graph-laplacian}

固定一个接地节点（消去 $\ker\left(\mathbf{A}\right)$ 的常数平移）后，$\mathbf{A}^{\mathsf{T}} \mathbf{C} \mathbf{A}$ 化为对称正定矩阵，保证电势解唯一且能量 $\frac{1}{2}\mathbf{x}^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{C} \mathbf{A} \mathbf{x} - \mathbf{f}^{\mathsf{T}} \mathbf{x}$ 达到全局极小。
:::

### 行列式、伴随矩阵、逆矩阵与伪逆

::: definition {#def-la-det title="行列式"}
设 $\mathbf{A} = \left(a_{ij}\right) \in \FF^{n \times n}$ 为 $n$ 阶方阵，$S_n$ 为 $\left\{1, 2, \dots, n\right\}$ 上的全体置换构成的对称群，其行列式（Determinant）定义为莱布尼茨展开式

$$
\det\left(\mathbf{A}\right) = \sum_{\sigma \in S_n} \operatorname{sgn}\left(\sigma\right) \prod_{i=1}^n a_{i, \sigma\left(i\right)},
$$ {#eq-la-det}

  其中 $\operatorname{sgn}\left(\sigma\right) \in \left\{+1, -1\right\}$ 为置换 $\sigma$ 的奇偶符号（偶置换取 $+1$，奇置换取 $-1$）。
:::

对二阶矩阵 $\mathbf{A}$（行向量为 $\left(a, b\right)$ 与 $\left(c, d\right)$），@ref(eq-la-det)退化为熟悉的 $\det\left(\mathbf{A}\right) = ad - bc$。几何上，实方阵的行列式刻画了线性变换 $\mathbf{x} \mapsto \mathbf{A}\mathbf{x}$ 对 $n$ 维有向体积的缩放倍率：$\left\lvert \det\left(\mathbf{A}\right) \right\rvert$ 是单位超立方体经变换后所得平行多面体的体积，$\det\left(\mathbf{A}\right)$ 的符号指示变换是否保持空间定向；当 $\det\left(\mathbf{A}\right) = 0$ 时，体积被压缩为零，对应变换不可逆。在公理化视角下，行列式的全部代数性质仅由三条定义公理唯一决定[@strang-la]。

::: proposition {#prop-la-det-axioms title="行列式的三条定义公理与导出性质"}
映射 $\det \colon \FF^{n \times n} \to \FF$ 由以下三条基本公理唯一刻画：

1. **规范化**：$\det\left(\mathbf{I}_n\right) = 1$；
2. **反对称性（行交换变号）**：交换矩阵的任意两行，行列式乘以 $-1$；
3. **逐行多重线性**：固定其余 $n - 1$ 行时，行列式关于单个行向量呈线性（注意一般 $\det\left(\mathbf{A} + \mathbf{B}\right) \neq \det\left(\mathbf{A}\right) + \det\left(\mathbf{B}\right)$，而是按单行拆分，且数乘整阵满足 $\det\left(c\mathbf{A}\right) = c^n \det\left(\mathbf{A}\right)$）。

仅从上述三条公理即可逻辑推出全部常用性质：存在两行相等或全零行时行列式为零；将某行倍数加到另一行不改变行列式（因此上/下三角阵的行列式等于主对角元之积，一般方阵行列式等于无行交换消元主元之积乘以行交换奇偶符号）；奇异当且仅当 $\det\left(\mathbf{A}\right) = 0$；乘积律 $\det\left(\mathbf{A}\mathbf{B}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{B}\right)$；倒数律 $\det\left(\mathbf{A}^{-1}\right) = 1 / \det\left(\mathbf{A}\right)$；以及转置不变性 $\det\left(\mathbf{A}^{\mathsf{T}}\right) = \det\left(\mathbf{A}\right)$（将 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$ 转置并逐项取行列式即证）。
:::

在理论推导与解析计算中，若干具有规则结构的特殊行列式拥有直接封闭公式，汇总于@ref(tab-la-special-dets)。

::: table {#tab-la-special-dets caption="常见特殊结构行列式封闭计算公式"}
| **行列式类型** | **矩阵结构说明** | **行列式结果** |
| --- | --- | --- |
| 副对角线三角阵 | 仅副对角线及其单侧非零，副对角元为 $a_{1n}, \dots, a_{n1}$ | $\displaystyle \left(-1\right)^{n\left(n-1\right)/2} \prod_{i=1}^{n} a_{i,\, n+1-i}$ |
| 范德蒙德行列式 | $V_{ij} = x_j^{i-1}$（$1 \leq i, j \leq n$） | $\displaystyle \prod_{1 \leq i < j \leq n} \left(x_j - x_i\right)$ |
| 爪形（箭形）行列式 | 仅首行、首列与主对角线非零（对角元 $a_0, a_1, \dots, a_n$，首行 $b_i$、首列 $c_i$，$a_i \neq 0$） | $\displaystyle \left(a_0 - \sum_{i=1}^{n} \frac{b_i c_i}{a_i}\right)\prod_{i=1}^{n} a_i$ |
| 副对角分块行列式 | $\left[\begin{smallmatrix} \mathbf{0} & \mathbf{A}_{m \times m} \\ \mathbf{B}_{n \times n} & \mathbf{0} \end{smallmatrix}\right]$ | $\left(-1\right)^{mn}\det\left(\mathbf{A}\right)\det\left(\mathbf{B}\right)$ |
| 等行和对称阵 | 主对角元全为 $a$，其余元素全为 $b$（即 $\left(a - b\right)\mathbf{I}_n + b\mathbf{1}\mathbf{1}^{\mathsf{T}}$） | $\left(a + \left(n - 1\right)b\right)\left(a - b\right)^{n-1}$ |
:::

删去 $\mathbf{A}$ 的第 $i$ 行与第 $j$ 列所得 $\left(n - 1\right)$ 阶子方阵的行列式称为余子式（Minor）$M_{ij}$，赋予棋盘符号得到代数余子式（Cofactor）$C_{ij} = \left(-1\right)^{i+j} M_{ij}$。将代数余子式矩阵 $\mathbf{C} = \left(C_{ij}\right)$ 转置，即得经典伴随矩阵（Adjugate Matrix）$\adj\left(\mathbf{A}\right) = \mathbf{C}^{\mathsf{T}}$。沿第 $i$ 行的拉普拉斯展开为 $\displaystyle \det\left(\mathbf{A}\right) = \sum_{j=1}^n a_{ij} C_{ij}$，且当 $i \neq k$ 时 $\displaystyle \sum_{j=1}^n a_{ij} C_{kj} = 0$（等价于某矩阵有两行相同故行列式为零），合写成基本恒等式

$$
\mathbf{A}\,\adj\left(\mathbf{A}\right) = \adj\left(\mathbf{A}\right)\,\mathbf{A} = \det\left(\mathbf{A}\right)\,\mathbf{I}_n.
$$ {#eq-la-adj-id}

由此立知，当 $\det\left(\mathbf{A}\right) \neq 0$ 时 $\mathbf{A}$ 可逆，且理论求逆公式为 $\mathbf{A}^{-1} = \adj\left(\mathbf{A}\right) / \det\left(\mathbf{A}\right)$。若需显式计算中小规模方阵的逆，可使用高斯–若尔当消元法：对增广矩阵 $\left[\mathbf{A} \mid \mathbf{I}_n\right]$ 施初等行变换化简为 $\left[\mathbf{I}_n \mid \mathbf{E}\right]$，因 $\mathbf{E}\mathbf{A} = \mathbf{I}_n$，右块即得 $\mathbf{E} = \mathbf{A}^{-1}$。逆矩阵满足 $\left(\mathbf{A}\mathbf{B}\right)^{-1} = \mathbf{B}^{-1} \mathbf{A}^{-1}$ 与 $\left(\mathbf{A}^{\mathsf{T}}\right)^{-1} = \left(\mathbf{A}^{-1}\right)^{\mathsf{T}} = \mathbf{A}^{-\mathsf{T}}$。需要提醒的是，数值计算中求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 几乎从不显式构造 $\mathbf{A}^{-1}$ 或伴随矩阵，而是借助三角分解或正交分解（第四章与第五章）。

::: remark
中文里常同时将经典伴随矩阵（Adjugate Matrix，$\adj\left(\mathbf{A}\right) = \mathbf{C}^{\mathsf{T}}$）与复矩阵的共轭转置（Adjoint Matrix，$\mathbf{A}^{\mathrm{H}}$）简称「伴随矩阵」，但二者数学定义截然不同，阅读文献时应依符号严格区分。
:::

对于矩形矩阵或奇异方阵，普通逆矩阵不再存在。由@ref(thm-la-four-subspaces) 可知，任意矩阵 $\mathbf{A} \in \RR^{m \times n}$ 在行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 与列空间 $\operatorname{Col}\left(\mathbf{A}\right)$ 之间是同构的；将该同构的逆映射在左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$ 上延拓为零，便自然导出广义逆的唯一标准定义。

::: definition {#def-la-pinv title="Moore–Penrose 伪逆"}
对任意矩阵 $\mathbf{A} \in \RR^{m \times n}$，存在唯一的矩阵 $\mathbf{A}^+ \in \RR^{n \times m}$ 同时满足以下四条 Penrose 条件：

$$
\mathbf{A} \mathbf{A}^+ \mathbf{A} = \mathbf{A}, \qquad \mathbf{A}^+ \mathbf{A} \mathbf{A}^+ = \mathbf{A}^+, \qquad \left(\mathbf{A} \mathbf{A}^+\right)^{\mathsf{T}} = \mathbf{A} \mathbf{A}^+, \qquad \left(\mathbf{A}^+ \mathbf{A}\right)^{\mathsf{T}} = \mathbf{A}^+ \mathbf{A},
$$ {#eq-la-penrose}

  称 $\mathbf{A}^+$ 为 $\mathbf{A}$ 的 Moore–Penrose 伪逆（Pseudoinverse）。
:::

在四种典型情形下，$\mathbf{A}^+$ 具有显式封闭公式，汇总于@ref(tab-la-pinv)（其中奇异值分解 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ 详见@ref(thm-la-svd)，$\boldsymbol{\Sigma}^+$ 通过将 $\boldsymbol{\Sigma}$ 的非零奇异值取倒数并转置得到）。可以证明，$\mathbf{P}_{\operatorname{Col}\left(\mathbf{A}\right)} = \mathbf{A}\mathbf{A}^+$ 与 $\mathbf{P}_{\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)} = \mathbf{A}^+\mathbf{A}$ 恰分别是向列空间与行空间的正交投影矩阵，且对任意线性系统 $\mathbf{A}\mathbf{x} = \mathbf{b}$，$\mathbf{x}^* = \mathbf{A}^+ \mathbf{b}$ 唯一给出所有最小二乘解中欧氏范数最小的解。特别地，在单侧可逆情形中须留意乘积次序的不对称性[@strang-la]：当 $\mathbf{A}$ 满列秩（$r = n < m$）时，左逆 $\mathbf{A}_{\mathrm{left}}^{-1} = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}}$ 满足 $\mathbf{A}_{\mathrm{left}}^{-1} \mathbf{A} = \mathbf{I}_n$，而反向乘积 $\mathbf{A} \mathbf{A}_{\mathrm{left}}^{-1} = \mathbf{A}\left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1}\mathbf{A}^{\mathsf{T}}$ 并非 $\mathbf{I}_m$，而是向列空间的正交投影矩阵；对称地，当 $\mathbf{A}$ 满行秩（$r = m < n$）时，右逆 $\mathbf{A}_{\mathrm{right}}^{-1} = \mathbf{A}^{\mathsf{T}} \left(\mathbf{A} \mathbf{A}^{\mathsf{T}}\right)^{-1}$ 满足 $\mathbf{A} \mathbf{A}_{\mathrm{right}}^{-1} = \mathbf{I}_m$，而反向乘积 $\mathbf{A}_{\mathrm{right}}^{-1} \mathbf{A}$ 是向行空间的正交投影矩阵。

::: table {#tab-la-pinv caption="不同秩条件下 Moore–Penrose 伪逆的显式公式"}
| **矩阵条件** | **伪逆公式** |
| --- | --- |
| 可逆方阵（$m = n = r$） | $\mathbf{A}^+ = \mathbf{A}^{-1}$ |
| 满列秩（$r = n < m$） | $\mathbf{A}^+ = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}}$（左逆） |
| 满行秩（$r = m < n$） | $\mathbf{A}^+ = \mathbf{A}^{\mathsf{T}} \left(\mathbf{A} \mathbf{A}^{\mathsf{T}}\right)^{-1}$（右逆） |
| 一般矩阵（SVD $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$） | $\mathbf{A}^+ = \mathbf{V} \boldsymbol{\Sigma}^+ \mathbf{U}^{\mathsf{T}}$ |
:::

### 舒尔补与分块行列式

在分块高斯消元、多元正态条件分布与正定矩阵判据中，舒尔补是最核心的代数消元工具。

::: definition {#def-la-schur-comp title="舒尔补（Schur Complement）"}
设分块方阵为

$$
\mathbf{M} = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{bmatrix},
$$ {numbered=false}

  其中左上角子块 $\mathbf{A}$ 可逆。定义 $\mathbf{A}$ 在 $\mathbf{M}$ 中的舒尔补为

$$
\mathbf{S} = \mathbf{D} - \mathbf{C} \mathbf{A}^{-1} \mathbf{B}.
$$ {#eq-la-schur-comp}
:::

::: proposition {#prop-la-schur-det title="分块高斯消元与舒尔补行列式公式"}
在@ref(def-la-schur-comp) 的条件下，矩阵 $\mathbf{M}$ 可分解为分块三角乘积

$$
\begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{bmatrix}
    = \begin{bmatrix} \mathbf{I} & \mathbf{0} \\ \mathbf{C} \mathbf{A}^{-1} & \mathbf{I} \end{bmatrix}
      \begin{bmatrix} \mathbf{A} & \mathbf{0} \\ \mathbf{0} & \mathbf{S} \end{bmatrix}
      \begin{bmatrix} \mathbf{I} & \mathbf{A}^{-1} \mathbf{B} \\ \mathbf{0} & \mathbf{I} \end{bmatrix},
$$ {#eq-la-schur-ldu}

  并由此满足行列式乘积公式 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$。
:::

::: proof
直接将@ref(eq-la-schur-ldu)右端三个分块矩阵依次相乘：

$$
\begin{bmatrix} \mathbf{I} & \mathbf{0} \\ \mathbf{C} \mathbf{A}^{-1} & \mathbf{I} \end{bmatrix}
    \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{0} & \mathbf{S} \end{bmatrix}
    = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{C} \mathbf{A}^{-1} \mathbf{B} + \mathbf{S} \end{bmatrix}
    = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{bmatrix}.
$$ {numbered=false}

  两端取行列式，由于左右两个分块三角矩阵的主对角线均为单位块，其行列式均为 $1$，而中间分块对角矩阵的行列式等于 $\det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$，故 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$。
:::

## 线性方程组与最小二乘法 {#sec-la-linear-systems}

### 解的结构与消元法

线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$（$\mathbf{A} \in \RR^{m \times n}$，$\mathbf{b} \in \RR^m$）在向量视角下询问：$\mathbf{b}$ 是否属于列空间 $\operatorname{Col}\left(\mathbf{A}\right)$？若存在特解 $\mathbf{x}_p$ 满足 $\mathbf{A}\mathbf{x}_p = \mathbf{b}$，则任意解 $\mathbf{x}$ 满足 $\mathbf{A}\left(\mathbf{x} - \mathbf{x}_p\right) = \mathbf{0}$，故通解构成以零空间为方向空间的仿射集 $\mathbf{x} = \mathbf{x}_p + \ker\left(\mathbf{A}\right)$。记增广矩阵为 $\left[\mathbf{A} \mid \mathbf{b}\right]$，则 Rouché–Capelli 判定准则如下：

- 若 $\rank\left(\mathbf{A}\right) < \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right)$，则 $\mathbf{b} \notin \operatorname{Col}\left(\mathbf{A}\right)$，方程组无解；
- 若 $\rank\left(\mathbf{A}\right) = \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right) = n$，则零空间平凡，方程组有唯一解；
- 若 $\rank\left(\mathbf{A}\right) = \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right) = r < n$，则方程组有无穷多解，解空间维数（自由变量个数）为 $n - r$。

结合行最简形（@ref(prop-la-rref-four-subspaces)），对增广矩阵执行行化简 $\left[\mathbf{A} \mid \mathbf{b}\right] \to \left[\mathbf{R} \mid \mathbf{d}\right]$：方程组有解当且仅当 $\mathbf{R}$ 的所有零行对应的右端分量 $d_{r+1}, \dots, d_m$ 全为零；此时将全部自由变量置零，直接由前 $r$ 个主元行读出特解 $\mathbf{x}_p$，再叠加上零空间矩阵 $\mathbf{N}$ 各列的任意线性组合 $\mathbf{x}_n = \mathbf{N}\mathbf{c}$，即得完整通解 $\mathbf{x} = \mathbf{x}_p + \mathbf{x}_n$。按矩阵的秩 $r$ 与行列尺寸 $m, n$ 的关系，一切线性方程组可归为四种典型结构，归纳于@ref(tab-la-rank-cases)[@strang-la]。

::: table {#tab-la-rank-cases caption="线性方程组 $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ 按秩划分的四类典型情形"}
| **秩与尺寸关系** | **行最简形 $\mathbf{R}$（列重排后）** | **$\mathbf{A}\mathbf{x} = \mathbf{b}$ 解的个数** | **典型场景** |
| --- | --- | --- | --- |
| 满秩方阵（$r = m = n$） | $\mathbf{I}_n$ | 恒有唯一解（$1$ 个） | 可逆方阵线性系统 |
| 满列秩（$r = n < m$） | $\left[\begin{smallmatrix}\mathbf{I}_n \\ \mathbf{0}\end{smallmatrix}\right]$ | $0$ 个或 $1$ 个 | 超定系统与最小二乘拟合 |
| 满行秩（$r = m < n$） | $\left[\mathbf{I}_m \; \mathbf{F}\right]$ | 恒有无穷多解（$\infty$ 个） | 欠定系统与最小范数解 |
| 一般秩亏（$r < m$ 且 $r < n$） | $\left[\begin{smallmatrix}\mathbf{I}_r & \mathbf{F} \\ \mathbf{0} & \mathbf{0}\end{smallmatrix}\right]$ | $0$ 个或无穷多解 | 奇异/低秩系统与广义逆求解 |
:::

通过三类初等行变换（交换两行、某行乘以非零标量、将某行倍数加到另一行），可将增广矩阵等价化简为行阶梯形（REF）或最简行阶梯形（RREF）。高斯消元法先化为上三角（REF）再经回代求解；高斯–若尔当消元直接化为 RREF 读出全部自由变量与特解；实际浮点计算中必须配合部分选主元或全选主元以抑制舍入误差放大。对于可逆方阵，克拉默法则（Cramer's Rule）给出理论解 $x_j = \det\left(\mathbf{A}_j\right) / \det\left(\mathbf{A}\right)$（$\mathbf{A}_j$ 为将 $\mathbf{A}$ 第 $j$ 列替换为 $\mathbf{b}$ 所得矩阵），但因计算复杂度高达 $O\left(n!\right)$，仅用于低阶符号推导。

### 最小二乘法、正规方程与正交投影最优性

在科学观测与统计回归中，方程个数 $m$ 往往远大于未知数个数 $n$，且观测向量 $\mathbf{b}$ 混杂随机噪声，导致 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 通常无精确解。最小二乘法（Least Squares）转而寻找使残差欧氏范数平方最小的最优近似解：

$$
\min_{\mathbf{x} \in \RR^n} \left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2.
$$ {#eq-la-ls-obj}

::: theorem {#thm-la-ols title="正规方程与最小二乘正交投影定理"}
设 $\mathbf{A} \in \RR^{m \times n}$，$\mathbf{b} \in \RR^m$。向量 $\hat{\mathbf{x}} \in \RR^n$ 是最小二乘问题 @ref(eq-la-ls-obj)的全局最优解，当且仅当它满足正规方程（Normal Equations）：

$$
\mathbf{A}^{\mathsf{T}} \mathbf{A} \hat{\mathbf{x}} = \mathbf{A}^{\mathsf{T}} \mathbf{b}.
$$ {#eq-la-ols}

  正规方程 @ref(eq-la-ols)恒有解，且所有解给出完全相同的拟合向量 $\hat{\mathbf{b}} = \mathbf{A}\hat{\mathbf{x}} = \proj_{\operatorname{Col}\left(\mathbf{A}\right)}\left(\mathbf{b}\right)$。特别地，当 $\mathbf{A}$ 满列秩（$\rank\left(\mathbf{A}\right) = n$）时，$\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 对称正定，最小二乘解唯一且为

$$
\hat{\mathbf{x}} = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right)^{-1} \mathbf{A}^{\mathsf{T}} \mathbf{b}.
$$ {#eq-la-ols-closed}
:::

::: proof
令 $W = \operatorname{Col}\left(\mathbf{A}\right) \subseteq \RR^m$，目标函数 $\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$ 本质上是在子空间 $W$ 中寻找距离 $\mathbf{b}$ 最近的向量 $\mathbf{w} = \mathbf{A}\mathbf{x}$。由正交投影定理（@ref(thm-la-projection)），$W$ 中存在唯一的最近点 $\hat{\mathbf{b}} = \proj_W\left(\mathbf{b}\right)$，其充要几何条件是残差向量正交于整个列空间：

$$
\mathbf{b} - \mathbf{A}\hat{\mathbf{x}} \in \operatorname{Col}\left(\mathbf{A}\right)^\perp.
$$ {numbered=false}

  再由线性代数基本定理 @ref(eq-la-four-subspaces-2)，有 $\operatorname{Col}\left(\mathbf{A}\right)^\perp = \ker\left(\mathbf{A}^{\mathsf{T}}\right)$，故上述正交性条件严格等价于

$$
\mathbf{A}^{\mathsf{T}}\left(\mathbf{b} - \mathbf{A}\hat{\mathbf{x}}\right) = \mathbf{0} \iff \mathbf{A}^{\mathsf{T}} \mathbf{A} \hat{\mathbf{x}} = \mathbf{A}^{\mathsf{T}} \mathbf{b}.
$$ {numbered=false}

  也可以纯代数验证：对任意满足 @ref(eq-la-ols)的 $\hat{\mathbf{x}}$ 与任意 $\mathbf{x} \in \RR^n$，令 $\mathbf{e} = \mathbf{A}\hat{\mathbf{x}} - \mathbf{b}$ 满足 $\mathbf{A}^{\mathsf{T}} \mathbf{e} = \mathbf{0}$，则

$$
\begin{aligned}
\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2
    &= \left\lVert \mathbf{A}\left(\mathbf{x} - \hat{\mathbf{x}}\right) + \mathbf{e} \right\rVert_2^2 \\
    &= \left\lVert \mathbf{A}\left(\mathbf{x} - \hat{\mathbf{x}}\right) \right\rVert_2^2 + 2\left(\mathbf{x} - \hat{\mathbf{x}}\right)^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \mathbf{e} + \left\lVert \mathbf{e} \right\rVert_2^2 \\
    &= \left\lVert \mathbf{A}\left(\mathbf{x} - \hat{\mathbf{x}}\right) \right\rVert_2^2 + \left\lVert \mathbf{A}\hat{\mathbf{x}} - \mathbf{b} \right\rVert_2^2 \geq \left\lVert \mathbf{A}\hat{\mathbf{x}} - \mathbf{b} \right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

  由于 $\hat{\mathbf{b}} \in \operatorname{Col}\left(\mathbf{A}\right)$，必存在至少一个 $\hat{\mathbf{x}}$ 使 $\mathbf{A}\hat{\mathbf{x}} = \hat{\mathbf{b}}$，故正规方程恒有解。最后，若 $\rank\left(\mathbf{A}\right) = n$，则对任意非零 $\mathbf{x} \in \RR^n$ 均有 $\mathbf{A}\mathbf{x} \neq \mathbf{0}$，从而 $\mathbf{x}^{\mathsf{T}} \left(\mathbf{A}^{\mathsf{T}} \mathbf{A}\right) \mathbf{x} = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 > 0$，即 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 对称正定且可逆，@ref(eq-la-ols-closed)给出唯一解。
:::

这一正交投影结构同时也是数理统计中经典高斯–马尔可夫（Gauss–Markov）定理的几何核心：在线性模型 $\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$（$\mathbb{E}\left[\boldsymbol{\varepsilon}\right] = \mathbf{0}$，$\operatorname{Cov}\left(\boldsymbol{\varepsilon}\right) = \sigma^2 \mathbf{I}$）下，普通最小二乘估计量 $\hat{\boldsymbol{\beta}}_{\mathrm{OLS}} = \left(\mathbf{X}^{\mathsf{T}} \mathbf{X}\right)^{-1} \mathbf{X}^{\mathsf{T}} \mathbf{y}$ 正是将观测向量正交投影到设计矩阵列空间上的结果，使其在所有线性无偏估计量中达到最小方差（BLUE）。

当 $\mathbf{A}$ 病态或列数超过行数（欠定）时，$\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 奇异或近似奇异，微小噪声便会导致解剧烈震荡。为此引入吉洪诺夫正则化（Tikhonov Regularization，统计中称岭回归，Ridge Regression）：

$$
\min_{\mathbf{x} \in \RR^n} \left(\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2 + \lambda \left\lVert \mathbf{x} \right\rVert_2^2\right), \qquad \lambda > 0.
$$ {#eq-la-ridge}

此时目标函数可改写为增广最小二乘 $\left\lVert \tilde{\mathbf{A}}\mathbf{x} - \tilde{\mathbf{b}} \right\rVert_2^2$（其中 $\tilde{\mathbf{A}}$ 由 $\mathbf{A}$ 与 $\sqrt{\lambda}\,\mathbf{I}_n$ 纵向拼接），对应正规方程为 $\left(\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_n\right)\mathbf{x} = \mathbf{A}^{\mathsf{T}} \mathbf{b}$。由于 $\lambda > 0$ 且 $\mathbf{A}^{\mathsf{T}} \mathbf{A} \succeq \mathbf{0}$，系数矩阵 $\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_n$ 恒对称正定，保证唯一稳定解 $\hat{\mathbf{x}}_\lambda = \left(\mathbf{A}^{\mathsf{T}} \mathbf{A} + \lambda \mathbf{I}_n\right)^{-1} \mathbf{A}^{\mathsf{T}} \mathbf{b}$。需要指出，实际数值求解最小二乘时通常优先采用 QR 分解或 SVD，以避免显式构造 $\mathbf{A}^{\mathsf{T}} \mathbf{A}$ 使条件数平方恶化（见@ref(prop-la-cond-ata)）。

## 特征值、特征向量与谱定理 {#sec-la-eigenvalues}

### 特征值、对角化与相似不变量

一般线性变换对空间中的向量既施加旋转又施加伸缩，但某些特殊方向在变换下保持所在直线不变，仅发生纯标量缩放——这正是特征分析所捕捉的本质几何结构。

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

须注意一般方阵的秩未必等于非零特征值的个数（例如非零幂零矩阵特征值全为 $0$，但秩大于 $0$）；只有对可对角化矩阵（尤其是实对称与正规矩阵），二者才必然相等。

若 $n$ 阶方阵 $\mathbf{A}$ 具有 $n$ 个线性无关的特征向量 $\mathbf{v}_1, \dots, \mathbf{v}_n$（等价于每个特征值均满足 $m_g\left(\lambda\right) = m_a\left(\lambda\right)$），将它们排成可逆矩阵 $\mathbf{P} = \left[\mathbf{v}_1, \dots, \mathbf{v}_n\right]$ 并令 $\boldsymbol{\Lambda} = \diag\left(\lambda_1, \dots, \lambda_n\right)$，则 $\mathbf{A}\mathbf{P} = \mathbf{P}\boldsymbol{\Lambda}$ 给出特征分解（对角化）

$$
\mathbf{A} = \mathbf{P} \boldsymbol{\Lambda} \mathbf{P}^{-1}.
$$ {#eq-la-diag}

对角化将矩阵高次幂瞬间简化为 $\mathbf{A}^k = \mathbf{P} \boldsymbol{\Lambda}^k \mathbf{P}^{-1}$，从而彻底解耦线性离散动力系统 $\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k$ 与连续微分方程 $\frac{\mathrm{d} \mathbf{x}}{\mathrm{d} t} = \mathbf{A}\mathbf{x}$。无需展开特征多项式，几类常见特殊矩阵的特征值即可直接由几何直觉读出：投影矩阵（$\mathbf{P}^2 = \mathbf{P}$）的特征值只能为 $0$ 或 $1$；实正交/复酉矩阵保持向量长度不变，故全部特征值落在复平面单位圆上（$\left\lvert \lambda_i \right\rvert = 1$）；反对称矩阵（$\mathbf{A}^{\mathsf{T}} = -\mathbf{A}$）的特征值全为纯虚数或零；秩一矩阵 $\mathbf{u}\mathbf{v}^{\mathsf{T}}$ 恰有一个特征值 $\lambda_1 = \mathbf{v}^{\mathsf{T}}\mathbf{u}$（对应特征向量 $\mathbf{u}$）以及 $n - 1$ 个零特征值。

::: example {#exa-la-eigen-dynamics title="特征值在差分方程、微分方程组与马尔可夫稳态中的应用"}
对角化是求解线性演化系统的统一引擎，以下三类 MIT 18.06 经典模型直观展示了特征值如何主宰长期动力学行为[@strang-la]：

1. **差分方程与斐波那契数列**：将递推关系 $F_{k+2} = F_{k+1} + F_k$（$F_0 = 0, F_1 = 1$）写成向量形式 $\mathbf{u}_{k+1} = \mathbf{A}\mathbf{u}_k$，其中

$$
\mathbf{u}_k = \begin{bmatrix} F_{k+1} \\ F_k \end{bmatrix},
\qquad
\mathbf{A} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}.
$$ {numbered=false}

   由 $\tr\left(\mathbf{A}\right) = 1$ 与 $\det\left(\mathbf{A}\right) = -1$ 立得特征值 $\lambda_1 = \frac{1 + \sqrt{5}}{2} \approx 1.618$（黄金分割比）与 $\lambda_2 = \frac{1 - \sqrt{5}}{2} \approx -0.618$，对应特征向量 $\mathbf{x}_i = \left(\lambda_i, 1\right)^{\mathsf{T}}$。将初值 $\mathbf{u}_0 = \left(1, 0\right)^{\mathsf{T}} = c_1 \mathbf{x}_1 + c_2 \mathbf{x}_2$ 展开（$c_1 = -c_2 = 1 / \sqrt{5}$），立得封闭解 $F_k = \frac{1}{\sqrt{5}}\left(\lambda_1^k - \lambda_2^k\right)$。由于 $\left\lvert \lambda_2 \right\rvert < 1$，长期增长完全由主导特征值 $\lambda_1$ 控制；一般地，对可对角化矩阵，离散系统 $\mathbf{u}_k = \mathbf{A}^k \mathbf{u}_0$ 渐近衰减至零当且仅当谱半径 $\rho\left(\mathbf{A}\right) = \max_i \left\lvert \lambda_i \right\rvert < 1$。
2. **一阶线性常微分方程组与稳定性**：对耦合系统 $\frac{\mathrm{d}\mathbf{u}}{\mathrm{d}t} = \mathbf{A}\mathbf{u}$，作特征基坐标替换 $\mathbf{u} = \mathbf{P}\mathbf{v}$ 将其解耦为 $n$ 个独立标量方程 $\frac{\mathrm{d}v_i}{\mathrm{d}t} = \lambda_i v_i$，解得

$$
\mathbf{u}\left(t\right) = \mathrm{e}^{\mathbf{A}t}\mathbf{u}\left(0\right) = \mathbf{P}\mathrm{e}^{\boldsymbol{\Lambda} t}\mathbf{P}^{-1}\mathbf{u}\left(0\right) = \sum_{i=1}^n c_i \mathrm{e}^{\lambda_i t}\mathbf{v}_i.
$$ {numbered=false}

   因 $\left\lvert \mathrm{e}^{\left(a + b\mathrm{i}\right)t} \right\rvert = \mathrm{e}^{at}$，连续系统渐近衰减至零当且仅当全部特征值实部严格为负（$\operatorname{Re}\left(\lambda_i\right) < 0$）；若恰有一个 $\lambda_1 = 0$ 且其余 $\operatorname{Re}\left(\lambda_i\right) < 0$，则解收敛至非零稳态 $c_1 \mathbf{v}_1$；若存在 $\operatorname{Re}\left(\lambda_i\right) > 0$，则解指数发散。特别地，二阶系统稳定当且仅当 $\tr\left(\mathbf{A}\right) < 0$ 且 $\det\left(\mathbf{A}\right) > 0$。
3. **马尔可夫矩阵（列随机矩阵）与稳态分布**：若方阵 $\mathbf{A}$ 所有元素非负且每列之和为 $1$（$\mathbf{1}^{\mathsf{T}}\mathbf{A} = \mathbf{1}^{\mathsf{T}}$），则矩阵 $\mathbf{A} - \mathbf{I}$ 每列之和为零，故 $\mathbf{1}^{\mathsf{T}}\left(\mathbf{A} - \mathbf{I}\right) = \mathbf{0}^{\mathsf{T}}$，必有 $\lambda_1 = 1$ 为特征值；且其余特征值均满足 $\left\lvert \lambda_i \right\rvert \leq 1$。当 $\mathbf{A}$ 元素严格为正时，$\left\lvert \lambda_i \right\rvert < 1$（$i \geq 2$），从而任意概率初值 $\mathbf{u}_0$ 经迭代 $\mathbf{u}_k = \mathbf{A}^k \mathbf{u}_0$ 保持总量 $\mathbf{1}^{\mathsf{T}}\mathbf{u}_k = 1$ 不变，并在 $k \to \infty$ 时收敛至对应于 $\lambda_1 = 1$ 的唯一稳态分布 $\mathbf{u}_\infty = c_1 \mathbf{v}_1$。
:::

将上述各类实方阵的特征值在复平面 $\CC$ 中的分布几何汇于一图，便得到 Kenji Hiranabe 绘制的「特征值分布图」（@ref(fig-la-map-of-eigenvalues)）[@hiranabe-art-la]：零矩阵与幂零矩阵收缩于原点、实对称阵落于实轴、正定阵落于正实半轴、反对称阵落于虚轴、正交阵落于单位圆周、马尔可夫阵落于单位闭圆盘且必含 $\lambda = 1$、投影阵仅取 $\left\{0, 1\right\}$，一图即可建立对十二类核心方阵谱位置的直觉锚点。

![十二类常见实方阵的特征值在复平面上的几何分布图（引自 Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu，CC BY-NC 4.0）](../assets/figures/la_map_of_eigenvalues.png) {#fig-la-map-of-eigenvalues caption="十二类常见实方阵的特征值在复平面上的几何分布图（图源：Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu）"}

与矩阵变换相联系，矩阵空间上存在四种经典等价关系（参见@ref(math-foundations::def-sets-equiv-relation)），它们所保持的不变量归纳于@ref(tab-la-matrix-relations)。

::: table {#tab-la-matrix-relations caption="矩阵的相似、合同、等价与正交相似关系对比（$\\mathbf{P}, \\mathbf{Q}$ 可逆，正交相似中 $\\mathbf{Q}^{\\mathsf{T}} \\mathbf{Q} = \\mathbf{I}$）"}
| **等价关系** | **变换形式** | **主要保持的不变量** |
| --- | --- | --- |
| 相似（Similarity） | $\mathbf{B} = \mathbf{P}^{-1} \mathbf{A} \mathbf{P}$ | 特征多项式、特征值、迹、行列式、秩 |
| 合同（Congruence） | $\mathbf{B} = \mathbf{P}^{\mathsf{T}} \mathbf{A} \mathbf{P}$ | 秩；实对称情形下保持正负零惯性指数 |
| 等价（Equivalence） | $\mathbf{B} = \mathbf{P} \mathbf{A} \mathbf{Q}$ | 秩（矩形矩阵亦适用） |
| 正交相似（Orthogonal Similarity） | $\mathbf{B} = \mathbf{Q}^{\mathsf{T}} \mathbf{A} \mathbf{Q}$ | 特征值、奇异值、对称性与欧氏几何结构 |
:::

在 Sheldon Axler 倡导的「无行列式」算子视角下，刻画特征值存在性、对角化条件与算子结构的核心代数工具并非特征多项式，而是**不变子空间**与**极小多项式**[@axler-ladw]。设 $T \colon V \to V$ 为有限维线性算子，若子空间 $U \subseteq V$ 满足 $T\left(U\right) \subseteq U$，称 $U$ 为 $T$-不变子空间（例如 $\ker\left(T\right)$、$\im\left(T\right)$ 与所有特征空间 $E_\lambda$ 均为不变子空间；一维不变子空间恰好由特征向量张成）。

::: theorem {#thm-la-minimal-poly title="极小多项式、无行列式特征值存在性与对角化判据"}
设 $V$ 为 $n$ 维向量空间（$n \geq 1$），$T \colon V \to V$ 为线性算子。则存在唯一的首一（最高次项系数为 $1$）非零多项式 $m_T\left(z\right)$，其次数最小（且 $\deg\left(m_T\right) \leq n$）并满足 $m_T\left(T\right) = 0$，称为 $T$ 的**极小多项式（Minimal Polynomial）**。它具有以下四条核心性质：

1. **特征值与零点完全一致**：标量 $\lambda \in \FF$ 是 $T$ 的特征值，当且仅当 $m_T\left(\lambda\right) = 0$；
2. **无行列式特征值存在性**：当 $\FF = \CC$ 时，任取非零向量 $\mathbf{v} \in V$，由向量组 $\mathbf{v}, T\mathbf{v}, \dots, T^n\mathbf{v}$ 线性相关必存在非零多项式使 $p\left(T\right)\mathbf{v} = \mathbf{0}$；将 $\displaystyle p\left(z\right) = c\prod_{k=1}^d \left(z - \lambda_k\right)$ 在 $\CC$ 上分解，必有某个因子 $T - \lambda_k I$ 非单射，从而**不依赖行列式**即证任意有限维复算子必有特征值。当 $\FF = \RR$ 且 $\dim\left(V\right)$ 为奇数时，由实系数极小多项式的因式分解必含一次实因子，推知奇数维实向量空间上的线性算子必有实特征值；
3. **整除刻画**：对任意多项式 $q\left(z\right)$，$q\left(T\right) = 0$ 当且仅当 $m_T\left(z\right)$ 整除 $q\left(z\right)$（特别地，极小多项式整除特征多项式 $p_T\left(z\right)$）；
4. **对角化充要条件**：算子 $T$ 可对角化，当且仅当其极小多项式在域 $\FF$ 上可分解为**两两互异的一次因式之积**：$m_T\left(z\right) = \left(z - \lambda_1\right)\left(z - \lambda_2\right)\cdots\left(z - \lambda_m\right)$（$\lambda_i$ 互不相同）。
:::

当两个线性算子满足交换律时，它们的谱结构之间亦呈现高度协同。

::: proposition {#prop-la-commuting-ops title="可交换算子的同时上三角化与同时对角化"}
设 $S, T \colon V \to V$ 为有限维向量空间上的线性算子。若 $S T = T S$，则 $S$ 的每个特征空间 $E\left(\lambda, S\right)$ 均为 $T$-不变子空间，并由此推出两条重要结论[@axler-ladw]：

1. **同时对角化充要条件**：设 $S$ 与 $T$ 各自可对角化，则 $S$ 与 $T$ 可交换（$ST = TS$）当且仅当二者可**同时对角化**（即存在同一组由公共特征向量构成的基将 $S$ 与 $T$ 同时化为对角矩阵）；
2. **复数域同时上三角化**：当 $\FF = \CC$ 时，任意一对可交换算子 $S, T$ 存在公共特征向量，且存在同一组基使二者同时表示为上三角矩阵（进而 $S + T$ 的特征值与 $ST$ 的特征值分别是 $S, T$ 特征值的对应和与积）。
:::

### 实对称矩阵的谱定理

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

  假设结论对所有 $\left(n - 1\right)$ 阶实对称矩阵成立。给定 $n$ 阶实对称矩阵 $\mathbf{A}$，由代数基本定理，$\mathbf{A}$ 的特征多项式在 $\CC$ 上至少有一个根 $\lambda_1$；再由@ref(lem-la-sym-real-orth)，必有 $\lambda_1 \in \RR$ 且存在实单位特征向量 $\mathbf{q}_1 \in \RR^n$ 满足 $\mathbf{A}\mathbf{q}_1 = \lambda_1 \mathbf{q}_1$ 与 $\left\lVert \mathbf{q}_1 \right\rVert_2 = 1$。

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

  两端左乘 $\mathbf{Q}$、右乘 $\mathbf{Q}^{\mathsf{T}}$ 即得 $\mathbf{A} = \mathbf{Q} \boldsymbol{\Lambda} \mathbf{Q}^{\mathsf{T}}$，按外积展开即为@ref(eq-la-spectral)。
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

::: proposition {#prop-la-normal-positive title="正规算子与正算子的等价刻画"}
设 $T$ 为有限维内积空间 $V$ 上的线性算子，$T^*$ 为其伴随算子（@ref(prop-la-adjoint-props)）：

1. **正规算子（Normal Operator，$T T^* = T^* T$）**：以下三条等价：（a）$T$ 为正规算子；（b）对一切 $\mathbf{v} \in V$ 成立 $\left\lVert T\mathbf{v} \right\rVert = \left\lVert T^*\mathbf{v} \right\rVert$（由此立得 $T\mathbf{v} = \lambda\mathbf{v} \iff T^*\mathbf{v} = \overline{\lambda}\mathbf{v}$ 且不同特征值的特征向量正交）；（c）复数域上 $T$ 的实部 $\frac{1}{2}\left(T + T^*\right)$ 与虚部 $\frac{1}{2\mathrm{i}}\left(T - T^*\right)$（均为自伴算子）满足交换律；
2. **正算子（Positive Operator）**：若 $T$ 自伴且对一切 $\mathbf{v} \in V$ 满足 $\left\langle T\mathbf{v}, \mathbf{v} \right\rangle \geq 0$（对应矩阵半正定），则以下三条等价：（a）$T$ 为正算子；（b）$T$ 存在**唯一的正平方根** $\sqrt{T}$（即唯一正算子 $R$ 使 $R^2 = T$）；（c）存在线性算子 $S$ 使 $T = S^* S$。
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
下面借助第四章的舒尔三角化定理（@ref(thm-la-schur)）给出一个简洁且完全无瑕的证明（若仅针对可对角化矩阵，直接将 $\mathbf{A} = \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}^{-1}$ 代入立得 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{P}\,p_{\mathbf{A}}\left(\boldsymbol{\Lambda}\right)\,\mathbf{P}^{-1} = \mathbf{0}$）。由舒尔定理，存在酉矩阵 $\mathbf{Q}$ 使 $\mathbf{A} = \mathbf{Q} \mathbf{T} \mathbf{Q}^{\mathrm{H}}$，其中 $\mathbf{T}$ 为上三角矩阵，其主对角线元素恰好是 $\mathbf{A}$ 的全部特征值 $\lambda_1, \dots, \lambda_n$，从而 $\displaystyle p_{\mathbf{A}}\left(\lambda\right) = \prod_{i=1}^n \left(\lambda - \lambda_i\right)$ 且 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{Q}\,p_{\mathbf{A}}\left(\mathbf{T}\right)\,\mathbf{Q}^{\mathrm{H}}$。只需证明上三角矩阵满足 $\displaystyle \prod_{i=1}^n \left(\mathbf{T} - \lambda_i \mathbf{I}\right) = \mathbf{0}$。

  记矩阵 $\mathbf{T}_k = \mathbf{T} - \lambda_k \mathbf{I}$，可见 $\mathbf{T}_k$ 为上三角矩阵且其第 $\left(k, k\right)$ 元素为 $0$。对 $k = 1, \dots, n$ 依次检验乘积 $\mathbf{M}_k = \left(\mathbf{T} - \lambda_1 \mathbf{I}\right)\left(\mathbf{T} - \lambda_2 \mathbf{I}\right)\cdots\left(\mathbf{T} - \lambda_k \mathbf{I}\right)$ 的前 $k$ 列：当 $k = 1$ 时，$\mathbf{M}_1 = \mathbf{T} - \lambda_1 \mathbf{I}$ 的第 $1$ 列全为零；假设 $\mathbf{M}_{k-1}$ 的前 $k - 1$ 列全为零，而 $\mathbf{T} - \lambda_k \mathbf{I}$ 的第 $k$ 列仅在前 $k - 1$ 行可能有非零元素（其第 $k$ 行及以下全为零），故矩阵乘积 $\mathbf{M}_k = \mathbf{M}_{k-1}\left(\mathbf{T} - \lambda_k \mathbf{I}\right)$ 的第 $k$ 列是 $\mathbf{M}_{k-1}$ 前 $k - 1$ 列的线性组合，必为零向量，且前 $k - 1$ 列仍保持全零。归纳至 $k = n$ 即得 $p_{\mathbf{A}}\left(\mathbf{T}\right) = \mathbf{M}_n = \mathbf{0}$，从而 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{0}$。
:::

凯莱–哈密顿定理表明，任意 $n$ 阶矩阵的高次幂 $\mathbf{A}^m$（$m \geq n$）均可递归降阶为 $\mathbf{I}, \mathbf{A}, \dots, \mathbf{A}^{n-1}$ 的线性组合；若 $\mathbf{A}$ 可逆（即 $c_0 = \left(-1\right)^n \det\left(\mathbf{A}\right) \neq 0$），@ref(eq-la-cayley-hamilton)还可将逆矩阵表为 $\mathbf{A}$ 的 $\left(n - 1\right)$ 次多项式。
