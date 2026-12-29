---
id: ch-ma-products-equations-num
title: "矩阵乘积与矩阵方程"
---

# 矩阵乘积与矩阵方程

在一张三行三列的网格上，把每个点的值乘以四，再减去上、下、左、右四个邻点的值。网格外的值取零。若把九个未知数排成一列，中心点对应的方程应当在哪几列填入 $-1$？怎样避免把一列的末点和下一列的首点误当作邻点？

本章先区分几种矩阵乘积，再按列给未知数编号，把对行和列的两种运算写成一个线性方程组。求解时会用到 @ref(thm-ma-schur) 的酉三角化。研究稳定性时，还要用到 @ref(sec-ma-exp-systems) 中矩阵指数的长期行为。大型方程组的算法与误差分析见 @ref(math-numerical-analysis::sec-ma-numerical-la, text="数值线性代数")。

## 矩阵乘积与列向量化 {#sec-ma-products-equations}

### 乘积的每个位置存放什么

普通乘积 $\mathbf{A}\mathbf{B}$ 表示先作用 $\mathbf{B}$，再作用 $\mathbf{A}$。它的第 $\left(i,j\right)$ 元由 $\mathbf{A}$ 的第 $i$ 行与 $\mathbf{B}$ 的第 $j$ 列的对应分量相乘后求和。以下三种乘积分别按位置、按块和按列组织数据 [@horn-johnson-matrix]。

