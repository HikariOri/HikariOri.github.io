---
id: ch-de-modern-numerics
title: "弱解、Sobolev 空间、变分法、数值求解与前沿拓展"
---

# 弱解、Sobolev 空间、变分法、数值求解与前沿拓展

经典微积分框架要求微分方程的解处处具有足够高阶的逐点导数，但在真实物理与工程问题中，间断初值、非光滑边界、复合材料界面与非线性激波往往令经典解根本不存在；同时，面对复杂三维几何与非线性耦合系统，闭式解析解几乎不可得。现代微分方程理论沿着两大支柱突破了经典局限：一是以分布理论、Sobolev 空间与变分法为核心的现代偏微分方程泛函分析理论[@evans-pde]；二是以有限差分、有限元、有限体积、谱方法及科学机器学习为代表的现代计算微分方程体系。本章系统梳理这两大支柱，并延伸至随机微分方程、反问题、跨学科前沿模型与全篇建模方法论。

## 弱导数、Sobolev 空间、变分法与现代 PDE 理论 {#sec-de-weak-sobolev}

### 广义解谱系、弱导数与 Sobolev 空间

为在非光滑情形下严格确立偏微分方程的适定性，现代数学针对不同方程类型建立了一套层次分明的广义解概念，归纳于@ref(tab-de-solution-types)。不同解概念之间的严格包含与正则性提升关系高度依赖算子类型与所选函数空间。

