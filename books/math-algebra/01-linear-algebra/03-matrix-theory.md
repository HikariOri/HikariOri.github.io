---
id: ch-la-matrix-theory
title: 秩、四大基本子空间与行列式
---

# 秩、四大基本子空间与行列式

消元留下几个主元？输入中哪些变化会被完全抹去？读数必须满足什么条件？这三个问题可以用同一张系数表来回答 [@strang-la; @horn-johnson-matrix]。

## 初等行变换的不变量 {#sec-la-rank-det}

### 矩阵的秩与四大基本子空间

给定 $\mathbf A\in\RR^{m\times n}$，它的列在输出空间 $\RR^m$ 中张成**列空间**（column space），它的行转置后在输入空间 $\RR^n$ 中张成**行空间**（row space）。矩阵的**秩**是列空间的维数。对实向量，下面用正交表示点积为零，$W^\perp$ 表示与 $W$ 中每个向量都正交的向量组成的空间。

::: example {#ex-la-pivots-original title="原矩阵的主元列与列空间"}
对 @ref(eq-la-running-matrix) 做行变换。

$$
\begin{bmatrix}1&2\\2&4\end{bmatrix}
\longrightarrow
\begin{bmatrix}1&2\\0&0\end{bmatrix}.
$$ {numbered=false}

第二列始终是第一列的两倍，主元只有一个。但原矩阵的输出沿 $\left(1,2\right)^{\mathsf T}$，化简后却沿 $\left(1,0\right)^{\mathsf T}$。消元保留列之间的依赖关系，却可能改变列空间本身。
:::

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
将 $\mathbf{A}$ 视作线性映射 $T_{\mathbf{A}} \colon \RR^n \to \RR^m$，$T_{\mathbf{A}}\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x}$，则 $\im\left(T_{\mathbf{A}}\right) = \operatorname{Col}\left(\mathbf{A}\right)$ 且 $\ker\left(T_{\mathbf{A}}\right) = \ker\left(\mathbf{A}\right)$。直接应用 @ref(thm-la-rank-nullity-map) 即得秩–零度等@ref(eq-la-rank-nullity)，从而 $\dim\left(\ker\left(\mathbf{A}\right)\right) = n - r$。将同样论证施于 $\mathbf{A}^{\mathsf{T}} \colon \RR^m \to \RR^n$ 并结合 $\rank\left(\mathbf{A}^{\mathsf{T}}\right) = r$，立得 $\dim\left(\ker\left(\mathbf{A}^{\mathsf{T}}\right)\right) = m - r$。

下证正交补关系 @ref(eq-la-four-subspaces-1)。向量 $\mathbf{x} \in \ker\left(\mathbf{A}\right)$ 当且仅当 $\mathbf{A}\mathbf{x} = \mathbf{0}$，亦即 $\mathbf{A}$ 的每一行与 $\mathbf{x}$ 的点积均为零；由此 $\mathbf{x}$ 与行向量的一切线性组合正交，即 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)^\perp$。上述推导步步可逆，故 $\ker\left(\mathbf{A}\right) = \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)^\perp$。结合 @ref(thm-la-projection) 的正交直和分解即得 $\RR^n = \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \oplus \ker\left(\mathbf{A}\right)$。以 $\mathbf{A}^{\mathsf{T}}$ 替换 $\mathbf{A}$ 即证@ref(eq-la-four-subspaces-2)。

最后，考察限制映射 $\left.T_{\mathbf{A}}\right\rvert_{\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)} \colon \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \to \operatorname{Col}\left(\mathbf{A}\right)$。若 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 满足 $\mathbf{A}\mathbf{x} = \mathbf{0}$，则 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \cap \ker\left(\mathbf{A}\right) = \left\{\mathbf{0}\right\}$，故该限制映射为单射；又因两子空间维数均为 $r$，由秩–零度定理知它必为满射，因而是线性同构。
:::

在实际计算中，通过初等行变换将 $\mathbf{A}$ 化简为行最简形（Reduced Row Echelon Form, RREF）$\mathbf{R}$，便可一次性显式读出四大基本子空间的全部基向量。

