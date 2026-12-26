---
id: ch-la-advanced
title: "高级线性代数专题与跨学科应用"
---

# 高级线性代数专题与跨学科应用

先用开篇的两组测量检验可逆矩阵定理。再按需要选读外代数、李群和无限维空间。最后用图形学中的法向量说明，变换点和变换垂直方向为什么需要两种矩阵。

## 线性代数核心定理体系与可逆矩阵定理 {#sec-la-core-theorems}

::: theorem {#thm-la-invertible-equiv title="可逆矩阵等价定理（Invertible Matrix Theorem）"}
对任意实方阵 $\mathbf{A} \in \RR^{n \times n}$，以下八条命题两两等价：

$$
\begin{aligned}
\mathbf A\text{ 可逆}
&\iff \det\left(\mathbf A\right)\ne0\\
&\iff \rank\left(\mathbf A\right)=n\\
&\iff \ker\left(\mathbf A\right)=\left\{\mathbf0\right\}\\
&\iff \operatorname{Col}\left(\mathbf A\right)=\RR^n\\
&\iff 0\notin\sigma\left(\mathbf A\right)\\
&\iff \sigma_{\min}\left(\mathbf A\right)>0\\
&\iff \mathbf A^{\mathsf T}\mathbf A\succ\mathbf0.
\end{aligned}
$$ {#eq-la-invertible-equiv}
:::

::: proof
消元时每列都有主元，等价于方阵满秩、核为零、每个右端都有唯一解。此时化简到单位阵的初等行变换给出逆。由行列式在三类行变换下的性质，方阵满秩也等价于行列式非零。

核中有非零向量恰好意味着 $0$ 为特征值。由奇异值分解，核为零等价于最小奇异值为正。最后，$\mathbf x^{\mathsf T}\mathbf A^{\mathsf T}\mathbf A\mathbf x=\left\|\mathbf A\mathbf x\right\|_2^2$，它对所有非零向量都为正恰好要求核为零。
:::

::: example {#ex-la-check-invertibility title="同一处改动怎样影响八种判断？"}
把 @ref(ex-la-first-elimination) 中系数矩阵右下角的 $3$ 改成 $4$。第二个主元从 $-1$ 变成 $0$，行列式也从 $-1$ 变成 $0$。新矩阵把 $\left(-2,1\right)^{\mathsf T}$ 送到零，故零是特征值，最小奇异值也为零。要判定不可逆，找到这个非零输入就已经足够。
:::

@ref(tab-la-core-theorems) 按问题列出前面用过的判断方法。

::: table {#tab-la-core-theorems caption="线性代数核心定理体系总览"}
| **定理名称** | **核心数学内容** |
| --- | --- |
| 基扩张定理 | 任意线性无关向量组皆可扩充为向量空间的一组基 |
| 施泰尼茨交换引理 | 线性无关向量个数不超过张成集大小，奠定维数唯一性 |
| 秩–零度定理（@ref(thm-la-rank-nullity-map)） | $\dim\left(\im T\right) + \dim\left(\ker T\right) = \dim\left(V\right)$ |
| 线性代数基本定理（@ref(thm-la-four-subspaces)） | 四大基本子空间的维数与正交直和关系 |
| 可逆矩阵定理（@ref(thm-la-invertible-equiv)） | 方阵可逆的代数、几何与谱等价判据链 |
| 柯西–施瓦茨不等式（@ref(thm-la-cauchy-schwarz)） | $\left\lvert \left\langle \mathbf{u}, \mathbf{v} \right\rangle \right\rvert \leq \left\lVert \mathbf{u} \right\rVert\left\lVert \mathbf{v} \right\rVert$ |
| 正交投影定理（@ref(thm-la-projection)） | 正交投影给出有限维子空间中距离最近且唯一的逼近点 |
| Gram–Schmidt 定理（@ref(thm-la-gram-schmidt)） | 由任意线性无关向量组递推构造标准正交基 |
| 谱定理（@ref(thm-la-spectral)） | 实对称矩阵可正交对角化；复正规矩阵可酉对角化 |
| 凯莱–哈密顿定理（@ref(thm-la-cayley-hamilton)） | 任意方阵满足自身特征多项式 $p_{\mathbf{A}}\left(\mathbf{A}\right) = \mathbf{0}$ |
| 西尔维斯特判据（@ref(thm-la-sylvester)） | 实对称矩阵正定当且仅当全部顺序主子式严格大于零 |
| 西尔维斯特惯性定律 | 实对称矩阵合同变换保持正、负、零惯性指数不变 |
| 奇异值分解定理（@ref(thm-la-svd)） | 任意实矩阵均存在 $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$ |
| Eckart–Young–Mirsky 定理（@ref(thm-la-eckart-young)） | 截断 SVD 在谱范数与 Frobenius 范数下均为最优低秩近似 |
| 库朗–菲舍尔极小极大定理（@ref(thm-la-courant-fischer)） | 用子空间上的瑞利商极值刻画实对称矩阵各阶特征值 |
| 舒尔三角化定理（@ref(thm-la-schur)） | 任意复方阵均酉相似于上三角矩阵 |
| 盖尔圆定理（Gershgorin） | 方阵的全部复特征值落于以对角元为心、非对角行和为半径的圆盘之并内 |
| 佩龙–弗罗贝尼乌斯定理（Perron–Frobenius） | 不可约非负矩阵存在正的主导实特征值及正特征向量 |
:::

若从集合包含关系俯瞰整个矩阵家族及其对应的分解工具，Kenji Hiranabe 绘制的「矩阵世界」全景图（@ref(fig-la-matrix-world)）清晰地呈现了从一般矩形矩阵（$\mathbf{A} = \mathbf{C}\mathbf{R}$ 与 SVD $\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^{\mathsf{T}}$）逐层收窄至方阵（$\mathbf{A} = \mathbf{L}\mathbf{U}$ 与 $\mathbf{A} = \mathbf{Q}\mathbf{R}$）、可对角化矩阵（$\mathbf{A} = \mathbf{X}\boldsymbol{\Lambda}\mathbf{X}^{-1}$；不可对角化则归于若尔当标准形）、正规矩阵（$\mathbf{A}^{\mathsf{T}}\mathbf{A} = \mathbf{A}\mathbf{A}^{\mathsf{T}}$）、对称/正交/半正定/正定/投影/置换与对角矩阵的层级谱系[@hiranabe-art-la]。阅读该图时须附注一处复数域细节：图中正规矩阵（如实旋转矩阵与反对称矩阵）一般须在**复数域上借助酉矩阵对角化**（$\mathbf{A} = \mathbf{U}\boldsymbol{\Lambda}\mathbf{U}^{\mathrm{H}}$），而实正交对角化 $\mathbf{S} = \mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^{\mathsf{T}}$ 恰刻画实对称矩阵。

![线性代数中的矩阵世界全景图：各类矩阵家族的包含层级与对应分解（引自 Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu，CC BY-NC 4.0）](../assets/figures/la_matrix_world.png) {#fig-la-matrix-world caption="线性代数中的矩阵世界全景图：各类矩阵家族的包含层级与对应分解（图源：Kenji Hiranabe《The Art of Linear Algebra》，中译 Kefang Liu）"}

对于希望进一步深造的读者，入门直觉与几何图像首推 Strang 的《Introduction to Linear Algebra》[@strang-la] 以及 Kenji Hiranabe 配图整理的《The Art of Linear Algebra》[@hiranabe-art-la]；抽象算子与无行列式谱理论推崇 Axler 的《Linear Algebra Done Right》[@axler-ladw]；高阶矩阵不等式与谱扰动理论的权威参考为 Horn 与 Johnson 的《Matrix Analysis》[@horn-johnson-matrix]；工程推导与机器学习数学可常备 Petersen 与 Pedersen 的《The Matrix Cookbook》[@petersen-matrix-cookbook]、Deisenroth 等人的《Mathematics for Machine Learning》[@deisenroth-mml]以及 Boyd 与 Vandenberghe 的《Convex Optimization》[@boyd-vandenberghe-convex]。

## 高级线性代数结构导引 {#sec-la-adv-topics}

### 外代数、双线性型与广义特征值问题

普通张量积不施加对称性约束；若在向量空间 $V$ 上构造反对称的楔积（Wedge Product / Exterior Product）$\wedge$，要求满足反交换律 $\mathbf{u} \wedge \mathbf{v} = -\mathbf{v} \wedge \mathbf{u}$ 与幂零性 $\mathbf{v} \wedge \mathbf{v} = 0$，便得到格拉斯曼外代数（Exterior Algebra）$\bigwedge V = \bigoplus_{k=0}^n \bigwedge^k V$。其中 $\bigwedge^2 V$ 的元素称为双向量（Bivector），刻画二维有向面积元；一般 $k$-重向量 $\mathbf{v}_1 \wedge \dots \wedge \mathbf{v}_k$ 刻画 $k$ 维有向体积元，恰好为零当且仅当这 $k$ 个向量线性相关，而线性算子在最高外幂 $\bigwedge^n V$ 上诱导的标量缩放倍率正是其行列式。在配备内积与定向的 $n$ 维空间中，霍奇星算子（Hodge Star Operator）建立同构 $\star \colon \bigwedge^k V \to \bigwedge^{n-k} V$；三维欧氏空间中经典的向量叉积，本质上正是双向量楔积的霍奇对偶：$\mathbf{a} \times \mathbf{b} = \star\left(\mathbf{a} \wedge \mathbf{b}\right)$。将外代数逐点附着于光滑流形的余切空间上，便导出微积分与电磁学中统一的微分形式（Differential Forms）理论。

在推广内积的方向上，定义在实向量空间上的双线性型（Bilinear Form）形如 $B\left(\mathbf{x}, \mathbf{y}\right) = \mathbf{x}^{\mathsf{T}} \mathbf{A} \mathbf{y}$，在复向量空间上对应的半双线性型（Sesquilinear Form）形如 $B\left(\mathbf{x}, \mathbf{y}\right) = \mathbf{x}^{\mathrm{H}} \mathbf{A} \mathbf{y}$。当矩阵 $\mathbf{A}$ 实对称（或埃尔米特）且正定时，它们还原为标准内积；当 $\mathbf{A}$ 反对称且非退化时，诱导出哈密顿力学中的辛结构（Symplectic Form）；当 $\mathbf{A}$ 对称但不定时，诱导出狭义相对论中的闵可夫斯基伪欧氏度量。

在结构力学振动分析、有限元离散以及统计学的线性判别分析（LDA）中，经常出现带有质量或度规矩阵 $\mathbf{B}$ 的广义特征值问题（Generalized Eigenvalue Problem）：

$$
\mathbf{A}\mathbf{v} = \lambda \mathbf{B}\mathbf{v}, \qquad \mathbf{v} \neq \mathbf{0}.
$$ {#eq-la-gen-eigen}

当 $\mathbf{B}$ 可逆时它等价于标准特征值问题 $\mathbf{B}^{-1} \mathbf{A} \mathbf{v} = \lambda \mathbf{v}$；更常见且性质最优良的情形是 $\mathbf{A}$ 实对称且 $\mathbf{B} \succ \mathbf{0}$，此时借助 Cholesky 分解 $\mathbf{B} = \mathbf{L} \mathbf{L}^{\mathsf{T}}$ 与变量替换 $\mathbf{y} = \mathbf{L}^{\mathsf{T}} \mathbf{v}$， @ref(eq-la-gen-eigen) 转化为保持对称性的标准问题 $\left(\mathbf{L}^{-1} \mathbf{A} \mathbf{L}^{-\mathsf{T}}\right)\mathbf{y} = \lambda \mathbf{y}$，从而保证全部广义特征值为实数，且广义特征向量满足加权正交性 $\mathbf{v}_i^{\mathsf{T}} \mathbf{B} \mathbf{v}_j = \delta_{ij}$，对应广义瑞利商 $R_{\mathbf{A}, \mathbf{B}}\left(\mathbf{v}\right) = \left(\mathbf{v}^{\mathsf{T}} \mathbf{A} \mathbf{v}\right) / \left(\mathbf{v}^{\mathsf{T}} \mathbf{B} \mathbf{v}\right)$ 的极值。

### 矩阵李群、李代数与四元数 {#sec-la-lie-quaternions}

连续对称变换的全体在矩阵乘法下既构成抽象代数中的群，又构成光滑微分流形，这便是矩阵李群（Matrix Lie Groups）。最经典的七类矩阵李群归纳于 @ref(tab-la-lie-groups)。

::: table {#tab-la-lie-groups caption="经典矩阵李群的定义与典型应用领域"}
| **矩阵李群** | **集合定义** | **典型应用** |
| --- | --- | --- |
| $\mathrm{GL}\left(n, \RR\right)$ | 全体 $n$ 阶可逆实方阵（$\det\left(\mathbf{A}\right) \neq 0$） | 一般可逆线性变换 |
| $\mathrm{SL}\left(n, \RR\right)$ | $\det\left(\mathbf{A}\right) = 1$ 的实方阵 | 保持有向体积的变换 |
| $\mathrm{O}\left(n\right)$ | $\mathbf{A}^{\mathsf{T}} \mathbf{A} = \mathbf{I}_n$ 的实正交阵 | 正交变换（含旋转与反射） |
| $\mathrm{SO}\left(n\right)$ | $\mathbf{A}^{\mathsf{T}} \mathbf{A} = \mathbf{I}_n$ 且 $\det\left(\mathbf{A}\right) = 1$ | 保定向刚体旋转 |
| $\mathrm{SE}\left(n\right)$ | 旋转与平移构成的刚体欧氏运动群 | 机器人学、SLAM 与计算机视觉 |
| $\mathrm{U}\left(n\right)$ / $\mathrm{SU}\left(n\right)$ | 酉矩阵群 / 行列式为 $1$ 的特殊酉群 | 量子力学演化与粒子物理规范场论 |
| $\mathrm{Sp}\left(2n, \RR\right)$ | 保持标准反对称辛形式 $\mathbf{A}^{\mathsf{T}} \mathbf{J} \mathbf{A} = \mathbf{J}$ 的实方阵 | 经典哈密顿力学相空间演化 |
:::

以三维刚体运动为例，三维特殊正交群 $\mathrm{SO}\left(3\right)$ 与特殊欧氏群 $\mathrm{SE}\left(3\right)$ 分别定义为

$$
\mathrm{SO}\left(3\right) = \left\{\mathbf{R} \in \RR^{3 \times 3} \mid \mathbf{R}^{\mathsf{T}} \mathbf{R} = \mathbf{I}_3,\; \det\left(\mathbf{R}\right) = 1\right\},
  \qquad
  \mathrm{SE}\left(3\right) = \left\{\begin{bmatrix} \mathbf{R} & \mathbf{t} \\ \mathbf{0}^{\mathsf{T}} & 1 \end{bmatrix} \mid \mathbf{R} \in \mathrm{SO}\left(3\right),\; \mathbf{t} \in \RR^3\right\}.
$$ {numbered=false}

矩阵李群在单位矩阵 $\mathbf{I}$ 处的切空间构成对应的矩阵李代数（Lie Algebra），它是一个配备反对称双线性李括号 $\left[\mathbf{A}, \mathbf{B}\right] = \mathbf{A}\mathbf{B} - \mathbf{B}\mathbf{A}$（满足雅可比恒等式）的线性空间。例如，$\mathrm{SO}\left(3\right)$ 的李代数正是全体 $3 \times 3$ 反对称矩阵空间 $\mathfrak{so}\left(3\right) = \left\{\mathbf{A} \in \RR^{3 \times 3} \mid \mathbf{A}^{\mathsf{T}} = -\mathbf{A}\right\}$。将角速度轴角向量 $\boldsymbol{\omega} = \left(\omega_1, \omega_2, \omega_3\right)^{\mathsf{T}}$ 映为反对称帽矩阵 $\left[\boldsymbol{\omega}\right]_\times$，矩阵指数映射 $\mathbf{R} = \exp\left(\left[\boldsymbol{\omega}\right]_\times\right)$（罗德里格斯旋转公式）将平直线性空间 $\mathfrak{so}\left(3\right)$ 局部微分同胚地映入弯曲流形 $\mathrm{SO}\left(3\right)$，使姿态估计与轨迹优化可在切空间内执行无约束迭代。

与三维旋转密切相关的另一代数工具是哈密顿四元数（Quaternion）$q = w + x i + y j + z k$，虚部基元满足乘法规则 $i^2 = j^2 = k^2 = ijk = -1$。全体单位四元数（$\left\lVert q \right\rVert = 1$）在四元数乘法下同构于 $\mathrm{SU}\left(2\right)$，构成 $\mathrm{SO}\left(3\right)$ 的二重覆盖：绕单位轴 $\mathbf{u}$ 逆时针旋转角 $\theta$ 对应单位四元数 $q = \cos\left(\theta / 2\right) + \sin\left(\theta / 2\right)\left(u_x i + u_y j + u_z k\right)$，三维纯虚四元数向量经共轭作用 $\mathbf{v}' = q \mathbf{v} q^{-1}$ 实现无万向节死锁（Gimbal Lock）且便于球面线性插值（SLERP）的刚体旋转（关于四元数几何直觉、双重覆盖与三维旋转推导的完整展开，参见 @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与 3D 旋转")）。

### 迈向无限维：泛函分析桥梁

将有限维线性代数中的范数、内积与矩阵算子推广至无限维函数空间，便踏入了泛函分析（Functional Analysis）的殿堂。无限维空间的核心新现象在于「完备性」与「拓扑连续性」不再自动满足：配备范数且所有柯西序列均收敛的空间称为巴拿赫空间（Banach Space）；配备内积且关于诱导范数完备的空间称为希尔伯特空间（Hilbert Space），最典型的例子是平方可积函数空间 $L^2\left(\Omega\right)$。在无限维空间中，矩阵被推广为有界线性算子，转置共轭被推广为伴随算子 $T^*$，实对称矩阵被推广为自伴算子（$T^* = T$），而紧自伴算子仍保有与有限维谱定理（@ref(thm-la-spectral)）高度平行的离散实谱与标准正交特征函数展开。例如，在 $L^2\left(\left[0, 2\pi\right]\right)$ 中赋予内积 $\displaystyle \left\langle f, g \right\rangle = \int_0^{2\pi} f\left(x\right)g\left(x\right)\dif x$，三角函数族 $\left\{1, \cos x, \sin x, \cos 2x, \sin 2x, \dots\right\}$ 构成两两正交基，傅里叶级数展开 $\displaystyle f\left(x\right) \sim a_0 + \sum_{k=1}^\infty \left(a_k \cos kx + b_k \sin kx\right)$ 的系数

$$
\begin{aligned}
a_0 &= \frac{\left\langle f, 1 \right\rangle}{\left\langle 1, 1 \right\rangle} = \frac{1}{2\pi}\int_0^{2\pi} f\left(x\right)\dif x, \\
a_k &= \frac{\left\langle f, \cos kx \right\rangle}{\left\langle \cos kx, \cos kx \right\rangle} = \frac{1}{\pi}\int_0^{2\pi} f\left(x\right)\cos\left(kx\right)\dif x, \\
b_k &= \frac{1}{\pi}\int_0^{2\pi} f\left(x\right)\sin\left(kx\right)\dif x
\end{aligned}
$$ {numbered=false}

本质上正是有限维正交投影公式 @ref(eq-la-orth-proj) 在无限维希尔伯特空间中的自然延续，而帕塞瓦尔等式则是无限维空间中的勾股定理[@strang-la]。同样，傅里叶变换、勒让德多项式与球谐函数展开皆共享这一正交投影与重构框架。

## 跨学科典型应用 {#sec-la-applications}

::: example {#ex-la-transform-normal title="非均匀缩放后法向量还垂直吗？"}
取切向量 $\mathbf t=\left(1,1\right)^{\mathsf T}$ 和法向量 $\mathbf n=\left(1,-1\right)^{\mathsf T}$。沿横向放大两倍，令 $\mathbf D=\diag\left(2,1\right)$。若都乘 $\mathbf D$，两者的点积变成 $4-1=3$。

改用 $\mathbf D^{-\mathsf T}\mathbf n=\left(1/2,-1\right)^{\mathsf T}$，它与 $\mathbf D\mathbf t$ 的点积为 $1-1=0$。一般地，对任意可逆矩阵 $\mathbf M$，

$$
\begin{aligned}
\left(\mathbf M^{-\mathsf T}\mathbf n\right)^{\mathsf T}
\left(\mathbf M\mathbf t\right)
&=\mathbf n^{\mathsf T}\mathbf M^{-1}\mathbf M\mathbf t\\
&=\mathbf n^{\mathsf T}\mathbf t.
\end{aligned}
$$ {numbered=false}

若还需要单位法向量，可在变换后归一化。
:::

在计算机图形学与三维视觉领域，齐次仿射变换 @ref(eq-la-homogeneous) 串联了模型、视图与投影管线；相机坐标系切换本质上是正交基变换；当网格经历非均匀线性形变 $\mathbf{A}$ 时，切向量按 $\mathbf{t}' = \mathbf{A}\mathbf{t}$ 变换，为保持正交条件 $\left(\mathbf{t}'\right)^{\mathsf{T}} \mathbf{n}' = \mathbf{t}^{\mathsf{T}} \mathbf{n} = 0$，曲面法线必须按逆转置矩阵 $\mathbf{n}' = \mathbf{A}^{-\mathsf{T}}\mathbf{n}$ 变换；表面局部切线空间（TBN 矩阵）借助 Gram–Schmidt 正交化构造；弹性网格形变与骨骼蒙皮融合了极分解、SVD 与单位四元数。以近年来兴起的三维高斯泼溅（3D Gaussian Splatting）为例，场景中的每个三维高斯椭球由旋转矩阵 $\mathbf{R} \in \mathrm{SO}\left(3\right)$ 与对角尺度矩阵 $\mathbf{S}$ 构造出合法的半正定协方差矩阵 $\boldsymbol{\Sigma}_{\mathrm{3D}} = \mathbf{R} \mathbf{S} \mathbf{S}^{\mathsf{T}} \mathbf{R}^{\mathsf{T}}$；在经相机视图矩阵线性部分 $\mathbf{W}$ 及透视投影局部雅可比矩阵 $\mathbf{J}$ 线性化映射后，二维成像平面上的屏幕协方差矩阵近似为

$$
\boldsymbol{\Sigma}_{\mathrm{2D}} \approx \mathbf{J} \mathbf{W} \boldsymbol{\Sigma}_{\mathrm{3D}} \mathbf{W}^{\mathsf{T}} \mathbf{J}^{\mathsf{T}},
$$ {numbered=false}

从而实现了可微的解析光栅化与梯度反传重建。

在机器学习与深度学习领域，全连接层、词嵌入空间、余弦相似度检索、PCA/SVD 降维、岭回归与核方法皆立足于线性空间与范数几何，而整张计算图的训练由链式法则与反向传播 VJP 驱动。现代大语言模型架构的两大代表性公式清晰体现了矩阵乘法与低秩结构的威力——缩放点积注意力机制与低秩微调（LoRA）：

$$
\operatorname{Attention}\left(\mathbf{Q}, \mathbf{K}, \mathbf{V}\right) = \operatorname{Softmax}\!\left(\frac{\mathbf{Q} \mathbf{K}^{\mathsf{T}}}{\sqrt{d_k}}\right) \mathbf{V},
  \qquad
  \mathbf{W}' = \mathbf{W} + \Delta \mathbf{W} = \mathbf{W} + \mathbf{B} \mathbf{A} \quad \left(\rank\left(\Delta \mathbf{W}\right) \leq r\right),
$$ {numbered=false}

其中前者通过内积矩阵 $\mathbf{Q} \mathbf{K}^{\mathsf{T}}$ 度量全局词元相关性，后者利用秩 $r \ll \min\left(m, n\right)$ 的低秩因子分解将微调参数量压缩两个数量级。

在物理学与控制工程领域，量子力学直接建构在复希尔伯特空间之上：可观测量对应埃尔米特算符（保证测量本征值为实数），薛定谔时间演化由酉算符 $U\left(t\right) = \mathrm{e}^{-\mathrm{i} H t / \hbar}$ 驱动（保证概率幅总和守恒）；线性定常控制系统 $\frac{\mathrm{d} \mathbf{x}}{\mathrm{d} t} = \mathbf{A}\mathbf{x}$ 的渐近稳定性完全由 $\mathbf{A}$ 的特征值实部符号决定；结构动力学中的固有频率与振型求解归结为广义对称特征值问题 $\mathbf{K}\mathbf{v} = \omega^2 \mathbf{M}\mathbf{v}$；连续状态估计中的卡尔曼滤波则在每一步交替执行协方差线性传播 $\mathbf{P}_{k \mid k-1} = \mathbf{F} \mathbf{P}_{k-1 \mid k-1} \mathbf{F}^{\mathsf{T}} + \mathbf{Q}$ 与基于 Woodbury 恒等式的测量更新。

在金融数学与量化投资领域，资产组合优化的核心是马科维茨均值–方差模型：设 $n$ 种资产收益率的协方差矩阵为 $\boldsymbol{\Sigma} \succ \mathbf{0}$，配置权重向量为 $\mathbf{w}$，则投资组合收益率的方差恰好是一个正定二次型

$$
\sigma_p^2 = \mathbf{w}^{\mathsf{T}} \boldsymbol{\Sigma} \mathbf{w},
$$ {numbered=false}

在全额投资约束 $\mathbf{1}^{\mathsf{T}} \mathbf{w} = 1$ 下利用拉格朗日乘子法立得全局最小方差组合闭式解 $\mathbf{w}^* = \left(\boldsymbol{\Sigma}^{-1}\mathbf{1}\right) / \left(\mathbf{1}^{\mathsf{T}} \boldsymbol{\Sigma}^{-1}\mathbf{1}\right)$；多因子风险模型与统计套利则依赖协方差矩阵的谱分解、PCA 隐含因子提取以及正则化最小二乘回归。

::: exercise {#ex-la-normal-check title="何时两个方向可以直接用同一矩阵？"}
证明对正交矩阵 $\mathbf Q$，切向量和法向量都可以直接乘 $\mathbf Q$，并且原来的单位法向量仍为单位向量。
:::

::: solution {fold="closed"}
正交矩阵满足 $\mathbf Q^{-1}=\mathbf Q^{\mathsf T}$，故 $\mathbf Q^{-\mathsf T}=\mathbf Q$。它保持内积，因而同时保持正交性和长度。
:::