::: table {#tab-de-solution-types caption="现代偏微分方程理论中的主要解概念谱系"}
| **解的类型** | **数学定义核心思想与典型适用场景** |
| --- | --- |
| 经典解（Classical Solution） | 所需各阶偏导数逐点连续存在并逐点满足方程及定解条件 |
| 强解（Strong Solution） | 在适当 Sobolev 空间中具有所需弱导数，几乎处处满足方程 |
| 弱解（Weak Solution） | 借助分部积分将导数转移至光滑测试函数，通过积分恒等式满足方程 |
| 分布解（Distributional Solution） | 在施瓦茨广义函数（分布）对偶意义下满足微分方程 |
| 温和解（Mild Solution） | 通过算子半群或 Duhamel 积分方程 @ref(eq-de-duhamel-pde)定义的演化方程解 |
| 熵解（Entropy Solution） | 在双曲守恒律弱解基础上附加物理熵不等式，唯一选取容许激波解 |
| 黏性解（Viscosity Solution） | 利用光滑测试函数上下接触极值原理定义，专治 Hamilton–Jacobi 等完全非线性方程 |
:::

弱解理论的基石是通过分部积分定义的弱导数（Weak Derivative）[@evans-pde]。设 $\Omega \subseteq \RR^n$ 为开集，$u \in L^1_{\mathrm{loc}}\left(\Omega\right)$。若存在局部可积函数 $v \in L^1_{\mathrm{loc}}\left(\Omega\right)$，使得对一切紧支撑无限次可微测试函数 $\varphi \in C_c^\infty\left(\Omega\right)$ 均成立

$$
\int_\Omega u\left(\mathbf{x}\right)\partial_i \varphi\left(\mathbf{x}\right)\dif\mathbf{x} = -\int_\Omega v\left(\mathbf{x}\right)\varphi\left(\mathbf{x}\right)\dif\mathbf{x},
$$ {#eq-de-weak-deriv}

则称 $v$ 为 $u$ 关于 $x_i$ 的弱偏导数，记作 $\partial_i u = v$。若 $u$ 在经典意义下连续可微，则由分部积分知其弱导数与经典导数几乎处处一致；反之，不可微函数也可拥有弱导数。例如 $u\left(x\right) = \left\lvert x \right\rvert$ 在原点不可微，但其一阶弱导数为符号函数 $u'\left(x\right) = \sgn\left(x\right)$；再求一阶导数时已不再是局部可积函数，而成为作用于测试函数的狄拉克分布（Dirac Distribution）$u'' = 2\delta_0$，其分布配对定义为 $\left\langle \delta_0, \varphi \right\rangle = \int_{\RR}\delta\left(x\right)\varphi\left(x\right)\dif x = \varphi\left(0\right)$。类似地，阶跃函数 $H\left(x\right)$ 的分布导数为 $H' = \delta_0$。

基于弱导数与勒贝格空间 $L^p\left(\Omega\right)$（范数 $\left\lVert u \right\rVert_{L^p} = \left(\int_\Omega \left\lvert u \right\rvert^p\dif\mathbf{x}\right)^{1/p}$），定义 Sobolev 空间 $W^{k, p}\left(\Omega\right)$ 为所有直到 $k$ 阶弱偏导数均属于 $L^p\left(\Omega\right)$ 的函数构成的巴拿赫空间。当 $p = 2$ 时，记 $H^k\left(\Omega\right) \coloneqq W^{k, 2}\left(\Omega\right)$，其自然构成完备希尔伯特空间；特别地，一阶 Sobolev 空间 $H^1\left(\Omega\right)$ 的范数为

$$
\left\lVert u \right\rVert_{H^1\left(\Omega\right)} \coloneqq \left(\int_\Omega \left(\left\lvert u \right\rvert^2 + \left\lVert \nabla u \right\rVert^2\right)\dif\mathbf{x}\right)^{1/2}.
$$ {#eq-de-h1-norm}

将紧支撑光滑函数空间 $C_c^\infty\left(\Omega\right)$ 在 $H^1$ 范数下取完备闭包，即得零边界迹 Sobolev 空间 $H_0^1\left(\Omega\right)$，其连续对偶空间记作 $H^{-1}\left(\Omega\right)$；此外，偏微分方程正则性理论还常用到赫尔德空间 $C^{k, \alpha}\left(\Omega\right)$ 与本质有界空间 $L^\infty\left(\Omega\right)$。

### 弱形式、变分原理、Euler–Lagrange 方程与 Lax–Milgram 定理

考虑有界区域 $\Omega \subset \RR^n$ 上的齐次 Dirichlet 泊松边值问题：

$$
-\Delta u = f \quad \left(\mathbf{x} \in \Omega\right), \qquad u = 0 \quad \left(\mathbf{x} \in \partial\Omega\right),
$$ {numbered=false}

其中 $f \in L^2\left(\Omega\right)$。将方程两端乘以任意测试函数 $v \in C_c^\infty\left(\Omega\right)$，在 $\Omega$ 上积分并应用格林第一恒等式（因 $v$ 在边界为零，边界积分项自然消失），再利用稠密性延拓到 $H_0^1\left(\Omega\right)$，即得泊松方程的弱形式（Weak Formulation）：求 $u \in H_0^1\left(\Omega\right)$，使得对一切 $v \in H_0^1\left(\Omega\right)$ 成立

$$
a\left(u, v\right) \coloneqq \int_\Omega \nabla u\cdot\nabla v\dif\mathbf{x} = \int_\Omega f v\dif\mathbf{x} \eqqcolon F\left(v\right).
$$ {#eq-de-poisson-weak}

弱形式仅涉及一阶弱导数，大幅降低了对解的光滑性要求，并且与变分法（Calculus of Variations）紧密相连：定义狄利克雷能量泛函

$$
J\left[u\right] \coloneqq \frac{1}{2}\int_\Omega \left\lVert \nabla u \right\rVert^2\dif\mathbf{x} - \int_\Omega f u\dif\mathbf{x}, \qquad u \in H_0^1\left(\Omega\right).
$$ {numbered=false}

直接计算表明，对任意变分方向 $v \in H_0^1\left(\Omega\right)$，一阶变分 $\delta J\left[u; v\right] = \left.\frac{\mathrm{d} }{\mathrm{d} \varepsilon} J\left[u + \varepsilon v\right]\right\rvert_{\varepsilon=0} = \int_\Omega \nabla u\cdot\nabla v\dif\mathbf{x} - \int_\Omega f v\dif\mathbf{x}$。由于 $J$ 是严格凸二次泛函，$u^*$ 极小化 $J$ 当且仅当 $\delta J\left[u^*; v\right] = 0$ 对一切 $v \in H_0^1\left(\Omega\right)$ 成立，亦即 $u^*$ 恰好是弱形@ref(eq-de-poisson-weak)的唯一解！更一般地，对于变分泛函 $J\left[y\right] = \int_a^b L\left(x, y, y'\right)\dif x$ 或多元泛函 $J\left[u\right] = \int_\Omega F\left(\mathbf{x}, u, \nabla u\right)\dif\mathbf{x}$，驻点条件导出经典的欧拉–拉格朗日方程（Euler–Lagrange Equation）：

$$
\frac{\partial L}{\partial y} - \frac{\mathrm{d} }{\mathrm{d} x}\left(\frac{\partial L}{\partial y'}\right) = 0, \qquad F_u - \nabla\cdot F_{\nabla u} = 0.
$$ {#eq-de-euler-lagrange}

判定线性椭圆变分问题适定性的总纲是拉克斯–米尔格拉姆定理[@evans-pde]：

::: theorem {#thm-de-lax-milgram title="拉克斯–米尔格拉姆定理（Lax–Milgram Theorem）"}
设 $V$ 为实希尔伯特空间，双线性形式 $a \colon V \times V \to \RR$ 满足连续性（有界性）与强制性（椭圆性），即存在常数 $M > 0$ 与 $c > 0$ 使对一切 $u, v \in V$ 有

$$
\left\lvert a\left(u, v\right) \right\rvert \leq M\left\lVert u \right\rVert_V \left\lVert v \right\rVert_V, \qquad a\left(v, v\right) \geq c\left\lVert v \right\rVert_V^2.
$$ {numbered=false}

  则对任意连续线性泛函 $F \in V'$，存在唯一元素 $u \in V$ 满足 $a\left(u, v\right) = F\left(v\right)$（$\forall v \in V$），且满足先验稳定性估计 $\left\lVert u \right\rVert_V \leq \frac{1}{c}\left\lVert F \right\rVert_{V'}$。
:::

对有界域上的泊松弱形@ref(eq-de-poisson-weak)，借助庞加莱不等式（Poincaré Inequality）$\left\lVert v \right\rVert_{L^2\left(\Omega\right)} \leq C_P \left\lVert \nabla v \right\rVert_{L^2\left(\Omega\right)}$（$\forall v \in H_0^1\left(\Omega\right)$），可立证双线性形式 $a\left(u, v\right)$ 在 $H_0^1\left(\Omega\right)$ 上强制且连续，由@ref(thm-de-lax-milgram) 即确立弱解的存在性、唯一性与对源项 $f$ 的连续依赖性。@ref(tab-de-modern-pde-tools) 汇总了现代偏微分方程分析中不可或缺的其他核心工具。

::: table {#tab-de-modern-pde-tools caption="现代偏微分方程理论核心分析工具概览"}
| **理论工具** | **核心数学作用** |
| --- | --- |
| Poincaré 不等式 | 在零边值或零均值空间中用梯度范数控制函数自身范数，保证椭圆强制性 |
| Sobolev 嵌入与 Rellich–Kondrachov 定理 | 建立导数可积性与函数连续性/高次可积性的定量关系，并提供有界域上的紧嵌入 |
| 能量估计与先验估计 | 在求解之前建立解范数关于初边值与源项的一致界，用于唯一性与紧性极限论证 |
| 椭圆正则性理论（Elliptic Regularity） | 证明当系数、区域边界与右端项足够光滑时，弱解自动提升为高阶光滑解甚至经典解 |
| 比较原理与最大值原理 | 通过构造上下解控制非线性椭圆与抛物方程解的逐点上下界 |
| 半群理论、不动点与紧性法 | 分别处理线性演化方程、局部非线性扰动以及全局非线性近似解序列的弱收敛提取 |
:::

## ODE 与 PDE 数值求解方法及稳定性分析 {#sec-de-numerics}

### ODE 初值与边值问题的数值算法及刚性稳定性

针对一般常微分方程初值问题 $y' = f\left(t, y\right),\; y\left(t_0\right) = y_0$，在均匀时间网格 $t_n = t_0 + n h$（步长 $h > 0$）上构造离散逼近 $y_n \approx y\left(t_n\right)$。最基本的四类单步方法如下：

**(1)** 显式欧拉法（Explicit Euler）：由一阶泰勒展开得 $y_{n+1} = y_n + h f\left(t_n, y_n\right)$，单步局部截断误差 $O\left(h^2\right)$，全局误差 $O\left(h\right)$；

**(2)** 隐式欧拉法（Backward Euler）：采用右端点斜率 $y_{n+1} = y_n + h f\left(t_{n+1}, y_{n+1}\right)$，同样具有一阶全局精度，每步需用牛顿法求解代数方程，但稳定性极其优越；

**(3)** 改进欧拉法（Heun / 显式 RK2）：先作欧拉预测 $\tilde{y}_{n+1} = y_n + h f\left(t_n, y_n\right)$，再以两端点斜率均值修正 $y_{n+1} = y_n + \frac{h}{2}\bigl[f\left(t_n, y_n\right) + f\left(t_{n+1}, \tilde{y}_{n+1}\right)\bigr]$，全局误差 $O\left(h^2\right)$；

**(4)** 经典四阶龙格–库塔法（RK4）：通过区间内四次斜率加权平均实现四阶全局精度 $O\left(h^4\right)$（步长减半误差约缩至 $1 / 16$）：

$$
\begin{gathered}
        k_1 = f\left(t_n, y_n\right), \quad k_2 = f\!\left(t_n + \frac{h}{2}, y_n + \frac{h}{2} k_1\right), \\
        k_3 = f\!\left(t_n + \frac{h}{2}, y_n + \frac{h}{2} k_2\right), \quad k_4 = f\left(t_n + h, y_n + h k_3\right), \\
        y_{n+1} = y_n + \frac{h}{6}\left(k_1 + 2k_2 + 2k_3 + k_4\right).
      \end{gathered}
$$ {#eq-de-rk4}

现代科学计算普遍采用自适应步长（Adaptive Step Size）的嵌入式方法（如 Dormand–Prince RK45、DOP853 与 Bogacki–Shampine 方法），利用成对高低阶近似之差动态估计局部误差并按容差准则 $\mathrm{atol} + \mathrm{rtol}\left\lvert y \right\rvert$ 自动伸缩步长。

分析数值稳定性时，考察 Dahlquist 测试方程 $y' = \lambda y$（$\operatorname{Re}\left(\lambda\right) < 0$，记复变量 $z = h\lambda$）。单步法导出递推 $y_{n+1} = R\left(z\right) y_n$，称区域 $\left\{z \in \CC \mid \left\lvert R\left(z\right) \right\rvert \leq 1\right\}$ 为绝对稳定域。对显式欧拉法 $R\left(z\right) = 1 + z$，负实特征值要求严格步长限制 $0 < h < 2 / \left\lvert \lambda \right\rvert$；若稳定域包含整个左半复平面 $\operatorname{Re}\left(z\right) \leq 0$，称该方法 A-稳定（如隐式欧拉 $R\left(z\right) = \left(1 - z\right)^{-1}$），若还满足 $\lim_{\operatorname{Re}\left(z\right) \to -\infty}\left\lvert R\left(z\right) \right\rvert = 0$ 则称 L-稳定。当系统包含悬殊的快慢时间尺度（如 $x' = -x,\; y' = -1000y$）时，称为刚性方程（Stiff ODE）：即便快速衰减分量早已消失，显式方法仍被迫取极小步长以防数值爆炸，必须改用隐式或半隐式刚性求解器（如隐式欧拉、后向差分多步法 BDF、隐式龙格–库塔 Radau IIA、线性隐式 Rosenbrock 法或自动切换器 LSODA）。

针对特殊结构系统，还有两类不可或缺的算法思想：对于长时间模拟哈密顿系统（如天体轨道与分子动力学），辛积分器（Symplectic Integrator，如辛欧拉与 Velocity Verlet）虽局部阶数不高，却精确保持离散辛结构，使能量误差长期有界振荡而不漂移；此外，多步法（Adams–Bashforth/Moulton）、指数积分器、IMEX 分裂法与事件检测（Event Detection）也广泛应用。而对于常微分方程边值问题，常用方法包括将 BVP 转为含参 IVP 再配以求根的打靶法（Shooting Method）、分段多项式配置法（Collocation Method）以及直接离散为代数方程组的有限差分与有限元法。

### PDE 数值离散框架与 Lax 等价定理

偏微分方程的数值计算需要协同离散空间与时间，形成了四大主流离散范式：

第一，有限差分法（Finite Difference Method, FDM）利用泰勒展开在离散网格点上以差商逼近偏导数：一阶前向/后向差分具有一阶精度 $O\left(h\right)$，一阶中心差分 $\frac{u_{i+1} - u_{i-1}}{2h}$ 与二阶中心差分 $\frac{u_{i+1} - 2u_i + u_{i-1}}{h^2}$ 均具二阶精度 $O\left(h^2\right)$；二维等距网格上的拉普拉斯五点模板为 $\Delta_h u_{i, j} = \frac{u_{i+1, j} + u_{i-1, j} + u_{i, j+1} + u_{i, j-1} - 4u_{i, j}}{h^2}$。对一维热方程 $u_t = \alpha u_{xx}$，前向时间中心空间（FTCS）格式写作

$$
u_i^{n+1} = u_i^n + r\left(u_{i+1}^n - 2u_i^n + u_{i-1}^n\right), \qquad r \coloneqq \frac{\alpha\Delta t}{\Delta x^2}.
$$ {#eq-de-ftcs}

借助冯·诺依曼稳定性分析（Von Neumann Analysis），代入傅里叶模态 $u_i^n = G^n \mathrm{e}^{\mathrm{i} k i\Delta x}$ 得放大因子 $G = 1 - 4r\sin^2\left(k\Delta x / 2\right)$，稳定条件 $\left\lvert G \right\rvert \leq 1$ 严格要求扩散傅里叶数满足 $r \leq 1 / 2$（即 $\Delta t \leq \Delta x^2 / \left(2\alpha\right)$；二维等距网格收紧为 $r \leq 1 / 4$）。为克服严苛的显式步长限制，Crank–Nicolson 格式对新旧时间层空间差分取梯形平均：

$$
\left(\mathbf{I} - \frac{\alpha\Delta t}{2}\mathbf{L}_h\right)\mathbf{u}^{n+1} = \left(\mathbf{I} + \frac{\alpha\Delta t}{2}\mathbf{L}_h\right)\mathbf{u}^n,
$$ {numbered=false}

它在时间与空间上均达二阶精度且对标准热方程无条件稳定（每步仅需解三对角线性系统），但需谨记“无条件稳定”不等于大步长下无振荡或高精度。

第二，有限元法（Finite Element Method, FEM）直接建立在弱形@ref(eq-de-poisson-weak)之上：将复杂计算区域剖分为三角形或四面体单元，在有限维分段多项式基函数 $\left\{\phi_1, \dots, \phi_N\right\}$ 空间中设近似解 $u_h = \sum_{j=1}^N U_j \phi_j$，依次取测试函数 $v = \phi_i$ 即得稀疏对称正定线性方程组

$$
\mathbf{K}\mathbf{U} = \mathbf{F}, \qquad K_{i j} = \int_\Omega \nabla\phi_i\cdot\nabla\phi_j\dif\mathbf{x}, \quad F_i = \int_\Omega f\phi_i\dif\mathbf{x},
$$ {#eq-de-fem-sys}

其中 $\mathbf{K}$ 为刚度矩阵，$\mathbf{F}$ 为载荷向量。FEM 天然适配任意复杂几何边界、非结构网格加密与多物理场耦合。

第三，有限体积法（Finite Volume Method, FVM）针对积分守恒律 @ref(eq-de-conservation-law)在每个控制体积 $\Omega_i$ 上应用散度定理，以单元均值更新：一维格式写作 $\bar{u}_i^{n+1} = \bar{u}_i^n - \frac{\Delta t}{\Delta x}\left(F_{i+1/2} - F_{i-1/2}\right)$。由于相邻控制体共享同一界面数值通量（如迎风通量、Rusanov 通量或 Godunov 通量），FVM 在离散层面严格保持质量、动量与能量守恒，是计算流体力学（CFD）的支柱方法。

第四，谱方法（Spectral Method）采用全局正交基（周期问题用傅里叶基，非周期区间用 Chebyshev 或 Legendre 多项式）展开解；对光滑解析问题可达指数级“谱精度”，但遇激波或复杂区域易产生吉布斯振荡。此外，线法（Method of Lines, MOL）先仅离散空间将偏微分方程转化为大型常微分方程组 $\frac{\mathrm{d} \mathbf{u}}{\mathrm{d} t} = \mathbf{A}_h \mathbf{u}$（扩散方程空间离散常呈强刚性），再直接调用成熟 ODE 求解器推进时间。@ref(tab-de-pde-num-compare) 对比了各主流数值方法及衍生前沿技术。

::: table {#tab-de-pde-num-compare caption="偏微分方程主流数值离散方法综合对比"}
| **数值方法** | **核心思想与主要优势** | **主要局限与注意事项** |
| --- | --- | --- |
| 有限差分法（FDM） | 网格点差商逼近导数；直观简单、规则域效率高 | 复杂曲线边界与非均匀网格处理困难 |
| 有限元法（FEM） | 基于弱形式与单元基函数；几何灵活、误差理论完备 | 网格生成与刚度矩阵组装较复杂 |
| 有限体积法（FVM） | 控制体通量平衡；严格离散守恒、擅长激波与流体 | 高阶重构格式设计与分析较复杂 |
| 谱方法（Spectral） | 全局正交基展开；光滑解可达指数收敛精度 | 对间断（Gibbs 现象）与复杂几何敏感 |
| 边界元法（BEM） | 借基本解将体域积分化归边界；可降一维离散 | 仅适用于已知基本解的线性算子，矩阵稠密 |
| 间断 Galerkin（DG） | 融合 FEM 局部高阶与 FVM 数值通量；适合并行 | 单元间自由度重复，存储与计算量较大 |
| 物理信息神经网络（PINN） | 自动微分约束残差；易于融合观测数据与高维反演 | 优化训练困难，难以保证严格收敛与高阶精度 |
:::

在数值偏微分方程的收敛性分析中，相容性（Consistency，网格趋零时离散格式逼近原方程）、稳定性（Stability，舍入与初值误差不被无界放大）与收敛性（Convergence，$u_h \to u$）构成三大支柱。对于适定线性初值问题及其相容线性有限差分格式，拉克斯等价定理（Lax Equivalence Theorem）指出：稳定性等价于收敛性，常简述为“相容性 $+$ 稳定性 $\Longrightarrow$ 收敛性”（注意非线性格式不能无条件套用）。对于双曲型输运与波动方程，显式格式还必须满足物理因果律决定的 Courant–Friedrichs–Lewy（CFL）必要条件——数值依赖域必须包含真实物理依赖域，例如一维线性平流显式迎风格式要求库朗数

$$
C \coloneqq \frac{\left\lvert c \right\rvert\Delta t}{\Delta x} \leq 1.
$$ {numbered=false}

（关于从一维线性对流、扩散、Burgers 方程到二维 Navier–Stokes 方程的完整有限差分编程实现与 CFL 稳定性数值实验，参见实践教程 @ref(cfd-python::ch-01-step-1-linear-convection, text="CFD Python: 12 Steps to Navier–Stokes")。）工程实践中，还须统筹控制数值扩散（人为抹平陡峭波前）与数值色散（不同波数产生虚假相速度振荡），并结合网格收敛性验证、Richardson 外推、自适应网格加密（AMR）、后验误差估计、多重网格（Multigrid）预处理与 Krylov 子空间迭代求解大型稀疏离散系统。

## 随机微分方程、反问题、科学机器学习与建模总览 {#sec-de-frontiers}

### 随机微分方程、金融偏微分方程与广义高阶模型

当连续时间动态系统受到白噪声随机驱动时，确定性常微分方程推广为随机微分方程（Stochastic Differential Equation, SDE）：

$$
\mathrm{d}X_t = b\left(t, X_t\right)\dif t + \sigma\left(t, X_t\right)\dif W_t,
$$ {numbered=false}

其中 $W_t$ 为标准布朗运动。因布朗运动轨道几乎处处不可微，SDE 必须在 Itô 或 Stratonovich 随机积分意义下理解。金融数学中无分红资产价格常由几何布朗运动（GBM）$\mathrm{d}S_t = \mu S_t\dif t + \sigma S_t\dif W_t$ 建模，应用 Itô 引理对 $\ln S_t$ 求微分即得显式解

$$
S_t = S_0 \exp\!\left[\left(\mu - \frac{\sigma^2}{2}\right)t + \sigma W_t\right].
$$ {numbered=false}

另一核心随机过程是刻画利率与均值回归现象的 Ornstein–Uhlenbeck（OU）过程 $\mathrm{d}X_t = \theta\left(\mu - X_t\right)\dif t + \sigma\dif W_t$（$\theta > 0$），其条件期望 $\mathbb{E}\left[X_t \mid X_0\right] = \mu + \left(X_0 - \mu\right)\mathrm{e}^{-\theta t}$ 严格遵循一阶线性衰减 ODE，长期收敛至高斯平稳分布 $\mathcal{N}\bigl(\mu, \sigma^2 / \left(2\theta\right)\bigr)$。

随机过程与确定性偏微分方程之间存在三条深刻的对偶桥梁：第一，SDE 轨道的概率密度 $p\left(x, t\right)$ 满足确定性抛物型福克–普朗克方程（Fokker–Planck / Kolmogorov 前向方程）

$$
p_t = -\frac{\partial }{\partial x}\bigl(b\left(x, t\right) p\bigr) + \frac{1}{2}\frac{\partial^{2} }{\partial x^{2}}\bigl(\sigma^2\left(x, t\right) p\bigr).
$$ {numbered=false}

第二，无套利对冲原理导出衍生品价值 $V\left(S, t\right)$ 满足经典的布莱克–斯科尔斯（Black–Scholes）偏微分方程：

$$
V_t + \frac{1}{2}\sigma^2 S^2 V_{SS} + r S V_S - r V = 0, \qquad V\left(S, T\right) = \max\left(S - K, 0\right).
$$ {#eq-de-black-scholes}

经由对数价格 $x = \ln\left(S / K\right)$、时间反演 $\tau = T - t$ 与适当指数因子代换，@ref(eq-de-black-scholes)严格化归为标准一维热传导方程，直接导出欧式看涨期权闭式解 $C = S N\left(d_1\right) - K\mathrm{e}^{-r\left(T - t\right)} N\left(d_2\right)$，其中 $d_1 = \frac{\ln\left(S / K\right) + \left(r + \sigma^2 / 2\right)\left(T - t\right)}{\sigma\sqrt{T - t}}$，$d_2 = d_1 - \sigma\sqrt{T - t}$。第三，费曼–卡茨公式（Feynman–Kac Formula）指出，终端值偏微分方程 $u_t + \mathcal{L} u - r u + f = 0,\; u\left(T, \mathbf{x}\right) = g\left(\mathbf{x}\right)$（其中扩散生成元 $\mathcal{L} u = \mathbf{b}\cdot\nabla u + \frac{1}{2}\tr\bigl(\boldsymbol{\sigma}\boldsymbol{\sigma}^{\mathsf{T}} D^2 u\bigr)$）的解可表示为扩散过程的条件期望：

$$
u\left(t, \mathbf{x}\right) = \EE_{t, \mathbf{x}}\!\left[\mathrm{e}^{-\int_t^T r_s\dif s} g\left(\mathbf{X}_T\right) + \int_t^T \mathrm{e}^{-\int_t^s r_\tau\dif\tau} f\left(s, \mathbf{X}_s\right)\dif s\right],
$$ {numbered=false}

从而打通了偏微分方程确定性求解与蒙特卡洛随机模拟两大计算路径。

除随机微分方程外，复杂系统建模还催生了五类高阶微分方程前沿分支：微分代数方程（DAE，$F\left(t, \mathbf{y}, \dot{\mathbf{y}}\right) = \mathbf{0}$，同时耦合微分演化与代数约束，代数变量初值须满足相容性）；时滞微分方程（DDE，$\dot{x}\left(t\right) = f\left(x\left(t\right), x\left(t - \tau\right)\right)$，需指定区间 $\left[-\tau, 0\right]$ 上的完整历史函数，对应无穷维相空间与超越特征方程）；分数阶微分方程（FDE，如 Caputo 导数 ${}^{\mathrm{C}} D_t^\alpha f\left(t\right) = \frac{1}{\Gamma\left(1 - \alpha\right)}\int_0^t \frac{f'\left(s\right)}{\left(t - s\right)^\alpha}\dif s$，$0 < \alpha < 1$，内禀非局部历史记忆效应，衰减解由 Mittag–Leffler 函数 $E_\alpha\left(-k t^\alpha\right)$ 给出）；随机偏微分方程（SPDE，如时空噪声驱动的随机热方程 $\mathrm{d}u = \alpha\Delta u\dif t + \sigma\dif W_t$）；以及同时含微分与卷积积分核的积分微分方程（用于黏弹性与跳跃扩散模型）。

### 反问题、伴随方法与科学机器学习

传统正问题是由已知方程、参数与初边值求解状态；而反问题（Inverse Problem）则是根据带噪声的部分观测数据 $\left\{y_i\right\}$ 反推未知物理参数、初始状态或隐藏源项（如由温度观测反演热扩散率 $\alpha$）。反问题往往严重不适定，通常转化为带正则化项的 PDE 约束优化问题

$$
\min_{\alpha} \sum_{i=1}^N \left\lvert u_\alpha\left(\mathbf{x}_i, t_i\right) - y_i \right\rvert^2 + \lambda R\left(\alpha\right),
$$ {numbered=false}

结合 Tikhonov 正则化、贝叶斯推断、卡尔曼滤波数据同化与伴随梯度法求解。

近年来，微分方程与深度学习的深度融合催生了科学机器学习（SciML）三大核心范式：

**(1)** 神经常微分方程（Neural ODE）与伴随灵敏度法：将残差网络 $h_{n+1} = h_n + f_\theta\left(h_n\right)$ 视为显式欧拉步并取连续深度极限，得到由神经网络参数化的连续动力学 $\frac{\mathrm{d} \mathbf{h}}{\mathrm{d} t} = \mathbf{f}_\theta\left(\mathbf{h}\left(t\right), t\right)$。对终端损失 $J = \ell\bigl(\mathbf{h}\left(T\right)\bigr)$，定义伴随状态 $\mathbf{a}\left(t\right) \coloneqq \nabla_{\mathbf{h}\left(t\right)} J$，通过反向求解伴随方程

$$
\dot{\mathbf{a}} = -\left(\frac{\partial \mathbf{f}_\theta}{\partial \mathbf{h}}\right)^{\mathsf{T}}\mathbf{a}, \qquad \mathbf{a}\left(T\right) = \nabla_{\mathbf{h}}\ell\bigl(\mathbf{h}\left(T\right)\bigr),
$$ {numbered=false}

  即可按 $\nabla_\theta J = \int_0^T \left(\frac{\partial \mathbf{f}_\theta}{\partial \theta}\right)^{\mathsf{T}}\mathbf{a}\left(t\right)\dif t$ 以常数内存开销计算参数梯度。

**(2)** 物理信息神经网络（PINN）：用神经网络 $u_\theta\left(\mathbf{x}, t\right)$ 直接逼近 PDE 解，借助自动微分计算偏导残差 $R_\theta$，最小化综合损失 $\mathcal{L} = \lambda_r\mathcal{L}_{\mathrm{PDE}} + \lambda_i\mathcal{L}_{\mathrm{IC}} + \lambda_b\mathcal{L}_{\mathrm{BC}} + \lambda_d\mathcal{L}_{\mathrm{Data}}$。PINN 便于融合稀疏观测，但对刚性、激波与高频多尺度问题往往存在训练收敛瓶颈，并不必然优于传统 FEM/FVM。

**(3)** 神经算子（Neural Operator）：突破单实例求解，直接学习无穷维函数空间间的解算子映射 $\mathcal{G}_\theta \colon a\left(\mathbf{x}\right) \mapsto u\left(\mathbf{x}\right)$，代表架构包括 DeepONet（Branch–Trunk 结构）、傅里叶神经算子（FNO）、图神经算子（GNO）以及从数据中稀疏辨识控制方程的 SINDy 框架。

### 建模方法论、无量纲化与核心公式速查

从现实世界提炼并求解微分方程模型，可遵循一条系统化的工作流：首先明确状态变量与独立变量个数（决定采用 ODE 还是 PDE）；其次依据守恒律、牛顿定律、本构关系或随机机制建立微分方程并配齐初边值条件，检验 Hadamard 适定性；再次实施无量纲化（Nondimensionalization）以压缩参数维度、揭示主导物理机制并改善数值条件数（常见无量纲数包括表征惯性/黏性比的雷诺数 $\mathrm{Re}$、对流/扩散比的佩克莱数 $\mathrm{Pe}$、无量纲扩散时间傅里叶数 $\mathrm{Fo}$、内阻/对流热阻比的毕奥数 $\mathrm{Bi}$、流速/声速比的马赫数 $\mathrm{Ma}$、库朗数 $C$ 与阻尼比 $\zeta$）；随后依据方程结构选用解析或数值工具；最后务必通过残差检验、守恒律核查、网格收敛性测试与常见误区排查（如防漏除以未知函数产生的平衡解、勿将变系数线性方程误判为非线性、区分稳定与渐近稳定、区分无条件稳定与计算精度）验证结论的可靠性。@ref(tab-de-formula-summary) 集中汇编了本篇常微分方程与偏微分方程的核心公式，便于研习与检索。

::: table {#tab-de-formula-summary caption="常微分方程与偏微分方程核心公式速查表"}
| **ODE 核心条目** | **数学公式** | **PDE 核心条目** | **数学公式** |
| --- | --- | --- | --- |
| 积分因子 | $\mu = \exp\bigl(\int P\dif x\bigr)$ | 拉普拉斯 / 泊松 | $\Delta u = 0$；$-\Delta u = f$ |
| Logistic 方程 | $P' = r P\left(1 - P / K\right)$ | 热传导方程 | $u_t = \alpha\Delta u$ |
| 常系数特征方程 | $a r^2 + b r + c = 0$ | 波动方程 | $u_{tt} = c^2\Delta u$ |
| 矩阵指数解 | $\mathbf{x}\left(t\right) = \mathrm{e}^{\mathbf{A}t}\mathbf{x}_0$ | 输运 / Burgers | $u_t + c u_x = 0$；$u_t + u u_x = \nu u_{xx}$ |
| 局部线性化 | $\delta\dot{\mathbf{x}} = \mathbf{J}\left(\mathbf{x}^*\right)\delta\mathbf{x}$ | 守恒律与 R–H | $u_t + f\left(u\right)_x = 0$；$s = \frac{\Delta f}{\Delta u}$ |
| Lyapunov 导数 | $\dot{V} = \nabla V^{\mathsf{T}}\mathbf{f}$ | 薛定谔方程 | $\mathrm{i}\hbar\psi_t = -\frac{\hbar^2}{2m}\Delta\psi + V\psi$ |
| Grönwall 估计 | $u\left(t\right) \leq a\mathrm{e}^{L t}$ | 哈密顿–雅可比 | $S_t + H\left(\mathbf{x}, \nabla S, t\right) = 0$ |
| Sturm–Liouville | $-\left(p y'\right)' + q y = \lambda w y$ | Black–Scholes | $V_t + \frac{1}{2}\sigma^2 S^2 V_{SS} + r S V_S - r V = 0$ |
| 显式 Euler / RK4 | $y_{n+1} = y_n + h f_n$；@ref(eq-de-rk4) | 泊松弱形式 | $\int_\Omega \nabla u\cdot\nabla v\dif\mathbf{x} = \int_\Omega f v\dif\mathbf{x}$ |
:::
