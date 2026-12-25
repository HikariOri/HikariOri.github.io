---
id: ch-ca-exercises
title: "复变函数与积分变换综合习题与参考答案"
---

# 复变函数与积分变换综合习题与参考答案

## 综合习题 {#sec-ca-exercises}

本章收录 240 道复变函数与积分变换综合习题，按专题由浅入深分为二十组，全面覆盖复数与复平面、解析函数与调和函数、初等复变函数与多值分支、复积分与柯西理论、泰勒与洛朗级数、奇点与留数、实积分求值、辐角原理与共形映射、解析延拓与特殊函数、傅里叶级数与傅里叶变换、卷积相关与广义函数、拉普拉斯变换与线性系统、离散傅里叶变换与采样、$Z$ 变换与差分方程、广义积分变换、短时傅里叶与小波变换、跨学科综合应用以及数值计算实践。全部习题的参考答案与解题提示默认折叠附于对应习题下方，点击「解答」即可展开核对。除另有说明外，本章统一约定：简单闭合积分路径取逆时针方向；傅里叶变换采用角频率形式 $\displaystyle \mathcal{F}\left\{f\right\}\left(\omega\right) = \int_{\RR} f\left(t\right)\mathrm{e}^{-\mathrm{i}\omega t} \dif t$；拉普拉斯变换默认采用单边变换 $\displaystyle \mathcal{L}\left\{f\right\}\left(s\right) = \int_0^\infty f\left(t\right)\mathrm{e}^{-st} \dif t$；$Z$ 变换默认采用双边变换 $\displaystyle \mathcal{Z}\left\{x\left[n\right]\right\}\left(z\right) = \sum_{n=-\infty}^{\infty} x\left[n\right] z^{-n}$，并要求注明收敛域。

### 复数与复平面

