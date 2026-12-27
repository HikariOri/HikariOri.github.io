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

记 $r=\rank A$。若 $r=\min\left(m,n\right)$，称 $A$ **满秩**（full rank）。其中 $r=n$ 称为满列秩，$r=m$ 称为满行秩。方阵满秩时二者同时成立。若 $r<\min\left(m,n\right)$，称 $A$ **秩亏**（rank deficient）。低秩（low rank）通常指 $r$ 远小于 $m,n$，具体界限取决于应用。

能否只保留一部分列，再从它们恢复整张表？列–行秩分解给出了构造方法，也能解释为什么列秩与行秩相等 [@strang-la; @hiranabe-art-la]。

::: proposition {#prop-la-cr-decomp title="列–行秩分解（A = CR）与列秩等于行秩"}
设非零实矩阵 $A$ 的列秩为 $r$。从左向右扫描，只保留不能由已保留的列表示的列，组成 $C$。将每列在这组基下的坐标按原次序排成 $R$，则 $R$ 恰为 $A$ 的行最简形去掉零行后的矩阵，并且

$$
A=CR.
$$ {#eq-la-cr-decomp}

$C$ 的各列构成 $A$ 的列空间的一组基。把 $R$ 的各行转置，就得到 $A$ 的行空间的一组基。两个空间的维数均为 $r$。
:::

::: proof
行变换相当于左乘可逆矩阵 $E$。对任意系数列 $x$，$Ax=0$ 等价于 $EAx=0$，故各列间的所有线性关系保持不变。考察行最简形 $EA$。主元列是不同的标准基向量，非主元列的非零分量只能出现在其左侧已有主元的行上。因此扫描正好选出原矩阵中对应的主元列，列数为 $r$。

由 @ref(tab-la-mul-patterns)，按列读乘积即得 $A=CR$。由于 $EC$ 的前 $r$ 行为 $I_r$，其余行为零，$EA=\left(EC\right)R$ 的前 $r$ 行就是 $R$。这些行在主元列上构成单位矩阵，所以线性无关。行变换及其逆变换都把各行变成原来各行的线性组合，行空间不变，故行秩也是 $r$。零矩阵的两种秩显然都为零。
:::

::: example {#ex-la-cr-columns title="由主元列读取重构系数"}
前两列线性无关，第三列是它们的和，故

$$
\begin{aligned}
A&=\begin{bmatrix}1&2&3\\2&3&5\end{bmatrix}\\
&=\begin{bmatrix}1&2\\2&3\end{bmatrix}
\begin{bmatrix}1&0&1\\0&1&1\end{bmatrix}=CR.
\end{aligned}
$$ {numbered=false}

这里 $R$ 的末列为 $\left(1,1\right)^{\mathsf T}$。由 $A=CR$ 和 $C$ 的列无关可知，$Ax=0$ 与 $Rx=0$ 同解。
:::

矩阵 $A$ 把定义域 $\RR^n$ 映到陪域 $\RR^m$ 中。实际值域是列空间，未必等于整个陪域。下面分别在这两个空间里分解向量 [@strang-la]。

::: theorem {#thm-la-four-subspaces title="线性代数基本定理与矩阵的秩–零度定理"}
设 $\mathbf{A} \in \RR^{m \times n}$ 且 $r = \rank\left(\mathbf{A}\right)$。则与 $\mathbf{A}$ 关联的四大基本子空间具有如下维数：

1. 行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \subseteq \RR^n$ 的维数为 $r$，零空间 $\ker\left(\mathbf{A}\right) \subseteq \RR^n$ 的维数为 $n - r$；
2. 列空间 $\operatorname{Col}\left(\mathbf{A}\right) \subseteq \RR^m$ 的维数为 $r$，左零空间 $\ker\left(\mathbf{A}^{\mathsf{T}}\right) \subseteq \RR^m$ 的维数为 $m - r$。

它们在标准欧氏内积下分别构成正交补分解，并满足秩–零度等式：

$$
\begin{aligned}
\RR^n&=\operatorname{Col}\left(A^{\mathsf T}\right)\oplus\ker A,\\
\ker A&=\operatorname{Col}\left(A^{\mathsf T}\right)^\perp.
\end{aligned}
$$ {#eq-la-four-subspaces-1}

$$
\begin{aligned}
\RR^m&=\operatorname{Col}\left(A\right)\oplus\ker A^{\mathsf T},\\
\ker A^{\mathsf T}&=\operatorname{Col}\left(A\right)^\perp.
\end{aligned}
$$ {#eq-la-four-subspaces-2}

$$
\rank\left(\mathbf{A}\right)  + \operatorname{nullity}\left(\mathbf{A}\right) = n.
$$ {#eq-la-rank-nullity}

此外，将映射 $\mathbf{x} \mapsto \mathbf{A}\mathbf{x}$ 限制在行空间 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 上，给出从 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 到 $\operatorname{Col}\left(\mathbf{A}\right)$ 的线性同构。
:::

::: proof
将 $\mathbf{A}$ 视作线性映射 $T_{\mathbf{A}} \colon \RR^n \to \RR^m$，$T_{\mathbf{A}}\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x}$，则 $\im\left(T_{\mathbf{A}}\right) = \operatorname{Col}\left(\mathbf{A}\right)$ 且 $\ker\left(T_{\mathbf{A}}\right) = \ker\left(\mathbf{A}\right)$。直接应用 @ref(thm-la-rank-nullity-map) 即得秩–零度等式 @ref(eq-la-rank-nullity)，从而 $\dim\left(\ker\left(\mathbf{A}\right)\right) = n - r$。将同样论证施于 $\mathbf{A}^{\mathsf{T}} \colon \RR^m \to \RR^n$ 并结合 $\rank\left(\mathbf{A}^{\mathsf{T}}\right) = r$，立得 $\dim\left(\ker\left(\mathbf{A}^{\mathsf{T}}\right)\right) = m - r$。

**正交与直和**　$Ax=0$ 当且仅当 $x$ 与每一行都正交，等价于 $x$ 与整个行空间正交。两空间的公共向量与自身正交，只能是零向量。两者维数之和是 $r+\left(n-r\right)=n$，故由 @ref(eq-la-dimension-sum) 得到 @ref(eq-la-four-subspaces-1)。以 $A^{\mathsf T}$ 替换 $A$ 即得 @ref(eq-la-four-subspaces-2)。

最后，考察限制映射 $\left.T_{\mathbf{A}}\right\rvert_{\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)} \colon \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \to \operatorname{Col}\left(\mathbf{A}\right)$。若 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$ 满足 $\mathbf{A}\mathbf{x} = \mathbf{0}$，则 $\mathbf{x} \in \operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right) \cap \ker\left(\mathbf{A}\right) = \left\{\mathbf{0}\right\}$，故该限制映射为单射；又因两子空间维数均为 $r$，由秩–零度定理知它必为满射，因而是线性同构。
:::

若同时记录行变换，还能构造四个空间各自的一组基。下文重新用 $R$ 表示完整的行最简形，包含末尾的零行。

::: proposition {#prop-la-rref-four-subspaces title="由行最简形显式构造四大基本子空间基"}
设 $A\in\RR^{m\times n}$ 的秩为 $r$，$EA=R$，其中 $E$ 为所有初等行变换矩阵的乘积。令置换矩阵 $P$ 将主元列按原次序排到最前，其余列也按原次序排列。定义 $F,N$ 如下，若某块的行数或列数为零就省去相应的行或列。

$$
\mathbf{R}P = \begin{bmatrix}
  \mathbf{I}_r & \mathbf{F} \\
  \mathbf{0} & \mathbf{0}
\end{bmatrix},
$$ {numbered=false}

$$
\mathbf{N} = \begin{bmatrix}
  -\mathbf{F} \\
  \mathbf{I}_{n-r}
\end{bmatrix}.
$$ {#eq-la-rref-block}

四个空间的基可以直接从消元结果读出。

1. **列空间**　按主元列的列号从原矩阵 $A$ 取列。行变换可能改变列空间，因此不能直接用 $R$ 的列。
2. **行空间**　取未置换列的 $R$ 的前 $r$ 行的转置。
3. **零空间**　取 $PN$ 的 $n-r$ 列。此时 $RPN=0$，一般不能省去 $P$。
4. **左零空间**　对 $\begin{bmatrix}A&I_m\end{bmatrix}$ 施行把左块化为 $R$ 的行变换，得到 $\begin{bmatrix}R&E\end{bmatrix}$。取 $E$ 的末 $m-r$ 行的转置。
:::

::: proof
左乘可逆矩阵 $E$ 保持行空间及各列间的线性关系。因此非零阶梯行构成行空间的一组基，原矩阵中对应主元的列构成列空间的一组基。按分块后的变量顺序，齐次方程为 $x_1=-Fx_2$。令自由变量向量 $x_2$ 依次取标准基即得 $N$ 的各列，它们线性无关且张成全部解。最后，$E$ 的末 $m-r$ 行与 $A$ 相乘为零，且彼此线性无关。由秩与零度定理，这些行的转置构成左零空间的一组基。
:::

::: example {#ex-la-permuted-free-column title="自由变量位于两个主元之间"}
沿用 @ref(ex-la-eliminate-check) 的系数矩阵。行化简后再交换第二、三列，得

$$
\begin{aligned}
R&=\begin{bmatrix}1&2&0\\0&0&1\end{bmatrix},\\
RP&=\begin{bmatrix}1&0&2\\0&1&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

新次序为 $x,z,y$。取 $y=1$，得 $N=\left(-2,0,1\right)^{\mathsf T}$。恢复原次序得 $PN=\left(-2,1,0\right)^{\mathsf T}$。直接验证 $RPN=0$，而 $RN=\left(-2,1\right)^{\mathsf T}$。
:::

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
考察有 $n$ 个节点、$m$ 条边的有限电路网络，假定没有自环，忽略方向后图连通。给每条边选一个参考方向。对从节点 $u$ 指向 $v$ 的边，在关联矩阵（incidence matrix）$A\in\RR^{m\times n}$ 的相应行中，第 $u$ 列填 $-1$，第 $v$ 列填 $1$，其余填 $0$ [@strang-la]。设节点电势为 $x$，沿参考方向的支路电流为 $y$。

![三角电路的三条参考边和绕行方向，返回起点时逆着第三条边走](../assets/figures/la-incidence.svg) {#fig-la-incidence caption="沿节点 1、2、3 再回到 1 绕行一次。前两条边顺行，第三条边逆行。"}

按 @ref(fig-la-incidence) 中的边号排列各行，得到

$$
A=\begin{bmatrix}-1&1&0\\0&-1&1\\-1&0&1\end{bmatrix}.
$$ {numbered=false}

前两行相加等于第三行。对电势而言，这说明从节点 $1$ 经 $2$ 到 $3$ 与直接到 $3$ 的电势变化相同。对电流而言，这个行关系的系数 $y=\left(1,1,-1\right)^{\mathsf T}$ 满足 $A^{\mathsf T}y=0$，表示绕行一周的单位环流。下面把这两种解释推广到一般网络。

1. **零空间与电势差**　$Ax$ 在边 $u\to v$ 上的分量是 $x_v-x_u$。条件 $Ax=0$ 等价于相邻节点等势。图连通，故所有节点等势，$\ker A=\Span\left(\mathbf 1\right)$。于是 $\rank A=n-1$。若有 $c$ 个连通分量，各分量的电势可以分别加上一个常数而不改变边上的电势差，所以零度为 $c$，秩为 $n-c$。
2. **行空间与生成树**　选出的行线性相关，当且仅当对应的边忽略方向后包含环路。沿环路走一周，顺着边的方向取正号，逆着取负号，关联矩阵的这些行相加就得到零向量。反过来，无环的边集只要非空就有叶节点。看这个节点对应的列，唯一相连的那条边在线性关系中的系数只能为零。逐条删去这样的边，就证明了这些行线性无关。因此，从原矩阵的行中选出一组基，恰好对应一棵有 $n-1$ 条边的**生成树**（spanning tree）。
3. **列空间与基尔霍夫电压定律**　沿环路按上述符号相加，电势差的和为零。反过来，若每个环路上的电势差之和都为零，就可以从接地点出发，沿任意路径累加电势差来确定各点电势。不同路径给出的结果相同，因此这组电势差属于列空间。
4. **左零空间与电流**　在没有外部注入的节点处，流入电流之和等于流出电流之和。所有节点均如此时，基尔霍夫电流定律给出 $A^{\mathsf T}y=0$。左零空间的维数为 $m-n+1$。选定生成树，每加一条非树边，它与树中连接两端点的唯一路径构成一个环。所得环流在各自的非树边上有独有的非零分量，所以线性无关。非树边恰有 $m-n+1$ 条，故这些环流构成一组基。

**平面图的欧拉公式**　若图已无交叉地嵌入平面，沿各有界面的边界统一取面在左侧的方向。往返经过同一条桥边时两次贡献抵消。每个简单环所围区域内各面的边界相加，内部边相消，只留下该环。因此有界面边界张成所有上述基本环流。若它们的线性组合为零，令外部面的系数为零，则每对共边的面系数都相等。由任一面可沿避开顶点、横穿边的路径到达外部面，故全部系数为零。计入外部面后的面数 $F$ 满足 $F-1=m-n+1$，即

$$
n-m+F=2.
$$ {numbered=false}

**电流的符号**　$Ax$ 记录终点电势减起点电势，所以沿参考方向的电压降是 $-Ax$。记 $C=\diag\left(c_1,\ldots,c_m\right)$，各边电导 $c_i>0$。欧姆定律给出 $y=-CAx$。若 $f$ 表示外部注入各节点的电流，则 $A^{\mathsf T}y+f=0$，从而得到加权图拉普拉斯方程

$$
\mathbf{A}^{\mathsf{T}} \mathbf{C} \mathbf{A} \mathbf{x} = \mathbf{f}.
$$ {#eq-la-graph-laplacian}

左乘全一行向量得到 $\displaystyle\sum_i f_i=0$。这个条件也充分。因为 $x^{\mathsf T}A^{\mathsf T}CAx=\displaystyle\sum_e c_e\left(Ax\right)_e^2$，它为零恰在各节点电势相等时成立。固定一个节点电势为零后，只有零向量可使该式为零。删去该节点对应的行、列和右端分量，系数矩阵正定，故其余电势唯一。被删方程由各方程之和为零自动满足。
:::

## 方程组的解与秩判据 {#sec-la-linear-systems}

### 解的结构与消元法

对 $A\in\RR^{m\times n}$ 和 $b\in\RR^m$，向系数矩阵添加一列 $b$，秩不变恰好等价于 $b$ 在原列空间中，也就是 $Ax=b$ 有解。若 $x_p$ 是一个特解，由 @ref(sec-la-subspaces)，解集为 $x_p+\ker A$。结合 @ref(eq-la-rank-nullity)，即得方程组的秩判据（Rouché–Capelli theorem）。

- 若 $\rank\left(\mathbf{A}\right) < \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right)$，则 $\mathbf{b} \notin \operatorname{Col}\left(\mathbf{A}\right)$，方程组无解；
- 若 $\rank\left(\mathbf{A}\right) = \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right) = n$，则零空间平凡，方程组有唯一解；
- 若 $\rank\left(\mathbf{A}\right) = \rank\left(\left[\mathbf{A} \mid \mathbf{b}\right]\right) = r < n$，则方程组有无穷多解，解集的仿射维数（自由变量个数）为 $n - r$。

用 @ref(prop-la-rref-four-subspaces) 中的 $E$ 同时变换右端，记 $d=Eb$。若 $d$ 末尾 $m-r$ 个分量均为零，令全部自由变量为零即可读出特解 $x_p$。恢复原变量次序后，通解为

$$
x=x_p+PNc,\qquad c\in\RR^{n-r}.
$$ {numbered=false}

@ref(tab-la-rank-cases) 按秩与行列数列出四种情形 [@strang-la]。

::: table {#tab-la-rank-cases caption="线性方程组 $\\mathbf{A}\\mathbf{x} = \\mathbf{b}$ 按秩划分的四类典型情形"}
| **秩与尺寸关系** | **行最简形 $\mathbf{R}$（列重排后）** | **$\mathbf{A}\mathbf{x} = \mathbf{b}$ 解的个数** | **典型场景** |
| --- | --- | --- | --- |
| 满秩方阵（$r = m = n$） | $\mathbf{I}_n$ | 恒有唯一解（$1$ 个） | 可逆方阵线性系统 |
| 满列秩（$r = n < m$） | $\begin{bmatrix}\mathbf{I}_n \\ \mathbf{0}\end{bmatrix}$ | $0$ 个或 $1$ 个 | 超定系统与最小二乘拟合 |
| 满行秩（$r = m < n$） | $\left[\mathbf{I}_m \; \mathbf{F}\right]$ | 恒有无穷多解（$\infty$ 个） | 欠定系统与最小范数解 |
| 一般秩亏（$r < m$ 且 $r < n$） | $\begin{bmatrix}\mathbf{I}_r & \mathbf{F} \\ \mathbf{0} & \mathbf{0}\end{bmatrix}$ | $0$ 个或无穷多解 | 奇异/低秩系统与广义逆求解 |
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
\det A=\sum_{\sigma\in S_n}\operatorname{sgn}\left(\sigma\right)\prod_{i=1}^n a_{i,\sigma\left(i\right)},
$$ {#eq-la-det}

其中 $\operatorname{sgn}\left(\sigma\right) \in \left\{+1, -1\right\}$ 为置换 $\sigma$ 的奇偶符号（偶置换取 $+1$，奇置换取 $-1$）。
:::

对二阶矩阵 $\mathbf{A}$（行向量为 $\left(a, b\right)$ 与 $\left(c, d\right)$）， @ref(eq-la-det) 退化为熟悉的 $\det\left(\mathbf{A}\right) = ad - bc$。几何上，实方阵的行列式刻画了线性变换 $\mathbf{x} \mapsto \mathbf{A}\mathbf{x}$ 对 $n$ 维有向体积的缩放倍率：$\left\lvert \det\left(\mathbf{A}\right) \right\rvert$ 是单位超立方体经变换后所得平行多面体的体积，$\det\left(\mathbf{A}\right)$ 的符号指示变换是否保持空间定向；当 $\det\left(\mathbf{A}\right) = 0$ 时，体积被压缩为零，对应变换不可逆。在公理化视角下，行列式的全部代数性质仅由三条定义公理唯一决定[@strang-la]。

::: proposition {#prop-la-det-axioms title="行列式的三条定义公理与导出性质"}
映射 $\det \colon \FF^{n \times n} \to \FF$ 由以下三条基本公理唯一刻画：

1. **规范化**：$\det\left(\mathbf{I}_n\right) = 1$；
2. **交替性（alternating property）**：若有两行相同，行列式为零。此表述在特征为 $2$ 的域上也适用；
3. **逐行多重线性**：固定其余 $n - 1$ 行时，行列式关于单个行向量呈线性（注意一般 $\det\left(\mathbf{A} + \mathbf{B}\right) \neq \det\left(\mathbf{A}\right) + \det\left(\mathbf{B}\right)$，而是按单行拆分，且数乘整阵满足 $\det\left(c\mathbf{A}\right) = c^n \det\left(\mathbf{A}\right)$）。

以下证明三条公理的存在性与唯一性，再推出三角矩阵公式、可逆性判据、转置不变性和乘法公式。
:::

::: proof
**存在性**　@ref(eq-la-det) 的每项恰取每行一个元素，所以对每行线性。单位矩阵只有恒等置换贡献 $1$。若两行相同，把这两行所选的列互换，排列便两两配对，乘积相同而符号相反，故和为零。

**唯一性**　把两行同时取为 $u+v$，由交替性和多重线性，展开后只剩顺序为 $u,v$ 与 $v,u$ 的两项，和为零。因此每交换两行，行列式变号。把所有行按标准基展开，重复选取某个基向量的项都为零，只剩置换项。每项的系数就是相应置换矩阵的行列式，由换行变号和规范化可知它是排列的符号。所得正是 @ref(eq-la-det)。把排列改为逆排列，置换符号不变，乘积因子只改变次序，故 $\det A^{\mathsf T}=\det A$。

**消元与可逆性**　对三角阵，置换展开中只有对角项可能非零。倍加行由多重线性和交替性保持行列式。只做换行和倍加行得到阶梯形，若换行 $s$ 次，原行列式等于阶梯形对角元之积乘以 $\left(-1\right)^s$。方阵缺少主元当且仅当阶梯形有零行，等价于核非平凡。因此方阵可逆当且仅当行列式非零。

**乘法公式**　固定 $B$，映射 $A\mapsto\det\left(AB\right)$ 对 $A$ 的各行交替且多重线性，单位矩阵处取值 $\det B$。重复唯一性证明的展开，每项都多出同一个因子 $\det B$，故 $\det\left(AB\right)=\det A\det B$。取 $B=A^{-1}$ 即得 $\det A^{-1}=1/\det A$。
:::

@ref(tab-la-special-dets) 汇总了五种常见结构。副对角三角阵在副对角线的一侧全为零，记 $d_i=a_{i,n+1-i}$。分块阵中的 $A,B$ 分别是 $m,n$ 阶方阵。最后一行的 $s=a+\left(n-1\right)b$ 是每行元素之和。

箭形阵的主对角元依次为 $a_0,a_1,\ldots,a_n$，首行与首列除去左上角后的元素依次为 $b_i$ 与 $c_i$，其余位置全为零。假定 $a_i\ne0$（$1\le i\le n$），记

$$
h=a_0-\sum_{i=1}^n\frac{b_ic_i}{a_i}.
$$ {numbered=false}

::: table {#tab-la-special-dets caption="五种结构的行列式"}
| 矩阵结构 | 行列式 |
| --- | --- |
| 副对角三角阵 | $\displaystyle\left(-1\right)^{\binom n2}\prod_{i=1}^n d_i$ |
| 范德蒙德阵 $V_{ij}=x_j^{i-1}$ | $\displaystyle\prod_{i<j}\left(x_j-x_i\right)$ |
| 箭形阵 | $\displaystyle h\prod_{i=1}^n a_i$ |
| $\begin{bmatrix}0&A\\B&0\end{bmatrix}$ | $\left(-1\right)^{mn}\det A\det B$ |
| 对角元为 $a$，其余元素均为 $b$ | $s\left(a-b\right)^{n-1}$ |
:::

**公式的推导**　反转列序产生 $n\left(n-1\right)/2$ 次相邻交换。互换宽为 $n,m$ 的两组列产生 $mn$ 次相邻交换。这分别解释两条副对角公式的符号。分块三角阵的行列式等于对角块行列式之积，因为置换展开中非零项必须在两个对角块内分别选列。

范德蒙德式是 @ref(tab-la-special-matrices-2) 所列方阵的转置。将它看成关于 $x_n$ 的多项式，次数至多为 $n-1$。令 $x_n=x_j$（$j<n$）会产生两列相同，故在其余变量视为不定元时，所有 $x_n-x_j$ 都是因子。最高次项系数是前 $n-1$ 阶范德蒙德行列式。从一阶的 $1$ 归纳即得表中公式，作为多项式恒等式也适用于有重复节点的情形。

箭形阵中，对每个 $i\ge1$ 从首行减去含 $a_i$ 那一行的 $b_i/a_i$ 倍，首行只剩左上角的舒尔补。最后一式先把其余各列加到第一列，新第一列的每个元素均为 $a+\left(n-1\right)b$，再从其余各行减去首行，便得到上三角阵。

删去第 $i$ 行、第 $j$ 列后的行列式称为余子式（minor）$M_{ij}$，约定零阶行列式为 $1$。代数余子式（cofactor）为 $C_{ij}=\left(-1\right)^{i+j}M_{ij}$，经典伴随矩阵（adjugate matrix）为 $\adj\left(A\right)=C^{\mathsf T}$。

在置换展开中按第 $i$ 行所选的列 $j$ 分组。把第 $i$ 行和第 $j$ 列分别移到首位，共需 $i+j-2$ 次相邻交换，剩余部分恰给出 $M_{ij}$。因此 $\det A=\displaystyle\sum_j a_{ij}C_{ij}$。当 $i\ne k$ 时，用第 $i$ 行替换第 $k$ 行，沿新第 $k$ 行展开得到 $\displaystyle\sum_j a_{ij}C_{kj}=0$，因为两行相同。对列作同样推理，得到

$$
\begin{aligned}
A\,\adj\left(A\right)&=\det\left(A\right)I_n,\\
\adj\left(A\right)A&=\det\left(A\right)I_n.
\end{aligned}
$$ {#eq-la-adj-id}

由此立知，当 $\det\left(\mathbf{A}\right) \neq 0$ 时 $\mathbf{A}$ 可逆，且理论求逆公式为 $\mathbf{A}^{-1} = \adj\left(\mathbf{A}\right) / \det\left(\mathbf{A}\right)$。若需显式计算中小规模方阵的逆，可使用高斯–若尔当消元法：对增广矩阵 $\left[\mathbf{A} \mid \mathbf{I}_n\right]$ 施初等行变换化简为 $\left[\mathbf{I}_n \mid \mathbf{E}\right]$，因 $\mathbf{E}\mathbf{A} = \mathbf{I}_n$，右块即得 $\mathbf{E} = \mathbf{A}^{-1}$。逆矩阵满足 $\left(\mathbf{A}\mathbf{B}\right)^{-1} = \mathbf{B}^{-1} \mathbf{A}^{-1}$ 与 $\left(\mathbf{A}^{\mathsf{T}}\right)^{-1} = \left(\mathbf{A}^{-1}\right)^{\mathsf{T}} = \mathbf{A}^{-\mathsf{T}}$。需要提醒的是，数值计算中求解 $\mathbf{A}\mathbf{x} = \mathbf{b}$ 几乎从不显式构造 $\mathbf{A}^{-1}$ 或伴随矩阵，而是借助三角分解或正交分解，见 @ref(sec-la-lu-qr-chol) 和 @ref(math-numerical-analysis::sec-la-solvers)。

::: remark
中文里常同时将经典伴随矩阵（Adjugate Matrix，$\adj\left(\mathbf{A}\right) = \mathbf{C}^{\mathsf{T}}$）与复矩阵的共轭转置（Adjoint Matrix，$\mathbf{A}^{\mathrm{H}}$）简称「伴随矩阵」，但二者数学定义截然不同，阅读文献时应依符号严格区分。
:::

可逆时，把 $A$ 的第 $j$ 列换成 $b=Ax$ 得到 $A_j$。对该列按 $A$ 的列展开，除了第 $j$ 项，其余项都含有重复列。因此 $\det A_j=x_j\det A$，得到克拉默法则（Cramer's rule）$x_j=\det A_j/\det A$。实际求解多个右端时，通常只分解一次系数矩阵，再逐次回代。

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
\begin{aligned}
M&=L\begin{bmatrix}A&0\\0&S\end{bmatrix}U,\\
L&=\begin{bmatrix}I&0\\CA^{-1}&I\end{bmatrix},\\
U&=\begin{bmatrix}I&A^{-1}B\\0&I\end{bmatrix}.
\end{aligned}
$$ {#eq-la-schur-ldu}

并由此满足行列式乘积公式 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$。
:::

::: proof
直接将@ref(eq-la-schur-ldu) 右端三个分块矩阵依次相乘：

$$
\begin{aligned}
L\begin{bmatrix}A&B\\0&S\end{bmatrix}
&=\begin{bmatrix}A&B\\C&CA^{-1}B+S\end{bmatrix}\\
&=M.
\end{aligned}
$$ {numbered=false}

两端取行列式，由于左右两个分块三角矩阵的主对角线均为单位块，其行列式均为 $1$，而中间分块对角矩阵的行列式等于 $\det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$，故 $\det\left(\mathbf{M}\right) = \det\left(\mathbf{A}\right)\det\left(\mathbf{S}\right)$。
:::

::: exercise {#ex-la-column-check title="只改一项读数"}
对 @ref(ex-la-four-rectangular) 中的 $\mathbf B$，若第二条读数必须为 $8$，第一条应取多少才能使系统有解？写出全部解。
:::

::: solution {fold="closed"}
第二行是第一行的两倍，故第一条读数必须为 $4$。取后两个变量为 $s,t$，解为 $\left(4-2s-3t,s,t\right)^{\mathsf T}$，其中 $s,t$ 独立取任意实数。
:::
