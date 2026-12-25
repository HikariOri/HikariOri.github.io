---
id: ch-ma-functions-calculus
title: "矩阵函数与矩阵微积分"
---

# 矩阵函数与矩阵微积分

将标量初等函数（指数、对数、平方根、三角函数）与微积分运算严格延拓至矩阵空间，是连通线性代数、微分方程、连续优化、概率统计与量子力学的核心桥梁。本章先建立矩阵函数的级数、若尔当与复积分三种等价定义，重点剖析矩阵指数、对数与平方根；随后系统发展基于迹与微分法的矩阵微积分、海森分析、非交换 Fréchet 导数以及特征值与特征向量的灵敏度求导[@horn-johnson-matrix; @petersen-matrix-cookbook]。

## 矩阵函数、矩阵指数与解析演算 {#sec-ma-matrix-functions}

### 矩阵多项式、幂级数与解析矩阵函数

对多项式 $\displaystyle f\left(z\right) = \sum_{j=0}^{k} a_j z^j$，自然定义矩阵多项式 $f\left(\mathbf{A}\right) \coloneqq a_0\mathbf{I} + a_1\mathbf{A} + \dots + a_k\mathbf{A}^k$。一般地，若标量函数 $f\left(z\right)$ 在收敛圆盘 $\left\lvert z - z_0 \right\rvert < R$ 内有幂级数展开 $\displaystyle f\left(z\right) = \sum_{k=0}^{\infty} a_k\left(z - z_0\right)^k$，则只要谱半径满足 $\rho\left(\mathbf{A} - z_0\mathbf{I}\right) < R$，矩阵幂级数 $\displaystyle f\left(\mathbf{A}\right) = \sum_{k=0}^{\infty} a_k\left(\mathbf{A} - z_0\mathbf{I}\right)^k$ 便绝对收敛。

当 $\mathbf{A}$ 可对角化为 $\mathbf{A} = \mathbf{P}\boldsymbol{\Lambda}\mathbf{P}^{-1}$ 时，任何在谱上良定义的矩阵函数均化简为对角元上的标量求值：

$$
f\left(\mathbf{A}\right) = \mathbf{P} f\left(\boldsymbol{\Lambda}\right)\mathbf{P}^{-1}, \qquad
  f\left(\boldsymbol{\Lambda}\right) = \diag\left(f\left(\lambda_1\right), \dots, f\left(\lambda_n\right)\right).
