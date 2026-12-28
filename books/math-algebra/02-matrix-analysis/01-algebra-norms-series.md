---
id: ch-ma-algebra-norms
title: "矩阵代数结构、特殊矩阵与范数理论"
---

# 矩阵代数结构、特殊矩阵与范数理论

@ref(part-la, text="线性代数") 讨论了哪些输入可以区分。现在假设仪器能区分所有输入，但读数有误差。两组读数只差一点，输入是否也很接近？先从一组接近相关的列看起 [@horn-johnson-matrix; @golub-vanloan]。

::: example {#ex-ma-close-columns title="两列越接近，越难分辨两种输入"}
设 $0<\varepsilon\le1$，令

$$
A_\varepsilon=\begin{bmatrix}1&1\\0&\varepsilon\end{bmatrix}.
$$ {numbered=false}

输入 $e_1$ 和 $e_2$ 的距离为 $\sqrt{2}$，相应的输出是矩阵的两列，距离只有 $\varepsilon$。即使矩阵可逆，输入距离与输出距离之比仍可任意大。具体地，若读数为 $\left(s,t\right)^{\mathsf T}$，则

$$
x_2=\frac{t}{\varepsilon},\qquad
x_1=s-\frac{t}{\varepsilon}.
$$ {numbered=false}

第二个读数的微小误差会使两个分量向相反方向变化。要估计所有方向上的最大变化，需要一个能度量矩阵伸缩作用的量。
:::

在估计误差之前，先看矩阵相乘时哪些方向会被消去。若两个矩形矩阵按两种次序相乘都得到方阵，所得方阵的阶数、秩都可能不同，迹却一定相等。我们将用同一对矩阵解释这两个结论，再考察复数空间中投影的方向。

本篇在 $\RR$ 或 $\CC$ 上讨论有限维空间，矩阵的行数和列数均为正整数，向量写成列。记 $A^{\mathsf T}$ 为转置，$\overline A$ 为逐项共轭，$A^{\mathrm H}=\overline A^{\mathsf T}$ 为共轭转置。复内积 $\left\langle x,y\right\rangle=x^{\mathrm H}y$ 对第二个变元线性。@ref(def-la-inner-product, text="线性代数篇") 取第一变元线性。同一个数 $u^{\mathrm H}x$，本篇写成 $\left\langle u,x\right\rangle$，该篇写成 $\left\langle x,u\right\rangle$。实数情形下共轭转置就是转置。

## 矩阵运算、子空间与特殊矩阵 {#sec-ma-algebra-special}

### 矩形矩阵乘积的迹

::: example {#exa-ma-rect-trace title="两个乘积的阶数、迹与秩"}
取

$$
A=\begin{bmatrix}1&0&1\\0&1&0\end{bmatrix},
\quad B=\begin{bmatrix}1&0\\0&1\\-1&0\end{bmatrix}.
$$ {numbered=false}

按 @ref(sec-la-matrix-ops, text="矩阵乘法") 的次序，$AB$ 先把二维向量映到三维，再映回二维。$BA$ 则从三维出发。用 $A$ 左乘 $B$ 时，把 $B$ 的第一行与第三行相加作为结果的第一行，保留第二行。用 $B$ 左乘 $A$ 时，保留 $A$ 的两行，再添上第一行的相反数。于是

$$
\begin{aligned}
AB&=\begin{bmatrix}0&0\\0&1\end{bmatrix},\\
BA&=\begin{bmatrix}1&0&1\\0&1&0\\-1&0&-1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

两个乘积的主对角元之和都是 $1$。但 $AB$ 只有一列非零，$BA$ 的前两列线性无关且第三列等于第一列，所以它们的秩分别为 $1$ 和 $2$。
:::

转置、共轭转置和求逆都涉及因子的次序。由 @ref(eq-la-matmul, text="乘法的分量公式")，转置把行与列互换，再逐项共轭便得到共轭转置的反序律。

$$
\begin{aligned}
\left(AB\right)^{\mathsf T}&=B^{\mathsf T}A^{\mathsf T},\\
\left(AB\right)^{\mathrm H}&=B^{\mathrm H}A^{\mathrm H}.
\end{aligned}
$$ {numbered=false}

若 $A,B$ 为同阶可逆方阵，依次撤销两次变换可得 $\left(AB\right)^{-1}=B^{-1}A^{-1}$。这些等式都把因子反序。取迹时，允许怎样改变次序？

方阵的**迹**（trace）是主对角元素之和，记为 $\displaystyle\tr A=\sum_{i=1}^n a_{ii}$。由求和的线性性，迹是方阵空间上的线性泛函。转置不改变对角元，故 $\tr\left(A^{\mathsf T}\right)=\tr A$。共轭转置则给出 $\tr\left(A^{\mathrm H}\right)=\overline{\tr A}$。

::: proposition {#prop-ma-trace title="迹的循环不变性与谱关系"}
若 $A\in\CC^{m\times n}$，$B\in\CC^{n\times m}$，则 $\tr\left(AB\right)=\tr\left(BA\right)$，即使两个乘积的阶数不同。更一般地，只要各因子相乘得到方阵，循环移动因子就不改变迹。

设 $A$ 是 $n$ 阶方阵，$P$ 可逆且与 $A$ 同阶。则 $\tr\left(P^{-1}AP\right)=\tr A$。按代数重数列出 $A$ 的复特征值 $\lambda_1,\ldots,\lambda_n$，有

$$
\begin{aligned}
\tr A&=\sum_{i=1}^n\lambda_i,\\
\det A&=\prod_{i=1}^n\lambda_i.
\end{aligned}
$$ {#eq-ma-trace-eig}
:::

::: proof
**两个因子**　$AB$ 有 $m$ 个对角元，$BA$ 有 $n$ 个。把每个对角元写成一行与一列的乘积，两种算法用到的都是同一组 $mn$ 个标量乘积。交换有限求和次序，得

$$
\begin{aligned}
\tr\left(AB\right)&=\sum_{i=1}^m\sum_{j=1}^n a_{ij}b_{ji}\\
&=\sum_{j=1}^n\sum_{i=1}^m b_{ji}a_{ij}\\
&=\tr\left(BA\right).
\end{aligned}
$$ {numbered=false}

**多个因子**　设 $A,B,C$ 的尺寸依次为 $m\times n$、$n\times p$、$p\times m$。将 $BC$ 看成一个 $n\times m$ 矩阵，就能把 $A$ 移到末尾。再把 $B$ 移到末尾，得到

$$
\begin{aligned}
\tr\left(ABC\right)&=\tr\left(BCA\right)\\
&=\tr\left(CAB\right).
\end{aligned}
$$ {numbered=false}

三个乘积依次是 $m,n,p$ 阶方阵。对任意多个因子，同样可以把第一个因子以外的乘积合为一个矩阵。特别地，把 $P^{-1}AP$ 的首因子移到末尾，利用 $PP^{-1}=I$ 即得相似不变性。

**与谱的关系**　由 @ref(sec-la-determinants, text="行列式的置换展开")，在 $\det\left(tI_n-A\right)$ 中，非恒等置换至少移动两个指标，所给项的次数至多是 $n-2$。只有主对角元素的乘积对 $t^{n-1}$ 的系数有贡献，系数为 $-\tr A$。常数项为 $\left(-1\right)^n\det A$。与 $\displaystyle\prod_i\left(t-\lambda_i\right)$ 的对应系数比较即得 @ref(eq-ma-trace-eig)。这里没有假设 $A$ 可对角化。
:::

::: example {#ex-ma-trace-order title="取迹后哪些项可以合并"}
设 $A,B$ 为同阶方阵。展开 $\left(A+B\right)^2$ 时，交叉项 $AB+BA$ 只有在两矩阵可交换时才等于 $2AB$。但由 @ref(prop-ma-trace)，即使 $AB\ne BA$，也有 $\tr\left(AB+BA\right)=2\tr\left(AB\right)$。

若允许矩形因子，交换最后两个因子可能使乘积无定义。即便三个因子同阶，这样交换也可能改变迹。记 $E_{ij}=e_i e_j^{\mathsf T}$，取二阶矩阵 $A=E_{12}$、$B=E_{21}$、$C=E_{11}$。因为 $AB=C$ 而 $AC=0$，所以 $\tr\left(ABC\right)=1$，$\tr\left(ACB\right)=0$。
:::

把标量看作一阶矩阵，循环移动因子，可以把二次型改写成迹。对复方阵 $A$ 和向量 $x$，以及任意矩形矩阵 $B$，有

$$
\begin{aligned}
x^{\mathrm H}Ax&=\tr\left(Axx^{\mathrm H}\right),\\
\left\lVert B\right\rVert_{\mathrm F}^2&=\tr\left(B^{\mathrm H}B\right).
\end{aligned}
$$ {#eq-ma-trace-trick}

第二式中 $\left\lVert B\right\rVert_{\mathrm F}^2$ 是全部元素的模平方和。实际上，$B^{\mathrm H}B$ 的第 $j$ 个对角元正是第 $j$ 列的长度平方。

### 用幂的迹计算低阶行列式 {#sec-ma-trace-det}

对 $n$ 阶方阵 $A$，记 $p_j=\tr\left(A^j\right)$，把行列式看成关于 $t$ 的多项式 [@petersen-matrix-cookbook]。由 @ref(eq-ma-trace-eig) 和上三角化可得

$$
\begin{aligned}
D\left(t\right)&=\det\left(I+tA\right)\\
&=\prod_{i=1}^n\left(1+t\lambda_i\right)\\
&=\sum_{k=0}^n e_k t^k.
\end{aligned}
$$ {#eq-ma-det-expansion}

这里 $e_0=1$，$e_n=\det A$，$p_j$ 是全部特征值的 $j$ 次幂之和。即使 $A$ 不可对角化，上三角阵的幂仍给出相同的对角元计算。对足够小的 $t$，逐项求导再展开几何级数，有

$$
\begin{aligned}
\frac{D'\left(t\right)}{D\left(t\right)}
&=\sum_{i=1}^n\frac{\lambda_i}{1+t\lambda_i}\\
&=p_1-p_2t+p_3t^2+\cdots.
\end{aligned}
$$ {numbered=false}

两边乘以 $D\left(t\right)$，比较常数项、一次项与二次项，依次得到 $e_1=p_1$、$2e_2=p_1e_1-p_2$ 和 $3e_3=p_1e_2-p_2e_1+p_3$。超出矩阵阶数的系数取零。因此

$$
\begin{aligned}
e_2&=\frac{p_1^2-p_2}{2},\\
e_3&=\frac{p_1^3-3p_1p_2+2p_3}{6}.
\end{aligned}
$$ {numbered=false}

保留到二次项，便得到 $D\left(t\right)=1+p_1t+e_2t^2+O\left(t^3\right)$。若要求 $\det\left(I+A\right)$，则在原多项式中取 $t=1$，无需假定几何级数在该处收敛。

::: table {#tab-ma-det-small caption="从迹和行列式恢复低阶矩阵的更新量"}
| 阶数 | $\det\left(I+A\right)$ |
| --- | --- |
| $2$ | $1+p_1+\det A$ |
| $3$ | $1+p_1+e_2+\det A$ |
| $4$ | $1+p_1+e_2+e_3+\det A$ |
:::

::: example {#exa-ma-trace-two title="用两个数核对二阶矩阵的谱与逆"}
设 $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$，记 $s=a+d$、$q=ad-bc$。展开 $\det\left(\lambda I-A\right)$ 得 $\lambda^2-s\lambda+q$。因此

$$
\begin{aligned}
\lambda_{1,2}&=\frac{s\pm\sqrt{s^2-4q}}{2},\\
A^{-1}&=\frac{1}{q}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}
\quad\left(q\ne0\right).
\end{aligned}
$$ {numbered=false}

取 $a=d=2$、$b=1$、$c=0$。此时 $s=q=4$，重根为 $2$，$\det\left(I+A\right)=9$，逆矩阵右上角为 $-1/4$。这三项都可直接用上三角形式核对。
:::

### 乘积的秩与像、核的交

@ref(sec-la-four-worked, text="四个基本子空间的算例") 用消元求出了像与核。对同型矩阵，$\im\left(A+B\right)\subseteq\im A+\im B$，故和的秩至多为两者的秩之和。对乘积则要考察交空间。究竟会损失几维，取决于 $\im B$ 中有多少方向被 $A$ 消去 [@horn-johnson-matrix]。

::: theorem {#thm-ma-sylvester-rank title="Sylvester 秩不等式"}
设 $A\in\CC^{m\times n}$，$B\in\CC^{n\times p}$。记 $r_A=\rank A$、$r_B=\rank B$，则 $\rank\left(AB\right)\le\min\left\{r_A,r_B\right\}$，且有下界

$$
\rank\left(AB\right)\ge r_A+r_B-n.
$$ {#eq-ma-sylvester-rank}
:::

::: proof
令 $W=\im B$。因为 $A\left(W\right)\subseteq\im A$，且 $W$ 的一组基的像张成 $A\left(W\right)$，故 $\dim A\left(W\right)$ 不超过 $r_A$ 和 $r_B$ 中的任一个。将 $A$ 限制到 $W$ 上，所得映射的像为 $\im\left(AB\right)$，核为 $W\cap\ker A$。记交空间的维数为 $d$，则 $d\le\dim\ker A=n-r_A$。对限制映射应用 @ref(thm-la-rank-nullity-map)，得

$$
\begin{aligned}
\rank\left(AB\right)&=r_B-d\\
&\ge r_A+r_B-n.
\end{aligned}
$$ {numbered=false}
:::

等式 $\rank\left(AB\right)=r_B-d$ 比下界给出的信息更多。乘积保留 $B$ 的秩，当且仅当 $\im B\cap\ker A=\left\{0\right\}$。达到 @ref(eq-ma-sylvester-rank) 中的下界，当且仅当 $\ker A\subseteq\im B$。若右端为负，还应使用秩非负这一更强的下界。

回到 @ref(exa-ma-rect-trace)。$B$ 的第一列张成 $\ker A$，所以 $A$ 在 $\im B$ 上恰好消去一维，$\rank\left(AB\right)=2-1=1$。反过来，$B$ 的两列线性无关，$\ker B=\left\{0\right\}$，故 $\rank\left(BA\right)=\rank A=2$。

### 复矩阵的像、核与正交补

设 $A\in\CC^{m\times n}$ 的秩为 $r$。实数情形见 @ref(thm-la-four-subspaces)。在复数情形，由 @ref(prop-la-adjoint-props, text="伴随算子的矩阵表示")，标准正交基下应使用 $A^{\mathrm H}$。直接计算也能看出原因。

$$
\begin{aligned}
\left\langle A^{\mathrm H}y,x\right\rangle
&=y^{\mathrm H}Ax\\
&=\left\langle y,Ax\right\rangle.
\end{aligned}
$$ {numbered=false}

因此向量 $x$ 与 $\im A^{\mathrm H}$ 正交，等价于对每个 $y\in\CC^m$ 都有 $y^{\mathrm H}Ax=0$。取 $y=Ax$ 即知这又等价于 $Ax=0$。有限维空间中取两次正交补回到原空间。两边取正交补，再把 $A$ 换成 $A^{\mathrm H}$，得到

$$
\begin{aligned}
\left(\ker A\right)^\perp&=\im A^{\mathrm H},\\
\left(\ker A^{\mathrm H}\right)^\perp&=\im A.
\end{aligned}
$$ {numbered=false}

因此 $\im A^{\mathrm H}$ 与 $\im A$ 同为 $r$ 维，两个核分别为 $n-r$ 和 $m-r$ 维。$A$ 限制到 $\im A^{\mathrm H}$ 上是单射，故给出到 $\im A$ 的同构。与 @ref(thm-la-four-subspaces) 相比，复数情形要把各行**共轭转置**后再取张成空间。

还有一个常用推论。由 $x^{\mathrm H}A^{\mathrm H}Ax=\left\lVert Ax\right\rVert_2^2$ 可知 $\ker\left(A^{\mathrm H}A\right)=\ker A$，因此 Gram 矩阵 $A^{\mathrm H}A$ 与 $A$ 同秩。由 @ref(thm-la-spectral, text="埃尔米特矩阵的谱定理")，$A^{\mathrm H}A$ 的非零特征值按重数计恰有 $r$ 个。它们都为正，开平方便得到 $A$ 的全部非零奇异值，见 @ref(sec-la-svd)。

::: example {#exa-ma-conjugate-row title="普通转置与共轭转置给出不同的直线"}
取 $A=\begin{bmatrix}1&\mathrm i\end{bmatrix}$。若只转置，所得列向量属于 $\ker A$。两种乘法给出

$$
\begin{aligned}
AA^{\mathsf T}&=1+\mathrm i^2=0,\\
AA^{\mathrm H}&=1+\mathrm i\left(-\mathrm i\right)=2.
\end{aligned}
$$ {numbered=false}

$A^{\mathsf T}$ 和 $A^{\mathrm H}$ 各自张成一条复直线。前者张成核，后者张成核的正交补。检验正交性时需要对其中一列取共轭转置。
:::

### 用实方程求复矩阵的逆 {#sec-ma-real-complex-inv}

设 $A,B$ 是同阶实方阵，$Z=A+\mathrm i B$ 可逆。若 $A$ 奇异，仍可选实数 $t$ 使 $E=A+tB$ 可逆。因为多项式 $\det\left(A+tB\right)$ 在 $t=\mathrm i$ 处非零，实根只有有限个。令 $F=B-tA$，则 $\left(1-\mathrm i t\right)Z=E+\mathrm i F$。

先解 $\left(E+\mathrm i F\right)\left(U+\mathrm i V\right)=I$，其中 $U,V$ 为实矩阵。虚部给出 $V=-E^{-1}FU$，代回实部就得到 $\left(E+FE^{-1}F\right)U=I$。令 $S=E+FE^{-1}F$。它有右逆，故可逆。又因 $S=E\left(I+\left(E^{-1}F\right)^2\right)$，$E^{-1}F$ 与括号内矩阵的逆可交换。于是 $V=-S^{-1}FE^{-1}$。乘回标量 $1-\mathrm i t$ 得 [@petersen-matrix-cookbook]

$$
\begin{aligned}
K&=FE^{-1},\\
Z^{-1}&=S^{-1}\left(I-tK\right)\\
&\quad-\mathrm i S^{-1}\left(tI+K\right).
\end{aligned}
$$ {#eq-ma-complex-inv}

若 $A$ 可逆，可直接取 $t=0$。反过来，取 $A=0$、$B=I$ 时必须换一个参数。取 $t=1$ 得 $E=F=I$、$S=2I$，结果是 $-\mathrm i I$。实际计算时，尽量用已有的实矩阵分解求解方程组。

### 换基与不变量

@ref(sec-la-change-basis, text="换基公式") 区分了输入、输出分别换基和同一空间换基。对同阶方阵 $A,B$，@ref(sec-la-determinants) 中的乘法公式给出 $\det\left(AB\right)=\det A\det B$。因此相似变换中的两个换基因子对行列式的作用相消。另由置换展开，对 $n$ 阶方阵有 $\det\left(cA\right)=c^n\det A$，转置保持行列式，共轭转置则使行列式变为其共轭。

@ref(tab-ma-equiv-transforms) 中，$P,Q$ 是维数相容的可逆方阵，$U$ 是酉矩阵。第一行允许输入与输出空间独立换基。相似（similarity）对应同一算子的换基。对复数域上的形式 $x^{\mathrm H}Ax$ 作代换 $x=Py$ 则得到 $y^{\mathrm H}P^{\mathrm H}APy$，称为 $*$-合同（$*$-congruence）。实数情形退化为普通合同。

::: table {#tab-ma-equiv-transforms caption="四种变换及其保持的量"}
| 变换 | 新矩阵 | 不变量 |
| --- | --- | --- |
| 等价 | $PAQ$ | 秩 |
| 相似 | $P^{-1}AP$ | 特征值、迹、行列式与若尔当结构 |
| $*$-合同 | $P^{\mathrm H}AP$ | 秩，埃尔米特矩阵的惯性指数 |
| 酉相似 | $U^{\mathrm H}AU$ | 特征值、奇异值与酉不变范数 |
:::

相似保持特征多项式，因为 $tI-P^{-1}AP=P^{-1}\left(tI-A\right)P$。若尔当结构由 @ref(thm-ma-jordan) 的唯一性确定。对于埃尔米特矩阵，正、负、零特征值的个数在 $*$-合同下保持不变，见 @ref(thm-ma-inertia-schur)。酉相似还使新矩阵的 Gram 矩阵与 $A^{\mathrm H}A$ 酉相似，故保持奇异值。

### 特殊矩阵与正规矩阵的谱

@ref(tab-ma-special-matrices) 列出常用方阵的判别条件。正交矩阵取实数域，非负矩阵与随机矩阵的元素均为实数。最后两行用下标描述各元素的排列，$t_k,h_k,c_k$ 为相应的标量序列，详见 @ref(sec-ma-nonnegative-structured)。

::: table {#tab-ma-special-matrices caption="常见方阵的定义"}
| 名称 | 判别条件 |
| --- | --- |
| 对称、反对称 | 分别满足 $A^{\mathsf T}=A$、$A^{\mathsf T}=-A$ |
| 埃尔米特、反埃尔米特 | 分别满足 $A^{\mathrm H}=A$、$A^{\mathrm H}=-A$ |
| 正交、酉 | 分别满足 $Q^{\mathsf T}Q=I$、$U^{\mathrm H}U=I$ |
| 正规 | $A^{\mathrm H}A=AA^{\mathrm H}$ |
| 幂等、对合 | 分别满足 $A^2=A$、$A^2=I$ |
| 幂零 | 存在正整数 $k$ 使 $A^k=0$ |
| 非负 | 每个 $a_{ij}\ge0$ |
| 行随机 | 非负且每一行的和为 $1$ |
| 列随机 | 非负且每一列的和为 $1$ |
| 托普利兹、汉克尔 | 分别有 $a_{ij}=t_{i-j}$、$a_{ij}=h_{i+j}$ |
| 循环 | $a_{ij}=c_{\left(i-j\right)\bmod n}$ |
:::

若 $A$ 是埃尔米特矩阵（Hermitian matrix），则 $\overline{x^{\mathrm H}Ax}=x^{\mathrm H}A^{\mathrm H}x=x^{\mathrm H}Ax$，故二次型取实值。对特征向量 $v$，商 $v^{\mathrm H}Av/\left(v^{\mathrm H}v\right)$ 就是相应的特征值，因而为实数。

任意复方阵都能唯一写成 $A=H+\mathrm i K$，其中 $H,K$ 均为埃尔米特矩阵。把等式与其共轭转置相加、相减，分别得到

$$
H=\frac{A+A^{\mathrm H}}2,\qquad
K=\frac{A-A^{\mathrm H}}{2\mathrm i}.
$$ {numbered=false}

直接取共轭转置即可验证两者的埃尔米特性。特别地，若 $A^{\mathrm H}=-A$，则 $H=0$，故 $A$ 的特征值都在虚轴上。

酉矩阵（unitary matrix）满足 $U^{-1}=U^{\mathrm H}$，因此

$$
\begin{aligned}
\left\langle Ux,Uy\right\rangle&=\left\langle x,y\right\rangle,\\
\left\lVert Ux\right\rVert_2&=\left\lVert x\right\rVert_2.
\end{aligned}
$$ {numbered=false}

例如实平面旋转保持长度。量子力学中，归一化的状态向量 $\psi$ 满足 $\sum_j|\psi_j|^2=1$，酉演化保持这个概率总和。这里用到内积的正定性。闵可夫斯基空间的二次型 $t^2-x^2-y^2-z^2$ 在非零向量 $(1,1,0,0)$ 上取零，保持这个二次型的变换未必保持欧氏长度。

一般地，对非零 $x$，精确施行酉变换会同时保持 $\left\lVert x\right\rVert_2$ 和 $\left\lVert \Delta x\right\rVert_2$，从而保持输入的相对误差。这解释了正交变换在数值算法中的作用。判断整个算法的稳定性还要分析每一步新引入的舍入误差 [@trefethen-bau]。

埃尔米特矩阵、反埃尔米特矩阵与酉矩阵都与自己的共轭转置可交换，因而都是正规矩阵（normal matrix）。@ref(thm-la-spectral) 从实对称矩阵的正交对角化讲到复正规矩阵的酉对角化。下面从任意复方阵都能酉三角化这一事实出发，看正规性如何迫使三角阵的非对角元全部为零 [@horn-johnson-matrix; @axler-ladw]。

::: theorem {#thm-ma-normal-spectral title="正规矩阵的酉对角化谱定理"}
复方阵 $A \in \CC^{n \times n}$ 是正规矩阵（$AA^{\mathrm{H}} = A^{\mathrm{H}}A$），当且仅当存在酉矩阵 $U \in \CC^{n \times n}$ 与对角矩阵 $\Lambda = \diag\left(\lambda_1, \dots, \lambda_n\right)$，使得

$$
A = U\Lambda U^{\mathrm H}.
$$ {#eq-ma-normal-diag}

将特征值按模从大到小排列，按重数计，则 $\sigma_i\left(A\right) = \left\lvert \lambda_i\left(A\right) \right\rvert$。
:::

::: proof
**充分性**　若 $A=U\Lambda U^{\mathrm H}$，则 $AA^{\mathrm H}$ 和 $A^{\mathrm H}A$ 分别酉相似于 $\Lambda\Lambda^{\mathrm H}$ 和 $\Lambda^{\mathrm H}\Lambda$，且使用同一个 $U$。这两个对角矩阵相等，故 $A$ 正规。

**必要性**　由 @ref(thm-ma-schur, text="舒尔（Schur）酉三角化定理")，存在酉矩阵 $U$ 与上三角矩阵 $T = \left(t_{ij}\right)$ 使得 $A = UTU^{\mathrm{H}}$。因 $A$ 正规，故 $T$ 亦正规，即 $TT^{\mathrm{H}} = T^{\mathrm{H}}T$。比较等式两端第 $\left(1, 1\right)$ 项得

$$
\sum_{j=1}^{n} \left\lvert t_{1j} \right\rvert^2 = \left\lvert t_{11} \right\rvert^2,
$$ {numbered=false}

所以 $j>1$ 时 $t_{1j}=0$。此时 $T$ 是一阶块与右下角子矩阵的直和，右下角仍为正规上三角阵。对阶数归纳可知 $T$ 是对角阵。此时 $A^{\mathrm H}A$ 的特征值就是 $\left\lvert \lambda_i\right\rvert^2$，开平方并按降序排列即得奇异值。
:::

把 $U$ 的列按特征值分组，每组张成对应的特征空间。不同组的列彼此正交，因此不同特征值对应的特征空间互相正交。

### 幂等矩阵与投影方向

@ref(thm-la-projection, text="正交投影定理") 用残差与目标子空间正交来刻画最近点。若只要求投影后的点再投影一次保持不动，就得到幂等性（idempotence）。幂等性允许沿不同的方向投向同一个子空间。

::: example {#exa-ma-oblique title="投到同一条直线的两种方法"}
在实平面上比较

$$
P=\begin{bmatrix}1&1\\0&0\end{bmatrix},
\quad Q=\begin{bmatrix}1&0\\0&0\end{bmatrix}.
$$ {numbered=false}

两者都把平面映到横轴，并固定横轴上的每一点，故 $P^2=P$、$Q^2=Q$。对 $x=\begin{bmatrix}1\\1\end{bmatrix}$，有

$$
\begin{aligned}
Px&=\begin{bmatrix}2\\0\end{bmatrix},
&x-Px&=\begin{bmatrix}-1\\1\end{bmatrix},\\
Qx&=\begin{bmatrix}1\\0\end{bmatrix},
&x-Qx&=\begin{bmatrix}0\\1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

两个残差分别张成 $\ker P$ 和 $\ker Q$。只有后者垂直于横轴。$P$ 是斜投影（oblique projection），$Q$ 是正交投影。相应的距离分别为 $\sqrt{2}$ 和 $1$。
:::

![从同一点向横轴作斜投影和正交投影，落点分别在横坐标 2 和 1 处](../assets/figures/ma-projection-directions.svg) {#fig-ma-projection-directions caption="两条虚线都沿相应投影的核方向。横轴上离给定点最近的是直角标记处的垂足。"}

@ref(fig-ma-projection-directions) 中的两个矩阵都能对角化。若要选出标准正交特征基，像与核还需相互正交。

::: proposition {#prop-ma-orth-proj title="投影矩阵与正交投影的代数刻画"}
前两项设 $P\in\CC^{n\times n}$ 且 $P^2=P$。第三项给出从列空间构造正交投影的方法。

1. $P\left(I - P\right) = 0$，且 $\CC^n = \im\left(P\right) \oplus \ker\left(P\right)$；当且仅当 $P^{\mathrm{H}} = P$ 时，该直和为正交直和。

2. $P$ 必可对角化，其特征值只能为 $0$ 或 $1$，且 $\rank\left(P\right) = \tr\left(P\right)$。

3. 对满列秩矩阵 $A\in\CC^{m\times n}$，记 $P$ 为 $\CC^m$ 中到 $\im A$ 的正交投影矩阵，则

$$
P = A\left(A^{\mathrm{H}}A\right)^{-1}A^{\mathrm{H}}.
$$ {#eq-ma-orth-proj}

特别地，若 $Q \in \CC^{m \times n}$ 具有标准正交列向量（$Q^{\mathrm{H}}Q = I_n$），则简化为 $P = QQ^{\mathrm{H}}$。
:::

::: proof
**分解与谱**　写 $x=Px+\left(I-P\right)x$。第一项属于 $\im P$，第二项由 $P\left(I-P\right)=0$ 知属于 $\ker P$。$P$ 固定像空间的每个向量，在核上为零，故两空间的交只有零向量。拼接两空间的基，$P$ 的矩阵便是由单位块和零块组成的对角阵。若像或核是零空间，就省去相应的块。相似变换保持秩与迹，所以两者都等于特征值 $1$ 的重数。

**正交性**　若 $P=P^{\mathrm H}$，则 $\left(Px\right)^{\mathrm H}\left(I-P\right)y=0$。反过来，若对任意 $x,y$ 都有这一等式，则 $P^{\mathrm H}\left(I-P\right)=0$，即 $P^{\mathrm H}=P^{\mathrm H}P$。右边是埃尔米特矩阵，取共轭转置即得 $P=P^{\mathrm H}P=P^{\mathrm H}$。

**投影公式**　$A$ 满列秩，所以 $A^{\mathrm H}A$ 可逆。要将 $b$ 分成 $Ac$ 与正交残差，必须且只需 $A^{\mathrm H}\left(b-Ac\right)=0$。解得唯一的 $c=\left(A^{\mathrm H}A\right)^{-1}A^{\mathrm H}b$，从而 $Ac=Pb$，其中 $P$ 由 @ref(eq-ma-orth-proj) 给出。
:::

::: exercise {#ex-ma-complex-projection title="向一条复直线投影"}
取 @ref(exa-ma-conjugate-row) 中的 $A$，令 $u=A^{\mathrm H}$。求到 $\Span\left\{u\right\}$ 的正交投影矩阵 $P$，并求 $Pe_2$。用残差检验投影方向，再用迹检验秩。若计算投影系数时只用转置，会出现什么问题？
:::

::: solution {fold="closed"}
$\left\langle u,u\right\rangle=2$，而 $\left\langle u,e_2\right\rangle=\mathrm i$。由 @ref(eq-ma-orth-proj) 有

$$
\begin{aligned}
P&=\frac{uu^{\mathrm H}}{2}
=\frac12\begin{bmatrix}1&\mathrm i\\-\mathrm i&1\end{bmatrix},\\
Pe_2&=\frac{\mathrm i}{2}u
=\frac12\begin{bmatrix}\mathrm i\\1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

残差与 $u$ 正交，因为 $u^{\mathrm H}\left(e_2-Pe_2\right)=\mathrm i-\mathrm i=0$。$P$ 幂等，故 $\rank P=\tr P=1$，与目标空间的维数一致。若只用转置，分母 $u^{\mathsf T}u=1+\left(-\mathrm i\right)^2=0$，投影系数便无从计算。
:::

## 矩阵范数、条件数与矩阵级数 {#sec-ma-norms-cond}

@ref(ex-ma-close-columns) 中，两组输入和输出都可以相减。固定 $A$，差向量满足 $\Delta b=A\Delta x$。想要对所有方向给出同一个上界，就要把矩阵也赋予一个大小 [@horn-johnson-matrix; @trefethen-bau]。

### 逐元素范数与诱导范数

把矩阵的全部元素排成一个向量，测量的是这组数的大小。把矩阵看成线性映射，关心的是单位输入最多被拉长多少。两种问题都能用范数描述，计算方法和结果却可能不同。

::: definition {#def-ma-matrix-norm title="矩阵范数与次乘性"}
映射 $\left\lVert \cdot \right\rVert\colon \CC^{m \times n} \to \left[0, \infty\right)$ 称为向量空间意义下的矩阵范数，若对任意 $A, B \in \CC^{m \times n}$ 与 $\alpha \in \CC$ 满足：

1. 正定性：$\left\lVert A \right\rVert\geq 0$，且 $\left\lVert A \right\rVert= 0 \Leftrightarrow A = 0$；
2. 绝对齐次性：$\left\lVert \alpha A \right\rVert= \left\lvert \alpha \right\rvert\left\lVert A \right\rVert$；
3. 三角不等式：$\left\lVert A + B \right\rVert\leq \left\lVert A \right\rVert+ \left\lVert B \right\rVert$。

若在方阵空间（或维数相容的矩阵族）上还满足次乘性（Submultiplicativity）

$$
\left\lVert AB \right\rVert\leq \left\lVert A \right\rVert\left\lVert B \right\rVert,
$$ {#eq-ma-submult}

则称其为乘法相容矩阵范数（常简称矩阵范数）。
:::

将 $A$ 的 $mn$ 个元素排成向量并取 @ref(def-la-vec-norm, text="向量范数")，得到**逐元素范数**（entrywise norm）。对 $1\le p<\infty$ 记

$$
\left\lVert A\right\rVert_{p,p}
=\left(\sum_{i=1}^m\sum_{j=1}^n
\left\lvert a_{ij}\right\rvert^p\right)^{1/p}.
$$ {numbered=false}

当 $p=1$ 时，结果是所有元素的模之和。当 $p=2$ 时，得到 @ref(eq-ma-frob, text="Frobenius 范数")。当 $p=\infty$ 时，取逐元素最大绝对值 $\left\lVert A\right\rVert_{\max}=\max_{i,j}\left\lvert a_{ij}\right\rvert$。

::: example {#exa-ma-entrywise-product title="逐元素范数何时可能违反次乘性"}
取全为 $1$ 的二阶矩阵 $J$，则 $J^2=2J$，所以 $\left\lVert J^2\right\rVert_{\max}=2>\left\lVert J\right\rVert_{\max}^2$。

更一般地，对有限的 $p$，由 $\left\lVert J\right\rVert_{p,p}=4^{1/p}$ 可得

$$
\frac{\left\lVert J^2\right\rVert_{p,p}}
{\left\lVert J\right\rVert_{p,p}^2}
=2^{1-2/p}.
$$ {numbered=false}

当 $p>2$ 时，比值大于 $1$。在 $p=2$ 处恰好取等号。
:::

反过来，$1\le p\le2$ 时，逐元素范数满足次乘性。记 $a_i$ 为 $A$ 的第 $i$ 行转置所得的列向量，$b_j$ 为 $B$ 的第 $j$ 列。对任一非零向量，先除以它的 $p$-范数，每个分量的模就不超过 $1$，故各分量的模平方不超过模的 $p$ 次幂。这说明 $\left\lVert x\right\rVert_2\le\left\lVert x\right\rVert_p$。由柯西–施瓦茨不等式，

$$
\begin{aligned}
\left\lvert\left(AB\right)_{ij}\right\rvert
&\le\left\lVert a_i\right\rVert_2\left\lVert b_j\right\rVert_2\\
&\le\left\lVert a_i\right\rVert_p\left\lVert b_j\right\rVert_p.
\end{aligned}
$$ {numbered=false}

两边取 $p$ 次幂，对 $i,j$ 求和。右端的双重和拆成两个和的乘积，恰为 $\left\lVert A\right\rVert_{p,p}^p\left\lVert B\right\rVert_{p,p}^p$。开 $p$ 次方即得结论。

::: definition {#def-ma-induced-norm title="诱导矩阵范数（算子范数）"}
对 $1\le p\le\infty$，在输入与输出空间都用向量 $p$-范数（见 @ref(def-la-vec-norm)）。$A\in\CC^{m\times n}$ 的诱导范数（induced norm）为

$$
\begin{aligned}
\left\lVert A\right\rVert_p&=\sup_{x\ne0}\frac{\left\lVert Ax\right\rVert_p}{\left\lVert x\right\rVert_p}\\
&=\max_{\left\lVert x\right\rVert_p=1}\left\lVert Ax\right\rVert_p.
\end{aligned}
$$ {#eq-ma-induced-norm}
:::

任意非零输入都可以先除以自身长度。有限维空间的单位球面紧，连续函数 $x\mapsto\left\lVert Ax\right\rVert_p$ 在上面取得最大值。若最大值为零，则 $A$ 把每个向量映为零。绝对齐次性和三角不等式由向量范数的对应性质直接得到。

对其他向量范数，也可用同一比值定义诱导范数。每个空间固定一个向量范数，复合映射的中间空间必须沿用同一范数。特别地，输入、输出使用同一个 $p$-范数时，定义给出 $\left\lVert I\right\rVert_p=1$ 和 $\left\lVert Ax\right\rVert_p\le\left\lVert A\right\rVert_p\left\lVert x\right\rVert_p$。依次对 $A,B$ 使用后一式，再对所有单位输入取最大值，就得到次乘性。

::: table {#tab-ma-induced-norms caption="三种诱导范数和达到最大值的方向"}
| 范数 | 数值 | 输入方向 |
| --- | --- | --- |
| $\left\lVert A\right\rVert_1$ | 最大绝对列和 | 对应的标准基向量 |
| $\left\lVert A\right\rVert_\infty$ | 最大绝对行和 | 与该行逐项抵消相位 |
| $\left\lVert A\right\rVert_2$ | 最大奇异值 | 对应的右奇异向量 |
:::

**列和**　记 $\displaystyle c_j=\sum_i\left\lvert a_{ij}\right\rvert$，将乘积按列展开，则

$$
\left\lVert Ax\right\rVert_1\le\sum_j c_j\left\lvert x_j\right\rvert\le\left(\max_j c_j\right)\left\lVert x\right\rVert_1.
$$ {numbered=false}

若第 $k$ 列的绝对列和最大，取 $x=e_k$ 即达到上界。

**行和**　记 $\displaystyle s_i=\sum_j\left\lvert a_{ij}\right\rvert$，则 $\left\lvert \left(Ax\right)_i\right\rvert\le s_i\left\lVert x\right\rVert_\infty$。选取 $s_k$ 最大的一行。当 $a_{kj}\ne0$ 时取 $x_j=\overline{a_{kj}}/\left\lvert a_{kj}\right\rvert$，其余位置取 $1$。此时 $\left\lVert x\right\rVert_\infty=1$，且第 $k$ 行的各项均为非负实数，故 $\left(Ax\right)_k=s_k$。

**谱范数**　由 @ref(thm-la-svd)，把 $x$ 在右奇异向量基下写成坐标 $z=V^{\mathrm H}x$。令 $q=\min\left(m,n\right)$，按降序列出全部 $q$ 个奇异值，包含零。于是

$$
\begin{aligned}
\left\lVert Ax\right\rVert_2^2&=\sum_{i=1}^q\sigma_i^2\left\lvert z_i\right\rvert^2\\
&\le\sigma_1^2\left\lVert x\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

取 $x=v_1$ 即达上界，故 $\left\lVert A\right\rVert_2=\sigma_1=\sqrt{\lambda_{\max}\left(A^{\mathrm H}A\right)}$。若对任意相容的酉矩阵 $U,V$ 都有 $\left\lVert UAV\right\rVert=\left\lVert A\right\rVert$，则称此范数**酉不变**。谱范数就是一例。

::: example {#exa-ma-phase-row title="复数行的取等方向"}
令 $A=\begin{bmatrix}1&\mathrm i\end{bmatrix}$。输入的无穷范数为 $1$ 时，两个分量的模都不超过 $1$，故输出的模至多是 $2$。取 $x=\begin{bmatrix}1\\1\end{bmatrix}$ 只得到 $\left\lvert1+\mathrm i\right\rvert=\sqrt2$。把第二个分量改成 $-\mathrm i$，两项便同为 $1$，从而达到上界 $2$。
:::

### 奇异值的范数

::: definition {#def-ma-schatten-norm title="Frobenius 范数、核范数与 Schatten $p$-范数"}
对 $A\in\CC^{m\times n}$，记 $q=\min\left(m,n\right)$。Schatten 范数取奇异值向量的相应范数。第一式适用于 $1\le p<\infty$。

$$
\begin{aligned}
\left\lVert A\right\rVert_{S_p}&=\left(\sum_{i=1}^q \sigma_i^p\right)^{1/p},\\
\left\lVert A\right\rVert_{S_\infty}&=\sigma_1.
\end{aligned}
$$ {#eq-ma-schatten}

1. 核范数（nuclear norm）为 $\displaystyle\left\lVert A\right\rVert_*=\left\lVert A\right\rVert_{S_1}=\sum_i\sigma_i$。

2. Frobenius 范数是 $\left\lVert A\right\rVert_{S_2}$，满足

$$
\begin{aligned}
\left\lVert A \right\rVert_{\mathrm{F}} &\coloneqq \sqrt{\sum_{i=1}^{m}\sum_{j=1}^{n} \left\lvert a_{ij} \right\rvert^2} \\
  &= \sqrt{\tr\left(A^{\mathrm{H}}A\right)} \\
  &=\sqrt{\sum_i \sigma_i^2}.
\end{aligned}
$$ {#eq-ma-frob}

3. 谱范数（$p = \infty$）：$\left\lVert A \right\rVert_{S_\infty} = \left\lVert A \right\rVert_2 = \sigma_{\max}\left(A\right)$。
:::

由 @ref(eq-ma-trace-trick) 和 $A^{\mathrm H}A$ 的谱可得 @ref(eq-ma-frob)。Frobenius 范数来自内积 $\left\langle A,B\right\rangle_{\mathrm F}=\tr\left(A^{\mathrm H}B\right)$，相当于把矩阵拉直后取欧氏长度。若 $n>1$，则 $\left\lVert I_n\right\rVert_{\mathrm F}=\sqrt n>1$，因此它不能由输入输出使用同一个向量范数的方式诱导出来。它仍满足次乘性，见下文。

**为什么是范数**　左右乘酉矩阵不改变奇异值，故上述各量酉不变。正定性与绝对齐次性可直接从奇异值分解读出。三角不等式可由下列对偶公式得到。取 $1/p+1/s=1$，约定 $1/\infty=0$，则

$$
\left\lVert A\right\rVert_{S_p}=\max_{\left\lVert B\right\rVert_{S_s}\le1}\left\lvert \tr\left(B^{\mathrm H}A\right)\right\rvert.
$$ {numbered=false}

事实上，@ref(thm-ma-von-neumann) 用奇异值乘积之和界定迹的绝对值，再用向量的 Hölder 不等式即得上界。若 $A\ne0$，令 $B$ 与 $A$ 使用同样的左右奇异向量。当 $1<p<\infty$ 时，取 $B$ 的奇异值为 $\left(\sigma_i/\left\lVert A\right\rVert_{S_p}\right)^{p-1}$，它们的 $s$ 次幂之和为 $1$，代回迹中恰得上界。$p=1$ 时取全部奇异值为 $1$，$p=\infty$ 时只取首项为 $1$，其余为零。$A=0$ 时两边同为零。对每个允许的 $B$ 用标量三角不等式，再取最大值，即证矩阵的三角不等式。

**选读　核范数与秩的凸包络**　若 $\left\lVert X\right\rVert_2\le1$，则每个奇异值至多为 $1$，所以 $\left\lVert X\right\rVert_*\le\rank X$。在这个单位球上，核范数是秩函数的最大凸下界，称为它的凸包络（convex envelope）。

为证明这一点，将奇异值按降序排列，记 $\sigma_{q+1}=0$。沿用 $X$ 的左右奇异向量，令 $\displaystyle W_k=\sum_{i=1}^k u_i v_i^{\mathrm H}$。$W_k$ 的前 $k$ 个奇异值为 $1$，其余为零，故它在单位球上且秩为 $k$。令 $a_k=\sigma_k-\sigma_{k+1}$，则

$$
\begin{aligned}
X&=\sum_{k=1}^q a_k W_k,\\
\sum_{k=1}^q a_k&=\sigma_1\le1.
\end{aligned}
$$ {numbered=false}

第一式中 $u_i v_i^{\mathrm H}$ 的系数恰为 $\displaystyle\sum_{k=i}^q a_k=\sigma_i$。所有权重非负，再给零矩阵分配权重 $1-\sigma_1$ 就得到凸组合。设凸函数 $g$ 在球上处处不超过秩，则 $g\left(0\right)\le0$，从而

$$
\begin{aligned}
g\left(X\right)&\le\sum_{k=1}^q k a_k\\
&=\sum_{i=1}^q\sigma_i=\left\lVert X\right\rVert_*.
\end{aligned}
$$ {numbered=false}

这说明在谱范数受限的低秩恢复问题中，若保留观测约束，用核范数代替秩可以得到凸的目标函数。两种目标的最优解是否相同，还取决于观测条件。

::: proposition {#prop-ma-norm-relations title="常用矩阵范数间的等价与乘积不等式"}
设 $A\in\CC^{m\times n}$ 的秩为 $r$，$B\in\CC^{n\times p}$。则有以下估计。

$$
\begin{aligned}
\left\lVert A\right\rVert_2&\le\left\lVert A\right\rVert_{\mathrm F}\le\sqrt r\,\left\lVert A\right\rVert_2,\\
\left\lVert A\right\rVert_{\mathrm F}&\le\left\lVert A\right\rVert_*\le\sqrt r\,\left\lVert A\right\rVert_{\mathrm F}.
\end{aligned}
$$ {#eq-ma-norm-equiv}

$$
\left\lVert A \right\rVert_2  \leq \sqrt{\left\lVert A \right\rVert_1 \left\lVert A \right\rVert_\infty},
$$ {#eq-ma-norm-1inf}

$$
\begin{aligned}
\left\lVert AB\right\rVert_{\mathrm F}&\le\left\lVert A\right\rVert_2\left\lVert B\right\rVert_{\mathrm F},\\
\left\lVert AB\right\rVert_{\mathrm F}&\le\left\lVert A\right\rVert_{\mathrm F}\left\lVert B\right\rVert_2.
\end{aligned}
$$ {#eq-ma-norm-frob-prod}
:::

::: proof
若 $r=0$，各式显然成立。否则对 $r$ 个正奇异值用向量的最大范数、二范数与一范数之间的不等式，即得 @ref(eq-ma-norm-equiv)。记 $\rho$ 为特征值模的最大值。对方阵的单位特征向量应用诱导范数定义，就有谱半径不超过诱导范数。再由共轭转置把绝对列和变为绝对行和，得到

$$
\begin{aligned}
\left\lVert A \right\rVert_2^2 &= \rho\left(A^{\mathrm{H}}A\right) \\
  &\leq \left\lVert A^{\mathrm{H}}A \right\rVert_1 \\
  &\leq \left\lVert A^{\mathrm{H}} \right\rVert_1 \left\lVert A \right\rVert_1 \\
  &= \left\lVert A \right\rVert_\infty \left\lVert A \right\rVert_1,
\end{aligned}
$$ {numbered=false}

开平方即得 @ref(eq-ma-norm-1inf)。对 @ref(eq-ma-norm-frob-prod)，将 $B$ 的各列记为 $b_j$，则

$$
\begin{aligned}
\left\lVert AB \right\rVert_{\mathrm{F}}^2 &= \sum_{j=1}^{p} \left\lVert Ab_j \right\rVert_2^2 \\
  &\leq \sum_{j=1}^{p} \left\lVert A \right\rVert_2^2 \left\lVert b_j \right\rVert_2^2 \\
  &= \left\lVert A \right\rVert_2^2 \left\lVert B \right\rVert_{\mathrm{F}}^2;
\end{aligned}
$$ {numbered=false}

对 $\left(AB\right)^{\mathrm H}=B^{\mathrm H}A^{\mathrm H}$ 使用同一不等式即得另一半。再用 $\left\lVert A\right\rVert_2\le\left\lVert A\right\rVert_{\mathrm F}$ 可知 Frobenius 范数满足次乘性。
:::

@ref(tab-ma-norm-equiv-grid) 与 @ref(tab-ma-norm-equiv-singular) 给出常用的上界 [@petersen-matrix-cookbook]。行、列的标签均为范数下标。查第 $p$ 行、第 $q$ 列得到系数 $c$，表示 $\left\lVert A\right\rVert_p\le c\left\lVert A\right\rVert_q$。这里 $A$ 为 $m\times n$ 矩阵，秩为 $r$。固定秩后，表中系数未必最小。

::: table {#tab-ma-norm-equiv-grid caption="范数换算系数，按目标行、已知列查表"}
| 目标 | $\max$ | $1$ | $\infty$ |
| --- | --- | --- | --- |
| $\max$ | $1$ | $1$ | $1$ |
| $1$ | $m$ | $1$ | $m$ |
| $\infty$ | $n$ | $n$ | $1$ |
| $2$ | $\sqrt{mn}$ | $\sqrt n$ | $\sqrt m$ |
| $\mathrm F$ | $\sqrt{mn}$ | $\sqrt n$ | $\sqrt m$ |
| $*$ | $\sqrt{mnr}$ | $\sqrt{nr}$ | $\sqrt{mr}$ |
:::

::: table {#tab-ma-norm-equiv-singular caption="已知谱范数、Frobenius 范数或核范数时的换算系数"}
| 目标 | $2$ | $\mathrm F$ | $*$ |
| --- | --- | --- | --- |
| $\max$ | $1$ | $1$ | $1$ |
| $1$ | $\sqrt m$ | $\sqrt m$ | $\sqrt m$ |
| $\infty$ | $\sqrt n$ | $\sqrt n$ | $\sqrt n$ |
| $2$ | $1$ | $1$ | $1$ |
| $\mathrm F$ | $\sqrt r$ | $1$ | $1$ |
| $*$ | $r$ | $\sqrt r$ | $1$ |
:::

先看 @ref(tab-ma-norm-equiv-grid)。每列至多有 $m$ 个元素，每行至多有 $n$ 个元素。用最大元素模逐项估计就得到第一列的前五个系数。反过来，最大元素模不超过最大绝对列和或最大绝对行和。每列二范数都不超过该列的一范数，将 $n$ 列的长度平方相加，得到 $\left\lVert A\right\rVert_{\mathrm F}\le\sqrt n\,\left\lVert A\right\rVert_1$。再用 @ref(eq-ma-norm-equiv) 就得到最后一行第二个系数 $\sqrt{nr}$。

再看 @ref(tab-ma-norm-equiv-singular)。每列的一范数至多是其二范数的 $\sqrt m$ 倍，而 $\left\lVert Ae_j\right\rVert_2\le\left\lVert A\right\rVert_2$，所以 $\left\lVert A\right\rVert_1\le\sqrt m\,\left\lVert A\right\rVert_2$。行的估计可用共轭转置得到。

::: example {#exa-ma-norms-calc title="同一张矩阵表的六种大小"}
取 $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$。最大元素模为 $4$，绝对列和为 $4,6$，绝对行和为 $3,7$，所以 $\left\lVert A\right\rVert_1=6$、$\left\lVert A\right\rVert_\infty=7$。全部元素的平方和为 $30$，故 $\left\lVert A\right\rVert_{\mathrm F}=\sqrt{30}$。

$$
A^{\mathsf T}A=\begin{bmatrix}10&14\\14&20\end{bmatrix}.
$$ {numbered=false}

这个矩阵的迹为 $30$，行列式为 $4$，故其特征值是 $\lambda_\pm=15\pm\sqrt{221}$。于是

$$
\begin{aligned}
\left\lVert A\right\rVert_2&=\sqrt{\lambda_+}\approx5.465,\\
\left\lVert A\right\rVert_*^2&=\lambda_++\lambda_-+2\sqrt{\lambda_+\lambda_-}\\
&=30+4=34.
\end{aligned}
$$ {numbered=false}

这里 $\left\lVert A\right\rVert_{\mathrm F}<\sqrt{\left\lVert A\right\rVert_1\left\lVert A\right\rVert_\infty}$。这一比较不能推广到所有矩阵。取二阶单位矩阵，左边为 $\sqrt2$，右边只有 $1$。
:::

### 矩阵条件数与相对误差

从 $b$ 反求 $x$ 时，绝对误差由逆映射的伸缩决定。若要比较两者的相对误差，还须计入正向映射对原始输入的伸缩 [@trefethen-bau; @golub-vanloan]。

::: definition {#def-ma-cond-num title="矩阵的条件数"}
设 $A$ 为可逆实或复方阵，输入与输出使用同一向量范数。用相应的诱导矩阵范数定义**条件数**（condition number）$\kappa\left(A\right)=\left\lVert A\right\rVert\left\lVert A^{-1}\right\rVert$。选定向量 $p$-范数时写成

$$
\kappa_p\left(A\right) \coloneqq \left\lVert A \right\rVert_p \left\lVert A^{-1} \right\rVert_p.
$$ {#eq-ma-cond}

特别地，二范数对应的谱条件数等于最大奇异值与最小奇异值之比。

$$
\kappa_2\left(A\right) = \frac{\sigma_{\max}\left(A\right)}{\sigma_{\min}\left(A\right)}.
$$ {numbered=false}

当 $A$ 奇异时，约定 $\kappa_p\left(A\right) \coloneqq +\infty$。
:::

由 @ref(eq-ma-submult) 和 $\left\lVert I\right\rVert_p=1$ 得 $\kappa_p\left(A\right)\ge1$。奇异值分解中，可逆方阵取逆相当于交换左右奇异向量，并将各奇异值取倒数，所以 $\left\lVert A^{-1}\right\rVert_2=1/\sigma_{\min}\left(A\right)$。

回到开篇的问题。若 $A$ 可逆，$Ax=b\ne0$，仅扰动右端，则 $A\Delta x=\Delta b$。因此 $\left\lVert \Delta x\right\rVert_p\le\left\lVert A^{-1}\right\rVert_p\left\lVert \Delta b\right\rVert_p$。再用 $\left\lVert b\right\rVert_p\le\left\lVert A\right\rVert_p\left\lVert x\right\rVert_p$，可得

$$
\frac{\left\lVert \Delta x\right\rVert_p}{\left\lVert x\right\rVert_p}\le\kappa_p\left(A\right)\frac{\left\lVert \Delta b\right\rVert_p}{\left\lVert b\right\rVert_p}.
$$ {#eq-ma-cond-rhs}

对 @ref(ex-ma-close-columns) 中的 $A_\varepsilon$，两个奇异值的乘积为 $\left\lvert \det A_\varepsilon\right\rvert=\varepsilon$，最大奇异值至少为 $\left\lVert A_\varepsilon e_1\right\rVert_2=1$，所以 $\kappa_2\left(A_\varepsilon\right)\ge1/\varepsilon$。因此两列靠近时，条件数趋于无穷。这个下界还能改进。

::: example {#exa-ma-close-condition title="两列靠近时的相对误差"}
在 @ref(ex-ma-close-columns) 中使用二范数，取 $x=e_1$，于是 $b=e_1$。若第二个读数增加 $\varepsilon$，解就从 $e_1$ 变为 $e_2$。右端相对误差为 $\varepsilon$，解的相对误差为 $\sqrt2$，放大倍数为 $\sqrt2/\varepsilon$。

这次变化是否达到 @ref(eq-ma-cond-rhs) 的上界？直接计算

$$
A_\varepsilon^{\mathsf T}A_\varepsilon
=\begin{bmatrix}1&1\\1&1+\varepsilon^2\end{bmatrix}.
$$ {numbered=false}

其迹为 $2+\varepsilon^2$，行列式为 $\varepsilon^2$。由二次方程求出较大的特征值，再用两个奇异值的乘积，可得

$$
\begin{aligned}
\sigma_1^2&=\frac{2+\varepsilon^2+\sqrt{4+\varepsilon^4}}2,\\
\kappa_2\left(A_\varepsilon\right)&=\frac{\sigma_1^2}{\varepsilon}>\frac2\varepsilon.
\end{aligned}
$$ {numbered=false}

因此本例的放大倍数严格小于谱条件数。要弄清差距来自原始右端还是扰动方向，可以把两者分开考察，见 @ref(def-la-cond)。
:::

::: table {#tab-ma-cond-concepts caption="奇异性、病态性与数值稳定性的概念辨析"}
| **核心概念** | **数学与计算含义** |
| --- | --- |
| 奇异 | 方阵不可逆，最小奇异值为零 |
| 相对近奇异 | 可逆，但到奇异矩阵集合的谱范数距离相对于自身谱范数很小 |
| 病态 | 给定扰动模型下，解可能对输入的相对变化很敏感 |
| 良态 | 相对扰动的放大因子较小 |
| 数值稳定性 | 算法对计算中舍入误差的控制能力 |
:::

例如 $10^{-10}I$ 的最小奇异值只有 $10^{-10}$，但谱条件数为 $1$。用相对距离衡量近奇异性才能消除整体缩放的影响，见 @ref(ex-ma-56)。

### 谱半径与矩阵几何级数

在固定维数的矩阵空间中，所有范数等价。事实上，在 Frobenius 单位球面上，任一范数由三角不等式和按矩阵单位展开可知连续，故有正的最小值和有限的最大值。利用齐次性即可在整个空间作双向估计。因此矩阵序列收敛等价于逐元素收敛，且空间完备。若 $\displaystyle\sum_{k=0}^{\infty}\left\lVert A_k\right\rVert<\infty$，则部分和构成柯西序列，矩阵级数收敛。

对方阵 $A$，谱半径 $\rho\left(A\right)=\max_i\left\lvert \lambda_i\left(A\right)\right\rvert$ 控制高次幂的长期增长率。即使 $\left\lVert A\right\rVert_2>1$，也有可能 $A^k\to0$。

::: theorem {#thm-ma-neumann-gelfand title="Gelfand 谱半径公式与 Neumann 级数定理"}
设 $A \in \CC^{n \times n}$，$\left\lVert \cdot \right\rVert$ 为 $\CC^{n \times n}$ 上任意次乘性矩阵范数。以下结论中，第 2 条还适用于不满足次乘性的范数。

1. 谱半径上界：$\rho\left(A\right) \leq \left\lVert A \right\rVert$；且对任意 $\varepsilon > 0$，存在与 $A, \varepsilon$ 相关的诱导矩阵范数 $\left\lVert \cdot \right\rVert_{\varepsilon}$ 使 $\left\lVert A \right\rVert_{\varepsilon} \leq \rho\left(A\right) + \varepsilon$。

2. Gelfand 公式：对任意矩阵范数（甚至不必次乘），恒成立

$$
\rho\left(A\right) = \lim_{k \to \infty} \left\lVert A^k \right\rVert^{1/k}.
$$ {#eq-ma-gelfand}

3. 矩阵幂收敛准则：$\displaystyle \lim_{k \to \infty} A^k = 0 \Leftrightarrow \rho\left(A\right) < 1$。

4. Neumann 级数：若 $\rho\left(A\right) < 1$（特别地，若某次乘性范数满足 $\left\lVert A \right\rVert< 1$），则 $I - A$ 非奇异，且

$$
\left(I - A\right)^{-1} = \sum_{k=0}^{\infty} A^k.
$$ {#eq-ma-neumann}
:::

::: proof
**下界**　若 $Av=\lambda v$ 且 $v\ne0$，令 $V$ 为第一列是 $v$、其余列为零的同阶方阵。则 $AV=\lambda V$，由次乘性得 $\left\lvert \lambda\right\rvert\left\lVert V\right\rVert\le\left\lVert A\right\rVert\left\lVert V\right\rVert$。约去正数 $\left\lVert V\right\rVert$ 即得谱半径上界。对 $A^k$ 重复这一论证，取模最大的特征值，得 $\rho\left(A\right)^k\le\left\lVert A^k\right\rVert$。

**构造诱导范数**　由 @ref(thm-ma-schur) 写 $A=UTU^{\mathrm H}$，其中 $T=\left(t_{ij}\right)$ 为上三角阵。令 $D_t=\diag\left(1,t,\ldots,t^{n-1}\right)$，$t>0$。$D_t^{-1}TD_t$ 的第 $\left(i,j\right)$ 元是 $t^{j-i}t_{ij}$。对角元不变，严格上三角元在 $t\to0^+$ 时都趋于零。因此可固定足够小的 $t$，使每行非对角元的绝对值和都不超过 $\varepsilon$。

令 $S=UD_t$，给向量赋予范数 $\left\lVert x\right\rVert_\varepsilon=\left\lVert S^{-1}x\right\rVert_\infty$。在诱导范数定义中作代换 $x=Sy$，得

$$
\begin{aligned}
\left\lVert B\right\rVert_\varepsilon&=\left\lVert S^{-1}BS\right\rVert_\infty,\\
\left\lVert A\right\rVert_\varepsilon&\le\rho\left(A\right)+\varepsilon.
\end{aligned}
$$ {numbered=false}

**任意范数的极限**　现在任取矩阵空间上的范数 $N$，不要求次乘性。由范数等价，存在与 $k$ 无关的常数 $c,C>0$，使 $c\left\lVert B\right\rVert_2\le N\left(B\right)\le C\left\lVert B\right\rVert_\varepsilon$。分别在左、右两侧使用谱范数的下界和新范数的次乘性，得到

$$
\begin{aligned}
c\rho\left(A\right)^k&\le N\left(A^k\right)\\
&\le C\left(\rho\left(A\right)+\varepsilon\right)^k.
\end{aligned}
$$ {numbered=false}

先开 $k$ 次方，令 $k\to\infty$，则下极限至少是 $\rho\left(A\right)$，上极限至多是 $\rho\left(A\right)+\varepsilon$。再令 $\varepsilon\to0^+$ 即得 @ref(eq-ma-gelfand)。

**幂与级数**　若 $\rho\left(A\right)<1$，可选 $\theta=\rho\left(A\right)+\varepsilon<1$。由上界及几何级数判别，$A^k\to0$ 且矩阵几何级数绝对收敛。对部分和 $\displaystyle S_N=\sum_{k=0}^N A^k$ 有

$$
\begin{aligned}
\left(I-A\right)S_N&=I-A^{N+1},\\
S_N\left(I-A\right)&=I-A^{N+1}.
\end{aligned}
$$ {numbered=false}

令 $N\to\infty$ 即得 @ref(eq-ma-neumann)。反过来，若 $\rho\left(A\right)\ge1$，取 $\left\lvert \lambda\right\rvert\ge1$ 对应的单位特征向量 $v$，则 $\left\lVert A^kv\right\rVert_2=\left\lvert \lambda\right\rvert^k\ge1$。此时 $A^k$ 不趋于零，几何级数也发散。
:::

### 用几何级数估计求逆误差

设 $A$ 可逆，$E$ 是同阶扰动，记 $F=A^{-1}E$。当某个诱导范数下 $q=\left\lVert F\right\rVert<1$ 时，$A+E=A\left(I+F\right)$ 也可逆。对 $-F$ 应用 @ref(eq-ma-neumann)，保留常数项与一次项可得

$$
\begin{aligned}
\left(A+E\right)^{-1}
&=\left(I-F\right)A^{-1}+R,\\
R&=\sum_{k=2}^\infty\left(-F\right)^k A^{-1}.
\end{aligned}
$$ {numbered=false}

一次修正为 $-A^{-1}EA^{-1}$，两侧因子的位置由乘积求逆的反序律决定。由次乘性与标量几何级数，

$$
\begin{aligned}
\left\lVert R\right\rVert
&\le\sum_{k=2}^\infty q^k\left\lVert A^{-1}\right\rVert\\
&=\frac{q^2}{1-q}\left\lVert A^{-1}\right\rVert.
\end{aligned}
$$ {numbered=false}

固定 $A$，若 $E$ 缩小到原来的十分之一，则 $q$ 也缩小到十分之一。对于很小的 $q$，余项上界约缩小到百分之一。实际误差可用 @ref(ex-ma-89) 检验。这个估计用到了 $q<1$，级数本身的收敛只要求 $\rho\left(F\right)<1$。

::: exercise {#ex-ma-nilpotent-series title="一步放大，第二步归零"}
取 $N=\begin{bmatrix}0&4\\0&0\end{bmatrix}$。求 $\left\lVert N\right\rVert_2$ 与 $\rho\left(N\right)$，判断矩阵几何级数是否收敛并求其和。能否找到一个诱导范数使 $N$ 的范数小于 $1$？
:::

::: solution {fold="closed"}
$N$ 将 $e_2$ 送到 $4e_1$，消去 $e_1$，所以 $\left\lVert N\right\rVert_2=4$。它是对角元全零的上三角阵，故 $\rho\left(N\right)=0$。由于 $N^2=0$，级数的和是 $I+N$。直接相乘也有 $\left(I-N\right)\left(I+N\right)=I$。

取 $S=\diag\left(1,1/8\right)$。在向量范数 $\left\lVert S^{-1}x\right\rVert_\infty$ 下，诱导范数为 $\left\lVert S^{-1}NS\right\rVert_\infty=1/2$，因为相似变换后唯一的非零元素是 $4/8$。
:::