::: proposition {#prop-la-rref-four-subspaces title="由行最简形显式构造四大基本子空间基"}
设 $\mathbf{A} \in \RR^{m \times n}$ 的秩为 $r$。经初等行变换（记总变换矩阵为可逆阵 $\mathbf{E} \in \RR^{m \times m}$，即 $\mathbf{E}\mathbf{A} = \mathbf{R}$）化为行最简形 $\mathbf{R}$；若按列置换将 $r$ 个主元列置于 $n - r$ 个自由列之前，记相应置换矩阵为 $P$，则 $\mathbf{R}P$ 呈分块结构

$$
\mathbf{R}P = \begin{bmatrix}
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

1. **列空间 $\operatorname{Col}\left(\mathbf{A}\right)$**：取原矩阵 $\mathbf{A}$ 的 $r$ 个主元列（须注意初等行变换可能改变列空间，不可用 $\mathbf{R}$ 的列替代）；
2. **行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$**：取未置换列的 $\mathbf{R}$ 的前 $r$ 个非零行（初等行变换仅做行的线性组合，行空间保持不变）；
3. **零空间 $\ker\left(\mathbf{A}\right)$**：取恢复原变量次序后的矩阵 $P\mathbf{N}$ 的 $n - r$ 个列（称为特解，依次令单个自由变量为 $1$、其余自由变量为 $0$ 回代主变量即得，验证满足 $\mathbf{R}\mathbf{N} = \mathbf{0}$）；
4. **左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$**：对增广矩阵执行高斯–若尔当消元 $\left[\mathbf{A} \mid \mathbf{I}_m\right] \to \left[\mathbf{R} \mid \mathbf{E}\right]$，因 $\mathbf{E}\mathbf{A} = \mathbf{R}$ 的最后 $m - r$ 行为零行，$\mathbf{E}$ 的最后 $m - r$ 行恰满足 $\mathbf{y}^{\mathsf{T}} \mathbf{A} = \mathbf{0}^{\mathsf{T}}$，构成 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$ 的一组基。
:::

::: proof
左乘可逆矩阵 $E$ 保持行空间及各列间的线性关系。因此非零阶梯行构成行空间的一组基，原矩阵中对应主元的列构成列空间的一组基。按分块后的变量顺序，齐次方程为 $x_1=-Fx_2$。令自由变量向量 $x_2$ 依次取标准基即得 $N$ 的各列，它们线性无关且张成全部解。最后，$E$ 的末 $m-r$ 行与 $A$ 相乘为零，且彼此线性无关。由秩与零度定理，这些行的转置构成左零空间的一组基。
:::

若为了分块而重新排列了列，求得的零空间向量也按新变量顺序排列。写回原方程之前，须把各分量放回原位置。

## 从一组读数算出四个空间 {#sec-la-four-worked}

::: example {#ex-la-four-readings title="输入分两种方向，输出也分两种方向"}
仍取 $\mathbf A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$。从原矩阵选第一列，从行最简形选第一行。再分别解 $\mathbf A\mathbf x=\mathbf0$ 和 $\mathbf A^{\mathsf T}\mathbf y=\mathbf0$。下表用一对数简记列向量。

| 所在空间 | 子空间 | 一组基中的唯一向量 | 含义 |
| --- | --- | --- | --- |
| 输入 | 行空间 | $\left(1,2\right)$ | 沿这个方向移动会改变读数 |
| 输入 | 零空间 | $\left(-2,1\right)$ | 沿这个方向移动，读数不变 |
| 输出 | 列空间 | $\left(1,2\right)$ | 可实现的读数 |
| 输出 | 左零空间 | $\left(-2,1\right)$ | 用它检验读数是否相容 |

最后一行给出的检验是 $-2b_1+b_2=0$，就是消元得到的条件。这里行空间与列空间的基恰巧相同，因为 $\mathbf A$ 对称。一般矩阵的输入、输出甚至可以具有不同维数。
:::

::: example {#ex-la-four-rectangular title="矩形矩阵的左右零空间"}
将第三列取为前两列之和，得到

$$
\mathbf B=\begin{bmatrix}1&2&3\\2&4&6\end{bmatrix}.
$$ {numbered=false}

列空间与左零空间没有改变。行空间由 $\left(1,2,3\right)^{\mathsf T}$ 张成。令第二、三个变量分别自由取值，零空间的一组基为 $\left(-2,1,0\right)^{\mathsf T}$ 与 $\left(-3,0,1\right)^{\mathsf T}$。输入空间的维数分成 $1+2$，输出空间的维数分成 $1+1$。
:::

四大基本子空间不仅是抽象代数概念，在物理网络与图论中各自对应清晰的守恒律与拓扑结构。

::: example {#exa-la-graph-incidence title="有向图关联矩阵、基尔霍夫定律与欧拉公式"}
考察包含 $n$ 个节点与 $m$ 条有向边的连通电路网络（图），定义 $m \times n$ 关联矩阵（Incidence Matrix）$\mathbf{A}$：若第 $e$ 条边从节点 $u$ 指向节点 $v$，则第 $e$ 行在第 $u$ 列取 $-1$、第 $v$ 列取 $+1$、其余为 $0$[@strang-la]。设节点电势向量为 $\mathbf{x} \in \RR^n$、支路电流向量为 $\mathbf{y} \in \RR^m$，四大基本子空间便获得鲜明的物理与图论释义：

1. **零空间 $\ker\left(\mathbf{A}\right)$ 与电势差**：$\mathbf{e} = \mathbf{A}\mathbf{x}$ 的第 $e$ 分量为 $x_v - x_u$（边上的电势差）。由于每行元素之和为零，$\mathbf{A}\mathbf{x} = \mathbf{0}$ 要求连通图中所有节点电势相等，故 $\ker\left(\mathbf{A}\right) = \Span\left(\mathbf{1}\right)$（维数为 $1$，物理上对应接地参考电势的平移自由度），由此立得 $\rank\left(\mathbf{A}\right) = n - 1$（一般有 $c$ 个连通分量时 $\rank\left(\mathbf{A}\right) = n - c$）。
2. **行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 与生成树**。选出的行线性相关，当且仅当对应的边忽略方向后包含环路。沿环路走一周，顺着边的方向取正号，逆着取负号，关联矩阵的这些行相加就得到零向量。反过来，无环的边集只要非空就有叶节点。看这个节点对应的列，唯一相连的那条边在线性关系中的系数只能为零。逐条删去这样的边，就证明了这些行线性无关。因此，从原矩阵的行中选出一组基，恰好对应一棵有 $n-1$ 条边的**生成树**（spanning tree）。
3. **列空间 $\operatorname{Col}\left(\mathbf A\right)$ 与基尔霍夫电压定律**。沿环路按上述符号相加，电势差的和为零。反过来，若每个环路上的电势差之和都为零，就可以从接地点出发，沿任意路径累加电势差来确定各点电势。不同路径给出的结果相同，因此这组电势差属于列空间。
4. **左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$、基尔霍夫电流定律与欧拉公式**：方程 $\mathbf{A}^{\mathsf{T}} \mathbf{y} = \mathbf{0}$ 在每个节点处给出「流入电流之和等于流出电流之和」，即**基尔霍夫电流定律（KCL）**。其基向量对应网络中的独立环路电流，维数为 $m - r = m - \left(n - 1\right)$。若连通图在平面上无交叉地画出，每个有界面的定向边界给出一个独立环路向量，它们构成环路空间的一组基。计入外部面后，面数 $F$ 比环路空间维数多一，得到欧拉公式。

$$
n-m+F=n-m+\left(m-n+2\right)=2.
$$ {numbered=false}

**加权图拉普拉斯方程**：将电势差关系 $\mathbf{e} = \mathbf{A}\mathbf{x}$、欧姆定律 $\mathbf{y} = \mathbf{C}\mathbf{e}$（$\mathbf{C} = \diag\left(c_1, \dots, c_m\right) \succ \mathbf{0}$ 为各边电导）与带外部电流源 $\mathbf{f}$ 的平衡方程 $\mathbf{A}^{\mathsf{T}} \mathbf{y} = \mathbf{f}$ 联立，便得到应用数学的核心对称半正定方程——**加权图拉普拉斯系统**：

$$
\mathbf{A}^{\mathsf{T}} \mathbf{C} \mathbf{A} \mathbf{x} = \mathbf{f}.
$$ {#eq-la-graph-laplacian}

原方程要求所有外部电流的代数和为零。固定一个节点的电势为零，删去对应的行、列和右端分量，剩余系数矩阵为对称正定矩阵，因此其余电势唯一确定。
:::

## 方程组的解与秩判据 {#sec-la-linear-systems}

### 解的结构与消元法

线性方程组 $\mathbf{A}\mathbf{x} = \mathbf{b}$（$\mathbf{A} \in \RR^{m \times n}$，$\mathbf{b} \in \RR^m$）在向量视角下询问：$\mathbf{b}$ 是否属于列空间 $\operatorname{Col}\left(\mathbf{A}\right)$？若存在特解 $\mathbf{x}_p$ 满足 $\mathbf{A}\mathbf{x}_p = \mathbf{b}$，则任意解 $\mathbf{x}$ 满足 $\mathbf{A}\left(\mathbf{x} - \mathbf{x}_p\right) = \mathbf{0}$，故通解构成以零空间为方向空间的仿射集 $\mathbf{x} = \mathbf{x}_p + \ker\left(\mathbf{A}\right)$。记增广矩阵为 $\left[\mathbf{A} \mid \mathbf{b}\right]$，则 Rouché–Capelli 判定准则如下：

- 若 $\rank\left(\mathbf{A}\right) < \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right)$，则 $\mathbf{b} \notin \operatorname{Col}\left(\mathbf{A}\right)$，方程组无解；
- 若 $\rank\left(\mathbf{A}\right) = \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right) = n$，则零空间平凡，方程组有唯一解；
- 若 $\rank\left(\mathbf{A}\right) = \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right) = r < n$，则方程组有无穷多解，解空间维数（自由变量个数）为 $n - r$。

结合行最简形（@ref(prop-la-rref-four-subspaces)），对增广矩阵执行行化简 $\left[\mathbf{A} \mid \mathbf{b}\right] \to \left[\mathbf{R} \mid \mathbf{d}\right]$：方程组有解当且仅当 $\mathbf{R}$ 的所有零行对应的右端分量 $d_{r+1}, \dots, d_m$ 全为零；此时将全部自由变量置零，直接由前 $r$ 个主元行读出特解 $\mathbf{x}_p$，再叠加上零空间矩阵 $\mathbf{N}$ 各列的任意线性组合 $\mathbf{x}_n = \mathbf{N}\mathbf{c}$，即得完整通解 $\mathbf{x} = \mathbf{x}_p + \mathbf{x}_n$。按矩阵的秩 $r$ 与行列尺寸 $m, n$ 的关系，一切线性方程组可归为四种典型结构，归纳于 @ref(tab-la-rank-cases)[@strang-la]。

::: table {#tab-la-rank-cases caption="线性方程组 $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ 按秩划分的四类典型情形"}
| **秩与尺寸关系** | **行最简形 $\mathbf{R}$（列重排后）** | **$\mathbf{A}\mathbf{x} = \mathbf{b}$ 解的个数** | **典型场景** |
| --- | --- | --- | --- |
| 满秩方阵（$r = m = n$） | $\mathbf{I}_n$ | 恒有唯一解（$1$ 个） | 可逆方阵线性系统 |
| 满列秩（$r = n < m$） | $\left[\begin{smallmatrix}\mathbf{I}_n \\ \mathbf{0}\end{smallmatrix}\right]$ | $0$ 个或 $1$ 个 | 超定系统与最小二乘拟合 |
| 满行秩（$r = m < n$） | $\left[\mathbf{I}_m \; \mathbf{F}\right]$ | 恒有无穷多解（$\infty$ 个） | 欠定系统与最小范数解 |
| 一般秩亏（$r < m$ 且 $r < n$） | $\left[\begin{smallmatrix}\mathbf{I}_r & \mathbf{F} \\ \mathbf{0} & \mathbf{0}\end{smallmatrix}\right]$ | $0$ 个或无穷多解 | 奇异/低秩系统与广义逆求解 |
:::

@ref(sec-la-pivots) 给出了逐列消元的方法。若系统无解，下一章将用 @ref(thm-la-ols) 寻找离给定读数最近的输出。

## 行列式与可逆性 {#sec-la-determinants}

::: example {#ex-la-det-area title="单位正方形的像与面积"}
二维矩阵把两个标准基向量送到它的两列。列向量张成的平行四边形的有向面积是 $a_{11}a_{22}-a_{12}a_{21}$。

开篇第一个系统给出 $1\cdot3-2\cdot2=-1$，面积仍为 $1$，方向翻转。把右下角的 $3$ 改为 $4$，结果变成 $0$。此时两列共线，整个正方形的像都落到一条线上。
:::

::: definition {#def-la-det title="行列式"}
设 $\mathbf{A} = \left(a_{ij}\right) \in \FF^{n \times n}$ 为 $n$ 阶方阵，$S_n$ 为 $\left\{1, 2, \dots, n\right\}$ 上的全体置换构成的对称群，其行列式（Determinant）定义为莱布尼茨展开式

$$
\det\left(\mathbf{A}\right) = \sum_{\sigma \in S_n} \operatorname{sgn}\left(\sigma\right) \prod_{i=1}^n a_{i, \sigma\left(i\right)},
$$ {#eq-la-det}

其中 $\operatorname{sgn}\left(\sigma\right) \in \left\{+1, -1\right\}$ 为置换 $\sigma$ 的奇偶符号（偶置换取 $+1$，奇置换取 $-1$）。
:::

对二阶矩阵 $\mathbf{A}$（行向量为 $\left(a, b\right)$ 与 $\left(c, d\right)$）， @ref(eq-la-det) 退化为熟悉的 $\det\left(\mathbf{A}\right) = ad - bc$。几何上，实方阵的行列式刻画了线性变换 $\mathbf{x} \mapsto \mathbf{A}\mathbf{x}$ 对 $n$ 维有向体积的缩放倍率：$\left\lvert \det\left(\mathbf{A}\right) \right\rvert$ 是单位超立方体经变换后所得平行多面体的体积，$\det\left(\mathbf{A}\right)$ 的符号指示变换是否保持空间定向；当 $\det\left(\mathbf{A}\right) = 0$ 时，体积被压缩为零，对应变换不可逆。在公理化视角下，行列式的全部代数性质仅由三条定义公理唯一决定[@strang-la]。

::: proposition {#prop-la-det-axioms title="行列式的三条定义公理与导出性质"}
映射 $\det \colon \FF^{n \times n} \to \FF$ 由以下三条基本公理唯一刻画：

1. **规范化**：$\det\left(\mathbf{I}_n\right) = 1$；
2. **交替性（alternating property）**：若有两行相同，行列式为零。此表述在特征为 $2$ 的域上也适用；
3. **逐行多重线性**：固定其余 $n - 1$ 行时，行列式关于单个行向量呈线性（注意一般 $\det\left(\mathbf{A} + \mathbf{B}\right) \neq \det\left(\mathbf{A}\right) + \det\left(\mathbf{B}\right)$，而是按单行拆分，且数乘整阵满足 $\det\left(c\mathbf{A}\right) = c^n \det\left(\mathbf{A}\right)$）。

仅从上述三条公理即可逻辑推出全部常用性质：存在两行相等或全零行时行列式为零；将某行倍数加到另一行不改变行列式（因此上/下三角阵的行列式等于主对角元之积，一般方阵行列式等于无行交换消元主元之积乘以行交换奇偶符号）；奇异当且仅当 $\det\left(\mathbf{A}\right) = 0$；乘积律 $\det\left(\mathbf{A}\mathbf{B}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{B}\right)$；倒数律 $\det\left(\mathbf{A}^{-1}\right) = 1 / \det\left(\mathbf{A}\right)$；以及转置不变性 $\det\left(\mathbf{A}^{\mathsf{T}}\right) = \det\left(\mathbf{A}\right)$（将 $\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}$ 转置并逐项取行列式即证）。
:::

::: proof
将各行按标准基展开。由多重线性，行列式是各行坐标乘积的线性组合。由交替性，含重复基向量的项为零。把两行同时取为 $u+v$ 再展开，得交换两行变号。因此仅排列项保留，系数由规范化确定为排列的符号。这给出唯一的莱布尼茨公式，反过来该公式也满足三条公理。将排列换成逆排列即得转置不变性。

由多重线性与交替性，倍加行不改变行列式。经换行和倍加行化为上三角形，排列展开仅需保留对角项，故行列式等于对角元之积乘以换行符号。出现零行当且仅当矩阵奇异。固定 $B$，映射 $A\mapsto\det\left(AB\right)$ 关于 $A$ 的各行交替且多重线性，在单位矩阵处取值 $\det B$。由同一展开得到乘积律，再取 $B=A^{-1}$ 即得逆矩阵公式。
:::

在理论推导与解析计算中，若干具有规则结构的特殊行列式拥有直接封闭公式，汇总于 @ref(tab-la-special-dets)。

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

由此立知，当 $\det\left(\mathbf{A}\right) \neq 0$ 时 $\mathbf{A}$ 可逆，且理论求逆公式为 $\mathbf{A}^{-1} = \adj\left(\mathbf{A}\right) / \det\left(\mathbf{A}\right)$。若需显式计算中小规模方阵的逆，可使用高斯–若尔当消元法：对增广矩阵 $\left[\mathbf{A} \mid \mathbf{I}_n\right]$ 施初等行变换化简为 $\left[\mathbf{I}_n \mid \mathbf{E}\right]$，因 $\mathbf{E}\mathbf{A} = \mathbf{I}_n$，右块即得 $\mathbf{E} = \mathbf{A}^{-1}$。逆矩阵满足 $\left(\mathbf{A}\mathbf{B}\right)^{-1} = \mathbf{B}^{-1} \mathbf{A}^{-1}$ 与 $\left(\mathbf{A}^{\mathsf{T}}\right)^{-1} = \left(\mathbf{A}^{-1}\right)^{\mathsf{T}} = \mathbf{A}^{-\mathsf{T}}$。需要提醒的是，数值计算中求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 几乎从不显式构造 $\mathbf{A}^{-1}$ 或伴随矩阵，而是借助三角分解或正交分解，见 @ref(sec-la-lu-qr-chol) 和 @ref(math-numerical-analysis::sec-la-solvers)。

::: remark
中文里常同时将经典伴随矩阵（Adjugate Matrix，$\adj\left(\mathbf{A}\right) = \mathbf{C}^{\mathsf{T}}$）与复矩阵的共轭转置（Adjoint Matrix，$\mathbf{A}^{\mathrm{H}}$）简称「伴随矩阵」，但二者数学定义截然不同，阅读文献时应依符号严格区分。
:::

对于可逆方阵，克拉默法则给出 $x_j=\det\left(\mathbf A_j\right)/\det\left(\mathbf A\right)$，其中 $\mathbf A_j$ 是将第 $j$ 列替换为右端向量所得的矩阵。逐个计算这些行列式会重复许多工作。实际求解时通常只分解一次系数矩阵，再做回代。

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
在 @ref(def-la-schur-comp) 的条件下，矩阵 $\mathbf{M}$ 可分解为分块三角乘积

$$
\begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{bmatrix}
    = \begin{bmatrix} \mathbf{I} & \mathbf{0} \\ \mathbf{C} \mathbf{A}^{-1} & \mathbf{I} \end{bmatrix}
      \begin{bmatrix} \mathbf{A} & \mathbf{0} \\ \mathbf{0} & \mathbf{S} \end{bmatrix}
      \begin{bmatrix} \mathbf{I} & \mathbf{A}^{-1} \mathbf{B} \\ \mathbf{0} & \mathbf{I} \end{bmatrix},
$$ {#eq-la-schur-ldu}

并由此满足行列式乘积公式 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$。
:::

::: proof
直接将@ref(eq-la-schur-ldu) 右端三个分块矩阵依次相乘：

$$
\begin{bmatrix} \mathbf{I} & \mathbf{0} \\ \mathbf{C} \mathbf{A}^{-1} & \mathbf{I} \end{bmatrix}
    \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{0} & \mathbf{S} \end{bmatrix}
    = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{C} \mathbf{A}^{-1} \mathbf{B} + \mathbf{S} \end{bmatrix}
    = \begin{bmatrix} \mathbf{A} & \mathbf{B} \\ \mathbf{C} & \mathbf{D} \end{bmatrix}.
$$ {numbered=false}

两端取行列式，由于左右两个分块三角矩阵的主对角线均为单位块，其行列式均为 $1$，而中间分块对角矩阵的行列式等于 $\det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$，故 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$。
:::

::: exercise {#ex-la-column-check title="只改一项读数"}
对 @ref(ex-la-four-rectangular) 中的 $\mathbf B$，若第二条读数必须为 $8$，第一条应取多少才能使系统有解？写出全部解。
:::

::: solution {fold="closed"}
第二行是第一行的两倍，故第一条读数必须为 $4$。取后两个变量为 $s,t$，解为 $\left(4-2s-3t,s,t\right)^{\mathsf T}$，其中 $s,t$ 独立取任意实数。
:::
