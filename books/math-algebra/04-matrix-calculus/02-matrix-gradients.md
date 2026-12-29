---
id: ch-mc-gradients
title: "矩阵梯度与迹技巧"
---

# 矩阵梯度与迹技巧

在 @ref(ex-la-gradient-ols) 中，改变一列参数就会改变一组预测值。若同时拟合多组数据，可以将每组参数排成一列，合成矩阵 $\mathbf{X}$。现在只改 $\mathbf{X}$ 右上角的一个数，损失会怎样变化？如果公式中的梯度误写成了它的转置，沿哪个方向试算才能发现？

本章只讨论实矩阵，除非另有说明，各元素都可以独立变化。先用 @ref(math-analysis::def-calc-total-diff, text="全微分") 把一阶变化写成内积，再用 @ref(prop-la-trace-cyclic, text="迹的循环性质") 识别梯度。对称约束和复变量留到下一章。

## 矩阵微分与梯度 {#sec-ma-matrix-calculus}

### 怎样从一次项读出梯度

对同形矩阵 $\mathbf{G},\mathbf{H}\in\RR^{m\times n}$，弗罗贝尼乌斯内积（Frobenius inner product）把对应位置的元素相乘再求和。

$$
\begin{aligned}
\left\langle \mathbf{G},\mathbf{H}\right\rangle_{\mathrm{F}}
&=\sum_{i=1}^m\sum_{j=1}^n G_{ij}H_{ij}\\
&=\tr\left(\mathbf{G}^{\mathsf{T}}\mathbf{H}\right).
\end{aligned}
$$ {numbered=false}

第二行成立是因为乘积的第 $j$ 个对角元正是两矩阵第 $j$ 列的内积。将矩阵按列排成向量，这个内积就变成上一章的欧氏内积。