::: definition {#def-ma-products title="逐项乘积、克罗内克积与按列的克罗内克积"}
设 $\mathbf{A}\in\CC^{m\times n}$，$\mathbf{B}\in\CC^{p\times q}$。

- 当两矩阵同形时，逐项乘积（Hadamard product）保持原形状，$\left(\mathbf{A}\circ \mathbf{B}\right)_{ij}=a_{ij}b_{ij}$。
- 克罗内克积（Kronecker product）把每个 $a_{ij}$ 换成一整块 $a_{ij}\mathbf{B}$，所得矩阵有 $mp$ 行、$nq$ 列。

$$
\mathbf{A}\otimes \mathbf{B}=
\begin{bmatrix}
a_{11}\mathbf{B}&\cdots&a_{1n}\mathbf{B}\\
\vdots&\ddots&\vdots\\
a_{m1}\mathbf{B}&\cdots&a_{mn}\mathbf{B}
\end{bmatrix}.
$$ {numbered=false}

- 当 $n=q$ 时，记两矩阵的第 $j$ 列为 $\mathbf{a}_j,\mathbf{b}_j$。卡特里–拉奥积（Khatri–Rao product）$\mathbf{A}\odot \mathbf{B}$ 的第 $j$ 列为 $\mathbf{a}_j\otimes \mathbf{b}_j$，共有 $mp$ 行、$n$ 列。
:::

::: example {#exa-ma-paired-columns title="配对的列与全部的列"}
设 $\mathbf{A}=\begin{bmatrix}1&2\end{bmatrix}$，$\mathbf{B}=\begin{bmatrix}3&4\end{bmatrix}$。则

$$
\begin{aligned}
\mathbf{A}\circ \mathbf{B}&=\begin{bmatrix}3&8\end{bmatrix},\\
\mathbf{A}\otimes \mathbf{B}&=\begin{bmatrix}3&4&6&8\end{bmatrix},\\
\mathbf{A}\odot \mathbf{B}&=\begin{bmatrix}3&8\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

两列各有两种选择，独立选择得到四列，只取同号列得到首尾两列。此处每列只有一个元素，所以逐项乘积与按列配对的结果相同。若两矩阵都是二阶方阵，这两个结果分别为 $2\times2$ 和 $4\times2$ 矩阵。
:::

### 逐项乘积怎样保持正定性

::: theorem {#thm-ma-schur-prod title="舒尔乘积定理（Schur product theorem）"}
若 $\mathbf{A},\mathbf{B}$ 是同阶埃尔米特半正定矩阵，则

$$
\mathbf{A}\circ \mathbf{B}\succeq0.
$$ {#eq-ma-schur-prod}

若进一步有 $\mathbf{A}\succ0$ 且每个 $b_{ii}>0$，则 $\mathbf{A}\circ \mathbf{B}\succ0$。
:::

::: proof
取 $\mathbf{B}$ 的谱分解，将每个非负特征值的平方根并入相应的特征向量，得到 $\displaystyle \mathbf{B}=\sum_k \mathbf{v}_k \mathbf{v}_k^{\mathrm{H}}$。记 $\mathbf{D}_k$ 为以 $\mathbf{v}_k$ 的分量为对角元的对角矩阵。逐项比较得

$$
\begin{aligned}
\mathbf{A}\circ \mathbf{B}&=\sum_k \mathbf{D}_k \mathbf{A} \mathbf{D}_k^{\mathrm{H}},\\
\mathbf{x}^{\mathrm{H}}\left(\mathbf{A}\circ \mathbf{B}\right)\mathbf{x}
&=\sum_k \mathbf{y}_k^{\mathrm{H}}\mathbf{A}\mathbf{y}_k\ge0,
\end{aligned}
$$ {numbered=false}

其中 $\mathbf{y}_k=\mathbf{D}_k^{\mathrm{H}}\mathbf{x}$。若 $\mathbf{x}\ne0$，取 $x_i\ne0$。由 $\displaystyle b_{ii}=\sum_k\left|\left(\mathbf{v}_k\right)_i\right|^2>0$，至少一个 $\mathbf{y}_k$ 的第 $i$ 个分量非零。当 $\mathbf{A}\succ0$ 时，这一项严格为正。
:::

例如 $\mathbf{B}$ 的元素全为 $1$ 时，即使 $\mathbf{B}$ 的秩只有一，也有 $\mathbf{A}\circ \mathbf{B}=\mathbf{A}$。反过来，若某个 $b_{ii}=0$，则沿第 $i$ 个坐标方向的二次型为零，无法得到正定性。

### 从列编号读出转置

按列向量化（column-wise vectorization）把 $\mathbf{X}\in\CC^{m\times n}$ 的各列从左至右堆叠为 $\mathbf{v}=\vecop\left(\mathbf{X}\right)$。前 $j-1$ 列占用 $m\left(j-1\right)$ 个位置，因此 $x_{ij}$ 的编号为 $i+m\left(j-1\right)$。

![按列编号的九个网格点，中心点五的四个邻点是二、四、六、八，三与四之间没有连边](../assets/figures/ma-grid-order.svg) {#fig-ma-grid-order caption="左图按列编号，右图按编号展开。中心点的上下邻点相差 1，左右邻点相差 3。编号 3 和 4 分属两列，在网格上不相邻。"}

::: proposition {#prop-ma-kronecker title="克罗内克积与向量化"}
若 $\mathbf{A}$ 有 $m$ 列、$\mathbf{B}$ 有 $n$ 行，则

$$
\vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)=\left(\mathbf{B}^{\mathsf{T}}\otimes \mathbf{A}\right)\mathbf{v}.
$$ {#eq-ma-vec-id}

若 $\mathbf{A},\mathbf{B}$ 同形，则 $\tr\left(\mathbf{A}^{\mathsf{T}}\mathbf{B}\right)=\vecop\left(\mathbf{A}\right)^{\mathsf{T}}\vecop\left(\mathbf{B}\right)$。复内积版本把两处转置同时换成共轭转置。
:::

::: proof
设 $\mathbf{X}$ 的第 $i$ 列为 $\mathbf{x}_i$。右乘 $\mathbf{B}$ 时，由 $\mathbf{B}$ 的第 $j$ 列给出组合系数。再左乘 $\mathbf{A}$，得

$$
\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)_{:,j}=\sum_{i=1}^n b_{ij}\mathbf{A}\mathbf{x}_i.
$$ {numbered=false}

输出的第 $j$ 块中，输入的第 $i$ 块乘以 $b_{ij}\mathbf{A}$。于是块矩阵在第 $j$ 行、第 $i$ 列放置 $b_{ij}\mathbf{A}$，这正是 $\mathbf{B}^{\mathsf{T}}\otimes \mathbf{A}$。整个过程没有共轭，复矩阵也用普通转置。迹等式两端都等于 $\displaystyle\sum_{i,j}a_{ij}b_{ij}$。
:::

::: example {#exa-ma-column-mix title="右乘怎样组合两列"}
设 $\mathbf{X}=\begin{bmatrix}1&3\\2&4\end{bmatrix}$，$\mathbf{B}=\begin{bmatrix}1&2\\0&1\end{bmatrix}$。第一列不变，第二列加上第一列的两倍。按列写出结果为

$$
\begin{bmatrix}\mathbf{I}_2&0\\2\mathbf{I}_2&\mathbf{I}_2\end{bmatrix}
\begin{bmatrix}1\\2\\3\\4\end{bmatrix}
=\begin{bmatrix}1\\2\\5\\8\end{bmatrix}.
$$ {numbered=false}

若将 $2\mathbf{I}_2$ 放在右上角，改变的就会是第一列。
:::

将向量化用于二次型。设 $\mathbf{a},\mathbf{c}\in\CC^m$，$\mathbf{B}\in\CC^{n\times n}$，记 $q=\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{B}\mathbf{X}^{\mathsf{T}}\mathbf{c}$。利用迹的循环性和 @ref(eq-ma-vec-id)，得

$$
\begin{aligned}
q&=\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{c}\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{B}\right)\\
&=\mathbf{v}^{\mathsf{T}}\left(\mathbf{B}^{\mathsf{T}}\otimes \mathbf{c}\mathbf{a}^{\mathsf{T}}\right)\mathbf{v}\\
&=\mathbf{v}^{\mathsf{T}}\left(\mathbf{B}\otimes \mathbf{a}\mathbf{c}^{\mathsf{T}}\right)\mathbf{v}.
\end{aligned}
$$ {#eq-ma-vec-quad}

最后一步将标量整体转置。两个系数矩阵互为转置，一般并不相等。

::: exercise {#ex-ma-vec-complex title="复数右乘时要不要共轭"}
取 $\mathbf{X}=\begin{bmatrix}1&2\end{bmatrix}$，$\mathbf{B}=\begin{bmatrix}\mathrm i\\1\end{bmatrix}$。分别用 $\mathbf{B}^{\mathsf{T}}$ 和 $\mathbf{B}^{\mathrm{H}}$ 左乘 $\vecop\left(\mathbf{X}\right)$，哪一个结果与 $\mathbf{X}\mathbf{B}$ 一致？
:::

::: solution {fold="closed"}
直接相乘得 $\mathbf{X}\mathbf{B}=\begin{bmatrix}2+\mathrm i\end{bmatrix}$。普通转置给出 $2+\mathrm i$，共轭转置给出 $2-\mathrm i$。后者计算的是 $\mathbf{B}$ 与 $\vecop\left(\mathbf{X}\right)$ 的复内积。
:::

## 克罗内克和与矩阵方程 {#sec-ma-sylvester}

### 乘积的秩与谱

::: proposition {#prop-ma-kron-spectrum title="混合乘积、秩与特征值"}
矩阵尺寸相容时，有

$$
\small
\begin{gathered}
\left(\mathbf{A}\otimes \mathbf{B}\right)\left(\mathbf{C}\otimes \mathbf{D}\right)=\mathbf{A}\mathbf{C}\otimes \mathbf{B}\mathbf{D},\\
\left(\mathbf{A}\otimes \mathbf{B}\right)^{\mathrm{H}}=\mathbf{A}^{\mathrm{H}}\otimes \mathbf{B}^{\mathrm{H}},\\
\rank\left(\mathbf{A}\otimes \mathbf{B}\right)=\rank\left(\mathbf{A}\right)\rank\left(\mathbf{B}\right).
\end{gathered}
$$ {numbered=false}

若 $\mathbf{A},\mathbf{B}$ 分别为 $m,n$ 阶方阵，则 $\mathbf{A}\otimes \mathbf{B}$ 的特征值是两组特征值的全部两两乘积，按代数重数计。因而

$$
\det\left(\mathbf{A}\otimes \mathbf{B}\right)=\det\left(\mathbf{A}\right)^n\det\left(\mathbf{B}\right)^m.
$$ {numbered=false}

若两者均可逆，则 $\left(\mathbf{A}\otimes \mathbf{B}\right)^{-1}=\mathbf{A}^{-1}\otimes \mathbf{B}^{-1}$。
:::

::: proof
**分块运算**　第 $\left(i,j\right)$ 块为 $\displaystyle\sum_k a_{ik}c_{kj}\mathbf{B}\mathbf{D}=\left(\mathbf{A}\mathbf{C}\right)_{ij}\mathbf{B}\mathbf{D}$。取共轭转置时，块的位置互换，各块也取共轭转置。将 $\mathbf{C},\mathbf{D}$ 分别取为逆矩阵即得求逆公式。

**秩**　用可逆行、列变换把 $\mathbf{A},\mathbf{B}$ 各自化为左上角是单位阵、其余为零的矩形矩阵。由混合乘积律，作用在乘积两侧的变换仍可逆。若两秩为 $r,s$，化简后的乘积有 $r$ 个非零对角块，每块的 $s$ 个非零列是不同的坐标向量，各块又占据不同的行，故秩为 $rs$。

**谱**　由 @ref(thm-ma-schur)，取酉矩阵 $\mathbf{U},\mathbf{V}$ 使 $\mathbf{U}^{\mathrm{H}}\mathbf{A}\mathbf{U}=\mathbf{S}$、$\mathbf{V}^{\mathrm{H}}\mathbf{B}\mathbf{V}=\mathbf{T}$ 为上三角矩阵。令 $\mathbf{W}=\mathbf{U}\otimes \mathbf{V}$，则 $\mathbf{W}$ 仍为酉矩阵，且

$$
\mathbf{W}^{\mathrm{H}}\left(\mathbf{A}\otimes \mathbf{B}\right)\mathbf{W}=\mathbf{S}\otimes \mathbf{T}.
$$ {numbered=false}

右侧是上三角矩阵，对角元为 $s_{ii}t_{jj}$。将它们相乘即得行列式公式。这里无需假定矩阵可对角化。
:::

### 两个方向的作用相加

对上述方阵定义克罗内克和（Kronecker sum）

$$
\mathbf{A}\oplus \mathbf{B}=\mathbf{A}\otimes \mathbf{I}_n+\mathbf{I}_m\otimes \mathbf{B}.
$$ {numbered=false}

仍用 $\mathbf{W}$ 作酉相似变换，右侧化为 $\mathbf{S}\otimes \mathbf{I}_n+\mathbf{I}_m\otimes \mathbf{T}$，故特征值为 $s_{ii}+t_{jj}$。两个加项的乘积无论次序都是 $\mathbf{A}\otimes \mathbf{B}$。由可交换矩阵的指数公式，对两因子分别展开幂级数得

$$
\mathrm e^{\mathbf{A}\oplus \mathbf{B}}=\mathrm e^{\mathbf{A}}\otimes\mathrm e^{\mathbf{B}}.
$$ {numbered=false}

::: example {#exa-ma-grid-sum title="从中心点的一行读出两个方向"}
令 $\mathbf{T}$ 为三阶三对角矩阵，主对角元为 $2$，上下两条副对角线上的元素均为 $-1$。对 @ref(fig-ma-grid-order) 中的网格 $\mathbf{X}$，左乘 $\mathbf{T}$ 逐列计算上下方向的差分，右乘 $\mathbf{T}$ 逐行计算左右方向的差分。因此

$$
\begin{aligned}
\left(\mathbf{T}\mathbf{X}\right)_{22}&=2x_{22}-x_{12}-x_{32},\\
\left(\mathbf{X}\mathbf{T}\right)_{22}&=2x_{22}-x_{21}-x_{23}.
\end{aligned}
$$ {numbered=false}

由 $\mathbf{T}^{\mathsf{T}}=\mathbf{T}$，两项相加再向量化得到 $\left(\mathbf{T}\oplus \mathbf{T}\right)\vecop\left(\mathbf{X}\right)$。第 $5$ 行在第 $5$ 列填 $4$，在第 $2,4,6,8$ 列填 $-1$。完整矩阵见 @ref(ex-ma-104)。
:::

::: exercise {#ex-ma-grid-edge title="一列的末点"}
对同一网格，写出编号 $3$ 对应的方程左端，并说明为什么不能直接把编号加一作为邻点。
:::

::: solution {fold="closed"}
编号 $3$ 位于左下角。上方为 $2$，右方为 $6$，下方与左方取边界值零。左端是 $4v_3-v_2-v_6$。编号 $4$ 已换到第二列的顶端，故第 $3$ 行第 $4$ 列是零。
:::

### 西尔维斯特方程的唯一解条件

给定 $m$ 阶方阵 $\mathbf{A}$、$n$ 阶方阵 $\mathbf{B}$ 和 $\mathbf{C}\in\CC^{m\times n}$，西尔维斯特方程（Sylvester equation）要求出 $\mathbf{X}\in\CC^{m\times n}$，使

$$
\mathbf{A}\mathbf{X}+\mathbf{X}\mathbf{B}=\mathbf{C}.
$$ {#eq-ma-sylvester}

在 @ref(eq-ma-vec-id) 中分别令右因子和左因子为单位矩阵，得到

$$
\begin{aligned}
\vecop\left(\mathbf{A}\mathbf{X}\right)&=\left(\mathbf{I}_n\otimes \mathbf{A}\right)\mathbf{v},\\
\vecop\left(\mathbf{X}\mathbf{B}\right)&=\left(\mathbf{B}^{\mathsf{T}}\otimes \mathbf{I}_m\right)\mathbf{v}.
\end{aligned}
$$ {numbered=false}

因此系数矩阵是 $\mathbf{K}=\mathbf{B}^{\mathsf{T}}\oplus \mathbf{A}$。转置不改变特征多项式，故 $\mathbf{K}$ 的特征值是 $\mathbf{A}$ 与 $\mathbf{B}$ 的特征值之和。向量化是一一对应，对每个 $\mathbf{C}$ 都有唯一解等价于 $\mathbf{K}$ 可逆，即

$$
\sigma\left(\mathbf{A}\right)\cap\sigma\left(-\mathbf{B}\right)=\varnothing.
$$ {#eq-ma-sylvester-cond}

若两谱相交，则齐次方程有非零解。此时要看 $\vecop\left(\mathbf{C}\right)$ 是否属于 $\mathbf{K}$ 的像空间，才能区分无穷多解与无解。

::: example {#ex-ma-sylvester-entries title="改变一个对角元时解怎样变化"}
取 $\mathbf{A}=\diag\left(1,2\right)$，$\mathbf{B}=\diag\left(3,4\right)$，$\mathbf{C}$ 的元素均为 $1$。左乘按行缩放，右乘按列缩放，故 $\left(a_{ii}+b_{jj}\right)x_{ij}=1$，解为

$$
\mathbf{X}=\begin{bmatrix}1/4&1/5\\1/5&1/6\end{bmatrix}.
$$ {numbered=false}

将 $b_{11}$ 改为 $-1$，左上角要求 $0x_{11}=1$，无解。若再将 $c_{11}$ 改为零，$x_{11}$ 可任取，其余三个元素仍唯一确定。
:::

更一般地，对 $\displaystyle\sum_k \mathbf{A}_k\mathbf{X}\mathbf{B}_k=\mathbf{C}$，系数矩阵为 $\displaystyle \mathbf{K}=\sum_k \mathbf{B}_k^{\mathsf{T}}\otimes \mathbf{A}_k$。先比较 $\mathbf{K}$ 与增广矩阵的秩判断相容性。相容时解唯一当且仅当 $\mathbf{K}$ 满列秩 [@petersen-matrix-cookbook]。

### 怎样避开大规模的系数矩阵

直接对 $mn$ 阶稠密系统消元，运算量为 $O\left(m^3n^3\right)$。巴特尔斯–斯图尔特算法（Bartels–Stewart algorithm）利用两个小矩阵的舒尔分解 [@golub-vanloan]。沿用前面的 $\mathbf{U},\mathbf{V},\mathbf{S},\mathbf{T}$，记 $\mathbf{Y}=\mathbf{U}^{\mathrm{H}}\mathbf{X}\mathbf{V}$，$\mathbf{F}=\mathbf{U}^{\mathrm{H}}\mathbf{C}\mathbf{V}$。将原方程左乘 $\mathbf{U}^{\mathrm{H}}$、右乘 $\mathbf{V}$，得 $\mathbf{S}\mathbf{Y}+\mathbf{Y}\mathbf{T}=\mathbf{F}$。按列写为

$$
\left(\mathbf{S}+t_{jj}\mathbf{I}_m\right)\mathbf{y}_j
=\mathbf{f}_j-\sum_{i<j}t_{ij}\mathbf{y}_i.
$$ {numbered=false}

右端只用到已经求出的列。由 @ref(eq-ma-sylvester-cond)，满足唯一解条件时，左侧上三角矩阵的对角元均非零。按列从左至右、每列从下至上回代，再还原 $\mathbf{X}=\mathbf{U}\mathbf{Y}\mathbf{V}^{\mathrm{H}}$。连同分解和换基，运算量为 $O\left(m^3+n^3\right)$。

::: example {#exa-ma-sylvester-triangular title="第二列为什么要减去第一列"}
令 $\mathbf{S}=\diag\left(1,2\right)$，$\mathbf{T}=\begin{bmatrix}1&2\\0&1\end{bmatrix}$，$\mathbf{F}=\begin{bmatrix}2&4\\3&5\end{bmatrix}$。第一列解得 $\mathbf{y}_1=\begin{bmatrix}1&1\end{bmatrix}^{\mathsf{T}}$。第二列的右端为 $\mathbf{f}_2-2\mathbf{y}_1=\begin{bmatrix}2&3\end{bmatrix}^{\mathsf{T}}$，故 $\mathbf{y}_2=\mathbf{y}_1$。代回时，$\mathbf{Y}\mathbf{T}$ 的第二列是 $3\mathbf{y}_1$，与 $\mathbf{S}\mathbf{Y}$ 的第二列相加正好得到 $\mathbf{f}_2$。
:::

## 稳定性与李雅普诺夫方程 {#sec-ma-lyap-energy}

对实方阵 $\mathbf{A}$，连续系统 $\dot{\mathbf{x}}=\mathbf{A}\mathbf{x}$ 的状态由 $\mathrm e^{\mathbf{A}t}$ 推进，离散系统 $\mathbf{x}_{k+1}=\mathbf{A}\mathbf{x}_k$ 的状态由 $\mathbf{A}^k$ 推进。两者都可以用二次型 $\mathcal{V}\left(\mathbf{x}\right)=\mathbf{x}^{\mathsf{T}}\mathbf{P}\mathbf{x}$ 衡量偏离原点的程度。给定对称正定矩阵 $\mathbf{Q}$，希望每单位时间或每一步损失的能量由 $\mathbf{x}^{\mathsf{T}}\mathbf{Q}\mathbf{x}$ 给出。连续情形要对能量求导，离散情形则要计算相邻两步的差。

::: theorem {#thm-ma-lyapunov title="连续与离散时间的李雅普诺夫判据（Lyapunov criterion）"}
设 $\mathbf{A}\in\RR^{n\times n}$。下列两条判据中的 $\mathbf{Q}$ 和 $\mathbf{P}$ 都取实对称矩阵。

**连续时间**　$\mathbf{A}$ 的全部特征值实部严格为负（称为赫尔维茨稳定，Hurwitz stable），当且仅当对每个 $\mathbf{Q}\succ0$，方程

$$
\mathbf{A}^{\mathsf{T}}\mathbf{P}+\mathbf{P}\mathbf{A}=-\mathbf{Q}
$$ {#eq-ma-lyap-cont}

都有唯一的正定解。该解为

$$
\mathbf{P}=\int_0^\infty\mathrm e^{\mathbf{A}^{\mathsf{T}}t}\mathbf{Q}\mathrm e^{\mathbf{A}t}\dif t.
$$ {numbered=false}

**离散时间**　$\rho\left(\mathbf{A}\right)<1$ 当且仅当对每个 $\mathbf{Q}\succ0$，斯坦方程（Stein equation）

$$
\mathbf{A}^{\mathsf{T}}\mathbf{P}\mathbf{A}-\mathbf{P}=-\mathbf{Q}
$$ {#eq-ma-lyap-disc}

都有唯一的正定解。该解为

$$
\mathbf{P}=\sum_{k=0}^\infty\left(\mathbf{A}^k\right)^{\mathsf{T}}\mathbf{Q}\mathbf{A}^k.
$$ {numbered=false}

在两个判据的逆向推理中，只要找到一对满足相应方程的 $\mathbf{P},\mathbf{Q}\succ0$ 就够了。
:::

::: proof
**连续时间的构造**　设 $\mathbf{A}$ 赫尔维茨稳定。由 @ref(sec-ma-exp-systems)，每个若尔当块的指数都可写成指数函数与矩阵多项式的乘积。取 $\alpha>0$ 小于所有特征值实部绝对值的最小值，则对某个常数 $c>0$，有 $\left\|\mathrm e^{\mathbf{A}t}\right\|_2\le c\mathrm e^{-\alpha t}$，$t\ge0$。这是因为多项式乘以剩余的衰减指数在半轴上有界。

记 $\mathbf{F}\left(t\right)=\mathrm e^{\mathbf{A}^{\mathsf{T}}t}\mathbf{Q}\mathrm e^{\mathbf{A}t}$。其范数至多为 $c^2\left\|\mathbf{Q}\right\|_2\mathrm e^{-2\alpha t}$，所以积分绝对收敛。每个被积矩阵都对称半正定。对任意非零 $\mathbf{x}$，连续函数 $\mathbf{x}^{\mathsf{T}}\mathbf{F}\left(t\right)\mathbf{x}$ 在零点严格为正，故积分也严格为正。由 @ref(prop-ma-expm) 求导得

$$
\begin{aligned}
\mathbf{F}'\left(t\right)&=\mathbf{A}^{\mathsf{T}}\mathbf{F}\left(t\right)+\mathbf{F}\left(t\right)\mathbf{A},\\
\mathbf{A}^{\mathsf{T}}\mathbf{P}+\mathbf{P}\mathbf{A}&=\int_0^\infty \mathbf{F}'\left(t\right)\dif t\\
&=0-\mathbf{F}\left(0\right)=-\mathbf{Q}.
\end{aligned}
$$ {numbered=false}

$\mathbf{A}^{\mathsf{T}}$ 与 $\mathbf{A}$ 的任意两个特征值之和实部为负，故由 @ref(eq-ma-sylvester-cond) 得唯一性。

**连续时间的逆向推理**　取任一复特征对 $\mathbf{A}\mathbf{v}=\lambda\mathbf{v}$，$\mathbf{v}\ne0$。由于 $\mathbf{A}$ 是实矩阵，$\mathbf{v}^{\mathrm{H}}\mathbf{A}^{\mathsf{T}}=\overline\lambda \mathbf{v}^{\mathrm{H}}$。将 @ref(eq-ma-lyap-cont) 两侧夹在 $\mathbf{v}^{\mathrm{H}}$ 与 $\mathbf{v}$ 之间，得

$$
2\operatorname{Re}\left(\lambda\right)\mathbf{v}^{\mathrm{H}}\mathbf{P}\mathbf{v}=-\mathbf{v}^{\mathrm{H}}\mathbf{Q}\mathbf{v}<0.
$$ {numbered=false}

由 $\mathbf{v}^{\mathrm{H}}\mathbf{P}\mathbf{v}>0$ 得 $\operatorname{Re}\left(\lambda\right)<0$。

**离散时间的构造**　若 $\rho\left(\mathbf{A}\right)<1$，取 $\rho\left(\mathbf{A}\right)<r<1$。由 @ref(thm-ma-neumann-gelfand)，充分大的 $k$ 满足 $\left\|\mathbf{A}^k\right\|_2\le r^k$。级数尾项的范数由 $\left\|\mathbf{Q}\right\|_2 r^{2k}$ 控制。每项对称半正定，首项 $\mathbf{Q}$ 正定，故和 $\mathbf{P}$ 正定。将前 $N+1$ 项之和记为 $\mathbf{P}_N$，相邻项相消给出

$$
\begin{aligned}
&\mathbf{A}^{\mathsf{T}}\mathbf{P}_N \mathbf{A}-\mathbf{P}_N\\
&\quad=\left(\mathbf{A}^{N+1}\right)^{\mathsf{T}}\mathbf{Q}\mathbf{A}^{N+1}-\mathbf{Q}.
\end{aligned}
$$ {numbered=false}

令 $N$ 趋于无穷即得 @ref(eq-ma-lyap-disc)。若两解之差为 $\mathbf{D}$，则反复代入齐次方程得 $\mathbf{D}=\left(\mathbf{A}^k\right)^{\mathsf{T}}\mathbf{D}\mathbf{A}^k$。右端趋于零，故 $\mathbf{D}=0$。

**离散时间的逆向推理**　对同样的复特征对，由 @ref(eq-ma-lyap-disc) 得

$$
\left(\left|\lambda\right|^2-1\right)\mathbf{v}^{\mathrm{H}}\mathbf{P}\mathbf{v}=-\mathbf{v}^{\mathrm{H}}\mathbf{Q}\mathbf{v}<0.
$$ {numbered=false}

因此每个特征值的模都严格小于一。
:::

沿连续轨迹有 $\dot{\mathcal{V}}=-\mathbf{x}^{\mathsf{T}}\mathbf{Q}\mathbf{x}$，沿离散轨迹有 $\mathcal{V}\left(\mathbf{x}_{k+1}\right)-\mathcal{V}\left(\mathbf{x}_k\right)=-\mathbf{x}_k^{\mathsf{T}}\mathbf{Q}\mathbf{x}_k$。令 $\gamma=\lambda_{\min}\left(\mathbf{Q}\right)/\lambda_{\max}\left(\mathbf{P}\right)>0$。由二次型上下界，连续时 $\dot{\mathcal{V}}\le-\gamma\mathcal{V}$，离散时下一步能量至多为当前的 $1-\gamma$ 倍（此时 $\mathbf{P}\succeq \mathbf{Q}$）。结合 $\mathcal{V}\left(\mathbf{x}\right)\ge\lambda_{\min}\left(\mathbf{P}\right)\left\|\mathbf{x}\right\|_2^2$，两种情形下状态均趋于零。

::: example {#exa-ma-time-contrast title="同一个系数在两种时间模型中"}
标量 $a=-2$ 给出连续解 $x\left(t\right)=\mathrm e^{-2t}x\left(0\right)$ 和离散解 $x_k=\left(-2\right)^k x_0$。取 $q=1$，连续方程为 $-4p=-1$，得到 $p=1/4$。离散方程为 $3p=-1$，唯一解 $p=-1/3$ 无法给出正定能量。方程有唯一解本身不足以判定稳定。
:::

::: exercise {#ex-ma-lyap-blind title="半正定的损耗能否排除不稳定方向"}
在连续时间取 $\mathbf{A}=\diag\left(-1,1\right)$、$\mathbf{Q}=\diag\left(2,0\right)$。能否找到 $\mathbf{P}\succ0$ 满足 @ref(eq-ma-lyap-cont)？这时第二个坐标如何变化？
:::

::: solution {fold="closed"}
不能。第二个对角元给出 $2p_{22}=0$，与正定性矛盾。若第二个坐标的初值非零，其绝对值按 $\mathrm e^t$ 增长。若把 $\mathbf{A}$ 的第二个对角元改为零，则 $\mathbf{P}=\mathbf{I}_2$ 满足方程，但第二个坐标保持初值。可见只要求 $\mathbf{Q}\succeq0$ 时，即使找到正定解也不能保证渐近稳定。
:::

## 控制与半正定规划（选读） {#sec-ma-control-lmi}

### 反馈如何改变稳定性

对连续系统 $\dot{\mathbf{x}}=\mathbf{A}\mathbf{x}+\mathbf{B}\mathbf{u}$，输出为 $\mathbf{y}=\mathbf{C}\mathbf{x}$。状态反馈 $\mathbf{u}=-\mathbf{K}\mathbf{x}$ 将系统矩阵改为 $\mathbf{A}-\mathbf{B}\mathbf{K}$。若存在 $\mathbf{K}$ 使它赫尔维茨稳定，称 $\left(\mathbf{A},\mathbf{B}\right)$ 可稳定（stabilizable）。若存在 $\mathbf{L}$ 使 $\mathbf{A}-\mathbf{L}\mathbf{C}$ 赫尔维茨稳定，称 $\left(\mathbf{C},\mathbf{A}\right)$ 可检测（detectable）。

更强的要求是能通过输入从零到达任意状态（可控，controllable），或能从已知输入和一段输出唯一确定初态（可观，observable）。对 $n$ 维线性定常系统，可分别检验

$$
\begin{aligned}
\mathcal{C}&=\begin{bmatrix}\mathbf{B}&\mathbf{A}\mathbf{B}&\cdots&\mathbf{A}^{n-1}\mathbf{B}\end{bmatrix},\\
\mathcal{O}&=\begin{bmatrix}\mathbf{C}\\\mathbf{C}\mathbf{A}\\\vdots\\\mathbf{C}\mathbf{A}^{n-1}\end{bmatrix}
\end{aligned}
$$ {numbered=false}

的秩是否为 $n$。说明如下。对任意终止时刻 $\tau>0$，从零出发能到达的状态组成子空间，由 @ref(prop-ma-expm) 给出其元素

$$
\int_0^\tau \mathrm e^{\mathbf{A}\left(\tau-t\right)}\mathbf{B}\mathbf{u}\left(t\right)\dif t.
$$ {numbered=false}

向量 $\mathbf{z}$ 与全部这些积分正交，等价于 $\mathbf{z}^{\mathsf{T}}\mathrm e^{\mathbf{A}s}\mathbf{B}$ 在 $0\le s\le\tau$ 上恒为零。必要性可令输入等于该行向量在 $s=\tau-t$ 处的转置，使内积变为平方范数的积分。在零点逐阶求导，再用 @ref(thm-ma-cayley-hamilton) 和指数级数反推，等价于 $\mathbf{z}^{\mathsf{T}}\mathcal{C}=0$。故可达空间等于 $\mathcal{C}$ 的列空间。同理，同一输入下两个初态之差 $\mathbf{z}$ 无法由输出区分，等价于 $\mathbf{C}\mathrm e^{\mathbf{A}t}\mathbf{z}$ 恒为零，即 $\mathcal{O}\mathbf{z}=0$。见 @ref(ex-ma-111)。

### 从配方得到黎卡提方程

线性二次型调节器（linear quadratic regulator，LQR）给定初态 $\mathbf{x}_0$，求使下列代价最小的输入，其中 $\mathbf{Q}\succeq0$、$\mathbf{R}\succ0$ 为实对称矩阵。

$$
J=\int_0^\infty\left(\mathbf{x}^{\mathsf{T}}\mathbf{Q}\mathbf{x}+\mathbf{u}^{\mathsf{T}}\mathbf{R}\mathbf{u}\right)\dif t.
$$ {numbered=false}

取对称矩阵 $\mathbf{P}$，令 $\mathbf{K}=\mathbf{R}^{-1}\mathbf{B}^{\mathsf{T}}\mathbf{P}$。将 $\mathcal{V}\left(\mathbf{x}\right)=\mathbf{x}^{\mathsf{T}}\mathbf{P}\mathbf{x}$ 的导数加到被积函数中，交叉项为 $2\mathbf{u}^{\mathsf{T}}\mathbf{R}\mathbf{K}\mathbf{x}$。要使和恰为一个完全平方项，须有 $\mathbf{A}^{\mathsf{T}}\mathbf{P}+\mathbf{P}\mathbf{A}+\mathbf{Q}=\mathbf{K}^{\mathsf{T}}\mathbf{R}\mathbf{K}$，即连续时间代数黎卡提方程（algebraic Riccati equation，ARE）

$$
\begin{aligned}
&\mathbf{A}^{\mathsf{T}}\mathbf{P}+\mathbf{P}\mathbf{A}+\mathbf{Q}\\
&\quad- \mathbf{P}\mathbf{B}\mathbf{R}^{-1}\mathbf{B}^{\mathsf{T}}\mathbf{P}=0.
\end{aligned}
$$ {#eq-ma-are}

无限时域 LQR 的存在性结论见 [X. Chen 的线性系统讲义（LQ，第 25 页）](https://faculty.washington.edu/chx/teaching/me547/UW_ME547_reader_notes_Chen2025-dark.pdf#page=300)。若 $\left(\mathbf{A},\mathbf{B}\right)$ 可稳定且 $\left(\mathbf{Q}^{1/2},\mathbf{A}\right)$ 可检测，则存在唯一使 $\mathbf{A}-\mathbf{B}\mathbf{K}$ 赫尔维茨稳定的半正定解。下面验证它为何给出最优反馈。

记 $J_\tau$ 为截至 $\tau$ 的代价，$\mathbf{w}=\mathbf{u}+\mathbf{K}\mathbf{x}$。积分得

$$
\begin{aligned}
J_\tau&=\mathcal{V}\left(\mathbf{x}_0\right)-\mathcal{V}\left(\mathbf{x}\left(\tau\right)\right)\\
&\quad+\int_0^\tau \mathbf{w}^{\mathsf{T}}\mathbf{R}\mathbf{w}\dif t.
\end{aligned}
$$ {numbered=false}

任何有限代价输入都使 $\mathbf{u}$ 和 $\mathbf{Q}^{1/2}\mathbf{x}$ 平方可积。取 $\mathbf{L}$ 使 $\mathbf{H}=\mathbf{A}-\mathbf{L}\mathbf{Q}^{1/2}$ 赫尔维茨稳定，则 $\dot{\mathbf{x}}=\mathbf{H}\mathbf{x}+\mathbf{f}$，其中 $\mathbf{f}=\mathbf{B}\mathbf{u}+\mathbf{L}\mathbf{Q}^{1/2}\mathbf{x}$ 也平方可积。由常数变易公式，初态和任意固定时刻之前的输入贡献都指数衰减。其后输入的贡献由柯西–施瓦茨不等式控制，至多为 $\mathrm e^{\mathbf{H}t}$ 在正半轴上的谱范数的平方积分开方乘以 $\mathbf{f}$ 在该时刻之后的平方积分开方。后者可任意小，故 $\mathbf{x}\left(\tau\right)\to0$。

令 $\tau\to\infty$，得到 $J\ge\mathcal{V}\left(\mathbf{x}_0\right)$。反馈 $\mathbf{u}=-\mathbf{K}\mathbf{x}$ 使闭环稳定且平方项恒为零，恰好取到下界。@ref(ex-ma-110) 将用闭环特征值排除另一个代数解。

### 线性矩阵不等式怎样表示稳定条件

给定同阶埃尔米特矩阵 $\mathbf{F}_0,\ldots,\mathbf{F}_m$ 和实变量 $x_i$，线性矩阵不等式（linear matrix inequality，LMI）形如

$$
\mathbf{F}_0+\sum_{i=1}^m x_i \mathbf{F}_i\succeq0.
$$ {numbered=false}

两个可行点作凸组合后，左侧也作相同的凸组合，仍半正定。在线性矩阵不等式约束下最小化线性目标，就得到半正定规划（semidefinite program，SDP）[@boyd-vandenberghe-convex]。

::: example {#exa-ma-lyap-scale title="如何将严格不等式改写为闭约束"}
固定 $\mathbf{A}$，记 $\mathbf{G}\left(\mathbf{P}\right)=-\mathbf{A}^{\mathsf{T}}\mathbf{P}-\mathbf{P}\mathbf{A}$。要判断是否存在 $\mathbf{P}\succ0$ 使 $\mathbf{G}\left(\mathbf{P}\right)\succ0$，可改求

$$
\mathbf{P}\succeq \mathbf{I},\qquad \mathbf{G}\left(\mathbf{P}\right)\succeq \mathbf{I}.
$$ {numbered=false}

若原问题可行，取 $\mathbf{P}$ 和 $\mathbf{G}\left(\mathbf{P}\right)$ 最小特征值中较小者 $\delta>0$。由线性性，$\mathbf{P}/\delta$ 满足两条新约束。逆向显然成立。这一步利用了可行性的齐次缩放。若还要最小化迹，改变下界可能改变最优值，须保留题目指定的常数。见 @ref(ex-ma-112)。
:::