$$ {#eq-ma-func-diag}

若 $\mathbf{A} = \mathbf{P}\mathbf{J}\mathbf{P}^{-1}$ 含非平凡若尔当块 $\mathbf{J}_m\left(\lambda\right)$，且 $f$ 在每个特征值 $\lambda$ 处至少具有 $m - 1$ 阶导数，则矩阵函数在每个若尔当块上按泰勒展开定义为上三角 Toeplitz 矩阵：

$$
f\left(\mathbf{J}_m\left(\lambda\right)\right) = \begin{bmatrix}
    f\left(\lambda\right) & f'\left(\lambda\right) & \frac{f''\left(\lambda\right)}{2!} & \cdots & \frac{f^{\left(m-1\right)}\left(\lambda\right)}{\left(m-1\right)!} \\
    0 & f\left(\lambda\right) & f'\left(\lambda\right) & \cdots & \frac{f^{\left(m-2\right)}\left(\lambda\right)}{\left(m-2\right)!} \\
    \vdots & \vdots & \ddots & \ddots & \vdots \\
    0 & 0 & \cdots & f\left(\lambda\right) & f'\left(\lambda\right) \\
    0 & 0 & \cdots & 0 & f\left(\lambda\right)
  \end{bmatrix}.
$$ {#eq-ma-func-jordan}

必须时刻牢记：数学意义上的矩阵函数 $f\left(\mathbf{A}\right)$ 绝非对矩阵每个元素逐一施用标量函数（例如数值计算库中的 `np.exp(A)` 是逐元素指数，而 `scipy.linalg.expm(A)` 才是矩阵指数 $\mathrm{e}^{\mathbf{A}}$）。

复分析视角下，可借助预解式（Resolvent）$R\left(z; \mathbf{A}\right) \coloneqq \left(z\mathbf{I} - \mathbf{A}\right)^{-1}$（$z \notin \sigma\left(\mathbf{A}\right)$）建立高度统一的全纯函数演算（Holomorphic Functional Calculus）：若 $f$ 在包含 $\sigma\left(\mathbf{A}\right)$ 的开区域内解析，$\Gamma$ 为该区域内正向环绕 $\sigma\left(\mathbf{A}\right)$ 全部特征值的简单闭围道，则

$$
f\left(\mathbf{A}\right) = \frac{1}{2\pi\mathrm{i}} \oint_{\Gamma} f\left(z\right)\left(z\mathbf{I} - \mathbf{A}\right)^{-1} \dif z.
$$ {#eq-ma-cauchy-func}

对若尔当块 $\mathbf{J}_m\left(\lambda\right)$，预解式在 $z = \lambda$ 处具有 $m$ 阶极点，逐项应用 Cauchy 积分公式即可精确还原@ref(eq-ma-func-jordan)。由若尔当表示@ref(eq-ma-func-jordan)的对角元立得谱映射定理（Spectral Mapping Theorem）：对任意适当定义的矩阵函数 $f$，恒有

$$
\sigma\left(f\left(\mathbf{A}\right)\right) = f\left(\sigma\left(\mathbf{A}\right)\right) = \left\{f\left(\lambda\right) \mid \lambda \in \sigma\left(\mathbf{A}\right)\right\}.
$$ {#eq-ma-spec-map}

特别地，$\sigma\left(\mathbf{A}^k\right) = \left\{\lambda^k \mid \lambda \in \sigma\left(\mathbf{A}\right)\right\}$ 且 $\sigma\left(\mathrm{e}^{\mathbf{A}}\right) = \left\{\mathrm{e}^{\lambda} \mid \lambda \in \sigma\left(\mathbf{A}\right)\right\}$。此外，幂级数定义直接导出解析矩阵函数的乘积交换律与特殊代数矩阵的闭式展开[@petersen-matrix-cookbook]。

::: proposition {#prop-ma-func-commute title="解析矩阵函数交换律与特殊矩阵闭式函数"}
设标量函数 $\displaystyle f\left(z\right) = \sum_{n=0}^{\infty} c_n z^n$ 在包含相关谱的圆盘内绝对收敛，则：

1. （乘积交换恒等式）对任意维数相容矩阵 $\mathbf{A} \in \CC^{m \times n}$、$\mathbf{B} \in \CC^{n \times m}$，成立

$$
f\left(\mathbf{A}\mathbf{B}\right)\mathbf{A} = \mathbf{A}\,f\left(\mathbf{B}\mathbf{A}\right).
$$ {#eq-ma-func-commute}

2. （特殊代数矩阵的仿射闭式展开）对任意标量 $s, t \in \CC$，在 $f$ 解析的域内分别成立：

$$
\begin{aligned}
\mathbf{A}^2 = \mathbf{A}\;\text{（幂等矩阵）} &\implies f\left(s\mathbf{I} + t\mathbf{A}\right) = \left(\mathbf{I} - \mathbf{A}\right)f\left(s\right) + \mathbf{A}\,f\left(s + t\right), \\
\mathbf{A}^2 = \mathbf{0}\;\text{（二阶幂零矩阵）} &\implies f\left(s\mathbf{I} + t\mathbf{A}\right) = f\left(s\right)\mathbf{I} + t f'\left(s\right)\mathbf{A}, \\
\mathbf{A}^2 = \mathbf{I}\;\text{（对合矩阵）} &\implies f\left(s\mathbf{I} + t\mathbf{A}\right) = \frac{1}{2}\left(\mathbf{I} + \mathbf{A}\right)f\left(s + t\right) + \frac{1}{2}\left(\mathbf{I} - \mathbf{A}\right)f\left(s - t\right).
\end{aligned}
$$ {#eq-ma-func-special}
:::

::: proof
对@ref(eq-ma-func-commute)，逐项结合乘法结合律即得 $\displaystyle f\left(\mathbf{A}\mathbf{B}\right)\mathbf{A} = \sum_{n=0}^{\infty} c_n \left(\mathbf{A}\mathbf{B}\right)^n \mathbf{A} = \sum_{n=0}^{\infty} c_n \mathbf{A}\left(\mathbf{B}\mathbf{A}\right)^n = \mathbf{A}\,f\left(\mathbf{B}\mathbf{A}\right)$。对@ref(eq-ma-func-special)，在 $s$ 处展开泰勒级数 $\displaystyle f\left(s\mathbf{I} + t\mathbf{A}\right) = \sum_{k=0}^{\infty}\frac{f^{\left(k\right)}\left(s\right)}{k!}t^k\mathbf{A}^k$：幂等情形对一切 $k \geq 1$ 有 $\mathbf{A}^k = \mathbf{A}$；二阶幂零情形 $k \geq 2$ 项全为零；对合情形按奇偶次幂拆分并利用 $\frac{1}{2}\left(f\left(s+t\right)\pm f\left(s-t\right)\right)$ 合并即证。
:::

### 矩阵指数、矩阵对数与矩阵平方根

矩阵指数（Matrix Exponential）是所有矩阵函数中最为核心的一个，对任意有限维方阵 $\mathbf{A} \in \CC^{n \times n}$ 均由处处绝对收敛的幂级数定义：

$$
\mathrm{e}^{\mathbf{A}} = \exp\left(\mathbf{A}\right) \coloneqq \sum_{k=0}^{\infty} \frac{\mathbf{A}^k}{k!}.
$$ {#eq-ma-expm}

::: proposition {#prop-ma-expm title="矩阵指数的基本性质与线性微分方程解"}
设 $\mathbf{A}, \mathbf{B} \in \CC^{n \times n}$，则：

1. $\mathrm{e}^{\mathbf{0}} = \mathbf{I}$，$\left(\mathrm{e}^{\mathbf{A}}\right)^{-1} = \mathrm{e}^{-\mathbf{A}}$，且相似变换满足 $\mathrm{e}^{\mathbf{P}\mathbf{A}\mathbf{P}^{-1}} = \mathbf{P}\mathrm{e}^{\mathbf{A}}\mathbf{P}^{-1}$；

2. 行列式–迹恒等式：$\det\left(\mathrm{e}^{\mathbf{A}}\right) = \mathrm{e}^{\tr\left(\mathbf{A}\right)}$；

3. 若 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$，则 $\mathrm{e}^{\mathbf{A} + \mathbf{B}} = \mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}}$（一般非交换情形该等式不成立）；

4. 微分性质：$\frac{\mathrm{d} }{\mathrm{d} t}\mathrm{e}^{\mathbf{A}t} = \mathbf{A}\mathrm{e}^{\mathbf{A}t} = \mathrm{e}^{\mathbf{A}t}\mathbf{A}$，故齐次线性常微分方程组 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}$（$\mathbf{x}\left(0\right) = \mathbf{x}_0$）的唯一解为 $\mathbf{x}\left(t\right) = \mathrm{e}^{\mathbf{A}t}\mathbf{x}_0$，非齐次系统 $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u}\left(t\right)$ 的常数变易解为

$$
\mathbf{x}\left(t\right) = \mathrm{e}^{\mathbf{A}t}\mathbf{x}_0 + \int_{0}^{t} \mathrm{e}^{\mathbf{A}\left(t - s\right)}\mathbf{B}\mathbf{u}\left(s\right)\dif s.
$$ {numbered=false}
:::

::: proof
由 Schur 分解 $\mathbf{A} = \mathbf{U}\mathbf{T}\mathbf{U}^{\mathrm{H}}$ 知 $\mathrm{e}^{\mathbf{A}} = \mathbf{U}\mathrm{e}^{\mathbf{T}}\mathbf{U}^{\mathrm{H}}$，而上三角矩阵 $\mathrm{e}^{\mathbf{T}}$ 的对角元为 $\mathrm{e}^{\lambda_i}$，故 $\displaystyle \det\left(\mathrm{e}^{\mathbf{A}}\right) = \prod_{i=1}^{n} \mathrm{e}^{\lambda_i} = \mathrm{e}^{\sum_{i=1}^{n}\lambda_i} = \mathrm{e}^{\tr\left(\mathbf{A}\right)}$。当 $\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$ 时，Cauchy 乘积与二项式展开给出

$$
\begin{aligned}
\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}} &= \sum_{n=0}^{\infty} \sum_{j=0}^{n} \frac{\mathbf{A}^j}{j!}\frac{\mathbf{B}^{n-j}}{\left(n-j\right)!} \\
  &= \sum_{n=0}^{\infty} \frac{\left(\mathbf{A} + \mathbf{B}\right)^n}{n!} \\
  &= \mathrm{e}^{\mathbf{A} + \mathbf{B}};
\end{aligned}
$$ {numbered=false}

  取 $\mathbf{B} = -\mathbf{A}$ 立得 $\left(\mathrm{e}^{\mathbf{A}}\right)^{-1} = \mathrm{e}^{-\mathbf{A}}$。逐项求导级数即证微分性质与 ODE 解公式。
:::

::: example {#exa-ma-exp-rot title="反对称矩阵的指数生成连续旋转"}
设二维反对称矩阵 $\mathbf{A} = \left[\begin{smallmatrix} 0 & -\omega \\ \omega & 0 \end{smallmatrix}\right]$，注意到 $\mathbf{A}^2 = -\omega^2\mathbf{I}$。将矩阵指数级数按偶数次幂与奇数次幂分组求和：

$$
\mathrm{e}^{\mathbf{A}t}
    = \left(\sum_{k=0}^{\infty}\frac{\left(-1\right)^k \left(\omega t\right)^{2k}}{\left(2k\right)!}\right)\mathbf{I}
      + \left(\sum_{k=0}^{\infty}\frac{\left(-1\right)^k \left(\omega t\right)^{2k+1}}{\left(2k+1\right)!}\right)\frac{\mathbf{A}}{\omega}
    = \begin{bmatrix} \cos\omega t & -\sin\omega t \\ \sin\omega t & \cos\omega t \end{bmatrix}.
$$ {numbered=false}

  这直观展示了李代数 $\mathfrak{so}\left(2\right)$ 经指数映射生成旋转李群 $\mathrm{SO}\left(2\right)$ 的机制。一般地，对于非交换的 $\mathbf{A} = \left[\begin{smallmatrix} 0 & 1 \\ 0 & 0 \end{smallmatrix}\right]$ 与 $\mathbf{B} = \left[\begin{smallmatrix} 0 & 0 \\ 1 & 0 \end{smallmatrix}\right]$，有 $\mathrm{e}^{\mathbf{A}}\mathrm{e}^{\mathbf{B}} = \left[\begin{smallmatrix} 2 & 1 \\ 1 & 1 \end{smallmatrix}\right]$，但 $\mathrm{e}^{\mathbf{A} + \mathbf{B}} = \left[\begin{smallmatrix} \cosh 1 & \sinh 1 \\ \sinh 1 & \cosh 1 \end{smallmatrix}\right]$，二者截然不同。
:::

若 $\mathrm{e}^{\mathbf{X}} = \mathbf{A}$，则称 $\mathbf{X}$ 为 $\mathbf{A}$ 的一个矩阵对数（Matrix Logarithm）。任意复可逆矩阵均存在无穷多个矩阵对数（因对数分支多值性），但实可逆矩阵未必存在实矩阵对数。若 $\mathbf{A}$ 在非正实轴 $\left(-\infty, 0\right]$ 上无特征值，则存在唯一特征值虚部均落于 $\left(-\pi, \pi\right)$ 内的主矩阵对数（Principal Matrix Logarithm）。特别地，当 $\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$ 为埃尔米特正定矩阵时，存在唯一的埃尔米特矩阵对数

$$
\log\mathbf{A} = \mathbf{U}\diag\left(\log\lambda_1, \dots, \log\lambda_n\right)\mathbf{U}^{\mathrm{H}};
$$ {numbered=false}

当 $\rho\left(\mathbf{X}\right) < 1$ 时，对数可展开为收敛的 Mercator 级数 $\displaystyle \log\left(\mathbf{I} + \mathbf{X}\right) = \sum_{k=1}^{\infty} \frac{\left(-1\right)^{k+1}}{k}\mathbf{X}^k$。

::: proposition {#prop-ma-sqrt title="半正定矩阵的唯一平方根与白化变换"}
对任意埃尔米特半正定矩阵 $\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}} \succeq \mathbf{0}$，存在唯一的埃尔米特半正定矩阵 $\mathbf{B} \succeq \mathbf{0}$ 满足 $\mathbf{B}^2 = \mathbf{A}$，记作

$$
\mathbf{A}^{1/2} = \mathbf{U}\boldsymbol{\Lambda}^{1/2}\mathbf{U}^{\mathrm{H}}.
$$ {#eq-ma-sqrt}

  当 $\mathbf{A} \succ \mathbf{0}$ 时，其逆平方根 $\mathbf{A}^{-1/2} = \mathbf{U}\boldsymbol{\Lambda}^{-1/2}\mathbf{U}^{\mathrm{H}}$ 亦唯一正定。若随机向量 $\mathbf{X}$ 的均值为 $\boldsymbol{\mu}$、协方差矩阵为 $\boldsymbol{\Sigma} \succ \mathbf{0}$，则白化变换（Whitening Transformation）$\mathbf{Z} \coloneqq \boldsymbol{\Sigma}^{-1/2}\left(\mathbf{X} - \boldsymbol{\mu}\right)$ 满足 $\operatorname{Cov}\left(\mathbf{Z}, \mathbf{Z}\right) = \mathbf{I}$。
:::

::: proof
存在性由@ref(eq-ma-sqrt)直接验证。下证唯一性：设 $\mathbf{B} \succeq \mathbf{0}$ 且 $\mathbf{B}^2 = \mathbf{A}$，则 $\mathbf{B}$ 的特征值非负且平方为 $\mathbf{A}$ 的特征值。由于对任意 $\mathbf{B}$ 的特征向量 $\mathbf{v}$（$\mathbf{B}\mathbf{v} = \mu\mathbf{v}$，$\mu \geq 0$）必有 $\mathbf{A}\mathbf{v} = \mu^2\mathbf{v}$，故 $\mathbf{B}$ 在 $\mathbf{A}$ 的每个特征空间 $E_{\lambda}\left(\mathbf{A}\right)$ 上只能作为标量倍 $\sqrt{\lambda}\mathbf{I}$ 作用，从而 $\mathbf{B}$ 被 $\mathbf{A}$ 唯一确定。
:::

实际数值计算矩阵函数时，应依据矩阵规模与结构选取稳定算法，总结于@ref(tab-ma-matfunc-algo)。特别对于大型稀疏矩阵，若只需计算向量作用 $\mathrm{e}^{\mathbf{A}}\mathbf{v}$，绝不应显式构造稠密矩阵 $\mathrm{e}^{\mathbf{A}}$，而应采用 Krylov 子空间投影逼近[@golub-vanloan]。

::: table {#tab-ma-matfunc-algo caption="常用矩阵函数的标准数值算法与典型应用"}
| **矩阵函数** | **主流数值计算方法** | **典型应用领域** |
| --- | --- | --- |
| $\mathbf{A}^k$ | 二进制快速幂、Schur 或特征分解 | 离散动力系统、马尔可夫链 |
| $\mathrm{e}^{\mathbf{A}}$ | 缩放平方（Scaling and Squaring）与 Padé 逼近 | 线性 ODE、控制理论、量子演化 |
| $\log\mathbf{A}$ | Schur–Parlett 法、逆缩放平方 | SPD 矩阵流形几何、李群辨识 |
| $\mathbf{A}^{1/2},\; \mathbf{A}^{-1/2}$ | 谱分解（埃尔米特）、Schur 法、牛顿迭代 | 极分解、统计白化、预条件 |
| $f\left(\mathbf{A}\right)\mathbf{v}$ | Arnoldi / Lanczos Krylov 子空间投影 | 大规模稀疏 PDE 与图扩散 |
:::

对于非正规稳定矩阵（所有特征值实部为负），矩阵指数范数 $\left\lVert \mathrm{e}^{t\mathbf{A}} \right\rVert_2$ 在最终指数衰减之前仍可能经历显著的瞬态放大，这一非正规瞬态增长现象由@ref(fig-ma-exp-transient)清晰揭示。

![正规矩阵与非正规稳定矩阵的指数范数 ‖ e^tA rVert_2 瞬态增长对比](../assets/figures/ma_matrix_exp_transient.png) {#fig-ma-exp-transient caption="正规矩阵与非正规稳定矩阵的指数范数 ‖ e^tA rVert_2 瞬态增长对比"}

## 矩阵微分、梯度、海森矩阵与 Fréchet 导数 {#sec-ma-matrix-calculus}

### 矩阵微分法、迹技巧与常用求导公式

矩阵微积分研究标量、向量与矩阵函数对自变量的导数结构（标量对向量为梯度，向量对向量为雅可比矩阵，标量对矩阵为同形状的矩阵梯度，二阶导数为海森矩阵）。本节默认在实矩阵空间上采用 Frobenius 内积 $\left\langle \mathbf{G}, \mathbf{H} \right\rangle_{\mathrm{F}} = \tr\left(\mathbf{G}^{\mathsf{T}}\mathbf{H}\right)$ 定义矩阵梯度 $\nabla_{\mathbf{X}} f$。

在矩阵求导中，逐分量计算 $\frac{\partial f}{\partial x_{ij}}$ 往往繁琐且极易出错；最优雅高效的方法是微分法（Differential Method）[@petersen-matrix-cookbook]。它利用四条基本微分法则：

$$
\dif\left(\mathbf{A} + \mathbf{B}\right) = \dif\mathbf{A} + \dif\mathbf{B}, \qquad
  \dif\left(\mathbf{A}\mathbf{B}\right) = \left(\dif\mathbf{A}\right)\mathbf{B} + \mathbf{A}\left(\dif\mathbf{B}\right), \qquad
  \dif\left(\mathbf{A}^{\mathsf{T}}\right) = \left(\dif\mathbf{A}\right)^{\mathsf{T}}, \qquad
  \dif\tr\left(\mathbf{A}\right) = \tr\left(\dif\mathbf{A}\right),
$$ {numbered=false}

配合迹的循环不变性，将实值标量函数 $f\left(\mathbf{X}\right)$ 的一阶微分整理为标准形式

$$
\dif f = \tr\left(\left(\nabla_{\mathbf{X}} f\right)^{\mathsf{T}} \dif\mathbf{X}\right),
$$ {#eq-ma-diff-grad}

即可直接读出矩阵梯度 $\nabla_{\mathbf{X}} f$。

::: proposition {#prop-ma-inv-det-diff title="逆矩阵微分公式与 Jacobi 行列式微分公式"}
设实方阵 $\mathbf{A}$ 非奇异（或在参数 $t$ 上可微），则成立：

$$
\dif\left(\mathbf{A}^{-1}\right)  = -\mathbf{A}^{-1}\left(\dif\mathbf{A}\right)\mathbf{A}^{-1},
$$ {#eq-ma-diff-inv}

$$
\dif\det\left(\mathbf{A}\right)  = \tr\left(\adj\left(\mathbf{A}\right)\dif\mathbf{A}\right) = \det\left(\mathbf{A}\right)\tr\left(\mathbf{A}^{-1}\dif\mathbf{A}\right),
$$ {#eq-ma-jacobi}

$$
\dif\log\det\left(\mathbf{A}\right)  = \tr\left(\mathbf{A}^{-1}\dif\mathbf{A}\right) \qquad \left(\det\left(\mathbf{A}\right) > 0\right).
$$ {#eq-ma-diff-logdet}

  特别地，若 $\mathbf{A} = \mathbf{A}\left(t\right)$，则 $\frac{\mathrm{d} \mathbf{A}^{-1}}{\mathrm{d} t} = -\mathbf{A}^{-1}\frac{\mathrm{d} \mathbf{A}}{\mathrm{d} t}\mathbf{A}^{-1}$。
:::

::: proof
对恒等式 $\mathbf{A}\mathbf{A}^{-1} = \mathbf{I}$ 两端取微分得 $\left(\dif\mathbf{A}\right)\mathbf{A}^{-1} + \mathbf{A}\dif\left(\mathbf{A}^{-1}\right) = \mathbf{0}$，左乘 $\mathbf{A}^{-1}$ 即证@ref(eq-ma-diff-inv)（切勿调换乘法顺序）。对@ref(eq-ma-jacobi)，由行列式沿第 $i$ 行的拉普拉斯展开知 $\frac{\partial \det\left(\mathbf{A}\right)}{\partial a_{ij}} = C_{ij} = \left(\adj\left(\mathbf{A}\right)\right)_{ji}$，故 $\displaystyle \dif\det\left(\mathbf{A}\right) = \sum_{i,j} C_{ij}\dif a_{ij} = \tr\left(\adj\left(\mathbf{A}\right)\dif\mathbf{A}\right)$；可逆时由 $\adj\left(\mathbf{A}\right) = \det\left(\mathbf{A}\right)\mathbf{A}^{-1}$ 立得第二等式与对数行列式公@ref(eq-ma-diff-logdet)。
:::

结合@ref(eq-ma-diff-grad)与@ref(prop-ma-inv-det-diff)，可系统推导出优化与统计中最常用的矩阵梯度公式，汇总于@ref(tab-ma-mat-grads)。

::: table {#tab-ma-mat-grads caption="实矩阵空间上常用标量函数的矩阵梯度速查表（$\\mathbf{A}, \\mathbf{B}, \\mathbf{C}$ 为维数相容常数矩阵，$\\mathbf{X}$ 无结构约束）"}
| **标量函数 $f\left(\mathbf{X}\right)$** | **矩阵梯度 $\nabla_{\mathbf{X}} f$** |
| --- | --- |
| $\tr\left(\mathbf{X}\right)$ | $\mathbf{I}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$ / $\tr\left(\mathbf{A}\mathbf{X}^{\mathsf{T}}\mathbf{B}\right)$ | $\mathbf{A}^{\mathsf{T}}\mathbf{B}^{\mathsf{T}}$ / $\mathbf{B}\mathbf{A}$ |
| $\mathbf{a}^{\mathsf{T}}\mathbf{X}\mathbf{b}$ / $\mathbf{a}^{\mathsf{T}}\mathbf{X}^{\mathsf{T}}\mathbf{b}$ | $\mathbf{a}\mathbf{b}^{\mathsf{T}}$ / $\mathbf{b}\mathbf{a}^{\mathsf{T}}$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right) = \left\lVert \mathbf{X} \right\rVert_{\mathrm{F}}^2$ | $2\mathbf{X}$ |
| $\tr\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)$ | $\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{X}$ |
| $\tr\left(\mathbf{A}\mathbf{X}\mathbf{B}\mathbf{X}^{\mathsf{T}}\mathbf{C}\right)$ | $\mathbf{A}^{\mathsf{T}}\mathbf{C}^{\mathsf{T}}\mathbf{X}\mathbf{B}^{\mathsf{T}} + \mathbf{C}\mathbf{A}\mathbf{X}\mathbf{B}$ |
| $\left\lVert \mathbf{A}\mathbf{X}\mathbf{B} - \mathbf{C} \right\rVert_{\mathrm{F}}^2$ | $2\mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{X}\mathbf{B} - \mathbf{C}\right)\mathbf{B}^{\mathsf{T}}$ |
| $\tr\left(F\left(\mathbf{X}\right)\right)$（$F$ 解析，标量导数 $F'$） | $F'\left(\mathbf{X}\right)^{\mathsf{T}}$（如 $\tr\left(\mathbf{X}^k\right) \mapsto k\left(\mathbf{X}^{k-1}\right)^{\mathsf{T}}$） |
| $\det\left(\mathbf{X}\right)$ / $\det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)$（方阵可逆） | $\det\left(\mathbf{X}\right)\mathbf{X}^{-\mathsf{T}}$ / $\det\left(\mathbf{A}\mathbf{X}\mathbf{B}\right)\mathbf{X}^{-\mathsf{T}}$ |
| $\log\left\lvert \det\left(\mathbf{X}\right) \right\rvert$（方阵可逆） | $\mathbf{X}^{-\mathsf{T}}$（无约束梯度） |
| $\log\det\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right)$（$\mathbf{X}$ 满列秩） | $2\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{X}\right)^{-1} = 2\left(\mathbf{X}^+\right)^{\mathsf{T}}$ |
| $\det\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)$（$\mathbf{A}$ 对称，非方阵满列秩） | $2\det\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)\mathbf{A}\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{A}\mathbf{X}\right)^{-1}$ |
| $\mathbf{a}^{\mathsf{T}}\mathbf{X}^{-1}\mathbf{b}$ | $-\mathbf{X}^{-\mathsf{T}}\mathbf{a}\mathbf{b}^{\mathsf{T}}\mathbf{X}^{-\mathsf{T}}$ |
| $\tr\left(\mathbf{A}\mathbf{X}^{-1}\mathbf{B}\right)$ | $-\left(\mathbf{X}^{-1}\mathbf{B}\mathbf{A}\mathbf{X}^{-1}\right)^{\mathsf{T}} = -\mathbf{X}^{-\mathsf{T}}\mathbf{A}^{\mathsf{T}}\mathbf{B}^{\mathsf{T}}\mathbf{X}^{-\mathsf{T}}$ |
| $\tr\left(\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1}\left(\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\right)\right)$（$\mathbf{B}, \mathbf{C}$ 对称） | $2\mathbf{B}\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1} - 2\mathbf{C}\mathbf{X}\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1}\left(\mathbf{X}^{\mathsf{T}}\mathbf{B}\mathbf{X}\right)\left(\mathbf{X}^{\mathsf{T}}\mathbf{C}\mathbf{X}\right)^{-1}$ |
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

