---
id: ch-ma-functions-calculus
title: "矩阵函数与矩阵指数"
---

# 矩阵函数与矩阵指数

函数 $f\left(z\right)=z^2$ 作用在 $2I$ 和 $J=\begin{bmatrix}2&1\\0&2\end{bmatrix}$ 上，两个结果的谱都是 $\left\{4\right\}$。但 $J^2$ 的右上角也是 $4$，而 $\left(2I\right)^2$ 的右上角为零。这个额外的 $4$ 恰好是 $f'\left(2\right)$。换成指数或对数，右上角还能这样求吗？

计算矩阵函数（matrix function）时，先问矩阵的哪些信息决定了结果。对角矩阵只用到函数值，有非平凡若尔当块时还要用到标量导数。复习 @ref(thm-ma-jordan) 中的块结构和 @ref(thm-ma-neumann-gelfand) 中的谱半径公式后，可以沿下面两条路线读。

- 要解线性系统，先看 @ref(eq-ma-func-jordan) 和 @ref(exa-ma-divided-diff)，再到 @ref(sec-ma-exp-systems) 比较同谱矩阵的瞬态响应。
- 要计算对数和平方根，先看 @ref(prop-ma-func-rules) 中的复合公式，再到 @ref(sec-ma-log-sqrt) 检查谱的位置。用到复变函数的围道积分一节可以略过。

## 怎样由标量函数定义矩阵函数 {#sec-ma-matrix-functions}

### 多项式与幂级数

设 $A\in\CC^{n\times n}$，$n\ge1$。给定多项式 $\displaystyle p\left(z\right)=\sum_{k=0}^d a_k z^k$，定义

$$
p\left(A\right)=a_0I+a_1A+\cdots+a_dA^d.
$$ {numbered=false}

常数项乘的是单位矩阵，因为 $A^0=I$。任意两个矩阵多项式 $p\left(A\right),q\left(A\right)$ 可交换，因为它们的每一项都是同一矩阵的幂的标量倍。

