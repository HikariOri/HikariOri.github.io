---
id: ch-num-complex
title: 复数与平面上的乘法
---

# 复数与平面上的乘法

在实数轴上，乘以 $-1$ 会把每个点送到它关于原点的对称点。能不能把这次变换拆成两次完全相同的乘法？若乘数是实数 $x$，就要求 $x^2=-1$，这与实数平方非负矛盾。

在平面中却有一个办法。绕原点逆时针旋转两次直角，效果恰好是绕原点旋转半圈。我们把这个操作写成实数对的运算。

## 复数的运算与虚数单位 {#sec-num-complex-pairs}

::: definition {#def-num-complex title="复数的有序对构造"}
取 $\CC=\RR\times\RR$，两个有序对相等当且仅当对应分量分别相等。对实数 $a,b,c,d$，规定

$$
\begin{aligned}
\left(a,b\right)+\left(c,d\right)
&=\left(a+c,b+d\right),\\
\left(a,b\right)\left(c,d\right)
&=\left(ac-bd,ad+bc\right).
\end{aligned}
$$ {#eq-num-complex-pairs}
:::

这里的负号从哪里来？设想乘以 $\left(1,0\right)$ 让平面上的点保持原位，乘以 $\left(0,1\right)$ 将点 $\left(c,d\right)$ 送到 $\left(-d,c\right)$。固定右因子 $(c,d)$，要求乘积关于左因子是实线性的。将 $(a,b)$ 分解成 $a(1,0)+b(0,1)$，就必须有

$$
\begin{aligned}
(a,b)(c,d)&=a(c,d)+b(-d,c)\\
&=(ac-bd,ad+bc).
\end{aligned}
$$ {numbered=false}

第一分量中的负号来自逆时针旋转直角后，原来的纵坐标 $d$ 变成了横坐标 $-d$。

::: example {#ex-num-imaginary-unit title="虚数单位的有序对表示"}
令 $\mathrm i=\left(0,1\right)$，按定义计算

$$
\mathrm i^2
=\left(0\cdot0-1\cdot1,\ 0\cdot1+1\cdot0\right)
=\left(-1,0\right).
$$ {numbered=false}

实数通过 $a\mapsto\left(a,0\right)$ 嵌入。两实数对相加和相乘分别得到 $\left(a+c,0\right)$ 和 $\left(ac,0\right)$，所以可以把 $\left(-1,0\right)$ 记为 $-1$。这样便从实数运算得到了 $\mathrm i^2=-1$。
:::

由 $\left(a,b\right)=\left(a,0\right)+\left(b,0\right)\mathrm i$，每个复数唯一写成 $z=a+b\mathrm i$。其实部为 $a$，虚部为实数 $b$。

## 复数乘法的结合律 {#sec-num-complex-assoc}

直接展开三个因子会出现很多项。把有序对对应到二阶实矩阵，便能看出这些项怎样组合。尚未学过矩阵乘法时，可以先读下一节的除法，再回来看这个证明。

::: proposition {#prop-num-complex-matrix title="复数乘法的矩阵表示"}
令

$$
M\left(a+b\mathrm i\right)=
\begin{bmatrix}a&-b\\b&a\end{bmatrix}.
$$ {numbered=false}

则 $M$ 是单射，且保持加法和乘法。
:::

::: proof
矩阵第一列恰好记录 $a,b$，所以可以还原原数。矩阵逐项相加就得到和的表示。乘法按行列计算：

$$
\begin{aligned}
M\left(z\right)M\left(w\right)
&=\begin{bmatrix}a&-b\\b&a\end{bmatrix}
  \begin{bmatrix}c&-d\\d&c\end{bmatrix}\\
&=\begin{bmatrix}ac-bd&-ad-bc\\ad+bc&ac-bd\end{bmatrix}\\
&=M\left(zw\right).
\end{aligned}
$$ {numbered=false}

这里 $z=a+b\mathrm i$、$w=c+d\mathrm i$。对任意 $u\in\CC$，利用刚验证的乘法公式和矩阵乘法结合律，有

$$
\begin{aligned}
M((zw)u)&=(M(z)M(w))M(u)\\
&=M(z)(M(w)M(u))\\
&=M(z(wu)).
\end{aligned}
$$ {numbered=false}

由 $M$ 的单射性得到 $(zw)u=z(wu)$。同理，将 $M(z(w+u))$ 展开为 $M(z)M(w)+M(z)M(u)=M(zw+zu)$，就得到分配律。交换律则由 @ref(eq-num-complex-pairs) 直接交换两对分量得到。
:::

::: example {#ex-num-quarter-turn title="连续旋转四次"}
左乘 $\mathrm i$ 的矩阵第一行为 $0,-1$，第二行为 $1,0$。从点 $\left(2,1\right)$ 出发，连续作用四次，

$$
\begin{aligned}
\left(2,1\right)&\mapsto\left(-1,2\right)\mapsto\left(-2,-1\right)\\
&\mapsto\left(1,-2\right)\mapsto\left(2,1\right).
\end{aligned}
$$ {numbered=false}

第二次的结果恰是原向量的相反向量，第四次回到原位。这也给出 $\mathrm i^4=1$ 的几何解释。
:::

![从点 (2,1) 开始，连续四次逆时针旋转直角，回到起点](../assets/figures/num-quarter-turn.svg) {#fig-num-quarter-turn caption="每乘一次虚数单位，就沿圆弧逆时针转过 90°。转两次到达关于原点对称的位置，转四次回到原位。"}

## 共轭、模与除法 {#sec-num-complex-norm}

::: definition {#def-num-complex-norm title="共轭与模"}
若 $z=a+b\mathrm i$，定义共轭 $\overline z=a-b\mathrm i$，模 $\left\lvert z\right\rvert=\sqrt{a^2+b^2}$。几何上，共轭对应关于实轴的反射，模是点到原点的距离。
:::

![复平面上点 (3,4) 与点 (3,−4) 关于实轴对称，到原点的距离都为 5](../assets/figures/num-conjugate.svg) {#fig-num-conjugate caption="两点的实部都是 3，虚部分别为 4 和 −4。两条斜边等长，所以共轭不改变模。"}

取图中的 $z=3+4\mathrm{i}$。勾股定理给出 $\left|z\right|=5$，而 $z\overline z=\left(3+4\mathrm{i}\right)\left(3-4\mathrm{i}\right)=25$。要让乘积变成 $1$，只需把共轭再除以 $25$。

::: proposition {#prop-num-complex-inverse title="每个非零复数都有乘法逆元"}
若 $z\ne0$，则

$$
z^{-1}=\frac{\overline z}{\left\lvert z\right\rvert^2}.
$$ {#eq-num-complex-inverse}
:::

::: proof
按定义，$z\overline z=a^2+b^2$。当 $z\ne0$ 时至少有一个分量非零，所以 $a^2+b^2>0$。将共轭的两个实分量分别除以这个正数，再与 $z$ 相乘，得到 $1$。
:::

::: example {#ex-num-complex-divide title="除法后用乘法核对"}
计算 $\left(3+4\mathrm i\right)/\left(1-2\mathrm i\right)$。分母的共轭是 $1+2\mathrm i$，模的平方是 $5$。

$$
\begin{aligned}
\frac{3+4\mathrm i}{1-2\mathrm i}
&=\frac{\left(3+4\mathrm i\right)\left(1+2\mathrm i\right)}{5}\\
&=\frac{-5+10\mathrm i}{5}=-1+2\mathrm i.
\end{aligned}
$$ {numbered=false}

验算得到 $\left(-1+2\mathrm i\right)\left(1-2\mathrm i\right)=3+4\mathrm i$。
:::

## 实数域的嵌入与复数域的性质 {#sec-num-complex-order}

自然数进入整数后可以做任意减法，有理数允许除以非零数，实数补上了确界。复数保留实数的域运算，却无法保留与这些运算相容的全序。

::: example {#ex-num-order-impossible title="复数域的不可序性"}
在有序域中，每个非零数的平方都为正。若该数为负，先取相反数再平方，结果相同。于是 $1=1^2>0$，同时 $-1=\mathrm i^2>0$，相加会得到 $0>0$，矛盾。

可以先比较实部再比较虚部，给平面上的点排出字典序。不过这种顺序与有序域的乘法要求不相容。
:::

构造 $\mathrm i$ 只解决了一个二次方程。更强的**代数基本定理**（fundamental theorem of algebra）断言，每个非常数复系数多项式在 $\CC$ 中都有根。反复提出一次因子便能完全分解，这个性质称为代数闭性。单凭 $\mathrm i^2=-1$ 还推不出一般情形，本章只说明它与构造的区别。

::: exercise {#ex-num-complex-square title="负一的复平方根"}
直接比较实部与虚部，求出所有满足 $z^2=-1$ 的复数。
:::

::: solution {fold="closed"}
设 $z=a+b\mathrm i$。由 $a^2-b^2=-1$ 和 $2ab=0$ 可知 $a,b$ 至少有一个为零。若 $b=0$，则 $a^2=-1$ 在实数中无解。故 $a=0$，于是 $b^2=1$，得到 $z=\pm\mathrm i$。两者代回均成立。
:::
