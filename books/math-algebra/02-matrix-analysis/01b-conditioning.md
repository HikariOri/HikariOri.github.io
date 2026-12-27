---
id: ch-la-numerical
title: "条件数、扰动与低秩更新"
---

# 条件数、扰动与低秩更新

右端读数只改动千分之一，解也只会改动千分之一吗？先在精确计算中测量问题对输入的敏感度，再讨论浮点计算引入的额外误差 [@horn-johnson-matrix]。

## 固定右端的条件数与误差放大 {#sec-la-norms-cond}

设 $A$ 为可逆实或复方阵，$Ax=b\ne0$。先固定系数矩阵，只把右端改成 $b+\Delta b$。记新解为 $x+\Delta x$，两方程相减得 $A\Delta x=\Delta b$。由 @ref(def-ma-induced-norm)，逆映射对绝对误差的最大放大倍数是

$$
\max_{\Delta b\ne0}
\frac{\left\lVert\Delta x\right\rVert}{\left\lVert\Delta b\right\rVert}
=\left\lVert A^{-1}\right\rVert.
$$ {#eq-la-induced-norm}

这里和下文，省略下标时，向量使用同一范数，矩阵使用它诱导的范数。@ref(tab-la-matrix-norms) 列出已知各分量误差或总误差时的几种选择。具体取等方向见 @ref(tab-ma-induced-norms)。

::: table {#tab-la-matrix-norms caption="右端误差的度量与逆映射的最大放大倍数"}
| 已知的误差大小 | 采用的范数 | 最大放大倍数 |
| --- | --- | --- |
| 各分量误差的绝对值之和 | 一范数 | $A^{-1}$ 的最大绝对列和 |
| 各分量误差的最大绝对值 | 无穷范数 | $A^{-1}$ 的最大绝对行和 |
| 误差向量的欧氏长度 | 二范数 | $1/\sigma_{\min}\left(A\right)$ |
:::

### 固定右端与允许任取右端

@ref(def-ma-cond-num) 中的矩阵条件数给出适用于所有非零右端的上界。现在把原来的 $b$ 固定，只让扰动方向和大小变化。

::: definition {#def-la-cond title="固定右端的相对条件数"}
设 $A$ 可逆，$b\ne0$。称右端到解的映射 $b\mapsto A^{-1}b$ 在 $b$ 处的最大相对误差放大倍数为**右端相对条件数**，记为

$$
\kappa_b\left(A,b\right)=
\max_{\Delta b\ne0}
\frac{\left\lVert\Delta x\right\rVert/\left\lVert x\right\rVert}
{\left\lVert\Delta b\right\rVert/\left\lVert b\right\rVert}.
$$ {#eq-la-cond}

同时把 $\Delta b$ 和 $\Delta x$ 乘以任意非零标量不会改变比值。因此即使只考虑任意小的非零扰动，最大值也相同。
:::

单位圆经可逆的二阶实矩阵变成椭圆。长半轴给出最大的伸长倍数，短半轴决定逆变换最大的伸长倍数。@ref(fig-ma-conditioning) 中纵向压缩到原长的四分之一，逆变换就把纵向误差放大四倍。

![同一个单位圆经对角矩阵变成半轴长为一和四分之一的椭圆](../assets/figures/ma-conditioning.svg) {#fig-ma-conditioning caption="横向长度不变，纵向长度变为四分之一。两个半轴长度之比为 4。虚线圆保留了变换前的尺度。"}

::: example {#ex-la-cond-diagonal title="扰动方向与误差放大"}
为看清误差放大的效果，把图中的纵向伸缩比从 $1/4$ 改为 $1/1000$。令 $D=\diag\left(1,0.001\right)$，右端 $b=\left(1,0\right)^{\mathsf T}$，原解 $x=\left(1,0\right)^{\mathsf T}$。由 $D^{-1}=\diag\left(1,1000\right)$，分别扰动右端的两个分量，比较 $\Delta x=D^{-1}\Delta b$。下表用有序对简记列向量。

| $\Delta b$ | $\Delta x$ | 解的相对误差 |
| --- | --- | --- |
| $\left(0.001,0\right)$ | $\left(0.001,0\right)$ | $0.001$ |
| $\left(0,0.001\right)$ | $\left(0,1\right)$ | $1$ |

两次扰动的相对大小都为 $0.001$。第一行中 $D^{-1}$ 不改变扰动。第二行中，扰动沿短轴方向，$D^{-1}$ 将它放大 $1000$ 倍，恰好达到谱条件数给出的上界。

若改取 $b=e_2$，原解就是 $1000e_2$。同样的竖直扰动仍使解改变 $e_2$，相对于 $1000e_2$，误差却只有 $0.001$。此时右端相对误差也是 $0.001$，放大倍数为 $1$。
:::

::: proposition {#prop-la-cond-ata title="线性系统扰动界与正规方程条件数平方"}
1. 设 $A$ 可逆，$Ax=b\ne0$。只扰动右端时，固定右端的相对条件数满足

$$
\begin{aligned}
\kappa_b\left(A,b\right)
&=\frac{\left\lVert A^{-1}\right\rVert\left\lVert b\right\rVert}{\left\lVert x\right\rVert}\\
&\le\kappa\left(A\right).
\end{aligned}
$$ {#eq-la-pert-bound}

允许原右端遍历所有非零向量时，最大值就是 $\kappa\left(A\right)$。

2. 对满列秩矩阵 $A\in\CC^{m\times n}$，其正规方程系数矩阵的谱条件数满足

$$
\kappa_2\left(A^{\mathrm H}A\right)=\kappa_2\left(A\right)^2,
$$ {#eq-la-cond-square}

其中满列秩矩形矩阵的条件数定义为 $\kappa_2\left(A\right) = \sigma_{\max}\left(A\right) / \sigma_{\min}\left(A\right)$。
:::

::: proof
**相对扰动**　固定 $b$ 时，$x$ 也固定。在 @ref(eq-la-cond) 中把 $\left\lVert b\right\rVert/\left\lVert x\right\rVert$ 提到最大值符号外，再代入 @ref(eq-la-induced-norm)，就得到等式。由 $b=Ax$ 可知，提出的因子至多为 $\left\lVert A\right\rVert$，这就证明了不等式。

**达到上界**　取使 $\left\lVert Ax\right\rVert$ 最大的单位向量 $x$，再令 $b=Ax$，上述因子就等于 $\left\lVert A\right\rVert$。取使 $\left\lVert A^{-1}\Delta b\right\rVert$ 最大的单位向量 $\Delta b$，两个最大值便同时达到。

具体到二范数，取 $x=v_1$，$b=\sigma_1u_1$，再取 $\Delta b=t u_n$，其中 $u_i,v_i$ 为按奇异值降序配对的左右奇异向量。此时 $\Delta x=\left(t/\sigma_n\right)v_n$，故只要 $t\ne0$，两种相对变化的比值就等于 $\sigma_1/\sigma_n$。固定 $b$ 后未必能达到这一比值。

**正规方程**　满列秩保证 $\sigma_1\ge\cdots\ge\sigma_n>0$。由奇异值分解知 $A^{\mathrm H}A$ 为埃尔米特正定矩阵，其特征值也是奇异值，依次为 $\sigma_i^2$。故

$$
\begin{aligned}
\kappa_2\left(A^{\mathrm H}A\right)&=\frac{\sigma_1^2}{\sigma_n^2}\\
&=\kappa_2\left(A\right)^2.
\end{aligned}
$$ {numbered=false}
:::

对 @ref(ex-la-cond-diagonal) 的两个右端，$\left\lVert D^{-1}\right\rVert_2=1000$ 不变。由 @ref(eq-la-pert-bound)，当 $b=e_1$ 时，$\kappa_b\left(D,b\right)=1000$。当 $b=e_2$ 时，$\kappa_b\left(D,b\right)=1$。这解释了为什么第二次竖直扰动已经达到该右端的最坏情况，放大倍数却只有 $1$。

### 正规方程为何可能损失精度

若 $\kappa_2\left(A\right)=10^8$，则 $\kappa_2\left(A^{\mathrm H}A\right)=10^{16}$。在二进制双精度、舍入到最近值的模型下，单位舍入误差 $u=2^{-53}$，此时 $u\kappa_2\left(A^{\mathrm H}A\right)$ 已约为 $1$。仅凭这一估计无法保证正规方程解有可靠的相对精度。实际损失还取决于数据和误差方向。直接使用 QR 分解或 SVD 可以避免形成这个条件数平方的系统。一般最小二乘问题对矩阵扰动的敏感度还与残差有关。

### 从残差判断误差

回到可逆方阵 $A$ 与非零右端 $b$。设精确解为 $x$，计算解为 $\hat x$，残差为 $r=b-A\hat x$。**前向误差**（forward error）衡量计算解离精确解多远，相对前向误差为 $\left\lVert\hat x-x\right\rVert/\left\lVert x\right\rVert$。**后向误差**（backward error）衡量使 $\hat x$ 成为精确解所需的最小数据改动。这个最小值取决于允许改动哪些数据。

**只改右端**　由 $A\hat x=b-r$，唯一可行的右端改变量为 $-r$。记相对后向误差为 $\eta_b=\left\lVert r\right\rVert/\left\lVert b\right\rVert$。由 @ref(eq-la-cond) 和 @ref(eq-la-pert-bound)，

$$
\begin{aligned}
\frac{\left\lVert\hat x-x\right\rVert}{\left\lVert x\right\rVert}
&\le\kappa_b\left(A,b\right)\eta_b\\
&\le\kappa\left(A\right)\eta_b.
\end{aligned}
$$ {numbered=false}

::: example {#ex-ma-residual-small title="残差只有千分之一"}
取 @ref(ex-la-cond-diagonal) 中的 $D$ 和第一个右端 $b=e_1$，把 $\hat x=\left(1,1\right)^{\mathsf T}$ 当作原方程的近似解。此时 $r=\left(0,-0.001\right)^{\mathsf T}$，只改右端的相对后向误差为 $0.001$，相对前向误差却为 $1$。如果把第二个分量改为零、第一分量改为 $1.001$，残差等长，相对前向误差却只有 $0.001$。
:::

残差为零时，$A$ 可逆保证 $\hat x=x$，上面的两个不等式仍成立。

**只改系数矩阵**　要求 $\left(A+E\right)\hat x=b$，等价于 $E\hat x=r$。在二范数下，若 $\hat x\ne0$，相容性给出 $\left\lVert E\right\rVert_2\ge\left\lVert r\right\rVert_2/\left\lVert \hat x\right\rVert_2$。取

$$
E=\frac{r\hat x^{\mathrm H}}{\left\lVert \hat x\right\rVert_2^2}
$$ {numbered=false}

便有 $E\hat x=r$。由柯西–施瓦茨不等式，$E$ 在单位向量 $y$ 上的输出长度为

$$
\left\lVert Ey\right\rVert_2
=\frac{\left\lVert r\right\rVert_2
\left\lvert\hat x^{\mathrm H}y\right\rvert}
{\left\lVert\hat x\right\rVert_2^2}
\le\frac{\left\lVert r\right\rVert_2}{\left\lVert\hat x\right\rVert_2}.
$$ {numbered=false}

取 $y=\hat x/\left\lVert\hat x\right\rVert_2$ 达到上界，故这个 $E$ 的谱范数最小。只改系数矩阵的相对后向误差就是

$$
\eta_A=\frac{\left\lVert r\right\rVert_2}
{\left\lVert A\right\rVert_2\left\lVert\hat x\right\rVert_2}.
$$ {numbered=false}

例如 @ref(ex-ma-residual-small) 中 $\hat x=\begin{bmatrix}1\\1\end{bmatrix}$ 时，$\eta_A=0.001/\sqrt2$，而 $\eta_b=0.001$。若 $\hat x=0$，由于 $b\ne0$，只改矩阵根本无法使方程成立。只改右端仍然可行，此时 $\eta_b=1$。

讨论后向稳定性时，应先说明允许哪些数据变化。若算法在所选模型下产生的后向误差始终与单位舍入误差同阶（允许与维数有关的因子），就称它后向稳定。

当测量精度有限时，极小的奇异值对应的方向可能无法可靠分辨。实际计算常把大于指定阈值的奇异值个数称为**数值秩**（numerical rank），阈值应结合数据精度和尺度选取。

若目标是加快迭代求解，可选易于求解的可逆矩阵 $M$，改解 $M^{-1}Ax=M^{-1}b$。这种左预条件处理（preconditioning）保持精确解，目标是让新系统更容易求解。

::: exercise {#ex-la-cond-check title="数乘对条件数的影响"}
将 @ref(ex-la-cond-diagonal) 的矩阵乘以 $1000$。求新矩阵和它的正规方程系数矩阵的谱条件数。
:::

::: solution {fold="closed"}
新矩阵的奇异值为 $1000,1$，比值仍为 $1000$。正规方程的系数矩阵为 $\diag\left(10^6,1\right)$，条件数为 $10^6$。整体缩放并未改变两个方向之间的相对伸缩。
:::

## 从秩一修正到低秩更新 {#sec-la-mat-funcs}

刚才为消除残差构造的 $E$ 是两个向量的外积乘以常数，秩至多为一。反过来，若已知原方程的分解，系数矩阵发生这样的变化，还需要从头求解吗？

### 把秩一更新化为一个标量方程

设 $A$ 可逆，要解 $\left(A+uv^{\mathsf T}\right)x=b$。这里 $u,v$ 是列向量，更新使用普通转置。若复数问题中给定的是 $uv^{\mathrm H}$，把以下各式的 $v^{\mathsf T}$ 一并换成 $v^{\mathrm H}$ 即可。

记 $z=A^{-1}b$、$y=A^{-1}u$，引入标量 $s=v^{\mathsf T}x$。先将原方程写成 $Ax=b-us$，再代回 $s$ 的定义，得到

$$
\begin{aligned}
x&=z-ys,\\
s&=v^{\mathsf T}z-v^{\mathsf T}y\,s,\\
\left(1+v^{\mathsf T}y\right)s&=v^{\mathsf T}z.
\end{aligned}
$$ {numbered=false}

记 $d=1+v^{\mathsf T}y$。若 $d\ne0$，先求出 $s$ 再回代即可。若 $d=0$，则 $v^{\mathsf T}y=-1$，所以 $y\ne0$。此时 $v^{\mathsf T}z\ne0$ 意味着方程无解。若 $v^{\mathsf T}z=0$，每个标量 $s$ 都给出一个不同的解 $z-ys$。

### 用小方程组求低秩更新

设 $A$ 为 $n$ 阶方阵，修正项为 $UCV$，其中 $U$ 有 $k$ 列，$V$ 有 $k$ 行，$C$ 为 $k$ 阶方阵。修正项的秩至多是 $k$。当 $k\ll n$ 时，可以把更新后矩阵的可逆性化为一个 $k$ 阶问题。

::: proposition {#prop-la-matrix-identities title="Woodbury 恒等式、Sherman–Morrison 公式与行列式引理"}
设 $A,C$ 可逆，令 $Y=A^{-1}U$，$S=C^{-1}+VY$。则 $A+UCV$ 可逆当且仅当 $S$ 可逆，此时有 Woodbury 恒等式

$$
\begin{aligned}
&\left(A+UCV\right)^{-1}\\
&=A^{-1}-YS^{-1}VA^{-1}.
\end{aligned}
$$ {#eq-la-woodbury}

取 $k=1$，$C=\begin{bmatrix}1\end{bmatrix}$，$U=u$，$V=v^{\mathsf T}$，记 $d=1+v^{\mathsf T}A^{-1}u$。若 $d\ne0$，得到 Sherman–Morrison 公式

$$
\begin{aligned}
&\left(A+uv^{\mathsf T}\right)^{-1}\\
&=A^{-1}-\frac{A^{-1}uv^{\mathsf T}A^{-1}}{d}.
\end{aligned}
$$ {#eq-la-sherman-morrison}

行列式引理（matrix determinant lemma）对奇异的更新结果也成立。记 $H=A+UCV$，则

$$
\det H=\det A\det C\det S,
$$ {#eq-la-mat-det-general}

$$
\det\left(A+uv^{\mathsf T}\right)=d\det A.
$$ {#eq-la-mat-det-lemma}
:::

::: proof
**消元与可逆性**　沿用秩一情形的思路，把标量 $s$ 换成 $k$ 维向量 $t=CVx$。记 $z=A^{-1}b$，则 $Hx=b$ 等价于

$$
\begin{aligned}
x&=z-Yt,\\
C^{-1}t&=V\left(z-Yt\right).
\end{aligned}
$$ {numbered=false}

第二式整理为 $St=Vz$。若 $S$ 可逆，任意 $b$ 都有唯一解 $x=z-YS^{-1}Vz$，这就给出 @ref(eq-la-woodbury)。令 $k=1$ 且 $C=\begin{bmatrix}1\end{bmatrix}$ 即得 @ref(eq-la-sherman-morrison)。

反之，若 $S$ 奇异，取非零向量 $t$ 使 $St=0$。此时 $VYt=-C^{-1}t\ne0$，所以 $Yt\ne0$。又 $HYt=Ut+UCVYt=0$，故 $H$ 奇异。

**行列式**　对分块矩阵

$$
M=\begin{bmatrix}A&-U\\ V&C^{-1}\end{bmatrix}
$$ {numbered=false}

作两种不改变行列式的分块行变换。用第二块行减去第一块行的 $VA^{-1}$ 倍，或用第一块行加上第二块行的 $UC$ 倍，分别得到

$$
\begin{bmatrix}A&-U\\0&S\end{bmatrix},
\qquad
\begin{bmatrix}H&0\\V&C^{-1}\end{bmatrix}.
$$ {numbered=false}

按 @ref(ex-ma-4) 的分块三角行列式公式，$\det A\det S=\det H\det\left(C^{-1}\right)$。乘以 $\det C$ 即得 @ref(eq-la-mat-det-general)，取秩一情形得 @ref(eq-la-mat-det-lemma)。这一步没有用到 $S^{-1}$。
:::

::: example {#ex-ma-update-threshold title="一次更新何时使方程失去唯一解"}
取 $A=\diag\left(2,3\right)$，令 $u=t e_1$、$v=e_1$。更新后第一项对角元变为 $2+t$，而 $d=1+t/2$。行列式为 $6d=3\left(2+t\right)$。若 $t\ne-2$，由 @ref(eq-la-sherman-morrison) 得逆矩阵第一项为

$$
\frac12-\frac{t}{4\left(1+t/2\right)}=\frac1{2+t}.
$$ {numbered=false}

$t=-2$ 时，行列式公式仍成立。此时第一行全零，若 $b_1\ne0$ 则无解，若 $b_1=0$ 则第一分量任意。
:::

实现时可复用 $A$ 的分解求 $AY=U$ 与 $Az=b$。为避免显式求 $C^{-1}$，可将 $St=Vz$ 左乘 $C$，改解 $\left(I_k+CVY\right)t=CVz$。稠密情形下，已有 $A$ 的三角分解时，求解 $k+1$ 个右端的代价为 $O\left(n^2\left(k+1\right)\right)$，形成及分解小系统还需 $O\left(nk^2+k^3\right)$ 次运算。若小系统接近奇异，仍需检查最终残差。

若 $C$ 本身奇异，上述含 $C^{-1}$ 的公式不适用。@ref(thm-ma-woodbury) 用舒尔补直接处理 $I_k+CVY$，不要求 $C$ 可逆。

::: exercise {#ex-ma-update-compatible title="分母为零时的两个右端"}
在 @ref(ex-ma-update-threshold) 中取 $t=-2$。在实数域上分别令 $b=\begin{bmatrix}2\\3\end{bmatrix}$ 和 $b=\begin{bmatrix}0\\3\end{bmatrix}$，用消元所得的标量方程判断解的个数，并写出所有可行解。
:::

::: solution {fold="closed"}
此时 $y=-e_1$，故 $d=0$。又 $z=A^{-1}b$，所以标量方程为 $0\cdot s=b_1/2$。第一个右端要求 $0=1$，无解。第二个右端允许任意实数 $s$，于是 $x=z-ys=\begin{bmatrix}s\\1\end{bmatrix}$。代回 $\diag\left(0,3\right)x=b$ 即可验证。
:::

### 延伸阅读

低秩更新改变矩阵本身。若要对一个给定矩阵计算指数，则用 @ref(eq-ma-expm, text="矩阵指数的幂级数")。例如对 $D=\diag\left(s,t\right)$，各次幂仍为对角阵，逐项求和得

$$
\mathrm e^D=\diag\left(\mathrm e^s,\mathrm e^t\right).
$$ {#eq-la-mat-exp}

若给每个元素分别取指数，两个非对角元反而会变成 $1$。一般矩阵的计算见 @ref(sec-ma-matrix-functions)。

迭代解法和特征值算法见 @ref(math-numerical-analysis::sec-la-solvers, text="数值分析的求解器选择") 与 @ref(math-numerical-analysis::sec-la-eigen-algos, text="谱计算方法")。
