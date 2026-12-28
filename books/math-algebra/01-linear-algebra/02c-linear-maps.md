---
id: ch-la-maps
title: "线性映射与矩阵表示"
---

# 线性映射与矩阵表示

给定一条测量规则，能否只测一组基向量，就推算出任何输入的读数？对于线性映射，答案是肯定的。

## 线性映射与线性组合 {#sec-la-linear-maps}

### 线性映射、核空间与秩–零度定理

线性映射保持线性组合。检验时既要看向量相加，也要看标量乘法。

::: definition {#def-la-linear-map title="线性映射"}
设 $V, W$ 为同一数域 $\FF$ 上的向量空间。若映射 $T \colon V \to W$ 对任意 $u,v\in V$ 与 $a, b \in \FF$ 均满足

$$
T\left(au+bv\right)=aTu+bTv,
$$ {#eq-la-linear-map}

则称 $T$ 为从 $V$ 到 $W$ 的线性映射（linear map）。当 $V=W$ 时也称线性算子（linear operator）。式中 $Tu$ 是 $T\left(u\right)$ 的简写。
:::

令 $a=b=0$ 就得到 $T\left(\mathbf 0_V\right)=\mathbf 0_W$。反过来，仅凭这一点不能断定线性。

::: example {#ex-la-conjugate-linear title="复共轭在哪个标量域上线性"}
令 $T\colon\CC\to\CC$，$T\left(z\right)=\overline z$。共轭保持加法。若 $a$ 为实数，则 $\overline{az}=a\overline z$，所以 $T$ 是实线性映射。若允许复标量，取 $a=\mathrm i$，则 $T\left(\mathrm i\cdot1\right)=-\mathrm i\ne\mathrm i T\left(1\right)$，故 $T$ 不是复线性的。
:::

对线性映射 $T\colon V\to W$，考察两个集合。

- 核空间（Kernel / Null Space）：$\ker\left(T\right) = \left\{\mathbf{v} \in V \mid T\left(\mathbf{v}\right) = \mathbf{0}_W\right\} \subseteq V$，其维数称为零度（Nullity）；
- 像空间（Image / Range）：$\im\left(T\right) = \left\{T\left(\mathbf{v}\right) \mid \mathbf{v} \in V\right\} \subseteq W$，其维数称为秩（Rank）。

两者都含相应的零向量。若 $u,v$ 在核中，$T\left(au+bv\right)=0$。像中两向量的线性组合 $aT\left(u\right)+bT\left(v\right)$ 又等于 $T\left(au+bv\right)$。由 @ref(thm-la-subspace-test)，核与像分别是定义域与陪域的子空间。

因为 $T\left(u\right)=T\left(v\right)$ 等价于 $u-v\in\ker T$，所以 $T$ 是单射当且仅当 $\ker T=\left\{0\right\}$。由 @ref(math-foundations::def-sets-inj-surj-bij)，$T$ 是满射当且仅当 $\im T=W$。线性算子也称为自同态（endomorphism），可逆自同态称为自同构（automorphism）。

先找出被映到零的方向，再补足定义域的一组基。下面证明，其余基向量的像恰好组成像空间的一组基。

::: theorem {#thm-la-rank-nullity-map title="秩–零度定理（Rank–Nullity Theorem）"}
设 $V$ 为有限维向量空间，$T \colon V \to W$ 为线性映射，则 $\ker\left(T\right)$ 与 $\im\left(T\right)$ 均为有限维子空间，且满足

$$
\begin{aligned}
\dim V&=\dim\ker T\\
&\quad+\dim\im T.
\end{aligned}
$$ {#eq-la-rank-nullity-map}
:::

::: proof
由 @ref(cor-la-subspace-basis)，核有有限基。记 $n = \dim\left(V\right)$，$k = \dim\left(\ker T\right) \leq n$，取 $\ker\left(T\right)$ 的一组基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k\right\}$（若 $k = 0$ 则取空集）。由@ref(thm-la-extend-basis)，可将该线性无关组扩充为 $V$ 的一组基 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r\right\}$，其中 $k + r = n$。下面证明 $\mathcal{S} = \left\{T\left(\mathbf{v}_1\right), \dots, T\left(\mathbf{v}_r\right)\right\}$ 是 $\im\left(T\right)$ 的一组基。

**张成性**　任取 $\mathbf{w} = T\left(\mathbf{v}\right) \in \im\left(T\right)$，将 $\mathbf{v} \in V$ 沿上述基展开为 $\displaystyle \mathbf{v} = \sum_{i=1}^k a_i \mathbf{u}_i + \sum_{j=1}^r b_j \mathbf{v}_j$。作用 $T$ 并注意到 $T\left(\mathbf{u}_i\right) = \mathbf{0}_W$，即得

$$
\mathbf w=T\left(\mathbf v\right)=\sum_{j=1}^r b_jT\left(\mathbf v_j\right).
$$ {numbered=false}

**线性无关性**　设 $\displaystyle \sum_{j=1}^r c_j T\left(\mathbf{v}_j\right) = \mathbf{0}_W$。由线性性得 $\displaystyle T\left(\sum_{j=1}^r c_j \mathbf{v}_j\right) = \mathbf{0}_W$，从而 $\displaystyle \sum_{j=1}^r c_j \mathbf{v}_j \in \ker\left(T\right)$。因此存在标量 $d_1, \dots, d_k$ 使

$$
\begin{aligned}
\sum_{j=1}^r c_j\mathbf v_j&=\sum_{i=1}^k d_i\mathbf u_i,\\
\sum_{i=1}^k d_i\mathbf u_i-\sum_{j=1}^r c_j\mathbf v_j&=\mathbf 0_V.
\end{aligned}
$$ {numbered=false}

由于 $\left\{\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r\right\}$ 是 $V$ 的基，所有系数必为零，特别地 $c_1 = \dots = c_r = 0$。故 $\mathcal{S}$ 是 $\im\left(T\right)$ 的基，$\dim\left(\im T\right) = r$，从而 $\dim\left(\im T\right) + \dim\left(\ker T\right) = r + k = n = \dim\left(V\right)$。
:::

::: example {#ex-la-nullity-reading title="基向量的像"}
令 $T\left(x\right)=Ax$，其中 $A$ 取自 @ref(eq-la-running-matrix)。对 @ref(ex-la-basis-choice) 的基向量 $u=\left(1,2\right)^{\mathsf T}$、$v=\left(-2,1\right)^{\mathsf T}$，有

$$
T\left(su+tv\right)=5su.
$$ {numbered=false}

让 $s$ 取遍实数可知像为 $\Span\left(u\right)$。输出为零等价于 $s=0$，故核为 $\Span\left(v\right)$。两者各有一维，维数之和为 $2$。
:::

## 从基向量的像写出矩阵 {#sec-la-matrix-representation}

双射的线性映射称为**线性同构**（linear isomorphism）。给定输出 $y_1,y_2$，令 $x_i=T^{-1}\left(y_i\right)$，则 $T\left(ax_1+bx_2\right)=ay_1+by_2$。由原像唯一，逆映射也保持线性组合。

固定有序基后，取坐标给出了 $V$ 到 $\FF^n$ 的线性同构，因为向量相加、数乘对应于系数逐项相加、数乘。于是同一数域上的两个 $n$ 维空间可通过 $\FF^n$ 建立同构。反过来，若两个有限维空间同构，由核为零、像为整个陪域及 @ref(thm-la-rank-nullity-map)，两者维数相同。

::: example {#ex-la-values-iso title="用两个采样值恢复一条直线"}
令 $T:P_1\left(\RR\right)\to\RR^2$ 把 $p$ 送到 $\left(p\left(0\right),p\left(1\right)\right)$。求值保持线性组合。给定任意一对读数 $\left(s,t\right)$，唯一原像为 $p\left(x\right)=s+\left(t-s\right)x$，所以这是同构。若把定义域扩大到 $P_2\left(\RR\right)$，非零的 $x\left(1-x\right)$ 也被送到零，单射性随之消失。
:::

为 $V,W$ 分别选定有序基 $\mathcal B=\left(b_1,\ldots,b_n\right)$ 和 $\mathcal C=\left(c_1,\ldots,c_m\right)$。若 $x$ 在 $\mathcal B$ 下的坐标为 $x_1,\ldots,x_n$，则

$$
\begin{aligned}
T\left(x\right)&=\sum_{j=1}^n x_jT\left(b_j\right),\\
\left[T\left(x\right)\right]_{\mathcal C}
&=\sum_{j=1}^n x_j\left[T\left(b_j\right)\right]_{\mathcal C}
=A\left[x\right]_{\mathcal B}.
\end{aligned}
$$ {numbered=false}

所以表示矩阵 $A\in\FF^{m\times n}$ 的第 $j$ 列就是 $\left[T\left(b_j\right)\right]_{\mathcal C}$。反过来，任意指定这 $n$ 个像，上式就定义了唯一的线性映射，因为每个输入的坐标唯一，且取坐标保持线性组合。可用这个方法逐列核对 @ref(tab-la-2d-transforms)。

::: table {#tab-la-2d-transforms caption="常见二维几何线性变换及其标准矩阵"}
| **几何变换** | **二维变换矩阵** |
| --- | --- |
| 缩放（沿坐标轴缩放 $s_x, s_y$ 倍） | $\begin{bmatrix} s_x & 0 \\ 0 & s_y \end{bmatrix}$ |
| 逆时针旋转角 $\theta$ | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ |
| 水平剪切（剪切因子 $k$） | $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ |
| 竖直剪切（剪切因子 $k$） | $\begin{bmatrix}1&0\\k&1\end{bmatrix}$ |
| 关于 $Y$ 轴反射 | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| 向 $X$ 轴正交投影 | $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ |
:::

::: example {#exa-la-diff-operator title="多项式空间上求导映射的矩阵表示"}
取输入空间为次数不超过 3 的实多项式空间 $P_3$（基 $\mathcal{B} = \left\{1, x, x^2, x^3\right\}$）、输出空间为次数不超过 2 的实多项式空间 $P_2$（基 $\mathcal{C} = \left\{1, x, x^2\right\}$），考察求导线性映射 $T = \frac{\mathrm{d}}{\mathrm{d}x} \colon P_3 \to P_2$ [@strang-la]。逐一将 $T$ 作用在输入基向量上，并在输出基 $\mathcal{C}$ 下写出坐标：

$$
\begin{aligned}
T\left(1\right)&=0,& T\left(x\right)&=1,\\
T\left(x^2\right)&=2x,& T\left(x^3\right)&=3x^2.
\end{aligned}
$$ {numbered=false}

将四个坐标向量依次排成列，立得求导映射的 $3 \times 4$ 矩阵表示：

$$
\mathbf{A} = \begin{bmatrix}
  0 & 1 & 0 & 0 \\
  0 & 0 & 2 & 0 \\
  0 & 0 & 0 & 3
\end{bmatrix},
$$ {numbered=false}

$$
\mathbf{A} \begin{bmatrix} c_0 \\ c_1 \\ c_2 \\ c_3 \end{bmatrix}
= \begin{bmatrix} c_1 \\ 2c_2 \\ 3c_3 \end{bmatrix}.
$$ {numbered=false}

第一列为零，其余三列分别是输出标准基向量的非零倍数。因此核为常数多项式空间 $\Span\left(1\right)$，像为整个 $P_2$，秩与零度之和为 $3+1=4$。
:::

## 换基公式与过渡矩阵的乘法次序 {#sec-la-change-basis}

回到 @ref(ex-la-basis-choice) 中的基。输入和输出都要换坐标，见 @ref(fig-la-basis)。

一般地，记 $P,Q$ 分别把输入、输出的新坐标转换成旧坐标。设新旧表示矩阵为 $B,A$。对任意输入新坐标 $c$，先转到旧坐标再计算得 $APc$，先用新矩阵再转到旧坐标得 $QBc$。两者都是同一输出的旧坐标，故

$$
AP=QB,\qquad B=Q^{-1}AP.
$$ {numbered=false}

只有在输入与输出使用同一个换基矩阵时，才可直接把这里的 $Q$ 换成 $P$。

由此，同一线性算子 $T \colon V \to V$ 在新旧两组基下的表示矩阵满足相似变换（Similarity Transformation）：

$$
\mathbf{A}_{\mathrm{new}} = \mathbf{P}^{-1} \mathbf{A}_{\mathrm{old}} \mathbf{P}.
$$ {#eq-la-similarity}

::: example {#ex-la-basis-similarity title="同一条测量规则的两张矩阵表"}
沿用 @ref(ex-la-basis-choice) 的有序基。新基向量用旧坐标写成列，得到

$$
\begin{aligned}
\mathbf P&=\begin{bmatrix}1&-2\\2&1\end{bmatrix},\\
\mathbf P^{-1}&=\frac15\begin{bmatrix}1&2\\-2&1\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

取 $\mathbf A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$。先让 $\mathbf A$ 作用于两个新基向量。第一列变成 $5\mathbf u$，第二列变成零。把结果换回新坐标，得到

$$
\begin{aligned}
\mathbf A\mathbf P&=\begin{bmatrix}5&0\\10&0\end{bmatrix},\\
\mathbf P^{-1}\mathbf A\mathbf P&=\begin{bmatrix}5&0\\0&0\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

用同一输入验算。新坐标 $\left(1,1\right)^{\mathsf T}$ 表示旧坐标 $\mathbf u+\mathbf v=\left(-1,3\right)^{\mathsf T}$。直接用旧矩阵算得 $\left(5,10\right)^{\mathsf T}$。用新矩阵先得到新坐标 $\left(5,0\right)^{\mathsf T}$，再乘 $\mathbf P$ 得到同样的结果。
:::

![从新坐标转换到旧坐标再施加变换，与先施加新矩阵再切回旧坐标得到同一结果](../assets/figures/la-basis.svg) {#fig-la-basis caption="从左上走到右下，两条路线给出同一个输出。竖向箭头都用同一个过渡矩阵把新坐标换成旧坐标。"}

相似矩阵描述同一算子在不同基下的作用。取单位矩阵、逆矩阵及两个过渡矩阵的乘积，分别得到相似关系的自反性、对称性和传递性，故相似是 @ref(math-foundations::def-sets-equiv-relation, text="等价关系")。下文还会用另一种思路找到这组基，见 @ref(ex-la-running-eigen)。

### 绕给定轴旋转 {#sec-la-axis-rotation}

设旋转轴过原点，单位方向为 $u$。选取与 $u$ 垂直的单位向量 $v$，令 $w=u\times v$。则 $Q=\begin{bmatrix}v&w&u\end{bmatrix}$ 是保定向的正交矩阵。先用 $Q^{\mathsf T}$ 读出这组基下的坐标，在前两个坐标上使用 @ref(tab-la-2d-transforms) 中的旋转，最后用 $Q$ 变回原坐标。记 $c=\cos\theta$、$s=\sin\theta$，得到

$$
R_u\left(\theta\right)
=Q\begin{bmatrix}c&-s&0\\s&c&0\\0&0&1\end{bmatrix}Q^{\mathsf T}.
$$ {numbered=false}

代入 $u$ 得到 $u$，代入 $v$ 得到 $cv+sw$。这两次检验分别确认了旋转轴和正角方向。另一种表示见 @ref(quaternions-and-3d-rotation::sec-texel-post, text="四元数与三维旋转")。

### 仿射变换与齐次坐标 {#sec-la-affine-graphics}

在几何建模与计算机图形学中，经常需要将线性变换与平移组合为仿射变换（Affine Transformation）$T\left(\mathbf{x}\right) = \mathbf{A}\mathbf{x} + \mathbf{b}$。当 $\mathbf{b} \neq \mathbf{0}$ 时，$T\left(\mathbf{0}\right) = \mathbf{b} \neq \mathbf{0}$，故仿射变换不是原空间上的线性映射。为此引入齐次坐标（Homogeneous Coordinates），在三维点末尾补 $1$ 升维至 $\RR^4$，便将仿射变换统一为单个 $4 \times 4$ 矩阵乘法：

$$
\begin{bmatrix} \mathbf{x}' \\ 1 \end{bmatrix}
  = \begin{bmatrix} \mathbf{A} & \mathbf{b} \\ \mathbf{0}^{\mathsf{T}} & 1 \end{bmatrix}
    \begin{bmatrix} \mathbf{x} \\ 1 \end{bmatrix}.
$$ {#eq-la-homogeneous}

点的末分量为 $1$。两点相减得到的位移末分量为 $0$，从而平移项对位移没有影响。把平移、旋转与缩放写成这种矩阵，就能通过矩阵连乘构造模型矩阵和视图矩阵，见 @ref(ex-la-40)。在透视投影中，变换结果的末分量 $w$ 可能不再是 $1$，只有 $w\ne0$ 时才能把前三个分量除以 $w$ 得到普通坐标。

![穿过原点的同一条直线分别与末坐标为一、二、三的平面相交](../assets/figures/la-homogeneous-points.png) {#fig-la-homogeneous-points caption="三个交点的前两项分别除以末坐标，都得到平面上的点 (1, 2)。"}

二维点的齐次表示 $\left(x,y,w\right)$ 在 $w\ne0$ 时还原为 $\left(x/w,y/w\right)$。所有分量同时乘以同一非零数，所得点不变。三维点同理。若旋转轴经过点 $p$，将原点移到 $p$，旋转后再移回，便得到 $x\mapsto p+R_u\left(\theta\right)\left(x-p\right)$。

::: example {#exa-la-trs title="缩放、旋转和平移按什么次序相乘"}
采用列向量。设二维齐次变换 $S$ 将横坐标放大两倍，$R$ 绕原点逆时针旋转直角，$T$ 沿横轴平移三单位。要依次执行这三步，矩阵乘积为 $TRS$。省略恒为 $1$ 的末坐标，点的变化为

$$
\begin{aligned}
(1,0)&\xrightarrow{S}(2,0)\xrightarrow{R}(0,2),\\
(0,2)&\xrightarrow{T}(3,2).
\end{aligned}
$$ {numbered=false}

若先平移再缩放和旋转，终点变为 $\left(0,8\right)$。同一组变换作用于位移时，平移不起作用。模型、视图与投影的组合见 @ref(games101-transformation::sec-texel-post, text="GAMES101 变换")。
:::

::: exercise {#ex-la-basis-check title="把新旧坐标分开"}
沿用 @ref(ex-la-basis-similarity) 中的 $\mathcal B$ 与测量规则 $T$，某向量的旧坐标为 $\left(1,7\right)^{\mathsf T}$。求新坐标，再求它经 $T$ 作用后的旧坐标。
:::

::: solution {fold="closed"}
左乘 $\mathbf P^{-1}$ 得新坐标 $\left(3,1\right)^{\mathsf T}$。新矩阵使第一分量乘以 $5$，第二分量归零，故输出为 $15\mathbf u=\left(15,30\right)^{\mathsf T}$。用原矩阵直接相乘也得到这两个数。
:::
