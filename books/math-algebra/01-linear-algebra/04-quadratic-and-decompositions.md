---
id: ch-la-decompositions
title: 二次型、正定矩阵与矩阵分解
---

# 二次型、正定矩阵与矩阵分解

消元记录了哪些倍数？投影留下了哪些方向？想用更少的数据保存一个变换，应保留什么？对应这三个问题，本章分别展开三角分解、正交分解和奇异值分解 [@strang-la; @horn-johnson-matrix]。

## 二次型、正定性与瑞利商 {#sec-la-quadratic}

### 二次型与定性判据

实向量 $\mathbf{x} \in \RR^n$ 的二次齐次多项式 $f\left(\mathbf{x}\right) = \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}$ 称为二次型（Quadratic Form）。由于标量等于自身转置，对任意实方阵 $\mathbf{A}$ 恒有 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} = \mathbf{x}^{\mathsf{T}} \left(\frac{\mathbf{A} + \mathbf{A}^{\mathsf{T}}}{2}\right) \mathbf{x}$，因此在不失一般性的前提下，研究实二次型一律约定系数矩阵 $\mathbf{A}$ 为实对称矩阵。

::: definition {#def-la-definiteness title="实对称矩阵的定性分类"}
设 $A\in\RR^{n\times n}$ 为实对称矩阵。@ref(tab-la-definiteness) 列出五种符号条件。它们有重叠，正定蕴含半正定，负定蕴含半负定。零矩阵既半正定又半负定。表中记 $q=x^{\mathsf T}Ax$，前四行的二次型条件须对每个非零向量 $x$ 成立。
:::

::: table {#tab-la-definiteness caption="实对称矩阵的定性分类、记号与特征值判据"}
| 类别 | 记号 | 二次型 | 特征值 |
| --- | --- | --- | --- |
| 正定（PD） | $A\succ0$ | $q>0$ | 全为正 |
| 半正定（PSD） | $A\succeq0$ | $q\ge0$ | 全非负 |
| 负定（ND） | $A\prec0$ | $q<0$ | 全为负 |
| 半负定（NSD） | $A\preceq0$ | $q\le0$ | 全非正 |
| 不定 | — | 可正可负 | 有正有负 |
:::

缩写 PD、PSD 分别来自 positive definite、positive semidefinite。将 positive 换为 negative 就得到 ND 和 NSD。不定的英文是 indefinite。

由 @ref(thm-la-spectral)，令 $A=Q\Lambda Q^{\mathsf T}$、$y=Q^{\mathsf T}x$，则 $x^{\mathsf T}Ax=\displaystyle\sum_i\lambda_i y_i^2$。特征值的符号限制了二次型的取值，反过来令 $x$ 依次取各单位特征向量即可读出每个 $\lambda_i$ 的符号。

观察 @ref(fig-la-quad-forms)。对正常数 $c$，$x^2+2y^2=c$ 是椭圆，$x^2=c$ 是两条平行线。$x^2-y^2=c$ 在 $c\ne0$ 时是双曲线，在 $c=0$ 时是两条相交直线。

![三个平面上的二次型等值线，分别为椭圆、平行线和双曲线](../assets/figures/la-quadratic.svg) {#fig-la-quad-forms caption="左图沿任意非零方向都取正值。中图沿纵轴取零。右图在两条对角线上取零，跨过它们时改变符号。"}

无需求解特征值即可直接判定正定性的经典工具是西尔维斯特判据。

::: theorem {#thm-la-sylvester title="西尔维斯特判据（Sylvester's Criterion）"}
实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$ 正定，当且仅当其全部 $n$ 个顺序主子式（Leading Principal Minors）严格大于零：

$$
\det A_{1:k,1:k}>0,\quad 1\le k\le n.
$$ {#eq-la-sylvester}

相应地，$\mathbf{A}$ 半正定当且仅当其全部主子式（包括所有非顺序主子式，共 $2^n - 1$ 个）均非负。
:::

::: proof
**正定情形**　主子矩阵由同一组行、列指标截取，顺序主子矩阵取前 $k$ 个指标。若 $A$ 正定，把向量在未选位置补零就知每个主子矩阵都正定，由谱定理其行列式为正。

反之，设顺序主子式 $\Delta_k>0$，约定 $\Delta_0=1$。一阶时结论显然。高阶时记首元为 $a=\Delta_1$，分块得

$$
A=\begin{bmatrix}a&b^{\mathsf T}\\b&C\end{bmatrix},
\quad S=C-bb^{\mathsf T}/a.
$$ {numbered=false}

由 @ref(prop-la-schur-det)，$S$ 的第 $j$ 个顺序主子式为 $\Delta_{j+1}/a>0$，归纳可知 $S$ 正定。配方后原二次型为 $a\left(t+b^{\mathsf T}y/a\right)^2+y^{\mathsf T}Sy$，其中 $t$ 是首分量。它仅在 $y=0,t=0$ 时为零。逐层使用相同的分块消元，便得到 $A=LDL^{\mathsf T}$，各顺序主子式等于对应前缀主元之积，故 $d_k=\Delta_k/\Delta_{k-1}$。

**半正定情形**　必要性仍由补零得到。反之，对任一 $k$ 阶顺序主子矩阵 $B$，按列展开 $\det\left(B+tI\right)$。若选指标集 $J$ 上的列来自 $B$，其余列来自 $tI$，沿这些单位向量列展开得 $t^{k-\left|J\right|}\det B_{J,J}$。每项都非负，空集项为 $t^k$，故 $t>0$ 时 $A+tI$ 的全部顺序主子式为正。对任意固定 $x$，令 $t$ 趋于零，得 $x^{\mathsf T}Ax\ge0$。
:::

::: example {#ex-la-psd-leading title="只查顺序主子式不足以判定半正定"}
取 $A=\diag\left(0,-1\right)$。两个顺序主子式均为零，但第二个一阶主子式是 $-1$。取 $x=e_2$ 就有 $x^{\mathsf T}Ax=-1$。
:::

将特征值、二次型、行列式、高斯消元主元与矩阵分解融会贯通，便得到 Gilbert Strang 概括的实对称正定矩阵五项等价判据[@strang-la]。

::: theorem {#thm-la-pd-five-tests title="实对称矩阵正定性的五项等价判据"}
对实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$，以下五条命题两两等价：

1. **能量（二次型）判据**：对任意非零向量 $\mathbf{x} \in \RR^n$，恒有 $\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x} > 0$；
2. **特征值判据**：$\mathbf{A}$ 的全部 $n$ 个实特征值严格大于零（$\lambda_1, \dots, \lambda_n > 0$）；
3. **行列式判据**：$\mathbf{A}$ 的全部 $n$ 个顺序主子式严格大于零（@ref(thm-la-sylvester)）；
4. **主元判据**：无需行交换即可完成高斯消元，且全部 $n$ 个主元严格大于零（即 $\mathbf{A} = \mathbf{L}\mathbf{D}\mathbf{L}^{\mathsf{T}}$ 中对角阵 $\mathbf{D} \succ \mathbf{0}$，相邻顺序主子式之比 $d_k = \det\left(\mathbf{A}_{1:k, 1:k}\right) / \det\left(\mathbf{A}_{1:k-1, 1:k-1}\right) > 0$）；
5. **因子分解判据**：存在列满秩矩阵 $\mathbf{R} \in \RR^{m \times n}$ 使得 $\mathbf{A} = \mathbf{R}^{\mathsf{T}} \mathbf{R}$（如 Cholesky 分解 $\mathbf{A} = \mathbf{L}\mathbf{L}^{\mathsf{T}}$， @ref(thm-la-cholesky)）。
:::

::: proof
前四项的等价性由谱定理和 @ref(thm-la-sylvester) 的证明得到。若 $A=LDL^{\mathsf T}$ 且 $D$ 正定，可取 $R=D^{1/2}L^{\mathsf T}$。反过来，对任意满列秩的 $R$，即使它不是方阵，非零向量 $x$ 仍满足 $Rx\ne0$，故 $x^{\mathsf T}R^{\mathsf T}Rx>0$。
:::

::: example {#ex-la-check-positive title="顺序主子式判据与配方法"}
取 $\mathbf H=\begin{bmatrix}2&1\\1&2\end{bmatrix}$。两个顺序主子式为 $2$ 和 $3$，故正定。直接配方也能看到原因。

$$
\begin{aligned}
&2x^2+2xy+2y^2\\
&=2\left(x+\frac y2\right)^2+\frac32y^2.
\end{aligned}
$$ {numbered=false}

只有 $x=y=0$ 时两项才同时为零。换成 @ref(eq-la-running-matrix) 的 $\mathbf A$，二次型为 $\left(x+2y\right)^2$，整条 $x=-2y$ 上都取零，所以它只满足半正定条件。
:::

作可逆换元 $x=Py$ 时，二次型矩阵变为 $P^{\mathsf T}AP$。西尔维斯特惯性定律（Sylvester's law of inertia）断言正、负、零特征值的个数在这种合同变换下不变，证明见 @ref(ex-la-70)。因此当 $A=LDL^{\mathsf T}$ 且 $L$ 可逆、$D$ 对角时，可直接数 $D$ 的正负对角元。若 $D$ 含二阶对角块，则需数各块的正负特征值。

当 $A$ 正定时，$x^{\mathsf T}Ax=1$ 在特征坐标下化为 $\displaystyle\sum_i\lambda_i y_i^2=1$，半轴长为 $1/\sqrt{\lambda_i}$。在最优化中，若二阶连续可微函数在内点的梯度为零、海森矩阵正定，二阶泰勒展开的二次项至少为最小特征值乘以位移长度平方的一半，因而在充分小的非零位移下压过高阶余项，该点为严格局部极小点。

由任意矩阵 $\mathbf{A} \in \RR^{m \times n}$ 构造的格拉姆矩阵 $\mathbf{G} = \mathbf{A}^{\mathsf{T}} \mathbf{A}$ 恒满足 $\mathbf{x}^{\mathsf{T}} \mathbf{G} \mathbf{x} = \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 \geq 0$，故必对称半正定；且 $\mathbf{G} \succ \mathbf{0}$ 当且仅当 $\ker\left(\mathbf{A}\right) = \left\{\mathbf{0}\right\}$（即 $\mathbf{A}$ 满列秩）。在全部 $n$ 阶实对称矩阵空间 $\mathbb{S}^n$ 上，引入勒夫纳偏序（Löwner Partial Order）：定义 $\mathbf{A} \succeq \mathbf{B} \iff \mathbf{A} - \mathbf{B} \succeq \mathbf{0}$。容易验证它满足自反性、反对称性与传递性，因而是 $\mathbb{S}^n$ 上的偏序关系（参见 @ref(math-foundations::def-sets-orders)），它是半正定规划（SDP）与协方差比较的基本语言[@boyd-vandenberghe-convex]。

### 圆锥曲线的中心与主轴 {#sec-la-conic-axes}

平面上含一次项的二次方程可用 @ref(eq-la-homogeneous, text="齐次坐标") 写成一个二次型。设 $x=\left(x_1,x_2\right)^{\mathsf T}$，$H$ 是二阶实对称矩阵，令 $z=\left(x_1,x_2,1\right)^{\mathsf T}$。则

$$
\begin{aligned}
&x^{\mathsf T}Hx+2d^{\mathsf T}x+f\\
&=z^{\mathsf T}\begin{bmatrix}H&d\\d^{\mathsf T}&f\end{bmatrix}z.
\end{aligned}
$$ {numbered=false}

若 $H\succ0$，令 $c=-H^{-1}d$，$r=d^{\mathsf T}H^{-1}d-f$。配方后，原式为零等价于 $\left(x-c\right)^{\mathsf T}H\left(x-c\right)=r$。先平移到中心，再沿特征向量选坐标轴。若 $H=Q\Lambda Q^{\mathsf T}$，则 $y=Q^{\mathsf T}\left(x-c\right)$ 满足

$$
\lambda_1 y_1^2+\lambda_2 y_2^2=r.
$$ {numbered=false}

当 $r>0$ 时两条半轴的长度为 $\sqrt{r/\lambda_i}$。若 $r=0$，只剩中心一点。若 $r<0$，没有实点。

::: example {#exa-la-ellipse-center title="平移与旋转各消去哪一项"}
取 $H=\begin{bmatrix}2&1\\1&2\end{bmatrix}$，$d=\left(-2,-1\right)^{\mathsf T}$，$f=-1$。平移到 $c=\left(1,0\right)^{\mathsf T}$，一次项消失，右端为 $3$。再沿 $\left(1,1\right)^{\mathsf T}$ 与 $\left(-1,1\right)^{\mathsf T}$ 的单位方向取坐标，交叉项消失，得到 $3y_1^2+y_2^2=3$。较小的特征值对应长轴，长半轴为 $\sqrt3$。

若给定的是协方差矩阵，等密度椭球的二次型系数用的是它的逆。此时较大的方差对应长轴。见 @ref(math-probability::def-prob-mahalanobis, text="马氏距离")。
:::

### 瑞利商与库朗–菲舍尔极小极大定理

在单位球面上，二次型的最大值和最小值分别是最大和最小特征值。要得到中间的特征值，可以先限制允许的方向，再比较不同子空间上的极值。

::: definition {#def-la-rayleigh title="瑞利商（Rayleigh Quotient）"}
对实对称矩阵 $\mathbf{A} \in \RR^{n \times n}$ 与非零向量 $\mathbf{x} \in \RR^n$，定义瑞利商为

$$
R_{\mathbf{A}}\left(\mathbf{x}\right) = \frac{\mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{x}}{\mathbf{x}^{\mathsf{T}} \mathbf{x}}.
$$ {#eq-la-rayleigh}
:::

::: theorem {#thm-la-courant-fischer title="库朗–菲舍尔极小极大定理（Courant–Fischer Min-Max Theorem）"}
设实对称矩阵 $A\in\RR^{n\times n}$ 的特征值按降序排列为 $\lambda_1\ge\lambda_2\ge\cdots\ge\lambda_n$。对每个 $1\le k\le n$，记 $d=n-k+1$。让 $W,U$ 分别遍历 $\RR^n$ 中所有 $k$ 维和 $d$ 维子空间，则

$$
\begin{aligned}
\lambda_k &=\max_{\dim W=k}\min_{0\ne x\in W} R_A\left(x\right)\\
&=\min_{\dim U=d}\max_{0\ne x\in U} R_A\left(x\right).
\end{aligned}
$$ {#eq-la-courant-fischer}

特别地，取 $k = 1$ 与 $k = n$ 得瑞利商极值定理：

$$
\begin{aligned}
\min_{x\ne0}R_A\left(x\right)&=\lambda_n,\\
\max_{x\ne0}R_A\left(x\right)&=\lambda_1.
\end{aligned}
$$ {#eq-la-rayleigh-bounds}

上下界分别在对应于 $\lambda_1$ 与 $\lambda_n$ 的特征向量方向上取得。
:::

::: proof
由 @ref(thm-la-spectral)，取 $\mathbf{A}$ 的标准正交特征向量基 $\left\{\mathbf{q}_1, \dots, \mathbf{q}_n\right\}$ 使 $\mathbf{A}\mathbf{q}_i = \lambda_i \mathbf{q}_i$。对任意非零 $\displaystyle \mathbf{x} = \sum_{i=1}^n c_i \mathbf{q}_i$，由正交性得

$$
R_{\mathbf{A}}\left(\mathbf{x}\right) = \frac{\sum_{i=1}^n \lambda_i c_i^2}{\sum_{i=1}^n c_i^2}.
$$ {numbered=false}

瑞利商对非零数乘不变，在各非零子空间的单位球面上连续，故可在这些紧集上取得极值。先证 @ref(eq-la-courant-fischer) 第一式。取 $W_k=\Span\left(q_1,\ldots,q_k\right)$，对非零 $x\in W_k$ 有

$$
R_{\mathbf{A}}\left(\mathbf{x}\right) = \frac{\sum_{i=1}^k \lambda_i c_i^2}{\sum_{i=1}^k c_i^2} \geq \lambda_k,
$$ {numbered=false}

且在 $x=q_k$ 处取等。因此在 $W_k$ 上，瑞利商的最小值恰为 $\lambda_k$。

还需证明其他 $k$ 维子空间上的最小值不会更大。任取这样的子空间 $W$，令 $V_k=\Span\left(q_k,\ldots,q_n\right)$。由子空间维数公式，

$$
\begin{aligned}
\dim\left(W\cap V_k\right)
&=k+\left(n-k+1\right)\\
&\quad-\dim\left(W+V_k\right)\\
&\ge1.
\end{aligned}
$$ {numbered=false}

故存在非零向量 $\mathbf{x}_0 \in W \cap V_k$。由于 $\mathbf{x}_0 \in V_k$，其前 $k - 1$ 个系数为零，于是

$$
\begin{aligned}
\min_{\mathbf{x} \in W \setminus \left\{\mathbf{0}\right\}} R_{\mathbf{A}}\left(\mathbf{x}\right) &\leq R_{\mathbf{A}}\left(\mathbf{x}_0\right) \\
  &= \frac{\sum_{i=k}^n \lambda_i c_i^2}{\sum_{i=k}^n c_i^2} \\
  &\leq \lambda_k.
\end{aligned}
$$ {numbered=false}

因 $W$ 任意，外层最大值不超过 $\lambda_k$，而 $W_k$ 达到该值。再对 $-A$ 用第一式，把指标取为 $n-k+1$。对应特征值为 $-\lambda_k$，且 $R_{-A}=-R_A$，取负号后极大、极小互换，即得第二式。
:::

## 三角分解与正交三角分解 {#sec-la-lu-qr-chol}

选分解方法时，先看输入矩阵满足什么条件，再看想保留什么信息。 @ref(fig-la-five-factorizations) 并列展示了列行分解、三角分解、正交三角分解、对称特征分解与奇异值分解 [@hiranabe-art-la]。图中列行分解的 $R$ 取行最简形的非零行，$LU$ 假设消元无需换行，薄 $QR$ 的示意图取满列秩情形。

![五大核心矩阵分解直观图解：CR、LU、QR、对称特征分解与 SVD（引自 Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu，CC BY-NC 4.0）](../assets/figures/la_five_factorizations.png) {#fig-la-five-factorizations caption="五大核心矩阵分解直观图解：CR、LU、QR、对称特征分解与 SVD（图源：Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu）"}

::: table {#tab-la-decompositions caption="主流矩阵分解形式与适用条件总览"}
| **分解名称** | **矩阵形式** | **适用条件** |
| --- | --- | --- |
| 列–行秩分解（CR） | $\mathbf{A} = \mathbf{C}\mathbf{R}$ | 任意矩形矩阵（@ref(prop-la-cr-decomp)） |
| LU 与 LDU | $PA=LU$ | 方阵可配合行置换。主元均非零时可提出对角因子 $D$ |
| QR 分解 | $\mathbf{A} = \mathbf{Q}\mathbf{R}$ | 任意矩形矩阵 |
| Cholesky 分解 | $\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}}$ | 实对称正定矩阵（$\mathbf{A} \succ \mathbf{0}$） |
| 对称消元 | $PAP^{\mathsf T}=LDL^{\mathsf T}$ | 实对称阵，必要时 $D$ 含二阶块 |
| 特征分解 | $\mathbf{A} = \mathbf{P} \boldsymbol{\Lambda} \mathbf{P}^{-1}$ | 可对角化方阵（实对称阵为 $\mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$） |
| 奇异值分解（SVD） | $A=U\Sigma V^{\mathrm H}$ | 任意实或复矩阵，实情形用转置 |
| 舒尔分解（Schur） | $\mathbf{A} = \mathbf{Q} \mathbf{T} \mathbf{Q}^{\mathrm{H}}$ | 任意复方阵（实阵对应准上三角实舒尔形） |
| 若尔当标准形（Jordan） | $\mathbf{A} = \mathbf{P} \mathbf{J} \mathbf{P}^{-1}$ | 任意复方阵 |
| 极分解（Polar） | $\mathbf{A} = \mathbf{Q} \mathbf{H}$ | 任意矩阵（矩形情形 $\mathbf{Q}$ 为部分等距） |
| 非负矩阵分解（NMF） | $\mathbf{A} \approx \mathbf{W} \mathbf{H}$ | 元素非负矩阵 |
| FFT 蝶形分解 | 先置换，再作两次半长变换，最后合并 | 偶数阶离散傅里叶矩阵，见 @ref(prop-la-fft-factor) |
:::

### LU 分解与 QR 分解

高斯消元将实方阵化成上三角阵 $U$。不换行时，把第 $j$ 步消元的倍数记入单位下三角阵 $L$ 的第 $j$ 列，就有 $A=LU$。这是因为还原各步的乘积中，前因子的非对角项 $e_i e_j^{\mathsf T}$ 与后因子的非对角项 $e_k e_\ell^{\mathsf T}$ 满足 $j\le\ell<k$，故乘积为零，见 @ref(eq-la-elim-matrix)。

若需换行，同时交换 $L$ 中已记录的对应行部分。用 $P$ 记录全部行交换，得到 $PA=LU$。若当前对角元及其下方同列元素全为零，该步无需消元，乘子取零。奇异矩阵仍可分解，但不能据此保证回代时解唯一。

![置换矩阵、单位下三角矩阵与上三角矩阵的乘积](../assets/figures/la-plu-shape.png) {#fig-la-plu-shape caption="图中把置换写在等号右侧。若正文用 P 记录消元时的换行，图中还原行序的置换就是它的转置。"}

下面假设不必换行且主元均非零。记 $\ell_j$ 和 $u_j^{\mathsf T}$ 分别为 $L$ 的第 $j$ 列和 $U$ 的第 $j$ 行。按外积展开 [@strang-la; @hiranabe-art-la]，

$$
\begin{aligned}
A&=\ell_1u_1^{\mathsf T}+\begin{bmatrix}0&0\\0&A_2\end{bmatrix}\\
&=\sum_{j=1}^n\ell_ju_j^{\mathsf T}=LU.
\end{aligned}
$$ {#eq-la-lu-peeling}

这里 $u_1^{\mathsf T}$ 是 $A$ 的第一行，$\ell_1$ 是第一列除以 $a_{11}$，右下余块 $A_2$ 为 @ref(def-la-schur-comp) 中的舒尔补。每一步更新边长为 $j$ 的余块用约 $2j^2$ 次浮点运算，求和的主项是 $\frac23n^3$。

对于可逆矩阵，分解后每个新右端只需先解 $Lz=Pb$，再解 $Ux=z$，共需 $O\left(n^2\right)$ 次运算。另有 $\det A=\det\left(P\right)^{-1}\displaystyle\prod_i U_{ii}$。从 $U$ 的每一行提出其对角元，可写成 $U=DU_0$，其中 $U_0$ 为单位上三角矩阵，这就是 LDU 分解。

::: example {#ex-la-reuse-lu title="把第一次消元的倍数存起来"}
回到 @ref(ex-la-first-elimination)。第二行减去第一行的两倍，得到上三角矩阵 $\mathbf U$。把倍数 $2$ 写在下三角矩阵的对应位置。

$$
\begin{bmatrix}1&2\\2&3\end{bmatrix}
=\begin{bmatrix}1&0\\2&1\end{bmatrix}
\begin{bmatrix}1&2\\0&-1\end{bmatrix}.
$$ {numbered=false}

右端为 $\left(3,5\right)^{\mathsf T}$ 时，先解 $\mathbf L\mathbf z=\mathbf b$ 得 $\mathbf z=\left(3,-1\right)^{\mathsf T}$，再解 $\mathbf U\mathbf x=\mathbf z$ 得 $\mathbf x=\left(1,1\right)^{\mathsf T}$。若只改变右端，两张三角矩阵都可复用。
:::

**薄 QR 分解**　对满列秩矩阵 $A\in\RR^{m\times n}$ 的列依次应用 @ref(thm-la-gram-schmidt)，令 $Q$ 的第 $i$ 列为 $q_i$。第 $j$ 列 $a_j$ 只需前 $j$ 个正交方向，故 $A=QR$，其中 $Q^{\mathsf T}Q=I_n$，$R$ 是 $n$ 阶上三角阵。$r_{ij}=q_i^{\mathsf T}a_j$，特别地 $r_{jj}$ 是第 $j$ 步正交余量的长度，严格为正。把 $Q$ 补成方阵，在 $R$ 下方添零行就得到完全 QR 分解。若列相关，可以在余量为零时选取任一尚未使用的正交单位方向，直到用满 $m$ 个方向。其余列在这组基中展开，仍得到上梯形系数阵。

![正交列组成的 Q 乘以上三角因子 R](../assets/figures/la-qr-shape.png) {#fig-la-qr-shape caption="第 j 列只需前 j 个正交方向，故 R 的第 j 列在对角线以下全为零。"}

**用 QR 求最小二乘解**　满列秩时，将残差分成列空间分量和正交分量，令 $r=b-QQ^{\mathsf T}b$，则

$$
\begin{aligned}
Ax-b&=Q\left(Rx-Q^{\mathsf T}b\right)-r,\\
\left\lVert Ax-b\right\rVert_2^2
&=\left\lVert Rx-Q^{\mathsf T}b\right\rVert_2^2+\left\lVert r\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

第二项与 $x$ 无关，第一项可由回代 $Rx=Q^{\mathsf T}b$ 化为零。见 @ref(ex-la-78)。实际算法还可采用修正 Gram–Schmidt、Householder 反射或 Givens 旋转，数值误差见 @ref(math-numerical-analysis::sec-la-solvers)。

### Cholesky 分解的存在性与唯一性

对称正定时，无需选主元，且每步只需更新对称余块的一半，浮点运算次数的主项降为 $\frac13n^3$。

![实对称正定矩阵分成下三角因子与它的转置](../assets/figures/la-cholesky-shape.png) {#fig-la-cholesky-shape caption="此图按实数情形阅读，星号表示转置。推广到复数域时，分解和正定性检验都须用共轭转置。"}

::: theorem {#thm-la-cholesky title="Cholesky 分解"}
任意实对称正定矩阵 $\mathbf{A} \in \RR^{n \times n}$ 均存在唯一的分解

$$
\mathbf{A} = \mathbf{L} \mathbf{L}^{\mathsf{T}},
$$ {#eq-la-cholesky}

其中 $\mathbf{L} \in \RR^{n \times n}$ 为主对角线元素全为严格正数的下三角矩阵。
:::

::: proof
先用数学归纳法证明存在性。当 $n = 1$ 时，$\mathbf{A} = \left[a_{11}\right]$ 且 $a_{11} > 0$，取 $\mathbf{L} = \left[\sqrt{a_{11}}\right]$ 即成立。假设对所有 $\left(n - 1\right)$ 阶实对称正定矩阵定理成立。将 $n$ 阶实对称正定矩阵 $\mathbf{A}$ 按首行首列分块为

$$
\mathbf{A} = \begin{bmatrix} a_{11} & \mathbf{w}^{\mathsf{T}} \\ \mathbf{w} & \mathbf{C} \end{bmatrix},
$$ {numbered=false}

其中 $\mathbf{w} \in \RR^{n-1}$，$\mathbf{C} \in \RR^{\left(n - 1\right) \times \left(n - 1\right)}$ 对称。取 $\mathbf{x} = \mathbf{e}_1$ 知 $a_{11} = \mathbf{e}_1^{\mathsf{T}} \mathbf{A} \mathbf{e}_1 > 0$，故可令 $l_{11} = \sqrt{a_{11}} > 0$ 与 $\mathbf{l} = \mathbf{w} / l_{11}$。由 @ref(prop-la-schur-det) 的分块消元，构造

$$
\begin{aligned}
A&=G\begin{bmatrix}1&0\\0&S\end{bmatrix}G^{\mathsf T},\\
G&=\begin{bmatrix}l_{11}&0\\\mathbf l&I_{n-1}\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

其中舒尔补 $\mathbf{S} = \mathbf{C} - \mathbf{l}\mathbf{l}^{\mathsf{T}} = \mathbf{C} - \frac{1}{a_{11}} \mathbf{w}\mathbf{w}^{\mathsf{T}}$ 显然对称。为证 $\mathbf{S} \succ \mathbf{0}$，任取非零向量 $\mathbf{y} \in \RR^{n-1}$，构造非零向量 $\mathbf{z} = \left(-\frac{1}{a_{11}}\mathbf{w}^{\mathsf{T}} \mathbf{y},\; \mathbf{y}^{\mathsf{T}}\right)^{\mathsf{T}} \in \RR^n$，直接展开得

$$
\begin{aligned}
0<z^{\mathsf T}Az&=y^{\mathsf T}Cy-\frac{\left(w^{\mathsf T}y\right)^2}{a_{11}}\\
  &= \mathbf{y}^{\mathsf{T}} \mathbf{S} \mathbf{y}.
\end{aligned}
$$ {numbered=false}

因此 $\mathbf{S}$ 是 $\left(n - 1\right)$ 阶实对称正定矩阵。由归纳假设，存在主对角元全为正的下三角矩阵 $\mathbf{L}_2 \in \RR^{\left(n - 1\right) \times \left(n - 1\right)}$ 使 $\mathbf{S} = \mathbf{L}_2 \mathbf{L}_2^{\mathsf{T}}$。令

$$
\mathbf{L} = \begin{bmatrix} l_{11} & \mathbf{0}^{\mathsf{T}} \\ \mathbf{l} & \mathbf{L}_2 \end{bmatrix},
$$ {numbered=false}

则 $\mathbf{L}$ 为主对角元全正的下三角矩阵，且 $\mathbf{L} \mathbf{L}^{\mathsf{T}} = \mathbf{A}$，存在性得证。

下证唯一性。设 $\mathbf{A} = \mathbf{L}_1 \mathbf{L}_1^{\mathsf{T}} = \mathbf{L}_2 \mathbf{L}_2^{\mathsf{T}}$，其中 $\mathbf{L}_1, \mathbf{L}_2$ 均为主对角元全正的下三角矩阵。因对角元全正，二者均可逆，令 $\mathbf{M} = \mathbf{L}_2^{-1} \mathbf{L}_1$。一方面，下三角矩阵的逆与乘积仍为下三角矩阵，且 $\mathbf{M}$ 的主对角元 $M_{ii} = \left(\mathbf{L}_1\right)_{ii} / \left(\mathbf{L}_2\right)_{ii} > 0$；另一方面，由 $\mathbf{L}_1 \mathbf{L}_1^{\mathsf{T}} = \mathbf{L}_2 \mathbf{L}_2^{\mathsf{T}}$ 整理得 $\mathbf{M} \mathbf{M}^{\mathsf{T}} = \mathbf{L}_2^{-1} \mathbf{L}_1 \mathbf{L}_1^{\mathsf{T}} \mathbf{L}_2^{-\mathsf{T}} = \mathbf{I}_n$，即 $\mathbf{M}$ 为正交矩阵，故 $\mathbf{M}^{\mathsf{T}} = \mathbf{M}^{-1}$ 既是上三角矩阵又是下三角矩阵，从而 $\mathbf{M}$ 必为对角矩阵。结合 $M_{ii}^2 = 1$ 与 $M_{ii} > 0$ 得 $\mathbf{M} = \mathbf{I}_n$，即 $\mathbf{L}_1 = \mathbf{L}_2$。
:::

Cholesky 分解广泛应用于多元高斯随机向量采样（若 $\mathbf{z} \sim \mathcal{N}\left(\mathbf{0}, \mathbf{I}\right)$，则 $\boldsymbol{\mu} + \mathbf{L}\mathbf{z} \sim \mathcal{N}\left(\boldsymbol{\mu}, \mathbf{L} \mathbf{L}^{\mathsf{T}}\right)$）、高斯过程回归与有限元求解器。对于对称但未必正定的矩阵，可采用无开方的 $\mathbf{A} = \mathbf{L} \mathbf{D} \mathbf{L}^{\mathsf{T}}$ 分解（对称不定情形需结合 Bunch–Kaufman 选主元与 $2 \times 2$ 分块对角元）。

## 奇异值分解与低秩近似 {#sec-la-svd}

矩形矩阵的输入与输出维数可以不同。奇异值分解分别在输入空间和输出空间里选正交基，用非负数记录各个方向的伸缩。

### 奇异值分解的存在性

::: theorem {#thm-la-svd title="奇异值分解定理（SVD）"}
设 $\mathbf{A} \in \RR^{m \times n}$ 为任意实矩阵且 $\rank\left(\mathbf{A}\right) = r$。则存在正交矩阵 $\mathbf{U} \in \RR^{m \times m}$、正交矩阵 $\mathbf{V} \in \RR^{n \times n}$ 以及广义对角矩阵 $\boldsymbol{\Sigma} \in \RR^{m \times n}$，使得

$$
\mathbf{A} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}} = \sum_{i=1}^r \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}},
$$ {#eq-la-svd}

其中 $\boldsymbol{\Sigma}$ 仅在主对角线前 $r$ 个位置为正实数 $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$（称为 $\mathbf{A}$ 的非零奇异值），其余元素全为零；$\mathbf{U}$ 的列 $\mathbf{u}_1, \dots, \mathbf{u}_m$ 称为左奇异向量，$\mathbf{V}$ 的列 $\mathbf{v}_1, \dots, \mathbf{v}_n$ 称为右奇异向量。
:::

::: proof
由 @ref(thm-la-spectral)，$A^{\mathsf T}A$ 有标准正交特征基 $v_1,\dots,v_n$。记它们按特征值非增次序组成的矩阵为 $V$。由 $\left\lVert Ax\right\rVert_2^2=x^{\mathsf T}A^{\mathsf T}Ax$ 可知 $\ker\left(A^{\mathsf T}A\right)=\ker A$。因此前 $r$ 个特征值为正，其余 $n-r$ 个为零。若 $r=0$，取 $U=I_m,V=I_n,\Sigma=0$ 即可。

令 $\sigma_i = \sqrt{\lambda_i} > 0$（$1 \leq i \leq r$）。对任意 $1 \leq i, j \leq n$，计算 $\mathbf{A}\mathbf{v}_i$ 与 $\mathbf{A}\mathbf{v}_j$ 的内积：

$$
\begin{aligned}
\left(\mathbf{A}\mathbf{v}_i\right)^{\mathsf{T}} \left(\mathbf{A}\mathbf{v}_j\right) &= \mathbf{v}_i^{\mathsf{T}} \left(\mathbf{A}^{\mathsf{T}} \mathbf{A} \mathbf{v}_j\right) \\
  &= \lambda_j \left(\mathbf{v}_i^{\mathsf{T}} \mathbf{v}_j\right) \\
  &= \lambda_j \delta_{ij}.
\end{aligned}
$$ {numbered=false}

由此可见：当 $i > r$ 时 $\left\lVert \mathbf{A}\mathbf{v}_i \right\rVert_2 = 0$，即 $\mathbf{A}\mathbf{v}_i = \mathbf{0}$；当 $1 \leq i \leq r$ 时 $\left\lVert \mathbf{A}\mathbf{v}_i \right\rVert_2 = \sigma_i > 0$，定义

$$
\mathbf u_i=\frac{\mathbf A\mathbf v_i}{\sigma_i},\quad 1\le i\le r,
$$ {numbered=false}

则 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_r\right\}$ 构成 $\RR^m$ 中的标准正交向量组（事实上恰为 $\operatorname{Col}\left(\mathbf{A}\right)$ 的标准正交基）。利用 Gram–Schmidt 过程将其扩充为 $\RR^m$ 的完整标准正交基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_m\right\}$，构成正交矩阵 $\mathbf{U} = \left[\mathbf{u}_1, \dots, \mathbf{u}_m\right] \in \RR^{m \times m}$。

现在逐列检验 $\mathbf{A}\mathbf{V} = \mathbf{U}\boldsymbol{\Sigma}$：对 $1 \leq i \leq r$，$\left(\mathbf{A}\mathbf{V}\right)_{:, i} = \mathbf{A}\mathbf{v}_i = \sigma_i \mathbf{u}_i = \left(\mathbf{U}\boldsymbol{\Sigma}\right)_{:, i}$；对 $r < i \leq n$，$\left(\mathbf{A}\mathbf{V}\right)_{:, i} = \mathbf{A}\mathbf{v}_i = \mathbf{0} = \left(\mathbf{U}\boldsymbol{\Sigma}\right)_{:, i}$。因此 $\mathbf{A}\mathbf{V} = \mathbf{U}\boldsymbol{\Sigma}$，右乘 $\mathbf{V}^{\mathsf{T}} = \mathbf{V}^{-1}$ 即证@ref(eq-la-svd)。
:::

在复数域上，把 $A^{\mathsf T}A$ 换为 $A^{\mathrm H}A$，用复谱定理和标准复内积重复以上证明，得到 $A=U\Sigma V^{\mathrm H}$，其中 $U,V$ 均为酉矩阵。

![将输入圆盘变换为椭圆，先更换输入坐标，再沿坐标轴伸缩，最后变到输出坐标](../assets/figures/la-svd-factors.png) {#fig-la-svd-factors caption="沿左、下、右三条边依次作用 V 的转置、奇异值矩阵和 U。两支彩色箭头跟踪同一对输入向量，深蓝线标出椭圆半轴。"}

::: example {#ex-la-svd-axes title="把单位圆变成椭圆"}
取 $\mathbf M=\begin{bmatrix}0&-1\\3&0\end{bmatrix}$。第一列和第二列正交，长度分别是 $3$ 和 $1$。把列分别单位化，就得到

$$
\mathbf M=
\begin{bmatrix}0&-1\\1&0\end{bmatrix}
\begin{bmatrix}3&0\\0&1\end{bmatrix}
\mathbf I_2.
$$ {numbered=false}

从右往左看，先保留输入坐标，再将横向拉长三倍，最后逆时针旋转直角。长轴最终指向纵轴。一般的正交因子也可能包含反射。
:::

![单位圆先沿横轴伸长三倍，再转过直角成为长轴竖直的椭圆](../assets/figures/la-svd.svg) {#fig-la-svd-geom caption="跟踪实心点和空心点。两点从标准基向量出发，最后分别落在纵轴正向和横轴负向。"}

::: example {#ex-la-running-svd title="有一个奇异值为零时"}
@ref(ex-la-projector-eigen) 中 $\mathbf A=5\mathbf q\mathbf q^{\mathsf T}$，取单位向量 $\mathbf w=\left(-2,1\right)^{\mathsf T}/\sqrt5$。用 $\mathbf q,\mathbf w$ 同时作左右两组基，奇异值就是 $5,0$。单位圆的像退化成从 $-5\mathbf q$ 到 $5\mathbf q$ 的线段，沿 $\mathbf w$ 的信息完全丢失。
:::

从代数结构看，SVD 一次性给出了四大基本子空间的标准正交基：$\left\{\mathbf{u}_1, \dots, \mathbf{u}_r\right\}$ 张成 $\operatorname{Col}\left(\mathbf{A}\right)$，$\left\{\mathbf{u}_{r+1}, \dots, \mathbf{u}_m\right\}$ 张成 $\ker\left(\mathbf{A}^{\mathsf{T}}\right)$，$\left\{\mathbf{v}_1, \dots, \mathbf{v}_r\right\}$ 张成 $\operatorname{Col}\left(\mathbf{A}^{\mathsf{T}}\right)$，$\left\{\mathbf{v}_{r+1}, \dots, \mathbf{v}_n\right\}$ 张成 $\ker\left(\mathbf{A}\right)$。同时立即给出 $\mathbf{A}^{\mathsf{T}} \mathbf{A} = \mathbf{V}\boldsymbol{\Sigma}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{V}^{\mathsf{T}}$、$\mathbf{A} \mathbf{A}^{\mathsf{T}} = \mathbf{U}\boldsymbol{\Sigma}\boldsymbol{\Sigma}^{\mathsf{T}} \mathbf{U}^{\mathsf{T}}$、$\rank\left(\mathbf{A}\right) = \left\lvert \left\{i \mid \sigma_i > 0\right\} \right\rvert$、谱范数 $\left\lVert \mathbf{A} \right\rVert_2 = \sigma_1$、Frobenius 范数 $\displaystyle \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}} = \sqrt{\sum_{i=1}^r \sigma_i^2}$ 以及伪逆 $\mathbf{A}^+ = \mathbf{V}\boldsymbol{\Sigma}^+ \mathbf{U}^{\mathsf{T}}$。特征分解与奇异值分解的异同汇总于 @ref(tab-la-eigen-vs-svd)。

为说明两种范数公式，令单位向量 $x$ 在右奇异基下的坐标为 $c_i$。由左奇异向量的正交性，

$$
\left\lVert Ax\right\rVert_2^2=\sum_{i=1}^r\sigma_i^2 c_i^2\le\sigma_1^2.
$$ {numbered=false}

当 $r>0$ 时，$x=v_1$ 达到上界，故最大伸缩比即谱范数。零矩阵的奇异值及谱范数均为零。矩阵元素的平方和则等于 $\tr\left(A^{\mathsf T}A\right)$，由迹的循环不变性，它等于 $\displaystyle\sum_{i=1}^r\sigma_i^2$，开方即得 Frobenius 范数。

::: table {#tab-la-eigen-vs-svd caption="特征分解与奇异值分解（SVD）核心特征对比"}
| 比较项 | 特征分解 | 奇异值分解（SVD） |
| --- | --- | --- |
| 适用矩阵 | 可对角化方阵 | 任意实或复矩形矩阵 |
| 分解形式 | $A=P\Lambda P^{-1}$ | $A=U\Sigma V^{\mathrm H}$，实情形用转置 |
| 数值范围 | 特征值可正可负甚至为复数 | 奇异值恒为非负实数 |
| 基的正交性 | 特征向量一般不正交 | 左右奇异向量均构成标准正交基 |
| 几何意义 | 同一空间内的不变方向及伸缩比 | 输入与输出空间的主轴及拉伸程度 |
| 典型用途 | 动力系统、马尔可夫链、谱分析 | 最佳低秩近似、伪逆、PCA 与降噪 |
:::

### 截断 SVD 与 Eckart–Young–Mirsky 定理

在图像压缩、推荐系统与潜在语义分析中，往往希望用秩不超过 $k$（$1 \leq k < r$）的低秩矩阵 $\mathbf{B}$ 尽可能好地逼近原矩阵 $\mathbf{A}$。将 SVD 外积展开 @ref(eq-la-svd) 仅保留前 $k$ 个最大奇异值项，得到截断 SVD：

$$
\mathbf{A}_k = \sum_{i=1}^k \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}.
$$ {#eq-la-trunc-svd}

下述经典定理证明：无论在谱范数还是 Frobenius 范数下，截断 SVD 都是全局最优的低秩近似。

::: theorem {#thm-la-eckart-young title="Eckart–Young–Mirsky 最优低秩近似定理"}
设 $\mathbf{A} \in \RR^{m \times n}$ 的奇异值为 $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$，且 $1 \leq k < r$。则对任意满足 $\rank\left(\mathbf{B}\right) \leq k$ 的矩阵 $\mathbf{B} \in \RR^{m \times n}$，截断 SVD $\mathbf{A}_k$ 在谱范数与 Frobenius 范数下均达到全局最小近似误差：

$$
\begin{aligned}
&\min_{\rank B\le k}\left\lVert A-B\right\rVert_2\\
&=\left\lVert A-A_k\right\rVert_2=\sigma_{k+1},
\end{aligned}
$$ {#eq-la-eym-2}

$$
\begin{aligned}
&\min_{\rank B\le k}\left\lVert A-B\right\rVert_{\mathrm F}\\
&=\left\lVert A-A_k\right\rVert_{\mathrm F}\\
&=\sqrt{\sum_{i=k+1}^r\sigma_i^2}.
\end{aligned}
$$ {#eq-la-eym-f}
:::

::: proof
直接计算残差 $\displaystyle \mathbf{A} - \mathbf{A}_k = \sum_{i=k+1}^r \sigma_i \mathbf{u}_i \mathbf{v}_i^{\mathsf{T}}$，其非零奇异值恰好为 $\sigma_{k+1}, \dots, \sigma_r$，故立得 $\left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_2 = \sigma_{k+1}$ 与 $\displaystyle \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}}^2 = \sum_{i=k+1}^r \sigma_i^2$。以下证明任意 $\rank\left(\mathbf{B}\right) \leq k$ 的矩阵都不可能取得更小误差。

首先证谱范数下界 @ref(eq-la-eym-2)。由秩–零度定理，$\dim\left(\ker \mathbf{B}\right) = n - \rank\left(\mathbf{B}\right) \geq n - k$。考察由前 $k + 1$ 个右奇异向量张成的子空间 $V_{k+1} = \Span\left(\mathbf{v}_1, \dots, \mathbf{v}_{k+1}\right)$（维数 $k + 1$）。这两个子空间的维数之和至少是 $n+1$，而它们的和空间至多有 $n$ 维。由维数公式，

$$
\dim\left(\ker B\cap V_{k+1}\right)\ge1,
$$ {numbered=false}

故存在单位向量 $\mathbf{x} \in \ker \mathbf{B} \cap V_{k+1}$（满足 $\left\lVert \mathbf{x} \right\rVert_2 = 1$ 与 $\mathbf{B}\mathbf{x} = \mathbf{0}$）。将其展开为 $\displaystyle \mathbf{x} = \sum_{i=1}^{k+1} c_i \mathbf{v}_i$（$\displaystyle \sum_{i=1}^{k+1} c_i^2 = 1$），则

$$
\begin{aligned}
\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2^2 &\geq \left\lVert \left(\mathbf{A} - \mathbf{B}\right)\mathbf{x} \right\rVert_2^2 \\
  &= \left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2 \\
  &= \left\lVert \sum_{i=1}^{k+1} \sigma_i c_i \mathbf{u}_i \right\rVert_2^2 \\
  &= \sum_{i=1}^{k+1} \sigma_i^2 c_i^2 \\
  &\geq \sigma_{k+1}^2 \sum_{i=1}^{k+1} c_i^2 \\
  &= \sigma_{k+1}^2,
\end{aligned}
$$ {numbered=false}

开方即得 $\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_2 \geq \sigma_{k+1}$。

再证 @ref(eq-la-eym-f)。令 $C=A-B$，记 $\sigma_j\left(M\right)$ 为矩阵 $M$ 的第 $j$ 大奇异值，超过秩时取零。由 $A=B+C$ 得 $\rank C\ge r-k$。对 $1\le i\le r-k$，令 $C_{i-1}$ 为保留前 $i-1$ 项的截断，约定 $C_0=0$。由于 $\rank\left(B+C_{i-1}\right)\le k+i-1$，由已证的谱范数下界得到

$$
\begin{aligned}
\sigma_{k+i}\left(\mathbf{A}\right) &\leq \left\lVert \mathbf{A} - \left(\mathbf{B} + \mathbf{C}_{i-1}\right) \right\rVert_2 \\
  &= \left\lVert \mathbf{C} - \mathbf{C}_{i-1} \right\rVert_2 \\
  &= \sigma_i\left(\mathbf{C}\right) \\
  &= \sigma_i\left(\mathbf{A} - \mathbf{B}\right).
\end{aligned}
$$ {numbered=false}

将上述不等式对 $i = 1, \dots, r - k$ 平方求和，并利用 Frobenius 范数等于全体奇异值平方和的平方根，立得

$$
\begin{aligned}
\left\lVert \mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 &= \sum_{i=1}^{\min\left(m, n\right)} \sigma_i\left(\mathbf{A} - \mathbf{B}\right)^2 \\
  &\geq \sum_{i=1}^{r-k} \sigma_i\left(\mathbf{A} - \mathbf{B}\right)^2 \\
  &\geq \sum_{i=1}^{r-k} \sigma_{k+i}\left(\mathbf{A}\right)^2 \\
  &= \sum_{j=k+1}^r \sigma_j^2 \\
  &= \left\lVert \mathbf{A} - \mathbf{A}_k \right\rVert_{\mathrm{F}}^2.
\end{aligned}
$$ {numbered=false}

两式均证毕。
:::

::: example {#ex-la-svd-approx title="截断奇异值分解的误差"}
在 @ref(ex-la-svd-axes) 中保留较大的奇异值 $3$，得到 $\mathbf M_1=\begin{bmatrix}0&0\\3&0\end{bmatrix}$。误差矩阵只剩右上角的 $-1$，谱范数和 Frobenius 范数都为 $1$。若反过来只保留第二列，误差变成 $3$。上面的定理还排除了所有其他秩一矩阵能把误差降到 $1$ 以下的可能。
:::

::: exercise {#ex-la-svd-check title="同一个变换的三个尺度"}
沿用 @ref(ex-la-svd-axes)，求单位向量经 $\mathbf M$ 变换后的最大和最小长度。单位正方形的面积放大几倍？
:::

::: solution {fold="closed"}
长度平方为 $9x^2+y^2=1+8x^2$，故长度在 $1$ 与 $3$ 之间，两端分别由纵轴与横轴上的单位向量取得。面积因子为两个奇异值之积 $3$，也等于行列式的绝对值。
:::

## 用一条直线近似四个点 {#sec-la-svd-pca}

::: example {#ex-la-pca-four title="一维投影与最小重构误差"}
把 $\left(-2,-1\right),\left(-2,1\right),\left(2,-1\right),\left(2,1\right)$ 逐行排成矩阵 $X$。两列互相垂直，长度分别为 $4$ 和 $2$，因此

$$
X^{\mathsf T}X=\begin{bmatrix}16&0\\0&4\end{bmatrix}.
$$ {numbered=false}

保留最大奇异值 $4$ 对应的右奇异向量，即横轴方向。舍去第二个方向，四个点各损失一个单位的高度，误差平方和为 $4$，正好等于被舍去的奇异值的平方。由 @ref(thm-la-eckart-young)，换成别的过原点的直线也不会更好。
:::

![四个样本投影到横轴，四条垂直残差的长度都是一](../assets/figures/la-pca.svg) {#fig-la-pca caption="实心点是原始样本，空心点是重构结果。每对上下排列的样本共用一个投影点。"}

这四个点的均值恰好是原点。一般地，固定单位方向 $v$，记 $P=vv^{\mathsf T}$。对经过 $a$ 的直线，点 $x_i$ 的残差为 $\left(I-P\right)\left(x_i-a\right)$。令 $\bar x$ 为样本均值，把 $x_i-a$ 拆成 $x_i-\bar x$ 与 $\bar x-a$。由于中心化向量之和为零，平方求和的交叉项消失，后一项只贡献 $n\left\lVert\left(I-P\right)\left(\bar x-a\right)\right\rVert_2^2$。故可取 $a=\bar x$。先中心化、再投影、最后加回均值便得到重构。方差解释见 @ref(math-statistics::sec-la-pca, text="统计学中的主成分分析")。

有时小的奇异值也很重要。矩阵 $\begin{bmatrix}1&1\\0&0.001\end{bmatrix}$ 的两列几乎平行。右端从 $\left(1,0\right)$ 变到 $\left(1,0.001\right)$，解却从 $\left(1,0\right)$ 变到 $\left(0,1\right)$。去掉一个方向能让近似更简单，也可能抹掉区分两组输入的唯一线索。定量分析见 @ref(ex-la-cond-diagonal)。

