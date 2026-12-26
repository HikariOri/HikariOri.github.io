---
id: ch-mc-structured
title: "结构化求导与矩阵函数的微分（选读）"
---

# 结构化求导与矩阵函数的微分（选读）

对称矩阵中改动一个非对角元，转置位置也要同时改变。先辨认允许的扰动，再求变化率。最后讨论输出本身也是矩阵时，为什么应把导数看成作用在扰动上的线性映射。

## 允许的扰动

### 结构化矩阵求导与复矩阵 Wirtinger 微积分 {#sec-ma-structured-complex-calc}

@ref(tab-ma-mat-grads) 中的全部公式均隐含一个关键前提：矩阵 $\mathbf{X}$ 的各元素相互独立（$\frac{\partial X_{kl}}{\partial X_{ij}} = \delta_{ik}\delta_{lj}$）。然而在实际统计与信号处理中，自变量常受对称性、对角性或 Toeplitz 等线性结构约束；此时直接套用无约束梯度会导致非对角元系数遗漏一半[@petersen-matrix-cookbook]。

记第 $\left(i, j\right)$ 单元素矩阵（Single-entry Matrix）为 $\mathbf{J}^{ij} \coloneqq \mathbf{e}_i \mathbf{e}_j^{\mathsf{T}}$（仅在 $\left(i, j\right)$ 位置为 $1$、其余全为 $0$），并定义结构化矩阵 $\mathbf{A}$ 对应的结构矩阵为 $\mathbf{S}^{ij} \coloneqq \frac{\partial \mathbf{A}}{\partial A_{ij}}$。若记 $\mathbf{G} \coloneqq \left.\frac{\partial f}{\partial \mathbf{A}}\right\rvert_{\text{无约束}}$，则由链式法则立得结构化导数通式：

