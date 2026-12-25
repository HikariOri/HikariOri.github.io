---
id: ch-va-curvilinear-apps
title: "曲线坐标系、微分形式与数学物理应用"
---

# 曲线坐标系、微分形式与数学物理应用

前四章主要在笛卡尔坐标系下建立了三维矢量分析的核心理论。然而，面对柱对称、球对称乃至一般弯曲流形上的物理与几何问题，选取适配对称性的正交曲线坐标系往往能令问题迎刃而解；更进一步，借助度量张量与外微分形式，经典三维矢量分析中的所有算子与积分定理都将被提升至完全不依赖维数与坐标系的现代微分几何框架[@spivak-manifolds; @marsden-tromba]。本章系统展开曲线坐标算子与广义函数奇点、张量与外微分形式理论，以及矢量分析在流体力学、电磁学、连续介质力学、偏微分方程与数值计算中的核心应用。

## 正交曲线坐标系、径向场与广义函数奇点 {#sec-va-curvilinear-singularities}

### 一般正交曲线坐标与 Lamé 尺度因子

不必孤立地背诵柱坐标、球坐标、抛物面坐标或椭球坐标下的微分算子公式，掌握一般正交曲线坐标的统一公式即可一次性推导出所有特例。设位置矢量由广义坐标映射 $\mathbf{r} = \mathbf{r}\left(q_1, q_2, q_3\right)$ 给出，若三条坐标曲线在正则点处两两正交，则称 $\left(q_1, q_2, q_3\right)$ 为正交曲线坐标系。

定义 Lamé 尺度因子（Scale Factors）与局部右手单位正交基矢：

$$
h_i \coloneqq \left\lVert \frac{\partial \mathbf{r}}{\partial q_i} \right\rVert > 0, \qquad
  \mathbf{e}_i \coloneqq \frac{1}{h_i}\frac{\partial \mathbf{r}}{\partial q_i} \qquad \left(i = 1, 2, 3\right).