::: definition {#def-mc-frobenius-grad title="矩阵梯度"}
设实值函数 $f$ 在 $\mathbf{X}\in\RR^{m\times n}$ 的开邻域内有定义，且在 $\mathbf{X}$ 处可微。若矩阵 $\mathbf{G}$ 与 $\mathbf{X}$ 同形，并对一切增量 $\mathbf{H}$ 满足

$$
Df\left(\mathbf{X}\right)\left[\mathbf{H}\right]=\tr\left(\mathbf{G}^{\mathsf{T}}\mathbf{H}\right),
$$ {#eq-ma-diff-grad}

则称 $\mathbf{G}$ 为 $f$ 在该点的梯度（gradient），记为 $\nabla_{\mathbf{X}}f$。等价地，沿每个固定方向 $\mathbf{H}$ 的一阶展开为

$$
\begin{aligned}
&f\left(\mathbf{X}+t\mathbf{H}\right)-f\left(\mathbf{X}\right)\\
&=t\left\langle \mathbf{G},\mathbf{H}\right\rangle_{\mathrm{F}}+o\left(t\right).
\end{aligned}
$$ {numbered=false}
:::

**存在与唯一性**　令 $\mathbf{E}_{ij}=\mathbf{e}_i\mathbf{e}_j^{\mathsf{T}}$，其中两个标准基向量分别属于 $\RR^m$ 和 $\RR^n$。这个矩阵只有第 $i$ 行第 $j$ 列为一。将它代入 @ref(eq-ma-diff-grad)，可知 $G_{ij}$ 必须等于 $\partial f/\partial X_{ij}$。反过来，把这些偏导排成矩阵，对任意增量按基 $\mathbf{E}_{ij}$ 展开。由全微分的线性性，

$$
\begin{aligned}
\dif f&=\sum_{i,j}\frac{\partial f}{\partial X_{ij}}\,\dif X_{ij}\\
&=\tr\left(\left(\nabla_{\mathbf{X}}f\right)^{\mathsf{T}}\dif \mathbf{X}\right).
\end{aligned}
$$ {#eq-la-mat-grad-def}

这同时证明梯度存在且唯一。可微性在这里保证一次项能同时描述所有小扰动。仅沿每条直线分别求导还需要额外论证，见 @ref(exa-mc-lines)。

### 在迹内移动扰动

若 $\mathbf{U},\mathbf{V}$ 都依赖于输入，展开 $\left(\mathbf{U}+\Delta \mathbf{U}\right)\left(\mathbf{V}+\Delta \mathbf{V}\right)$，舍去二阶小量 $\left(\Delta \mathbf{U}\right)\left(\Delta \mathbf{V}\right)$，就得到乘积法则。加法、转置和取迹本身是线性运算，因此有

$$
\begin{aligned}
\dif\left(\mathbf{U}+\mathbf{V}\right)&=\dif \mathbf{U}+\dif \mathbf{V},\\
\dif\left(\mathbf{U}\mathbf{V}\right)&=\left(\dif \mathbf{U}\right)\mathbf{V}+\mathbf{U}\left(\dif \mathbf{V}\right),\\
\dif\left(\mathbf{U}^{\mathsf{T}}\right)&=\left(\dif \mathbf{U}\right)^{\mathsf{T}},\\
\dif\tr \mathbf{U}&=\tr\left(\dif \mathbf{U}\right).
\end{aligned}
$$ {numbered=false}

每行都要求运算有定义。为把微分整理成 @ref(eq-la-mat-grad-def)，常用以下两步，合称迹技巧（trace trick）[@petersen-matrix-cookbook]。

1. 若扰动夹在因子之间，循环移动整段因子。例如 $\tr\left(\mathbf{A}\mathbf{H}\mathbf{B}\right)=\tr\left(\mathbf{B}\mathbf{A}\mathbf{H}\right)$。不能单独交换 $\mathbf{A}$ 和 $\mathbf{B}$。
2. 若出现 $\mathbf{H}^{\mathsf{T}}$，利用方阵与其转置有相同的迹，将整个乘积转置。例如 $\tr\left(\mathbf{H}^{\mathsf{T}}\mathbf{C}\right)=\tr\left(\mathbf{C}^{\mathsf{T}}\mathbf{H}\right)$。

最后检查形状。若 $\dif f=\tr\left(\mathbf{M}\,\dif \mathbf{X}\right)$，则 $\mathbf{M}$ 有 $n$ 行、$m$ 列，梯度应为 $\mathbf{M}^{\mathsf{T}}$。当输入是方阵时，两者形状相同，还需用具体方向检验。

::: example {#ex-la-trace-trick title="同时拟合多列数据"}
给定 $\mathbf{A}\in\RR^{p\times m}$、$\mathbf{B}\in\RR^{p\times n}$。令 $\mathbf{R}=\mathbf{A}\mathbf{X}-\mathbf{B}$，取 $f\left(\mathbf{X}\right)=\left\lVert \mathbf{R}\right\rVert_{\mathrm{F}}^2$。与上一章的目标相比，这里没有系数 $1/2$。由 $\dif \mathbf{R}=\mathbf{A}\,\dif \mathbf{X}$ 得

$$
\begin{aligned}
\dif f&=\tr\left(\left(\dif \mathbf{R}\right)^{\mathsf{T}}\mathbf{R}\right)\\
&\quad+\tr\left(\mathbf{R}^{\mathsf{T}}\dif \mathbf{R}\right)\\
&=2\tr\left(\mathbf{R}^{\mathsf{T}}\mathbf{A}\,\dif \mathbf{X}\right).
\end{aligned}
$$ {numbered=false}

前两项的迹相同。转置整个系数 $2\mathbf{R}^{\mathsf{T}}\mathbf{A}$，读出

$$
\nabla_{\mathbf{X}}f=2\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X}-\mathbf{B}\right).
$$ {numbered=false}

第 $j$ 列恰是单独拟合第 $j$ 组数据的梯度。若 $\mathbf{A}$ 表示从参数到像素的线性映射，$\mathbf{A}^{\mathsf{T}}$ 就把像素端的梯度传回参数端。对可微的非线性映射，在当前点用雅可比矩阵替代 $\mathbf{A}$，见 @ref(eq-la-backprop)。
:::

::: example {#exa-mc-asymmetric-test title="哪个方向能查出转置错误"}
在上例中取 $\mathbf{X}=\mathbf{I}_2$，并令

$$
\mathbf{A}=\begin{bmatrix}1&2\\2&4\end{bmatrix},\quad \mathbf{B}=\begin{bmatrix}1&0\\7&2\end{bmatrix}.
$$ {numbered=false}

于是 $\mathbf{R}=\mathbf{A}-\mathbf{B}$，由上式得到

$$
\begin{aligned}
\mathbf{R}&=\begin{bmatrix}0&2\\-5&2\end{bmatrix},\\
\mathbf{G}&=\begin{bmatrix}-20&12\\-40&24\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

沿 $\mathbf{I}_2$ 的方向导数是 $\tr \mathbf{G}=4$。误用 $\mathbf{G}^{\mathsf{T}}$ 也得到 $4$。若只让右上角增加 $t$，第二列残差变成 $\begin{bmatrix}2+t\\2+2t\end{bmatrix}$，第一列不变。损失增加 $12t+5t^2$，故方向导数为 $12$。误用转置会得到 $-40$。实验 3 用中心差分复算这两个方向和左下角方向。
:::

::: exercise {#ex-mc-invisible-skew title="为什么对称扰动看不出转置错误"}
对任意实方阵 $\mathbf{G}$ 和同阶对称阵 $\mathbf{H}$，证明 $\left\langle \mathbf{G},\mathbf{H}\right\rangle_{\mathrm{F}}=\left\langle \mathbf{G}^{\mathsf{T}},\mathbf{H}\right\rangle_{\mathrm{F}}$。若想单独检查 $G_{ij}$ 和 $G_{ji}$，应怎样选方向？

**提示**　将迹内的整个乘积转置，再循环换序。
:::

::: solution {fold="closed"}
由 $\mathbf{H}^{\mathsf{T}}=\mathbf{H}$ 得

$$
\begin{aligned}
\tr\left(\mathbf{G}^{\mathsf{T}}\mathbf{H}\right)&=\tr\left(\mathbf{H}^{\mathsf{T}}\mathbf{G}\right)\\
&=\tr\left(\mathbf{G}\mathbf{H}\right).
\end{aligned}
$$ {numbered=false}

当 $i\ne j$ 时，分别取 $\mathbf{E}_{ij}$、$\mathbf{E}_{ji}$，两次内积就能分别读出这两个分量。若只允许对称扰动，取 $\mathbf{E}_{ij}+\mathbf{E}_{ji}$ 只能读出两者之和。
:::

## 逆矩阵和行列式

### 哪些公式要求可逆

::: proposition {#prop-ma-inv-det-diff title="逆矩阵微分与行列式的雅可比公式"}
设 $\mathbf{A}$ 是实方阵。若 $\mathbf{A}$ 可逆，则

$$
\dif\left(\mathbf{A}^{-1}\right)=-\mathbf{A}^{-1}\left(\dif \mathbf{A}\right)\mathbf{A}^{-1}.
$$ {#eq-ma-diff-inv}

行列式在每个方阵处都可微。雅可比公式（Jacobi’s formula）中的第一个等号处处成立，第二个等号要求 $\mathbf{A}$ 可逆。

$$
\begin{aligned}
&\dif\det \mathbf{A}\\
&=\tr\left(\left(\adj \mathbf{A}\right)\,\dif \mathbf{A}\right)\\
&=\det\left(\mathbf{A}\right)\tr\left(\mathbf{A}^{-1}\dif \mathbf{A}\right).
\end{aligned}
$$ {#eq-ma-jacobi}

实对数还要求 $\det \mathbf{A}>0$。此时

$$
\dif\log\det \mathbf{A}=\tr\left(\mathbf{A}^{-1}\dif \mathbf{A}\right).
$$ {#eq-ma-diff-logdet}
:::

::: proof
**求逆**　可逆矩阵构成开集。在这个集合上，逆矩阵的各元素都是以非零行列式为分母的有理函数，因而可微。对 $\mathbf{A}\mathbf{A}^{-1}=\mathbf{I}$ 取微分得

$$
\left(\dif \mathbf{A}\right)\mathbf{A}^{-1}+\mathbf{A}\,\dif\left(\mathbf{A}^{-1}\right)=0.
$$ {numbered=false}

两边左乘 $\mathbf{A}^{-1}$，即得 @ref(eq-ma-diff-inv)。左右两个逆矩阵之间的扰动不能任意移位。

**行列式**　沿第 $i$ 行展开时，该行元素的代数余子式 $C_{ij}$ 都不依赖这一行。因此 $\partial\det \mathbf{A}/\partial A_{ij}=C_{ij}$。伴随矩阵是余子式矩阵的转置，故

$$
\sum_{i,j}C_{ij}\,\dif A_{ij}
=\tr\left(\left(\adj \mathbf{A}\right)\,\dif \mathbf{A}\right).
$$ {numbered=false}

这一步没有用到逆。可逆时再代入 $\adj \mathbf{A}=\det\left(\mathbf{A}\right)\mathbf{A}^{-1}$，得到 @ref(eq-ma-jacobi) 的最后一个等号。对正行列式使用标量对数的链式法则，除以 $\det \mathbf{A}$ 即得 @ref(eq-ma-diff-logdet)。
:::

::: example {#exa-mc-singular-det title="奇异点处的行列式也能求导"}
取 $\mathbf{A}=\diag\left(2,0\right)$。沿 $\mathbf{E}_{22}$ 扰动，行列式为 $2t$，导数为 $2$。此处 $\adj \mathbf{A}=\diag\left(0,2\right)$，代入余子式表达式可得相同结果。若先求逆，计算在第一步就无法进行。
:::

沿可微矩阵曲线 $\mathbf{A}\left(t\right)$，在可逆处有 $\left(\mathbf{A}^{-1}\right)'=-\mathbf{A}^{-1}\mathbf{A}'\mathbf{A}^{-1}$。特别地，取 $\mathbf{A}\left(t\right)=\mathbf{Q}+t\mathbf{M}$，其中 $\mathbf{Q}$ 可逆。用 $\mathbf{Q}\left(\mathbf{I}+t\mathbf{Q}^{-1}\mathbf{M}\right)$ 分解，再对括号内的逆作诺伊曼级数展开，可得

$$
\begin{aligned}
\left(\mathbf{Q}+t\mathbf{M}\right)^{-1}&=\mathbf{Q}^{-1}-t\mathbf{Q}^{-1}\mathbf{M}\mathbf{Q}^{-1}\\
&\quad+O\left(t^2\right).
\end{aligned}
$$ {numbered=false}

这里 $t$ 足够小，使 $\left\lvert t\right\rvert\left\lVert \mathbf{Q}^{-1}\mathbf{M}\right\rVert_2<1$。二次及以上各项的范数之和可用几何级数估计。

### 对数行列式的梯度为什么要转置

::: proposition {#prop-la-logdet-diff title="对数行列式的梯度"}
若实方阵 $\mathbf{X}$ 满足 $\det \mathbf{X}>0$，则

$$
\nabla_{\mathbf{X}}\log\det \mathbf{X}=\mathbf{X}^{-\mathsf{T}}.
$$ {#eq-la-logdet-diff}

这里 $\mathbf{X}^{-\mathsf{T}}=\left(\mathbf{X}^{-1}\right)^{\mathsf{T}}$。
:::

::: proof
比较 @ref(eq-ma-diff-logdet) 和 @ref(eq-ma-diff-grad)，对每个 $\mathbf{H}$ 都有 $\tr\left(\mathbf{G}^{\mathsf{T}}\mathbf{H}\right)=\tr\left(\mathbf{X}^{-1}\mathbf{H}\right)$，故 $\mathbf{G}^{\mathsf{T}}=\mathbf{X}^{-1}$。若只知道 $\mathbf{X}$ 可逆，改用 $\log\left\lvert\det \mathbf{X}\right\rvert$，由 $\log\left\lvert u\right\rvert$ 在 $u\ne0$ 处的导数为 $1/u$，仍得到同一梯度。
:::

::: example {#ex-mc-offdiag title="用一个非对角元区分逆与逆转置"}
取

$$
\begin{aligned}
\mathbf{X}&=\begin{bmatrix}2&1\\0&1\end{bmatrix},\\
\mathbf{X}^{-1}&=\begin{bmatrix}1/2&-1/2\\0&1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

只改变左下角，$\det\left(\mathbf{X}+t\mathbf{E}_{21}\right)=2-t$。在 $t=0$ 处，$\log\left(2-t\right)$ 的导数为 $-1/2$。这个数在逆矩阵的右上角，在梯度的左下角。
:::

::: exercise {#ex-mc-area title="沿对角线扰动"}
在 @ref(ex-mc-offdiag) 中改动右下角，求对数行列式的方向导数。若两个对角元都增加 $t$，结果是多少？这两次检验能区分逆与逆转置吗？

**提示**　先把新的行列式写成两个一次因子的乘积。
:::

::: solution {fold="closed"}
只改右下角时行列式为 $2\left(1+t\right)$，对数在零点的导数为 $1$。两处一起改时行列式为 $\left(2+t\right)\left(1+t\right)$，取对数后求导得 $1/2+1=3/2$。两个方向均对称，不能区分逆与逆转置。实验 4 还检验左下角的扰动，借此排除错误的候选梯度。
:::

## 从微分到常用梯度 {#sec-mc-gradient-rules}

### 用一个元素检查整张表

若 $\mathbf{X}$ 为 $m\times n$ 矩阵，设 $\mathbf{A}$ 为 $p\times m$ 矩阵，$\mathbf{B}$ 为 $n\times p$ 矩阵。改变 $X_{ij}$ 时，$\mathbf{A}\mathbf{E}_{ij}\mathbf{B}$ 就是 $\mathbf{A}$ 第 $i$ 列与 $\mathbf{B}$ 第 $j$ 行的外积。由此得到

$$
\begin{aligned}
\tr\left(\mathbf{A}\mathbf{E}_{ij}\mathbf{B}\right)&=\left(\mathbf{B}\mathbf{A}\right)_{ji},\\
\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{E}_{ij}\mathbf{B}\mathbf{x}&=\left(\mathbf{A}^{\mathsf{T}}\mathbf{x}\right)_i\left(\mathbf{B}\mathbf{x}\right)_j.
\end{aligned}
$$ {numbered=false}

第二行中 $\mathbf{x}\in\RR^p$。第一行说明 $\tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$ 的梯度是 $\left(\mathbf{B}\mathbf{A}\right)^{\mathsf{T}}$。若输入改为 $\mathbf{X}^{\mathsf{T}}$，则要相应调整系数矩阵的大小。此时 $\tr\left(\mathbf{A}\mathbf{X}^{\mathsf{T}}\mathbf{B}\right)=\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{A}\right)$，梯度直接为 $\mathbf{B}\mathbf{A}$。

@ref(tab-la-matrix-calculus) 的每行单独约定尺寸。除 $\mathbf{X}$ 外，其余向量和矩阵均为常量，乘法、加减法和取迹须有定义。$\tr \mathbf{X}$ 和 $\tr\left(\mathbf{X}^2\right)$ 要求 $\mathbf{X}$ 为方阵。

::: table {#tab-la-matrix-calculus caption="迹、二次型与残差的梯度"}
| $f\left(\mathbf{X}\right)$ | $\nabla_{\mathbf{X}}f$ |
| --- | --- |
| $\tr \mathbf{X}$ | $\mathbf{I}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\right)$ | $\mathbf{A}^{\mathsf{T}}$ |
| $\tr\left(\mathbf{A}^{\mathsf{T}}\mathbf{X}\right)$ | $\mathbf{A}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$ | $\left(\mathbf{B}\mathbf{A}\right)^{\mathsf{T}}$ |
| $\tr\left(\mathbf{A}\mathbf{X}^{\mathsf{T}}\mathbf{B}\right)$ | $\mathbf{B}\mathbf{A}$ |
| $\left\lVert \mathbf{X}\right\rVert_{\mathrm{F}}^2$ | $2\mathbf{X}$ |
| $\tr\left(\mathbf{X}^2\right)$ | $2\mathbf{X}^{\mathsf{T}}$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)$ | $\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{X}$ |
| $\tr\left(\mathbf{X}\mathbf{A}\mathbf{X}^{\mathsf{T}}\right)$ | $\mathbf{X}\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\mathbf{B}\right)$ | $\mathbf{A}\mathbf{X}\mathbf{B}+\mathbf{A}^{\mathsf{T}}\mathbf{X}\mathbf{B}^{\mathsf{T}}$ |
| $\left\lVert \mathbf{A}\mathbf{X}-\mathbf{B}\right\rVert_{\mathrm{F}}^2$ | $2\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X}-\mathbf{B}\right)$ |
| $\left\lVert \mathbf{X}\mathbf{A}-\mathbf{B}\right\rVert_{\mathrm{F}}^2$ | $2\left(\mathbf{X}\mathbf{A}-\mathbf{B}\right)\mathbf{A}^{\mathsf{T}}$ |
| $\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{b}$ | $\mathbf{a}\mathbf{b}^{\mathsf{T}}$ |
| $\mathbf{a}^{\mathsf{T}}\mathbf{X}^{\mathsf{T}}\mathbf{b}$ | $\mathbf{b}\mathbf{a}^{\mathsf{T}}$ |
:::

**同一个变量出现两次**　例如 $f\left(\mathbf{X}\right)=\tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\mathbf{X}^{\mathsf{T}}\mathbf{C}\right)$，循环移动因子得 $\tr\left(\mathbf{X}^{\mathsf{T}}\left(\mathbf{C}\mathbf{A}\right)\mathbf{X}\mathbf{B}\right)$。在表中把 $\mathbf{A}$ 换成 $\mathbf{C}\mathbf{A}$，得到梯度 $\mathbf{C}\mathbf{A}\mathbf{X}\mathbf{B}+\left(\mathbf{C}\mathbf{A}\right)^{\mathsf{T}}\mathbf{X}\mathbf{B}^{\mathsf{T}}$。两项分别来自对 $\mathbf{X}^{\mathsf{T}}$ 和 $\mathbf{X}$ 求微分，见 @ref(ex-la-101)。

对于 $f=\mathbf{b}^{\mathsf{T}}\mathbf{X}^{\mathsf{T}}\mathbf{D}\mathbf{X}\mathbf{c}$，令 $\mathbf{u}=\mathbf{X}\mathbf{b}$、$\mathbf{v}=\mathbf{X}\mathbf{c}$。对 $\mathbf{u}^{\mathsf{T}}\mathbf{D}\mathbf{v}$ 分别改变左右两个向量，得到

$$
\begin{aligned}
\dif f&=\left(\dif \mathbf{X}\,\mathbf{b}\right)^{\mathsf{T}}\mathbf{D}\mathbf{v}\\
&\quad+\mathbf{u}^{\mathsf{T}}\mathbf{D}\left(\dif \mathbf{X}\,\mathbf{c}\right),\\
\nabla_{\mathbf{X}} f&=\mathbf{D}\mathbf{v}\mathbf{b}^{\mathsf{T}}+\mathbf{D}^{\mathsf{T}}\mathbf{u}\mathbf{c}^{\mathsf{T}}.
\end{aligned}
$$ {numbered=false}

同理，令 $\mathbf{S}=\mathbf{a}\mathbf{b}^{\mathsf{T}}+\mathbf{b}\mathbf{a}^{\mathsf{T}}$，则 $\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{X}^{\mathsf{T}}\mathbf{b}$ 的梯度为 $\mathbf{S}\mathbf{X}$，而 $\mathbf{a}^{\mathsf{T}}\mathbf{X}^{\mathsf{T}}\mathbf{X}\mathbf{b}$ 的梯度为 $\mathbf{X}\mathbf{S}$。前者的 $\mathbf{a},\mathbf{b}$ 与 $\mathbf{X}$ 的列同长，后者与行同长。

::: example {#exa-mc-weighted-residual title="同一损失对两组变量求导"}
设 $\mathbf{r}=\mathbf{x}-\mathbf{A}\mathbf{s}$，$\mathbf{W}$ 为固定的实对称正定矩阵，$L=\mathbf{r}^{\mathsf{T}}\mathbf{W}\mathbf{r}$。固定 $\mathbf{x}$，同时改变 $\mathbf{A}$ 和 $\mathbf{s}$，则

$$
\begin{aligned}
\dif \mathbf{r}&=-\left(\dif \mathbf{A}\right)\mathbf{s}-\mathbf{A}\,\dif \mathbf{s},\\
\dif L&=2\mathbf{r}^{\mathsf{T}}\mathbf{W}\,\dif \mathbf{r}\\
&=-2\tr\left(\mathbf{s}\mathbf{r}^{\mathsf{T}}\mathbf{W}\,\dif \mathbf{A}\right)\\
&\quad-2\mathbf{r}^{\mathsf{T}}\mathbf{W}\mathbf{A}\,\dif \mathbf{s}.
\end{aligned}
$$ {numbered=false}

两个扰动可以独立选取。分别让其中一个为零，读出

$$
\begin{aligned}
\nabla_{\mathbf{A}} L&=-2\left(\mathbf{W}\mathbf{r}\right)\mathbf{s}^{\mathsf{T}},\\
\nabla_{\mathbf{s}} L&=-2\mathbf{A}^{\mathsf{T}}\mathbf{W}\mathbf{r}.
\end{aligned}
$$ {numbered=false}

若有 $p$ 个观测、$m$ 个参数，前者为 $p\times m$ 矩阵，后者为 $m$ 维列向量。负号来自残差取观测值减预测值。若把残差整体反号，微分也同时反号，损失的梯度不变。
:::

同样的内积约定也用于超弹性力学。设 $\Psi\left(\mathbf{F}\right)$ 为单位参考体积的应变能，$\mathbf{F}$ 为变形梯度。第一类 Piola–Kirchhoff 应力 $\mathbf{P}$ 满足 $\dif\Psi=\tr\left(\mathbf{P}^{\mathsf{T}}\dif \mathbf{F}\right)$，由此可读出 $\mathbf{P}=\nabla_{\mathbf{F}}\Psi$。

### 乘积、矩阵幂与迹

常量的微分为零。普通矩阵乘法、逐元素乘法和克罗内克积都是双线性运算。任取其中一种记为 $\star$，与矩阵乘积相同的展开给出

$$
\dif\left(\mathbf{X}\star \mathbf{Y}\right)=\left(\dif \mathbf{X}\right)\star \mathbf{Y}+\mathbf{X}\star\left(\dif \mathbf{Y}\right).
$$ {numbered=false}

对实参数求微分时，共轭转置也满足 $\dif\left(\mathbf{X}^{\mathsf{H}}\right)=\left(\dif \mathbf{X}\right)^{\mathsf{H}}$。对方阵，$\tr\left(\mathbf{A}\otimes \mathbf{X}\right)=\tr\left(\mathbf{A}\right)\tr\left(\mathbf{X}\right)$。固定 $\mathbf{A}$ 时，梯度为 $\tr\left(\mathbf{A}\right)\mathbf{I}$。若两个因子都是 $\mathbf{X}$，则两处都要微分，梯度为 $2\tr\left(\mathbf{X}\right)\mathbf{I}$。

设 $\mathbf{X}$ 为方阵、$k$ 为正整数。依次将乘积中一个因子换成它的微分，其他因子留在原位，得

$$
\dif\left(\mathbf{X}^k\right)=\sum_{j=0}^{k-1}\mathbf{X}^j\left(\dif \mathbf{X}\right)\mathbf{X}^{k-1-j}.
$$ {numbered=false}

取 $f\left(\mathbf{X}\right)=\tr\left(\mathbf{A}\mathbf{X}^k\right)$。将每一项中 $\dif \mathbf{X}$ 右边的因子循环移至最前，再把系数转置，得

$$
\nabla_{\mathbf{X}} f=\sum_{j=0}^{k-1}\left(\mathbf{X}^{k-1-j}\mathbf{A}\mathbf{X}^j\right)^{\mathsf{T}}.
$$ {numbered=false}

当 $\mathbf{A}=\mathbf{I}$ 时，各项相同，所以 $\nabla_{\mathbf{X}}\tr\left(\mathbf{X}^k\right)=k\left(\mathbf{X}^{k-1}\right)^{\mathsf{T}}$。注意在取迹之前，这些扰动项通常不能合并。

更一般地，设实系数幂级数 $g\left(z\right)=\displaystyle\sum_{k=0}^\infty a_k z^k$ 的收敛半径为 $R$。取 $\left\lVert \mathbf{X}\right\rVert_2<r<R$。在谱范数不超过 $r$ 的球内，第 $k$ 次幂的微分作用在 $\mathbf{H}$ 上的谱范数至多为 $kr^{k-1}\left\lVert \mathbf{H}\right\rVert_2$。由于 $\displaystyle\sum_{k=1}^\infty k\left\lvert a_k\right\rvert r^{k-1}$ 收敛，微分级数一致收敛，可以逐项求导。于是 $\nabla_{\mathbf{X}}\tr\left(g\left(\mathbf{X}\right)\right)=g'\left(\mathbf{X}\right)^{\mathsf{T}}$。沿直线 $\mathbf{X}=t\mathbf{A}$ 取指数函数便有

$$
\frac{\dif}{\dif t}\tr\left(\mathrm{e}^{t\mathbf{A}}\right)
=\tr\left(\mathbf{A}\mathrm{e}^{t\mathbf{A}}\right).
$$ {numbered=false}

### 行列式与逆矩阵的梯度

令 $\mathbf{U}=\mathbf{X}^{-1}$，$f\left(\mathbf{X}\right)=g\left(\mathbf{U}\right)$，其中 $g$ 为可微的实值函数。记 $\mathbf{D}=\nabla_{\mathbf{U}}g$，由 @ref(eq-ma-diff-inv) 和迹的循环性质，

$$
\begin{aligned}
\dif f&=\tr\left(\mathbf{D}^{\mathsf{T}}\dif \mathbf{U}\right)\\
&=-\tr\left(\mathbf{D}^{\mathsf{T}}\mathbf{U}\left(\dif \mathbf{X}\right)\mathbf{U}\right)\\
&=-\tr\left(\mathbf{U}\mathbf{D}^{\mathsf{T}}\mathbf{U}\,\dif \mathbf{X}\right).
\end{aligned}
$$ {numbered=false}

所以 $\nabla_{\mathbf{X}}f=-\mathbf{P}\mathbf{D}\mathbf{P}$，其中 $\mathbf{P}=\mathbf{X}^{-\mathsf{T}}$。若只检查一个元素，令 $\dif \mathbf{X}=\mathbf{E}_{ij}$，得到 $\partial f/\partial X_{ij}=\left\langle \mathbf{D},\partial \mathbf{U}/\partial X_{ij}\right\rangle_{\mathrm{F}}$。

在 @ref(tab-ma-mat-grads) 中，前七行的 $\mathbf{X}$ 均为方阵。凡出现 $\mathbf{P}$ 的行都假设 $\mathbf{X}$ 可逆，第二行的 $\mathbf{A},\mathbf{B}$ 与 $\mathbf{X}$ 同阶，第三行的 $k$ 是正整数。最后一行仅要求 $\mathbf{X}$ 满列秩，可以是矩形矩阵。

::: table {#tab-ma-mat-grads caption="行列式与逆矩阵的梯度"}
| $f\left(\mathbf{X}\right)$ | $\nabla_{\mathbf{X}}f$ |
| --- | --- |
| $\det \mathbf{X}$ | $\left(\adj \mathbf{X}\right)^{\mathsf{T}}$ |
| $\det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$ | $\det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)\mathbf{P}$ |
| $\det\left(\mathbf{X}^k\right)$ | $k\det\left(\mathbf{X}^k\right)\mathbf{P}$ |
| $\log\left\lvert\det \mathbf{X}\right\rvert$ | $\mathbf{P}$ |
| $\tr\left(\mathbf{X}^{-1}\right)$ | $-\mathbf{P}^2$ |
| $\mathbf{a}^{\mathsf{T}}\mathbf{X}^{-1}\mathbf{b}$ | $-\mathbf{P}\mathbf{a}\mathbf{b}^{\mathsf{T}}\mathbf{P}$ |
| $\tr\left(\mathbf{A}\mathbf{X}^{-1}\mathbf{B}\right)$ | $-\mathbf{P}\left(\mathbf{B}\mathbf{A}\right)^{\mathsf{T}}\mathbf{P}$ |
| $\log\det\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right)$ | $2\left(\mathbf{X}^+\right)^{\mathsf{T}}$ |
:::

**行列式的乘积**　第一行由余子式给出。第二行先写成 $\det\left(\mathbf{A}\right)\det\left(\mathbf{B}\right)\det\left(\mathbf{X}\right)$，即使 $\mathbf{A}$ 或 $\mathbf{B}$ 奇异也成立。第三行对 $\left(\det \mathbf{X}\right)^k$ 用标量幂函数求导。若 $\mathbf{X}$ 奇异，这两项仍可从乘积形式求导，只须用余子式公式代替含逆的写法。

**逆矩阵的复合**　第五到第七行分别把 $\mathbf{D}=\mathbf{I}$、$\mathbf{a}\mathbf{b}^{\mathsf{T}}$、$\left(\mathbf{B}\mathbf{A}\right)^{\mathsf{T}}$ 代入 $-\mathbf{P}\mathbf{D}\mathbf{P}$。两侧都乘 $\mathbf{P}$，即使 $\mathbf{X}$ 不对称，也不能擅自把右侧改成 $\mathbf{P}^{\mathsf{T}}$。

**矩形矩阵**　设 $\mathbf{M}=\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}$，$\mathbf{K}=\adj \mathbf{M}$。将 $\dif \mathbf{M}$ 的两项代入 $\tr\left(\mathbf{K}\,\dif \mathbf{M}\right)$，按 $\dif \mathbf{X}$ 整理，得到

$$
\nabla_{\mathbf{X}}\det \mathbf{M}=\mathbf{A}\mathbf{X}\mathbf{K}+\mathbf{A}^{\mathsf{T}}\mathbf{X}\mathbf{K}^{\mathsf{T}}.
$$ {numbered=false}

若 $\mathbf{A}$ 对称且 $\mathbf{M}$ 可逆，两项合为 $2\det\left(\mathbf{M}\right)\mathbf{A}\mathbf{X}\mathbf{M}^{-1}$。取 $\mathbf{A}=\mathbf{I}$ 且 $\mathbf{X}$ 满列秩，$\mathbf{M}$ 正定。除以 $\det \mathbf{M}$，再用 $\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right)^{-1}=\left(\mathbf{X}^+\right)^{\mathsf{T}}$，即得最后一行。列秩不足时，行列式为零，实对数没有定义。

**两个二次型的组合**　设 $\mathbf{B},\mathbf{C}$ 对称，$\mathbf{Q}=\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}$ 可逆，记 $\mathbf{L}=\mathbf{Q}^{-1}$、$\mathbf{N}=\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}$。对 $h=\tr\left(\mathbf{L}\mathbf{N}\right)$，用 $\dif \mathbf{L}=-\mathbf{L}\left(\dif \mathbf{Q}\right)\mathbf{L}$ 得

$$
\dif h=\tr\left(\mathbf{L}\,\dif \mathbf{N}\right)-\tr\left(\mathbf{L}\mathbf{N}\mathbf{L}\,\dif \mathbf{Q}\right).
$$ {numbered=false}

因 $\mathbf{L}$ 与 $\mathbf{L}\mathbf{N}\mathbf{L}$ 均对称，每个迹中的两个一次项分别相等。因此

$$
\nabla_{\mathbf{X}}h=2\mathbf{B}\mathbf{X}\mathbf{L}-2\mathbf{C}\mathbf{X}\mathbf{L}\mathbf{N}\mathbf{L}.
$$ {numbered=false}

### 距离、单位方向与广义瑞利商

把 @ref(sec-la-mat-calc) 中的单位化公式平移到以 $\mathbf{a}$ 为中心的坐标系。设 $\mathbf{r}=\mathbf{x}-\mathbf{a}\ne0$，$\mathbf{u}=\mathbf{r}/\left\lVert \mathbf{r}\right\rVert_2$。由于 $\dif \mathbf{r}=\dif \mathbf{x}$，有

$$
\begin{aligned}
\nabla_{\mathbf{x}}\left\lVert \mathbf{r}\right\rVert_2&=\mathbf{u},\\
\mathbf{J}_{\mathbf{u}}\left(\mathbf{x}\right)&=\frac{\mathbf{I}-\mathbf{u}\mathbf{u}^{\mathsf{T}}}{\left\lVert \mathbf{r}\right\rVert_2}.
\end{aligned}
$$ {#eq-ma-norm-jac}

沿 $\mathbf{u}$ 扰动只改变距离，所以 $\mathbf{J}_{\mathbf{u}}\mathbf{u}=0$。类似地，若 $\mathbf{B}\mathbf{x}\ne0$，令 $p=\left\lVert \mathbf{A}\mathbf{x}\right\rVert_2^2$、$q=\left\lVert \mathbf{B}\mathbf{x}\right\rVert_2^2$，则广义瑞利商 $f=p/q$ 沿射线保持不变。由 $\dif f=\left(\dif p-f\,\dif q\right)/q$ 得

$$
\nabla f=\frac{2}{q}\left(\mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{x}-f\mathbf{B}^{\mathsf{T}}\mathbf{B}\mathbf{x}\right).
$$ {numbered=false}

左乘 $\mathbf{x}^{\mathsf{T}}$ 得 $2\left(p-fq\right)/q=0$，与缩放不改变商值相符。

## 雅可比矩阵与向量的乘积

### 只求一个方向时需要多大的矩阵

设 $F\left(\mathbf{X}\right)=\mathbf{A}\mathbf{X}\mathbf{B}$，其中 $\mathbf{X}$ 为 $m\times n$ 矩阵，输出为 $p\times q$ 矩阵。按列向量化，由 @ref(prop-la-vec-kron) 得雅可比矩阵 $\mathbf{J}=\mathbf{B}^{\mathsf{T}}\otimes \mathbf{A}$，它有 $pq$ 行、$mn$ 列。若只关心某个方向，直接做两次矩阵乘法就够了。

**雅可比–向量积（JVP）**　前向传播输入扰动 $\mathbf{H}$，得到 $DF\left(\mathbf{X}\right)\left[\mathbf{H}\right]=\mathbf{A}\mathbf{H}\mathbf{B}$。按列排成向量就是 $\mathbf{J}\vecop\left(\mathbf{H}\right)$。

**向量–雅可比积（VJP）**　设输出端的梯度为 $\mathbf{W}$。用迹换序可得

$$
\left\langle \mathbf{W},\mathbf{A}\mathbf{H}\mathbf{B}\right\rangle_{\mathrm{F}}
=\left\langle \mathbf{A}^{\mathsf{T}}\mathbf{W}\mathbf{B}^{\mathsf{T}},\mathbf{H}\right\rangle_{\mathrm{F}}.
$$ {numbered=false}

所以传回输入端的梯度为 $\mathbf{A}^{\mathsf{T}}\mathbf{W}\mathbf{B}^{\mathsf{T}}$。若 $\mathbf{w}=\vecop\left(\mathbf{W}\right)$，行向量形式是 $\mathbf{w}^{\mathsf{T}}\mathbf{J}$，转置后才是本书列向量形式 $\mathbf{J}^{\mathsf{T}}\mathbf{w}$。见 @ref(ex-la-104)。

**海森–向量积（HVP）**　对二阶连续可微的实值函数 $f$ 和固定方向 $\mathbf{v}$，海森矩阵对称，所以

$$
\left(\nabla^2 f\right)\mathbf{v}=\nabla\left(\left(\nabla f\right)^{\mathsf{T}}\mathbf{v}\right).
$$ {numbered=false}

若 $\mathbf{v}$ 也随输入改变，右端会多出对 $\mathbf{v}$ 求导的项。对双侧最小二乘，先把扰动向前传，再把结果反向传回，就得到 @ref(ex-ma-83) 的海森算子。

### 用自动微分核对梯度

自动微分（automatic differentiation）把链式法则逐步应用于实际计算。前向模式每给定一个输入方向就能算一次 JVP。反向模式每给定一个输出权重就能算一次 VJP。要求完整雅可比矩阵时，前者可以逐列算，后者可以逐行算。输出只有一个标量时，一次反向传播就能得到全部偏导。对梯度再沿固定方向做一次前向微分，可以求出 HVP。

实验 5 用双数（dual number）演示前向模式。写 $a+\dot a\varepsilon$，其中 $\varepsilon^2=0$，点号表示沿所选方向的变化率。相乘时，常数项为 $ab$，一次项的系数为 $\dot a b+a\dot b$，正是乘积法则。以 $u^2-2u+1$ 为例，代入 $u=3+\varepsilon$ 得 $4+4\varepsilon$，同时读出函数值 $4$ 与导数 $4$。

对 @ref(ex-la-136) 中的六个参数，依次让一个元素的变化率为一，其他为零。运行同一个损失函数六次就得到整个梯度。双数计算不需要选步长。用中心差分核对时，步长太小会使相近函数值相减而丢失有效数字。该题将二次损失和含四次项的损失分开比较，便于辨认截断误差。
