---
id: ch-mc-gradients
title: "矩阵梯度与迹技巧"
---

# 矩阵梯度与迹技巧

现在让输入从一列数变成整张矩阵。设 $X,H$ 形状相同，把 $X$ 改成 $X+tH$，标量函数的一阶变化可写成

$$
f(X+tH)=f(X)+t\,\operatorname{tr}(G^{\mathsf T}H)+o(t).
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
设 $f\left(\mathbf{X}\right) = \left\lVert \mathbf{A}\mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2 = \tr\left(\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)\right)$。对两端取微分并利用 $\tr\left(\mathbf{M}^{\mathsf{T}}\right) = \tr\left(\mathbf{M}\right)$ 与循环不变性：

$$
\begin{aligned}
\mathrm{d}f &= \tr\left(\left(\mathrm{d}\mathbf{X}\right)^{\mathsf{T}} \mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)\right) + \tr\left(\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)^{\mathsf{T}} \mathbf{A} \dif \mathbf{X}\right) \\
           &= 2\tr\left(\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)^{\mathsf{T}} \mathbf{A} \dif \mathbf{X}\right) = \tr\left(\left[2 \mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)\right]^{\mathsf{T}} \dif \mathbf{X}\right).
\end{aligned}
$$ {numbered=false}

对照@ref(eq-la-mat-grad-def) 立即读出 $\nabla_{\mathbf{X}} f = 2 \mathbf{A}^{\mathsf{T}} \left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)$，整个推导无须任何分量指标。
:::

在多元高斯极大似然估计、信息几何与半正定优化中，最核心的矩阵微分公式涉及逆矩阵与对数行列式[@petersen-matrix-cookbook]。

## 逆矩阵和行列式

