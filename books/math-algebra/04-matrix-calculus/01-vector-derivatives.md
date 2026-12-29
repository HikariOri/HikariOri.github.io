---
id: ch-la-calculus-opt
title: "从方向导数到雅可比矩阵"
---

# 从方向导数到雅可比矩阵

在 @ref(ex-la-running-ls) 中，两个输入控制两个读数。把读数投影到一条直线上，便得到唯一的最佳拟合值。但产生这个拟合值的输入有无穷多个。换到输入平面上看，哪些方向会使误差减小，哪些方向根本不改变读数？

本章用 @ref(math-analysis::def-calc-total-diff, text="全微分") 和 @ref(thm-la-ols, text="最小二乘投影") 回答这两个问题。向量均为实列向量，内积取标准欧氏内积。我们先沿给定方向计算函数值的变化，再由输出端的误差反求输入端的梯度 [@petersen-matrix-cookbook; @deisenroth-mml; @boyd-vandenberghe-convex]。

## 用方向导数读出梯度 {#sec-la-mat-calc}

### 沿一条直线求导

设 $F$ 在 $\RR^n$ 的开集上取值于 $\RR^m$。若它在 $\mathbf{x}$ 处可微，则有一个线性映射 $DF\left(\mathbf{x}\right)$，使

$$
\begin{aligned}
&F\left(\mathbf{x}+\mathbf{h}\right)-F\left(\mathbf{x}\right)\\
&=DF\left(\mathbf{x}\right)\left[\mathbf{h}\right]+\mathbf{r}\left(\mathbf{h}\right),\\
&\lim_{\mathbf{h}\to0}\frac{\left\lVert \mathbf{r}\left(\mathbf{h}\right)\right\rVert_2}{\left\lVert \mathbf{h}\right\rVert_2}=0.
\end{aligned}
$$ {numbered=false}

这个线性映射称为弗雷歇导数（Fréchet derivative）。方括号中的 $\mathbf{h}$ 是送入线性映射的增量。固定速度 $\mathbf{v}$，令 $\mathbf{h}=t\mathbf{v}$，把上式除以 $t$ 再取极限。由于 $\left\lVert t\mathbf{v}\right\rVert_2=\left\lvert t\right\rvert\left\lVert \mathbf{v}\right\rVert_2$，余项除以 $t$ 后趋于零。于是

$$
D_{\mathbf{v}}F\left(\mathbf{x}\right)=\lim_{t\to0}
\frac{F\left(\mathbf{x}+t\mathbf{v}\right)-F\left(\mathbf{x}\right)}{t}
$$ {numbered=false}

等于 $DF\left(\mathbf{x}\right)\left[\mathbf{v}\right]$。这就是沿 $\mathbf{v}$ 的方向导数（directional derivative）。@ref(math-analysis::thm-calc-c1-diff) 用单位向量度量每单位距离的变化率。本章也允许非单位向量，此时导数度量每单位参数的变化率。例如把速度加倍，方向导数也加倍。

