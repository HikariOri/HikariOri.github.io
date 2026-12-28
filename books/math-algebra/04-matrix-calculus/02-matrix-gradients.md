---
id: ch-mc-gradients
title: "矩阵梯度与迹技巧"
---

# 矩阵梯度与迹技巧

现在让输入从一列数变成整张矩阵。设 $X,H$ 形状相同，把 $X$ 改成 $X+tH$，标量函数的一阶变化可写成

$$
\begin{aligned}
&f(X+tH)-f(X)\\
&=t\,\tr(G^{\mathsf T}H)+o(t).
\end{aligned}
$$ {#eq-ma-diff-grad}

对一切方向 $H$ 都成立时，$G$ 就是梯度。令 $H$ 只在第 $(i,j)$ 个位置为 $1$，其余为零，便可读出 $G_{ij}=\partial f/\partial X_{ij}$。以下统一采用梯度与变量同形的约定 [@petersen-matrix-cookbook]。

## 矩阵微分与梯度 {#sec-ma-matrix-calculus}

先按下面四条规则展开微分，再利用迹的循环性质把扰动移到最后。乘积中的因子应保持原来的相对次序。

$$
\begin{aligned}
\dif(A+B)&=\dif A+\dif B,\\
\dif(AB)&=(\dif A)B+A(\dif B),\\
\dif(A^{\mathsf T})&=(\dif A)^{\mathsf T},\\
\dif\tr(A)&=\tr(\dif A).
\end{aligned}
$$ {numbered=false}

### 矩阵梯度、迹技巧与核心矩阵微分

对标量值矩阵函数 $f \colon \RR^{m \times n} \to \RR$，其矩阵梯度 $\nabla_{\mathbf{X}} f \in \RR^{m \times n}$ 按分量定义为 $\left(\nabla_{\mathbf{X}} f\right)_{ij} = \frac{\partial f}{\partial X_{ij}}$。与逐分量求偏导的繁琐展开相比，利用弗罗贝尼乌斯内积 $\left\langle \mathbf{A}, \mathbf{B} \right\rangle_{\mathrm{F}} = \tr\left(\mathbf{A}^{\mathsf{T}} \mathbf{B}\right)$，将一阶全微分改写为标准内积形态，便能一步直接读出矩阵梯度：

$$
\begin{aligned}
\mathrm{d}f &= \sum_{i,j} \frac{\partial f}{\partial X_{ij}} \dif X_{ij} \\
  &= \tr\left(\left(\nabla_{\mathbf{X}} f\right)^{\mathsf{T}} \dif \mathbf{X}\right) \\
  &= \left\langle \nabla_{\mathbf{X}} f, \mathrm{d}\mathbf{X} \right\rangle_{\mathrm{F}}.
\end{aligned}
$$ {#eq-la-mat-grad-def}

配合迹的线性性与循环不变性（@ref(prop-la-trace-cyclic)），这套方法常被称为“迹技巧（Trace Trick）”。

::: example {#ex-la-trace-trick title="利用迹技巧求矩阵最小二乘梯度"}
令 $R=AX-B$，目标是最小化 $f(X)=\lVert R\rVert_{\mathrm F}^2$。展开 $\tr(R^{\mathsf T}R)$ 的微分，两项互为转置，故迹相同。代入 $\dif R=A\,\dif X$ 得

$$
\begin{aligned}
\dif f&=2\tr(R^{\mathsf T}\dif R)\\
&=\tr((2A^{\mathsf T}R)^{\mathsf T}\dif X).
\end{aligned}
$$ {numbered=false}

由 @ref(eq-la-mat-grad-def) 读出 $\nabla_X f=2A^{\mathsf T}(AX-B)$。若 $A$ 把场景参数线性映到像素值，$A^{\mathsf T}$ 就把像素残差传回参数空间。对非线性的可微渲染器，在当前点用雅可比矩阵代替 $A$，反向传播的计算方式相同。
:::

在多元高斯极大似然估计、信息几何与半正定优化中，最核心的矩阵微分公式涉及逆矩阵与对数行列式[@petersen-matrix-cookbook]。

## 逆矩阵和行列式

::: proposition {#prop-ma-inv-det-diff title="逆矩阵微分公式与 Jacobi 行列式微分公式"}
设 $A$ 为实方阵。若 $A$ 可逆，则

$$
\dif(A^{-1})=-A^{-1}(\dif A)A^{-1}.
$$ {#eq-ma-diff-inv}

行列式的微分对所有方阵均有定义。下式中第二个等号要求 $A$ 可逆。

$$
\begin{aligned}
&\dif\det A\\
&=\tr((\adj A)\dif A)\\
&=\det(A)\tr(A^{-1}\dif A).
\end{aligned}
$$ {#eq-ma-jacobi}

若 $\det A>0$，则

$$
\dif\log\det A=\tr(A^{-1}\dif A).
$$ {#eq-ma-diff-logdet}

特别地，对可微的可逆矩阵曲线 $A(t)$，有 $(A^{-1})'=-A^{-1}A'A^{-1}$。取 $A(t)=Q+tM$，$Q$ 可逆时，在 $t=0$ 附近的一阶近似为

$$
\begin{aligned}
(Q+tM)^{-1}&=Q^{-1}-tQ^{-1}MQ^{-1}\\
&\quad+O(t^2).
\end{aligned}
$$ {numbered=false}

余项的阶数可由 $(I+tQ^{-1}M)^{-1}$ 的 Neumann 级数读出。
:::

::: proof
对恒等式 $\mathbf{A}\mathbf{A}^{-1} = \mathbf{I}$ 两端取微分得 $\left(\dif\mathbf{A}\right)\mathbf{A}^{-1} + \mathbf{A}\dif\left(\mathbf{A}^{-1}\right) = \mathbf{0}$，左乘 $\mathbf{A}^{-1}$ 即证@ref(eq-ma-diff-inv)（切勿调换乘法顺序）。对@ref(eq-ma-jacobi)，由行列式沿第 $i$ 行的拉普拉斯展开知 $\frac{\partial \det\left(\mathbf{A}\right)}{\partial a_{ij}} = C_{ij} = \left(\adj\left(\mathbf{A}\right)\right)_{ji}$，故 $\displaystyle \dif\det\left(\mathbf{A}\right) = \sum_{i,j} C_{ij}\dif a_{ij} = \tr\left(\adj\left(\mathbf{A}\right)\dif\mathbf{A}\right)$；可逆时由 $\adj\left(\mathbf{A}\right) = \det\left(\mathbf{A}\right)\mathbf{A}^{-1}$ 立得第二等式与对数行列式公式 @ref(eq-ma-diff-logdet)。
:::

::: proposition {#prop-la-logdet-diff title="对数行列式的梯度"}
若 $\det X>0$，则

$$
\nabla_X \log\det X=X^{-\mathsf T}.
$$ {#eq-la-logdet-diff}
:::

::: proof
在 @ref(eq-ma-diff-logdet) 中令 $\dif X=H$。比较 $\tr(X^{-1}H)$ 和 @ref(eq-ma-diff-grad) 的一次项，就有 $G^{\mathsf T}=X^{-1}$。
:::

::: example {#ex-mc-offdiag title="矩阵梯度中的转置"}
取 $X=\left[\begin{smallmatrix}2&1\\0&1\end{smallmatrix}\right]$，只改变左下角。行列式从 $2$ 变到 $2-t$，所以对数行列式的方向导数是 $-1/2$。逆矩阵的左下角为零，逆转置的左下角才是 $-1/2$。
:::

## 从微分到常用梯度 {#sec-mc-gradient-rules}

### 怎样检查一个分量

取单元素矩阵 $J^{ij}=e_i e_j^{\mathsf T}$。左乘它会把第 $j$ 行放在第 $i$ 行，其余行清零。因 $AJ^{ij}B$ 是 $A$ 的第 $i$ 列与 $B$ 的第 $j$ 行的外积，维数相容时有

$$
\begin{aligned}
\tr(AJ^{ij}B)&=(BA)_{ji},\\
x^{\mathsf T}AJ^{ij}Bx&=(A^{\mathsf T}x)_i(Bx)_j.
\end{aligned}
$$ {numbered=false}

例如对 $f(X)=\tr(AXB)$，令 $\dif X=J^{ij}$ 就得到偏导数 $(BA)_{ji}$。因此 @ref(tab-la-matrix-calculus) 中这一行要转置整个 $BA$。表中变量为实矩阵 $X$，其余字母均为常量，取迹的矩阵须为方阵 [@petersen-matrix-cookbook]。

::: table {#tab-la-matrix-calculus caption="迹、二次型与残差的梯度"}
| $f(X)$ | $\nabla_X f$ |
| --- | --- |
| $\tr X$ | $I$ |
| $\tr(AX)$ | $A^{\mathsf T}$ |
| $\tr(A^{\mathsf T}X)$ | $A$ |
| $\tr(AXB)$ | $(BA)^{\mathsf T}$ |
| $\tr(AX^{\mathsf T}B)$ | $BA$ |
| $\lVert X\rVert_{\mathrm F}^2$ | $2X$ |
| $\tr(X^2)$ | $2X^{\mathsf T}$ |
| $\tr(X^{\mathsf T}AX)$ | $(A+A^{\mathsf T})X$ |
| $\tr(XAX^{\mathsf T})$ | $X(A+A^{\mathsf T})$ |
| $\tr(X^{\mathsf T}AXB)$ | $AXB+A^{\mathsf T}XB^{\mathsf T}$ |
| $\lVert AX-B\rVert_{\mathrm F}^2$ | $2A^{\mathsf T}(AX-B)$ |
| $\lVert XA-B\rVert_{\mathrm F}^2$ | $2(XA-B)A^{\mathsf T}$ |
| $a^{\mathsf T}Xb$ | $ab^{\mathsf T}$ |
| $a^{\mathsf T}X^{\mathsf T}b$ | $ba^{\mathsf T}$ |
:::

例如 $f(X)=\tr(AXBX^{\mathsf T}C)$，循环换序得到 $\tr(X^{\mathsf T}(CA)XB)$。在表中把 $A$ 换成 $CA$，可得 $\nabla_X f=CAXB+(CA)^{\mathsf T}XB^{\mathsf T}$。

同一变量出现两次时，要分别计算两个位置的贡献。例如令 $u=Xb$、$v=Xc$，则 $f=b^{\mathsf T}X^{\mathsf T}DXc=u^{\mathsf T}Dv$。改变 $u$ 得到 $(\dif Xb)^{\mathsf T}Dv$，改变 $v$ 得到 $u^{\mathsf T}D(\dif Xc)$。合并得

$$
\nabla_X f=Dvb^{\mathsf T}+D^{\mathsf T}uc^{\mathsf T}.
$$ {numbered=false}

同理，记 $S=ab^{\mathsf T}+ba^{\mathsf T}$，则 $a^{\mathsf T}XX^{\mathsf T}b$ 的梯度是 $SX$，而 $a^{\mathsf T}X^{\mathsf T}Xb$ 的梯度是 $XS$。

::: example {#exa-mc-weighted-residual title="同一损失对两组变量求导"}
令 $r=x-As$，$W$ 为固定的实对称正定矩阵，$L=r^{\mathsf T}Wr$。固定 $x$，有 $\dif L=2r^{\mathsf T}W\,\dif r$。代入 $\dif r=-(\dif A)s-A\,\dif s$，按两个扰动分别整理得

$$
\begin{aligned}
\nabla_A L&=-2(Wr)s^{\mathsf T},\\
\nabla_s L&=-2A^{\mathsf T}Wr.
\end{aligned}
$$ {numbered=false}

前者与映射矩阵同形，后者与输入向量同形。同样的形状检查也适用于超弹性力学。设 $\Psi(F)$ 是单位参考体积的应变能，$F$ 是变形梯度。由 $\dif\Psi=\tr(P^{\mathsf T}\dif F)$ 可知，第一类 Piola–Kirchhoff 应力 $P=\nabla_F\Psi$。
:::

### 乘积、矩阵幂与迹

常量的微分为零，常数因子可提出微分号。对实参数求微分时，$\dif(X^{\mathrm H})=(\dif X)^{\mathrm H}$。普通矩阵乘法、逐元素乘法和克罗内克积都是双线性的，任取其中一种记为 $\star$，都有

$$
\dif(X\star Y)=(\dif X)\star Y+X\star(\dif Y).
$$ {numbered=false}

例如方阵的克罗内克积满足 $\tr(A\otimes X)=\tr(A)\tr(X)$。固定 $A$，梯度是 $\tr(A)I$。若两个因子都是 $X$，则梯度是 $2\tr(X)I$。

对三个因子的乘积 $XYZ$，依次把一个因子换成它的微分，另两个保持原位，再将三项相加。推广到正整数次幂，可得

$$
\dif(X^k)=\sum_{j=0}^{k-1}X^j(\dif X)X^{k-1-j}.
$$ {numbered=false}

取 $f(X)=\tr(AX^k)$。在迹内把每项的 $\dif X$ 循环移到最后，便有

$$
\nabla_X f=\sum_{j=0}^{k-1}(X^{k-1-j}AX^j)^{\mathsf T}.
$$ {numbered=false}

当 $A=I$ 时，各项相同，故 $\nabla_X\tr(X^k)=k(X^{k-1})^{\mathsf T}$。对实系数幂级数 $g$，若 $\lVert X\rVert$ 小于收敛半径（取次乘性范数），逐项求导得到 $\nabla_X\tr(g(X))=g'(X)^{\mathsf T}$。沿直线 $X=tA$ 取指数函数，就有

$$
\frac{\dif}{\dif t}\tr(e^{tA})=\tr(Ae^{tA}).
$$ {numbered=false}

### 行列式与逆矩阵的梯度

若 $U=U(X)$，则对 $g(U)$ 有 $\partial g/\partial X_{ij}=\tr((\nabla_U g)^{\mathsf T}\partial U/\partial X_{ij})$。取 $U=X^{-1}$，代入 @ref(eq-ma-diff-inv)，循环移动因子后得

$$
\nabla_X g=-P(\nabla_U g)P,\qquad P=X^{-\mathsf T}.
$$ {numbered=false}

@ref(tab-ma-mat-grads) 中凡出现 $P$ 都要求 $X$ 可逆。乘积 $AXB$ 中三个矩阵为同阶方阵，$k$ 为正整数。最后一行允许矩形 $X$，要求满列秩。

::: table {#tab-ma-mat-grads caption="行列式与逆矩阵的梯度"}
| $f(X)$ | $\nabla_X f$ |
| --- | --- |
| $\det X$ | $(\adj X)^{\mathsf T}$ |
| $\det(AXB)$ | $\det(AXB)P$ |
| $\det(X^k)$ | $k\det(X^k)P$ |
| $\log\lvert\det X\rvert$ | $P$ |
| $\tr(X^{-1})$ | $-P^2$ |
| $a^{\mathsf T}X^{-1}b$ | $-Pab^{\mathsf T}P$ |
| $\tr(AX^{-1}B)$ | $-P(BA)^{\mathsf T}P$ |
| $\log\det(X^{\mathsf T}X)$ | $2(X^+)^{\mathsf T}$ |
:::

第一行的余子式推导在奇异点仍然有效。令 $M=X^{\mathsf T}AX$、$K=\adj M$，把 $\dif M$ 的两项代入 $\tr(K\,\dif M)$，得到

$$
\nabla_X\det M=AXK+A^{\mathsf T}XK^{\mathsf T}.
$$ {numbered=false}

若 $A$ 对称且 $M$ 可逆，两项合为 $2\det(M)AXM^{-1}$。取 $A=I$，再除以 $\det M$，得到表中最后一行，因为 $X(X^{\mathsf T}X)^{-1}=(X^+)^{\mathsf T}$。

再设 $B,C$ 对称，$Q=X^{\mathsf T}CX$ 可逆，记 $L=Q^{-1}$、$N=X^{\mathsf T}BX$。对 $h=\tr(LN)$，用 $\dif L=-L(\dif Q)L$ 得

$$
\begin{aligned}
\dif h&=\tr(L\,\dif N)-\tr(LNL\,\dif Q),\\
\nabla_X h&=2BX L-2CX LNL.
\end{aligned}
$$ {numbered=false}

### 距离、单位方向与广义瑞利商

设 $r=x-a\ne0$，$u=r/\lVert r\rVert_2$。对 $\lVert r\rVert_2^2=r^{\mathsf T}r$ 求微分，再对商求导，得到

$$
\begin{aligned}
\nabla_x\lVert r\rVert_2&=u,\\
J_u(x)&=\frac{I-uu^{\mathsf T}}{\lVert r\rVert_2}.
\end{aligned}
$$ {#eq-ma-norm-jac}

沿 $u$ 扰动只改变距离，不改变单位方向，所以 $J_u u=0$。再取 $Bx\ne0$，令 $f(x)=\lVert Ax\rVert_2^2/\lVert Bx\rVert_2^2$。同样使用商法则可得

$$
\nabla f=\frac{2(A^{\mathsf T}Ax-f(x)B^{\mathsf T}Bx)}{\lVert Bx\rVert_2^2}.
$$ {numbered=false}

此处 $x^{\mathsf T}\nabla f=0$，与沿射线缩放 $x$ 不改变商值相符。

## 雅可比矩阵与向量的乘积

借助@ref(prop-la-vec-kron)，对矩阵线性映射 $\mathbf{Y} = \mathbf{A}\mathbf{X}\mathbf{B}$ 立得其向量化雅可比矩阵为 $\mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}$。在实际的大规模科学计算与深度学习框架（如自动微分系统）中，由于参数维数高达数百万乃至数千亿，显式存储完整雅可比或海森矩阵是不可能的；现代自动微分转而沿着计算图传播三种无矩阵算子：

- 雅可比–向量积（JVP）：计算 $\mathbf{J}\mathbf{v}$，对应前向模式自动微分（Forward-Mode AD），一次遍历求得输入沿方向 $\mathbf{v}$ 的输出方向导数，适合输入维数远小于输出维数的映射；
- 向量–雅可比积（VJP）：计算 $\mathbf{v}^{\mathsf{T}} \mathbf{J}$（即 $\mathbf{J}^{\mathsf{T}} \mathbf{v}$），对应反向模式自动微分（Reverse-Mode AD，亦即反向传播），一次反向遍历即求得标量损失对全部参数的梯度，适合输出维数极小的机器学习训练；
- 海森–向量积（HVP）：通过一次前向与一次反向复合自动微分直接计算 $\mathbf{H}\mathbf{v} = \nabla\left(\left(\nabla f\right)^{\mathsf{T}} \mathbf{v}\right)$，以与单次梯度相仿的开销驱动共轭梯度牛顿法等大规模二阶优化。

::: exercise {#ex-mc-area title="沿对角线扰动"}
在 @ref(ex-mc-offdiag) 中改动右下角，求方向导数。
:::

::: solution {fold="closed"}
行列式变为 $2(1+t)$，故方向导数为 $1$。这与 $X^{-\mathsf T}$ 的右下角一致。
:::
