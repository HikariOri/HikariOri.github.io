---
id: ch-la-numerical
title: "条件数、扰动与低秩更新"
---

# 条件数、扰动与低秩更新

右端读数只改动千分之一，解也只会改动千分之一吗？先在精确计算中测量问题对输入的敏感度，再讨论浮点计算引入的额外误差 [@horn-johnson-matrix]。

## 矩阵范数与条件数 {#sec-la-norms-cond}

如果给读数加上 $\Delta b$，反求的输入就会增加 $A^{-1}\Delta b$。为估计绝对误差，只需知道 $A^{-1}$ 最多把一个向量拉长多少。由 @ref(def-ma-induced-norm)，对任意矩阵 $A$ 有

$$
\begin{aligned}
\left\lVert A\right\rVert_p&=\sup_{x\ne0}\frac{\left\lVert Ax\right\rVert_p}{\left\lVert x\right\rVert_p}\\
&=\max_{\left\lVert x\right\rVert_p=1}\left\lVert Ax\right\rVert_p.
\end{aligned}
$$ {#eq-la-induced-norm}

@ref(tab-la-matrix-norms) 区分了两类容易混淆的记号。$\left\lVert A\right\rVert_p$ 对输入方向取最大值，$\left\lVert A\right\rVert_{S_p}$ 则对奇异值向量取 $p$-范数。只有在下标的含义明确后，才能用它们比较误差。

::: table {#tab-la-matrix-norms caption="诱导范数与奇异值范数"}
| 记号 | 计算方法 |
| --- | --- |
| $\left\lVert A\right\rVert_1$ | 最大绝对列和 |
| $\left\lVert A\right\rVert_\infty$ | 最大绝对行和 |
| $\left\lVert A\right\rVert_2=\left\lVert A\right\rVert_{S_\infty}$ | 最大奇异值 |
| $\left\lVert A\right\rVert_{\mathrm F}=\left\lVert A\right\rVert_{S_2}$ | 奇异值的平方和开方 |
| $\left\lVert A\right\rVert_*=\left\lVert A\right\rVert_{S_1}$ | 奇异值之和 |
:::

### 条件数、扰动界与数值稳定性

::: definition {#def-la-cond title="矩阵条件数"}
设 $A$ 为可逆实或复方阵，使用同一向量范数及其诱导矩阵范数。为比较相对误差，还要把输入与输出各自的尺度考虑进去。沿用 @ref(def-ma-cond-num) 中的条件数（condition number）

$$
\kappa\left(A\right) = \left\lVert A \right\rVert\left\lVert A^{-1} \right\rVert.
$$ {#eq-la-cond}

谱条件数 $\kappa_2\left(A\right)=\sigma_{\max}\left(A\right)/\sigma_{\min}\left(A\right)\ge1$。奇异方阵的条件数约定为 $+\infty$。
:::

单位圆经可逆的二阶实矩阵变成椭圆。长半轴给出最大的伸长倍数，短半轴决定逆变换最大的伸长倍数。@ref(fig-ma-conditioning) 中纵向压缩到原长的四分之一，逆变换就把纵向误差放大四倍。

![同一个单位圆经对角矩阵变成半轴长为一和四分之一的椭圆](../assets/figures/ma-conditioning.svg) {#fig-ma-conditioning caption="横向长度不变，纵向长度变为四分之一。两个半轴长度之比为 4。"}

::: example {#ex-la-cond-diagonal title="扰动方向与误差放大"}
令 $D=\diag\left(1,0.001\right)$，右端 $b=\left(1,0\right)^{\mathsf T}$，原解 $x=\left(1,0\right)^{\mathsf T}$。由 $D^{-1}=\diag\left(1,1000\right)$，分别扰动右端的两个分量，比较 $\Delta x=D^{-1}\Delta b$。下表用有序对简记列向量。

| $\Delta b$ | $\Delta x$ | 解的相对误差 |
| --- | --- | --- |
| $\left(0.001,0\right)$ | $\left(0.001,0\right)$ | $0.001$ |
| $\left(0,0.001\right)$ | $\left(0,1\right)$ | $1$ |

两次扰动的相对大小都为 $0.001$。第一行中 $D^{-1}$ 不改变扰动。第二行中，扰动沿短轴方向，$D^{-1}$ 将它放大 $1000$ 倍，恰好达到谱条件数给出的上界。
:::

::: proposition {#prop-la-cond-ata title="线性系统扰动界与正规方程条件数平方"}
1. 设 $Ax = b$（$b \neq 0$）且 $A\left(x + \Delta x\right) = b + \Delta b$，其中 $A$ 可逆，则解的相对误差满足

$$
\frac{\left\lVert \Delta x \right\rVert}{\left\lVert x \right\rVert} \leq \kappa\left(A\right)\,\frac{\left\lVert \Delta b \right\rVert}{\left\lVert b \right\rVert}.
$$ {#eq-la-pert-bound}

2. 对满列秩矩阵 $A\in\CC^{m\times n}$，其正规方程系数矩阵的谱条件数满足

$$
\kappa_2\left(A^{\mathrm H}A\right)=\kappa_2\left(A\right)^2,
$$ {#eq-la-cond-square}

其中满列秩矩形矩阵的条件数定义为 $\kappa_2\left(A\right) = \sigma_{\max}\left(A\right) / \sigma_{\min}\left(A\right)$。
:::

::: proof
**相对扰动**　两方程相减得 $\Delta x=A^{-1}\Delta b$。由相容性有 $\left\lVert \Delta x\right\rVert\le\left\lVert A^{-1}\right\rVert\left\lVert \Delta b\right\rVert$。再由 $\left\lVert b\right\rVert\le\left\lVert A\right\rVert\left\lVert x\right\rVert$，得到 $1/\left\lVert x\right\rVert\le\left\lVert A\right\rVert/\left\lVert b\right\rVert$。将两个不等式相乘即得 @ref(eq-la-pert-bound)。

对二范数，若还允许选择原始右端，取 $x=v_1$，$b=\sigma_1u_1$，再取 $\Delta b=t u_n$，其中 $u_i,v_i$ 为按奇异值降序配对的左右奇异向量。此时 $\Delta x=\left(t/\sigma_n\right)v_n$，故只要 $t\ne0$，两种相对变化的比值就等于 $\sigma_1/\sigma_n$。固定 $b$ 后未必能达到这一比值。

**正规方程**　满列秩保证 $\sigma_1\ge\cdots\ge\sigma_n>0$。由奇异值分解知 $A^{\mathrm H}A$ 为埃尔米特正定矩阵，其特征值也是奇异值，依次为 $\sigma_i^2$。故

$$
\begin{aligned}
\kappa_2\left(A^{\mathrm H}A\right)&=\frac{\sigma_1^2}{\sigma_n^2}\\
&=\kappa_2\left(A\right)^2.
\end{aligned}
$$ {numbered=false}
:::

若 $\kappa_2\left(A\right)=10^8$，则 $\kappa_2\left(A^{\mathrm H}A\right)=10^{16}$。在二进制双精度、舍入到最近值的模型下，单位舍入误差 $u=2^{-53}$，此时 $u\kappa_2\left(A^{\mathrm H}A\right)$ 已约为 $1$。仅凭这一估计无法保证正规方程解有可靠的相对精度。实际损失还取决于数据和误差方向。直接使用 QR 分解或 SVD 可以避免形成这个条件数平方的系统。一般最小二乘问题对矩阵扰动的敏感度还与残差有关。

### 从残差判断误差

设 $A$ 可逆且 $b\ne0$。记精确解为 $x$，计算解为 $\hat x$，残差为 $r=b-A\hat x$。相对前向误差（forward error）为 $\left\lVert \hat x-x\right\rVert/\left\lVert x\right\rVert$。若只允许右端变化，$\hat x$ 恰是右端改成 $b-r$ 后的精确解，因此相对后向误差（backward error）是 $\left\lVert r\right\rVert/\left\lVert b\right\rVert$。由 @ref(eq-la-pert-bound)，

$$
\frac{\left\lVert \hat x-x\right\rVert}{\left\lVert x\right\rVert}\le\kappa\left(A\right)\frac{\left\lVert r\right\rVert}{\left\lVert b\right\rVert}.
$$ {numbered=false}

::: example {#ex-ma-residual-small title="残差只有千分之一"}
沿用 @ref(ex-la-cond-diagonal) 的 $D,b$，把 $\hat x=\left(1,1\right)^{\mathsf T}$ 当作原方程的近似解。此时 $r=\left(0,-0.001\right)^{\mathsf T}$，只改右端的相对后向误差为 $0.001$，相对前向误差却为 $1$。如果把第二个分量改为零、第一分量改为 $1.001$，残差等长，相对前向误差却只有 $0.001$。
:::

若保持右端不变，只允许矩阵变化，则要满足 $E\hat x=r$。在二范数下，若 $\hat x\ne0$，相容性给出 $\left\lVert E\right\rVert_2\ge\left\lVert r\right\rVert_2/\left\lVert \hat x\right\rVert_2$。取

$$
E=\frac{r\hat x^{\mathrm H}}{\left\lVert \hat x\right\rVert_2^2}
$$ {numbered=false}

恰能达到下界，因为 $E$ 消去垂直于 $\hat x$ 的分量。故此模型下的相对后向误差为 $\left\lVert r\right\rVert_2/\left(\left\lVert A\right\rVert_2\left\lVert \hat x\right\rVert_2\right)$。讨论后向稳定性时，应先说明允许哪些数据变化。若算法在所选模型下产生的后向误差始终与单位舍入误差同阶（允许与维数有关的因子），就称它后向稳定。

实际计算常把大于指定阈值的奇异值个数称为**数值秩**（numerical rank），阈值应结合数据精度和尺度选取。也可选易于求解的可逆矩阵 $M$，改解 $M^{-1}Ax=M^{-1}b$。这种左预条件处理（preconditioning）保持精确解，目标是让新系统更容易求解。

::: exercise {#ex-la-cond-check title="数乘对条件数的影响"}
将 @ref(ex-la-cond-diagonal) 的矩阵乘以 $1000$。求新矩阵和它的正规方程系数矩阵的谱条件数。
:::

::: solution {fold="closed"}
新矩阵的奇异值为 $1000,1$，比值仍为 $1000$。正规方程的系数矩阵为 $\diag\left(10^6,1\right)$，条件数为 $10^6$。整体缩放并未改变两个方向之间的相对伸缩。
:::

## 矩阵函数与低秩更新 {#sec-la-mat-funcs}

对角阵上的两个操作很容易混淆。给每个对角元取指数得到矩阵指数，给每个元素逐个取指数却会把非对角的零变成一。对 $D=\operatorname{diag}\left(s,t\right)$ 有

$$
\mathrm e^{D}=\operatorname{diag}\left(\mathrm e^s,\mathrm e^t\right).
$$ {#eq-la-mat-exp}

由 @ref(eq-ma-expm) 把幂级数逐项作用于对角阵即可得到这个结果。下面改看另一个问题。若只改变少数方向，能否复用原方程组的分解？

### Sherman–Morrison、Woodbury 与矩阵行列式引理

设 $A$ 为 $n$ 阶方阵，修正项为 $UCV$，其中 $U$ 有 $k$ 列，$V$ 有 $k$ 行，$C$ 为 $k$ 阶方阵。修正项的秩至多是 $k$。当 $k\ll n$ 时，可以把更新后矩阵的可逆性化为一个 $k$ 阶问题。

::: proposition {#prop-la-matrix-identities title="Woodbury 恒等式、Sherman–Morrison 公式与行列式引理"}
设 $A,C$ 可逆，令 $Y=A^{-1}U$，$S=C^{-1}+VY$。则 $A+UCV$ 可逆当且仅当 $S$ 可逆，此时有 Woodbury 恒等式

$$
\begin{aligned}
&\left(A+UCV\right)^{-1}\\
&=A^{-1}-YS^{-1}VA^{-1}.
\end{aligned}
$$ {#eq-la-woodbury}

取 $k=1$，$C=[1]$，$U=u$，$V=v^{\mathsf T}$，记 $d=1+v^{\mathsf T}A^{-1}u$。若 $d\ne0$，得到 Sherman–Morrison 公式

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
先构造分块矩阵

$$
M = \begin{bmatrix} A & -U \\ V & C^{-1} \end{bmatrix}.
$$ {numbered=false}

由 @ref(prop-la-schur-det)，分别对左上角和右下角取舒尔补，得到

$$
\begin{aligned}
\det M&=\det A\det S\\
&=\det\left(C^{-1}\right)\det H.
\end{aligned}
$$ {numbered=false}

由此得到两个行列式公式和可逆性的等价条件。若 $S$ 可逆，求解 $\left(A+UCV\right)x=b$ 时令 $t=CVx$、$z=A^{-1}b$。由 $Ax=b-Ut$ 可知 $x=z-Yt$，再代回 $C^{-1}t=Vx$，得到 $St=Vz$。因此

$$
x=z-YS^{-1}Vz.
$$ {numbered=false}

这对任意 $b$ 都成立，故得 @ref(eq-la-woodbury)。当 $k=1$、$C=[1]$ 时，小系统的系数就是 $d$，于是得到 @ref(eq-la-sherman-morrison)。
:::

::: example {#ex-ma-update-threshold title="一次更新何时使方程失去唯一解"}
取 $A=\diag\left(2,3\right)$，令 $u=t e_1$、$v=e_1$。更新后第一项对角元变为 $2+t$，而 $d=1+t/2$。行列式为 $6d=3\left(2+t\right)$。若 $t\ne-2$，由 @ref(eq-la-sherman-morrison) 得逆矩阵第一项为

$$
\frac12-\frac{t}{4\left(1+t/2\right)}=\frac1{2+t}.
$$ {numbered=false}

$t=-2$ 时，行列式公式仍成立。此时第一行全零，若 $b_1\ne0$ 则无解，若 $b_1=0$ 则第一分量任意。
:::

实现时可复用 $A$ 的分解求 $AY=U$ 与 $Az=b$。为避免显式求 $C^{-1}$，可将 $St=Vz$ 左乘 $C$，改解 $\left(I_k+CVY\right)t=CVz$。稠密情形下，已有 $A$ 的三角分解时，求解 $k+1$ 个右端的代价为 $O\left(n^2\left(k+1\right)\right)$，形成及分解小系统还需 $O\left(nk^2+k^3\right)$ 次运算。若小系统接近奇异，仍需检查最终残差。

迭代解法和特征值算法见 @ref(math-numerical-analysis::sec-la-solvers, text="数值分析的求解器选择") 与 @ref(math-numerical-analysis::sec-la-eigen-algos, text="谱计算方法")。