$$
\frac{\mathrm{d} f}{\mathrm{d} A_{ij}} = \tr\left(\mathbf{G}^{\mathsf{T}}\mathbf{S}^{ij}\right).
$$ {#eq-ma-struct-deriv}

::: proposition {#prop-ma-struct-grad title="对称、对角与 Toeplitz 矩阵的独立参数偏导数"}
设 $f\left(\mathbf{X}\right)$ 为可微实值函数，$\mathbf{G} = \frac{\partial f}{\partial \mathbf{X}}$ 为将其各元素视作独立变量所得的无约束梯度。以下将每个独立参数的偏导数填入该参数出现的所有位置，记所得矩阵为 $\mathrm{d}f/\mathrm{d}\mathbf X$。

1. 若 $\mathbf{X}$ 为实对称矩阵（$\mathbf{X} = \mathbf{X}^{\mathsf{T}}$），记仅第 $i$ 行第 $j$ 列为 $1$、其余元素全为 $0$ 的矩阵为 $\mathbf{J}^{ij}$，则相应参数的扰动矩阵为 $\mathbf{S}^{ij} = \mathbf{J}^{ij} + \mathbf{J}^{ji} - \mathbf{J}^{ij}\mathbf{J}^{ij}$，从而

$$
\frac{\mathrm{d} f}{\mathrm{d} \mathbf{X}} = \mathbf{G} + \mathbf{G}^{\mathsf{T}} - \mathbf{G} \circ \mathbf{I}.
$$ {#eq-ma-sym-deriv}

特别地，以下对数公式要求行列式为正。对对称矩阵 $\mathbf{X}$ 有 $\frac{\mathrm{d} \tr\left(\mathbf{A}\mathbf{X}\right)}{\mathrm{d} \mathbf{X}} = \mathbf{A} + \mathbf{A}^{\mathsf{T}} - \mathbf{A} \circ \mathbf{I}$、$\frac{\mathrm{d} \log\det\left(\mathbf{X}\right)}{\mathrm{d} \mathbf{X}} = 2\mathbf{X}^{-1} - \mathbf{X}^{-1} \circ \mathbf{I}$。

2. 若 $\mathbf{X}$ 为对角矩阵，则 $\frac{\mathrm{d} f}{\mathrm{d} \mathbf{X}} = \mathbf{G} \circ \mathbf{I}$；若 $\mathbf{X}$ 为 Toeplitz 矩阵，则每条平行于主对角线的对角线上所有相同参数的导数之和沿该对角线累加，构成同阶 Toeplitz 梯度矩阵。
:::

::: proof
设 $E_{ij}$ 仅在位置 $\left(i,j\right)$ 取值 $1$，其余为零。改变一个非对角独立参数时，对称扰动方向为 $E_{ij}+E_{ji}$，故偏导数为 $G_{ij}+G_{ji}$。对角参数只贡献一次 $G_{ii}$，因此应减去重复的对角项。对角矩阵仅有对角参数。对 Toeplitz 矩阵，每个参数的方向矩阵恰为对应对角线的指示矩阵，与 $G$ 作 Frobenius 内积即得该对角线之和。
:::

需要注意，在对称矩阵驻点优化（例如高斯协方差极大似然 $\min_{\boldsymbol{\Sigma} \succ \mathbf{0}}\log\det\boldsymbol{\Sigma} + \tr\left(\mathbf{S}\boldsymbol{\Sigma}^{-1}\right)$）中，由于 $\mathbf{G} + \mathbf{G}^{\mathsf{T}} - \mathbf{G} \circ \mathbf{I} = \mathbf{0} \iff \mathbf{G} + \mathbf{G}^{\mathsf{T}} = \mathbf{0}$，当无约束梯度 $\mathbf{G}$ 本身已对称时，令 $\mathbf{G} = \mathbf{0}$ 与令对称结构导数为零给出完全相同的驻点；计算各独立参数的偏导数时采用 @ref(eq-ma-sym-deriv)。若在对称矩阵空间中采用 Frobenius 内积，梯度则为 $\left(G+G^{\mathsf T}\right)/2$。这是因为对称扰动 $H$ 与 $G$ 的反对称部分正交。

在通信、雷达、量子控制与复值神经网络中，还常需对复变量 $\mathbf{z} \in \CC^n$ 或复矩阵 $\mathbf{Z} \in \CC^{m \times n}$ 的实值目标函数 $f\left(\mathbf{Z}\right) \in \RR$ 求导。由于非常值实值函数不满足 Cauchy–Riemann 方程、并非复解析函数，经典复导数不存在，需采用 **Wirtinger 微积分**（广义复导数）[@petersen-matrix-cookbook]。将 $z = x + \mathrm{i}y$ 与其共轭 $z^* = x - \mathrm{i}y$ 视作形式独立变量，定义两个一阶偏导算子：

$$
\frac{\partial f}{\partial z} \coloneqq \frac{1}{2}\left(\frac{\partial f}{\partial x} - \mathrm{i}\frac{\partial f}{\partial y}\right), \qquad
  \frac{\partial f}{\partial z^*} \coloneqq \frac{1}{2}\left(\frac{\partial f}{\partial x} + \mathrm{i}\frac{\partial f}{\partial y}\right).
$$ {#eq-ma-wirtinger}

当 $f$ 全纯时，$\frac{\partial f}{\partial z^*} = 0$ 且 $\frac{\partial f}{\partial z}$ 退化为常规复导数。对一般非解析复合函数 $g\left(u\left(x\right)\right)$，链式法则为 $\frac{\partial g}{\partial x} = \frac{\partial g}{\partial u}\frac{\partial u}{\partial x} + \frac{\partial g}{\partial u^*}\frac{\partial u^*}{\partial x}$。考察实值函数 $f\left(\mathbf{Z}\right) \in \RR$ 的一阶全微分

$$
\dif f = 2\operatorname{Re}\tr\left(\left(\frac{\partial f}{\partial \mathbf{Z}^*}\right)^{\mathrm{H}} \dif\mathbf{Z}\right),
$$ {numbered=false}

由 Cauchy–Schwarz 不等式立知，$f$ 在复矩阵空间中的**最速上升方向**（Brandwood 复梯度）由共轭导数的两倍给出：

$$
\nabla_{\mathbf{Z}} f \coloneqq 2\frac{\partial f}{\partial \mathbf{Z}^*}
  = \frac{\partial f}{\partial \operatorname{Re}\mathbf{Z}} + \mathrm{i}\frac{\partial f}{\partial \operatorname{Im}\mathbf{Z}}.
$$ {#eq-ma-complex-grad}

例如对 $f\left(\mathbf{X}\right) = \left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2 = \tr\left(\mathbf{X}\mathbf{X}^{\mathrm{H}}\right)$，有 $\frac{\partial f}{\partial \mathbf{X}} = \mathbf{X}^*$、$\frac{\partial f}{\partial \mathbf{X}^*} = \mathbf{X}$，故复梯度为 $\nabla_{\mathbf{X}} \tr\left(\mathbf{X}\mathbf{X}^{\mathrm{H}}\right) = 2\mathbf{X}$；对复二次行列式 $h\left(\mathbf{X}\right) = \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)$（$\mathbf{X} \in \CC^{m \times n}$ 满列秩），直接对 $\mathbf{X}$ 与 $\mathbf{X}^*$ 分别求 Wirtinger 导数得

$$
\begin{aligned}
\frac{\partial \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)}{\partial \mathbf{X}} &= \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)\left(\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)^{-1}\mathbf{X}^{\mathrm{H}}\mathbf{A}\right)^{\mathsf{T}}, \\
\frac{\partial \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)}{\partial \mathbf{X}^*} &= \det\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)\mathbf{A}\mathbf{X}\left(\mathbf{X}^{\mathrm{H}}\mathbf{A}\mathbf{X}\right)^{-1}.
\end{aligned}
$$ {#eq-ma-complex-det-deriv}

此外，若需在仅支持实矩阵求逆的环境中计算复方阵 $\mathbf{A} + \mathrm{i}\mathbf{B}$（$\mathbf{A}, \mathbf{B} \in \RR^{n \times n}$）的逆，选取实参数 $t \in \RR$ 使 $\mathbf{E} \coloneqq \mathbf{A} + t\mathbf{B}$ 可逆并令 $\mathbf{F} \coloneqq \mathbf{B} - t\mathbf{A}$，则可借助实矩阵求逆精确给出

$$
\left(\mathbf{A} + \mathrm{i}\mathbf{B}\right)^{-1}
  = \left(\mathbf{E} + \mathbf{F}\mathbf{E}^{-1}\mathbf{F}\right)^{-1}\left(\mathbf{I} - t\mathbf{F}\mathbf{E}^{-1}\right)
    - \mathrm{i}\left(\mathbf{E} + \mathbf{F}\mathbf{E}^{-1}\mathbf{F}\right)^{-1}\left(t\mathbf{I} + \mathbf{F}\mathbf{E}^{-1}\right)
$$ {#eq-ma-complex-inv}

（当 $\mathbf{A}$ 本身可逆时取 $t = 0$，即退化为 $\left(\mathbf{A} + \mathbf{B}\mathbf{A}^{-1}\mathbf{B}\right)^{-1}\left(\mathbf{I} - \mathrm{i}\mathbf{B}\mathbf{A}^{-1}\right)$）[@petersen-matrix-cookbook]。

## 从标量梯度到线性算子

### Fréchet 导数与特征值、特征向量灵敏度

对于矩阵值映射 $F \colon \CC^{n \times n} \to \CC^{n \times n}$，由于矩阵乘法不交换，普通链式法则不再直接成立，必须通过线性算子定义 Fréchet 导数。

::: definition {#def-ma-frechet title="矩阵函数的 Fréchet 导数"}
若存在线性算子 $L_F\left(\mathbf{A}, \cdot\right) \colon \CC^{n \times n} \to \CC^{n \times n}$，使得对所有扰动矩阵 $\mathbf{E} \in \CC^{n \times n}$ 满足

$$
F\left(\mathbf{A} + \mathbf{E}\right) = F\left(\mathbf{A}\right) + L_F\left(\mathbf{A}, \mathbf{E}\right) + o\left(\left\lVert \mathbf{E} \right\rVert\right) \qquad \left(\mathbf{E} \to \mathbf{0}\right),
$$ {#eq-ma-frechet}

  则称 $L_F\left(\mathbf{A}, \mathbf{E}\right)$ 为 $F$ 在 $\mathbf{A}$ 处沿方向 $\mathbf{E}$ 的 Fréchet 导数（亦记作 $DF\left(\mathbf{A}\right)\left[\mathbf{E}\right]$）。
:::

例如对 $F\left(\mathbf{A}\right) = \mathbf{A}^2$，展开 $\left(\mathbf{A} + \mathbf{E}\right)^2 = \mathbf{A}^2 + \mathbf{A}\mathbf{E} + \mathbf{E}\mathbf{A} + \mathbf{E}^2$ 得 $L_{\mathbf{A}^2}\left(\mathbf{A}, \mathbf{E}\right) = \mathbf{A}\mathbf{E} + \mathbf{E}\mathbf{A}$（一般不等于 $2\mathbf{A}\mathbf{E}$）；一般 $k$ 次幂满足 $\displaystyle L_{\mathbf{A}^k}\left(\mathbf{A}, \mathbf{E}\right) = \sum_{j=0}^{k-1} \mathbf{A}^j \mathbf{E} \mathbf{A}^{k-1-j}$。对矩阵指数，其 Fréchet 导数具有优美的 Duhamel 积分公式与分块三角矩阵恒等式：

$$
L_{\exp}\left(\mathbf{A}, \mathbf{E}\right) = \int_{0}^{1} \mathrm{e}^{\left(1 - s\right)\mathbf{A}} \mathbf{E} \mathrm{e}^{s\mathbf{A}} \dif s, \qquad
    \exp\begin{bmatrix} \mathbf{A} & \mathbf{E} \\ \mathbf{0} & \mathbf{A} \end{bmatrix}
    = \begin{bmatrix} \mathrm{e}^{\mathbf{A}} & L_{\exp}\left(\mathbf{A}, \mathbf{E}\right) \\ \mathbf{0} & \mathrm{e}^{\mathbf{A}} \end{bmatrix}.
$$ {#eq-ma-frechet-exp}

仅当 $\mathbf{A}\mathbf{E} = \mathbf{E}\mathbf{A}$ 时，@ref(eq-ma-frechet-exp)才退化为 $\mathrm{e}^{\mathbf{A}}\mathbf{E}$。Fréchet 导数是矩阵自动微分、矩阵函数条件数分析与神经网络反向传播的基础。

最后考察参数化实对称矩阵族 $\mathbf{A}\left(t\right)$ 的谱灵敏度分析。

::: proposition {#prop-ma-eig-diff title="特征值与特征向量的一阶微分（Hellmann–Feynman 公式）"}
设 $\mathbf{A}\left(t\right) \in \RR^{n \times n}$ 为光滑实对称矩阵函数，其标准正交特征系为 $\mathbf{A}\left(t\right)\mathbf{v}_i\left(t\right) = \lambda_i\left(t\right)\mathbf{v}_i\left(t\right)$（$\mathbf{v}_i^{\mathsf{T}}\mathbf{v}_j = \delta_{ij}$）。若 $\lambda_i\left(t\right)$ 为单重特征值，则特征值与特征向量的一阶导数分别为

$$
\begin{aligned}
\frac{\mathrm{d} \lambda_i}{\mathrm{d} t} &= \mathbf{v}_i^{\mathsf{T}} \frac{\mathrm{d} \mathbf{A}}{\mathrm{d} t} \mathbf{v}_i, \\
\frac{\mathrm{d} \mathbf{v}_i}{\mathrm{d} t} &= \sum_{j \neq i} \frac{\mathbf{v}_j^{\mathsf{T}} \mathbf{A}'\left(t\right) \mathbf{v}_i}{\lambda_i - \lambda_j}\mathbf{v}_j \\
  &= \left(\lambda_i \mathbf{I} - \mathbf{A}\right)^+ \mathbf{A}'\left(t\right)\mathbf{v}_i.
\end{aligned}
$$ {#eq-ma-eig-diff}
:::

::: proof
对 $\mathbf{A}\mathbf{v}_i = \lambda_i\mathbf{v}_i$ 关于 $t$ 求导得 $\mathbf{A}'\mathbf{v}_i + \mathbf{A}\mathbf{v}_i' = \lambda_i'\mathbf{v}_i + \lambda_i\mathbf{v}_i'$。左乘 $\mathbf{v}_i^{\mathsf{T}}$，利用 $\mathbf{v}_i^{\mathsf{T}}\mathbf{A} = \lambda_i\mathbf{v}_i^{\mathsf{T}}$ 消去含 $\mathbf{v}_i'$ 的两项，并由 $\mathbf{v}_i^{\mathsf{T}}\mathbf{v}_i = 1$ 立得 $\lambda_i' = \mathbf{v}_i^{\mathsf{T}}\mathbf{A}'\mathbf{v}_i$。对 $j \neq i$，左乘 $\mathbf{v}_j^{\mathsf{T}}$ 得 $\mathbf{v}_j^{\mathsf{T}}\mathbf{A}'\mathbf{v}_i + \lambda_j\mathbf{v}_j^{\mathsf{T}}\mathbf{v}_i' = \lambda_i\mathbf{v}_j^{\mathsf{T}}\mathbf{v}_i'$，解出 $\mathbf{v}_j^{\mathsf{T}}\mathbf{v}_i' = \frac{\mathbf{v}_j^{\mathsf{T}}\mathbf{A}'\mathbf{v}_i}{\lambda_i - \lambda_j}$；又对 $\mathbf{v}_i^{\mathsf{T}}\mathbf{v}_i = 1$ 求导知 $\mathbf{v}_i^{\mathsf{T}}\mathbf{v}_i' = 0$，将 $\mathbf{v}_i'$ 在标准正交基 $\left\{\mathbf{v}_1, \dots, \mathbf{v}_n\right\}$ 下展开即证第二式；由于 $\displaystyle \left(\lambda_i\mathbf{I} - \mathbf{A}\right)^+ = \sum_{j \neq i}\left(\lambda_i - \lambda_j\right)^{-1}\mathbf{v}_j\mathbf{v}_j^{\mathsf{T}}$，遂等价于紧凑伪逆形式[@petersen-matrix-cookbook]。
:::

由 @ref(eq-ma-eig-diff) 可见，谱间隔越小，特征向量的一阶变化可能越大，实际变化还取决于扰动在相应方向上的分量。重特征值处不能直接套用此式。例如 $A\left(t\right)=\operatorname{diag}\left(t,-t\right)$ 的最大特征值为 $\left\lvert t\right\rvert$，在 $t=0$ 处不可微。

::: example {#ex-mc-square title="矩阵平方映射的微分"}
展开 $(X+tH)^2=X^2+t(XH+HX)+t^2H^2$。取 $X=\operatorname{diag}(1,2)$，令 $H$ 只有右上角为 $1$。此时 $XH=H$，$HX=2H$。导数作用在 $H$ 上得到 $3H$，直接写成 $2XH$ 就少了一项 $H$。
:::

::: exercise {#ex-mc-square-check title="可交换扰动下的方向导数"}
沿用上例，改取 $H=\operatorname{diag}(0,1)$，能否写成 $2XH$？
:::

::: solution {fold="closed"}
可以。两矩阵可交换，故 $XH+HX=2XH=\operatorname{diag}(0,4)$。
:::