### 结构化矩阵求导与复矩阵 Wirtinger 微积分 {#sec-ma-structured-complex-calc}

@ref(tab-ma-mat-grads) 中的全部公式均隐含一个关键前提：矩阵 $\mathbf{X}$ 的各元素相互独立（$\frac{\partial X_{kl}}{\partial X_{ij}} = \delta_{ik}\delta_{lj}$）。然而在实际统计与信号处理中，自变量常受对称性、对角性或 Toeplitz 等线性结构约束；此时直接套用无约束梯度会导致非对角元系数遗漏一半[@petersen-matrix-cookbook]。

记第 $\left(i, j\right)$ 单元素矩阵（Single-entry Matrix）为 $\mathbf{J}^{ij} \coloneqq \mathbf{e}_i \mathbf{e}_j^{\mathsf{T}}$（仅在 $\left(i, j\right)$ 位置为 $1$、其余全为 $0$），并定义结构化矩阵 $\mathbf{A}$ 对应的结构矩阵为 $\mathbf{S}^{ij} \coloneqq \frac{\partial \mathbf{A}}{\partial A_{ij}}$。若记 $\mathbf{G} \coloneqq \left.\frac{\partial f}{\partial \mathbf{A}}\right\rvert_{\text{无约束}}$，则由链式法则立得结构化导数通式：