::: proposition {#prop-ma-inv-det-diff title="逆矩阵微分公式与 Jacobi 行列式微分公式"}
设实方阵 $\mathbf A$ 可逆。对数行列式一式还要求行列式为正。

$$
\dif\left(\mathbf{A}^{-1}\right)  = -\mathbf{A}^{-1}\left(\dif\mathbf{A}\right)\mathbf{A}^{-1},
$$ {#eq-ma-diff-inv}

$$
\dif\det\left(\mathbf{A}\right)  = \tr\left(\adj\left(\mathbf{A}\right)\dif\mathbf{A}\right) = \det\left(\mathbf{A}\right)\tr\left(\mathbf{A}^{-1}\dif\mathbf{A}\right),
$$ {#eq-ma-jacobi}

$$
\dif\log\det\left(\mathbf{A}\right)  = \tr\left(\mathbf{A}^{-1}\dif\mathbf{A}\right) \qquad \left(\det\left(\mathbf{A}\right) > 0\right).
$$ {#eq-ma-diff-logdet}

  特别地，对可微的矩阵函数 $\mathbf{A} = \mathbf{A}\left(t\right)$，则 $\frac{\mathrm{d} \mathbf{A}^{-1}}{\mathrm{d} t} = -\mathbf{A}^{-1}\frac{\mathrm{d} \mathbf{A}}{\mathrm{d} t}\mathbf{A}^{-1}$。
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

::: example {#ex-mc-offdiag title="漏写一个转置会怎样？"}
取 $X=\left[\begin{smallmatrix}2&1\\0&1\end{smallmatrix}\right]$，只改变左下角。行列式从 $2$ 变到 $2-t$，所以对数行列式的方向导数是 $-1/2$。逆矩阵的左下角为零，逆转置的左下角才是 $-1/2$。
:::

其余高频使用的矩阵梯度与矩阵微分公式整理于 @ref(tab-la-matrix-calculus) 以便速查。

::: table {#tab-la-matrix-calculus caption="常用矩阵梯度与矩阵微分速查表（参考[@petersen-matrix-cookbook]，除 $\\mathbf{X}, \\mathbf{Y}$ 外均为常量）"}
| **标量函数 $f\left(\mathbf{X}\right)$** | **矩阵梯度 $\nabla_{\mathbf{X}} f$** | **矩阵表达式** | **微分 $\mathrm{d}$** |
| --- | --- | --- | --- |
| $\tr\left(\mathbf{X}\right)$ | $\mathbf{I}$ | $\mathbf{X} + \mathbf{Y}$ | $\mathrm{d}\mathbf{X} + \mathrm{d}\mathbf{Y}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\right)$ | $\mathbf{A}^{\mathsf{T}}$ | $\mathbf{X}\mathbf{Y}$ | $\left(\mathrm{d}\mathbf{X}\right)\mathbf{Y} + \mathbf{X}\dif \mathbf{Y}$ |
| $\tr\left(\mathbf{A}^{\mathsf{T}} \mathbf{X}\right)$ | $\mathbf{A}$ | $\mathbf{X}^{\mathsf{T}}$ | $\left(\mathrm{d}\mathbf{X}\right)^{\mathsf{T}}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$ | $\mathbf{A}^{\mathsf{T}} \mathbf{B}^{\mathsf{T}}$ | $\mathbf{X}^{-1}$ | $-\mathbf{X}^{-1}\left(\mathrm{d}\mathbf{X}\right)\mathbf{X}^{-1}$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{X}\right) = \left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2$ | $2\mathbf{X}$ | $\tr\left(\mathbf{X}\right)$ | $\tr\left(\mathrm{d}\mathbf{X}\right)$ |
| $\tr\left(\mathbf{X}^2\right)$ | $2\mathbf{X}^{\mathsf{T}}$ | $\det\left(\mathbf{X}\right)$ | $\det\left(\mathbf{X}\right)\tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{A} \mathbf{X}\right)$ | $\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{X}$ | $\log\det\left(\mathbf{X}\right)$ | $\tr\left(\mathbf{X}^{-1}\dif \mathbf{X}\right)$ |
| $\tr\left(\mathbf{X} \mathbf{A} \mathbf{X}^{\mathsf{T}}\right)$ | $\mathbf{X}\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)$ | $\mathbf{X}^2$ | $\left(\mathrm{d}\mathbf{X}\right)\mathbf{X} + \mathbf{X}\dif \mathbf{X}$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}} \mathbf{A} \mathbf{X} \mathbf{B}\right)$ | $\mathbf{A}\mathbf{X}\mathbf{B} + \mathbf{A}^{\mathsf{T}} \mathbf{X} \mathbf{B}^{\mathsf{T}}$ | $\mathbf{X}^k$（$k \in \NN^+$） | $\displaystyle \sum_{i=0}^{k-1} \mathbf{X}^i \left(\mathrm{d}\mathbf{X}\right) \mathbf{X}^{k-1-i}$ |
| $\left\lVert \mathbf{A}\mathbf{X} - \mathbf{B} \right\rVert_{\mathrm{F}}^2$ | $2\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X} - \mathbf{B}\right)$ | $\det\left(\mathbf{X}\right)$（梯度） | $\adj\left(\mathbf{X}\right)^{\mathsf{T}} = \det\left(\mathbf{X}\right)\mathbf{X}^{-\mathsf{T}}$ |
| $\left\lVert \mathbf{X}\mathbf{A} - \mathbf{B} \right\rVert_{\mathrm{F}}^2$ | $2\left(\mathbf{X}\mathbf{A} - \mathbf{B}\right)\mathbf{A}^{\mathsf{T}}$ | $\log\det\left(\mathbf{X}\right)$（梯度） | $\mathbf{X}^{-\mathsf{T}}$ |
| $\tr\left(\mathbf{X}^{-1}\right)$ | $-\left(\mathbf{X}^{-2}\right)^{\mathsf{T}}$ | $\mathbf{A}\mathbf{X}\mathbf{B}$（向量化雅可比） | $\frac{\partial \vecop\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)}{\partial \vecop\left(\mathbf{X}\right)} = \mathbf{B}^{\mathsf{T}} \otimes \mathbf{A}$ |
:::

### 行列式与逆矩阵的梯度

结合@ref(eq-ma-diff-grad)与@ref(prop-ma-inv-det-diff)，可系统推导出涉及行列式与逆矩阵的梯度公式，汇总于@ref(tab-ma-mat-grads)。

