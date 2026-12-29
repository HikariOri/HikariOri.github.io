---
id: ch-ma-structures
title: "矩阵结构与几何应用（选读）"
---

# 矩阵结构与几何应用（选读）

从面积到振动，问题都可以从同一句话入手。换了坐标或换了单位，什么量应该保持不变？前两节讨论有向面积、加权长度与旋转。后面的算例可以单独阅读。协方差和主成分分析的记号见 @ref(sec-ma-applications)，透视投影用到 @ref(math-analysis::sec-calc-diffn, text="多元微分")。

## 高级线性代数结构导引 {#sec-la-adv-topics}

### 用子式记录有向面积

在实向量空间中定义双线性的楔积，要求 $v\wedge v=0$。展开 $\left(u+v\right)\wedge\left(u+v\right)$ 得 $u\wedge v=-v\wedge u$。在基 $e_1,\ldots,e_n$ 下，将 $u,v$ 分别按坐标展开，合并次序相反的项，得到

$$
u\wedge v=\sum_{i<j}\left(u_iv_j-u_jv_i\right)e_i\wedge e_j.
$$ {numbered=false}

各分量是矩阵 $[u,v]$ 的二阶子式，表示投影到相应坐标平面的有向面积。类似地，$k$ 个向量的楔积在第 $k$ 外幂中的坐标是所有 $k$ 阶子式，故它为零恰好表示这些向量线性相关。最高外幂只有一个基向量，线性变换在其上按行列式缩放。把各阶外幂作直和并使用结合的楔积，就得到外代数。在每一点取余切空间的外幂，光滑地选取其中的元素，便得到微分形式。

给定欧氏内积和定向，霍奇星把有序标准正交基的楔积送到互补基的楔积，符号取到两者依次相乘得到正向单位体积元。三维右手系中 $\star\left(e_1\wedge e_3\right)=-e_2$，因为把次序 $1,3,2$ 调整为 $1,2,3$ 要交换一次。这解释了叉积 $u\times v=\star\left(u\wedge v\right)$ 中第二分量的符号，见 @ref(ex-la-126)。

### 权重如何改变特征向量的长度

实双线性型写作 $x^{\mathsf{T}}\mathbf{B}y$，复空间中取第一变量共轭线性的半双线性型 $x^{\mathsf{H}}\mathbf{B}y$。实对称或埃尔米特正定的 $\mathbf{B}$ 给出内积。非退化还不足以定义长度。例如闵可夫斯基型 $\diag\left(1,-1,-1,-1\right)$ 在 $\left(1,1,0,0\right)^{\mathsf{T}}$ 上的二次型值为零。可逆反对称矩阵定义辛形式，每个向量与自身的配对都为零。

若 $\mathbf{A}$ 实对称、$\mathbf{B}$ 实对称正定，考察以 $x^{\mathsf{T}}\mathbf{B}x$ 为分母的瑞利商。写 $\mathbf{B}=\mathbf{L}\mathbf{L}^{\mathsf{T}}$，令 $u=\mathbf{L}^{\mathsf{T}}x$，分母就成了 $u^{\mathsf{T}}u$，分子对应实对称矩阵 $\mathbf{C}=\mathbf{L}^{-1}\mathbf{A}\mathbf{L}^{-\mathsf{T}}$。因此