::: exercise {#ex-ca-1 title="复数四则运算"}
计算下列各式，并化为 $a + b\mathrm{i}$ 的代数形式：

$$
\text{(1) } \left(3 + 4\mathrm{i}\right) + \left(2 - 5\mathrm{i}\right), \quad \text{(2) } \left(2 + 3\mathrm{i}\right)\left(4 - \mathrm{i}\right), \quad \text{(3) } \frac{3 + 4\mathrm{i}}{1 - 2\mathrm{i}}, \quad \text{(4) } \frac{1}{2 + 3\mathrm{i}}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
1. $5 - \mathrm{i}$；
2. $11 + 10\mathrm{i}$；
3. $-1 + 2\mathrm{i}$；
4. $\left(2 - 3\mathrm{i}\right) / 13$。
:::

::: exercise {#ex-ca-2 title="模、辐角与共轭"}
求下列复数的模、辐角主值与共轭复数：

$$
z_1 = 1 + \mathrm{i}, \qquad z_2 = -\sqrt{3} + \mathrm{i}, \qquad z_3 = -2 - 2\mathrm{i}, \qquad z_4 = -3\mathrm{i}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
模依次为 $\sqrt{2},\; 2,\; 2\sqrt{2},\; 3$；辐角主值依次为 $\pi / 4,\; 5\pi / 6,\; -3\pi / 4,\; -\pi / 2$；共轭复数依次为 $1 - \mathrm{i},\; -\sqrt{3} - \mathrm{i},\; -2 + 2\mathrm{i},\; 3\mathrm{i}$。
:::

::: exercise {#ex-ca-3 title="复数表示形式"}
将复数 $z_1 = 2 - 2\mathrm{i}$ 与 $z_2 = 4\mathrm{e}^{\mathrm{i}\pi / 3}$ 分别写成代数形式、三角形式与指数形式。
:::

::: solution {fold="closed"}
$z_1 = 2 - 2\mathrm{i} = 2\sqrt{2}\bigl[\cos\left(-\pi / 4\right) + \mathrm{i}\sin\left(-\pi / 4\right)\bigr] = 2\sqrt{2}\mathrm{e}^{-\mathrm{i}\pi / 4}$；$z_2 = 4\mathrm{e}^{\mathrm{i}\pi / 3} = 4\bigl(\cos\frac{\pi}{3} + \mathrm{i}\sin\frac{\pi}{3}\bigr) = 2 + 2\sqrt{3}\mathrm{i}$。
:::

::: exercise {#ex-ca-4 title="棣莫弗公式"}
计算：

$$
\left(1 + \mathrm{i}\right)^{10}, \qquad \left(\sqrt{3} - \mathrm{i}\right)^{12}, \qquad \left(\frac{1 + \mathrm{i}}{1 - \mathrm{i}}\right)^7.
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为 $32\mathrm{i}$、$4096$、$-\mathrm{i}$。
:::

::: exercise {#ex-ca-5 title="复数开方"}
求方程 $z^3 = 8$、$z^4 = -16$ 与 $z^6 = 1$ 的全部复数解，并说明它们在复平面上的几何分布。
:::

::: solution {fold="closed"}
依次为：$2\mathrm{e}^{2k\pi\mathrm{i} / 3}$（$k = 0, 1, 2$），构成半径 $2$ 的正三角形；$2\mathrm{e}^{\mathrm{i}\left(\pi + 2k\pi\right) / 4}$（$k = 0, 1, 2, 3$），构成半径 $2$ 的正方形；$\mathrm{e}^{2k\pi\mathrm{i} / 6}$（$k = 0, 1, \dots, 5$），构成单位圆内接正六边形。
:::

::: exercise {#ex-ca-6 title="单位根性质"}
设 $\omega = \mathrm{e}^{2\pi\mathrm{i} / n}$（$n \geq 2$）。证明 $1 + \omega + \omega^2 + \dots + \omega^{n-1} = 0$，并进一步讨论求和 $\displaystyle \sum_{k=0}^{n-1} \omega^{mk}$（$m \in \ZZ$）在什么条件下等于 $n$，在什么条件下等于 $0$。
:::

::: solution {fold="closed"}
因 $\omega \neq 1$ 且 $\omega^n = 1$，由等比求和得 $\displaystyle \sum_{k=0}^{n-1} \omega^k = \frac{1 - \omega^n}{1 - \omega} = 0$。一般地，当 $n \mid m$ 时 $\omega^m = 1$，故 $\displaystyle \sum_{k=0}^{n-1} \omega^{mk} = n$；当 $n \nmid m$ 时 $\omega^m \neq 1$ 而 $\left(\omega^m\right)^n = 1$，故求和为 $0$。
:::

::: exercise {#ex-ca-7 title="复数几何轨迹"}
确定下列方程在复平面上表示的几何图形：

$$
\text{(1) } \left\lvert z - 2 - \mathrm{i} \right\rvert = 3, \quad \text{(2) } \left\lvert z - 1 \right\rvert = \left\lvert z + 1 \right\rvert, \quad \text{(3) } \left\lvert z - 1 \right\rvert + \left\lvert z + 1 \right\rvert = 4, \quad \text{(4) } \operatorname{Re}\left(z^2\right) = 1.
$$ {numbered=false}
:::

::: solution {fold="closed"}
1. 圆心为 $2 + \mathrm{i}$、半径为 $3$ 的圆周；
2. 虚轴 $\operatorname{Re} z = 0$；
3. 焦点为 $\pm 1$、长轴长为 $4$ 的椭圆；
4. 双曲线 $x^2 - y^2 = 1$。
:::

::: exercise {#ex-ca-8 title="阿波罗尼斯圆"}
求复平面上轨迹 $\left\lvert \frac{z - 1}{z + 1} \right\rvert = 2$ 的圆心与半径，并推导一般形式 $\left\lvert z - a \right\rvert = k\left\lvert z - b \right\rvert$（$k > 0,\; k \neq 1,\; a \neq b$）所表示圆的圆心与半径公式。
:::

::: solution {fold="closed"}
圆心为 $-5 / 3$，半径为 $4 / 3$。一般形式 $\left\lvert z - a \right\rvert = k\left\lvert z - b \right\rvert$（$k > 0,\; k \neq 1$）表示的阿波罗尼斯圆的圆心与半径为

$$
c = \frac{a - k^2 b}{1 - k^2}, \qquad R = \frac{k\left\lvert a - b \right\rvert}{\left\lvert 1 - k^2 \right\rvert}.
$$ {numbered=false}
:::

::: exercise {#ex-ca-9 title="三角不等式"}
证明复数三角不等式 $\left\lvert z_1 + z_2 \right\rvert \leq \left\lvert z_1 \right\rvert + \left\lvert z_2 \right\rvert$ 以及反三角不等式 $\bigl\lvert\left\lvert z_1 \right\rvert - \left\lvert z_2 \right\rvert\bigr\rvert \leq \left\lvert z_1 - z_2 \right\rvert$，并说明两式各自等号成立的充要条件。
:::

::: solution {fold="closed"}
展开 $\left\lvert z_1 + z_2 \right\rvert^2 = \left\lvert z_1 \right\rvert^2 + \left\lvert z_2 \right\rvert^2 + 2\operatorname{Re}\left(z_1\bar{z}_2\right) \leq \left(\left\lvert z_1 \right\rvert + \left\lvert z_2 \right\rvert\right)^2$ 即证第一式；再将 $z_1 = \left(z_1 - z_2\right) + z_2$ 代入第一式即证反三角不等式。两式等号成立的充要条件均为存在非负实数 $\lambda \geq 0$ 使 $z_1 = \lambda z_2$ 或 $z_2 = \lambda z_1$（即两向量同向或至少其一为零）。
:::

::: exercise {#ex-ca-10 title="复数旋转与缩放"}
设仿射变换 $w = \left(1 + \mathrm{i}\right)z + 2$。分析该变换的旋转角度、缩放倍数和平移向量，并求顶点为 $0, 1, \mathrm{i}$ 的三角形的像顶点。
:::

::: solution {fold="closed"}
因 $1 + \mathrm{i} = \sqrt{2}\mathrm{e}^{\mathrm{i}\pi / 4}$，该变换为逆时针旋转 $\pi / 4$、放大 $\sqrt{2}$ 倍再向右平移 $2$ 个单位；顶点 $0, 1, \mathrm{i}$ 依次映为 $2,\; 3 + \mathrm{i},\; 1 + \mathrm{i}$。
:::

::: exercise {#ex-ca-11 title="复平面区域与拓扑分类"}
判断以下集合是否为开集、闭集、有界集、连通集、单连通区域或紧集：

$$
\begin{aligned}
D_1 &= \left\{z \in \CC \mid \left\lvert z \right\rvert < 1\right\}, & D_2 &= \left\{z \in \CC \mid \left\lvert z \right\rvert \leq 1\right\}, & D_3 &= \left\{z \in \CC \mid 0 < \left\lvert z \right\rvert < 1\right\}, \\
    D_4 &= \left\{z \in \CC \mid 1 < \left\lvert z \right\rvert < 3\right\}, & D_5 &= \CC \setminus \left(-\infty, 0\right].
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
按“开集、闭集、有界、连通、单连通区域、紧集”六项依次判定：$D_1$ 为是、否、是、是、是、否；$D_2$ 为否、是、是、是、否（非开区域，虽作为拓扑空间单连通）、是；$D_3$ 与 $D_4$ 均为是、否、是、是、否、否；$D_5$ 为是、否、否、是、是、否。
:::

::: exercise {#ex-ca-12 title="复数乘法与二维实矩阵"}
设复数乘法映射 $T\left(z\right) = \left(a + \mathrm{i}b\right)z$（$a, b \in \RR$）。将其在实基 $\left\{1, \mathrm{i}\right\}$ 下表示为 $2 \times 2$ 实矩阵，证明 $\det T = a^2 + b^2$，并进一步说明它与旋转矩阵、正交矩阵以及复特征值之间的联系。
:::

::: solution {fold="closed"}
矩阵表示为 $\mathbf{M}_T = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$，行列式 $\det \mathbf{M}_T = a^2 + b^2$。写 $a + \mathrm{i}b = r\mathrm{e}^{\mathrm{i}\theta}$，则 $\mathbf{M}_T = r\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ 为正缩放因子与二维旋转（正交）矩阵之积，其特征值为共轭复数 $a \pm \mathrm{i}b$。
:::

### 复极限、复导数与解析函数

::: exercise {#ex-ca-13 title="复函数实部与虚部"}
求下列函数的实部 $u\left(x, y\right)$ 与虚部 $v\left(x, y\right)$：

$$
f\left(z\right) = z^3, \qquad g\left(z\right) = \frac{1}{z} \quad \left(z \neq 0\right), \qquad h\left(z\right) = \mathrm{e}^z.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$f\left(z\right) = \left(x^3 - 3xy^2\right) + \mathrm{i}\left(3x^2 y - y^3\right)$；$g\left(z\right) = \frac{x}{x^2 + y^2} - \mathrm{i}\frac{y}{x^2 + y^2}$；$h\left(z\right) = \mathrm{e}^x\cos y + \mathrm{i}\mathrm{e}^x\sin y$。
:::

::: exercise {#ex-ca-14 title="复极限判断"}
判断以下极限是否存在，若存在则求值：

$$
\lim_{z \to 0} \frac{\bar{z}}{z}, \qquad \lim_{z \to 0} \frac{\left\lvert z \right\rvert^2}{z}, \qquad \lim_{z \to 0} \frac{z^2}{\left\lvert z \right\rvert}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为：不存在（沿实轴与虚轴极限分别为 $1$ 与 $-1$）；$0$（因 $\left\lvert \left\lvert z \right\rvert^2 / z \right\rvert = \left\lvert z \right\rvert \to 0$）；$0$（因 $\left\lvert z^2 / \left\lvert z \right\rvert \right\rvert = \left\lvert z \right\rvert \to 0$）。
:::

::: exercise {#ex-ca-15 title="多路径极限"}
研究函数 $f\left(z\right) = \frac{xy}{x^2 + y^2}$ 在 $z = 0$ 处的极限，分别考察沿实轴、虚轴和直线 $y = kx$ 趋近的情形，并说明为何仅检验两个方向不足以断言复极限存在。
:::

::: solution {fold="closed"}
沿实轴与虚轴极限均为 $0$，但沿直线 $y = kx$ 的极限为 $k / \left(1 + k^2\right)$，随斜率 $k$ 变化，故复极限不存在。这表明复极限须沿一切路径趋于同一值。
:::

::: exercise {#ex-ca-16 title="复导数定义"}
直接利用复导数的极限定义证明：$\frac{\mathrm{d} z^2}{\mathrm{d} z} = 2z$，以及对 $z \neq 0$ 有 $\frac{\mathrm{d} \left(1 / z\right)}{\mathrm{d} z} = -1 / z^2$。
:::

::: solution {fold="closed"}
$\frac{\left(z + \Delta z\right)^2 - z^2}{\Delta z} = 2z + \Delta z \to 2z$；$\frac{1 / \left(z + \Delta z\right) - 1 / z}{\Delta z} = -\frac{1}{z\left(z + \Delta z\right)} \to -\frac{1}{z^2}$。
:::

::: exercise {#ex-ca-17 title="复可微与解析性的区别"}
研究函数 $f\left(z\right) = \left\lvert z \right\rvert^2$，求出其全部复可微点，并判断它是否在任何非空开区域内解析。
:::

::: solution {fold="closed"}
由 C–R 方程 $2x = 0$ 与 $2y = 0$ 知仅在 $z = 0$ 处复可微（且 $f'\left(0\right) = 0$），在任何非空开区域内均不解析。
:::

::: exercise {#ex-ca-18 title="柯西–黎曼方程判别解析性"}
利用柯西–黎曼方程判断下列函数的可微性与解析性：

$$
\begin{aligned}
\text{(1) } f\left(z\right) &= z^4, \\
\text{(2) } f\left(z\right) &= \bar{z}^2, \\
\text{(3) } f\left(z\right) &= \mathrm{e}^x\left(\cos y + \mathrm{i}\sin y\right), \\
\text{(4) } f\left(z\right) &= x^2 + y^2 + 2\mathrm{i}xy, \\
\text{(5) } f\left(z\right) &= x^2 - y^2 + 2\mathrm{i}xy.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
1. 、(3)、(5) 在全平面满足 C–R 方程且偏导连续，皆为整函数；
2. 与 (4) 仅在原点 $z = 0$ 处复可微，处处不解析。
:::

::: exercise {#ex-ca-19 title="参数型解析函数"}
设 $f\left(z\right) = x^2 + a y^2 + \mathrm{i} b xy$，求实常数 $a, b$ 使 $f$ 在整个复平面上解析，并写出对应的复变量表达式。
:::

::: solution {fold="closed"}
$u_x = 2x,\; v_y = bx,\; u_y = 2ay,\; v_x = by$，由 C–R 方程得 $a = -1,\; b = 2$，对应 $f\left(z\right) = z^2$。
:::

::: exercise {#ex-ca-20 title="调和函数判断"}
判断下列函数是否满足二维拉普拉斯方程：

$$
u_1 = x^2 - y^2, \qquad u_2 = x^2 + y^2, \qquad u_3 = \mathrm{e}^x\cos y, \qquad u_4 = \ln\left(x^2 + y^2\right) \quad \bigl(\left(x, y\right) \neq \left(0, 0\right)\bigr).
$$ {numbered=false}
:::

::: solution {fold="closed"}
$u_1, u_3, u_4$ 均满足 $\Delta u = 0$ 为调和函数；$u_2$ 满足 $\Delta u_2 = 4 \neq 0$，不是调和函数。
:::

::: exercise {#ex-ca-21 title="求调和共轭函数"}
已知调和函数 $u\left(x, y\right) = x^3 - 3xy^2$，求其调和共轭函数 $v\left(x, y\right)$，并构造满足 $f\left(0\right) = 0$ 的解析函数 $f\left(z\right) = u + \mathrm{i}v$。
:::

::: solution {fold="closed"}
$v\left(x, y\right) = 3x^2 y - y^3$，$f\left(z\right) = z^3$。
:::

::: exercise {#ex-ca-22 title="由实部构造解析函数"}
已知解析函数 $f\left(z\right)$ 的实部为 $u\left(x, y\right) = \mathrm{e}^x\left(x\cos y - y\sin y\right)$ 且 $f\left(0\right) = 0$，求 $f\left(z\right)$。
:::

::: solution {fold="closed"}
由 C–R 方程积分得 $v\left(x, y\right) = \mathrm{e}^x\left(x\sin y + y\cos y\right)$，故 $f\left(z\right) = z\mathrm{e}^z$。
:::

::: exercise {#ex-ca-23 title="由虚部构造解析函数"}
已知解析函数 $f\left(z\right)$ 的虚部为 $v\left(x, y\right) = 2xy + 3y$ 且 $f\left(1\right) = 4$，求 $f\left(z\right)$。
:::

::: solution {fold="closed"}
由 $u_x = v_y = 2x + 3$ 与 $u_y = -v_x = -2y$ 得 $u = x^2 - y^2 + 3x + C$；由 $f\left(1\right) = 4$ 得 $C = 0$，故 $f\left(z\right) = z^2 + 3z$。
:::

::: exercise {#ex-ca-24 title="C–R 方程的充分性反例"}
设

$$
f\left(z\right) =
    \begin{cases}
      \dfrac{x^3 + \mathrm{i}y^3}{x^2 + y^2}, & z \neq 0, \\
      0, & z = 0.
    \end{cases}
$$ {numbered=false}

  证明该函数在原点 $z = 0$ 处满足柯西–黎曼方程，但在原点处不可复微。
:::

::: solution {fold="closed"}
直接按定义求偏导得 $u_x\left(0, 0\right) = v_y\left(0, 0\right) = 1$、$u_y\left(0, 0\right) = v_x\left(0, 0\right) = 0$，满足 C–R 方程；但沿实轴差商极限为 $1$，而沿直线 $y = x$ 差商恒为 $\frac{\left(1 + \mathrm{i}\right)x^3 / \left(2x^2\right)}{\left(1 + \mathrm{i}\right)x} = \frac{1}{2}$，故在原点不可复微。
:::

::: exercise {#ex-ca-25 title="解析函数的常值判定"}
证明在连通区域 $D \subseteq \CC$ 内：

- (a) 若解析函数 $f$ 的实部恒为常数，则 $f$ 为常数；
- (b) 若解析函数 $f$ 的模 $\left\lvert f \right\rvert$ 恒为常数，则 $f$ 为常数；
- (c) 若 $f$ 与 $\bar{f}$ 同时解析，则 $f$ 为常数。
:::

::: solution {fold="closed"}
- (a) 若 $u \equiv c$，由 C–R 方程得 $v_x = v_y = 0$，由连通性 $v$ 为常数，故 $f$ 为常数；
- (b) 若 $u^2 + v^2 \equiv C^2$，当 $C = 0$ 显然；当 $C > 0$ 时对 $x, y$ 求偏导并代入 C–R 方程得线性方程组系数行列式 $u^2 + v^2 = C^2 \neq 0$，故 $u_x = u_y = v_x = v_y = 0$，$f$ 为常数（亦可由开映射定理直接得证）；
- (c) $f + \bar{f} = 2u$ 与 $\left(f - \bar{f}\right) / \mathrm{i} = 2v$ 均为实值解析函数，故由 (a) 知 $u, v$ 皆为常数。
:::

::: exercise {#ex-ca-26 title="Wirtinger 导数"}
分别计算以下函数关于 $z$ 与 $\bar{z}$ 的 Wirtinger 导数（其中 $a, b \in \CC$）：

$$
f_1\left(z\right) = z^2\bar{z}, \qquad f_2\left(z\right) = \left\lvert z \right\rvert^4, \qquad f_3\left(z\right) = \mathrm{e}^{z\bar{z}}, \qquad f_4\left(z\right) = \left\lvert az - b \right\rvert^2.
$$ {numbered=false}

  进一步求 $f_4$ 的驻点，并在 $a \neq 0$ 时确定其全局最小值。
:::

::: solution {fold="closed"}
各函数的 $\left(\frac{\partial f}{\partial z},\; \frac{\partial f}{\partial \bar{z}}\right)$ 依次为：$f_1$ 得 $\left(2z\bar{z},\; z^2\right)$；$f_2$ 得 $\left(2z\bar{z}^2,\; 2z^2\bar{z}\right)$；$f_3$ 得 $\left(\bar{z}\mathrm{e}^{z\bar{z}},\; z\mathrm{e}^{z\bar{z}}\right)$；$f_4$ 得 $\bigl(a\overline{az - b},\; \bar{a}\left(az - b\right)\bigr)$。当 $a \neq 0$ 时，$f_4$ 的唯一驻点为 $z = b / a$，全局最小值为 $0$；当 $a = 0$ 时 $f_4$ 恒为常数 $\left\lvert b \right\rvert^2$。
:::

### 初等复变函数与多值函数

::: exercise {#ex-ca-27 title="复指数函数求值"}
计算 $\mathrm{e}^{1 + \mathrm{i}\pi}$、$\mathrm{e}^{2 - \mathrm{i}\pi / 2}$ 与 $\mathrm{e}^{\mathrm{i} 3\pi / 4}$。
:::

::: solution {fold="closed"}
依次为 $-\mathrm{e}$、$-\mathrm{i}\mathrm{e}^2$、$\left(-1 + \mathrm{i}\right) / \sqrt{2}$。
:::

::: exercise {#ex-ca-28 title="复指数方程"}
求下列复指数方程的全部复数解：$\mathrm{e}^z = 1$、$\mathrm{e}^z = -2$ 与 $\mathrm{e}^z = 1 + \mathrm{i}$。
:::

::: solution {fold="closed"}
全部解（$k \in \ZZ$）依次为：$2k\pi\mathrm{i}$；$\ln 2 + \left(2k + 1\right)\pi\mathrm{i}$；$\frac{1}{2}\ln 2 + \mathrm{i}\left(\frac{\pi}{4} + 2k\pi\right)$。
:::

::: exercise {#ex-ca-29 title="复对数计算"}
求下列复对数的全部值及主值：$\log\left(-1\right)$、$\log\mathrm{i}$、$\log\left(1 - \mathrm{i}\right)$ 与 $\log\left(-2 - 2\mathrm{i}\right)$。
:::

::: solution {fold="closed"}
主值依次为 $\mathrm{i}\pi$、$\mathrm{i}\pi / 2$、$\frac{1}{2}\ln 2 - \mathrm{i}\pi / 4$、$\ln\left(2\sqrt{2}\right) - 3\mathrm{i}\pi / 4$；全部值均为各自对应主值加上 $2k\pi\mathrm{i}$（$k \in \ZZ$）。
:::

::: exercise {#ex-ca-30 title="复幂函数计算"}
计算下列复幂的全部可能值及主值：$\mathrm{i}^{\mathrm{i}}$、$\left(-1\right)^{1 / 2}$、$1^{\mathrm{i}}$ 与 $\left(-1\right)^{1 / 3}$。
:::

::: solution {fold="closed"}
全部值（$k \in \ZZ$）与主值依次为：$\mathrm{e}^{-\pi / 2 - 2k\pi}$（主值 $\mathrm{e}^{-\pi / 2}$）；$\pm\mathrm{i}$（主值 $\mathrm{i}$）；$\mathrm{e}^{-2k\pi}$（主值 $1$）；$\mathrm{e}^{\mathrm{i}\left(\pi + 2k\pi\right) / 3}$ 对 $k = 0, 1, 2$（主值 $\mathrm{e}^{\mathrm{i}\pi / 3} = \frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}$）。
:::

::: exercise {#ex-ca-31 title="复三角与双曲函数"}
计算 $\sin\mathrm{i}$、$\cos\left(2\mathrm{i}\right)$、$\tan\mathrm{i}$ 与 $\sinh\left(\mathrm{i}\pi / 2\right)$。
:::

::: solution {fold="closed"}
依次为 $\mathrm{i}\sinh 1$、$\cosh 2$、$\mathrm{i}\tanh 1$、$\mathrm{i}$。
:::

::: exercise {#ex-ca-32 title="复三角方程"}
求方程 $\sin z = 2$ 的全部复数解（提示：令 $w = \mathrm{e}^{\mathrm{i}z}$ 化为二次代数方程）。
:::

::: solution {fold="closed"}
令 $w = \mathrm{e}^{\mathrm{i}z}$ 得 $w^2 - 4\mathrm{i}w - 1 = 0$，解得 $w = \mathrm{i}\left(2 \pm \sqrt{3}\right)$，取对数得 $z = \frac{\pi}{2} + 2k\pi \pm \mathrm{i}\ln\left(2 + \sqrt{3}\right)$（$k \in \ZZ$）。
:::

::: exercise {#ex-ca-33 title="复三角函数恒等式与无界性"}
证明恒等式 $\sin^2 z + \cos^2 z = 1$ 与 $\left\lvert \sin\left(x + \mathrm{i}y\right) \right\rvert^2 = \sin^2 x + \sinh^2 y$，并由此说明 $\sin z$ 不是有界整函数。
:::

::: solution {fold="closed"}
由定义@ref(eq-ca-trig-hyp)直接平方相加得 $\sin^2 z + \cos^2 z = 1$；展开 $\sin\left(x + \mathrm{i}y\right) = \sin x\cosh y + \mathrm{i}\cos x\sinh y$ 取模平方并利用 $\cosh^2 y = 1 + \sinh^2 y$ 即得 $\left\lvert \sin\left(x + \mathrm{i}y\right) \right\rvert^2 = \sin^2 x + \sinh^2 y$。当 $y \to \infty$ 时 $\sinh^2 y \to \infty$，故 $\sin z$ 无界。
:::

::: exercise {#ex-ca-34 title="多值函数的分支点与支割线"}
确定下列多值函数的全部有限分支点，并选取使其单值解析的支割线：

$$
\sqrt{z}, \qquad \log\left(z - 2\right), \qquad \sqrt{z^2 - 1}, \qquad z^{1 / 3}.
$$ {numbered=false}

  进一步讨论无穷远点 $\infty$ 是否为各函数的分支点。
:::

::: solution {fold="closed"}
有限分支点依次为 $0$、$2$、$\pm 1$、$0$。典型支割线可分别取 $\left(-\infty, 0\right]$、$\left(-\infty, 2\right]$、闭线段 $\left[-1, 1\right]$（或 $\left(-\infty, -1\right] \cup \left[1, +\infty\right)$）与 $\left(-\infty, 0\right]$。令 $z = 1 / w$ 检验可知：除 $\sqrt{z^2 - 1}$ 在 $\infty$ 附近单值（绕极大圆一周辐角变化 $2\pi$，故 $\infty$ 不是分支点）外，其余三者在 $\infty$ 处均为分支点。
:::

::: exercise {#ex-ca-35 title="复对数主支的导数与拓扑障碍"}
在割缝平面 $D = \CC \setminus \left(-\infty, 0\right]$ 上定义复对数主支 $\operatorname{Log} z$。证明 $\frac{\mathrm{d} \operatorname{Log} z}{\mathrm{d} z} = 1 / z$，并说明为何无法在整个去心平面 $\CC \setminus \left\{0\right\}$ 上定义单值解析对数函数。
:::

::: solution {fold="closed"}
在 $D$ 上 $\mathrm{e}^{\operatorname{Log} z} = z$ 且 $\operatorname{Log} z$ 连续，由反函数复导数法则即得 $\frac{\mathrm{d} \operatorname{Log} z}{\mathrm{d} z} = 1 / \mathrm{e}^{\operatorname{Log} z} = 1 / z$。若整个 $\CC \setminus \left\{0\right\}$ 上存在单值解析对数 $L\left(z\right)$，则 $L$ 是 $1 / z$ 的全局原函数，从而 $\displaystyle \oint_{\left\lvert z \right\rvert = 1} \frac{\mathrm{d}z}{z} = 0$，与实际值 $2\pi\mathrm{i}$ 矛盾。
:::

::: exercise {#ex-ca-36 title="主值运算的恒等式陷阱"}
判断下列等式是否恒成立：

$$
\operatorname{Log}\left(z_1 z_2\right) = \operatorname{Log} z_1 + \operatorname{Log} z_2, \qquad \sqrt{z_1 z_2} = \sqrt{z_1}\sqrt{z_2}, \qquad \operatorname{Log}\left(\mathrm{e}^z\right) = z.
$$ {numbered=false}

  若不恒成立，分别给出反例，并讨论等式成立所需的辐角（或虚部）条件。
:::

::: solution {fold="closed"}
三式均不恒成立。反例依次可取：$z_1 = z_2 = -1$（左为 $0$，右为 $2\pi\mathrm{i}$）；$z_1 = z_2 = -1$（左为 $1$，右为 $\mathrm{i} \cdot \mathrm{i} = -1$）；$z = 2\pi\mathrm{i}$（左为 $0$，右为 $2\pi\mathrm{i}$）。成立条件依次为 $-\pi < \operatorname{Arg} z_1 + \operatorname{Arg} z_2 \leq \pi$、同样 $-\pi < \operatorname{Arg} z_1 + \operatorname{Arg} z_2 \leq \pi$（零值平凡成立），以及 $-\pi < \operatorname{Im} z \leq \pi$。
:::

### 复积分与柯西积分理论

::: exercise {#ex-ca-37 title="参数化计算复积分"}
计算复积分 $\displaystyle \int_C z^2 \dif z$，其中 $C$ 为从 $0$ 到 $1 + \mathrm{i}$ 的直线段。
:::

::: solution {fold="closed"}
令 $z\left(t\right) = \left(1 + \mathrm{i}\right)t$（$0 \leq t \leq 1$），积分得 $\left(1 + \mathrm{i}\right)^3 / 3 = \left(-2 + 2\mathrm{i}\right) / 3$。
:::

::: exercise {#ex-ca-38 title="非解析函数的路径依赖性"}
分别沿下列三条路径计算 $\displaystyle \int_C \bar{z} \dif z$，并比较结果：

- (a) 从 $0$ 到 $1 + \mathrm{i}$ 的直线段；
- (b) 从 $0$ 经 $1$ 到 $1 + \mathrm{i}$ 的折线；
- (c) 从 $0$ 经 $\mathrm{i}$ 到 $1 + \mathrm{i}$ 的折线。
:::

::: solution {fold="closed"}
三条路径结果依次为：

- (a) $1$；
- (b) $1 + \mathrm{i}$；
- (c) $1 - \mathrm{i}$。

因 $\bar{z}$ 不解析，积分值显著依赖路径。
:::

::: exercise {#ex-ca-39 title="圆周基本积分"}
直接利用参数化计算 $\displaystyle \oint_{\left\lvert z \right\rvert = R} z^n \dif z$（$n \in \ZZ,\; R > 0$）。
:::

::: solution {fold="closed"}
令 $z = R\mathrm{e}^{\mathrm{i}\theta}$（$0 \leq \theta \leq 2\pi$），当 $n = -1$ 时得 $2\pi\mathrm{i}$，当 $n \neq -1$ 时得 $0$。
:::

::: exercise {#ex-ca-40 title="ML 不等式估计"}
设 $C_R$ 为半径 $R > 1$ 的上半圆弧，证明

$$
\left\lvert \int_{C_R} \frac{\mathrm{d}z}{z^2 + 1} \right\rvert \leq \frac{\pi R}{R^2 - 1},
$$ {numbered=false}

  并求 $R \to \infty$ 时的极限。
:::

::: solution {fold="closed"}
在 $C_R$ 上有 $\left\lvert z^2 + 1 \right\rvert \geq \left\lvert z \right\rvert^2 - 1 = R^2 - 1$ 且弧长 $L = \pi R$，由 ML 不等式立得 $\displaystyle \left\lvert \int_{C_R} \frac{\mathrm{d}z}{z^2 + 1} \right\rvert \leq \frac{\pi R}{R^2 - 1}$，当 $R \to \infty$ 时极限为 $0$。
:::

::: exercise {#ex-ca-41 title="柯西积分定理基础"}
计算 $\displaystyle \oint_{\left\lvert z \right\rvert = 2} \left(z^4 + \mathrm{e}^z + \sin z\right) \dif z$，并说明积分结果是否依赖圆周半径。
:::

::: solution {fold="closed"}
被积函数为整函数，由柯西积分定理积分为 $0$，且与圆周半径无关。
:::

::: exercise {#ex-ca-42 title="柯西积分公式基础"}
计算围道积分 $\displaystyle \oint_{\left\lvert z \right\rvert = 2} \frac{\mathrm{e}^z}{z - 1} \dif z$ 与 $\displaystyle \oint_{\left\lvert z \right\rvert = 1} \frac{\cos z}{z - 2} \dif z$。
:::

::: solution {fold="closed"}
依次为 $2\pi\mathrm{i}\mathrm{e}$（极点 $1$ 在圆内）与 $0$（极点 $2$ 在单位圆外，由柯西积分定理为零）。
:::

::: exercise {#ex-ca-43 title="高阶柯西积分公式"}
计算围道积分 $\displaystyle \oint_{\left\lvert z \right\rvert = 2} \frac{\mathrm{e}^z}{\left(z - 1\right)^3} \dif z$ 与 $\displaystyle \oint_{\left\lvert z \right\rvert = 1} \frac{\sin z}{z^4} \dif z$。
:::

::: solution {fold="closed"}
由高阶柯西积分公式依次得 $\pi\mathrm{i}\mathrm{e}$ 与 $-\pi\mathrm{i} / 3$。
:::

::: exercise {#ex-ca-44 title="多奇点围道积分"}
分别使用部分分式分解与多连通区域柯西积分公式计算 $\displaystyle I = \oint_{\left\lvert z \right\rvert = 2} \frac{z + 1}{z\left(z - 1\right)} \dif z$。
:::

::: solution {fold="closed"}
分解 $\frac{z + 1}{z\left(z - 1\right)} = \frac{2}{z - 1} - \frac{1}{z}$，两极点 $0, 1$ 均在 $\left\lvert z \right\rvert = 2$ 内部，故 $I = 2\pi\mathrm{i}\left(2 - 1\right) = 2\pi\mathrm{i}$。
:::

::: exercise {#ex-ca-45 title="积分路径变形与奇点障碍"}
设 $f\left(z\right) = \frac{1}{z - 1}$，分别计算 $\displaystyle \oint_{\left\lvert z \right\rvert = 1/2} f\left(z\right) \dif z$ 与 $\displaystyle \oint_{\left\lvert z \right\rvert = 2} f\left(z\right) \dif z$，并解释为何不能在不避开奇点的前提下任意变形积分路径。
:::

::: solution {fold="closed"}
依次为 $0$ 与 $2\pi\mathrm{i}$。路径从 $\left\lvert z \right\rvert = 1 / 2$ 扩大到 $\left\lvert z \right\rvert = 2$ 时跨越了奇点 $z = 1$，积分值发生 $2\pi\mathrm{i}\Res\left(f, 1\right)$ 的跳变。
:::

::: exercise {#ex-ca-46 title="柯西估计应用"}
设 $f$ 在闭圆盘 $\left\lvert z \right\rvert \leq 3$ 的邻域内解析且满足 $\left\lvert f\left(z\right) \right\rvert \leq 10$，求 $\left\lvert f'\left(0\right) \right\rvert$、$\left\lvert f''\left(0\right) \right\rvert$ 与 $\left\lvert f^{\left(4\right)}\left(0\right) \right\rvert$ 的上界。
:::

::: solution {fold="closed"}
由柯西估计 @ref(eq-ca-cauchy-estimates)（$M = 10,\; R = 3$）依次得 $10 / 3$、$20 / 9$ 与 $80 / 27$。
:::

::: exercise {#ex-ca-47 title="多项式增长整函数"}
设 $f$ 为整函数且满足 $\left\lvert f\left(z\right) \right\rvert \leq A + B\left\lvert z \right\rvert^3$（$A, B > 0$），证明 $f$ 必为次数不超过 $3$ 的多项式。
:::

::: solution {fold="closed"}
对任意 $n \geq 4$ 与任意 $R > 0$，柯西估计给出 $\left\lvert f^{\left(n\right)}\left(0\right) \right\rvert \leq n!\left(A + B R^3\right) / R^n \xrightarrow{R \to \infty} 0$，故所有 $n \geq 4$ 阶泰勒系数为零，$f$ 必为次数不超过 $3$ 的多项式。
:::

::: exercise {#ex-ca-48 title="最大模与最小模原理"}
求 $f\left(z\right) = z^2 + 2$ 在闭单位圆盘 $\left\lvert z \right\rvert \leq 1$ 上的最大模与最小模，并指出分别在何处取得。
:::

::: solution {fold="closed"}
$f\left(z\right) = z^2 + 2$ 在闭单位圆盘上无零点，由最大模与最小模原理极值均在边界 $\left\lvert z \right\rvert = 1$ 上取得：最大模为 $3$（在 $z = \pm 1$ 取得），最小模为 $1$（在 $z = \pm\mathrm{i}$ 取得）。
:::

::: exercise {#ex-ca-49 title="莫雷拉定理应用"}
设 $\left\{f_n\right\}$ 为区域 $D$ 上的解析函数列，且在 $D$ 的每个紧子集上一致收敛于 $f$。利用莫雷拉定理证明 $f$ 在 $D$ 上解析。
:::

::: solution {fold="closed"}
因 $f_n$ 在紧子集上一致收敛于 $f$，故 $f$ 在 $D$ 上连续；对 $D$ 内任一实心三角形 $\Delta \subseteq D$，由一致收敛交换积分与极限得 $\displaystyle \oint_{\partial\Delta} f\left(z\right)\dif z = \lim_{n \to \infty}\oint_{\partial\Delta} f_n\left(z\right)\dif z = 0$，再由莫雷拉定理即证 $f$ 在 $D$ 内解析。
:::

::: exercise {#ex-ca-50 title="代数学基本定理"}
利用刘维尔定理证明：任意非常数复系数多项式 $p\left(z\right)$ 在复平面上至少存在一个零点（提示：反设 $p$ 无零点，考察 $1 / p\left(z\right)$）。
:::

::: solution {fold="closed"}
反设 $p\left(z\right)$ 无零点，则 $1 / p\left(z\right)$ 为全平面解析且无穷远处趋于 $0$ 的有界整函数，由刘维尔定理必为常数，与 $p$ 非常数矛盾。
:::

### 泰勒级数与洛朗级数

::: exercise {#ex-ca-51 title="幂级数收敛半径"}
求以下四个幂级数的收敛半径：

$$
\sum_{n=1}^{\infty} n z^n, \qquad \sum_{n=0}^{\infty} \frac{z^n}{n!}, \qquad \sum_{n=0}^{\infty} n!\, z^n, \qquad \sum_{n=1}^{\infty} \frac{z^n}{n^2}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
收敛半径依次为 $1$、$\infty$、$0$、$1$。
:::

::: exercise {#ex-ca-52 title="幂级数收敛域与边界分析"}
求幂级数 $\displaystyle \sum_{n=1}^{\infty} \frac{\left(z - 2\right)^n}{n \cdot 3^n}$ 的收敛半径，并判别收敛圆周上的收敛性。
:::

::: solution {fold="closed"}
收敛半径 $R = 3$。在收敛圆周 $\left\lvert z - 2 \right\rvert = 3$ 上，令 $z - 2 = 3\mathrm{e}^{\mathrm{i}\theta}$ 得 $\displaystyle \sum_{n=1}^{\infty} \frac{\mathrm{e}^{\mathrm{i}n\theta}}{n}$：在 $z = 5$（$\theta = 0$）处为调和级数发散；在圆周其余各点处由狄利克雷判别法条件收敛。
:::

::: exercise {#ex-ca-53 title="麦克劳林展开"}
将函数 $\mathrm{e}^{2z}$、$\cos\left(z^2\right)$、$\frac{1}{1 + z}$ 与 $\operatorname{Log}\left(1 + z\right)$ 在原点处展开为泰勒级数，并注明各自的收敛半径。
:::

::: solution {fold="closed"}
依次为 $\displaystyle \sum_{n=0}^{\infty} \frac{\left(2z\right)^n}{n!}$（$R = \infty$）；$\displaystyle \sum_{n=0}^{\infty} \frac{\left(-1\right)^n z^{4n}}{\left(2n\right)!}$（$R = \infty$）；$\displaystyle \sum_{n=0}^{\infty} \left(-1\right)^n z^n$（$R = 1$）；$\displaystyle \sum_{n=1}^{\infty} \frac{\left(-1\right)^{n-1} z^n}{n}$（$R = 1$）。
:::

::: exercise {#ex-ca-54 title="非零中心泰勒展开"}
将函数 $f\left(z\right) = \frac{1}{z}$ 在 $z_0 = 2$ 处展开为泰勒级数，并求其收敛半径。
:::

::: solution {fold="closed"}
$\displaystyle \frac{1}{z} = \frac{1}{2 + \left(z - 2\right)} = \sum_{n=0}^{\infty} \frac{\left(-1\right)^n}{2^{n+1}}\left(z - 2\right)^n$，收敛半径 $R = 2$。
:::

::: exercise {#ex-ca-55 title="奇点距离与收敛半径"}
求函数 $f\left(z\right) = \frac{1}{\left(z - 1\right)\left(z + 3\right)}$ 分别以 $z_0 = 0, 2, \mathrm{i}$ 为中心展开时的泰勒级数收敛半径。
:::

::: solution {fold="closed"}
奇点位于 $z = 1$ 与 $z = -3$，各中心到最近奇点的距离依次为 $1$、$1$、$\sqrt{2}$。
:::

::: exercise {#ex-ca-56 title="幂级数逐项微分"}
从几何级数 $\displaystyle \frac{1}{1 - z} = \sum_{n=0}^{\infty} z^n$（$\left\lvert z \right\rvert < 1$）出发，通过逐项微分推导 $\displaystyle \sum_{n=1}^{\infty} n z^{n-1}$ 与 $\displaystyle \sum_{n=1}^{\infty} n^2 z^n$ 的闭式表达。
:::

::: solution {fold="closed"}
对 $\displaystyle \frac{1}{1 - z} = \sum_{n=0}^{\infty} z^n$ 逐项求导得 $\displaystyle \sum_{n=1}^{\infty} n z^{n-1} = \frac{1}{\left(1 - z\right)^2}$；两边同乘 $z$ 后再求导并乘 $z$ 得 $\displaystyle \sum_{n=1}^{\infty} n^2 z^n = \frac{z\left(1 + z\right)}{\left(1 - z\right)^3}$（$\left\lvert z \right\rvert < 1$）。
:::

::: exercise {#ex-ca-57 title="幂级数逐项积分"}
利用逐项积分推导 $\operatorname{Log}\left(1 + z\right)$ 与 $\arctan z$ 在原点附近的泰勒展开。
:::

::: solution {fold="closed"}
对 $\displaystyle \frac{1}{1 + \zeta} = \sum_{n=0}^{\infty} \left(-1\right)^n \zeta^n$ 与 $\displaystyle \frac{1}{1 + \zeta^2} = \sum_{n=0}^{\infty} \left(-1\right)^n \zeta^{2n}$ 从 $0$ 到 $z$（$\left\lvert z \right\rvert < 1$）逐项积分，分别得 $\displaystyle \operatorname{Log}\left(1 + z\right) = \sum_{n=1}^{\infty} \frac{\left(-1\right)^{n-1} z^n}{n}$ 与 $\displaystyle \arctan z = \sum_{n=0}^{\infty} \frac{\left(-1\right)^n z^{2n+1}}{2n + 1}$。
:::

::: exercise {#ex-ca-58 title="基础洛朗展开"}
求函数 $f\left(z\right) = \frac{1}{z\left(z - 1\right)}$ 在区域 $0 < \left\lvert z \right\rvert < 1$ 与 $\left\lvert z \right\rvert > 1$ 内的洛朗级数展开。
:::

::: solution {fold="closed"}
当 $0 < \left\lvert z \right\rvert < 1$ 时 $\displaystyle f\left(z\right) = -\frac{1}{z} - \sum_{n=0}^{\infty} z^n$；当 $\left\lvert z \right\rvert > 1$ 时 $\displaystyle f\left(z\right) = \sum_{n=0}^{\infty} z^{-n-2}$。
:::

::: exercise {#ex-ca-59 title="多圆环洛朗展开"}
求函数 $f\left(z\right) = \frac{1}{\left(z - 1\right)\left(z - 2\right)}$ 在三个区域 $\left\lvert z \right\rvert < 1$、$1 < \left\lvert z \right\rvert < 2$ 与 $\left\lvert z \right\rvert > 2$ 内的级数展开。
:::

::: solution {fold="closed"}
先分解 $f\left(z\right) = -\frac{1}{z - 1} + \frac{1}{z - 2}$：

- 在 $\left\lvert z \right\rvert < 1$ 内：$\displaystyle f\left(z\right) = \sum_{n=0}^{\infty} \left(1 - \frac{1}{2^{n+1}}\right) z^n$；
- 在 $1 < \left\lvert z \right\rvert < 2$ 内：$\displaystyle f\left(z\right) = -\sum_{n=0}^{\infty} z^{-n-1} - \sum_{n=0}^{\infty} \frac{z^n}{2^{n+1}}$；
- 在 $\left\lvert z \right\rvert > 2$ 内：$\displaystyle f\left(z\right) = \sum_{n=0}^{\infty} \left(2^n - 1\right) z^{-n-1}$。
:::

::: exercise {#ex-ca-60 title="指数型洛朗展开"}
求 $f\left(z\right) = \mathrm{e}^{1 / z}$ 在原点 $z = 0$ 附近的洛朗级数展开，并确定其收敛区域。
:::

::: solution {fold="closed"}
$\displaystyle \mathrm{e}^{1 / z} = \sum_{n=0}^{\infty} \frac{z^{-n}}{n!}$，收敛区域为去心全平面 $0 < \left\lvert z \right\rvert < \infty$。
:::

::: exercise {#ex-ca-61 title="三角函数洛朗展开"}
求 $\frac{\sin z}{z^4}$ 与 $\frac{1 - \cos z}{z^5}$ 在原点附近的洛朗展开，至少写出前三个非零项。
:::

::: solution {fold="closed"}
$\frac{\sin z}{z^4} = z^{-3} - \frac{1}{6} z^{-1} + \frac{1}{120} z - \dots$；$\frac{1 - \cos z}{z^5} = \frac{1}{2} z^{-3} - \frac{1}{24} z^{-1} + \frac{1}{720} z - \dots$。
:::

::: exercise {#ex-ca-62 title="非零中心洛朗展开"}
求函数 $f\left(z\right) = \frac{1}{z\left(z - 1\right)}$ 以 $z_0 = 1$ 为中心、在去心圆盘 $0 < \left\lvert z - 1 \right\rvert < 1$ 内的洛朗级数展开。
:::

::: solution {fold="closed"}
令 $w = z - 1$，则 $f\left(z\right) = \frac{1}{w\left(1 + w\right)} = \frac{1}{z - 1} - 1 + \left(z - 1\right) - \left(z - 1\right)^2 + \dots$（$0 < \left\lvert z - 1 \right\rvert < 1$）。
:::

::: exercise {#ex-ca-63 title="复积分提取级数系数"}
利用复积分公式计算 $\displaystyle \frac{1}{2\pi\mathrm{i}} \oint_{\left\lvert z \right\rvert = 1} \frac{\mathrm{e}^{2z}}{z^6} \dif z$，并说明结果与泰勒系数的关系。
:::

::: solution {fold="closed"}
积分等于 $\mathrm{e}^{2z}$ 的麦克劳林展开中 $z^5$ 项的系数，即 $2^5 / 5! = 4 / 15$。
:::

::: exercise {#ex-ca-64 title="幂级数内闭一致收敛与逐项运算"}
证明幂级数 $\displaystyle \sum_{n=0}^{\infty} a_n z^n$ 在任意闭圆盘 $\left\lvert z \right\rvert \leq r < R$（$R$ 为收敛半径）上一致收敛，并说明如何由此确立逐项积分与逐项求导的合法性。
:::

::: solution {fold="closed"}
任取 $r < \rho < R$，因 $\displaystyle \sum a_n \rho^n$ 收敛故 $\left\lvert a_n \right\rvert\rho^n \leq M$，从而在 $\left\lvert z \right\rvert \leq r$ 上有 $\left\lvert a_n z^n \right\rvert \leq M\left(r / \rho\right)^n$，由魏尔斯特拉斯 $M$-判别法得一致收敛。一致收敛保证可交换积分与求和，结合莫雷拉定理及高阶柯西积分公式即可严格确立逐项求导的合法性。
:::

### 零点、奇点与留数

::: exercise {#ex-ca-65 title="零点及其阶数"}
求下列函数的全部零点及重数：

$$
f\left(z\right) = z^3\left(z - 1\right)^2\left(z + 2\right), \qquad g\left(z\right) = \sin^3 z, \qquad h\left(z\right) = \mathrm{e}^z - 1.
$$ {numbered=false}
:::

::: solution {fold="closed"}
$f$ 的零点 $0, 1, -2$ 分别为 $3, 2, 1$ 阶；$g$ 的零点 $n\pi$（$n \in \ZZ$）均为 $3$ 阶；$h$ 的零点 $2n\pi\mathrm{i}$（$n \in \ZZ$）均为一阶。
:::

::: exercise {#ex-ca-66 title="孤立奇点分类"}
判断下列函数在原点 $z = 0$ 处的孤立奇点类型：

$$
\frac{\sin z}{z}, \qquad \frac{1 - \cos z}{z^3}, \qquad \frac{1}{z^5}, \qquad \mathrm{e}^{1 / z}, \qquad \sin\left(\frac{1}{z}\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为：可去奇点、一阶极点、五阶极点、本性奇点、本性奇点。
:::

::: exercise {#ex-ca-67 title="可去奇点补定义"}
求下列函数在原点 $z = 0$ 处补定义后应取的值以使其解析：

$$
\frac{\mathrm{e}^z - 1}{z}, \qquad \frac{1 - \cos z}{z^2}, \qquad \frac{\sin z - z}{z^3}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
补定义取值依次为 $1$、$1 / 2$、$-1 / 6$。
:::

::: exercise {#ex-ca-68 title="一阶极点留数"}
求函数 $f\left(z\right) = \frac{1}{z^2 + 4}$ 与 $g\left(z\right) = \frac{z + 1}{z^2 - 1}$ 在全部有限奇点处的留数。
:::

::: solution {fold="closed"}
$f$ 在 $2\mathrm{i}, -2\mathrm{i}$ 的留数分别为 $\frac{1}{4\mathrm{i}}$ 与 $-\frac{1}{4\mathrm{i}}$；$g\left(z\right) = \frac{1}{z - 1}$（$z = -1$ 为可去奇点），仅在 $z = 1$ 有一阶极点且留数为 $1$。
:::

::: exercise {#ex-ca-69 title="高阶极点留数"}
计算下列留数：

$$
\Res\left(\frac{\mathrm{e}^z}{z^3}, 0\right), \qquad \Res\left(\frac{\cos z}{z^5}, 0\right), \qquad \Res\left(\frac{1}{z\left(z - 1\right)^2}, 1\right).
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为 $1 / 2$、$1 / 24$、$-1$。
:::

::: exercise {#ex-ca-70 title="分式型函数留数"}
求 $f\left(z\right) = \frac{1}{z^4 - 1}$ 在全部有限极点处的留数。
:::

::: solution {fold="closed"}
一阶极点为 $z_0 \in \left\{1, -1, \mathrm{i}, -\mathrm{i}\right\}$，由分式公式 $\Res\left(f, z_0\right) = \frac{1}{4z_0^3} = \frac{z_0}{4}$，依次为 $\frac{1}{4},\; -\frac{1}{4},\; \frac{\mathrm{i}}{4},\; -\frac{\mathrm{i}}{4}$。
:::

::: exercise {#ex-ca-71 title="三角函数的极点与留数"}
确定 $\tan z$ 与 $\cot z$ 的全部极点，并计算各自对应的留数。
:::

::: solution {fold="closed"}
$\tan z$ 在 $\frac{\pi}{2} + k\pi$（$k \in \ZZ$）有一阶极点，留数均为 $-1$；$\cot z$ 在 $k\pi$（$k \in \ZZ$）有一阶极点，留数均为 $1$。
:::

::: exercise {#ex-ca-72 title="本性奇点留数"}
计算 $\Res\left(\mathrm{e}^{1 / z}, 0\right)$、$\Res\left(z^2 \mathrm{e}^{1 / z}, 0\right)$ 与 $\Res\left(\mathrm{e}^{1 / z^2}, 0\right)$。
:::

::: solution {fold="closed"}
展开洛朗级数读取 $z^{-1}$ 系数，依次得 $1$、$1 / 6$、$0$。
:::

::: exercise {#ex-ca-73 title="复合函数留数"}
计算 $\Res\left(\frac{\mathrm{e}^z}{\sin z}, 0\right)$ 与 $\Res\left(\frac{1}{\left(\mathrm{e}^z - 1\right)^2}, 0\right)$。
:::

::: solution {fold="closed"}
依次为 $1$（一阶极点）与 $-1$（展开 $\left(\mathrm{e}^z - 1\right)^{-2} = z^{-2}\left(1 + z / 2 + \dots\right)^{-2} = z^{-2} - z^{-1} + \dots$）。
:::

::: exercise {#ex-ca-74 title="零极点抵消后的留数"}
研究函数 $f\left(z\right) = \frac{z^2 - 1}{\left(z - 1\right)^3\left(z + 1\right)^2}$，判断 $z = 1$ 与 $z = -1$ 处的极点阶数，并求留数。
:::

::: solution {fold="closed"}
化简得 $f\left(z\right) = \frac{1}{\left(z - 1\right)^2\left(z + 1\right)}$：$z = 1$ 为二阶极点，留数为 $-1 / 4$；$z = -1$ 为一阶极点，留数为 $1 / 4$。
:::

::: exercise {#ex-ca-75 title="无穷远奇点分类"}
判断下列函数在无穷远点 $z = \infty$ 处的奇点类型：

$$
z^3 + 2z, \qquad \frac{1}{z^2 + 1}, \qquad \mathrm{e}^z, \qquad \frac{z^2 + 1}{z^2 - 1}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为：三阶极点、可去奇点、本性奇点、可去奇点。
:::

::: exercise {#ex-ca-76 title="无穷远留数计算"}
求下列函数的无穷远留数 $\Res\left(f, \infty\right)$：

$$
\frac{z + 2}{z^2 - 1}, \qquad \frac{1}{z^2 + 1}, \qquad \frac{z^2}{z - 1}.
$$ {numbered=false}
:::

::: solution {fold="closed"}
利用@ref(eq-ca-res-inf)计算依次得 $-1$、$0$、$-1$。
:::

::: exercise {#ex-ca-77 title="有理函数的留数和为零"}
设 $f\left(z\right) = P\left(z\right) / Q\left(z\right)$ 为有理函数且满足 $\deg Q \geq \deg P + 2$，证明 $f$ 在全部有限奇点处的留数之和为零。
:::

::: solution {fold="closed"}
当 $\deg Q \geq \deg P + 2$ 时，在大圆周 $\left\lvert z \right\rvert = R$ 上 $\left\lvert f\left(z\right) \right\rvert = O\left(R^{-2}\right)$，由 ML 不等式得 $\displaystyle \oint_{\left\lvert z \right\rvert = R} f\left(z\right)\dif z = O\left(R^{-1}\right) \to 0$，即 $\Res\left(f, \infty\right) = 0$，故全部有限奇点留数之和为零。
:::

::: exercise {#ex-ca-78 title="本性奇点的值分布行为"}
研究 $f\left(z\right) = \mathrm{e}^{1 / z}$ 当 $z \to 0$ 时分别沿正实轴、负实轴与虚轴趋近的行为。进一步证明：对任意非零复数 $w \in \CC \setminus \left\{0\right\}$，存在趋于零的复数序列 $\left\{z_n\right\}$ 使 $\mathrm{e}^{1 / z_n} = w$，并说明它与卡索拉蒂–魏尔斯特拉斯定理及皮卡定理的联系。
:::

::: solution {fold="closed"}
沿正实轴趋于 $+\infty$，沿负实轴趋于 $0$，沿虚轴模恒为 $1$ 且剧烈振荡无极限。对任意 $w \neq 0$，任取 $\log w$ 的一个值并令 $z_n = \frac{1}{\log w + 2n\pi\mathrm{i}}$（避开分母为零的项），则 $z_n \to 0$ 且 $\mathrm{e}^{1 / z_n} = w$。这表明 $\mathrm{e}^{1 / z}$ 在本性奇点邻域内不仅像集稠密（卡索拉蒂–魏尔斯特拉斯定理），而且精确取遍除 $0$ 以外的一切复数值无穷多次（皮卡大定理）。
:::

### 留数定理与实积分

::: exercise {#ex-ca-79 title="留数定理基础"}
计算围道积分 $\displaystyle \oint_{\left\lvert z \right\rvert = 3} \frac{\mathrm{d}z}{\left(z - 1\right)\left(z - 2\right)}$。
:::

::: solution {fold="closed"}
两极点 $1, 2$ 均在圆内，留数分别为 $-1$ 与 $+1$，故积分为 $0$。
:::

::: exercise {#ex-ca-80 title="不同积分路径的留数对比"}
分别计算围道积分 $\displaystyle \oint_{\left\lvert z \right\rvert = 3 / 2} \frac{\mathrm{d}z}{\left(z - 1\right)\left(z - 2\right)}$ 与 $\displaystyle \oint_{\left\lvert z \right\rvert = 5 / 2} \frac{\mathrm{d}z}{\left(z - 1\right)\left(z - 2\right)}$。
:::

::: solution {fold="closed"}
$\left\lvert z \right\rvert = 3 / 2$ 仅包含极点 $1$，得 $-2\pi\mathrm{i}$；$\left\lvert z \right\rvert = 5 / 2$ 包含两极点，得 $0$。
:::

::: exercise {#ex-ca-81 title="高阶极点围道积分"}
计算围道积分 $\displaystyle \oint_{\left\lvert z \right\rvert = 2} \frac{\mathrm{e}^z}{z^2\left(z - 1\right)} \dif z$。
:::

::: solution {fold="closed"}
$\Res\left(f, 0\right) = -2$、$\Res\left(f, 1\right) = \mathrm{e}$，故积分为 $2\pi\mathrm{i}\left(\mathrm{e} - 2\right)$。
:::

::: exercise {#ex-ca-82 title="本性奇点围道积分"}
计算围道积分 $\displaystyle \oint_{\left\lvert z \right\rvert = 1} z^3 \mathrm{e}^{1 / z} \dif z$。
:::

::: solution {fold="closed"}
$\Res\left(z^3\mathrm{e}^{1 / z}, 0\right) = 1 / 4! = 1 / 24$，故积分为 $2\pi\mathrm{i} / 24 = \pi\mathrm{i} / 12$。
:::

::: exercise {#ex-ca-83 title="实有理函数积分"}
利用留数定理计算 $\displaystyle \int_{-\infty}^{\infty} \frac{\mathrm{d}x}{x^2 + a^2}$（$a > 0$）。
:::

::: solution {fold="closed"}
上半平面仅有一阶极点 $z = \mathrm{i}a$，留数 $\frac{1}{2\mathrm{i}a}$，故积分为 $\pi / a$。
:::

::: exercise {#ex-ca-84 title="高阶实有理函数积分"}
分别使用二阶极点留数法与对参数 $a$ 求导的方法计算 $\displaystyle \int_{-\infty}^{\infty} \frac{\mathrm{d}x}{\left(x^2 + a^2\right)^2}$（$a > 0$）。
:::

::: solution {fold="closed"}
在二阶极点 $z = \mathrm{i}a$ 处留数为 $\frac{1}{4\mathrm{i}a^3}$，得 $\frac{\pi}{2a^3}$；亦可对@ref(ex-ca-83) 两边关于 $a$ 求导得 $\displaystyle -\int \frac{2a}{\left(x^2 + a^2\right)^2}\dif x = -\frac{\pi}{a^2}$，结果一致。
:::

::: exercise {#ex-ca-85 title="四次多项式实积分"}
先确定被积函数 $1 / \left(1 + z^4\right)$ 的全部复极点，再利用上半平面半圆闭合路径计算 $\displaystyle \int_{-\infty}^{\infty} \frac{\mathrm{d}x}{1 + x^4}$。
:::

::: solution {fold="closed"}
四个一阶极点为 $\mathrm{e}^{\mathrm{i}\pi / 4},\; \mathrm{e}^{\mathrm{i}3\pi / 4},\; \mathrm{e}^{\mathrm{i}5\pi / 4},\; \mathrm{e}^{\mathrm{i}7\pi / 4}$，前两者在上半平面，留数和乘 $2\pi\mathrm{i}$ 得 $\pi / \sqrt{2}$。
:::

::: exercise {#ex-ca-86 title="三角有理函数积分"}
利用代换 $z = \mathrm{e}^{\mathrm{i}\theta}$ 计算 $\displaystyle \int_0^{2\pi} \frac{\mathrm{d}\theta}{a + b\cos\theta}$（其中 $a, b \in \RR$ 且 $a > \left\lvert b \right\rvert$）。
:::

::: solution {fold="closed"}
换元后化为 $\displaystyle \oint_{\left\lvert z \right\rvert = 1} \frac{2\mathrm{d}z}{\mathrm{i}\left(bz^2 + 2az + b\right)}$，单位圆内仅有一个一阶极点 $z_1 = \left(-a + \sqrt{a^2 - b^2}\right) / b$（$b = 0$ 平凡成立），计算留数得 $\frac{2\pi}{\sqrt{a^2 - b^2}}$。
:::

::: exercise {#ex-ca-87 title="带平方分母的三角积分"}
分别使用留数法与参数微分法计算 $\displaystyle \int_0^{2\pi} \frac{\mathrm{d}\theta}{\left(2 + \cos\theta\right)^2}$。
:::

::: solution {fold="closed"}
由@ref(ex-ca-86) 取 $b = 1$ 并关于 $a$ 求导，在 $a = 2$ 处得 $\frac{4\pi}{3\sqrt{3}}$；直接用二阶极点留数法结果相同。
:::

::: exercise {#ex-ca-88 title="傅里叶型振荡积分"}
利用若尔当引理计算 $\displaystyle \int_{-\infty}^{\infty} \frac{\mathrm{e}^{\mathrm{i}bx}}{x^2 + a^2} \dif x$（$a > 0,\; b \in \RR$），并讨论 $b > 0$ 与 $b < 0$ 时上半平面与下半平面闭合路径选择的区别。
:::

::: solution {fold="closed"}
结果为 $\frac{\pi}{a}\mathrm{e}^{-a\left\lvert b \right\rvert}$。当 $b > 0$ 时 $\mathrm{e}^{\mathrm{i}bz}$ 在上半平面指数衰减，须取上半平面正向半圆围道（含极点 $\mathrm{i}a$）；当 $b < 0$ 时须改取下半平面顺时针半圆围道（含极点 $-\mathrm{i}a$，留数前添负号）。
:::

::: exercise {#ex-ca-89 title="狄利克雷积分"}
利用带有原点处小半圆绕行的闭合围道，证明 $\displaystyle \int_0^\infty \frac{\sin x}{x} \dif x = \frac{\pi}{2}$。
:::

::: solution {fold="closed"}
对 $f\left(z\right) = \mathrm{e}^{\mathrm{i}z} / z$ 沿带原点小半圆绕行的上半平面大围道积分：围道内无奇点，由若尔当引理大圆弧积分为 $0$，小半圆贡献 $-\pi\mathrm{i}\Res\left(f, 0\right) = -\pi\mathrm{i}$，取虚部即得 $\displaystyle \int_{-\infty}^{\infty} \frac{\sin x}{x}\dif x = \pi$，由偶性得 $\pi / 2$。
:::

::: exercise {#ex-ca-90 title="柯西主值积分"}
计算柯西主值 $\displaystyle \operatorname{PV}\int_{-\infty}^{\infty} \frac{\mathrm{e}^{\mathrm{i}ax}}{x} \dif x$（$a \neq 0$），并说明为何不能简单地按普通反常积分处理。
:::

::: solution {fold="closed"}
同@ref(ex-ca-89) 按 $a > 0$ 与 $a < 0$ 分别取上、下半平面围道并利用半留数引理，得 $\mathrm{i}\pi\sgn\left(a\right)$。由于被积函数在原点处有非可积奇性 $1 / x$，普通广义积分发散，仅对称柯西主值收敛。
:::

::: exercise {#ex-ca-91 title="钥匙孔围道积分"}
利用钥匙孔围道（Keyhole Contour）证明 $\displaystyle \int_0^\infty \frac{x^{\alpha - 1}}{1 + x} \dif x = \frac{\pi}{\sin\left(\pi\alpha\right)}$（$0 < \alpha < 1$），要求明确复幂函数的解析分支、支割线以及大小圆弧上积分的极限。
:::

::: solution {fold="closed"}
沿正实轴作支割线并取分支 $\arg z \in \left(0, 2\pi\right)$，构造钥匙孔围道（内含一阶极点 $z = -1 = \mathrm{e}^{\mathrm{i}\pi}$）。大小圆弧积分因 $0 < \alpha < 1$ 分别趋于 $0$，上下岸合并给出 $\displaystyle \left(1 - \mathrm{e}^{2\pi\mathrm{i}\alpha}\right)\int_0^\infty \frac{x^{\alpha - 1}}{1 + x}\dif x = 2\pi\mathrm{i}\mathrm{e}^{\mathrm{i}\pi\left(\alpha - 1\right)}$，化简即得 $\frac{\pi}{\sin\left(\pi\alpha\right)}$。
:::

::: exercise {#ex-ca-92 title="对数反常积分"}
利用复积分方法计算 $\displaystyle I\left(a\right) = \int_0^\infty \frac{\ln x}{x^2 + a^2} \dif x$（$a > 0$），再使用实变量代换验证结果。
:::

::: solution {fold="closed"}
取上半平面带原点小圆弧绕行的半圆围道，选支割线为负虚轴的 $\log z$ 计算 $\displaystyle \oint \frac{\log z}{z^2 + a^2}\dif z$ 并取实部得 $I\left(a\right) = \frac{\pi\ln a}{2a}$。实代换验证：令 $x = a^2 / t$ 得 $\displaystyle I\left(a\right) = \frac{2\ln a}{a}\int_0^\infty \frac{\mathrm{d}u}{u^2 + 1} - I\left(a\right)$，立得相同结果。
:::

### 辐角原理与共形映射

::: exercise {#ex-ca-93 title="绕数计算"}
设闭曲线 $C \colon z = 2\mathrm{e}^{\mathrm{i}t}$（$0 \leq t \leq 4\pi$），计算曲线 $C$ 关于点 $z = 0, 1, 3$ 的绕数。
:::

::: solution {fold="closed"}
曲线逆时针绕圆盘 $\left\lvert z \right\rvert < 2$ 两周，故关于 $z = 0, 1, 3$ 的绕数依次为 $2,\; 2,\; 0$。
:::

::: exercise {#ex-ca-94 title="辐角原理应用"}
设 $f\left(z\right) = \frac{\left(z - 1\right)^3\left(z + 2\right)^2}{z^4}$，计算 $\displaystyle \frac{1}{2\pi\mathrm{i}}\oint_{\left\lvert z \right\rvert = 3} \frac{f'\left(z\right)}{f\left(z\right)} \dif z$。
:::

::: solution {fold="closed"}
$\left\lvert z \right\rvert = 3$ 内部零点总重数 $Z = 3 + 2 = 5$、极点总重数 $P = 4$，由辐角原理得 $Z - P = 1$。
:::

::: exercise {#ex-ca-95 title="鲁歇定理基础"}
判断多项式 $p\left(z\right) = z^5 + 3z + 1$ 在开圆盘 $\left\lvert z \right\rvert < 2$ 内有多少个零点。
:::

::: solution {fold="closed"}
见@ref(exa-ca-rouche-roots)，共有 $5$ 个零点。
:::

::: exercise {#ex-ca-96 title="单位圆内的零点计数"}
利用鲁歇定理确定多项式 $p\left(z\right) = z^4 - 5z + 1$ 在单位圆盘 $\left\lvert z \right\rvert < 1$ 内部的零点个数。
:::

::: solution {fold="closed"}
在单位圆周 $\left\lvert z \right\rvert = 1$ 上取 $f\left(z\right) = -5z$、$g\left(z\right) = z^4 + 1$，有 $\left\lvert g\left(z\right) \right\rvert \leq 2 < 5 = \left\lvert f\left(z\right) \right\rvert$，由鲁歇定理知单位圆内恰有 $1$ 个零点。
:::

::: exercise {#ex-ca-97 title="圆环内的根分布定位"}
证明方程 $z^5 + z + 10 = 0$ 的全部复根均满足 $1 < \left\lvert z \right\rvert < 2$。
:::

::: solution {fold="closed"}
在 $\left\lvert z \right\rvert = 1$ 上 $\left\lvert z^5 + z \right\rvert \leq 2 < 10$，故 $\left\lvert z \right\rvert < 1$ 内有 $0$ 个根（且圆周上无根）；在 $\left\lvert z \right\rvert = 2$ 上 $\left\lvert z + 10 \right\rvert \leq 12 < 32 = \left\lvert z^5 \right\rvert$，故 $\left\lvert z \right\rvert < 2$ 内有全部 $5$ 个根。因此所有根满足 $1 < \left\lvert z \right\rvert < 2$。
:::

::: exercise {#ex-ca-98 title="平方映射"}
研究映射 $w = z^2$ 分别将下列区域映向何处：

- (a) 第一象限；
- (b) 上半平面；
- (c) 开单位圆盘。

讨论各情形下映射是否为一一对应，以及在哪些点处不具有局部共形性。
:::

::: solution {fold="closed"}
像区域依次为：

- (a) 上半平面（双射）；
- (b) 割缝平面 $\CC \setminus \left[0, +\infty\right)$（双射）；
- (c) 开单位圆盘（非单射，非零点有二对一原像）。

仅在临界点 $z = 0$（$f'\left(0\right) = 0$）处不共形。
:::

::: exercise {#ex-ca-99 title="指数映射"}
研究 $w = \mathrm{e}^z$ 将水平带形 $0 < \operatorname{Im} z < \pi$ 映射到何处，并判断其是否为双全纯映射。
:::

::: solution {fold="closed"}
像区域为上半平面 $\operatorname{Im} w > 0$，且为双全纯映射（逆映射为对数主支 $\operatorname{Log} w$）。
:::

::: exercise {#ex-ca-100 title="凯莱变换"}
证明莫比乌斯变换 $w = \frac{z - \mathrm{i}}{z + \mathrm{i}}$ 将上半平面映为单位圆盘，并求出其逆映射。
:::

::: solution {fold="closed"}
对 $\operatorname{Im} z > 0$ 有 $\left\lvert z - \mathrm{i} \right\rvert^2 - \left\lvert z + \mathrm{i} \right\rvert^2 = -4\operatorname{Im} z < 0$，即 $\left\lvert w \right\rvert < 1$；解 $w\left(z + \mathrm{i}\right) = z - \mathrm{i}$ 得逆映射 $z = \mathrm{i}\frac{1 + w}{1 - w}$。
:::

::: exercise {#ex-ca-101 title="三点确定莫比乌斯变换"}
求满足 $f\left(0\right) = 1,\; f\left(1\right) = 0,\; f\left(\infty\right) = \infty$ 的莫比乌斯变换；进一步求将 $0, 1, \infty$ 依次映为 $1, \mathrm{i}, -1$ 的莫比乌斯变换。
:::

::: solution {fold="closed"}
利用交比公@ref(eq-ca-cross-ratio)依次得 $f\left(z\right) = 1 - z$ 与 $f\left(z\right) = \frac{1 + \mathrm{i}z}{1 - \mathrm{i}z}$。
:::

::: exercise {#ex-ca-102 title="反演与广义圆的像"}
研究反演映射 $w = 1 / z$ 如何映射圆周 $\left\lvert z \right\rvert = 2$、直线 $\operatorname{Re} z = 1$ 与圆周 $\left\lvert z - 1 \right\rvert = 1$，验证莫比乌斯变换保持广义圆的性质。
:::

::: solution {fold="closed"}
像依次为：圆周 $\left\lvert w \right\rvert = 1 / 2$；圆周 $\left\lvert w - 1 / 2 \right\rvert = 1 / 2$（含 $w = 0$，在扩充平面下对应 $z = \infty$）；直线 $\operatorname{Re} w = 1 / 2$。
:::

::: exercise {#ex-ca-103 title="共形性与雅可比矩阵"}
设 $f\left(z\right) = u + \mathrm{i}v$ 为解析函数，其二维实雅可比矩阵为

$$
\mathbf{J}_f = \begin{bmatrix} u_x & u_y \\ v_x & v_y \end{bmatrix}.
$$ {numbered=false}

  证明 $\mathbf{J}_f^{\mathsf{T}} \mathbf{J}_f = \left\lvert f'\left(z\right) \right\rvert^2 \mathbf{I}$ 以及 $\det\mathbf{J}_f = \left\lvert f'\left(z\right) \right\rvert^2$，并从线性代数角度解释共形映射保持局部夹角的几何原因。
:::

::: solution {fold="closed"}
由 C–R 方程将 $\mathbf{J}_f$ 写为 $\begin{bmatrix} a & -b \\ b & a \end{bmatrix}$（$a = u_x,\; b = v_x$），直接矩阵乘法即得 $\mathbf{J}_f^{\mathsf{T}} \mathbf{J}_f = \left(a^2 + b^2\right)\mathbf{I} = \left\lvert f'\left(z\right) \right\rvert^2 \mathbf{I}$ 与 $\det \mathbf{J}_f = \left\lvert f'\left(z\right) \right\rvert^2$。因此当 $f'\left(z\right) \neq 0$ 时线性近似为各向同性缩放与旋转之复合，保持任意两切向量的夹角与定向。
:::

::: exercise {#ex-ca-104 title="施瓦茨引理与施瓦茨–皮克不等式"}
证明：若全纯函数 $f$ 将单位圆盘映入自身且 $f\left(0\right) = 0$，则 $\left\lvert f\left(z\right) \right\rvert \leq \left\lvert z \right\rvert$。进一步证明 $\varphi_a\left(z\right) = \frac{z - a}{1 - \bar{a}z}$（$\left\lvert a \right\rvert < 1$）是单位圆盘的双全纯自同构，并由此推导施瓦茨–皮克不等式及其微分形式。
:::

::: solution {fold="closed"}
令 $g\left(z\right) = f\left(z\right) / z$（补定义 $g\left(0\right) = f'\left(0\right)$），在圆盘 $\left\lvert z \right\rvert \leq r < 1$ 上应用最大模原理得 $\left\lvert g\left(z\right) \right\rvert \leq 1 / r$，令 $r \to 1^-$ 即证 $\left\lvert f\left(z\right) \right\rvert \leq \left\lvert z \right\rvert$。对 $\varphi_a$ 验证在 $\left\lvert z \right\rvert = 1$ 上模恒为 $1$ 且 $\varphi_a^{-1} = \varphi_{-a}$，故为圆盘自同构。对复合函数 $\varphi_{f\left(w\right)} \circ f \circ \varphi_{-w}$ 应用施瓦茨引理，即得@ref(eq-ca-schwarz-pick)所示的施瓦茨–皮克不等式及其微分形式。
:::

### 解析延拓与高级复分析

::: exercise {#ex-ca-105 title="幂级数的解析延拓"}
考虑幂级数 $\displaystyle f\left(z\right) = \sum_{n=1}^{\infty} n z^{n-1}$，求其收敛半径，并给出它在更大区域上的解析延拓。
:::

::: solution {fold="closed"}
收敛半径 $R = 1$，解析延拓为 $\frac{1}{\left(1 - z\right)^2}$（在 $\CC \setminus \left\{1\right\}$ 上解析）。
:::

::: exercise {#ex-ca-106 title="恒等定理与聚点条件"}
证明：若 $f$ 为整函数且对一切正整数 $n$ 满足 $f\left(1 / n\right) = 1 / n^2$，则恒有 $f\left(z\right) = z^2$。进一步讨论将条件改为 $f\left(n\right) = n^2$ 后结论是否仍然成立。
:::

::: solution {fold="closed"}
点集 $\left\{1 / n\right\}$ 在 $\CC$ 内有聚点 $0$，由恒等定理立即推出 $f\left(z\right) \equiv z^2$。若条件改为 $f\left(n\right) = n^2$，集合 $\NN^+$ 在 $\CC$ 中无有限聚点，结论不成立，反例如 $f\left(z\right) = z^2 + \sin\left(\pi z\right)$。
:::

::: exercise {#ex-ca-107 title="伽马函数递推与特值"}
从积分定义 $\displaystyle \Gamma\left(z\right) = \int_0^\infty t^{z-1}\mathrm{e}^{-t} \dif t$（$\operatorname{Re} z > 0$）出发，证明 $\Gamma\left(z + 1\right) = z\Gamma\left(z\right)$，并计算 $\Gamma\left(1\right)$、$\Gamma\left(5\right)$、$\Gamma\left(1 / 2\right)$ 与 $\Gamma\left(5 / 2\right)$。
:::

::: solution {fold="closed"}
对 $\displaystyle \Gamma\left(z + 1\right) = \int_0^\infty t^z \mathrm{e}^{-t} \dif t$ 分部积分即证 $\Gamma\left(z + 1\right) = z\Gamma\left(z\right)$；特值依次为 $1,\; 24,\; \sqrt{\pi},\; \frac{3\sqrt{\pi}}{4}$。
:::

::: exercise {#ex-ca-108 title="伽马函数的亚纯延拓与极点留数"}
利用递推关系将伽马函数亚纯延拓至 $\CC \setminus \left\{0, -1, -2, \dots\right\}$，并证明对一切非负整数 $n = 0, 1, 2, \dots$ 有 $\Res\left(\Gamma, -n\right) = \left(-1\right)^n / n!$。
:::

::: solution {fold="closed"}
由@ref(eq-ca-gamma-continuation)得 $\Gamma\left(z\right) = \frac{\Gamma\left(z + n + 1\right)}{z\left(z + 1\right)\cdots\left(z + n\right)}$ 在 $\operatorname{Re} z > -n - 1$ 亚纯；在一阶极点 $z = -n$ 处取极限得 $\Res\left(\Gamma, -n\right) = \frac{\Gamma\left(1\right)}{\left(-n\right)\left(-n + 1\right)\cdots\left(-1\right)} = \frac{\left(-1\right)^n}{n!}$。
:::

::: exercise {#ex-ca-109 title="贝塔函数与伽马函数关系"}
从 $\displaystyle B\left(x, y\right) = \int_0^1 t^{x-1}\left(1 - t\right)^{y-1} \dif t$（$x, y > 0$）出发证明 $B\left(x, y\right) = \frac{\Gamma\left(x\right)\Gamma\left(y\right)}{\Gamma\left(x + y\right)}$，并计算 $B\left(2, 3\right)$ 与 $B\left(1 / 2, 1 / 2\right)$。
:::

::: solution {fold="closed"}
将 $\displaystyle \Gamma\left(x\right)\Gamma\left(y\right) = \int_0^\infty \int_0^\infty u^{x-1} v^{y-1} \mathrm{e}^{-\left(u + v\right)} \dif u \dif v$ 作变换 $u = st,\; v = s\left(1 - t\right)$ 即证关系式；特值依次为 $B\left(2, 3\right) = 1 / 12$、$B\left(1 / 2, 1 / 2\right) = \pi$。
:::

::: exercise {#ex-ca-110 title="伽马函数反射公式"}
结合@ref(ex-ca-91) 与贝塔函数，先在带形 $0 < \operatorname{Re} z < 1$ 内证明欧拉反射公式 $\Gamma\left(z\right)\Gamma\left(1 - z\right) = \frac{\pi}{\sin\left(\pi z\right)}$，再通过解析延拓推广至 $\CC \setminus \ZZ$。
:::

::: solution {fold="closed"}
在 $0 < \operatorname{Re} z < 1$ 内，对 $\displaystyle B\left(z, 1 - z\right) = \int_0^1 t^{z-1}\left(1 - t\right)^{-z}\dif t$ 令 $t = u / \left(1 + u\right)$ 化为 $\displaystyle \int_0^\infty \frac{u^{z-1}}{1 + u}\dif u$，结合@ref(ex-ca-91) 与 $\Gamma\left(1\right) = 1$ 即证反射公式，再由恒等定理解析延拓至 $\CC \setminus \ZZ$。
:::

::: exercise {#ex-ca-111 title="黎曼 $\\zeta$ 函数积分表示与延拓"}
对 $\operatorname{Re} s > 1$ 证明 $\displaystyle \Gamma\left(s\right)\zeta\left(s\right) = \int_0^\infty \frac{x^{s-1}}{\mathrm{e}^x - 1} \dif x$，并借助狄利克雷 $\eta$ 函数 $\displaystyle \eta\left(s\right) = \sum_{n=1}^{\infty} \frac{\left(-1\right)^{n-1}}{n^s}$ 研究 $\zeta\left(s\right)$ 向右半平面 $\operatorname{Re} s > 0$ 的解析延拓。
:::

::: solution {fold="closed"}
将 $\displaystyle \frac{1}{\mathrm{e}^x - 1} = \sum_{n=1}^{\infty} \mathrm{e}^{-nx}$ 逐项积分并令 $nx = t$ 即证 $\displaystyle \Gamma\left(s\right)\zeta\left(s\right) = \int_0^\infty \frac{x^{s-1}}{\mathrm{e}^x - 1}\dif x$。对 $\operatorname{Re} s > 1$ 有 $\eta\left(s\right) = \left(1 - 2^{1 - s}\right)\zeta\left(s\right)$，由于交错狄利克雷级数 $\eta\left(s\right)$ 在 $\operatorname{Re} s > 0$ 解析，故 $\zeta\left(s\right) = \frac{\eta\left(s\right)}{1 - 2^{1 - s}}$ 给出向 $\operatorname{Re} s > 0$ 的亚纯延拓（$s = 1$ 为一阶极点；需检验 $s = 1 + 2k\pi\mathrm{i} / \ln 2$ 处实为可去奇点）。
:::

::: exercise {#ex-ca-112 title="高级复分析综合辨析"}
回答下列理论问题：

- (a) 解释平方根函数 $w = \sqrt{z}$ 黎曼曲面的两叶粘合结构；
- (b) 判断函数列 $f_n\left(z\right) = z^n$ 在开单位圆盘内是否局部一致收敛；
- (c) 说明该函数族是否为单位圆盘上的正规族；
- (d) 简述蒙特尔定理、皮卡定理、米塔–列夫勒定理与魏尔斯特拉斯因子分解定理各自解决的核心问题。
:::

::: solution {fold="closed"}
- (a) 两张沿支割线剪开的复平面交叉粘合形成单值化的两叶曲面；
- (b) 在任意闭圆盘 $\left\lvert z \right\rvert \leq r < 1$ 上 $\left\lvert z^n \right\rvert \leq r^n \to 0$，故局部一致收敛于 $0$；
- (c) 在单位圆盘上一致有界（$\left\lvert z^n \right\rvert \leq 1$），由蒙特尔定理为正规族；
- (d) 蒙特尔定理刻画全纯函数族的局部一致紧性，皮卡定理刻画整函数与本性奇点的值分布例外值，米塔–列夫勒定理按指定主部构造亚纯函数，魏尔斯特拉斯因子分解定理按指定零点用无穷乘积构造整函数。
:::

### 傅里叶级数

（本小节除另有说明外，默认函数周期为 $2\pi$。）

::: exercise {#ex-ca-113 title="三角函数正交性"}
证明对任意正整数 $m, n$ 有

$$
\begin{aligned}
\int_{-\pi}^{\pi} \sin\left(nx\right)\cos\left(mx\right) \dif x &= 0, \\
\int_{-\pi}^{\pi} \cos\left(nx\right)\cos\left(mx\right) \dif x &= \pi\delta_{nm}, \\
\int_{-\pi}^{\pi} \sin\left(nx\right)\sin\left(mx\right) \dif x &= \pi\delta_{nm}.
\end{aligned}
$$ {numbered=false}
:::

::: solution {fold="closed"}
利用积化和差恒等式将乘积化为和差，再利用 $\displaystyle \int_{-\pi}^{\pi} \cos\left(kx\right)\dif x = \int_{-\pi}^{\pi} \sin\left(kx\right)\dif x = 0$（对一切非零整数 $k$）直接得证。
:::

::: exercise {#ex-ca-114 title="奇函数的傅里叶级数"}
求 $2\pi$-周期函数 $f\left(x\right) = x$（$-\pi < x < \pi$）的傅里叶级数。
:::

::: solution {fold="closed"}
$\displaystyle x \sim 2\sum_{n=1}^{\infty} \frac{\left(-1\right)^{n+1}}{n}\sin\left(nx\right)$。
:::

::: exercise {#ex-ca-115 title="偶函数的傅里叶级数"}
求 $2\pi$-周期函数 $f\left(x\right) = x^2$（$-\pi \leq x \leq \pi$）的傅里叶级数。
:::

::: solution {fold="closed"}
$\displaystyle x^2 = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{\left(-1\right)^n}{n^2}\cos\left(nx\right)$。
:::

::: exercise {#ex-ca-116 title="方波的傅里叶级数"}
求 $2\pi$-周期方波

$$
f\left(x\right) =
    \begin{cases}
      -1, & -\pi < x < 0, \\
      1, & 0 < x < \pi
    \end{cases}
$$ {numbered=false}

  的傅里叶级数。
:::

::: solution {fold="closed"}
$\displaystyle f\left(x\right) \sim \frac{4}{\pi}\sum_{n=0}^{\infty} \frac{\sin\left(\left(2n + 1\right)x\right)}{2n + 1}$。
:::

::: exercise {#ex-ca-117 title="三角波的傅里叶级数"}
求 $2\pi$-周期三角波 $f\left(x\right) = \left\lvert x \right\rvert$（$-\pi \leq x \leq \pi$）的傅里叶级数。
:::

::: solution {fold="closed"}
$\displaystyle \left\lvert x \right\rvert = \frac{\pi}{2} - \frac{4}{\pi}\sum_{n=0}^{\infty} \frac{\cos\left(\left(2n + 1\right)x\right)}{\left(2n + 1\right)^2}$。
:::

::: exercise {#ex-ca-118 title="非对称分段函数与间断点收敛"}
求 $2\pi$-周期函数

$$
f\left(x\right) =
    \begin{cases}
      0, & -\pi < x < 0, \\
      x, & 0 < x < \pi
    \end{cases}
$$ {numbered=false}

  的傅里叶级数，并讨论级数在 $x = 0, \pi, -\pi$ 处分别收敛于何值。
:::

::: solution {fold="closed"}
$a_0 = \frac{\pi}{2}$，$a_n = \frac{\left(-1\right)^n - 1}{\pi n^2}$，$b_n = \frac{\left(-1\right)^{n+1}}{n}$。由狄利克雷收敛定理，在 $x = 0$ 处收敛于 $0$，在 $x = \pm\pi$ 处收敛于左右极限均值 $\pi / 2$。
:::

::: exercise {#ex-ca-119 title="复指数傅里叶系数"}
求函数 $f\left(x\right) = 3 + 2\cos x - 4\sin\left(2x\right)$ 的全部复傅里叶系数 $c_n$。
:::

::: solution {fold="closed"}
$c_0 = 3$，$c_1 = c_{-1} = 1$，$c_2 = 2\mathrm{i}$，$c_{-2} = -2\mathrm{i}$，其余 $c_n = 0$。
:::

::: exercise {#ex-ca-120 title="一般周期傅里叶展开"}
设周期为 $T = 4$ 的函数满足 $f\left(t\right) = t$（$-2 < t < 2$），求其基频、基角频率、三角形式与复指数形式的傅里叶级数。
:::

::: solution {fold="closed"}
基频 $f_0 = 1 / 4$，基角频率 $\omega_0 = \pi / 2$；三角形式为 $\displaystyle f\left(t\right) \sim \frac{4}{\pi}\sum_{n=1}^{\infty} \frac{\left(-1\right)^{n+1}}{n}\sin\left(\frac{n\pi t}{2}\right)$；复指数系数为 $c_0 = 0$，$c_n = \frac{2\mathrm{i}\left(-1\right)^n}{n\pi}$（$n \neq 0$）。
:::

::: exercise {#ex-ca-121 title="利用傅里叶级数求级数和"}
利用@ref(ex-ca-115) 的展开证明 $\displaystyle \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$，并进而求交错级数 $\displaystyle \sum_{n=1}^{\infty} \frac{\left(-1\right)^{n-1}}{n^2}$ 的和。
:::

::: solution {fold="closed"}
在@ref(ex-ca-115) 中令 $x = \pi$ 得 $\displaystyle \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$；令 $x = 0$ 得 $\displaystyle \sum_{n=1}^{\infty} \frac{\left(-1\right)^{n-1}}{n^2} = \frac{\pi^2}{12}$。
:::

::: exercise {#ex-ca-122 title="帕塞瓦尔恒等式求四次方倒数和"}
对 $f\left(x\right) = x^2$（$-\pi \leq x \leq \pi$）应用帕塞瓦尔恒等式，证明 $\displaystyle \sum_{n=1}^{\infty} \frac{1}{n^4} = \frac{\pi^4}{90}$。
:::

::: solution {fold="closed"}
对 $f\left(x\right) = x^2$ 应用帕塞瓦尔恒等式 $\displaystyle \frac{1}{\pi}\int_{-\pi}^{\pi} x^4 \dif x = \frac{a_0^2}{2} + \sum_{n=1}^{\infty} a_n^2$，即 $\displaystyle \frac{2\pi^4}{5} = \frac{2\pi^4}{9} + 16\sum_{n=1}^{\infty} \frac{1}{n^4}$，化简即得 $\displaystyle \sum_{n=1}^{\infty} \frac{1}{n^4} = \frac{\pi^4}{90}$。
:::

::: exercise {#ex-ca-123 title="最小平方三角逼近"}
在所有形如 $p\left(x\right) = a_0 + a_1\cos x + b_1\sin x$ 的三角多项式中，寻找使误差 $\displaystyle \int_{-\pi}^{\pi} \left\lvert x - p\left(x\right) \right\rvert^2 \dif x$ 达到最小的系数 $a_0, a_1, b_1$ 及最小平方误差，并从希尔伯特空间正交投影的角度加以解释。
:::

::: solution {fold="closed"}
$a_0 = a_1 = 0,\; b_1 = 2$，最小平方误差为 $\frac{2\pi^3}{3} - 4\pi$。在 $L^2\left(-\pi, \pi\right)$ 中，最佳三角逼近恰是函数向正交基 $\left\{1, \cos x, \sin x\right\}$ 所张子空间的正交投影，其系数即前若干项傅里叶系数。
:::

::: exercise {#ex-ca-124 title="吉布斯现象定量分析"}
设方波的截断傅里叶部分和为 $\displaystyle S_N\left(x\right) = \frac{4}{\pi}\sum_{k=0}^{N-1} \frac{\sin\left(\left(2k + 1\right)x\right)}{2k + 1}$，考察 $N = 1, 3, 10, 50, 100$：

- (a) 分析截断级数在间断点附近的形态变化；
- (b) 比较过冲峰值高度的极限行为；
- (c) 分析振荡区域宽度随 $N$ 的变化；
- (d) 解释为何增加截断项数无法完全消除过冲。
:::

::: solution {fold="closed"}
随着 $N$ 增大，间断点附近振荡区宽度按 $O\left(1 / N\right)$ 收缩，但最大过冲高度始终趋近于跳跃总高度的约 $8.949\%$（不会随 $N \to \infty$ 消失），根本原因在于连续函数列无法在含跳跃间断点的区间上一致收敛。
:::

### 傅里叶变换

::: exercise {#ex-ca-125 title="矩形脉冲傅里叶变换"}
从定义直接计算矩形脉冲 $f\left(t\right) = \mathbf{1}_{\{\left\lvert t \right\rvert \leq a\}}\left(t\right)$（$a > 0$）的傅里叶变换。
:::

::: solution {fold="closed"}
$F\left(\omega\right) = \frac{2\sin\left(a\omega\right)}{\omega}$（$\omega = 0$ 处由连续极限取 $2a$）。
:::

::: exercise {#ex-ca-126 title="双边指数衰减函数"}
计算双边指数函数 $\mathcal{F}\left\{\mathrm{e}^{-a\left\lvert t \right\rvert}\right\}\left(\omega\right)$（$a > 0$）。
:::

::: solution {fold="closed"}
$\frac{2a}{a^2 + \omega^2}$。
:::

::: exercise {#ex-ca-127 title="单边指数衰减函数与频谱"}
计算 $\mathcal{F}\left\{\mathrm{e}^{-at} H\left(t\right)\right\}\left(\omega\right)$（$a > 0$），并写出其振幅谱与相位谱。
:::

::: solution {fold="closed"}
$\frac{1}{a + \mathrm{i}\omega}$，振幅谱为 $\frac{1}{\sqrt{a^2 + \omega^2}}$，相位谱为 $-\arctan\left(\omega / a\right)$。
:::

::: exercise {#ex-ca-128 title="高斯函数的傅里叶变换"}
分别使用配方法与微分方程法证明 $\mathcal{F}\left\{\mathrm{e}^{-at^2}\right\}\left(\omega\right) = \sqrt{\frac{\pi}{a}}\,\mathrm{e}^{-\omega^2 / \left(4a\right)}$（$a > 0$）。
:::

::: solution {fold="closed"}
结果为 $\sqrt{\frac{\pi}{a}}\,\mathrm{e}^{-\omega^2 / \left(4a\right)}$。配方法将指数改写为 $-a\bigl(t + \frac{\mathrm{i}\omega}{2a}\bigr)^2 - \frac{\omega^2}{4a}$ 并平移复积分路径；微分方程法利用 $F'\left(\omega\right) = -\frac{\omega}{2a} F\left(\omega\right)$ 及 $F\left(0\right) = \sqrt{\pi / a}$ 求解。
:::

::: exercise {#ex-ca-129 title="时移性质"}
已知 $f\left(t\right) = \mathrm{e}^{-t^2}$，求 $\mathcal{F}\left\{\mathrm{e}^{-\left(t - 3\right)^2}\right\}\left(\omega\right)$，并解释时间平移对振幅谱与相位谱的影响。
:::

::: solution {fold="closed"}
$\sqrt{\pi}\,\mathrm{e}^{-\omega^2 / 4}\mathrm{e}^{-3\mathrm{i}\omega}$。时间平移不改变振幅谱，仅在相位谱上叠加线性相移 $-3\omega$。
:::

::: exercise {#ex-ca-130 title="频移与调制性质"}
求调制高斯信号 $\mathcal{F}\left\{\mathrm{e}^{-t^2}\cos\left(5t\right)\right\}\left(\omega\right)$。
:::

::: solution {fold="closed"}
$\frac{\sqrt{\pi}}{2}\bigl[\mathrm{e}^{-\left(\omega - 5\right)^2 / 4} + \mathrm{e}^{-\left(\omega + 5\right)^2 / 4}\bigr]$。
:::

::: exercise {#ex-ca-131 title="尺度变换与仿射组合"}
已知 $f\left(t\right) \longleftrightarrow F\left(\omega\right)$，求 $f\left(2t\right)$、$f\left(-3t\right)$ 与 $f\left(2t - 4\right)$ 各自的傅里叶变换。
:::

::: solution {fold="closed"}
依次为 $\frac{1}{2} F\left(\frac{\omega}{2}\right)$、$\frac{1}{3} F\left(-\frac{\omega}{3}\right)$、$\frac{1}{2}\mathrm{e}^{-2\mathrm{i}\omega} F\left(\frac{\omega}{2}\right)$。
:::

::: exercise {#ex-ca-132 title="频域微分性质"}
不直接积分，利用频域微分性质求 $\mathcal{F}\left\{t\mathrm{e}^{-t^2}\right\}$ 与 $\mathcal{F}\left\{t^2\mathrm{e}^{-t^2}\right\}$。
:::

::: solution {fold="closed"}
由 $\mathcal{F}\left\{t^n f\right\} = \mathrm{i}^n F^{\left(n\right)}\left(\omega\right)$ 及 $\mathcal{F}\left\{\mathrm{e}^{-t^2}\right\} = \sqrt{\pi}\,\mathrm{e}^{-\omega^2 / 4}$ 得

$$
\begin{aligned}
\mathcal{F}\left\{t\mathrm{e}^{-t^2}\right\}\left(\omega\right) &= -\frac{\mathrm{i}\sqrt{\pi}\omega}{2}\mathrm{e}^{-\omega^2 / 4}, \\
\mathcal{F}\left\{t^2\mathrm{e}^{-t^2}\right\}\left(\omega\right) &= \sqrt{\pi}\left(\frac{1}{2} - \frac{\omega^2}{4}\right)\mathrm{e}^{-\omega^2 / 4}.
\end{aligned}
$$ {numbered=false}
:::

::: exercise {#ex-ca-133 title="傅里叶逆变换"}
求傅里叶逆变换 $\mathcal{F}^{-1}\left\{\frac{1}{1 + \omega^2}\right\}\left(t\right)$ 与 $\mathcal{F}^{-1}\left\{\mathrm{e}^{-2\left\lvert \omega \right\rvert}\right\}\left(t\right)$。
:::

::: solution {fold="closed"}
依次为 $\frac{1}{2}\mathrm{e}^{-\left\lvert t \right\rvert}$ 与 $\frac{2}{\pi\left(t^2 + 4\right)}$。
:::

::: exercise {#ex-ca-134 title="通过留数计算傅里叶变换"}
利用留数定理计算 $\mathcal{F}\left\{\frac{1}{\left(t^2 + a^2\right)^2}\right\}\left(\omega\right)$（$a > 0$）。
:::

::: solution {fold="closed"}
当 $\omega \leq 0$ 取上半平面（极点 $\mathrm{i}a$）、当 $\omega > 0$ 取下半平面（极点 $-\mathrm{i}a$）按二阶极点计算留数，合并得 $\frac{\pi}{2a^3}\left(1 + a\left\lvert \omega \right\rvert\right)\mathrm{e}^{-a\left\lvert \omega \right\rvert}$。
:::

::: exercise {#ex-ca-135 title="普朗歇雷尔定理应用"}
利用矩形脉冲的傅里叶变换与普朗歇雷尔定理证明 $\displaystyle \int_{-\infty}^{\infty} \left(\frac{\sin x}{x}\right)^2 \dif x = \pi$。
:::

::: solution {fold="closed"}
对矩形脉冲 $\mathbf{1}_{\{\left\lvert t \right\rvert \leq 1\}}$ 及其变换 $2\sin\omega / \omega$ 应用普朗歇雷尔定理 @ref(eq-ca-plancherel)，得 $\displaystyle 2 = \frac{1}{2\pi}\int_{-\infty}^{\infty} \frac{4\sin^2\omega}{\omega^2}\dif\omega$，立得 $\displaystyle \int_{-\infty}^{\infty} \left(\frac{\sin x}{x}\right)^2\dif x = \pi$。
:::

::: exercise {#ex-ca-136 title="傅里叶变换的对偶性"}
证明在适当条件下有 $\mathcal{F}^2\left\{f\right\}\left(t\right) = 2\pi f\left(-t\right)$，并由此推出 $\mathcal{F}^4\left\{f\right\} = \left(2\pi\right)^2 f$。
:::

::: solution {fold="closed"}
在逆变换公式 $\displaystyle f\left(-t\right) = \frac{1}{2\pi}\int F\left(\omega\right)\mathrm{e}^{-\mathrm{i}\omega t}\dif\omega$ 两边乘 $2\pi$ 即证 $\mathcal{F}^2\left\{f\right\}\left(t\right) = 2\pi f\left(-t\right)$；再作用一次 $\mathcal{F}^2$ 立得 $\mathcal{F}^4\left\{f\right\} = \left(2\pi\right)^2 f$。
:::

::: exercise {#ex-ca-137 title="傅里叶不确定性原理证明"}
设函数 $f \in \mathcal{S}\left(\RR\right)$ 满足 $\left\lVert f \right\rVert_2 = 1$ 且时域与频域均值均为零。利用分部积分、柯西–施瓦茨不等式与普朗歇雷尔定理证明 $\sigma_t \sigma_\omega \geq 1 / 2$，并确定取等号的函数族。
:::

::: solution {fold="closed"}
由分部积分得 $\displaystyle 2\operatorname{Re}\int_{\RR} t\overline{f\left(t\right)} f'\left(t\right)\dif t = -\int_{\RR} \left\lvert f\left(t\right) \right\rvert^2 \dif t = -1$；应用柯西–施瓦茨不等式得 $\frac{1}{2} \leq \left\lVert tf \right\rVert_2 \left\lVert f' \right\rVert_2$；再由普朗歇雷尔定理 $\displaystyle \left\lVert f' \right\rVert_2^2 = \frac{1}{2\pi}\int_{\RR} \omega^2 \left\lvert \widehat{f}\left(\omega\right) \right\rvert^2 \dif\omega = \sigma_\omega^2$ 即证 $\sigma_t \sigma_\omega \geq 1 / 2$。等号成立当且仅当 $f'\left(t\right) = -2at f\left(t\right)$（$a > 0$），即零均值高斯函数 $C\mathrm{e}^{-at^2}$。
:::

::: exercise {#ex-ca-138 title="多维傅里叶变换"}
计算二维高斯函数 $f\left(x, y\right) = \mathrm{e}^{-a\left(x^2 + y^2\right)}$（$a > 0$）的二维傅里叶变换，并证明一般多维傅里叶变换满足 $\mathcal{F}\left\{\nabla f\right\} = \mathrm{i}\boldsymbol{\xi}\widehat{f}$ 与 $\mathcal{F}\left\{\Delta f\right\} = -\left\lVert \boldsymbol{\xi} \right\rVert^2 \widehat{f}$。
:::

::: solution {fold="closed"}
分离变量得二维傅里叶变换为 $\frac{\pi}{a}\mathrm{e}^{-\left(u^2 + v^2\right) / \left(4a\right)}$；对各空间分量分部积分（边界项在无穷远消失）即证 $\mathcal{F}\left\{\nabla f\right\} = \mathrm{i}\boldsymbol{\xi}\widehat{f}$ 与 $\mathcal{F}\left\{\Delta f\right\} = -\left\lVert \boldsymbol{\xi} \right\rVert^2 \widehat{f}$。
:::

### 卷积、相关与广义函数

::: exercise {#ex-ca-139 title="相同宽度矩形脉冲卷积"}
设 $f\left(t\right) = g\left(t\right) = \mathbf{1}_{\{\left\lvert t \right\rvert \leq 1\}}\left(t\right)$，求卷积 $\left(f * g\right)\left(t\right)$ 并描述其几何形状。
:::

::: solution {fold="closed"}
$\left(f * g\right)\left(t\right) = \max\left(0,\, 2 - \left\lvert t \right\rvert\right)$，几何上为底在 $\left[-2, 2\right]$、高为 $2$ 的等腰三角形脉冲。
:::

::: exercise {#ex-ca-140 title="不同宽度矩形脉冲卷积"}
设 $f\left(t\right) = \mathbf{1}_{\{\left\lvert t \right\rvert \leq 2\}}\left(t\right)$、$g\left(t\right) = \mathbf{1}_{\{\left\lvert t \right\rvert \leq 1\}}\left(t\right)$，求 $\left(f * g\right)\left(t\right)$ 的分段表达式、最大值与支撑区间。
:::

::: solution {fold="closed"}
分段表达式为

$$
\left(f * g\right)\left(t\right) =
  \begin{cases}
    2, & \left\lvert t \right\rvert \leq 1, \\
    3 - \left\lvert t \right\rvert, & 1 < \left\lvert t \right\rvert < 3, \\
    0, & \left\lvert t \right\rvert \geq 3,
  \end{cases}
$$ {numbered=false}

几何上为等腰梯形，最大值为 $2$，支撑区间为 $\left[-3, 3\right]$。
:::

::: exercise {#ex-ca-141 title="因果指数函数卷积"}
设 $f\left(t\right) = \mathrm{e}^{-at} H\left(t\right)$、$g\left(t\right) = \mathrm{e}^{-bt} H\left(t\right)$（$a, b > 0$），计算 $f * g$，分别讨论 $a = b$ 与 $a \neq b$ 两种情形。
:::

::: solution {fold="closed"}
当 $a \neq b$ 时 $\left(f * g\right)\left(t\right) = \frac{\mathrm{e}^{-at} - \mathrm{e}^{-bt}}{b - a} H\left(t\right)$；当 $a = b$ 时 $\left(f * g\right)\left(t\right) = t\mathrm{e}^{-at} H\left(t\right)$。
:::

::: exercise {#ex-ca-142 title="高斯函数卷积"}
设 $f\left(t\right) = \mathrm{e}^{-at^2}$、$g\left(t\right) = \mathrm{e}^{-bt^2}$（$a, b > 0$），分别利用直接积分与傅里叶卷积定理计算 $f * g$。
:::

::: solution {fold="closed"}
$\left(f * g\right)\left(t\right) = \sqrt{\frac{\pi}{a + b}}\,\exp\left(-\frac{ab}{a + b} t^2\right)$。
:::

::: exercise {#ex-ca-143 title="卷积定理证明"}
在 $f, g \in L^1\left(\RR\right)$ 条件下，利用富比尼定理证明 $\mathcal{F}\left\{f * g\right\} = \mathcal{F}\left\{f\right\}\mathcal{F}\left\{g\right\}$。
:::

::: solution {fold="closed"}
由 $f, g \in L^1\left(\RR\right)$ 满足富比尼定理条件，交换二重积分次序并作平移代换 $u = t - \tau$ 即可将二重积分拆分为 $\mathcal{F}\left\{f\right\}\left(\omega\right)\mathcal{F}\left\{g\right\}\left(\omega\right)$。
:::

::: exercise {#ex-ca-144 title="互相关函数"}
设 $x\left(t\right) = \mathbf{1}_{\left[0, 2\right]}\left(t\right)$、$y\left(t\right) = x\left(t - 3\right)$，求互相关函数 $\displaystyle R_{xy}\left(\tau\right) = \int_{\RR} x\left(t\right) y\left(t + \tau\right) \dif t$，并确定取得最大值时的滞后量 $\tau$。
:::

::: solution {fold="closed"}
$R_{xy}\left(\tau\right) = \max\left(0,\, 2 - \left\lvert \tau - 3 \right\rvert\right)$，在滞后量 $\tau = 3$ 处取得最大值 $2$。
:::

::: exercise {#ex-ca-145 title="自相关函数与频谱"}
设 $x\left(t\right) = \mathrm{e}^{-at} H\left(t\right)$（$a > 0$），求自相关函数 $R_{xx}\left(\tau\right)$ 及其傅里叶变换。
:::

::: solution {fold="closed"}
$R_{xx}\left(\tau\right) = \frac{1}{2a}\mathrm{e}^{-a\left\lvert \tau \right\rvert}$，其傅里叶变换为 $\mathcal{F}\left\{R_{xx}\right\}\left(\omega\right) = \frac{1}{a^2 + \omega^2} = \left\lvert X\left(\omega\right) \right\rvert^2$。
:::

::: exercise {#ex-ca-146 title="狄拉克 $\\delta$ 积分计算"}
计算下列广义积分：

$$
\int_{\RR} \left(t^2 + 3t\right)\delta\left(t - 2\right) \dif t, \qquad \int_{\RR} \mathrm{e}^t \delta\left(2t - 4\right) \dif t, \qquad \int_{\RR} \cos t\,\delta'\left(t - \frac{\pi}{2}\right) \dif t.
$$ {numbered=false}
:::

::: solution {fold="closed"}
依次为 $10$、$\mathrm{e}^2 / 2$、$1$。
:::

::: exercise {#ex-ca-147 title="广义导数计算"}
求函数 $H\left(t - 2\right)$、$\left\lvert t \right\rvert$、$t H\left(t\right)$ 与 $f\left(t\right) = H\left(t\right) - H\left(t - 3\right)$ 的广义导数。
:::

::: solution {fold="closed"}
依次为 $\delta\left(t - 2\right)$、$\sgn\left(t\right)$、$H\left(t\right)$、$\delta\left(t\right) - \delta\left(t - 3\right)$。
:::

::: exercise {#ex-ca-148 title="缓增广义函数的傅里叶变换"}
在缓增广义函数空间 $\mathcal{S}'\left(\RR\right)$ 中计算 $\mathcal{F}\left\{1\right\}$、$\mathcal{F}\left\{t\right\}$、$\mathcal{F}\left\{\cos\left(at\right)\right\}$ 与 $\mathcal{F}\left\{\sin\left(at\right)\right\}$（$a > 0$）。
:::

::: solution {fold="closed"}
依次为 $2\pi\delta\left(\omega\right)$、$2\pi\mathrm{i}\delta'\left(\omega\right)$、$\pi\bigl[\delta\left(\omega - a\right) + \delta\left(\omega + a\right)\bigr]$、$\frac{\pi}{\mathrm{i}}\bigl[\delta\left(\omega - a\right) - \delta\left(\omega + a\right)\bigr]$。
:::

::: exercise {#ex-ca-149 title="高斯核族逼近狄拉克 $\\delta$"}
设 $\delta_\varepsilon\left(t\right) = \frac{1}{\sqrt{2\pi}\varepsilon}\mathrm{e}^{-t^2 / \left(2\varepsilon^2\right)}$（$\varepsilon > 0$）。证明当 $\varepsilon \to 0^+$ 时在广义函数意义下有 $\delta_\varepsilon \to \delta$，并求 $\delta_\varepsilon$ 的傅里叶变换。
:::

::: solution {fold="closed"}
对任意测试函数 $\varphi \in \mathcal{S}\left(\RR\right)$ 令 $t = \varepsilon u$，由控制收敛定理得 $\displaystyle \int_{\RR} \delta_\varepsilon\left(t\right)\varphi\left(t\right)\dif t = \frac{1}{\sqrt{2\pi}}\int_{\RR} \mathrm{e}^{-u^2 / 2}\varphi\left(\varepsilon u\right)\dif u \xrightarrow{\varepsilon \to 0^+} \varphi\left(0\right)$；其傅里叶变换为 $\mathrm{e}^{-\varepsilon^2 \omega^2 / 2} \to 1$。
:::

::: exercise {#ex-ca-150 title="维纳–辛钦定理应用"}
设零均值宽平稳随机过程的自相关函数为 $R_X\left(\tau\right) = \sigma^2 \mathrm{e}^{-\lambda\left\lvert \tau \right\rvert}$（$\lambda > 0$），求功率谱密度 $S_X\left(\omega\right)$，并验证 $\displaystyle \frac{1}{2\pi}\int_{\RR} S_X\left(\omega\right) \dif\omega = \sigma^2$。
:::

::: solution {fold="closed"}
$S_X\left(\omega\right) = \frac{2\sigma^2\lambda}{\lambda^2 + \omega^2}$，直接积分验证 $\displaystyle \frac{1}{2\pi}\int_{\RR} S_X\left(\omega\right)\dif\omega = \sigma^2 = R_X\left(0\right)$。
:::

### 拉普拉斯变换

::: exercise {#ex-ca-151 title="定义法求拉普拉斯变换"}
直接从单边积分定义计算 $\mathcal{L}\left\{1\right\}$、$\mathcal{L}\left\{t\right\}$、$\mathcal{L}\left\{t^2\right\}$ 与 $\mathcal{L}\left\{\mathrm{e}^{3t}\right\}$，并注明各自的收敛域。
:::

::: solution {fold="closed"}
依次为 $\frac{1}{s}$、$\frac{1}{s^2}$、$\frac{2}{s^3}$（前三项收敛域均为 $\operatorname{Re} s > 0$）与 $\frac{1}{s - 3}$（$\operatorname{Re} s > 3$）。
:::

::: exercise {#ex-ca-152 title="三角与双曲函数拉普拉斯变换"}
计算 $\mathcal{L}\left\{\sin\left(3t\right)\right\}$、$\mathcal{L}\left\{\cos\left(2t\right)\right\}$、$\mathcal{L}\left\{\sinh\left(4t\right)\right\}$ 与 $\mathcal{L}\left\{\cosh\left(5t\right)\right\}$ 及收敛域。
:::

::: solution {fold="closed"}
依次为 $\frac{3}{s^2 + 9}$（$\operatorname{Re} s > 0$）、$\frac{s}{s^2 + 4}$（$\operatorname{Re} s > 0$）、$\frac{4}{s^2 - 16}$（$\operatorname{Re} s > 4$）、$\frac{s}{s^2 - 25}$（$\operatorname{Re} s > 5$）。
:::

::: exercise {#ex-ca-153 title="指数频移性质"}
计算 $\mathcal{L}\left\{\mathrm{e}^{-2t}\sin\left(3t\right)\right\}$、$\mathcal{L}\left\{t\mathrm{e}^{4t}\right\}$ 与 $\mathcal{L}\left\{t^2\mathrm{e}^{-t}\right\}$ 及收敛域。
:::

::: solution {fold="closed"}
依次为 $\frac{3}{\left(s + 2\right)^2 + 9}$（$\operatorname{Re} s > -2$）、$\frac{1}{\left(s - 4\right)^2}$（$\operatorname{Re} s > 4$）、$\frac{2}{\left(s + 1\right)^3}$（$\operatorname{Re} s > -1$）。
:::

::: exercise {#ex-ca-154 title="阶跃函数与时间延迟"}
计算 $\mathcal{L}\left\{H\left(t - 2\right)\right\}$、$\mathcal{L}\left\{\left(t - 3\right)^2 H\left(t - 3\right)\right\}$ 与 $\mathcal{L}\left\{\mathrm{e}^{-t} H\left(t - 1\right)\right\}$ 及收敛域。
:::

::: solution {fold="closed"}
依次为 $\frac{\mathrm{e}^{-2s}}{s}$（$\operatorname{Re} s > 0$）、$\frac{2\mathrm{e}^{-3s}}{s^3}$（$\operatorname{Re} s > 0$）、$\frac{\mathrm{e}^{-\left(s + 1\right)}}{s + 1}$（$\operatorname{Re} s > -1$）。
:::

::: exercise {#ex-ca-155 title="分段函数的拉普拉斯变换"}
设

$$
f\left(t\right) =
    \begin{cases}
      t, & 0 \leq t < 1, \\
      1, & 1 \leq t < 3, \\
      0, & t \geq 3.
    \end{cases}
$$ {numbered=false}

  先将其表为阶跃函数的线性组合，再求拉普拉斯变换及其收敛域。
:::

::: solution {fold="closed"}
$f\left(t\right) = t H\left(t\right) - \left(t - 1\right) H\left(t - 1\right) - H\left(t - 3\right)$，变换为 $\frac{1 - \mathrm{e}^{-s}}{s^2} - \frac{\mathrm{e}^{-3s}}{s}$（在 $s = 0$ 处可去补定义）；因 $f$ 为有限支撑函数，其变换为整函数，收敛域为全平面 $\CC$。
:::

::: exercise {#ex-ca-156 title="周期函数的拉普拉斯变换"}
设 $f\left(t\right)$ 为周期 $T > 0$ 的函数（$t \geq 0$），证明

$$
\mathcal{L}\left\{f\right\}\left(s\right) = \frac{1}{1 - \mathrm{e}^{-sT}} \int_0^T \mathrm{e}^{-st} f\left(t\right) \dif t,
$$ {numbered=false}

  并求周期为 $2$、前半周期取 $1$ 且后半周期取 $0$ 的方波的拉普拉斯变换。
:::

::: solution {fold="closed"}
将积分拆为 $\displaystyle \sum_{k=0}^{\infty} \int_{kT}^{\left(k+1\right)T}$ 并作平移 $t = u + kT$ 提取等比级数 $\displaystyle \sum_{k=0}^{\infty} \mathrm{e}^{-ksT} = \frac{1}{1 - \mathrm{e}^{-sT}}$ 即得证。方波变换为 $\frac{1 - \mathrm{e}^{-s}}{s\left(1 - \mathrm{e}^{-2s}\right)} = \frac{1}{s\left(1 + \mathrm{e}^{-s}\right)}$（$\operatorname{Re} s > 0$）。
:::

::: exercise {#ex-ca-157 title="基础拉普拉斯逆变换"}
求 $\mathcal{L}^{-1}\left\{\frac{1}{s\left(s + 3\right)}\right\}$ 与 $\mathcal{L}^{-1}\left\{\frac{1}{\left(s + 2\right)^3}\right\}$。
:::

::: solution {fold="closed"}
依次为 $\frac{1 - \mathrm{e}^{-3t}}{3}$ 与 $\frac{1}{2} t^2 \mathrm{e}^{-2t}$（$t \geq 0$）。
:::

::: exercise {#ex-ca-158 title="部分分式法逆变换"}
求 $\mathcal{L}^{-1}\left\{\frac{2s + 5}{\left(s + 1\right)\left(s + 2\right)}\right\}$ 与 $\mathcal{L}^{-1}\left\{\frac{1}{s\left(s + 1\right)^2}\right\}$。
:::

::: solution {fold="closed"}
依次为 $3\mathrm{e}^{-t} - \mathrm{e}^{-2t}$ 与 $1 - \mathrm{e}^{-t} - t\mathrm{e}^{-t}$（$t \geq 0$）。
:::

::: exercise {#ex-ca-159 title="二次分母逆变换"}
求 $\mathcal{L}^{-1}\left\{\frac{s + 3}{s^2 + 4s + 13}\right\}$。
:::

::: solution {fold="closed"}
配方 $s^2 + 4s + 13 = \left(s + 2\right)^2 + 3^2$ 并拆分分子 $\left(s + 2\right) + 1$，得 $\mathrm{e}^{-2t}\bigl(\cos\left(3t\right) + \frac{1}{3}\sin\left(3t\right)\bigr)$。
:::

::: exercise {#ex-ca-160 title="卷积法逆变换"}
不使用部分分式分解，直接利用卷积定理计算 $\mathcal{L}^{-1}\left\{\frac{1}{s\left(s^2 + 4\right)}\right\}$ 与 $\mathcal{L}^{-1}\left\{\frac{1}{\left(s^2 + 1\right)^2}\right\}$。
:::

::: solution {fold="closed"}
依次计算因果卷积 $\displaystyle \int_0^t \frac{1}{2}\sin\left(2\tau\right)\dif\tau = \frac{1 - \cos\left(2t\right)}{4}$ 与 $\displaystyle \int_0^t \sin\tau\sin\left(t - \tau\right)\dif\tau = \frac{\sin t - t\cos t}{2}$。
:::

::: exercise {#ex-ca-161 title="双边拉普拉斯变换与收敛域"}
给定双边拉普拉斯变换 $F\left(s\right) = \frac{1}{s - 2}$，分别求收敛域为 $\operatorname{Re} s > 2$ 与 $\operatorname{Re} s < 2$ 时所对应的原函数。
:::

::: solution {fold="closed"}
$\operatorname{Re} s > 2$ 对应右因果信号 $\mathrm{e}^{2t} H\left(t\right)$；$\operatorname{Re} s < 2$ 对应反因果信号 $-\mathrm{e}^{2t} H\left(-t\right)$。
:::

::: exercise {#ex-ca-162 title="初值与终值定理适用性判别"}
对 $F_1\left(s\right) = \frac{3}{s\left(s + 2\right)}$、$F_2\left(s\right) = \frac{1}{s^2 + 1}$ 与 $F_3\left(s\right) = \frac{1}{s - 1}$，分别判断初值定理与终值定理是否适用；若适用，求相应极限。
:::

::: solution {fold="closed"}
初值定理均适用，三者初值依次为 $0,\; 0,\; 1$；终值定理仅对 $F_1$ 适用（$s F_1$ 仅有左半平面极点 $-2$），终值为 $3 / 2$。对 $F_2$（对应 $\sin t$）有纯虚极点 $\pm\mathrm{i}$，尽管 $\displaystyle \lim_{s \to 0} s F_2\left(s\right) = 0$，终值不存在；$F_3$（对应 $\mathrm{e}^t$）有右半平面极点 $1$，亦不适用。
:::

::: exercise {#ex-ca-163 title="幂函数与伽马函数关系"}
证明对 $\alpha > -1$ 与 $\operatorname{Re} s > 0$ 有 $\mathcal{L}\left\{t^\alpha\right\}\left(s\right) = \frac{\Gamma\left(\alpha + 1\right)}{s^{\alpha + 1}}$，并由此求 $\mathcal{L}\left\{\sqrt{t}\right\}$ 与 $\mathcal{L}\left\{t^{-1 / 2}\right\}$。
:::

::: solution {fold="closed"}
令 $u = st$（先对实数 $s > 0$，再解析延拓至 $\operatorname{Re} s > 0$）立得 $\frac{\Gamma\left(\alpha + 1\right)}{s^{\alpha + 1}}$；进而得 $\mathcal{L}\left\{\sqrt{t}\right\} = \frac{\sqrt{\pi}}{2 s^{3 / 2}}$ 与 $\mathcal{L}\left\{t^{-1 / 2}\right\} = \sqrt{\frac{\pi}{s}}$。
:::

::: exercise {#ex-ca-164 title="布罗姆维奇围道反演"}
不直接查表，利用布罗姆维奇复积分公式与留数定理求 $\mathcal{L}^{-1}\left\{\frac{1}{\left(s + 1\right)\left(s + 3\right)}\right\}$；进一步对 $F\left(s\right) = s^{-1 / 2}$ 使用绕负实轴支割线的围道积分求其逆变换。
:::

::: solution {fold="closed"}
第一式对 $t > 0$ 闭合左半平面，由 $-1, -3$ 两一阶极点留数和得 $\frac{\mathrm{e}^{-t} - \mathrm{e}^{-3t}}{2}$；对 $F\left(s\right) = s^{-1 / 2}$ 沿负实轴作支割线构造汉克尔围道，上下岸合并化为 $\displaystyle \frac{1}{\pi}\int_0^\infty u^{-1 / 2}\mathrm{e}^{-ut}\dif u = \frac{1}{\sqrt{\pi t}}$。
:::

### 系统理论与微分方程

::: exercise {#ex-ca-165 title="一阶线性常微分方程"}
利用拉普拉斯变换求解初值问题 $y' + 3y = 6$，$y\left(0\right) = 1$。
:::

::: solution {fold="closed"}
$y\left(t\right) = 2 - \mathrm{e}^{-3t}$。
:::

::: exercise {#ex-ca-166 title="二阶齐次常微分方程"}
利用拉普拉斯变换求解 $y'' + 4y' + 5y = 0$，$y\left(0\right) = 1,\; y'\left(0\right) = 0$。
:::

::: solution {fold="closed"}
$y\left(t\right) = \mathrm{e}^{-2t}\bigl(\cos t + 2\sin t\bigr)$。
:::

::: exercise {#ex-ca-167 title="二阶非齐次方程与共振"}
利用拉普拉斯变换求解 $y'' + y = \cos t$，$y\left(0\right) = 0,\; y'\left(0\right) = 0$，并分析其共振现象。
:::

::: solution {fold="closed"}
$y\left(t\right) = \frac{t}{2}\sin t$；激励频率与系统固有频率一致，振幅随时间线性发散，属于无阻尼共振。
:::

::: exercise {#ex-ca-168 title="延迟阶跃激励响应"}
求解 $y'' + 3y' + 2y = H\left(t - 1\right)$，$y\left(0\right) = y'\left(0\right) = 0$。
:::

::: solution {fold="closed"}
令 $q = t - 1$，得 $y\left(t\right) = H\left(q\right)\bigl(\frac{1}{2} - \mathrm{e}^{-q} + \frac{1}{2}\mathrm{e}^{-2q}\bigr)$。
:::

::: exercise {#ex-ca-169 title="冲激激励与导数跳跃"}
求解因果系统 $y'' + 4y = \delta\left(t - 2\right)$（系统在 $t < 2$ 时处于零状态），并分析在 $t = 2$ 时刻 $y$ 与 $y'$ 的跳跃行为。
:::

::: solution {fold="closed"}
$y\left(t\right) = \frac{1}{2}\sin\left(2\left(t - 2\right)\right) H\left(t - 2\right)$；在 $t = 2$ 处 $y$ 连续（均为 $0$），一阶导数 $y'$ 发生幅度为 $+1$ 的向上跳跃。
:::

::: exercise {#ex-ca-170 title="传递函数与系统响应"}
对零初始状态下的线性系统 $y'' + 3y' + 2y = x\left(t\right)$，求：

- (a) 传递函数 $H\left(s\right)$；
- (b) 极点与零点；
- (c) 冲激响应 $h\left(t\right)$；
- (d) 单位阶跃响应；
- (e) 判断其 BIBO 稳定性。
:::

::: solution {fold="closed"}
- (a) $H\left(s\right) = \frac{1}{\left(s + 1\right)\left(s + 2\right)}$；
- (b) 极点 $-1, -2$，无有限零点；
- (c) $h\left(t\right) = \left(\mathrm{e}^{-t} - \mathrm{e}^{-2t}\right) H\left(t\right)$；
- (d) 阶跃响应 $y\left(t\right) = \left(\frac{1}{2} - \mathrm{e}^{-t} + \frac{1}{2}\mathrm{e}^{-2t}\right) H\left(t\right)$；
- (e) 两极点均在左半平面，BIBO 稳定。
:::

::: exercise {#ex-ca-171 title="二阶系统阻尼比与稳定性"}
考虑二阶系统传递函数 $H\left(s\right) = \frac{1}{s^2 + 2\zeta\omega_n s + \omega_n^2}$（$\omega_n > 0$）。分别讨论 $\zeta < 0$、$\zeta = 0$、$0 < \zeta < 1$、$\zeta = 1$ 与 $\zeta > 1$ 五种情形下的极点位置、BIBO 稳定性与自然响应类型。
:::

::: solution {fold="closed"}
$\zeta < 0$：右半平面极点，增长振荡或指数发散，不稳定；$\zeta = 0$：纯虚极点 $\pm\mathrm{i}\omega_n$，无阻尼等幅振荡，非 BIBO 稳定；$0 < \zeta < 1$：左半平面共轭复极点，欠阻尼衰减振荡，稳定；$\zeta = 1$：左半平面二重实极点 $-\omega_n$，临界阻尼，稳定；$\zeta > 1$：两个互异负实极点，过阻尼，稳定。
:::

::: exercise {#ex-ca-172 title="一阶低通系统的频率响应与波特图"}
设一阶低通系统 $H\left(s\right) = \frac{1}{1 + s\tau}$（$\tau > 0$）。求幅频响应 $\left\lvert H\left(\mathrm{i}\omega\right) \right\rvert$ 与相频响应 $\arg H\left(\mathrm{i}\omega\right)$，确定 $-3\ \mathrm{dB}$ 截止角频率，说明波特图渐近线特征，并求输入为 $\sin\left(\omega t\right)$ 时的稳态输出。
:::

::: solution {fold="closed"}
$\left\lvert H\left(\mathrm{i}\omega\right) \right\rvert = \frac{1}{\sqrt{1 + \omega^2\tau^2}}$，$\arg H\left(\mathrm{i}\omega\right) = -\arctan\left(\omega\tau\right)$，$-3\ \mathrm{dB}$ 截止角频率 $\omega_c = 1 / \tau$；输入 $\sin\left(\omega t\right)$ 时稳态输出为 $y_{\mathrm{ss}}\left(t\right) = \frac{\sin\left(\omega t - \arctan\left(\omega\tau\right)\right)}{\sqrt{1 + \omega^2\tau^2}}$。
:::

::: exercise {#ex-ca-173 title="奈奎斯特稳定性判据"}
设单位负反馈系统的开环传递函数为 $L\left(s\right) = \frac{K}{s\left(s + 1\right)\left(s + 2\right)}$（$K > 0$）。先利用劳斯–赫尔维茨判据求闭环严格稳定的 $K$ 取值范围，再利用含虚轴原点小圆弧绕行的奈奎斯特围道解释同一结论。
:::

::: solution {fold="closed"}
闭环特征方程为 $s^3 + 3s^2 + 2s + K = 0$，由劳斯–赫尔维茨判据得严格稳定充要条件为 $0 < K < 6$。在奈奎斯特图中，开环曲线与负实轴交于 $-K / 6$，为使不包围临界点 $\left(-1, 0\right)$ 亦要求 $K / 6 < 1$。
:::

::: exercise {#ex-ca-174 title="沃尔泰拉积分方程"}
利用拉普拉斯变换求解积分方程 $\displaystyle y\left(t\right) = 1 + \int_0^t \left(t - \tau\right) y\left(\tau\right) \dif\tau$，再通过两边逐次求导化为常微分方程验证结果。
:::

::: solution {fold="closed"}
变换得 $Y\left(s\right) = \frac{1}{s} + \frac{1}{s^2} Y\left(s\right) \implies Y\left(s\right) = \frac{s}{s^2 - 1}$，逆变换得 $y\left(t\right) = \cosh t$。两边两次求导得 $y'' = y$ 且 $y\left(0\right) = 1,\; y'\left(0\right) = 0$，解完全一致。
:::

### DTFT、DFT、FFT 与数字信号

::: exercise {#ex-ca-175 title="单边指数序列的 DTFT"}
求离散序列 $x\left[n\right] = a^n u\left[n\right]$（$\left\lvert a \right\rvert < 1$）的离散时间傅里叶变换。
:::

::: solution {fold="closed"}
$X\left(\mathrm{e}^{\mathrm{i}\omega}\right) = \frac{1}{1 - a\mathrm{e}^{-\mathrm{i}\omega}}$。
:::

::: exercise {#ex-ca-176 title="离散矩形脉冲的 DTFT"}
设 $x\left[n\right] = 1$（$0 \leq n \leq M - 1$）且其余时刻为 $0$，求其 DTFT 并确定频谱零点位置。
:::

::: solution {fold="closed"}
$X\left(\mathrm{e}^{\mathrm{i}\omega}\right) = \mathrm{e}^{-\mathrm{i}\omega\left(M - 1\right) / 2}\frac{\sin\left(M\omega / 2\right)}{\sin\left(\omega / 2\right)}$（$\omega = 2k\pi$ 处取极限 $M$），在 $\left(-\pi, \pi\right]$ 内的频谱零点为 $\omega_k = \frac{2k\pi}{M}$（$k \in \ZZ \setminus M\ZZ$）。
:::

::: exercise {#ex-ca-177 title="四点 DFT 计算"}
计算序列 $x_1 = \left[1, 1, 1, 1\right]$、$x_2 = \left[1, 0, -1, 0\right]$ 与 $x_3 = \left[1, 2, 3, 4\right]$ 的 $4$ 点 DFT。
:::

::: solution {fold="closed"}
依次为 $\left[4, 0, 0, 0\right]$、$\left[0, 2, 0, 2\right]$、$\left[10,\, -2 + 2\mathrm{i},\, -2,\, -2 - 2\mathrm{i}\right]$。
:::

::: exercise {#ex-ca-178 title="四点 IDFT 计算"}
已知 $4$ 点频域系数为 $X = \left[4, 2\mathrm{i}, 0, -2\mathrm{i}\right]$，求原始时域序列 $x\left[n\right]$。
:::

::: solution {fold="closed"}
$x = \left[1, 0, 1, 2\right]$。
:::

::: exercise {#ex-ca-179 title="DFT 矩阵的酉性"}
写出 $4$ 阶 DFT 矩阵 $\mathbf{W}$（其元素为 $W_{kn} = \mathrm{e}^{-2\pi\mathrm{i}kn / 4}$），验证 $\mathbf{W}^* \mathbf{W} = 4\mathbf{I}$，并求出归一化 DFT 矩阵的逆矩阵。
:::

::: solution {fold="closed"}
$\mathbf{W} = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & -\mathrm{i} & -1 & \mathrm{i} \\ 1 & -1 & 1 & -1 \\ 1 & \mathrm{i} & -1 & -\mathrm{i} \end{bmatrix}$，由单位根正交性验证 $\mathbf{W}^*\mathbf{W} = 4\mathbf{I}$；归一化矩阵 $\mathbf{U} = \frac{1}{2}\mathbf{W}$ 为酉矩阵，其逆为共轭转置 $\mathbf{U}^{-1} = \mathbf{U}^*$。
:::

::: exercise {#ex-ca-180 title="离散帕塞瓦尔恒等式"}
证明离散帕塞瓦尔恒等式 $\displaystyle \sum_{n=0}^{N-1} \left\lvert x\left[n\right] \right\rvert^2 = \frac{1}{N}\sum_{k=0}^{N-1} \left\lvert X\left[k\right] \right\rvert^2$，并用@ref(ex-ca-177) 中的序列 $x_3$ 进行数值验证。
:::

::: solution {fold="closed"}
利用 $\mathbf{W}^*\mathbf{W} = N\mathbf{I}$ 直接展开 $\left\lVert \mathbf{X} \right\rVert_2^2 = \mathbf{x}^* \mathbf{W}^* \mathbf{W} \mathbf{x} = N\left\lVert \mathbf{x} \right\rVert_2^2$ 得证。对 $x_3$ 验证时域能量与归一化频域能量均为 $30$。
:::

::: exercise {#ex-ca-181 title="循环卷积与线性卷积"}
设序列 $x = \left[1, 2, 3\right]$、$h = \left[1, 1, 2\right]$。分别计算：

- (a) 线性卷积；
- (b) $3$ 点循环卷积；
- (c) 利用 FFT 实现无混叠线性卷积所需的最小零填充长度。
:::

::: solution {fold="closed"}
- (a) 线性卷积 $\left[1, 3, 7, 7, 6\right]$；
- (b) $3$ 点循环卷积 $\left[8, 9, 7\right]$；
- (c) 最小零填充长度为 $3 + 3 - 1 = 5$。
:::

::: exercise {#ex-ca-182 title="基 2 FFT 蝶形分解"}
将 $8$ 点 DFT $\displaystyle X\left[k\right] = \sum_{n=0}^{7} x\left[n\right]\mathrm{e}^{-2\pi\mathrm{i}kn / 8}$ 按奇偶下标分解为两个 $4$ 点 DFT，再递归分解为 $2$ 点 DFT，阐述基 $2$ 蝶形运算结构以及复杂度由 $O\left(N^2\right)$ 降至 $O\left(N\log N\right)$ 的机制。
:::

::: solution {fold="closed"}
将 $X\left[k\right]$ 按偶下标 $n = 2r$ 与奇下标 $n = 2r + 1$ 拆为 $E\left[k\right] + W_8^k O\left[k\right]$，利用旋转因子对称性 $W_N^{k + N / 2} = -W_N^k$ 复用子问题结果，递推复杂度满足 $T\left(N\right) = 2T\left(N / 2\right) + O\left(N\right)$，由主定理得 $O\left(N\log N\right)$。
:::

::: exercise {#ex-ca-183 title="奈奎斯特采样定理"}
设连续信号 $x\left(t\right) = 3\sin\left(20\pi t\right) + 2\cos\left(80\pi t\right)$。求：

- (a) 信号包含的频率成分；
- (b) 奈奎斯特采样率；
- (c) 采样频率为 $100\ \mathrm{Hz}$ 时能否无失真重建；
- (d) 采样频率为 $50\ \mathrm{Hz}$ 时会出现何种混叠频率。
:::

::: solution {fold="closed"}
- (a) 频率成分为 $10\ \mathrm{Hz}$ 与 $40\ \mathrm{Hz}$；
- (b) 奈奎斯特采样率 $80\ \mathrm{Hz}$；
- (c) $100\ \mathrm{Hz} > 80\ \mathrm{Hz}$，可理想重建；
- (d) $50\ \mathrm{Hz}$ 采样时 $40\ \mathrm{Hz}$ 分量混叠至 $\left\lvert 40 - 50 \right\rvert = 10\ \mathrm{Hz}$。
:::

::: exercise {#ex-ca-184 title="混叠频率分析"}
设单频余弦信号 $x\left(t\right) = \cos\left(2\pi f_0 t\right)$（$f_0 = 17\ \mathrm{Hz}$），分别以采样频率 $f_s = 10, 20, 40\ \mathrm{Hz}$ 采样，求各自在奈奎斯特基带内观测到的等效频率。
:::

::: solution {fold="closed"}
利用基带折叠公式 $f_{\mathrm{alias}} = \left\lvert \bigl(\left(f_0 + f_s / 2\right) \bmod f_s\bigr) - f_s / 2 \right\rvert$，依次得 $3\ \mathrm{Hz}$、$3\ \mathrm{Hz}$、$17\ \mathrm{Hz}$。
:::

::: exercise {#ex-ca-185 title="频谱泄漏、零填充与窗函数"}
某真实频率为 $50.5\ \mathrm{Hz}$ 的正弦信号以 $1000\ \mathrm{Hz}$ 采样共得 $1000$ 点。分析：

- (a) 原始 DFT 频率格点间隔；
- (b) 频谱泄漏的成因；
- (c) 零填充至 $10000$ 点后的格点间隔；
- (d) 零填充能否真正提升区分相邻频率的物理分辨力；
- (e) 汉宁（Hann）窗与矩形窗的主瓣与旁瓣权衡。
:::

::: solution {fold="closed"}
- (a) 原始格点间隔 $1\ \mathrm{Hz}$；
- (b) $50.5\ \mathrm{Hz}$ 非格点整数倍，矩形截断引发 $\operatorname{sinc}$ 旁瓣泄漏；
- (c) 零填充后格点间隔 $0.1\ \mathrm{Hz}$；
- (d) 零填充仅作频谱插值，不增加有效观测时长，不能提高真实分辨相邻频率的物理能力；
- (e) 汉宁窗大幅抑制旁瓣泄漏但主瓣宽度加倍。
:::

::: exercise {#ex-ca-186 title="功率谱密度估计方法比较"}
考虑含高斯白噪声 $\varepsilon_n$ 的信号 $x\left[n\right] = \sin\left(2\pi \cdot 0.1 n\right) + 0.5\sin\left(2\pi \cdot 0.25 n\right) + \varepsilon_n$。比较周期图（Periodogram）、巴特利特（Bartlett）与韦尔奇（Welch）方法：

- (a) 写出各估计式；
- (b) 分析分段长度对分辨率与方差的影响；
- (c) 说明窗函数与重叠比例的作用；
- (d) 解释为何功率谱估计不等于直接读取单次 FFT 的模长。
:::

::: solution {fold="closed"}
周期图方差不随数据增长衰减（非一致估计）；巴特利特法无重叠分段平均、韦尔奇法加窗且重叠分段平均，均可显著降低估计方差，但分段越短频率分辨率越低；功率谱密度描述统计平均功率分布，而单次含噪 FFT 模平方是高方差随机实现，不能直接等同于 PSD。
:::

### Z 变换

::: exercise {#ex-ca-187 title="基础 $Z$ 变换"}
求 $\mathcal{Z}\left\{\delta\left[n\right]\right\}$、$\mathcal{Z}\left\{\delta\left[n - 3\right]\right\}$、$\mathcal{Z}\left\{u\left[n\right]\right\}$ 与 $\mathcal{Z}\left\{2^n u\left[n\right]\right\}$，并注明各自的收敛域。
:::

::: solution {fold="closed"}
依次为 $1$（全平面 $\CC$）、$z^{-3}$（$\left\lvert z \right\rvert > 0$）、$\frac{z}{z - 1}$（$\left\lvert z \right\rvert > 1$）、$\frac{z}{z - 2}$（$\left\lvert z \right\rvert > 2$）。
:::

::: exercise {#ex-ca-188 title="乘幂序列的 $Z$ 变换"}
计算 $\mathcal{Z}\left\{n a^n u\left[n\right]\right\}$ 与 $\mathcal{Z}\left\{n^2 a^n u\left[n\right]\right\}$（$a \neq 0$）及其收敛域。
:::

::: solution {fold="closed"}
依次为 $\frac{az}{\left(z - a\right)^2}$ 与 $\frac{az\left(z + a\right)}{\left(z - a\right)^3}$，收敛域均为 $\left\lvert z \right\rvert > \left\lvert a \right\rvert$。
:::

::: exercise {#ex-ca-189 title="正弦与余弦序列的 $Z$ 变换"}
求 $\mathcal{Z}\left\{\sin\left(\omega_0 n\right) u\left[n\right]\right\}$ 与 $\mathcal{Z}\left\{\cos\left(\omega_0 n\right) u\left[n\right]\right\}$ 及其收敛域。
:::

::: solution {fold="closed"}
依次为 $\frac{z\sin\omega_0}{z^2 - 2z\cos\omega_0 + 1}$ 与 $\frac{z\left(z - \cos\omega_0\right)}{z^2 - 2z\cos\omega_0 + 1}$，非退化序列收敛域均为 $\left\lvert z \right\rvert > 1$。
:::

::: exercise {#ex-ca-190 title="双边 $Z$ 变换的收敛域"}
给定 $X\left(z\right) = \frac{z}{z - 2}$，分别求对应于收敛域 $\left\lvert z \right\rvert > 2$ 与 $\left\lvert z \right\rvert < 2$ 的原离散序列。
:::

::: solution {fold="closed"}
$\left\lvert z \right\rvert > 2$ 对应 $2^n u\left[n\right]$；$\left\lvert z \right\rvert < 2$ 对应 $-2^n u\left[-n - 1\right]$。
:::

::: exercise {#ex-ca-191 title="三区域双边 $Z$ 逆变换"}
给定 $X\left(z\right) = \frac{z}{\left(z - 1\right)\left(z - 3\right)}$，分别求对应于收敛域 $\left\lvert z \right\rvert > 3$、$1 < \left\lvert z \right\rvert < 3$ 与 $\left\lvert z \right\rvert < 1$ 的原序列，并判断哪些为因果序列。
:::

::: solution {fold="closed"}
分解 $X\left(z\right) = -\frac{1}{2}\frac{z}{z - 1} + \frac{1}{2}\frac{z}{z - 3}$：

- $\left\lvert z \right\rvert > 3$：$x\left[n\right] = \frac{1}{2}\left(3^n - 1\right) u\left[n\right]$（唯一因果序列）；
- $1 < \left\lvert z \right\rvert < 3$：$x\left[n\right] = -\frac{1}{2} u\left[n\right] - \frac{1}{2}\cdot 3^n u\left[-n - 1\right]$；
- $\left\lvert z \right\rvert < 1$：$x\left[n\right] = \frac{1}{2}\left(1 - 3^n\right) u\left[-n - 1\right]$。
:::

::: exercise {#ex-ca-192 title="因果 $Z$ 逆变换"}
求因果序列 $\mathcal{Z}^{-1}\left\{\frac{z}{\left(z - 1 / 2\right)^2}\right\}$ 与 $\mathcal{Z}^{-1}\left\{\frac{1}{1 - \frac{3}{4} z^{-1}}\right\}$。
:::

::: solution {fold="closed"}
依次为 $n\left(1 / 2\right)^{n - 1} u\left[n - 1\right]$（等价于 $n\left(1 / 2\right)^{n - 1} u\left[n\right]$）与 $\left(3 / 4\right)^n u\left[n\right]$。
:::

::: exercise {#ex-ca-193 title="围道积分法求 $Z$ 逆变换"}
利用围道积分公式 $\displaystyle x\left[n\right] = \frac{1}{2\pi\mathrm{i}}\oint_C X\left(z\right) z^{n-1} \dif z$ 求 $X\left(z\right) = \frac{z}{z - a}$（$\left\lvert z \right\rvert > \left\lvert a \right\rvert,\; a \neq 0$）的逆变换。
:::

::: solution {fold="closed"}
对 $n \geq 0$，被积函数 $\frac{z^n}{z - a}$ 仅在 $z = a$ 有一阶极点，留数为 $a^n$；对 $n < 0$，在 $z = 0$ 与 $z = a$ 两极点留数抵消之和为 $0$（亦由无穷远留数为 $0$ 立得），故 $x\left[n\right] = a^n u\left[n\right]$。
:::

::: exercise {#ex-ca-194 title="一阶差分方程"}
利用单边 $Z$ 变换求解一阶差分方程 $y\left[n\right] - \frac{1}{2} y\left[n - 1\right] = 1$（$n \geq 0$），初始条件为 $y\left[-1\right] = 0$。
:::

::: solution {fold="closed"}
$y\left[n\right] = 2 - 2^{-n}$（$n \geq 0$）。
:::

::: exercise {#ex-ca-195 title="二阶差分方程"}
求解二阶差分方程 $y\left[n\right] - 3 y\left[n - 1\right] + 2 y\left[n - 2\right] = 0$（$n \geq 2$），初始条件为 $y\left[0\right] = 1,\; y\left[1\right] = 3$。
:::

::: solution {fold="closed"}
$y\left[n\right] = 2^{n + 1} - 1$（$n \geq 0$）。
:::

::: exercise {#ex-ca-196 title="离散系统稳定性与频率响应"}
设因果离散系统传递函数 $H\left(z\right) = \frac{1}{1 - a z^{-1}}$。求：

- (a) 冲激响应；
- (b) 收敛域；
- (c) BIBO 稳定的参数 $a$ 范围；
- (d) 稳定时的频率响应 $H\left(\mathrm{e}^{\mathrm{i}\omega}\right)$。
:::

::: solution {fold="closed"}
- (a) $h\left[n\right] = a^n u\left[n\right]$；
- (b) $\left\lvert z \right\rvert > \left\lvert a \right\rvert$；
- (c) BIBO 稳定充要条件为 $\left\lvert a \right\rvert < 1$；
- (d) $H\left(\mathrm{e}^{\mathrm{i}\omega}\right) = \frac{1}{1 - a\mathrm{e}^{-\mathrm{i}\omega}}$。
:::

::: exercise {#ex-ca-197 title="连续与离散极点映射关系"}
已知连续系统极点 $s_{1,2} = -2 \pm 3\mathrm{i}$，采样周期 $T = 0.1$。利用映射 $z = \mathrm{e}^{sT}$ 求对应离散极点的模与辐角、判断离散系统稳定性，并解释为何 $s$-平面虚轴映为 $z$-平面单位圆周。
:::

::: solution {fold="closed"}
离散极点 $z_{1,2} = \mathrm{e}^{-0.2}\mathrm{e}^{\pm 0.3\mathrm{i}}$，模 $\mathrm{e}^{-0.2} \approx 0.81873 < 1$、辐角 $\pm 0.3\ \mathrm{rad}$，离散系统稳定。当 $s = \mathrm{i}\omega$ 位于虚轴时 $\left\lvert \mathrm{e}^{\mathrm{i}\omega T} \right\rvert = 1$，故虚轴映为单位圆周。
:::

::: exercise {#ex-ca-198 title="$\\mathrm{ARMA}\\left(1, 1\\right)$ 模型与 $Z$ 变换"}
考虑时间序列模型 $X_t = \phi X_{t-1} + \varepsilon_t + \theta\varepsilon_{t-1}$（$\varepsilon_t$ 为方差 $\sigma^2$ 的白噪声）。推导传递函数 $H\left(z\right) = \frac{1 + \theta z^{-1}}{1 - \phi z^{-1}}$；在 $\left\lvert \phi \right\rvert < 1$ 时求冲激响应与功率谱密度，并讨论因果平稳性、可逆性及极零相消（$\theta = -\phi$）情形。
:::

::: solution {fold="closed"}
冲激响应 $h\left[0\right] = 1$、$h\left[n\right] = \left(\phi + \theta\right)\phi^{n - 1}$（$n \geq 1$）；功率谱密度 $S_X\left(\omega\right) = \sigma^2 \frac{1 + \theta^2 + 2\theta\cos\omega}{1 + \phi^2 - 2\phi\cos\omega}$。无极零相消时因果平稳条件为 $\left\lvert \phi \right\rvert < 1$，可逆条件为 $\left\lvert \theta \right\rvert < 1$；若 $\theta = -\phi$，极零相消使 $H\left(z\right) \equiv 1$（纯白噪声），须约简后单独分析。
:::

### 其他积分变换

::: exercise {#ex-ca-199 title="傅里叶正弦变换"}
采用归一化定义 $\displaystyle F_s\left(k\right) = \sqrt{\frac{2}{\pi}}\int_0^\infty f\left(x\right)\sin\left(kx\right)\dif x$，求 $f\left(x\right) = \mathrm{e}^{-ax}$（$a > 0$）的傅里叶正弦变换。
:::

::: solution {fold="closed"}
$\sqrt{\frac{2}{\pi}}\frac{k}{a^2 + k^2}$。
:::

::: exercise {#ex-ca-200 title="傅里叶余弦变换"}
采用 $\displaystyle F_c\left(k\right) = \sqrt{\frac{2}{\pi}}\int_0^\infty f\left(x\right)\cos\left(kx\right)\dif x$，计算 $f\left(x\right) = \mathrm{e}^{-ax}$（$a > 0$）的傅里叶余弦变换，并比较其与正弦变换的渐近差异。
:::

::: solution {fold="closed"}
$\sqrt{\frac{2}{\pi}}\frac{a}{a^2 + k^2}$；余弦变换在 $k = 0$ 非零且按 $O\left(k^{-2}\right)$ 衰减，正弦变换在 $k = 0$ 为零且按 $O\left(k^{-1}\right)$ 衰减。
:::

::: exercise {#ex-ca-201 title="半无限区间热传导方程"}
利用傅里叶正弦变换求解半无限杆热方程 $u_t = \kappa u_{xx}$（$x > 0,\; \kappa > 0$），初值 $u\left(x, 0\right) = f\left(x\right)$，齐次狄利克雷边界 $u\left(0, t\right) = 0$。若将边界改为齐次诺伊曼条件 $u_x\left(0, t\right) = 0$，应如何改选积分变换并写出解的积分表达？
:::

::: solution {fold="closed"}
记全实轴热核 $G_t\left(x\right) = \frac{1}{\sqrt{4\pi\kappa t}}\mathrm{e}^{-x^2 / \left(4\kappa t\right)}$。齐次狄利克雷条件用正弦变换得 $\displaystyle u\left(x, t\right) = \int_0^\infty \bigl[G_t\left(x - y\right) - G_t\left(x + y\right)\bigr] f\left(y\right)\dif y$；齐次诺伊曼条件须改用傅里叶余弦变换，得 $\displaystyle u\left(x, t\right) = \int_0^\infty \bigl[G_t\left(x - y\right) + G_t\left(x + y\right)\bigr] f\left(y\right)\dif y$。
:::

::: exercise {#ex-ca-202 title="梅林变换基础"}
计算梅林变换 $\mathcal{M}\left\{\mathrm{e}^{-ax}\right\}\left(s\right)$（$a > 0$）与 $\mathcal{M}\left\{\mathbf{1}_{\left(0, 1\right)}\left(x\right)\right\}\left(s\right)$，并注明收敛域。
:::

::: solution {fold="closed"}
依次为 $a^{-s}\Gamma\left(s\right)$ 与 $1 / s$，收敛域均为 $\operatorname{Re} s > 0$。
:::

::: exercise {#ex-ca-203 title="梅林变换与反射公式"}
计算 $\mathcal{M}\left\{\frac{1}{1 + x}\right\}\left(s\right)$ 与 $\mathcal{M}\left\{\frac{1}{1 + x^2}\right\}\left(s\right)$ 及各自收敛带，并结合伽马函数、贝塔函数或留数积分加以验证。
:::

::: solution {fold="closed"}
依次为 $\frac{\pi}{\sin\left(\pi s\right)}$（收敛带 $0 < \operatorname{Re} s < 1$）与 $\frac{\pi}{2\sin\left(\pi s / 2\right)}$（收敛带 $0 < \operatorname{Re} s < 2$）。
:::

::: exercise {#ex-ca-204 title="梅林乘法卷积定理"}
证明梅林卷积定理 $\mathcal{M}\left\{f *_M g\right\} = \mathcal{M}\left\{f\right\}\mathcal{M}\left\{g\right\}$，其中 $\displaystyle \left(f *_M g\right)\left(x\right) \coloneqq \int_0^\infty f\left(t\right) g\left(x / t\right)\frac{\mathrm{d}t}{t}$；并利用该定理求两个独立 $U\left(0, 1\right)$ 随机变量乘积的概率密度。
:::

::: solution {fold="closed"}
交换积分次序并作变量代换 $u = x / t$ 即证卷积定理。对独立 $U\left(0, 1\right)$ 变量 $X, Y$，乘积 $Z = XY$ 的密度为 $f_X *_M f_Y$，其梅林变换为 $1 / s^2$，逆变换得 $f_Z\left(x\right) = -\ln x$（$0 < x < 1$，其余为 $0$）。
:::

::: exercise {#ex-ca-205 title="零阶汉克尔变换"}
计算径向高斯函数 $f\left(r\right) = \mathrm{e}^{-ar^2}$（$a > 0$）的零阶汉克尔变换 $\displaystyle H_0\left(k\right) = \int_0^\infty \mathrm{e}^{-ar^2} J_0\left(kr\right) r \dif r$（提示：联系二维高斯函数的傅里叶变换）。
:::

::: solution {fold="closed"}
利用二维径向傅里叶变换与零阶汉克尔变换关系 $\widehat{f}\left(k\right) = 2\pi H_0\left(k\right)$ 及@ref(ex-ca-138)，得 $H_0\left(k\right) = \frac{1}{2a}\mathrm{e}^{-k^2 / \left(4a\right)}$。
:::

::: exercise {#ex-ca-206 title="希尔伯特变换与反演性质"}
计算 $\mathcal{H}\left\{\cos\left(\omega_0 t\right)\right\}$、$\mathcal{H}\left\{\sin\left(\omega_0 t\right)\right\}$（$\omega_0 > 0$）与 $\mathcal{H}\left\{\frac{1}{1 + t^2}\right\}$，并证明在 $L^2\left(\RR\right)$ 意义下有 $\mathcal{H}^2 f = -f$。
:::

::: solution {fold="closed"}
依次为 $\sin\left(\omega_0 t\right)$、$-\cos\left(\omega_0 t\right)$ 与 $\frac{t}{1 + t^2}$。在频域中希尔伯特变换对应乘子 $-\mathrm{i}\sgn\left(\omega\right)$，平方后为 $\left(-\mathrm{i}\sgn\left(\omega\right)\right)^2 = -1$（几乎处处），故在 $L^2$ 中 $\mathcal{H}^2 f = -f$。
:::

::: exercise {#ex-ca-207 title="解析信号与瞬时频率"}
对信号 $x\left(t\right) = 3\cos\left(5t + \pi / 4\right)$，求：

- (a) 希尔伯特变换；
- (b) 解析信号 $z_a\left(t\right)$；
- (c) 瞬时振幅；
- (d) 瞬时相位与瞬时角频率。

进一步讨论调幅信号 $x\left(t\right) = \left(1 + 0.2\cos t\right)\cos\left(10t\right)$ 的解析信号。
:::

::: solution {fold="closed"}
- (a) $3\sin\left(5t + \pi / 4\right)$；
- (b) $z_a\left(t\right) = 3\mathrm{e}^{\mathrm{i}\left(5t + \pi / 4\right)}$；
- (c) 瞬时振幅 $3$；
- (d) 瞬时相位 $5t + \pi / 4$、瞬时角频率 $5$。

对调幅信号因调制频带低于载频且谱分离（Bedrosian 定理），有 $z_a\left(t\right) = \left(1 + 0.2\cos t\right)\mathrm{e}^{10\mathrm{i}t}$，瞬时振幅 $1 + 0.2\cos t$，瞬时角频率 $10$。
:::

::: exercise {#ex-ca-208 title="拉东变换计算"}
对二维高斯函数 $f\left(x, y\right) = \mathrm{e}^{-a\left(x^2 + y^2\right)}$（$a > 0$），计算拉东变换

$$
Rf\left(\theta, p\right) = \int_{-\infty}^{\infty} f\left(p\cos\theta - q\sin\theta,\, p\sin\theta + q\cos\theta\right) \dif q,
$$ {numbered=false}

  并验证结果是否与投影角度 $\theta$ 无关。
:::

::: solution {fold="closed"}
$Rf\left(\theta, p\right) = \sqrt{\frac{\pi}{a}}\,\mathrm{e}^{-ap^2}$，因原函数圆对称，结果与投影方向 $\theta$ 无关。
:::

::: exercise {#ex-ca-209 title="傅里叶切片定理与 CT 重建"}
从定义证明傅里叶切片定理 $\mathcal{F}_p\left\{Rf\left(\theta, p\right)\right\}\left(\omega\right) = \widehat{f}\left(\omega\cos\theta, \omega\sin\theta\right)$，并解释：

- (a) 单方向投影为何不能唯一恢复二维图像；
- (b) 滤波反投影（FBP）的基本原理；
- (c) 重建中高频噪声放大的原因。
:::

::: solution {fold="closed"}
对 $p$ 取一维傅里叶变换后与旋转坐标 $\left(p, q\right) \mapsto \left(x, y\right)$ 合并二重积分即证切片定理。

- (a) 单一角度仅提供二维频谱中过原点的一条直线切片，无法决定全平面频谱；
- (b) 极坐标逆傅里叶变换引入雅可比因子 $\left\lvert \omega \right\rvert$，即先对投影频谱乘以斜坡滤波器 $\left\lvert \omega \right\rvert$ 再沿各角反投影；
- (c) 斜坡因子 $\left\lvert \omega \right\rvert$ 在高频线性放大噪声，故工程中常乘以低通窗函数（如 Ram–Lak 截断或 Shepp–Logan 窗）。
:::

::: exercise {#ex-ca-210 title="柯西–斯蒂尔杰斯变换与阿贝尔变换"}
完成以下两题：

- (a) 对离散概率测度 $\mu = \frac{1}{3}\delta_{-1} + \frac{1}{3}\delta_0 + \frac{1}{3}\delta_2$ 计算柯西变换 $\displaystyle G_\mu\left(z\right) = \int \frac{\mathrm{d}\mu\left(x\right)}{z - x}$，说明如何由极点与留数恢复 $\mu$；
- (b) 对径向函数 $f\left(r\right) = \mathrm{e}^{-ar^2}$ 计算阿贝尔变换 $\displaystyle A_f\left(p\right) = 2\int_p^\infty \frac{f\left(r\right) r}{\sqrt{r^2 - p^2}} \dif r$（$p \geq 0$），并与@ref(ex-ca-208) 对比。
:::

::: solution {fold="closed"}
- (a) $G_\mu\left(z\right) = \frac{1}{3}\bigl(\frac{1}{z + 1} + \frac{1}{z} + \frac{1}{z - 2}\bigr)$，测度支撑点即极点位置、对应点质量即极点留数；
- (b) 令 $u = \sqrt{r^2 - p^2}$ 算得 $A_f\left(p\right) = \sqrt{\frac{\pi}{a}}\,\mathrm{e}^{-ap^2}$，与@ref(ex-ca-208) 的拉东变换完全一致（阿贝尔变换是圆对称函数的拉东变换特例）。
:::

### 短时傅里叶变换与小波变换

::: exercise {#ex-ca-211 title="纯复指数信号的 STFT"}
设 $f\left(t\right) = \mathrm{e}^{\mathrm{i}\omega_0 t}$，窗函数为 $w\left(t\right)$，求 $\operatorname{STFT}_f\left(\tau, \omega\right)$，并说明其时频谱幅值为何不依赖时间中心 $\tau$。
:::

::: solution {fold="closed"}
$\operatorname{STFT}_f\left(\tau, \omega\right) = \mathrm{e}^{-\mathrm{i}\left(\omega - \omega_0\right)\tau}\overline{\widehat{w}\left(\omega_0 - \omega\right)}$；因相位因子模恒为 $1$，时频谱幅值 $\left\lvert \widehat{w}\left(\omega_0 - \omega\right) \right\rvert$ 与时间 $\tau$ 无关。
:::

::: exercise {#ex-ca-212 title="高斯窗 STFT 与分辨率权衡"}
对 $f\left(t\right) = \mathrm{e}^{\mathrm{i}\omega_0 t}$ 与高斯窗 $w\left(t\right) = \mathrm{e}^{-t^2 / \left(2\sigma^2\right)}$，求 STFT 的解析表达式，并分析窗宽 $\sigma$ 对时间与频率分辨率的制约。
:::

::: solution {fold="closed"}
$\operatorname{STFT}_f\left(\tau, \omega\right) = \sqrt{2\pi}\sigma\,\mathrm{e}^{-\sigma^2\left(\omega - \omega_0\right)^2 / 2}\mathrm{e}^{-\mathrm{i}\left(\omega - \omega_0\right)\tau}$；增大窗宽 $\sigma$ 提高频率分辨率但降低时间分辨率，受不确定性原理制约。
:::

::: exercise {#ex-ca-213 title="线性调频（Chirp）信号"}
考虑调频信号 $x\left(t\right) = \cos\left(2\pi\left(5t + 10t^2\right)\right)$，求其瞬时频率，并预测其 STFT 时频谱图中的主能量脊线轨迹。
:::

::: solution {fold="closed"}
相位为 $\phi\left(t\right) = 2\pi\left(5t + 10t^2\right)$，瞬时频率 $f_{\mathrm{inst}}\left(t\right) = \frac{1}{2\pi}\phi'\left(t\right) = 5 + 20t\ \mathrm{Hz}$，时频谱主能量沿直线 $f = 5 + 20t$ 分布。
:::

::: exercise {#ex-ca-214 title="哈尔小波基本性质"}
设哈尔（Haar）母小波 $\psi\left(t\right) = \mathbf{1}_{\left[0, 1 / 2\right)}\left(t\right) - \mathbf{1}_{\left[1 / 2, 1\right)}\left(t\right)$，证明 $\displaystyle \int_{\RR} \psi\left(t\right)\dif t = 0$ 与 $\displaystyle \int_{\RR} \left\lvert \psi\left(t\right) \right\rvert^2 \dif t = 1$，并确定其消失矩阶数。
:::

::: solution {fold="closed"}
直接积分验证零均值与单位 $L^2$-范数；计算 $\displaystyle \int_0^1 t\psi\left(t\right)\dif t = -1 / 4 \neq 0$，故哈尔小波恰好具有 $1$ 阶消失矩。
:::

::: exercise {#ex-ca-215 title="两级离散哈尔小波分解"}
对序列 $x = \left[4, 6, 10, 12\right]$ 进行两级正交哈尔小波分解，求各级近似系数与细节系数，并验证能量守恒与精确重构。
:::

::: solution {fold="closed"}
一级近似 $A_1 = \left[5\sqrt{2},\; 11\sqrt{2}\right]$、一级细节 $D_1 = \left[-\sqrt{2},\; -\sqrt{2}\right]$；二级近似 $A_2 = 16$、二级细节 $D_2 = -6$。总能量验证 $4^2 + 6^2 + 10^2 + 12^2 = 296 = 16^2 + \left(-6\right)^2 + 2 + 2$。
:::

::: exercise {#ex-ca-216 title="三级离散哈尔小波分解"}
对序列 $x = \left[8, 6, 4, 2, 10, 12, 14, 16\right]$ 进行三级正交哈尔分解，验证分解前后总能量守恒，并解释各层系数的多尺度物理含义。
:::

::: solution {fold="closed"}
三级近似 $18\sqrt{2}$，三级细节 $-8\sqrt{2}$，二级细节 $\left[4, -4\right]$，一级细节 $\left[\sqrt{2}, \sqrt{2}, -\sqrt{2}, -\sqrt{2}\right]$；分解前后总能量均为 $816$。近似系数反映全局均值，各层细节系数依次刻画由粗到细不同尺度上的局部差分变化。
:::

::: exercise {#ex-ca-217 title="小波尺度归一化与频谱"}
证明小波族 $\psi_{a, b}\left(t\right) = \frac{1}{\sqrt{\left\lvert a \right\rvert}}\psi\left(\frac{t - b}{a}\right)$ 满足 $\left\lVert \psi_{a, b} \right\rVert_2 = \left\lVert \psi \right\rVert_2$，求其傅里叶变换，并解释尺度 $a$ 与中心频率的倒数关系。
:::

::: solution {fold="closed"}
令 $u = \left(t - b\right) / a$ 即证 $\left\lVert \psi_{a, b} \right\rVert_2 = \left\lVert \psi \right\rVert_2$；傅里叶变换为 $\widehat{\psi_{a, b}}\left(\omega\right) = \sqrt{\left\lvert a \right\rvert}\,\mathrm{e}^{-\mathrm{i}b\omega}\widehat{\psi}\left(a\omega\right)$，表明尺度 $a$ 与中心频率成反比（小尺度对应高频细节，大尺度对应低频概貌）。
:::

::: exercise {#ex-ca-218 title="消失矩与多项式滤除"}
若母小波满足 $\displaystyle \int_{\RR} t^k \psi\left(t\right)\dif t = 0$（$k = 0, \dots, m - 1$），证明其对任意次数小于 $m$ 的多项式的连续小波变换系数恒为零（在积分意义下），并说明其去趋势作用。
:::

::: solution {fold="closed"}
在 $\displaystyle \int P\left(t\right)\psi\left(\frac{t - b}{a}\right)\dif t$ 中作代换 $t = au + b$，将次数低于 $m$ 的多项式 $P\left(au + b\right)$ 展开为 $u$ 的幂次线性组合，逐项应用消失矩条件即得系数恒为零。该性质使小波自动抑制低阶多项式趋势项而突出局部奇异性。
:::

::: exercise {#ex-ca-219 title="小波容许性条件与重建公式"}
围绕容许性常数 $\displaystyle C_\psi = \int_{\RR} \frac{\left\lvert \widehat{\psi}\left(\omega\right) \right\rvert^2}{\left\lvert \omega \right\rvert} \dif\omega$：

- (a) 解释为何要求母小波零均值；
- (b) 证明高斯一阶导小波 $\psi\left(t\right) = t\mathrm{e}^{-t^2 / 2}$ 满足容许性并计算 $C_\psi$；
- (c) 在双符号尺度 $a \neq 0$ 约定下写出连续小波逆变换公式。
:::

::: solution {fold="closed"}
- (a) 为使 $\omega = 0$ 处 $1 / \left\lvert \omega \right\rvert$ 奇性可积，通常需 $\displaystyle \widehat{\psi}\left(0\right) = \int \psi\left(t\right)\dif t = 0$；
- (b) $\widehat{\psi}\left(\omega\right) = -\mathrm{i}\sqrt{2\pi}\omega\mathrm{e}^{-\omega^2 / 2}$，算得 $\displaystyle C_\psi = 2\pi\int_{\RR} \left\lvert \omega \right\rvert\mathrm{e}^{-\omega^2}\dif\omega = 2\pi < \infty$；
- (c) 双符号尺度下的精确重建公式为

$$
f\left(t\right) = \frac{1}{C_\psi}\int_{\RR \setminus \left\{0\right\}}\int_{\RR} W_f\left(a, b\right)\psi_{a, b}\left(t\right)\frac{\mathrm{d}b\,\mathrm{d}a}{a^2}.
$$ {numbered=false}
:::

::: exercise {#ex-ca-220 title="非平稳信号的三种时频方法比较"}
对分段变频信号 $x\left(t\right) = \sin\left(20\pi t\right)$（$0 \leq t < 1$）、$x\left(t\right) = \sin\left(100\pi t\right)$（$1 \leq t < 2$）、其余为 $0$，从频率识别、突变时刻定位、时频分辨率权衡、瞬态检测能力以及窗/尺度参数影响五个方面比较傅里叶变换、STFT 与 CWT 的优劣。
:::

::: solution {fold="closed"}
信号含 $10\ \mathrm{Hz}$ 与 $50\ \mathrm{Hz}$ 两段（跳变在 $t = 1$）。全局傅里叶变换可识别两主频（因有限时长呈现展宽的 $\operatorname{sinc}$ 谱瓣）但丢失突变时刻信息；STFT 可定位跳变时刻但受固定窗长制约，无法同时在高频获高时间分辨率并在低频获高频率分辨率；CWT 通过多尺度伸缩自动实现高频窄窗、低频宽窗，对 $t = 1$ 处瞬态突变检测尤为敏感。
:::

### 数学物理、概率论、随机过程与金融数学

::: exercise {#ex-ca-221 title="全实轴热方程与高斯初值"}
利用傅里叶变换求解热传导方程 $u_t = \kappa u_{xx}$（$x \in \RR,\; t > 0$），初值 $u\left(x, 0\right) = \mathrm{e}^{-ax^2}$（$a, \kappa > 0$），并分析峰值衰减、空间展宽与总热量守恒。
:::

::: solution {fold="closed"}
$u\left(x, t\right) = \frac{1}{\sqrt{1 + 4a\kappa t}}\exp\left(-\frac{ax^2}{1 + 4a\kappa t}\right)$。随时间推移峰值按 $\left(1 + 4a\kappa t\right)^{-1 / 2}$ 衰减，分布宽度按 $\sqrt{1 + 4a\kappa t}$ 展宽，总热量 $\displaystyle \int_{\RR} u\left(x, t\right)\dif x \equiv \sqrt{\pi / a}$ 严格守恒。
:::

::: exercise {#ex-ca-222 title="一维波动方程"}
分别利用傅里叶变换法与达朗贝尔公式求解波动方程 $u_{tt} = c^2 u_{xx}$（$x \in \RR$），初值 $u\left(x, 0\right) = \mathrm{e}^{-x^2}$、$u_t\left(x, 0\right) = 0$。
:::

::: solution {fold="closed"}
$u\left(x, t\right) = \frac{1}{2}\mathrm{e}^{-\left(x - ct\right)^2} + \frac{1}{2}\mathrm{e}^{-\left(x + ct\right)^2}$，初始高斯波包分裂为分别向左、右以波速 $c$ 传播的两个半幅行波。
:::

::: exercise {#ex-ca-223 title="修正亥姆霍兹算子的格林函数"}
求算子 $L = -\frac{\mathrm{d}^{2} }{\mathrm{d} x^{2}} + a^2$（$a > 0$）在全实轴上无穷远处衰减的格林函数 $L G\left(x\right) = \delta\left(x\right)$，并写出非齐次方程 $-u'' + a^2 u = f\left(x\right)$ 的积分解。
:::

::: solution {fold="closed"}
频域解 $\widehat{G}\left(\omega\right) = \frac{1}{\omega^2 + a^2}$，逆变换得格林函数 $G\left(x\right) = \frac{1}{2a}\mathrm{e}^{-a\left\lvert x \right\rvert}$，原方程的衰减解为 $\displaystyle u\left(x\right) = \frac{1}{2a}\int_{\RR} \mathrm{e}^{-a\left\lvert x - y \right\rvert} f\left(y\right)\dif y$。
:::

::: exercise {#ex-ca-224 title="上半平面调和函数与泊松积分公式"}
设上半平面调和函数满足 $u_{xx} + u_{yy} = 0$（$y > 0$）与边界值 $u\left(x, 0\right) = f\left(x\right)$。利用关于 $x$ 的傅里叶变换推导泊松核 $P_y\left(x\right) = \frac{1}{\pi}\frac{y}{x^2 + y^2}$，并证明 $u\left(x, y\right) = \left(P_y * f\right)\left(x\right)$。
:::

::: solution {fold="closed"}
对 $x$ 取傅里叶变换得 $\widehat{u}_{yy} - \omega^2\widehat{u} = 0$，选取在 $y \to +\infty$ 有界的衰减分支 $\widehat{u}\left(\omega, y\right) = \widehat{f}\left(\omega\right)\mathrm{e}^{-\left\lvert \omega \right\rvert y}$；由 $\mathcal{F}^{-1}\left\{\mathrm{e}^{-\left\lvert \omega \right\rvert y}\right\}\left(x\right) = \frac{1}{\pi}\frac{y}{x^2 + y^2} = P_y\left(x\right)$ 及卷积定理即证@ref(eq-ca-poisson-uhp)。
:::

::: exercise {#ex-ca-225 title="常见概率分布的特征函数"}
分别求均匀分布 $U\left(-1, 1\right)$、正态分布 $N\left(\mu, \sigma^2\right)$、指数分布 $\operatorname{Exp}\left(\lambda\right)$ 与泊松分布 $\operatorname{Poisson}\left(\lambda\right)$ 的特征函数 $\phi_X\left(t\right) = \EE\bigl[\mathrm{e}^{\mathrm{i}tX}\bigr]$，并说明特征函数与矩生成函数的联系。
:::

::: solution {fold="closed"}
特征函数依次为：$\frac{\sin t}{t}$（$t = 0$ 取 $1$）；$\mathrm{e}^{\mathrm{i}\mu t - \sigma^2 t^2 / 2}$；$\frac{\lambda}{\lambda - \mathrm{i}t}$；$\exp\bigl(\lambda\left(\mathrm{e}^{\mathrm{i}t} - 1\right)\bigr)$。特征函数对一切实数 $t$ 恒存在，相当于将矩生成函数 $M_X\left(s\right)$ 解析延拓至虚轴 $s = \mathrm{i}t$。
:::

::: exercise {#ex-ca-226 title="独立随机变量之和的分布"}
设 $X \sim N\left(1, 4\right)$ 与 $Y \sim N\left(2, 9\right)$ 相互独立，利用特征函数求 $X + Y$ 的分布；进一步利用卷积求两个独立 $\operatorname{Exp}\left(\lambda\right)$ 随机变量之和的概率密度。
:::

::: solution {fold="closed"}
$X + Y \sim N\left(3, 13\right)$；两个独立 $\operatorname{Exp}\left(\lambda\right)$ 随机变量之和服从 $\operatorname{Gamma}\left(2, \lambda\right)$ 分布，密度为 $f\left(t\right) = \lambda^2 t\mathrm{e}^{-\lambda t}$（$t > 0$）。
:::

::: exercise {#ex-ca-227 title="特征函数法证明中心极限定理"}
设 $X_1, \dots, X_n$ 独立同分布且均值 $\mu$、方差 $\sigma^2 > 0$。利用特征函数的二阶泰勒展开、独立乘积性质与莱维连续性定理证明 $\displaystyle \frac{\sum_{k=1}^{n} X_k - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N\left(0, 1\right)$。
:::

::: solution {fold="closed"}
令标准化变量 $Y_k = \left(X_k - \mu\right) / \sigma$，二阶泰勒展开得 $\phi_Y\left(t\right) = 1 - \frac{t^2}{2} + o\left(t^2\right)$；由独立性得 $\displaystyle \phi_{n^{-1 / 2}\sum Y_k}\left(t\right) = \bigl[\phi_Y\left(t / \sqrt{n}\right)\bigr]^n \to \mathrm{e}^{-t^2 / 2}$；最后由莱维连续性定理得依分布收敛于 $N\left(0, 1\right)$。
:::

::: exercise {#ex-ca-228 title="奥恩斯坦–乌伦贝克过程的功率谱"}
平稳 OU 过程 $\mathrm{d}X_t = -\theta X_t \dif t + \sigma \dif W_t$（$\theta > 0$）的自相关函数为 $R_X\left(\tau\right) = \frac{\sigma^2}{2\theta}\mathrm{e}^{-\theta\left\lvert \tau \right\rvert}$。求其功率谱密度 $S_X\left(\omega\right)$，并分析参数 $\theta, \sigma$ 对相关性衰减速度与频谱带宽的影响。
:::

::: solution {fold="closed"}
$S_X\left(\omega\right) = \frac{\sigma^2}{\theta^2 + \omega^2}$；均值回归速率 $\theta$ 越大，自相关衰减越快、频谱越平坦宽广，且固定 $\sigma$ 时平稳方差 $\sigma^2 / \left(2\theta\right)$ 越小。
:::

::: exercise {#ex-ca-229 title="莱维过程的特征指数"}
设 $X_t = \mu t + \sigma W_t + J_t$，其中 $J_t$ 是与布朗运动 $W_t$ 独立的复合泊松过程（到达率 $\lambda$，跳跃大小特征函数 $\phi_Y\left(u\right)$）。证明

$$
\phi_{X_t}\left(u\right) = \exp\left[t\left(\mathrm{i}\mu u - \frac{1}{2}\sigma^2 u^2 + \lambda\left(\phi_Y\left(u\right) - 1\right)\right)\right],
$$ {numbered=false}

  并说明其与莱维–辛钦（Lévy–Khintchine）公式的联系。
:::

::: solution {fold="closed"}
三独立分量特征函数相乘，其中复合泊松部分对跳跃次数 $N_t \sim \operatorname{Poisson}\left(\lambda t\right)$ 取条件期望得 $\phi_{J_t}\left(u\right) = \EE\bigl[\phi_Y\left(u\right)^{N_t}\bigr] = \mathrm{e}^{\lambda t\left(\phi_Y\left(u\right) - 1\right)}$，即得所求特征指数；它是莱维–辛钦公式在有限活动度（有限莱维测度 $\nu = \lambda\mu_Y$）情形下的经典特例。
:::

::: exercise {#ex-ca-230 title="卡尔–马丹傅里叶期权定价方法"}
在风险中性几何布朗运动 $\mathrm{d}S_t = r S_t \dif t + \sigma S_t \dif W_t$ 下令 $X_T = \ln S_T$：

- (a) 求 $X_T$ 的特征函数；
- (b) 求 $S_T$ 的对数正态密度；
- (c) 写出欧式看涨期权风险中性定价期望；
- (d) 令 $k = \ln K$，解释未阻尼期权价格关于 $k$ 的傅里叶变换不收敛的原因；
- (e) 引入阻尼因子 $\mathrm{e}^{\alpha k}$（$\alpha > 0$），推导阻尼价格傅里叶变换 $\widehat{c}_\alpha\left(u\right)$ 与收敛条件。
:::

::: solution {fold="closed"}
对数价格 $X_T \sim N\left(m, v\right)$，其中 $m = \ln S_0 + \left(r - \frac{1}{2}\sigma^2\right)T,\; v = \sigma^2 T$，特征函数 $\phi_{X_T}\left(u\right) = \mathrm{e}^{\mathrm{i}um - u^2 v / 2}$。当 $k \to -\infty$ 时看涨价格 $C\left(k\right) \to S_0 \neq 0$，故不可积；引入阻尼价格 $c_\alpha\left(k\right) = \mathrm{e}^{\alpha k} C\left(k\right)$（$\alpha > 0$ 且需验证 $\EE^{\QQ}\bigl[S_T^{\alpha + 1}\bigr] < \infty$），在本文负指数约定下得

$$
\widehat{c}_\alpha\left(u\right) = \frac{\mathrm{e}^{-rT}\phi_{X_T}\bigl(-u - \mathrm{i}\left(\alpha + 1\right)\bigr)}{\left(\alpha - \mathrm{i}u\right)\left(\alpha + 1 - \mathrm{i}u\right)},
$$ {numbered=false}

逆傅里叶变换后再乘 $\mathrm{e}^{-\alpha k}$ 即恢复期权价格。
:::

::: exercise {#ex-ca-231 title="布莱克–斯科尔斯 PDE 化归为热方程"}
对布莱克–斯科尔斯方程 $V_t + \frac{1}{2}\sigma^2 S^2 V_{SS} + r S V_S - r V = 0$ 及终值条件 $V\left(S, T\right) = \left(S - K\right)^+$，通过变量代换 $x = \ln\left(S / K\right),\; \tau = T - t$ 与指数变换将其化为标准热方程，再利用热核卷积恢复布莱克–斯科尔斯欧式看涨期权定价公式。
:::

::: solution {fold="closed"}
令 $v\left(x, \tau\right) = K^{-1} V\left(K\mathrm{e}^x, T - \tau\right)$、$D = \sigma^2 / 2$、$b = r - D$，再取 $v = \mathrm{e}^{Ax + B\tau} u$（其中 $A = -\frac{b}{2D},\; B = -r - \frac{b^2}{4D}$），方程即化为标准热方程 $u_\tau = D u_{xx}$。与热核卷积并反代换即恢复布莱克–斯科尔斯公式 $C = S_0\Phi\left(d_1\right) - K\mathrm{e}^{-rT}\Phi\left(d_2\right)$，其中 $d_1 = \frac{\ln\left(S_0 / K\right) + \left(r + \sigma^2 / 2\right)T}{\sigma\sqrt{T}}$、$d_2 = d_1 - \sigma\sqrt{T}$。
:::

::: exercise {#ex-ca-232 title="量子力学自由粒子高斯波包演化"}
设自由粒子初始归一化高斯波包为 $\psi\left(x, 0\right) = \left(2\pi a^2\right)^{-1 / 4}\mathrm{e}^{-x^2 / \left(4a^2\right)}\mathrm{e}^{\mathrm{i}p_0 x / \hbar}$。利用动量空间傅里叶变换求：

- (a) 初始动量波函数；
- (b) 任意时刻波函数 $\psi\left(x, t\right)$；
- (c) 位置与动量期望；
- (d) 位置与动量方差的演化；
- (e) 检验海森堡不确定性乘积何时取等号。
:::

::: solution {fold="closed"}
令 $q\left(t\right) = 1 + \frac{\mathrm{i}\hbar t}{2ma^2}$，则演化波函数为

$$
\psi\left(x, t\right) = \frac{\left(2\pi a^2\right)^{-1 / 4}}{\sqrt{q\left(t\right)}}\exp\left[-\frac{\left(x - p_0 t / m\right)^2}{4a^2 q\left(t\right)} + \frac{\mathrm{i}p_0 x}{\hbar} - \frac{\mathrm{i}p_0^2 t}{2m\hbar}\right].
$$ {numbered=false}

期望为 $\EE\left[x_t\right] = \frac{p_0}{m} t$、$\EE\left[p_t\right] = p_0$；方差为 $\left(\Delta x_t\right)^2 = a^2 + \frac{\hbar^2 t^2}{4m^2 a^2}$、$\left(\Delta p_t\right)^2 = \frac{\hbar^2}{4a^2}$，故 $\Delta x_t \Delta p_t = \frac{\hbar}{2}\sqrt{1 + \frac{\hbar^2 t^2}{4m^2 a^4}}$，仅在 $t = 0$ 时刻取等号。
:::

### 数值计算与综合实践

::: exercise {#ex-ca-233 title="复函数域着色可视化"}
编写域着色（Domain Coloring）数值可视化程序，以色相表示辐角、亮度表示模长，绘制 $z^3$、$1 / z$、$\mathrm{e}^z$、$\sin z$、$\frac{z^2 - 1}{z^2 + 1}$ 与 $\mathrm{e}^{1 / z}$ 的复平面图像，并观察零点、极点与本性奇点附近的色彩缠绕与亮度结构。
:::

::: solution {fold="closed"}
数值验证标准：$m$ 阶零点处亮度趋黑且色相逆时针缠绕 $m$ 周；$p$ 阶极点处亮度趋白且色相顺时针缠绕 $p$ 周；$\mathrm{e}^{1 / z}$ 在原点附近呈现无穷密集的色彩条带与明暗剧烈交替。
:::

::: exercise {#ex-ca-234 title="数值围道积分与留数验证"}
实现通用复曲线积分数值求积函数，分别采用复合梯形法与辛普森法计算 $\displaystyle \oint_{\left\lvert z \right\rvert = 2} \frac{\mathrm{e}^z}{z - 1} \dif z$ 与 $\displaystyle \oint_{\left\lvert z \right\rvert = 2} \frac{\mathrm{e}^z}{z^3} \dif z$，与留数定理精确值对比，并分析离散点数、围道半径及极点距离对数值误差的影响。
:::

::: solution {fold="closed"}
两围道积分精确解析值依次为 $2\pi\mathrm{i}\mathrm{e}$ 与 $\pi\mathrm{i}$。因被积函数沿圆周为光滑周期函数，复合梯形法呈现指数级（谱）收敛，但当极点靠近围道时所需采样点数显著增加。
:::

::: exercise {#ex-ca-235 title="手写基 2 Cooley–Tukey FFT 与性能评测"}
不调用库函数，独立实现朴素 DFT、递归基 $2$ Cooley–Tukey FFT 及对应 IDFT。对规模 $N = 16, 64, 256, 1024, 4096$ 测试相对数值误差并绘制运行时间曲线，验证 $O\left(N^2\right)$ 与 $O\left(N\log N\right)$ 的复杂度差异。
:::

::: solution {fold="closed"}
验证标准：双精度浮点下自实现 FFT 与标准库结果相对误差应小于 $10^{-10}$ 量级；拟合计时曲线可见朴素 DFT 呈 $N^2$ 增长，而 Cooley–Tukey FFT 呈 $N\log N$ 增长，在 $N = 4096$ 时加速比可达数百倍。
:::

::: exercise {#ex-ca-236 title="含噪多频信号频谱分析与混叠实验"}
构造信号 $x\left(t\right) = 2\sin\left(2\pi \cdot 10 t\right) + \sin\left(2\pi \cdot 30 t\right) + 0.5\cos\left(2\pi \cdot 60 t\right) + \varepsilon\left(t\right)$（采样频率 $200\ \mathrm{Hz}$、观测时间 $5\ \mathrm{s}$、点数 $1000$、高斯白噪声标准差 $0.3$）。实现 FFT 单边振幅谱、周期图 PSD、汉宁加窗与韦尔奇谱估计，并降低采样频率观察混叠现象。
:::

::: solution {fold="closed"}
验证标准：原始 DFT 频率格点间隔为 $200 / 1000 = 0.2\ \mathrm{Hz}$，频谱在 $10,\; 30,\; 60\ \mathrm{Hz}$ 处出现清晰峰值；汉宁加窗与韦尔奇分段平均可明显压低背景噪声方差；将采样率降至 $120\ \mathrm{Hz}$ 以下即可观测到 $60\ \mathrm{Hz}$ 分量向低频混叠。
:::

::: exercise {#ex-ca-237 title="二阶动态系统阶跃响应仿真"}
对系统 $y'' + 2\zeta\omega_n y' + \omega_n^2 y = \omega_n^2 H\left(t\right)$（取 $\omega_n = 5$，$\zeta = 0.1, 0.5, 1, 2$），分别通过解析拉普拉斯逆变换与数值常微分方程求解器计算阶跃响应，对比上升时间、超调量、稳态值、调节时间与数值误差。
:::

::: solution {fold="closed"}
验证标准：所有正阻尼比（$\zeta > 0$）系统的阶跃响应最终均收敛于稳态值 $1$；$\zeta = 0.1, 0.5$ 为欠阻尼出现超调，$\zeta = 1$ 为无超调最快收敛的临界阻尼，$\zeta = 2$ 为响应缓慢的过阻尼，且解析解与高精度 ODE 数值解吻合。
:::

::: exercise {#ex-ca-238 title="谱方法 FFT 求解周期热方程"}
在周期区间 $x \in \left[-\pi, \pi\right]$ 上求解 $u_t = \kappa u_{xx}$，初值 $u\left(x, 0\right) = \mathrm{e}^{-10x^2}$：

- (a) 用 FFT 将 PDE 化为各频域模态常微分方程；
- (b) 计算解析演化因子 $\mathrm{e}^{-\kappa k^2 t}$；
- (c) 由 IFFT 重构温度剖面；
- (d) 验证总热量守恒；
- (e) 与显式有限差分法对比精度、效率与稳定性时间步长限制。
:::

::: solution {fold="closed"}
验证标准：零频分量（总热量）严格守恒，第 $k$ 个傅里叶模态精确按 $\mathrm{e}^{-\kappa k^2 t}$ 指数衰减；谱方法在空间上具指数精度且频域时间演化无条件稳定，不受显式有限差分 $\Delta t \leq \frac{\left(\Delta x\right)^2}{2\kappa}$ 的步长约束。
:::

::: exercise {#ex-ca-239 title="STFT 与小波阈值去噪实验"}
构造兼具时变频率与局部瞬态冲击的含噪信号，分别对比 FFT、STFT、CWT、多层 DWT 以及小波硬阈值/软阈值去噪方案，利用均方误差 $\displaystyle \operatorname{MSE} = \frac{1}{N}\sum_{n=1}^{N} \left(x_n - \widehat{x}_n\right)^2$ 与信噪比 $\displaystyle \operatorname{SNR} = 10\log_{10}\frac{\sum_n x_n^2}{\sum_n \left(x_n - \widehat{x}_n\right)^2}$ 评估不同小波基、分解层数与阈值策略的去噪表现。
:::

::: solution {fold="closed"}
验证标准：相比全局 FFT，STFT 与 CWT 能清晰定位时变频率与瞬态冲击时刻；合理选取小波基（如 Daubechies 或 Symlet）与软阈值策略后，重构信号应实现更低 MSE、更高 SNR，同时避免硬阈值引入的局部振铃伪影。
:::

::: exercise {#ex-ca-240 title="欧式期权多方法数值定价项目"}
在几何布朗运动模型下取 $S_0 = 100,\; K \in \left[80, 120\right],\; r = 0.03,\; \sigma = 0.2,\; T = 1$，分别实现：

- (a) 布莱克–斯科尔斯解析公式；
- (b) 风险中性密度直接数值积分；
- (c) 特征函数傅里叶积分定价；
- (d) 卡尔–马丹 FFT 批量定价；
- (e) 蒙特卡洛模拟。

对比五种方法的精度、耗时、收敛阶，并研究截断范围、FFT 网格间距与阻尼参数 $\alpha$ 对数值稳定性的影响。
:::

::: solution {fold="closed"}
验证标准：当执行价 $K = 100$ 时，布莱克–斯科尔斯基准价格约为 $9.4134$；密度积分、特征函数积分与卡尔–马丹 FFT 应在各自截断与网格误差内迅速收敛至该基准，而蒙特卡洛方法误差按 $O\left(M^{-1 / 2}\right)$ 收敛。
:::
