---
id: ch-ma-functions-calculus
title: "矩阵函数与矩阵指数"
---

# 矩阵函数与矩阵指数

函数作用在矩阵上时，能否直接作用在特征值上？从可对角化矩阵开始，再看若尔当块为什么会引入导数 [@horn-johnson-matrix; @golub-vanloan]。矩阵作为自变量时如何求导，见 @ref(part-mc, text="矩阵微积分")。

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

@ref(fig-ma-exp-transient) 比较两个矩阵，它们都有特征值 $-1/2$ 和 $-1$。取 $A_1=\diag\left(-1/2,-1\right)$，在它的右上角填入 $6$ 得到 $A_2$。对 $t\ge0$，正规矩阵 $A_1$ 满足 $\left\lVert\mathrm e^{tA_1}\right\rVert_2=\mathrm e^{-t/2}$。但非正规矩阵 $A_2$ 的指数为

$$
\begin{aligned}
\mathrm e^{tA_2}&=\begin{bmatrix}a&12\left(a-b\right)\\0&b\end{bmatrix},\\
a&=\mathrm e^{-t/2},\quad b=\mathrm e^{-t}.
\end{aligned}
$$ {numbered=false}

可通过求导并核对初值验证此式。当 $t=2\ln 2$ 时，右上角为 $3$，故第二列的长度至少为 $3$。尽管每个元素最终都趋于零，单位输入 $e_2$ 的像仍会先经历明显的放大。

![两个同谱矩阵的指数谱范数，正规矩阵对应单调衰减的虚线，非正规矩阵对应先增后减的实线](../assets/figures/ma_matrix_exp_transient.png) {#fig-ma-exp-transient caption="同谱矩阵的瞬态响应。实线标出配套实验中采样点的最大值，约为 3.05。"}