$$
\mathbf{A}v=\lambda \mathbf{B}v\iff \mathbf{C}u=\lambda u.
$$ {#eq-la-gen-eigen}

这里 $u=\mathbf{L}^{\mathsf{T}}v$。由 @ref(thm-la-spectral) 取 $\mathbf{C}$ 的标准正交特征基，逐列解三角方程 $\mathbf{L}^{\mathsf{T}}v_i=u_i$，就有 $v_i^{\mathsf{T}}\mathbf{B}v_j=u_i^{\mathsf{T}}u_j=\delta_{ij}$。计算时可直接解三角方程，不必显式形成逆矩阵。

::: example {#ex-ma-mass-weights title="权重与广义特征值"}
取 $\mathbf{A}=\diag\left(4,3\right)$、$\mathbf{B}=\diag\left(2,1\right)$。沿第一轴，分子系数虽大，分母也变为两倍。白化后 $\mathbf{C}=\diag\left(2,3\right)$，最大广义特征值为 $3$，方向是第二轴。第一轴的单位振型为 $e_1/\sqrt2$，它的欧氏长度小于一。
:::

令 $\mathbf{B}$ 为质量矩阵、$\mathbf{A}$ 为刚度矩阵。将 $x\left(t\right)=v\cos\left(\omega t\right)$ 代入 $\mathbf{B}\ddot x+\mathbf{A}x=0$，就得到 $\lambda=\omega^2$。把质量归一化的振型排成 $\Phi$，作替换 $x=\Phi q$ 并左乘 $\Phi^{\mathsf{T}}$，得到各自独立的方程 $\ddot q_i+\lambda_i q_i=0$。非对角算例见 @ref(ex-ma-156)。

::: exercise {#ex-ma-mass-coordinate title="振型坐标怎样读出"}
沿用上例，按坐标轴顺序排列振型。初始位移为 $\left(1,1\right)^{\mathsf{T}}$ 时，求初始模态坐标。直接乘 $\Phi^{\mathsf{T}}$ 有什么问题？

**提示**　从 $\Phi^{\mathsf{T}}\mathbf{B}\Phi=\mathbf{I}$ 求逆。
:::

::: solution {fold="closed"}
$\Phi^{-1}=\Phi^{\mathsf{T}}\mathbf{B}=\diag\left(\sqrt2,1\right)$，故初始坐标是 $\left(\sqrt2,1\right)^{\mathsf{T}}$。只乘 $\Phi^{\mathsf{T}}$ 会得到 $\left(1/\sqrt2,1\right)^{\mathsf{T}}$，代回后第一分量只有原来的一半。
:::

### 矩阵李群、李代数与四元数 {#sec-la-lie-quaternions}

@ref(sec-ma-rmt-geometry) 已经从正交约束导出反对称速度。换一个需要保持的量，就会得到另一个矩阵群。下表的 $J$ 是标准辛矩阵，分块对角为零，右上块为 $\mathbf{I}_n$，左下块为 $-\mathbf{I}_n$。

::: table {#tab-la-lie-groups caption="常用矩阵群及其保持的结构"}
| 群 | 条件或作用 | 保持的结构 |
| --- | --- | --- |
| $\mathrm{GL}\left(n,\RR\right)$ | 实可逆 | 线性无关性 |
| $\mathrm{SL}\left(n,\RR\right)$ | 行列式为一 | 有向体积 |
| $\mathrm{O}\left(n\right)$ | $\mathbf{R}^{\mathsf{T}}\mathbf{R}=\mathbf{I}$，实矩阵 | 实内积 |
| $\mathrm{SO}\left(n\right)$ | 正交且行列式为一 | 长度与定向 |
| $\mathrm{SE}\left(n\right)$ | 旋转后平移 | 距离与定向 |
| $\mathrm{U}\left(n\right)$ | $\mathbf{U}^{\mathsf{H}}\mathbf{U}=\mathbf{I}$ | 复内积 |
| $\mathrm{SU}\left(n\right)$ | 酉且行列式为一 | 复内积与复体积形式 |
| $\mathrm{Sp}\left(2n,\RR\right)$ | $\mathbf{A}^{\mathsf{T}}J\mathbf{A}=J$，实矩阵 | 辛形式 |
:::

例如特殊欧氏群用 @ref(eq-la-homogeneous) 的齐次坐标表示。先作用 $\left(\mathbf{R}_1,t_1\right)$，再作用 $\left(\mathbf{R}_2,t_2\right)$，平移部分为 $\mathbf{R}_2t_1+t_2$。第一次平移也会被第二次旋转。

三维空间中，给定角速度 $\omega$，令 $\Omega v=\omega\times v$，即

$$
\Omega=[\omega]_\times=
\begin{bmatrix}
0&-\omega_3&\omega_2\\
\omega_3&0&-\omega_1\\
-\omega_2&\omega_1&0
\end{bmatrix}.
$$ {numbered=false}

绕单位轴 $u$ 按右手法则旋转 $\theta$，矩阵为 $\exp\left(\theta[u]_\times\right)$。平行于轴的分量不动，正交平面内的分量转过 $\theta$。指数展开见 @ref(ex-ma-149)。

四元数基元满足 $i^2=j^2=k^2=ijk=-1$。把实部和虚部写成一对，乘法为

$$
\begin{aligned}
\left(a,u\right)\left(b,v\right)&=\left(ab-u^{\mathsf{T}}v,w\right),\\
w&=av+bu+u\times v.
\end{aligned}
$$ {numbered=false}

取 $q=\left(\cos\left(\theta/2\right),u\sin\left(\theta/2\right)\right)$。它的逆只需将虚部反号。把乘法用两次，结合 $u\times\left(u\times v\right)=u\left(u^{\mathsf{T}}v\right)-v$ 与倍角公式，得 $q\left(0,v\right)q^{-1}$ 的实部为零，虚部为

$$
\begin{aligned}
&v\cos\theta+\left(u\times v\right)\sin\theta\\
&\quad+u\left(u^{\mathsf{T}}v\right)\left(1-\cos\theta\right).
\end{aligned}
$$ {numbered=false}

这就是同一旋转。三维旋转总有固定轴，因为实正交矩阵的非实特征值成共轭对，三阶且行列式为一时必有特征值一。若两个单位四元数作用相同，它们的商与每个纯虚四元数交换，故虚部与所有向量的叉积都为零，只能是实数 $\pm1$。这就是二重覆盖。单位四元数群同构于 $\mathrm{SU}\left(2\right)$，进一步的几何解释见 @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与 3D 旋转")。

### 从有限维投影到傅里叶展开

赋范空间中每个柯西列都有极限且极限仍在空间中，就称该空间完备。完备的赋范空间称为巴拿赫空间，由内积诱导范数时称为希尔伯特空间。实平方可积函数按几乎处处相等视作同一点，构成希尔伯特空间 $\mathbf{L}^2[0,2\pi]$，内积为 $\int_0^{2\pi}f\left(x\right)g\left(x\right)\,\dif x$。

常数函数 $1$ 的长度平方为 $2\pi$，$\cos kx,\sin kx$ 的长度平方为 $\pi$（$k\ge1$）。积化和差表明它们两两正交。因而投影到前 $m$ 阶三角多项式空间时，常数项和余弦系数分别为

$$
a_0=\frac{\langle f,1\rangle}{2\pi},\quad
a_k=\frac{\langle f,\cos kx\rangle}{\pi}.
$$ {numbered=false}

正弦系数 $b_k$ 同理。投影余项的范数平方为

$$
\lVert f\rVert_2^2-2\pi a_0^2-\pi\sum_{k=1}^m\left(a_k^2+b_k^2\right).
$$ {numbered=false}

这里另需傅里叶理论的稠密性定理，三角多项式在这个空间中稠密。所以余项按平方平均趋于零，令 $m$ 趋于无穷即得帕塞瓦尔等式。逐点收敛还需另外讨论。将矩阵推广为希尔伯特空间上的有界线性算子，伴随仍由内积定义。对紧自伴算子，非零谱由有限重实特征值构成，唯一可能的聚点是零。

## 从空间变换到数据变换 {#sec-ma-data-applications}

### 法向量和协方差各怎样变换

若切向量变成 $\mathbf{A}t$，其中 $\mathbf{A}$ 可逆，要使法向量与切向量的配对不变，只需令新法向量为 $\mathbf{A}^{-\mathsf{T}}n$，最后按需要单位化。例如沿第一轴放大两倍，切向量 $\left(1,1\right)^{\mathsf{T}}$ 变成 $\left(2,1\right)^{\mathsf{T}}$，法向量 $\left(1,-1\right)^{\mathsf{T}}$ 应变成 $\left(1/2,-1\right)^{\mathsf{T}}$。

对随机点则要传播协方差。三维高斯泼溅用旋转 $\mathbf{R}$ 和对角尺度 $\mathbf{S}$ 表示椭球，取 $\Sigma=\mathbf{R}\mathbf{S}\mathbf{S}^{\mathsf{T}}\mathbf{R}^{\mathsf{T}}$，因其为一个矩阵与自身转置的乘积，必半正定。相机仿射变换的线性部分为 $\mathbf{W}$，平移只改变均值。透视投影还要除以深度，在变换后的均值处取雅可比矩阵 $J$，得到局部近似

$$
\Sigma_{\mathrm{screen}}\approx\left(J\mathbf{W}\right)\Sigma\left(J\mathbf{W}\right)^{\mathsf{T}}.
$$ {numbered=false}

当深度变化相对均值很大时，一阶近似可能不准。用 @ref(ex-la-130) 检查深度扰动怎样同时影响两个屏幕坐标。

### 相似度、低秩更新与梯度

令 $\mathbf{Q},\mathbf{K}$ 每行各有 $d$ 个分量，$\mathbf{K},\mathbf{V}$ 行数相同。缩放点积注意力先算 $\mathbf{C}=\mathbf{Q}\mathbf{K}^{\mathsf{T}}/\sqrt d$，再对每行取指数并归一化。

$$
\mathbf{P}_{ij}=\frac{e^{\mathbf{C}_{ij}}}{\sum_\ell e^{\mathbf{C}_{i\ell}}},\qquad \mathbf{Y}=\mathbf{P}\mathbf{V}.
$$ {numbered=false}

每一行输出都是 $\mathbf{V}$ 各行的凸组合。计算时将同一行先减去行最大值，公因子约去，结果不变，还能避免指数上溢。

若冻结 $m\times n$ 的权重 $\mathbf{W}$，只训练 $m\times r$ 的 $\mathbf{B}$ 和 $r\times n$ 的 $\mathbf{A}$，低秩适配（LoRA）把更新限制为 $\mathbf{B}\mathbf{A}$。它的列空间包含于 $\mathbf{B}$ 的列空间，秩至多为 $r$。参数量从 $mn$ 变为 $r\left(m+n\right)$。@ref(ex-la-131) 给出具体数值。

多层复合的雅可比矩阵是各层雅可比矩阵按次序的乘积，反向传播要用其转置。谱范数的乘积给出放大倍数的上界，各层的最大伸长方向未必彼此对齐。实验 13 和 @ref(ex-ma-159) 比较最强方向和中位奇异值。

### 哪个量在演化中守恒

无阻尼系统 $\mathbf{M}\ddot x+\mathbf{K}x=0$ 的质量和刚度矩阵均为常对称正定矩阵。能量 $\left(\dot x^{\mathsf{T}}\mathbf{M}\dot x+x^{\mathsf{T}}\mathbf{K}x\right)/2$ 的导数为 $\dot x^{\mathsf{T}}\left(\mathbf{M}\ddot x+\mathbf{K}x\right)=0$。因此非零初值不会趋于原点。与 @ref(ex-la-132) 和 @ref(exa-ma-time-contrast) 对照。

有限维量子系统若哈密顿矩阵 $\mathbf{H}$ 恒定且为埃尔米特矩阵，则 $\mathbf{U}\left(t\right)=\exp\left(-\mathrm i\mathbf{H}t/\hbar\right)$ 为酉矩阵，因为生成元的共轭转置等于其相反数。守恒量是 $\sum_j|\psi_j|^2$。各分量的相位可以变化，振幅之和一般会变。混态的密度矩阵 $\rho$ 半正定且迹为一，其熵为 $-\sum_i\lambda_i\log\lambda_i$，零特征值按极限贡献零。在酉演化 $\rho\mapsto \mathbf{U}\rho \mathbf{U}^{\mathsf{H}}$ 下，特征值和熵都不变。

### 从条件高斯分布推导卡尔曼滤波

设 $x_k=\mathbf{A}x_{k-1}+w_{k-1}$，观测 $y_k=\mathbf{H}x_k+v_k$。初态与所有时刻的噪声相互独立且为高斯，噪声均值为零，协方差分别为 $\mathbf{Q}\succeq0,\mathbf{R}\succ0$。给定过去的观测，记上一步后验均值和协方差为 $m,\mathbf{P}$。先预测，再算观测残差及其协方差。

$$
\begin{aligned}
m^-&=\mathbf{A}m,\\
\mathbf{P}^-&=\mathbf{A}\mathbf{P}\mathbf{A}^{\mathsf{T}}+\mathbf{Q},\\
r&=y_k-\mathbf{H}m^-,\\
\mathbf{S}&=\mathbf{H}\mathbf{P}^-\mathbf{H}^{\mathsf{T}}+\mathbf{R}.
\end{aligned}
$$ {numbered=false}

状态和残差的互协方差为 $\mathbf{P}^-\mathbf{H}^{\mathsf{T}}$。将它代入 @ref(sec-ma-gaussian-identities) 的条件均值公式，就得到增益 $\mathbf{K}=\mathbf{P}^-\mathbf{H}^{\mathsf{T}}\mathbf{S}^{-1}$ 和后验均值 $m^+=m^-+\mathbf{K}r$。令 $\mathbf{D}=\mathbf{I}-\mathbf{K}\mathbf{H}$，更新后的误差为 $\mathbf{D}\left(x_k-m^-\right)-\mathbf{K}v_k$。两项独立，所以

$$
\mathbf{P}^+=\mathbf{D}\mathbf{P}^-\mathbf{D}^{\mathsf{T}}+\mathbf{K}\mathbf{R}\mathbf{K}^{\mathsf{T}}.
$$ {numbered=false}

这称为 Joseph 形式。两项均为半正定矩阵，故递推保持半正定。展开后用 $\mathbf{K}\mathbf{S}=\mathbf{P}^-\mathbf{H}^{\mathsf{T}}$ 消去同类项，得到舒尔补 $\mathbf{P}^-=\mathbf{P}^++\mathbf{K}\mathbf{S}\mathbf{K}^{\mathsf{T}}$。直接作差可能损失精度，实验 11 采用前式并在对称化后检查最小特征值。

::: exercise {#ex-ma-one-sensor title="一次标量观测能减少多少方差"}
直接观测标量状态，预测方差为 $4$，测量噪声方差为 $1$。求增益和后验方差。若噪声方差趋于无穷呢？

**提示**　令 $\mathbf{H}=1$，先保留符号 $\mathbf{R}$。
:::

::: solution {fold="closed"}
$\mathbf{K}=4/\left(4+\mathbf{R}\right)$，后验方差为 $4-16/\left(4+\mathbf{R}\right)=4\mathbf{R}/\left(4+\mathbf{R}\right)$。取 $\mathbf{R}=1$ 时两者均为 $4/5$。当 $\mathbf{R}$ 趋于无穷，增益趋于零，后验方差趋于 $4$，测量几乎没有提供信息。
:::

### 在权重和固定时最小化方差

随机向量的协方差为 $\Sigma\succ0$。允许负权重，在 $\mathbf{1}^{\mathsf{T}}w=1$ 下最小化 $w^{\mathsf{T}}\Sigma w$。令 $z$ 解 $\Sigma z=\mathbf{1}$，取 $w_*=z/\left(\mathbf{1}^{\mathsf{T}}z\right)$。分母为正。对任意可行的 $w=w_*+h$，有 $\mathbf{1}^{\mathsf{T}}h=0$，所以交叉项 $h^{\mathsf{T}}\Sigma w_*=0$，从而

$$
w^{\mathsf{T}}\Sigma w=\frac{1}{\mathbf{1}^{\mathsf{T}}z}+h^{\mathsf{T}}\Sigma h.
$$ {numbered=false}

这同时给出了唯一最优权重和最小方差。增加目标均值约束或要求权重非负会改变可行集，见 @ref(ex-ma-154)。如果估计的协方差接近奇异，可用 @ref(ex-ma-141) 的收缩方法。若模型给出 $\Sigma=\mathbf{D}+\mathbf{B}F\mathbf{B}^{\mathsf{T}}$，其中 $\mathbf{D}$ 为正对角阵、$F$ 为低阶正定阵，也可用 Woodbury 公式把主要的求解工作转到小矩阵 $F^{-1}+\mathbf{B}^{\mathsf{T}}\mathbf{D}^{-1}\mathbf{B}$。