$$
\frac{\mathrm{d} f}{\mathrm{d} A_{ij}} = \tr\left(\mathbf{G}^{\mathsf{T}}\mathbf{S}^{ij}\right).
$$ {#eq-ma-struct-deriv}

::: proposition {#prop-ma-struct-grad title="对称矩阵与对角矩阵的结构化求导法则"}
设 $f\left(\mathbf{X}\right)$ 为可微实值函数，$\mathbf{G} = \frac{\partial f}{\partial \mathbf{X}}$ 为将其各元素视作独立变量所得的无约束梯度，则：

1. 若 $\mathbf{X}$ 为实对称矩阵（$\mathbf{X} = \mathbf{X}^{\mathsf{T}}$），其结构矩阵为 $\mathbf{S}^{ij} = \mathbf{J}^{ij} + \mathbf{J}^{ji} - \mathbf{J}^{ij}\mathbf{J}^{ij}$，从而

$$
\frac{\mathrm{d} f}{\mathrm{d} \mathbf{X}} = \mathbf{G} + \mathbf{G}^{\mathsf{T}} - \mathbf{G} \circ \mathbf{I}.
$$ {#eq-ma-sym-deriv}

特别地，对对称矩阵 $\mathbf{X}$ 有 $\frac{\mathrm{d} \tr\left(\mathbf{A}\mathbf{X}\right)}{\mathrm{d} \mathbf{X}} = \mathbf{A} + \mathbf{A}^{\mathsf{T}} - \mathbf{A} \circ \mathbf{I}$、$\frac{\mathrm{d} \log\det\left(\mathbf{X}\right)}{\mathrm{d} \mathbf{X}} = 2\mathbf{X}^{-1} - \mathbf{X}^{-1} \circ \mathbf{I}$。

2. 若 $\mathbf{X}$ 为对角矩阵，则 $\frac{\mathrm{d} f}{\mathrm{d} \mathbf{X}} = \mathbf{G} \circ \mathbf{I}$；若 $\mathbf{X}$ 为 Toeplitz 矩阵，则每条副对角线上所有相同参数的导数之和沿该对角线累加，构成同阶 Toeplitz 梯度矩阵。
:::

需要注意，在对称矩阵驻点优化（例如高斯协方差极大似然 $\min_{\boldsymbol{\Sigma} \succ \mathbf{0}}\log\det\boldsymbol{\Sigma} + \tr\left(\mathbf{S}\boldsymbol{\Sigma}^{-1}\right)$）中，由于 $\mathbf{G} + \mathbf{G}^{\mathsf{T}} - \mathbf{G} \circ \mathbf{I} = \mathbf{0} \iff \mathbf{G} + \mathbf{G}^{\mathsf{T}} = \mathbf{0}$，当无约束梯度 $\mathbf{G}$ 本身已对称时，令 $\mathbf{G} = \mathbf{0}$ 与令对称结构导数为零给出完全相同的驻点；但在梯度下降步长或精确计算各独立元素灵敏度时，必须采用@ref(eq-ma-sym-deriv)。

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

### 二次型优化、海森矩阵与牛顿法

对向量二次型 $f\left(\mathbf{x}\right) = \mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x}$，微分得 $\dif f = \left(\dif\mathbf{x}\right)^{\mathsf{T}}\mathbf{A}\mathbf{x} + \mathbf{x}^{\mathsf{T}}\mathbf{A}\dif\mathbf{x} = \left(\left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}\right)^{\mathsf{T}}\dif\mathbf{x}$，故梯度与海森矩阵分别为 $\nabla_{\mathbf{x}} f = \left(\mathbf{A} + \mathbf{A}^{\mathsf{T}}\right)\mathbf{x}$、$\nabla_{\mathbf{x}}^2 f = \mathbf{A} + \mathbf{A}^{\mathsf{T}}$（$\mathbf{A}$ 对称时化简为 $2\mathbf{A}\mathbf{x}$ 与 $2\mathbf{A}$）。因此严格凸二次函数 $q\left(\mathbf{x}\right) = \frac{1}{2}\mathbf{x}^{\mathsf{T}}\mathbf{A}\mathbf{x} + \mathbf{b}^{\mathsf{T}}\mathbf{x} + c$（$\mathbf{A} = \mathbf{A}^{\mathsf{T}} \succ \mathbf{0}$）的唯一全局极小值点为 $\mathbf{x}^* = -\mathbf{A}^{-1}\mathbf{b}$。对最小二乘目标 $f\left(\mathbf{x}\right) = \frac{1}{2}\left\lVert \mathbf{A}\mathbf{x} - \mathbf{b} \right\rVert_2^2$，求导得 $\nabla_{\mathbf{x}} f = \mathbf{A}^{\mathsf{T}}\left(\mathbf{A}\mathbf{x} - \mathbf{b}\right)$ 与 $\nabla_{\mathbf{x}}^2 f = \mathbf{A}^{\mathsf{T}}\mathbf{A} \succeq \mathbf{0}$，既给出正规方程 $\mathbf{A}^{\mathsf{T}}\mathbf{A}\mathbf{x} = \mathbf{A}^{\mathsf{T}}\mathbf{b}$，也直接证明了最小二乘问题的凸性。

一般地，二阶连续可微标量函数 $f \colon \RR^n \to \RR$ 的海森矩阵 $\mathbf{H}\left(\mathbf{x}\right) \coloneqq \nabla^2 f\left(\mathbf{x}\right) = \left(\frac{\partial^2 f}{\partial x_i \partial x_j}\right)$ 为对称矩阵。由二阶泰勒展开 $f\left(\mathbf{x} + \Delta\mathbf{x}\right) = f\left(\mathbf{x}\right) + \nabla f\left(\mathbf{x}\right)^{\mathsf{T}}\Delta\mathbf{x} + \frac{1}{2}\Delta\mathbf{x}^{\mathsf{T}}\mathbf{H}\left(\mathbf{x}\right)\Delta\mathbf{x} + o\left(\left\lVert \Delta\mathbf{x} \right\rVert_2^2\right)$，驻点 $\nabla f\left(\mathbf{x}^*\right) = \mathbf{0}$ 的局部极值性质由 $\mathbf{H}\left(\mathbf{x}^*\right)$ 的定性刻画：$\mathbf{H} \succ \mathbf{0}$ 为严格局部极小，$\mathbf{H} \prec \mathbf{0}$ 为严格局部极大，$\mathbf{H}$ 不定为鞍点，而半定奇异情形则需考察更高阶项。最小化二阶泰勒模型导出牛顿法（Newton's Method）更新 $\mathbf{x}_{k+1} = \mathbf{x}_k + \mathbf{p}_k$，其中牛顿方向通过求解线性方程组 $\mathbf{H}_k \mathbf{p}_k = -\nabla f\left(\mathbf{x}_k\right)$ 获得，而非显式计算海森逆矩阵。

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

@ref(eq-ma-eig-diff)再次印证了 Davis–Kahan 定理的微分版本：特征向量导数的分母出现谱间隔 $\lambda_i - \lambda_j$，一旦两个特征值趋于重合，特征向量方向便对微小扰动高度敏感，而特征值本身仍保持光滑可控。