::: proposition {#prop-ma-power-series title="标量收敛圆盘内的矩阵幂级数"}
设 $\displaystyle f\left(z\right)=\sum_{k=0}^\infty a_k\left(z-z_0\right)^k$ 的收敛半径为 $R>0$。若 $B=A-z_0I$ 满足 $\rho\left(B\right)<R$，则

$$
f\left(A\right)=\sum_{k=0}^\infty a_kB^k
$$ {numbered=false}

在任一矩阵范数下绝对收敛。
:::

::: proof
取 $\rho\left(B\right)<r<R$。由 @ref(thm-ma-neumann-gelfand)，$\left\lVert B^k\right\rVert^{1/k}$ 趋于 $\rho\left(B\right)$，故充分大的 $k$ 都满足 $\left\lVert B^k\right\rVert\le r^k$。尾项的范数和由收敛的标量级数 $\displaystyle \sum_k\left\lvert a_k\right\rvert r^k$ 控制。
:::

::: example {#exa-ma-series-edge title="端点上标量收敛还不够"}
在 $z=1$ 处，$\displaystyle \sum_{k=1}^\infty z^k/k^2$ 收敛。取 $A=I+N$，其中 $N=\begin{bmatrix}0&1\\0&0\end{bmatrix}$。因 $N^2=0$，有 $A^k=I+kN$。于是矩阵级数的对角元收敛，右上角却是发散的调和级数。只知道特征值落在收敛圆周上，不能断定矩阵级数收敛。
:::

### 若尔当块为什么需要导数

若 $A$ 可对角化为 $A=P\Lambda P^{-1}$，代入多项式的各次幂，相邻的 $P^{-1}P$ 相消。对收敛的幂级数取部分和的极限也一样。只要给出 $f$ 在各特征值上的值，就可以定义

$$
\begin{aligned}
f\left(A\right)&=P f\left(\Lambda\right)P^{-1},\\
f\left(\Lambda\right)&=\diag\left(f\left(\lambda_i\right)\right)_{i=1}^n.
\end{aligned}
$$ {#eq-ma-func-diag}

它在每个特征空间上都只乘同一个数 $f\left(\lambda\right)$，所以在重特征值的特征空间内换基不影响结果。

例如把 $f\left(z\right)=z^2$ 作用在 $2I$ 上，得到 $4I$。但只知道一个二阶矩阵有重特征值 $2$，还不能断定它等于 $2I$。开篇的 $J$ 就比 $2I$ 多了一个幂零项。

若 $J=J_m\left(\lambda\right)=\lambda I+N$，则 $N^m=0$。把多项式在 $\lambda$ 处展开，再代入 $J$，所有次数至少为 $m$ 的项都消失。对解析函数也只需保留前 $m$ 项 [@horn-johnson-matrix]。

::: definition {#def-ma-primary-function title="由若尔当块定义矩阵函数"}
设 $f$ 在 $A$ 的各特征值附近解析。对每个若尔当块定义

$$
f\left(J\right)=\sum_{j=0}^{m-1}\frac{f^{\left(j\right)}\left(\lambda\right)}{j!}N^j.
$$ {#eq-ma-func-jordan}

若 $A=PJP^{-1}$，此处 $J$ 表示全部若尔当块的直和，则将各块分别替换为对应的函数值，再用 $P$ 变回原坐标。对同一特征值的所有块，须使用同一组函数值与导数。
:::

由于 $N^j$ 只在第 $j$ 条上对角线上为 $1$，$f\left(J\right)$ 的每条上对角线都取常值。三阶时，记 $c_j=f^{\left(j\right)}\left(\lambda\right)/j!$，则

$$
f\left(J_3\left(\lambda\right)\right)=\begin{bmatrix}
c_0&c_1&c_2\\
0&c_0&c_1\\
0&0&c_0
\end{bmatrix}.
$$ {numbered=false}

### 极小多项式决定要用几阶导数 {#sec-ma-hermite-data}

对每个特征值 $\lambda$，记对应最大块的阶数为 $s_\lambda$，令 $\displaystyle d=\sum_\lambda s_\lambda$。由 @ref(thm-ma-jordan) 后关于极小多项式的论证，

$$
m_A\left(z\right)=\prod_{\lambda\in\sigma\left(A\right)}
\left(z-\lambda\right)^{s_\lambda}.
$$ {numbered=false}

因此 $d$ 就是极小多项式的次数。下面用埃尔米特插值（Hermite interpolation）说明，@ref(def-ma-primary-function) 与若尔当基的选择无关。

考虑把次数小于 $d$ 的多项式 $p$ 映到全部 $p^{\left(j\right)}\left(\lambda\right)$ 的线性映射，其中 $0\le j<s_\lambda$。定义域是次数小于 $d$ 的多项式空间，陪域是 $\CC^d$，两者维数相同。若这些数据全为零，则 $p$ 被 $\displaystyle \prod_\lambda\left(z-\lambda\right)^{s_\lambda}$ 整除，只能是零多项式。因此该映射是双射。

于是存在唯一的次数小于 $d$ 的多项式，与 $f$ 在所有指定阶数的导数上相同，零阶指函数值本身。由 @ref(eq-ma-func-jordan)，$f\left(A\right)=p\left(A\right)$，从而定义与基无关。这也说明只给出上述有限组数据就足够。对于幂级数，若谱在收敛圆盘内，部分和及所需各阶导数在各谱点收敛，故两种定义一致。

::: example {#exa-ma-hermite-exp title="不求若尔当基，直接计算三阶矩阵的指数"}
设三阶矩阵 $A$ 的极小多项式为 $z^2\left(z-1\right)$。在 $0$ 处需要函数值和一阶导数，在 $1$ 处只要函数值。对 $f\left(z\right)=\mathrm e^z$，先满足前两个条件，把插值多项式写成 $p\left(z\right)=1+z+cz^2$。再由 $p\left(1\right)=\mathrm e$ 得 $c=\mathrm e-2$，故

$$
\mathrm e^A=I+A+\left(\mathrm e-2\right)A^2.
$$ {numbered=false}

也可从级数验算。因为 $A^3=A^2$，从二次项起每一项都是 $A^2$ 的倍数，系数之和恰为 $\mathrm e-2$。若已知的只是特征多项式为 $z^2\left(z-1\right)$，这个公式仍成立，但在 $A$ 可对角化时，$A^2=A$，还可进一步简化。
:::

### 特征值合并时的差商

::: example {#exa-ma-divided-diff title="从两点插值求出右上角"}
考察 $T_h=\begin{bmatrix}a&1\\0&a+h\end{bmatrix}$。若 $h\ne0$，两特征值不同，插值多项式只需一次。若 $f$ 在 $a$ 附近解析，取充分小的 $h$，过两点的直线给出

$$
\begin{aligned}
d_h&=\frac{f\left(a+h\right)-f\left(a\right)}{h},\\
f\left(T_h\right)&=f\left(a\right)I+d_h\left(T_h-aI\right)\\
&=\begin{bmatrix}f\left(a\right)&d_h\\0&f\left(a+h\right)\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

对实轴上的实值函数，当实数 $h$ 趋于零，割线的斜率 $d_h$ 趋于切线的斜率 $f'\left(a\right)$。这正是二阶若尔当块的右上角。取 $a=2$、$f\left(z\right)=z^2$，得 $d_h=4+h$，解释了开篇的 $4$。对 $\mathrm e^z$ 和主对数，开篇矩阵 $J$ 的函数值分别为

$$
\begin{aligned}
\mathrm e^J&=\mathrm e^2\begin{bmatrix}1&1\\0&1\end{bmatrix},\\
\log J&=\begin{bmatrix}\log 2&1/2\\0&\log 2\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

图中改取 $a=0$，以便直接读出指数函数在原点的导数。计算很小的 $h$ 时，见 @ref(exa-ma-exp-cancellation)。

![指数曲线上固定一点，让另一点的横坐标从一减到二分之一，割线斜率逐渐接近切线斜率](../assets/figures/ma-exp-secant.svg) {#fig-ma-exp-secant caption="取指数函数并固定左端点。两条割线分别取 h 为 1 和 1/2，切线对应 h 趋于 0 时的极限。"}
:::

### 标量导数与矩阵的微分 {#sec-ma-value-vs-derivative}

固定 $f\left(z\right)=z^2$。@ref(eq-ma-func-jordan) 里的 $f'\left(2\right)=4$ 是一个数。把导函数 $f'$ 也看成一个可以作用在矩阵上的函数，则 $f'\left(A\right)=2A$ 是一个矩阵。若改变输入矩阵，问题又有不同。取 $F\left(A\right)=A^2$，将 $A$ 改为 $A+tH$，展开得

$$
\begin{aligned}
F\left(A+tH\right)-F\left(A\right)
&=t\left(AH+HA\right)\\
&\quad+t^2H^2.
\end{aligned}
$$ {numbered=false}

因 $\left\lVert H^2\right\rVert_2\le\left\lVert H\right\rVert_2^2$，去掉常数项和一次项后，余项相对于扰动的范数是高阶无穷小。一次项的系数 $DF\left(A\right)\left[H\right]=AH+HA$ 随方向 $H$ 线性变化。只有当 $AH=HA$ 时，它才等于 $f'\left(A\right)H$。一般定义和指数函数的微分分别见 @ref(def-ma-frechet) 和 @ref(eq-ma-frechet-exp)。

::: exercise {#ex-ma-offdiag-derivative title="改变一个非对角元时的变化率"}
设 $A=\diag\left(2,3\right)$，$H=e_1e_2^{\mathsf T}$。计算 $\left(A+tH\right)^2$ 的右上角。它的一阶变化率等于 $f'\left(2\right)$ 或 $f'\left(3\right)$ 吗？若把 $3$ 改成 $2$，结果如何？
:::

::: solution {fold="closed"}
$AH=2H$，$HA=3H$，$H^2=0$，故右上角恰为 $5t$。变化率 $5$ 介于 $4$ 和 $6$ 之间，正好是 $f$ 在 $2,3$ 两点间的差商。把 $3$ 改成 $2$ 后，$A=2I$ 与 $H$ 可交换，右上角变成 $4t$。这时差商的极限就是 $f'\left(2\right)$。
:::

## 矩阵函数的运算与计算方法 {#sec-ma-function-rules}

::: proposition {#prop-ma-func-rules title="谱映射与复合"}
若 $f$ 在 $\sigma\left(A\right)$ 附近解析，则有谱映射定理（spectral mapping theorem）

$$
\sigma\left(f\left(A\right)\right)=f\left(\sigma\left(A\right)\right).
$$ {#eq-ma-spec-map}

若 $g$ 在 $f\left(\sigma\left(A\right)\right)$ 附近解析，则 $g\left(f\left(A\right)\right)=\left(g\circ f\right)\left(A\right)$。
:::

::: proof
每个 $f\left(J_m\left(\lambda\right)\right)$ 都是对角元全为 $f\left(\lambda\right)$ 的上三角矩阵，故特征值恰为这些数。不同特征值可能映到同一个数，此时相应代数重数相加。

在该块上令 $K=f\left(J_m\left(\lambda\right)\right)-f\left(\lambda\right)I$。它严格上三角，故 $K^m=0$。将 $g$ 在 $f\left(\lambda\right)$ 处的泰勒多项式作用于这个块，只需保留到 $K^{m-1}$。代入 $K$ 关于 $N$ 的表达式，再舍去含 $N^m$ 及更高次幂的项，恰好是先复合两个标量泰勒展开再截断的结果。逐块变回原坐标即证。
:::

### 利用矩阵的代数关系求函数

::: proposition {#prop-ma-func-commute title="乘积的推拉恒等式与特殊矩阵的函数"}
设 $A\in\CC^{m\times n}$、$B\in\CC^{n\times m}$，$f$ 在 $AB$ 和 $BA$ 的谱附近解析，则

$$
f\left(AB\right)A=A f\left(BA\right).
$$ {#eq-ma-func-commute}

另设 $P,N,S$ 为方阵，满足 $P^2=P$、$N^2=0$、$S^2=I$。取 $s,t\in\CC$，记 $F\left(X\right)=f\left(sI+tX\right)$、$c=f\left(s\right)$、$c_\pm=f\left(s\pm t\right)$、$P_\pm=\left(I\pm S\right)/2$。假设 $f$ 在各式用到的标量点附近解析，则

$$
\begin{aligned}
F\left(P\right)&=c\left(I-P\right)+c_+P,\\
F\left(N\right)&=cI+t f'\left(s\right)N,\\
F\left(S\right)&=c_+P_++c_-P_-.
\end{aligned}
$$ {#eq-ma-func-special}
:::

::: proof
在两个谱的并集上插值，对每个特征值取两矩阵相应最大块阶数中的较大者，缺少的块按零阶计。得到同一个多项式 $p$，使 $f\left(AB\right)=p\left(AB\right)$、$f\left(BA\right)=p\left(BA\right)$。由结合律，$\left(AB\right)^kA=A\left(BA\right)^k$ 对每个 $k\ge0$ 成立。线性组合即得 @ref(eq-ma-func-commute)。

每个向量可唯一分成 $\left(I-P\right)x$ 和 $Px$，分别在 $\ker P$ 与 $\im P$ 中。$sI+tP$ 在两部分上分别乘 $s$ 与 $s+t$。对 $N$，因 $\left(tN\right)^2=0$，泰勒展开只留下前两项。对 $S$，直接相乘可知 $P_++P_-=I$、$P_+P_-=0$、$SP_\pm=\pm P_\pm$。因此在两部分上分别代入 $s+t$ 和 $s-t$ 即可 [@petersen-matrix-cookbook]。
:::

::: example {#exa-ma-inverse-projector title="另一谱点落在泰勒级数收敛圆外"}
取非零幂等矩阵 $P$ 和 $f\left(z\right)=1/z$。在 $s=1$ 处的泰勒级数收敛半径为 $1$，不能直接取增量 $t=2$。但 $I+2P$ 可逆，第一式给出

$$
\begin{aligned}
\left(I+2P\right)^{-1}&=I-P+\tfrac13 P\\
&=I-\tfrac23 P.
\end{aligned}
$$ {numbered=false}

乘回原矩阵，利用 $P^2=P$ 即得 $I$。这里仅用到 $f\left(1\right)$ 和 $f\left(3\right)$。
:::

### 预解式与柯西积分（选读） {#sec-ma-contour}

当 $z\notin\sigma\left(A\right)$ 时，称 $R\left(z;A\right)=\left(zI-A\right)^{-1}$ 为预解式（resolvent）。设 $f$ 在包含谱的开集 $\Omega$ 上解析。可在每个不同的特征值周围取一个小圆，使各闭圆盘两两不交且包含在 $\Omega$ 内。令 $\Gamma$ 为这些逆时针圆周的并，积分表示各圆周积分之和，则

$$
f\left(A\right)=\frac1{2\pi\mathrm i}\oint_\Gamma f\left(z\right)R\left(z;A\right)\dif z.
$$ {#eq-ma-cauchy-func}

若能取一条分段光滑的正向简单闭曲线，将全部特征值包在内部，且曲线及其内部都在 $\Omega$ 中，也可用这条曲线。只要求曲线本身落在解析域内，可能把 $f$ 的奇点也圈进去。

**推导**　对 $J=\lambda I+N$，把 $z-\lambda$ 提出后用有限几何级数，得到

$$
R\left(z;J\right)=\sum_{j=0}^{m-1}\frac{N^j}{\left(z-\lambda\right)^{j+1}}.
$$ {numbered=false}

由于 $N^{m-1}\ne0$，最高阶分母的系数非零，预解式在 $\lambda$ 处恰有 $m$ 阶极点。把有限和代入积分。围住 $\lambda$ 的圆周由柯西导数公式给出 $N^j$ 的系数 $f^{\left(j\right)}\left(\lambda\right)/j!$，其余圆周的积分为零。由于矩阵积分按元素计算，相似变换可以移到积分号外，故得到 @ref(eq-ma-func-jordan) 给出的同一矩阵。具体计算见 @ref(ex-ma-80)。

::: exercise {#ex-ma-contour-hole title="围道中多了一个极点"}
取一阶矩阵 $A=\begin{bmatrix}1\end{bmatrix}$，$f\left(z\right)=1/z$。分别沿以 $1$ 为圆心、半径为 $1/2$ 的圆和以 $0$ 为圆心、半径为 $2$ 的圆逆时针计算 @ref(eq-ma-cauchy-func) 的右端。哪一个给出 $A^{-1}$？
:::

::: solution {fold="closed"}
被积函数为 $1/\left(z-1\right)-1/z$。小圆只包围 $1$，除以 $2\pi\mathrm i$ 后得到 $1$，与 $A^{-1}$ 一致。大圆还包围 $0$，两项贡献相消，结果为零。第二条围道的内部含有 $f$ 的极点，不满足公式的条件。
:::

## 矩阵指数与线性系统 {#sec-ma-exp-systems}

指数函数的收敛半径为无穷大，故对任意复方阵 $A$ 都可定义矩阵指数（matrix exponential）

$$
\mathrm e^A=\exp\left(A\right)=\sum_{k=0}^\infty\frac{A^k}{k!}.
$$ {#eq-ma-expm}

例如零矩阵的指数为 $I$，而把每个元素分别取指数，会得到全一矩阵。对角矩阵的情形见 @ref(ex-ma-73)。在 Python 中，前一种运算用 `scipy.linalg.expm(A)`，后一种用 `np.exp(A)`。

::: proposition {#prop-ma-expm title="矩阵指数与常系数线性微分方程"}
设 $A,B\in\CC^{n\times n}$，同阶方阵 $P$ 可逆。则

1. $\mathrm e^{PAP^{-1}}=P\mathrm e^A P^{-1}$，且 $\left(\mathrm e^A\right)^{-1}=\mathrm e^{-A}$。
2. $\det\left(\mathrm e^A\right)=\mathrm e^{\tr A}$。
3. 若 $AB=BA$，则 $\mathrm e^{A+B}=\mathrm e^A\mathrm e^B$。一般情形见 @ref(ex-ma-79)。
4. 令 $E\left(t\right)=\mathrm e^{tA}$，则 $E'\left(t\right)=AE\left(t\right)=E\left(t\right)A$。若 $b$ 是含零实区间上的连续 $\CC^n$ 值函数，初值问题 $\dot x=Ax+b\left(t\right)$、$x\left(0\right)=x_0$ 有唯一解

$$
\begin{aligned}
x\left(t\right)&=E\left(t\right)x_0\\
&\quad+\int_0^t E\left(t-s\right)b\left(s\right)\dif s.
\end{aligned}
$$ {numbered=false}
:::

::: proof
相似变换公式来自 $\left(PAP^{-1}\right)^k=PA^kP^{-1}$。在若尔当基下，矩阵指数上三角，对角元为 $\mathrm e^{\lambda_i}$，特征值按代数重数列出。于是

$$
\det\left(\mathrm e^A\right)=\prod_{i=1}^n\mathrm e^{\lambda_i}
=\mathrm e^{\tr A}.
$$ {numbered=false}

两个指数级数绝对收敛，乘积可按总次数 $k$ 分组。如果 $AB=BA$，则第 $k$ 组满足二项式公式

$$
\sum_{j=0}^k\frac{A^j B^{k-j}}{j!\left(k-j\right)!}
=\frac{\left(A+B\right)^k}{k!}.
$$ {numbered=false}

对 $k$ 求和得到第三条。取 $B=-A$ 得逆矩阵公式，取 $tA$ 与 $sA$ 得 $E\left(t\right)E\left(s\right)=E\left(t+s\right)$。

在任一有界区间 $\left\lvert t\right\rvert\le T$ 上，指数级数逐项求导后的第 $k$ 项（$k\ge1$）的范数至多为 $\left\lVert A\right\rVert_2^k T^{k-1}/\left(k-1\right)!$。这些上界之和有限，故可逐项求导。提出一项 $A$ 即得 $E'\left(t\right)=AE\left(t\right)=E\left(t\right)A$。

对任一解 $x$，乘以 $E\left(-t\right)$ 消去齐次项，得到

$$
\frac{\dif}{\dif t}\left(E\left(-t\right)x\left(t\right)\right)=E\left(-t\right)b\left(t\right).
$$ {numbered=false}

从 $0$ 到 $t$ 积分，再左乘 $E\left(t\right)$，利用 $E\left(t\right)E\left(-s\right)=E\left(t-s\right)$ 即得所列公式。反过来，对该式求导得到 $Ax\left(t\right)+b\left(t\right)$，且代入 $t=0$ 得到 $x_0$。因此解存在且唯一。
:::

齐次系统取 $b=0$。输入由 $p$ 个分量组成时，可取 $b\left(t\right)=Bu\left(t\right)$，这里的输入矩阵 $B\in\CC^{n\times p}$ 可以是矩形。

### 若尔当链与解的长期行为

对 $J=\lambda I+N$，$N^m=0$。把标量函数 $f_t\left(z\right)=\mathrm e^{tz}$ 代入 @ref(eq-ma-func-jordan)，利用 $f_t^{\left(j\right)}\left(\lambda\right)=t^j\mathrm e^{t\lambda}$，得到

$$
\mathrm e^{tJ}=\mathrm e^{t\lambda}
\sum_{j=0}^{m-1}\frac{t^j}{j!}N^j.
$$ {#eq-ma-jordan-flow}

在标准若尔当块中，$N$ 把第 $k$ 个基向量送到前一个，且 $Ne_1=0$。因此初值 $e_k$ 只用到 $j=0,\ldots,k-1$。比较 @ref(ex-ma-74) 与 @ref(ex-ma-75)，就能看出改变特征值与改变初值分别影响哪一项。

由此还可以判定齐次系统何时对所有初值都有 $x\left(t\right)\to0$。若每个特征值的实部均为负，则每个块中有限个多项式项都被指数衰减压到零。变回原坐标只需乘固定矩阵，结论不变。反过来，只要某个 $\lambda$ 满足 $\operatorname{Re}\lambda\ge0$，取相应特征向量为初值，解的长度就不会趋于零。@ref(fig-ma-exp-transient) 将展示，即使最终衰减，解也可能先放大。

### 恒定输入与旋转

::: example {#exa-ma-exp-input title="恒定输入与奇异的系数矩阵"}
设 $\dot x_1=x_2$、$\dot x_2=1$，初值为零。系数矩阵 $N=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ 不可逆。由 $N^2=0$ 知 $\mathrm e^{tN}=I+tN$，故

$$
\begin{aligned}
x\left(t\right)&=\int_0^t\left(I+\left(t-s\right)N\right)e_2\dif s\\
&=\int_0^t\begin{bmatrix}t-s\\1\end{bmatrix}\dif s
=\begin{bmatrix}t^2/2\\t\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

第二个分量是匀加速运动的速度，第一个分量是位移。常数变易公式在零特征值处仍然适用。
:::

::: example {#exa-ma-exp-rot title="反对称矩阵的指数生成连续旋转"}
令 $K=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$，$A=\omega K$，其中 $\omega\in\RR$。因 $K^2=-I$，偶次幂为 $K^{2j}=\left(-1\right)^jI$，奇次幂为 $K^{2j+1}=\left(-1\right)^jK$。记 $\theta=\omega t$，把指数级数分成这两组，分别得到余弦和正弦级数。于是

$$
\begin{aligned}
\mathrm e^{tA}&=I\cos\theta+K\sin\theta\\
&=\begin{bmatrix}
\cos\theta&-\sin\theta\\
\sin\theta&\cos\theta
\end{bmatrix}.
\end{aligned}
$$ {numbered=false}

$Kx$ 将非零向量 $x$ 逆时针转过直角，与 $x$ 等长且正交。因此解的速度 $\omega Kx$ 垂直于位置向量，轨迹保持半径。$\omega=0$ 时解保持不动。@ref(ex-la-95) 从两组初值反推出同一个旋转矩阵。让 $\theta$ 取遍实数，便得到所有平面旋转，即从 $\mathfrak{so}\left(2\right)$ 到 $\mathrm{SO}\left(2\right)$ 的指数映射。
:::

### 同谱矩阵为何有不同的瞬态响应

取 $A_1=\diag\left(-1/2,-1\right)$，将它的右上角改成 $6$ 得到 $A_2$。两者都有特征值 $-1/2,-1$。对 $t\ge0$，记 $a=\mathrm e^{-t/2}$、$b=\mathrm e^{-t}$。由于 $A_1$ 对角，$\left\lVert \mathrm e^{tA_1}\right\rVert_2=a$。

为计算 $\mathrm e^{tA_2}$ 的第二列，取初值 $e_2$。由 $\dot x_2=-x_2$ 得 $x_2=b$，再解 $\dot x_1=-x_1/2+6x_2$，得到

$$
x_1\left(t\right)=6a\int_0^t\mathrm e^{-s/2}\dif s=12\left(a-b\right).
$$ {numbered=false}

第一列由初值 $e_1$ 得到，此时 $x_2$ 恒为零。因此

$$
\mathrm e^{tA_2}=\begin{bmatrix}a&12\left(a-b\right)\\0&b\end{bmatrix}.
$$ {numbered=false}

注意 $b=a^2$。当 $a=1/2$，即 $t=2\log 2$ 时，右上角 $12a\left(1-a\right)$ 达到最大值 $3$。这给出谱范数的下界

$$
\left\lVert \mathrm e^{tA_2}\right\rVert_2\ge\left\lVert \mathrm e^{tA_2}e_2\right\rVert_2
=\sqrt{9+1/16}>3.
$$ {numbered=false}

谱范数还要在所有单位输入中取最大值，它达到峰值的时刻未必与单个元素一致。[配套实验第 4 组](../chapters/ch-lab-02-matrix-analysis.html) 在 $\left[0,10\right]$ 上等距取 $300$ 个时刻，测得最大样本值约为 $3.0526$，对应 $t\approx1.3378$。最终两个矩阵指数都趋于零。

![两个同谱矩阵的指数谱范数，正规矩阵对应单调衰减的虚线，非正规矩阵对应先增后减的实线](../assets/figures/ma_matrix_exp_transient.png) {#fig-ma-exp-transient caption="同谱矩阵的瞬态响应。圆点标出实线上的最大样本值，连续时间的精确峰值不能只凭采样确定。"}

::: example {#exa-ma-transient-peak title="最大元素与最大放大倍数在同一时刻出现吗"}
要从 @ref(fig-ma-exp-transient) 的离散样本转到连续时间，须计算最大奇异值。令 $u=t/4\ge0$，把两个对角元的几何平均数 $\mathrm e^{-3u}$ 提出，剩下行列式为 $1$ 的矩阵

$$
M=\begin{bmatrix}
\mathrm e^u&24\sinh u\\
0&\mathrm e^{-u}
\end{bmatrix}.
$$ {numbered=false}

记较大的奇异值为 $s$。两奇异值之积为 $1$，故另一个为 $1/s$。由元素平方和等于奇异值平方和，

$$
\begin{aligned}
\left(s-1/s\right)^2
&=\left\lVert M\right\rVert_{\mathrm F}^2-2\\
&=580\sinh^2 u.
\end{aligned}
$$ {numbered=false}

令 $r=\sqrt{145}\sinh u$。因 $s\ge1$，解 $s-1/s=2r$ 得 $s=r+\sqrt{1+r^2}$。于是要最大化的谱范数为 $g\left(u\right)=\mathrm e^{-3u}s$。对数求导得

$$
\frac{g'\left(u\right)}{g\left(u\right)}
=-3+\frac{\sqrt{145}\cosh u}
{\sqrt{1+145\sinh^2 u}}.
$$ {numbered=false}

右端分式的平方等于 $1+144/\left(1+145\sinh^2 u\right)$，从 $145$ 严格递减到极限 $1$。因此导数只变号一次。令分式等于 $3$，解得 $\sinh^2 u=17/145$。在这一点 $r=\sqrt{17}$，故峰值时刻与峰值分别为

$$
\begin{aligned}
t_*&=4\operatorname{arsinh}\sqrt{\tfrac{17}{145}}\\
&\approx1.34418,\\
g\left(t_*/4\right)&=\mathrm e^{-3t_*/4}
\left(\sqrt{17}+\sqrt{18}\right)\\
&\approx3.05265.
\end{aligned}
$$ {numbered=false}

这里 $\operatorname{arsinh}$ 表示反双曲正弦。右上角到 $2\log 2\approx1.38629$ 才达到最大值。谱范数还计入对角元和初始方向的影响，峰值出现得更早。
:::

## 矩阵对数、平方根与白化 {#sec-ma-log-sqrt}

### 对数的存在性与分支

若 $\mathrm e^X=A$，称 $X$ 为 $A$ 的一个矩阵对数（matrix logarithm）。由于矩阵指数可逆，奇异矩阵没有对数。

::: theorem {#thm-ma-log-branch title="复矩阵对数与主对数"}
每个可逆复方阵都有无穷多个复矩阵对数。若 $A$ 没有落在非正实轴上的特征值，则存在唯一的对数 $X$，使它的每个特征值 $\mu$ 均满足 $-\pi<\operatorname{Im}\mu<\pi$。这个 $X$ 称为主矩阵对数（principal matrix logarithm），记作 $\log A$。
:::

::: proof
**存在性**　对每个不同的非零特征值选一个不含原点的小圆盘，令各圆盘两两不交。在每个圆盘上各取一个解析的标量对数分支，合起来记为 $f$。因 $\exp\left(f\left(z\right)\right)=z$，由 @ref(prop-ma-func-rules) 有 $\mathrm e^{f\left(A\right)}=A$。取 $X=f\left(A\right)$，则 $X+2k\pi\mathrm i I$ 对每个整数 $k$ 都是对数，因为标量矩阵与 $X$ 可交换。

**主值的唯一性**　若谱避开非正实轴，取幅角在 $\left(-\pi,\pi\right)$ 内的标量主对数。谱映射定理保证 $\log A$ 的谱在指定的开带内。若另有 $Y$ 满足 $\mathrm e^Y=A$ 且谱在同一开带内，标量恒等式 $\log\left(\mathrm e^z\right)=z$ 在该带内成立。再次应用复合公式得到 $\log A=\log\left(\mathrm e^Y\right)=Y$。
:::

::: example {#exa-ma-log-negative title="负特征值与实对数"}
一阶实矩阵 $\begin{bmatrix}-1\end{bmatrix}$ 没有实对数，因为实数的指数恒正。二阶矩阵 $-I_2$ 却有实对数 $\pi K$，其中 $K$ 是 @ref(exa-ma-exp-rot) 中的直角旋转矩阵。转过 $\pi$ 就是取相反向量。$\pi K$ 的特征值为 $\pm\pi\mathrm i$，在开带的边界上。更一般地，开带内的数取指数后不可能落在非正实轴上。由谱映射定理，含负特征值的矩阵就没有上述意义的主对数。
:::

**矩阵对数与对数行列式**　若正定矩阵 $A$ 的酉谱分解为 $A=U\Lambda U^{\mathrm H}$，则 $\log A=U\diag\left(\log\lambda_i\right)U^{\mathrm H}$ 是埃尔米特矩阵。任何埃尔米特矩阵的谱都在实轴上，故由唯一性知这是唯一的埃尔米特对数。实数的 $\log$ 均指自然对数。对特征值的对数求和可得

$$
\tr\left(\log A\right)=\log\det A.
$$ {numbered=false}

左侧先算矩阵再取迹，右侧先算标量再取对数。正定性使每个特征值均为正。对一般复矩阵，即使两个主对数都存在，这个等式也可能失效。例如取 $A=\mathrm e^{3\pi\mathrm i/4}I_2$，左侧为 $3\pi\mathrm i/2$，右侧为 $-\pi\mathrm i/2$，两者相差 $2\pi\mathrm i$。

### 对数级数与截断误差

若 $\rho\left(X\right)<1$，则 $I+X$ 的谱位于右半平面。把标量对数在 $1$ 处展开，由 @ref(prop-ma-power-series) 得

$$
\log\left(I+X\right)=\sum_{k=1}^\infty\frac{\left(-1\right)^{k-1}}k X^k.
$$ {numbered=false}

取满足 $u=\left\lVert X\right\rVert<1$ 的次乘性范数，截到第 $m$ 项后，尾项范数至多为 $u^{m+1}/\left(\left(m+1\right)\left(1-u\right)\right)$。这是把尾项的 $1/k$ 放大至 $1/\left(m+1\right)$ 再求几何级数得到的。仅有 $\rho\left(X\right)<1$ 时，指定范数下的 $u$ 未必小于 $1$，不能直接套用此界。数值例见 @ref(ex-ma-78)。

给定绝对误差容限 $\varepsilon>0$，怎样选择截断次数？从 $m=1$ 开始，令 $T_1=L_1=X$。在误差上界仍大于 $\varepsilon$ 时递推

$$
\begin{aligned}
T_{m+1}&=-\frac{m}{m+1}T_mX,\\
L_{m+1}&=L_m+T_{m+1}.
\end{aligned}
$$ {numbered=false}

因 $T_m=\left(-1\right)^{m-1}X^m/m$，$L_m$ 就是前 $m$ 项之和。例如 $u=0.3$、$\varepsilon=10^{-4}$ 时，五项的上界约为 $1.74\times10^{-4}$，六项的上界约为 $4.46\times10^{-5}$，此时可以停止。@ref(ex-ma-78) 中五项的实际误差已经小于容限。可见上界能保证精度，但可能多算一项。这里估计的是截断误差，浮点运算的舍入误差还需另计。

### 半正定平方根与白化

::: proposition {#prop-ma-sqrt title="半正定平方根的唯一性与白化变换"}
设埃尔米特半正定矩阵 $A$ 的酉谱分解为 $A=U\Lambda U^{\mathrm H}$。存在唯一的埃尔米特半正定矩阵 $B$ 满足 $B^2=A$，即

$$
A^{1/2}=U\Lambda^{1/2}U^{\mathrm H}.
$$ {#eq-ma-sqrt}

当 $A\succ0$ 时，$A^{-1/2}=\left(A^{1/2}\right)^{-1}$ 是 $A^{-1}$ 的唯一正定平方根。

若实随机向量 $X$ 有有限二阶矩，均值为 $\mu$，协方差矩阵为 $\Sigma\succ0$，则白化变换（whitening）$Z=\Sigma^{-1/2}\left(X-\mu\right)$ 使 $Z$ 均值为零，协方差为单位矩阵。
:::

::: proof
将 @ref(eq-ma-sqrt) 的右端平方即得 $A$。若 $B\succeq0$ 且 $B^2=A$，则 $AB=B^3=BA$。因此对 $Av=\lambda v$ 有 $A\left(Bv\right)=\lambda Bv$，每个 $A$ 的特征空间都在 $B$ 下不变。

在该空间上，$B$ 的限制仍是埃尔米特半正定算子，故可取标准正交特征基。其每个特征值 $\nu$ 都满足 $\nu^2=\lambda$ 且 $\nu\ge0$，从而限制恰为 $\sqrt\lambda I$。这一论证也适用于重特征值和零特征值。各特征空间的直和是全空间，故 $B$ 唯一。

令 $W=\Sigma^{-1/2}$。中心化给出 $\mathbb E Z=0$。由于 $W$ 实对称，

$$
\begin{aligned}
\operatorname{Cov}\left(Z\right)&=W\Sigma W^{\mathsf T}\\
&=\Sigma^{-1/2}\Sigma\Sigma^{-1/2}=I.
\end{aligned}
$$ {numbered=false}
:::

对正定矩阵还可以用 $A^\alpha=\exp\left(\alpha\log A\right)$ 定义任意实次幂。由 @ref(prop-ma-func-rules)，这相当于对每个正特征值取同一次幂。@ref(ex-ma-77) 只需算出一对谱投影，就可以同时求平方根、逆平方根、立方根与主对数。

平方根函数在零点没有有限导数，但半正定矩阵的零特征值都只对应一阶若尔当块，按特征值开方就足够。唯一性中的半正定限制也不能删去，例如 $I$ 和 $-I$ 的平方相同。

::: exercise {#ex-ma-whiten-rank title="协方差奇异时能白化到几维"}
设二维实随机向量的协方差为 $\Sigma=\begin{bmatrix}1&1\\1&1\end{bmatrix}$。能否通过线性变换得到两个方差均为 $1$ 且不相关的分量？若只要一个方差为 $1$ 的分量，如何利用和的方向构造？
:::

::: solution {fold="closed"}
$\rank\Sigma=1$，故 $\rank\left(W\Sigma W^{\mathsf T}\right)\le1$，不可能得到 $I_2$。令 $q=\left(1,1\right)^{\mathsf T}/\sqrt2$，则 $\Sigma q=2q$，所以 $q^{\mathsf T}\left(X-\mu\right)$ 的方差是 $2$。再除以 $\sqrt2$ 即可。

一般地，若 $\Sigma$ 的秩为 $r>0$，把正特征值及对应单位正交特征向量分别组成 $\Lambda_r,U_r$，取 $W=\Lambda_r^{-1/2}U_r^{\mathsf T}$ 就能得到 $I_r$。秩的上界表明这是可达到的最大维数。若 $r=0$，所有线性组合的方差都为零，连一个单位方差的分量也得不到。
:::

白化保证不相关，一般不能推出独立。例如令 $Y$ 等概率取 $-1,0,1$。由对称性，$\EE Y=\EE Y^3=0$，所以 $Y$ 与 $Y^2$ 的协方差为零。将两者分别中心化并除以标准差，就得到协方差为 $I_2$ 的向量，但第二个分量仍由第一个完全确定。对联合高斯向量，白化后各分量独立，见 @ref(sec-ma-gaussian-identities)。

## 计算矩阵函数时怎样选方法 {#sec-ma-func-numerics}

在 @ref(exa-ma-divided-diff) 中，只要 $h\ne0$，$T_h$ 就能对角化。可取特征向量 $e_1$ 与 $\left(1,h\right)^{\mathsf T}$。当 $h$ 趋于零，两向量趋于平行，换基矩阵的逆中出现 $1/h$，而指数差商仍趋于有限值。可见精确的函数值有极限，用这组特征向量计算却容易放大舍入误差。实际计算先看矩阵结构，再看是否需要整个结果 [@golub-vanloan]。

::: table {#tab-ma-matfunc-algo caption="按所求对象选择矩阵函数的计算方法"}
| 所求对象 | 可用方法 |
| --- | --- |
| 非负整数幂 $A^k$ | 二进制快速幂 |
| 稠密矩阵的 $\mathrm e^A$ | 缩放平方与 Padé 逼近 |
| 主对数 $\log A$ | 舒尔分解与逆缩放平方 |
| 半正定平方根 | 埃尔米特谱分解 |
| 正定逆平方根 | 对正特征值取逆平方根 |
| 稀疏矩阵的 $\mathrm e^A v$ | Krylov 子空间投影 |
:::

缩放平方法先把 $A$ 换成 $A/2^s$，用有理函数近似较小矩阵的指数，再连续平方 $s$ 次。这一步的根据是 $\mathrm e^A=\left(\mathrm e^{A/2^s}\right)^{2^s}$。计算主对数时，逆缩放平方法沿相反方向进行。若谱避开非正实轴，连续取 $s$ 次主平方根，记结果为 $B=\exp\left(2^{-s}\log A\right)$。由 @ref(thm-ma-log-branch) 中开带内的唯一性，$\log A=2^s\log B$。当 $s$ 增大时 $B$ 趋于 $I$，可在单位阵附近近似 $\log B$。这里要选定主值，若把 $I$ 的平方根任意取成 $-I$，下一步的主对数就没有定义。

若只求 $\mathrm e^A v$，可以在 $v,Av,\ldots,A^{k-1}v$ 张成的空间中近似，不必存储整个稠密指数矩阵。一般矩阵可用 Arnoldi 正交化，埃尔米特矩阵可用 Lanczos 约化。

::: example {#exa-ma-exp-cancellation title="特征值接近时如何计算指数差商"}
回到 @ref(exa-ma-divided-diff)，取 $a=0$、$f\left(z\right)=\mathrm e^z$。右上角为

$$
d_h=\begin{cases}
\left(\mathrm e^h-1\right)/h,&h\ne0,\\
1,&h=0.
\end{cases}
$$ {numbered=false}

当 $h$ 接近零时，$d_h=1+h/2+O\left(h^2\right)$。如果先把 $\mathrm e^h$ 舍入，再减去 $1$，两个接近的数相减会损失有效数字。设指数计算的绝对误差为 $\eta$，即使后两步运算精确，差商的误差也会达到 $\left\lvert \eta\right\rvert/\left\lvert h\right\rvert$。

这里的差商也能用来检验 @ref(sec-ma-value-vs-derivative) 中的矩阵微分。令 $D_h=\diag\left(0,h\right)$、$H=e_1e_2^{\mathsf T}$。在 @ref(exa-ma-divided-diff) 的插值式中，把右上角的 $1$ 换成 $t$，得到

$$
\exp\left(D_h+tH\right)=
\begin{bmatrix}1&t d_h\\0&\mathrm e^h\end{bmatrix}.
$$ {numbered=false}

当 $h=0$ 时，由 $H^2=0$ 可知上式仍成立。对 $t$ 在零点求导，就有 $D\exp\left(D_h\right)\left[H\right]=d_hH$。例如 $h=1$ 时，这个系数为 $\mathrm e-1$，而左乘或右乘 $\mathrm e^{D_h}$ 只会分别得到系数 $1$ 或 $\mathrm e$。

[配套实验第 8 组](../chapters/ch-lab-02-matrix-analysis.html) 比较两种计算顺序。直接法先算 `np.exp(h)` 再减 $1$，另一种用 `np.expm1(h)` 直接计算 $\mathrm e^h-1$，最后都除以 $h$。下表列出正步长下直接法的一次双精度计算结果，末位可能随平台而变。

| $h$ | 直接法 | 绝对误差 |
| --- | --- | --- |
| $10^{-2}$ | 1.005016708 | $1.08\times10^{-14}$ |
| $10^{-8}$ | 0.999999994 | $1.11\times10^{-8}$ |
| $10^{-12}$ | 1.000088901 | $8.89\times10^{-5}$ |
| $10^{-16}$ | 0.000000000 | $1$ |

误差按未作显示舍入的计算结果与高精度参考值之差计算。最后一行中，$\mathrm e^h$ 已经舍入为 $1$，减法后只剩零。把步长改为 $-10^{-16}$ 时，本次直接法得到约 $1.11022$。正负两侧的误差可以不同，因为 $1$ 上下两侧的浮点间距不同。对这两个步长，直接算指数增量再除以 $h$ 都得到 $1$，与矩阵指数的右上角在双精度下相符。若 $h=0$，两种商式都不能直接代入，应按导数取 $1$。
:::