$$ {#eq-va-lame-factors}

由此立即得到位置微元、弧长平方元素与体积微元：

$$
\begin{aligned}
\mathrm{d}\mathbf{r} &= \sum_{i=1}^{3} h_i\mathbf{e}_i\dif q_i, \\
\mathrm{d}s^2 &= \sum_{i=1}^{3} h_i^2\dif q_i^2, \\
\mathrm{d}V &= h_1 h_2 h_3\dif q_1\dif q_2\dif q_3.
\end{aligned}
$$ {numbered=false}

::: theorem {#thm-va-curvilinear-ops title="一般右手正交曲线坐标系中的四大微分算子"}
设 $\left(q_1, q_2, q_3\right)$ 为右手正交曲线坐标系，尺度因子为 $h_1, h_2, h_3$，矢量场按局部单位正交基矢分解为物理分量 $\mathbf{A} = A_1\mathbf{e}_1 + A_2\mathbf{e}_2 + A_3\mathbf{e}_3$，则梯度、散度、旋度与标量拉普拉斯算子统一表示为

$$
\nabla f  = \sum_{i=1}^{3} \frac{1}{h_i}\frac{\partial f}{\partial q_i}\mathbf{e}_i,
$$ {#eq-va-curv-grad}

$$
\nabla \cdot \mathbf{A}  = \frac{1}{h_1 h_2 h_3}\sum_{i=1}^{3} \frac{\partial }{\partial q_i}\!\left(\frac{h_1 h_2 h_3}{h_i}A_i\right),
$$ {#eq-va-curv-div}

$$
\nabla \times \mathbf{A}  = \frac{1}{h_1 h_2 h_3}
        \begin{vmatrix}
          h_1\mathbf{e}_1 & h_2\mathbf{e}_2 & h_3\mathbf{e}_3 \\
          \partial_{q_1} & \partial_{q_2} & \partial_{q_3} \\
          h_1 A_1 & h_2 A_2 & h_3 A_3
        \end{vmatrix},
$$ {#eq-va-curv-curl}

$$
\Delta f  = \frac{1}{h_1 h_2 h_3}\sum_{i=1}^{3} \frac{\partial }{\partial q_i}\!\left(\frac{h_1 h_2 h_3}{h_i^2}\frac{\partial f}{\partial q_i}\right).
$$ {#eq-va-curv-lap}
:::

::: proof {title="推导思路"}
@ref(eq-va-curv-grad)由全微分 $\displaystyle \mathrm{d}f = \nabla f \cdot \mathrm{d}\mathbf{r} = \sum_i \left(\nabla f \cdot \mathbf{e}_i\right)h_i\dif q_i$ 逐项比较系数立得。@ref(eq-va-curv-div)可在边长为 $h_1\dif q_1,\, h_2\dif q_2,\, h_3\dif q_3$ 的无穷小曲线六面体上应用散度内蕴定义 @ref(eq-va-div-intrinsic)求六面净通量导出。@ref(eq-va-curv-curl)在三个正交无穷小坐标面元上分别应用旋度内蕴定义 @ref(eq-va-curl-intrinsic)计算微小矩形环流即得。最后将 $\mathbf{A} = \nabla f$ 的物理分量 $A_i = \frac{1}{h_i}\frac{\partial f}{\partial q_i}$ 代入@ref(eq-va-curv-div)，立得@ref(eq-va-curv-lap)。
:::

### 柱坐标系与球坐标系

将@ref(thm-va-curvilinear-ops) 特化到最常用的柱坐标系与球坐标系，即可直接写出全部坐标表达式（对比见@ref(tab-va-coord-systems)）。

在柱坐标系 $\left(\rho, \phi, z\right)$（$\rho \geq 0,\; 0 \leq \phi < 2\pi$）中，变换关系为 $x = \rho\cos\phi,\; y = \rho\sin\phi,\; z = z$，尺度因子为 $\left(h_\rho, h_\phi, h_z\right) = \left(1, \rho, 1\right)$，体积微元 $\mathrm{d}V = \rho\dif\rho\dif\phi\dif z$。局部基矢 $\mathbf{e}_\rho = \left(\cos\phi, \sin\phi, 0\right)^{\mathsf{T}}$、$\mathbf{e}_\phi = \left(-\sin\phi, \cos\phi, 0\right)^{\mathsf{T}}$、$\mathbf{e}_z = \left(0, 0, 1\right)^{\mathsf{T}}$ 随方位角旋转，满足

$$
\frac{\partial \mathbf{e}_\rho}{\partial \phi} = \mathbf{e}_\phi, \qquad
  \frac{\partial \mathbf{e}_\phi}{\partial \phi} = -\mathbf{e}_\rho.
$$ {numbered=false}

四大微分算子依次为：

$$
\begin{aligned}
\nabla f &= \frac{\partial f}{\partial \rho}\mathbf{e}_\rho + \frac{1}{\rho}\frac{\partial f}{\partial \phi}\mathbf{e}_\phi + \frac{\partial f}{\partial z}\mathbf{e}_z, \\
  \nabla \cdot \mathbf{A} &= \frac{1}{\rho}\frac{\partial \left(\rho A_\rho\right)}{\partial \rho} + \frac{1}{\rho}\frac{\partial A_\phi}{\partial \phi} + \frac{\partial A_z}{\partial z}, \\
  \nabla \times \mathbf{A} &= \left(\frac{1}{\rho}\frac{\partial A_z}{\partial \phi} - \frac{\partial A_\phi}{\partial z}\right)\mathbf{e}_\rho
    + \left(\frac{\partial A_\rho}{\partial z} - \frac{\partial A_z}{\partial \rho}\right)\mathbf{e}_\phi
    + \frac{1}{\rho}\left[\frac{\partial \left(\rho A_\phi\right)}{\partial \rho} - \frac{\partial A_\rho}{\partial \phi}\right]\mathbf{e}_z, \\
  \Delta f &= \frac{1}{\rho}\frac{\partial }{\partial \rho}\!\left(\rho\frac{\partial f}{\partial \rho}\right) + \frac{1}{\rho^2}\frac{\partial^{2} f}{\partial \phi^{2}} + \frac{\partial^{2} f}{\partial z^{2}}.
\end{aligned}
$$ {numbered=false}

在球坐标系 $\left(r, \theta, \phi\right)$（全书采用物理学约定：$r \geq 0$ 为径向距离，$\theta \in \left[0, \pi\right]$ 为与正 $z$ 轴的极角，$\phi \in \left[0, 2\pi\right)$ 为 $xy$ 平面内的方位角）中，变换关系为

$$
x = r\sin\theta\cos\phi, \qquad
  y = r\sin\theta\sin\phi, \qquad
  z = r\cos\theta.
$$ {numbered=false}

尺度因子为 $\left(h_r, h_\theta, h_\phi\right) = \left(1, r, r\sin\theta\right)$，体积微元 $\mathrm{d}V = r^2\sin\theta\dif r\dif\theta\dif\phi$，定半径球面面积微元 $\mathrm{d}S = r^2\sin\theta\dif\theta\dif\phi$。四大微分算子依次为：

$$
\begin{aligned}
\nabla f &= \frac{\partial f}{\partial r}\mathbf{e}_r + \frac{1}{r}\frac{\partial f}{\partial \theta}\mathbf{e}_\theta + \frac{1}{r\sin\theta}\frac{\partial f}{\partial \phi}\mathbf{e}_\phi, \\
  \nabla \cdot \mathbf{A} &= \frac{1}{r^2}\frac{\partial \left(r^2 A_r\right)}{\partial r} + \frac{1}{r\sin\theta}\frac{\partial \left(\sin\theta\, A_\theta\right)}{\partial \theta} + \frac{1}{r\sin\theta}\frac{\partial A_\phi}{\partial \phi}, \\
  \nabla \times \mathbf{A} &= \frac{1}{r\sin\theta}\left[\frac{\partial \left(\sin\theta\, A_\phi\right)}{\partial \theta} - \frac{\partial A_\theta}{\partial \phi}\right]\mathbf{e}_r
    + \frac{1}{r}\left[\frac{1}{\sin\theta}\frac{\partial A_r}{\partial \phi} - \frac{\partial \left(rA_\phi\right)}{\partial r}\right]\mathbf{e}_\theta
    + \frac{1}{r}\left[\frac{\partial \left(rA_\theta\right)}{\partial r} - \frac{\partial A_r}{\partial \theta}\right]\mathbf{e}_\phi, \\
  \Delta f &= \frac{1}{r^2}\frac{\partial }{\partial r}\!\left(r^2\frac{\partial f}{\partial r}\right) + \frac{1}{r^2\sin\theta}\frac{\partial }{\partial \theta}\!\left(\sin\theta\frac{\partial f}{\partial \theta}\right) + \frac{1}{r^2\sin^2\theta}\frac{\partial^{2} f}{\partial \phi^{2}}.
\end{aligned}
$$ {numbered=false}

::: table {#tab-va-coord-systems caption="三种经典三维正交坐标系的几何与代数特征对比"}
| **比较项目** | **笛卡尔坐标** | **柱坐标** | **球坐标** |
| --- | --- | --- | --- |
| 坐标变量 | $\left(x, y, z\right)$ | $\left(\rho, \phi, z\right)$ | $\left(r, \theta, \phi\right)$ |
| Lamé 尺度因子 | $1, 1, 1$ | $1, \rho, 1$ | $1, r, r\sin\theta$ |
| 雅可比行列式绝对值 | $1$ | $\rho$ | $r^2\sin\theta$ |
| 局部单位基矢 | 空间恒定 | 随 $\phi$ 旋转 | 随 $\theta, \phi$ 旋转 |
| 典型对称性与应用 | 平移对称、矩形域 | 轴对称、圆管与直导线 | 球对称、点电荷与天体引力 |
:::

### 径向场公式与反平方场的广义函数散度

记位置矢量 $\mathbf{r} = \left(x, y, z\right)^{\mathsf{T}}$，径向距离 $r = \left\lVert \mathbf{r} \right\rVert = \sqrt{x^2 + y^2 + z^2}$，单位径向矢量 $\hat{\mathbf{r}} = \mathbf{e}_r = \mathbf{r} / r$。在 $r > 0$ 处，由球坐标公式或链式法则立得一组极其常用的径向微分公式：

$$
\begin{aligned}
\nabla r &= \hat{\mathbf{r}}, &
  \nabla f\left(r\right) &= f'\left(r\right)\hat{\mathbf{r}}, &
  \nabla\left(r^\alpha\right) &= \alpha r^{\alpha-2}\mathbf{r}, &
  \nabla\!\left(\frac{1}{r}\right) &= -\frac{\mathbf{r}}{r^3}, \\
  \nabla \cdot \mathbf{r} &= 3, &
  \nabla \times \mathbf{r} &= \mathbf{0}, &
  \nabla \cdot \left(f\left(r\right)\hat{\mathbf{r}}\right) &= f'\left(r\right) + \frac{2f\left(r\right)}{r}, &
  \nabla \times \left(f\left(r\right)\hat{\mathbf{r}}\right) &= \mathbf{0},
\end{aligned}
$$ {numbered=false}

以及径向标量场的拉普拉斯公式（更一般地，在 $\RR^n$ 中为 $\Delta f\left(r\right) = f''\left(r\right) + \frac{n-1}{r}f'\left(r\right)$）：

$$
\Delta f\left(r\right) = f''\left(r\right) + \frac{2}{r}f'\left(r\right), \qquad
  \Delta\left(r^\alpha\right) = \alpha\left(\alpha + 1\right)r^{\alpha-2} \quad \left(\text{三维}\right).
$$ {numbered=false}

考察经典物理学中最重要的反平方场 $\mathbf{F}\left(\mathbf{r}\right) = \mathbf{r} / r^3 = r^{-2}\hat{\mathbf{r}}$。对一切 $r > 0$，由上述径向散度公式有 $\nabla \cdot \mathbf{F} = \frac{1}{r^2}\frac{\mathrm{d} }{\mathrm{d} r}\left(r^2 \cdot r^{-2}\right) = 0$。然而，直接计算其穿过任意以原点为球心、半径为 $R > 0$ 的球面 $S_R$ 的向外通量，却得到

$$
\oiint_{S_R} \frac{\mathbf{r}}{r^3} \cdot \mathrm{d}\mathbf{S}
  = \frac{1}{R^2} \cdot 4\pi R^2 = 4\pi \neq 0.
$$ {numbered=false}

这一表面上的“矛盾”源于 $\mathbf{F}$ 在原点 $r = 0$ 处具有奇点，经典散度定理不能直接应用于包含原点的实心球。若引入广义函数（分布）理论中的三维 Dirac Delta 分布 $\delta^{\left(3\right)}\left(\mathbf{r}\right)$，该奇异点源便得到精确的数学刻画。

::: proposition {#prop-va-dirac-delta title="三维反平方场与牛顿势的分布微分恒等式"}
在分布（广义函数）意义下，成立

$$
\nabla \cdot \!\left(\frac{\mathbf{r}}{r^3}\right) = 4\pi\delta^{\left(3\right)}\left(\mathbf{r}\right), \qquad
      \Delta\!\left(\frac{1}{r}\right) = -4\pi\delta^{\left(3\right)}\left(\mathbf{r}\right).
$$ {#eq-va-dirac-delta}
:::

::: proof
任取光滑紧支撑测试函数 $\varphi \in C_{\mathrm{c}}^\infty\left(\RR^3\right)$。因 $\mathbf{F} = \mathbf{r}/r^3$ 在原点附近局部可积（球坐标下 $\left\lVert \mathbf{F} \right\rVert\dif V = \sin\theta\dif r\dif\theta\dif\phi$），按分布散度的定义并挖去半径 $\varepsilon > 0$ 的小球 $B_\varepsilon$，得

$$
\begin{aligned}
\left\langle \nabla \cdot \mathbf{F}, \varphi \right\rangle &= -\iiint_{\RR^3} \mathbf{F} \cdot \nabla\varphi\dif V \\
  &= -\lim_{\varepsilon \to 0^+}\iiint_{\RR^3 \setminus B_\varepsilon} \mathbf{F} \cdot \nabla\varphi\dif V.
\end{aligned}
$$ {numbered=false}

  在正则区域 $\RR^3 \setminus B_\varepsilon$ 内有 $\nabla \cdot \mathbf{F} = 0$，故 $\nabla \cdot \left(\varphi\mathbf{F}\right) = \mathbf{F} \cdot \nabla\varphi$。由紧支撑性，外无穷远边界积分为零，而内球面 $\partial B_\varepsilon$ 相对于 $\RR^3 \setminus B_\varepsilon$ 的单位外法向量指向球心，即 $\mathbf{n} = -\hat{\mathbf{r}}$。应用 Gauss 散度定理得

$$
\begin{aligned}
-\iiint_{\RR^3 \setminus B_\varepsilon} \nabla \cdot \left(\varphi\mathbf{F}\right)\dif V &= -\oiint_{\partial B_\varepsilon} \varphi\left(\frac{\hat{\mathbf{r}}}{\varepsilon^2}\right) \cdot \left(-\hat{\mathbf{r}}\right)\dif S \\
  &= \frac{1}{\varepsilon^2}\oiint_{\partial B_\varepsilon} \varphi\dif S \\
  &\xrightarrow{\varepsilon \to 0^+} 4\pi\varphi\left(\mathbf{0}\right).
\end{aligned}
$$ {numbered=false}

  由此证得 $\nabla \cdot \left(\mathbf{r}/r^3\right) = 4\pi\delta^{\left(3\right)}\left(\mathbf{r}\right)$。结合 $\nabla\left(1/r\right) = -\mathbf{r}/r^3$，立得 $\Delta\left(1/r\right) = -4\pi\delta^{\left(3\right)}\left(\mathbf{r}\right)$。
:::

## 张量分析、外微分形式与广义 Stokes 定理 {#sec-va-tensors-forms}

### 度量张量、Christoffel 符号与 Laplace–Beltrami 算子

在一般光滑流形或任意（未必正交的）曲线坐标 $\left(q^1, \dots, q^n\right)$ 下，空间局部几何由对称正定的度量张量（Metric Tensor）$g_{ij}$ 定义的弧长平方决定：

$$
\mathrm{d}s^2 = g_{ij}\dif q^i\dif q^j, \qquad
  \mathrm{d}V = \sqrt{\det\mathbf{g}}\dif q^1\dif q^2\cdots\dif q^n,
$$ {numbered=false}

其中 $\mathbf{g} = \left(g_{ij}\right)$，其逆矩阵记作 $\left(g^{ij}\right) = \mathbf{g}^{-1}$。特别地，对三维正交曲线坐标有 $\mathbf{g} = \diag\left(h_1^2, h_2^2, h_3^2\right)$，从而 $\sqrt{\det\mathbf{g}} = h_1 h_2 h_3$。

由于曲线坐标的自然基矢随空间位置变化，逆变矢量场分量 $V^i$ 的普通偏导数不再构成张量，必须引入 Levi-Civita 联络系数即 Christoffel 符号：

$$
\Gamma^i_{jk} \coloneqq \frac{1}{2}g^{il}\left(\partial_j g_{lk} + \partial_k g_{lj} - \partial_l g_{jk}\right),
$$ {#eq-va-christoffel}

由此定义保持张量变换律的协变导数（Covariant Derivative）：

$$
\nabla_j V^i \coloneqq \partial_j V^i + \Gamma^i_{jk} V^k.
$$ {numbered=false}

在笛卡尔坐标中 $g_{ij} = \delta_{ij}$ 恒为常数，故所有 $\Gamma^i_{jk} = 0$；但在平直空间的极坐标中，$g_{rr} = 1,\; g_{\theta\theta} = r^2$，仍有非零分量 $\Gamma^r_{\theta\theta} = -r$ 与 $\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r$。这说明非零 Christoffel 符号仅反映坐标基底的弯曲变化，并非空间本身弯曲的判据。

将标量拉普拉斯算子推广到一般黎曼流形 $\left(M, \mathbf{g}\right)$，便得到 Laplace–Beltrami 算子：

$$
\Delta_g f \coloneqq \frac{1}{\sqrt{\left\lvert g \right\rvert}}\partial_i\!\left(\sqrt{\left\lvert g \right\rvert}\, g^{ij}\partial_j f\right), \qquad \left\lvert g \right\rvert \coloneqq \det\left(g_{ij}\right).
$$ {#eq-va-laplace-beltrami}

在正交坐标下它精确还原为@ref(eq-va-curv-lap)；在半径为 $R$ 的二维球面上，@ref(eq-va-laplace-beltrami)导出球面拉普拉斯算子，其本征函数即数学物理与量子力学中的球谐函数。

### 外微分形式、Hodge 星算子与广义 Stokes 定理

经典矢量分析最深刻、最凝练的现代框架是 Cartan 的外微分形式理论[@spivak-manifolds]。在 $\RR^n$ 上，微分 $k$-形式（$k$-form）是能够自然地在 $k$ 维定向子流形上积分的反对称协变张量场。基底 $1$-形式 $\mathrm{d}x^1, \dots, \mathrm{d}x^n$ 通过满足结合律、双线性与反交换律的楔积（Wedge Product）$\wedge$ 构成外代数，满足

$$
\mathrm{d}x^i \wedge \mathrm{d}x^j = -\mathrm{d}x^j \wedge \mathrm{d}x^i, \qquad
  \mathrm{d}x^i \wedge \mathrm{d}x^i = 0.
$$ {numbered=false}

@ref(tab-va-diff-forms)展示了三维欧氏空间中 $0$-形式至 $3$-形式与经典积分对象的精确对应。

::: table {#tab-va-diff-forms caption="三维欧氏空间中各阶微分形式及其积分对象"}
| **阶数** | **典型坐标表达式** | **自然积分对象** |
| --- | --- | --- |
| $0$-形式（$\Omega^0$） | $f\left(x, y, z\right)$ | $0$ 维点集 |
| $1$-形式（$\Omega^1$） | $P\dif x + Q\dif y + R\dif z$ | $1$ 维有向曲线（线积分） |
| $2$-形式（$\Omega^2$） | $P\dif y \wedge \dif z + Q\dif z \wedge \dif x + R\dif x \wedge \dif y$ | $2$ 维定向曲面（通量面积分） |
| $3$-形式（$\Omega^3$） | $f\dif x \wedge \dif y \wedge \dif z$ | $3$ 维区域（体积分） |
:::

外微分算子 $\mathrm{d} \colon \Omega^k\left(M\right) \to \Omega^{k+1}\left(M\right)$ 递归定义在 $0$-形式上为全微分 $\mathrm{d}f = \partial_i f\dif x^i$，并对一般 $k$-形式满足分次 Leibniz 律与核心幂零性质：

$$
\mathrm{d}^2 \omega \coloneqq \mathrm{d}\left(\mathrm{d}\omega\right) = 0.
$$ {#eq-va-d-squared}

在配备标准欧氏度量与右手定向的 $\RR^3$ 中，借助 Hodge 星算子 $*$（满足 $*\mathrm{d}x = \mathrm{d}y \wedge \mathrm{d}z,\; *\left(\mathrm{d}y \wedge \mathrm{d}z\right) = \mathrm{d}x$ 等循环关系），外微分链

$$
\Omega^0 \xrightarrow{\ \mathrm{d}\ } \Omega^1 \xrightarrow{\ \mathrm{d}\ } \Omega^2 \xrightarrow{\ \mathrm{d}\ } \Omega^3
$$ {numbered=false}

恰依次对应于经典矢量分析中的梯度 $\nabla$、旋度 $\nabla \times$ 与散度 $\nabla \cdot$；于是 $\mathrm{d}^2 = 0$ 一举统一了恒等式 $\nabla \times \left(\nabla f\right) = \mathbf{0}$ 与 $\nabla \cdot \left(\nabla \times \mathbf{F}\right) = 0$。

更令人赞叹的是，全部经典积分定理在微分形式框架下浓缩为同一条极其优雅的公式[@spivak-manifolds]。

::: theorem {#thm-va-general-stokes title="广义 Stokes 定理（Generalized Stokes' Theorem）"}
设 $M$ 为具有诱导定向边界 $\partial M$ 的光滑定向 $n$ 维带边流形，$\omega \in \Omega^{n-1}\left(M\right)$ 为紧支撑光滑 $\left(n - 1\right)$-形式，则

$$
\int_M \mathrm{d}\omega = \int_{\partial M} \omega.
$$ {#eq-va-general-stokes}
:::

@ref(tab-va-general-stokes)揭示了@ref(eq-va-general-stokes)如何在不同维数下分别特化为微积分基本定理、Green 定理、经典 Stokes 定理与 Gauss 散度定理。

::: table {#tab-va-general-stokes caption="广义 Stokes 定理对经典微积分与矢量分析积分定理的统一"}
| **经典定理** | **流形 $M$（维数）** | **边界 $\partial M$** | **微分形式 $\omega$** |
| --- | --- | --- | --- |
| 微积分基本定理 / 梯度定理 | 区间或曲线（$1$ 维） | 两个端点 | $0$-形式 $f$ |
| Green 定理 | 平面区域（$2$ 维） | 平面闭曲线 | $1$-形式 $P\dif x + Q\dif y$ |
| 经典 Stokes 定理 | 空间曲面（$2$ 维） | 空间闭曲线 | $1$-形式 $P\dif x + Q\dif y + R\dif z$ |
| Gauss 散度定理 | 三维体区域（$3$ 维） | 封闭曲面 | $2$-形式 $P\dif y \wedge \dif z + Q\dif z \wedge \dif x + R\dif x \wedge \dif y$ |
:::

进一步，称满足 $\mathrm{d}\omega = 0$ 的微分形式为闭形式（Closed Form），称可表为 $\omega = \mathrm{d}\eta$ 的微分形式为恰当形式（Exact Form）。由 $\mathrm{d}^2 = 0$ 知恰当形式必为闭形式，但闭形式未必恰当。商向量空间

$$
H_{\mathrm{dR}}^k\left(M\right) \coloneqq \frac{\ker\left(\mathrm{d}_k \colon \Omega^k \to \Omega^{k+1}\right)}{\im\left(\mathrm{d}_{k-1} \colon \Omega^{k-1} \to \Omega^k\right)}
$$ {numbered=false}

称为流形 $M$ 的第 $k$ 阶 de Rham 上同调群（de Rham Cohomology），精确度量了局部闭形式不能成为全局恰当形式的拓扑障碍。例如在穿孔平面 $M = \RR^2 \setminus \left\{\mathbf{0}\right\}$ 上，@ref(exa-va-punctured-plane) 对应的 $1$-形式 $\omega = \left(-y\dif x + x\dif y\right) / \left(x^2 + y^2\right)$ 满足 $\mathrm{d}\omega = 0$ 却不恰当，生成了非平凡的上同调群 $H_{\mathrm{dR}}^1\left(\RR^2 \setminus \left\{\mathbf{0}\right\}\right) \cong \RR$；类似地，三维穿孔空间中反平方场对应的闭 $2$-形式不恰当，对应于 $H_{\mathrm{dR}}^2\left(\RR^3 \setminus \left\{\mathbf{0}\right\}\right) \cong \RR$。

## 数学物理建模、偏微分方程与数值矢量分析 {#sec-va-physics-pde-numerical}

### 流体力学与电磁学中的矢量分析方程

流体力学与经典电磁学几乎全部由矢量微分方程写就。在流体力学中，描述流动存在两种互补视角：Euler 描述关注固定空间点 $\mathbf{r}$ 处场量 $\mathbf{v}\left(\mathbf{r}, t\right)$ 的时间演化，Lagrange 描述则跟踪单个流体微团的轨迹。连接二者的核心算子是物质导数（Material Derivative）：

$$
\frac{\mathrm{D}}{\mathrm{D}t} \coloneqq \frac{\partial }{\partial t} + \mathbf{v} \cdot \nabla, \qquad
  \frac{\mathrm{D}\mathbf{v}}{\mathrm{D}t} = \frac{\partial \mathbf{v}}{\partial t} + \left(\mathbf{v} \cdot \nabla\right)\mathbf{v},
$$ {#eq-va-material-deriv}

其中 $\partial_t\mathbf{v}$ 为局部加速度，$\left(\mathbf{v} \cdot \nabla\right)\mathbf{v}$ 为对流加速度——即使在稳态流中，微团驶入流速不同的区域仍会产生非零对流加速度。

质量守恒由连续性方程给出：

$$
\frac{\partial \rho}{\partial t} + \nabla \cdot \left(\rho\mathbf{v}\right) = 0
  \iff \frac{\mathrm{D}\rho}{\mathrm{D}t} + \rho\left(\nabla \cdot \mathbf{v}\right) = 0,
$$ {numbered=false}

当流体不可压缩（$\mathrm{D}\rho / \mathrm{D}t = 0$）时退化为无散条件 $\nabla \cdot \mathbf{v} = 0$。更一般地，物理学中一切局部守恒律（质量、电荷、能量、动量）均服从统一通量散度形式 $\partial_t u + \nabla \cdot \mathbf{J} = s$（$\mathbf{J}$ 为通量密度，$s$ 为源项）。对于常密度 $\rho$ 与常动力黏度 $\mu$ 的不可压缩牛顿流体，动量守恒即著名的 Navier–Stokes 方程：

$$
\rho\left[\frac{\partial \mathbf{v}}{\partial t} + \left(\mathbf{v} \cdot \nabla\right)\mathbf{v}\right]
    = -\nabla p + \mu\Delta\mathbf{v} + \rho\mathbf{b}, \qquad
    \nabla \cdot \mathbf{v} = 0,
$$ {#eq-va-navier-stokes}

等式左端依次为局部惯性项与对流惯性项，右端依次为压力梯度力、黏性扩散项与单位体积体力。对于二维不可压缩流 $\mathbf{v} = \left(u, v\right)^{\mathsf{T}}$，可引入流函数 $\psi$ 使 $u = \psi_y,\; v = -\psi_x$，自动满足 $u_x + v_y = 0$，且涡量满足 $\Delta\psi = -\omega_z$；对于无旋流 $\nabla \times \mathbf{v} = \mathbf{0}$，可引入速度势 $\mathbf{v} = \nabla\phi$，若同时不可压缩则导出势流理论的 Laplace 方程 $\Delta\phi = 0$。对@ref(eq-va-navier-stokes)两端取旋度（设体力保守且运动黏度 $\nu = \mu / \rho$ 恒定），利用@ref(eq-va-lamb-id)与@ref(eq-va-curl-cross)可得三维涡量输运方程：

$$
\frac{\mathrm{D}\boldsymbol{\omega}}{\mathrm{D}t}
  = \left(\boldsymbol{\omega} \cdot \nabla\right)\mathbf{v} + \nu\Delta\boldsymbol{\omega},
$$ {numbered=false}

其中 $\left(\boldsymbol{\omega} \cdot \nabla\right)\mathbf{v}$ 描述三维湍流中至关重要的涡伸展与倾斜机制。

在电磁学中，SI 单位制下的 Maxwell 方程组集中体现了散度、旋度与时间演化的耦合（见@ref(tab-va-maxwell)）。

::: table {#tab-va-maxwell caption="国际单位制（SI）下的 Maxwell 方程组微分形式"}
| **定律名称** | **微分方程** | **物理含义** |
| --- | --- | --- |
| Gauss 电场定律 | $\nabla \cdot \mathbf{E} = \rho_e / \varepsilon_0$ | 电荷密度是电场散度的源 |
| Gauss 磁场定律 | $\nabla \cdot \mathbf{B} = 0$ | 磁场无散，不存在磁单极子 |
| Faraday 电磁感应定律 | $\nabla \times \mathbf{E} = -\partial_t\mathbf{B}$ | 变化磁场激发涡旋电场 |
| Ampère–Maxwell 定律 | $\nabla \times \mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\partial_t\mathbf{E}$ | 传导电流与位移电流共同激发磁场旋度 |
:::

在静电情形（$\partial_t = 0$）下，$\nabla \times \mathbf{E} = \mathbf{0}$ 允许引入电势 $\mathbf{E} = -\nabla\phi$，代入 Gauss 定律立得静电 Poisson 方程 $\Delta\phi = -\rho_e / \varepsilon_0$；对球对称点电荷 $q$ 直接在半径 $r$ 的球面上应用积分形式 Gauss 定律 $4\pi r^2 E\left(r\right) = q / \varepsilon_0$，即得 Coulomb 场 $\mathbf{E} = \frac{q}{4\pi\varepsilon_0 r^2}\hat{\mathbf{r}}$。在真空无源区域（$\rho_e = 0,\; \mathbf{J} = \mathbf{0}$），对 Faraday 定律取旋度并代入二重旋度恒等@ref(eq-va-curl-curl)与 $\nabla \cdot \mathbf{E} = 0$，立即导出真空电磁波方程（磁场 $\mathbf{B}$ 同理）：

$$
\Delta\mathbf{E} - \frac{1}{c^2}\frac{\partial^{2} \mathbf{E}}{\partial t^{2}} = \mathbf{0}, \qquad
  \Delta\mathbf{B} - \frac{1}{c^2}\frac{\partial^{2} \mathbf{B}}{\partial t^{2}} = \mathbf{0}, \qquad
  c \coloneqq \frac{1}{\sqrt{\mu_0\varepsilon_0}}.
$$ {numbered=false}

进一步结合叉积散度恒等@ref(eq-va-div-cross)，定义 Poynting 能量通量密度矢量 $\mathbf{S} \coloneqq \frac{1}{\mu_0}\mathbf{E} \times \mathbf{B}$ 与电磁能量密度 $u \coloneqq \frac{1}{2}\left(\varepsilon_0\left\lVert \mathbf{E} \right\rVert^2 + \mu_0^{-1}\left\lVert \mathbf{B} \right\rVert^2\right)$，可导出电磁能量局部守恒的 Poynting 定理：

$$
\frac{\partial u}{\partial t} + \nabla \cdot \mathbf{S} = -\mathbf{J} \cdot \mathbf{E}.
$$ {numbered=false}

矢量分析同样统治着其他广泛物理与随机建模领域：

1. 热传导与物质扩散：结合 Fourier 热传导定律 $\mathbf{q} = -k\nabla T$ 与能量守恒 $\rho c_p T_t = -\nabla \cdot \mathbf{q} + Q$，在常系数无源情形得热传导方程 $T_t = \alpha\Delta T$（$\alpha = k / \left(\rho c_p\right)$）；同理 Fick 定律 $\mathbf{J} = -D\nabla c$ 导出扩散方程 $c_t = D\Delta c$。

2. 牛顿引力场：引力势 $\Phi = -GM / r$ 与引力加速度 $\mathbf{g} = -\nabla\Phi = -GMr^{-3}\mathbf{r}$ 对连续质量密度 $\rho$ 满足 $\nabla \cdot \mathbf{g} = -4\pi G\rho$ 与引力 Poisson 方程 $\Delta\Phi = 4\pi G\rho$。

3. 线弹性连续介质力学：位移场 $\mathbf{u}$ 诱导出小变形应变张量 $\boldsymbol{\varepsilon} = \frac{1}{2}\left[\nabla\mathbf{u} + \left(\nabla\mathbf{u}\right)^{\mathsf{T}}\right]$；各向同性材料满足 Hooke 定律 $\boldsymbol{\sigma} = \lambda\left(\tr\boldsymbol{\varepsilon}\right)\mathbf{I} + 2\mu\boldsymbol{\varepsilon}$，动量方程借助二阶张量散度 $\left(\nabla \cdot \boldsymbol{\sigma}\right)_i \coloneqq \partial_j\sigma_{ij}$ 写为 $\rho\mathbf{u}_{tt} = \nabla \cdot \boldsymbol{\sigma} + \rho\mathbf{b}$。

4. 随机微分方程与 Fokker–Planck 方程：对于 Itô 过程 $\mathrm{d}\mathbf{X}_t = \mathbf{b}\left(\mathbf{X}_t, t\right)\dif t + \boldsymbol{\sigma}\left(\mathbf{X}_t, t\right)\dif\mathbf{W}_t$（令扩散矩阵 $\mathbf{a} = \boldsymbol{\sigma}\boldsymbol{\sigma}^{\mathsf{T}}$），其概率密度 $p\left(\mathbf{x}, t\right)$ 满足

$$
\partial_t p = -\nabla \cdot \left(\mathbf{b}p\right) + \frac{1}{2}\sum_{i,j}\partial_i\partial_j\left(a_{ij}p\right),
$$ {numbered=false}

  在各向同性常扩散 $\mathbf{a} = 2D\mathbf{I}$ 下化为漂移–扩散方程 $p_t = -\nabla \cdot \left(\mathbf{b}p\right) + D\Delta p$。

### 偏微分方程边值理论与 Green 恒等式

求解区域 $\Omega$ 上的偏微分方程必须配合恰当的边界条件：Dirichlet 条件指定边界值 $u\rvert_{\partial\Omega} = g$；Neumann 条件指定外法向导数 $\partial_n u \coloneqq \nabla u \cdot \mathbf{n} = g$；Robin 条件指定线性组合 $au + b\partial_n u = g$；周期条件要求场在相对边界上周期延拓。对于纯 Neumann Poisson 问题 $\Delta u = f$（$\Omega$ 内）与 $\partial_n u = g$（$\partial\Omega$ 上），由散度定理立得必要的相容性条件

$$
\iiint_\Omega f\dif V = \iint_{\partial\Omega} g\dif S,
$$ {numbered=false}

且连通区域上若解存在，则至多相差一个加法常数。

将 Gauss 散度定理应用于 $\mathbf{F} = u\nabla v$ 并结合乘积散度公式 $\nabla \cdot \left(u\nabla v\right) = \nabla u \cdot \nabla v + u\Delta v$，即得偏微分方程理论中多维分部积分的两条核心公式：

$$
\int_\Omega \left(\nabla u \cdot \nabla v + u\Delta v\right)\dif V
     = \int_{\partial\Omega} u\frac{\partial v}{\partial n}\dif S    \text{（Green 第一恒等式）},
$$ {#eq-va-green-1st}

$$
\int_\Omega \left(u\Delta v - v\Delta u\right)\dif V
     = \int_{\partial\Omega} \left(u\frac{\partial v}{\partial n} - v\frac{\partial u}{\partial n}\right)\dif S    \text{（Green 第二恒等式）}.
$$ {#eq-va-green-2nd}

Green 第一恒等式直接给出 Dirichlet 边值问题解的唯一性（两解之差 $w$ 满足 $\displaystyle \int_\Omega \left\lVert \nabla w \right\rVert^2\dif V = 0$，故 $w \equiv 0$）；Green 第二恒等式则是构造 Green 函数表示与边界积分方程的基石。对三维自由空间 Poisson 方程 $-\Delta u = f$，由@ref(prop-va-dirac-delta) 知基本解（自由空间 Green 函数）为

$$
G\left(\mathbf{x}, \mathbf{y}\right) = \frac{1}{4\pi\left\lVert \mathbf{x} - \mathbf{y} \right\rVert}, \qquad
  -\Delta_{\mathbf{x}} G\left(\mathbf{x}, \mathbf{y}\right) = \delta^{\left(3\right)}\left(\mathbf{x} - \mathbf{y}\right),
$$ {numbered=false}

因此在适当无穷远衰减条件下，解可表示为点源响应的线性叠加 $\displaystyle u\left(\mathbf{x}\right) = \iiint_{\RR^3} G\left(\mathbf{x}, \mathbf{y}\right)f\left(\mathbf{y}\right)\dif\mathbf{y}$。

进一步，对齐次 Dirichlet 问题 $-\Delta u = f$（$u\rvert_{\partial\Omega} = 0$），两端乘以边界为零的测试函数 $v$ 并在 $\Omega$ 上应用 Green 第一恒等@ref(eq-va-green-1st)，即得其弱形式（Weak Form）：

$$
\int_\Omega \nabla u \cdot \nabla v\dif V = \int_\Omega f v\dif V.
$$ {#eq-va-weak-form}

弱形式将二阶导数降低为一阶弱导数，恰为 Dirichlet 能量泛函 $\displaystyle \mathcal{E}\left[u\right] = \int_\Omega \left(\frac{1}{2}\left\lVert \nabla u \right\rVert^2 - fu\right)\dif V$ 的一阶变分驻点条件（变分原理），把边值问题转化为 Sobolev 空间 $H_0^1\left(\Omega\right)$ 中的无限维凸优化问题。

### 数值矢量分析方法与全部分核心公式速查

面对复杂几何边界或非线性方程，必须将连续矢量算子与积分定理离散化。经典数值离散范式共有四类主干方法（连同边界元法 BEM 与离散外微积分 DEC 汇总于@ref(tab-va-numerical-methods)）：

1. 有限差分法（FDM）：在步长为 $h$ 的规则网格上用二阶中心差分近似偏导数（对光滑函数截断误差均为 $O\left(h^2\right)$）：

$$
\frac{\partial f}{\partial x} \approx \frac{f\left(x + h\right) - f\left(x - h\right)}{2h}, \qquad
    \frac{\partial^{2} f}{\partial x^{2}} \approx \frac{f\left(x + h\right) - 2f\left(x\right) + f\left(x - h\right)}{h^2}.
$$ {numbered=false}

  在二维均匀网格上，由此得到经典的五点差分拉普拉斯格式：

$$
\Delta_h u_{i,j} = \frac{u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1} - 4u_{i,j}}{h^2}.
$$ {#eq-va-fdm-5pt}

2. 有限体积法（FVM）：将计算域剖分为控制体积 $V_i$，直接对守恒律应用 Gauss 散度定理将体散度转化为各边界面通量求和：

$$
\int_{V_i} \left(\nabla \cdot \mathbf{F}\right)\dif V \approx \sum_{f \subset \partial V_i} \mathbf{F}_f \cdot \mathbf{n}_f A_f.
$$ {numbered=false}

  因相邻控制体公共面上的外法向量相反，一致数值通量严格抵消，天然保持离散局部守恒性，是计算流体力学（CFD）的首选方法。

3. 有限元法（FEM）：在非结构三角形或四面体网格上基于弱形@ref(eq-va-weak-form)展开近似解 $\displaystyle u_h = \sum_{j=1}^{N} u_j\phi_j$，将 Poisson 方程化为对称正定稀疏线性系统 $\mathbf{K}\mathbf{u} = \mathbf{b}$，其中刚度矩阵元与载荷向量元分别为

$$
K_{ij} = \int_\Omega \nabla\phi_i \cdot \nabla\phi_j\dif V, \qquad
    b_i = \int_\Omega f\phi_i\dif V.
$$ {numbered=false}

4. 谱方法（Spectral Method）：采用 Fourier 或 Chebyshev 全局正交基展开 $\displaystyle u\left(x\right) = \sum_k \hat{u}_k\mathrm{e}^{\mathrm{i}kx}$，在频域中以乘以 $\mathrm{i}k$ 完成微分，对光滑周期问题具有指数级收敛精度。

::: table {#tab-va-numerical-methods caption="数值矢量分析与偏微分方程离散方法对比"}
| **数值方法** | **核心离散思想** | **主要优势** | **典型应用** |
| --- | --- | --- | --- |
| FDM（有限差分） | 网格差商近似偏导数 | 实现简单直观 | 规则网格 PDE |
| FVM（有限体积） | 控制体边界通量平衡 | 严格局部守恒 | 计算流体力学与传热 |
| FEM（有限元） | 弱形式与分片局部基函数 | 高度适应复杂几何 | 结构力学与电磁场 |
| Spectral（谱方法） | 全局正交函数展开 | 光滑问题超高精度 | 波动传播与湍流模拟 |
| BEM（边界元） | Green 函数化为边界积分 | 离散维数降低一维 | 外域势场与声学散射 |
| DEC（离散外微积分） | 离散微分形式与上链 | 精确保持几何拓扑结构 | 几何处理与保结构仿真 |
:::

作为本部分的总结，@ref(tab-va-cheat-sheet)集中汇总了矢量分析全书最核心的微分算子、恒等式与积分定理。贯通局部微分性质、整体积分性质与广义 Stokes 定理这一“局部与整体相统一”的脉络，便真正把握了矢量分析作为现代数学与理论物理基石的精髓。

::: table {#tab-va-cheat-sheet caption="矢量分析核心算子、恒等式与积分定理速查表"}
| **类别与名称** | **核心公式** |
| --- | --- |
| 梯度与方向导数 | $\left(\nabla f\right)_i = \partial_i f$,   $D_{\mathbf{u}}f = \mathbf{u} \cdot \nabla f$ |
| 散度与旋度 | $\nabla \cdot \mathbf{F} = \partial_i F_i = \tr\mathbf{J}_{\mathbf{F}}$,   $\left(\nabla \times \mathbf{F}\right)_i = \varepsilon_{ijk}\partial_j F_k$ |
| 拉普拉斯与物质导数 | $\Delta f = \partial_i\partial_i f = \tr\mathbf{H}_f$,   $\dfrac{\mathrm{D}}{\mathrm{D}t} = \partial_t + \mathbf{v} \cdot \nabla$ |
| 一阶乘积法则 | $\nabla \cdot \left(f\mathbf{F}\right) = f\left(\nabla \cdot \mathbf{F}\right) + \mathbf{F} \cdot \nabla f$,   $\nabla \times \left(f\mathbf{F}\right) = \nabla f \times \mathbf{F} + f\left(\nabla \times \mathbf{F}\right)$ |
| 二阶核心恒等式 | $\nabla \times \nabla f = \mathbf{0}$,   $\nabla \cdot \left(\nabla \times \mathbf{F}\right) = 0$,   $\nabla \times \left(\nabla \times \mathbf{F}\right) = \nabla\left(\nabla \cdot \mathbf{F}\right) - \Delta\mathbf{F}$ |
| 梯度定理 | $\displaystyle \int_C \nabla f \cdot \mathrm{d}\mathbf{r} = f\left(B\right) - f\left(A\right)$ |
| Green 定理 | $\displaystyle \oint_{\partial D} \left(P\dif x + Q\dif y\right) = \iint_D \left(Q_x - P_y\right)\dif A$ |
| Gauss 散度定理 | $\displaystyle \oiint_{\partial V} \mathbf{F} \cdot \mathrm{d}\mathbf{S} = \iiint_V \left(\nabla \cdot \mathbf{F}\right)\dif V$ |
| 经典 Stokes 定理 | $\displaystyle \oint_{\partial S} \mathbf{F} \cdot \mathrm{d}\mathbf{r} = \iint_S \left(\nabla \times \mathbf{F}\right) \cdot \mathrm{d}\mathbf{S}$ |
| 广义 Stokes 定理 | $\displaystyle \int_M \mathrm{d}\omega = \int_{\partial M} \omega$ |
:::