::: example {#exa-mc-lines title="沿每条直线都能求导，能否拼出全微分"}
在原点定义 $f\left(0,0\right)=0$，其余点令 $f\left(x,y\right)=x^3/\left(x^2+y^2\right)$。沿非零速度 $\left(a,b\right)$ 代入 $\left(ta,tb\right)$，约去公因子得

$$
D_{\left(a,b\right)}f\left(0,0\right)=\frac{a^3}{a^2+b^2}.
$$ {numbered=false}

沿两个坐标轴的正向单位速度分别得到 $1$ 和 $0$，沿它们的和却得到 $1/2$。任何线性映射在第三个速度上都应给出 $1+0$。因此各方向导数虽存在，函数在原点仍不可微。
:::

### 怎样从导数读出列梯度

设 $f$ 为可微的实值函数。把 $\mathbf{h}$ 写成标准基的线性组合。由线性性，$Df\left(\mathbf{x}\right)\left[\mathbf{h}\right]$ 由各个 $Df\left(\mathbf{x}\right)\left[\mathbf{e}_i\right]$ 唯一决定，后者正是偏导数。将这些系数排成一列，称为梯度（gradient）。

$$
\begin{aligned}
\nabla f\left(\mathbf{x}\right)&=\begin{bmatrix}\partial_1 f\left(\mathbf{x}\right)\\\vdots\\\partial_n f\left(\mathbf{x}\right)\end{bmatrix},\\
Df\left(\mathbf{x}\right)\left[\mathbf{h}\right]&=\sum_{i=1}^n h_i\partial_i f\left(\mathbf{x}\right)\\
&=\nabla f\left(\mathbf{x}\right)^{\mathsf{T}}\mathbf{h}.
\end{aligned}
$$ {numbered=false}

当梯度非零时，由柯西–施瓦茨不等式，在所有单位速度中，方向导数的最大值为 $\left\lVert\nabla f\left(\mathbf{x}\right)\right\rVert_2$，且仅沿梯度的单位方向达到。若一条可微曲线始终落在同一等值面上，沿曲线求导得梯度与速度的内积为零，所以梯度垂直于该处的切平面。若梯度为零，所有方向的一阶变化都为零，仍需检查更高阶项。

### 最小二乘的驻点为什么给出投影

::: example {#ex-la-gradient-ols title="从误差的一阶变化读出梯度"}
给定 $\mathbf{A}\in\RR^{m\times n}$ 和 $\mathbf{b}\in\RR^m$，记

$$
\mathbf{r}=\mathbf{A}\mathbf{x}-\mathbf{b},\quad f\left(\mathbf{x}\right)=\tfrac12\left\lVert \mathbf{r}\right\rVert_2^2.
$$ {numbered=false}

这里用拟合值减观测值，恰好与 @ref(ex-la-running-ls) 中从拟合点指向观测点的向量相反。两者长度相同。沿 $\mathbf{h}$ 移动后，残差变成 $\mathbf{r}+t\mathbf{A}\mathbf{h}$。展开平方得

$$
\begin{aligned}
&f\left(\mathbf{x}+t\mathbf{h}\right)-f\left(\mathbf{x}\right)\\
&=t\mathbf{r}^{\mathsf{T}}\mathbf{A}\mathbf{h}+\tfrac{t^2}2\left\lVert \mathbf{A}\mathbf{h}\right\rVert_2^2.
\end{aligned}
$$ {numbered=false}

把一次项的系数写成 $\left(\mathbf{A}^{\mathsf{T}}\mathbf{r}\right)^{\mathsf{T}}\mathbf{h}$。由于等式对所有 $\mathbf{h}$ 都成立，便有

$$
\nabla f\left(\mathbf{x}\right)=\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{x}-\mathbf{b}\right).
$$ {numbered=false}

在无约束极小点，每条过该点的直线上的一元函数都在这里取极小值，所以梯度为零。这给出正规方程 @ref(eq-la-ols)。反过来，若梯度为零，上式展开中的一次项消失，余下的平方项对任何步长都非负，故这个驻点是全局极小点。
:::

从输出空间看，$\mathbf{A}^{\mathsf{T}}\mathbf{r}=0$ 表示残差垂直于 $\mathbf{A}$ 的每一列。于是 $\mathbf{A}\mathbf{x}$ 正是 $\mathbf{b}$ 在列空间上的正交投影。从输入空间看，若 $\mathbf{x}_*$ 已使误差最小，则

$$
f\left(\mathbf{x}_*+\mathbf{h}\right)-f\left(\mathbf{x}_*\right)=\tfrac12\left\lVert \mathbf{A}\mathbf{h}\right\rVert_2^2.
$$ {numbered=false}

新增误差恰在 $\mathbf{h}\in\ker \mathbf{A}$ 时为零。投影唯一，最优输入的全体是 $\mathbf{x}_*+\ker \mathbf{A}$。所以只有满列秩时，输入才唯一。

::: example {#exa-mc-level-lines title="同一拟合值对应哪条直线"}
取 @ref(ex-la-running-ls) 的数据，写 $s=x_1+2x_2$。有

$$
\mathbf{A}=\begin{bmatrix}1&2\\2&4\end{bmatrix},\quad \mathbf{b}=\begin{bmatrix}1\\7\end{bmatrix}.
$$ {numbered=false}

两个读数分别为 $s$ 和 $2s$。将两项误差平方相加，配方得

$$
\begin{aligned}
2f\left(\mathbf{x}\right)&=\left(s-1\right)^2+\left(2s-7\right)^2\\
&=5\left(s-3\right)^2+5.
\end{aligned}
$$ {numbered=false}

因此最优输入恰在直线 $s=3$ 上。若 $s\ne3$，梯度 $5\left(s-3\right)\begin{bmatrix}1\\2\end{bmatrix}$ 垂直于这条直线。沿 $\begin{bmatrix}-2\\1\end{bmatrix}$ 移动，无论步长多大，$s$ 和两个读数都不变。
:::

![平行等值线中间是最优输入直线，从点 P 沿负梯度方向垂直到达点 Q](../assets/figures/mc-loss-levels.svg) {#fig-mc-levels caption="两侧等距的直线给出相同的误差。沿最优直线移动，拟合值始终为同一点。"}

图中 $P$ 处的 $s=1$，梯度为 $\begin{bmatrix}-10\\-20\end{bmatrix}$。从 $P$ 到 $Q$ 的位移为 $\begin{bmatrix}0.4\\0.8\end{bmatrix}$，正好是负梯度的 $1/25$。垂足 $Q$ 位于最优直线上。

::: exercise {#ex-la-gradient-check title="驻点与残差"}
取 @ref(exa-mc-level-lines) 的数据，验证 $\mathbf{x}_* = \begin{bmatrix}1\\1\end{bmatrix}$ 处梯度为零，求目标值。沿 $\begin{bmatrix}-2\\1\end{bmatrix}$ 和 $\begin{bmatrix}1\\2\end{bmatrix}$ 分别移动参数 $t$，目标值各增加多少？

**提示**　先检查残差与两列的内积，再看两个方向经 $\mathbf{A}$ 映射后的长度。
:::

::: solution {fold="closed"}
拟合值为 $\begin{bmatrix}3\\6\end{bmatrix}$，残差为 $\begin{bmatrix}2\\-1\end{bmatrix}$。两列与它的内积分别是 $2-2=0$、$4-4=0$，故梯度为零。目标值为 $\left(4+1\right)/2=5/2$。

第一个方向在核内，目标值始终不变。第二个方向的像为 $\begin{bmatrix}5\\10\end{bmatrix}$，目标值增加 $125t^2/2$。两条路径在 $t=0$ 处的一阶导数相同，二阶变化却不同。
:::

### 雅可比矩阵的每一列表示什么

对可微映射 $F\colon\RR^n\to\RR^m$，把 $DF\left(\mathbf{x}\right)$ 在标准基下的矩阵称为雅可比矩阵（Jacobian matrix）。本书将输出编号放在行上，输入编号放在列上，称为分子布局。

$$
\begin{aligned}
\left(\mathbf{J}_F\right)_{ij}&=\frac{\partial F_i}{\partial x_j},\\
DF\left(\mathbf{x}\right)\left[\mathbf{h}\right]&=\mathbf{J}_F\left(\mathbf{x}\right)\mathbf{h}.
\end{aligned}
$$ {numbered=false}

第 $j$ 列是沿 $\mathbf{e}_j$ 运动时所有输出分量的速度，第 $i$ 行是第 $i$ 个分量函数的梯度转置。当 $m=1$ 时，$\mathbf{J}_f=\left(\nabla f\right)^{\mathsf{T}}$ 是一行。采用分母布局的资料会列出转置矩阵，查表时可用 $\dif \mathbf{y}=\mathbf{J}_F\,\dif \mathbf{x}$ 检查维数。

::: example {#exa-mc-rectangular title="三个输入怎样改变两个输出"}
设 $G\left(\mathbf{y}\right)=\begin{bmatrix}y_1+2y_2\\y_2-y_3\end{bmatrix}$。只让第二个输入增加一个单位，两个输出分别增加 $2$ 和 $1$。这一对变化正是下列矩阵的第二列。

$$
\mathbf{J}_G=\begin{bmatrix}1&2&0\\0&1&-1\end{bmatrix}.
$$ {numbered=false}

这里 $G$ 线性，所以乘积 $\mathbf{J}_G\mathbf{h}$ 对任意大小的增量都精确。对一般的可微映射，还要加上比 $\left\lVert \mathbf{h}\right\rVert_2$ 高阶的余项。
:::

当 $m=n$ 时，$\det \mathbf{J}_F$ 表示线性近似的有向体积倍率。在可微换元的条件下，体积元按其绝对值缩放，见 @ref(math-probability::thm-prob-jacobian)。矩形雅可比矩阵没有行列式，仍能描述方向和长度的一阶变化。

### 链式法则为何出现转置

令 $\mathbf{y}=F\left(\mathbf{x}\right)$、$\mathbf{z}=G\left(\mathbf{y}\right)$，其中 $F$ 在 $\mathbf{x}$ 处可微，$G$ 在 $\mathbf{y}$ 处可微。输入增量 $\mathbf{h}$ 引起的中间增量为 $\mathbf{k}=\mathbf{J}_F\mathbf{h}+o\left(\left\lVert \mathbf{h}\right\rVert_2\right)$，因而 $\left\lVert \mathbf{k}\right\rVert_2=O\left(\left\lVert \mathbf{h}\right\rVert_2\right)$。把它代入 $G$ 的线性近似，$\mathbf{J}_G$ 乘以第一步的余项仍为高阶小量，第二步的余项也为 $o\left(\left\lVert \mathbf{h}\right\rVert_2\right)$。比较线性项就得到链式法则（chain rule）

$$
\mathbf{J}_{G\circ F}\left(\mathbf{x}\right)=\mathbf{J}_G\left(\mathbf{y}\right)\mathbf{J}_F\left(\mathbf{x}\right).
$$ {numbered=false}

现在末端是标量损失 $L\left(\mathbf{y}\right)$。把输入改变 $\mathbf{h}$，可以先算输出的一阶变化，再与输出梯度做内积。也可以先把梯度换算到输入端。

$$
\begin{aligned}
D\left(L\circ F\right)\left(\mathbf{x}\right)\left[\mathbf{h}\right]
&=\left(\nabla_{\mathbf{y}}L\right)^{\mathsf{T}}\mathbf{J}_F\mathbf{h}\\
&=\left(\mathbf{J}_F^{\mathsf{T}}\nabla_{\mathbf{y}}L\right)^{\mathsf{T}}\mathbf{h}.
\end{aligned}
$$ {numbered=false}

对所有 $\mathbf{h}$ 比较系数，就得到反向传播（backpropagation）的一步。

$$
\nabla_{\mathbf{x}}\left(L\circ F\right)=\mathbf{J}_F^{\mathsf{T}}\nabla_{\mathbf{y}}L.
$$ {#eq-la-backprop}

左边有 $n$ 个分量，右边是一个 $n\times m$ 矩阵乘一个 $m$ 维列向量。转置来自内积中线性映射的位置变化。即使 $\mathbf{J}_F$ 没有逆矩阵，这一步也成立。

::: exercise {#ex-mc-adjoint title="同一个变化率能否算出两次"}
取 @ref(exa-mc-rectangular) 的 $G$。设输入速度 $\mathbf{h}=\begin{bmatrix}1\\-1\\2\end{bmatrix}$，标量损失在输出处的梯度为 $\mathbf{g}=\begin{bmatrix}2\\-1\end{bmatrix}$。分别求输出速度与输入梯度，再用两种内积核对损失的变化率。

**提示**　先在纸上写出两个矩阵乘积各有多少行。
:::

::: solution {fold="closed"}
$\mathbf{J}_G\mathbf{h}=\begin{bmatrix}-1\\-3\end{bmatrix}$，而 $\mathbf{J}_G^{\mathsf{T}}\mathbf{g}=\begin{bmatrix}2\\3\\1\end{bmatrix}$。在输出端算得 $-2+3=1$，在输入端算得 $2-3+2=1$。两者相同。若把第二次乘法中的转置漏掉，矩阵的三列与梯度的两个分量就无法匹配。
:::

### 海森矩阵与二阶变化

对在 $\mathbf{x}$ 附近二阶连续可微的标量函数 $f$，梯度本身是向量值映射。它的雅可比矩阵叫作海森矩阵（Hessian matrix），记为 $\mathbf{H}_f=\nabla^2 f$。第 $i$ 行第 $j$ 列是 $\partial_j\left(\partial_i f\right)$。由混合偏导交换定理，$\mathbf{H}_f$ 对称。@ref(math-analysis::thm-calc-taylor-multi, text="多元泰勒公式") 给出

$$
\begin{aligned}
&f\left(\mathbf{x}+\mathbf{h}\right)-f\left(\mathbf{x}\right)\\
&=\left(\nabla f\left(\mathbf{x}\right)\right)^{\mathsf{T}}\mathbf{h}\\
&\quad+\tfrac12 \mathbf{h}^{\mathsf{T}}\mathbf{H}_f\left(\mathbf{x}\right)\mathbf{h}\\
&\quad+o\left(\left\lVert \mathbf{h}\right\rVert_2^2\right).
\end{aligned}
$$ {#eq-la-taylor2}

在驻点，若海森矩阵正定，记最小特征值为 $\lambda>0$。二次项至少为 $\lambda\left\lVert \mathbf{h}\right\rVert_2^2/2$。对充分小的非零 $\mathbf{h}$，余项的绝对值小于 $\lambda\left\lVert \mathbf{h}\right\rVert_2^2/4$，故函数值严格增大。对 $-f$ 作同样论证得到负定时的严格局部极大判据。若海森矩阵不定，沿正、负特征值的特征向量就能找到增大和减小的方向。

半正定但奇异时还要检查零曲率方向。比如 $x^4$ 和 $-x^4$ 在原点的前两阶导数均为零，极值类型却相反。最小二乘是一个能完全判定的特例。对 @ref(ex-la-gradient-ols) 的梯度再求导得 $\mathbf{H}_f=\mathbf{A}^{\mathsf{T}}\mathbf{A}$。函数恰为二次多项式，泰勒展开没有余项。零曲率方向满足 $\left\lVert \mathbf{A}\mathbf{h}\right\rVert_2^2=0$，正好是目标值保持不变的方向。

### 怎样验算常用求导公式

**二次型**　对 $q\left(\mathbf{x}\right)=\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}$，一次项来自两个位置上的 $\mathbf{x}$ 分别改变。将标量转置可把两项合并为 $\mathbf{h}^{\mathsf{T}}\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$。因此梯度为 $\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$，海森矩阵为 $\mathbf{A}+\mathbf{A}^{\mathsf{T}}$，详见 @ref(ex-la-100)。取 $\mathbf{A}=\mathbf{a}\mathbf{b}^{\mathsf{T}}$，便得到两个线性函数之积 $\left(\mathbf{a}^{\mathsf{T}}\mathbf{x}\right)\left(\mathbf{b}^{\mathsf{T}}\mathbf{x}\right)$ 的海森矩阵 $\mathbf{a}\mathbf{b}^{\mathsf{T}}+\mathbf{b}\mathbf{a}^{\mathsf{T}}$。

**单位化**　设 $r=\left\lVert \mathbf{x}\right\rVert_2>0$，$\mathbf{y}=\mathbf{x}/r$。微分等式 $r^2=\mathbf{x}^{\mathsf{T}}\mathbf{x}$，得 $\dif r=\mathbf{y}^{\mathsf{T}}\dif \mathbf{x}$。再对商求微分，

$$
\begin{aligned}
\dif \mathbf{y}&=\frac{\dif \mathbf{x}-\mathbf{y}\,\dif r}{r},\\
\mathbf{J}_{\mathbf{y}}\left(\mathbf{x}\right)&=\frac{\mathbf{I}-\mathbf{y}\mathbf{y}^{\mathsf{T}}}{r}.
\end{aligned}
$$ {numbered=false}

径向增量被消去，垂直于 $\mathbf{y}$ 的增量被缩放为原来的 $1/r$。例如 $\mathbf{x}=\begin{bmatrix}3\\4\end{bmatrix}$，沿 $\begin{bmatrix}3\\4\end{bmatrix}$ 的输出速度为零，沿 $\begin{bmatrix}-4\\3\end{bmatrix}$ 的输出速度为 $\begin{bmatrix}-4/5\\3/5\end{bmatrix}$。原点没有单位方向，向量范数在这里也不可微，因为沿任一单位向量限制到直线上就得到 $\left\lvert t\right\rvert$。

::: table {#tab-la-vector-calculus caption="常用向量求导公式。矩阵与向量系数均为常量"}
| 函数 | 列梯度或雅可比矩阵 |
| --- | --- |
| $\mathbf{a}^{\mathsf{T}}\mathbf{x}$ | $\mathbf{a}$ |
| $\mathbf{A}\mathbf{x}+\mathbf{b}$ | $\mathbf{J}=\mathbf{A}$ |
| $\mathbf{x}^{\mathsf{T}}\mathbf{x}$ | $2\mathbf{x}$ |
| $\left\lVert \mathbf{x}\right\rVert_2$，$\mathbf{x}\ne0$ | $\mathbf{x}/\left\lVert \mathbf{x}\right\rVert_2$ |
| $\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}$ | $\left(\mathbf{A}+\mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$ |
| $\tfrac12\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}$，$\mathbf{A}=\mathbf{A}^{\mathsf{T}}$ | $\mathbf{A}\mathbf{x}$ |
| $\left\lVert \mathbf{A}\mathbf{x}-\mathbf{b}\right\rVert_2^2$ | $2\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{x}-\mathbf{b}\right)$ |
| $\tfrac12\left\lVert \mathbf{A}\mathbf{x}-\mathbf{b}\right\rVert_2^2$ | $\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{x}-\mathbf{b}\right)$ |
:::

### 输入换成矩阵以后

同一个线性近似定义也适用于矩阵空间。取弗罗贝尼乌斯范数，设 $F\left(\mathbf{X}\right)=\mathbf{X}^2$，其中 $\mathbf{X}$ 为实方阵。展开得

$$
\begin{aligned}
&F\left(\mathbf{X}+\mathbf{E}\right)-F\left(\mathbf{X}\right)\\
&=\mathbf{X}\mathbf{E}+\mathbf{E}\mathbf{X}+\mathbf{E}^2,\\
&DF\left(\mathbf{X}\right)\left[\mathbf{E}\right]=\mathbf{X}\mathbf{E}+\mathbf{E}\mathbf{X}.
\end{aligned}
$$ {numbered=false}

最后一式成立是因为前两项对 $\mathbf{E}$ 线性，最后一项满足 $\left\lVert \mathbf{E}^2\right\rVert_{\mathrm{F}}\le\left\lVert \mathbf{E}\right\rVert_{\mathrm{F}}^2$。除非 $\mathbf{X}\mathbf{E}=\mathbf{E}\mathbf{X}$，两个一次项不能合成 $2\mathbf{X}\mathbf{E}$。若输出为标量，下一章会用矩阵内积把线性映射写成与输入同形的梯度。

::: table {#tab-la-deriv-types caption="一阶导数的坐标表示。输入、输出两列给出空间"}
| 输入 | 输出 | 常用表示 |
| --- | --- | --- |
| $\RR$ | $\RR$ | 标量导数 |
| $\RR^n$ | $\RR$ | $n$ 维列梯度 |
| $\RR$ | $\RR^m$ | $m$ 维速度向量 |
| $\RR^n$ | $\RR^m$ | $m\times n$ 雅可比矩阵 |
| $\RR^{m\times n}$ | $\RR$ | $m\times n$ 梯度矩阵 |
| $\RR^n$ | $\RR^{m\times p}$ | 三个下标，展平后为 $mp\times n$ |
| $\RR^{m\times n}$ | $\RR^{p\times q}$ | 四个下标，展平后为 $pq\times mn$ |
:::

最后两行按列向量化。以矩阵到矩阵为例，$\partial F_{ij}/\partial X_{k\ell}$ 用两个下标定位输出元素，再用两个下标定位输入元素。它只求了一次偏导。张量的阶数和求导的次数在这里有不同的含义。

要核对链式法则，可先做 @ref(ex-la-98) 和 @ref(ex-la-99)，再运行本篇实验的前两节。正定二次目标的步长上界见 @ref(math-optimization::ex-la-step-boundary)，带不等式约束时见 @ref(math-optimization::ch-opt-duality, text="对偶与 KKT 条件")。