::: table {#tab-ma-mat-grads caption="行列式与逆矩阵的梯度（$\\mathbf{A}, \\mathbf{B}, \\mathbf{C}$ 为维数相容常数矩阵，$\\mathbf{X}$ 无结构约束）"}
| **标量函数 $f\left(\mathbf{X}\right)$** | **矩阵梯度 $\nabla_{\mathbf{X}} f$** |
| --- | --- |
| $\det\left(\mathbf{X}\right)$ / $\det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$（方阵可逆） | $\det\left(\mathbf{X}\right)\mathbf{X}^{-\mathsf{T}}$ / $\det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)\mathbf{X}^{-\mathsf{T}}$ |
| $\log\left\lvert \det\left(\mathbf{X}\right) \right\rvert$（方阵可逆） | $\mathbf{X}^{-\mathsf{T}}$（无约束梯度） |
| $\log\det\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right)$（$\mathbf{X}$ 满列秩） | $2\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right)^{-1} = 2\left(\mathbf{X}^+\right)^{\mathsf{T}}$ |
| $\det\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)$（$\mathbf{A}$ 对称且 $\mathbf X^{\mathsf T}\mathbf A\mathbf X$ 可逆） | $2\det\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)\mathbf{A}\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)^{-1}$ |
| $\mathbf{a}^{\mathsf{T}}\mathbf{X}^{-1}\mathbf{b}$ | $-\mathbf{X}^{-\mathsf{T}}\mathbf{a}\mathbf{b}^{\mathsf{T}}\mathbf{X}^{-\mathsf{T}}$ |
| $\tr\left(\mathbf{A}\mathbf{X}^{-1}\mathbf{B}\right)$ | $-\left(\mathbf{X}^{-1}\mathbf{B}\mathbf{A}\mathbf{X}^{-1}\right)^{\mathsf{T}} = -\mathbf{X}^{-\mathsf{T}}\mathbf{A}^{\mathsf{T}}\mathbf{B}^{\mathsf{T}}\mathbf{X}^{-\mathsf{T}}$ |
| $\tr\left(\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1}\left(\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\right)\right)$（$\mathbf{B}, \mathbf{C}$ 对称且 $\mathbf X^{\mathsf T}\mathbf C\mathbf X$ 可逆） | $2\mathbf{B}\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1} - 2\mathbf{C}\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1}\left(\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\right)\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1}$ |
:::

若记 $\mathbf{W} \coloneqq \mathbf{A}^{-1}$，则对任意可微标量函数 $J\left(\mathbf{A}\right)$ 成立逆矩阵链式法则 $\frac{\partial J}{\partial \mathbf{A}} = -\mathbf{A}^{-\mathsf{T}}\frac{\partial J}{\partial \mathbf{W}}\mathbf{A}^{-\mathsf{T}}$；对一般标量复合函数 $g\left(\mathbf{U}\left(\mathbf{X}\right)\right)$，矩阵链式法则按分量写为 $\frac{\partial g}{\partial X_{ij}} = \tr\left(\left(\frac{\partial g}{\partial \mathbf{U}}\right)^{\mathsf{T}}\frac{\partial \mathbf{U}}{\partial X_{ij}}\right)$[@petersen-matrix-cookbook]。在向量范数与广义瑞利商求导中，常用以下两式（对 $\mathbf{x} \neq \mathbf{a}$ 与 $\mathbf{B}\mathbf{x} \neq \mathbf{0}$）：

$$
\begin{aligned}
\nabla_{\mathbf{x}}\left\lVert \mathbf{x} - \mathbf{a} \right\rVert_2 &= \frac{\mathbf{x} - \mathbf{a}}{\left\lVert \mathbf{x} - \mathbf{a} \right\rVert_2}, \\
\frac{\partial}{\partial \mathbf{x}}\left(\frac{\mathbf{x} - \mathbf{a}}{\left\lVert \mathbf{x} - \mathbf{a} \right\rVert_2}\right) &= \frac{1}{\left\lVert \mathbf{x} - \mathbf{a} \right\rVert_2}\left(\mathbf{I} - \frac{\left(\mathbf{x} - \mathbf{a}\right)\left(\mathbf{x} - \mathbf{a}\right)^{\mathsf{T}}}{\left\lVert \mathbf{x} - \mathbf{a} \right\rVert_2^2}\right),
\end{aligned}
$$ {#eq-ma-norm-jac}

$$
\nabla_{\mathbf{x}}\left(\frac{\left\lVert \mathbf{A}\mathbf{x} \right\rVert_2^2}{\left\lVert \mathbf{B}\mathbf{x} \right\rVert_2^2}\right)
  = 2\frac{\mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{x}}{\mathbf{x}^{\mathsf{T}}\mathbf{B}^{\mathsf{T}}\mathbf{B}\mathbf{x}}
    - 2\frac{\left(\mathbf{x}^{\mathsf{T}}\mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{x}\right)\mathbf{B}^{\mathsf{T}}\mathbf{B}\mathbf{x}}{\left(\mathbf{x}^{\mathsf{T}}\mathbf{B}^{\mathsf{T}}\mathbf{B}\mathbf{x}\right)^2}.
$$ {numbered=false}

## 大型雅可比矩阵如何参与运算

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
