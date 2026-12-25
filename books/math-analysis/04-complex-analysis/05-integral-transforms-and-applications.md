---
id: ch-ca-transforms
title: "傅里叶变换、拉普拉斯变换、Z 变换与积分变换应用"
---

# 傅里叶变换、拉普拉斯变换、Z 变换与积分变换应用

积分变换（Integral Transform）的一般形式可写作积分算子

$$
F\left(s\right) = \mathcal{T}\left\{f\right\}\left(s\right) \coloneqq \int_a^b K\left(s, t\right) f\left(t\right) \dif t,
$$ {#eq-ca-integral-transform-general}

其中 $f\left(t\right)$ 为原函数，$F\left(s\right)$ 为像函数，$K\left(s, t\right)$ 为决定变换类型的积分核（Integral Kernel）[@stein-shakarchi-fourier]。从泛函分析与线性代数视角来看，积分变换实质上是在无限维函数空间中施行基底变换，从而将常微分算子、偏微分算子与卷积算子对角化为简单的代数乘法算子。研究任何一种积分变换，通常围绕存在性（积分收敛）、收敛域（ROC）、唯一性与可逆性（反演公式）、线性性、卷积性质及能量守恒等核心属性展开。本章统一采用角频率傅里叶变换约定、单边与双边拉普拉斯变换以及双边与单边 $Z$ 变换，系统构建连续与离散积分变换及其工程与跨学科应用体系。

## 傅里叶级数、傅里叶变换与广义函数 {#sec-ca-fourier}

### 傅里叶级数、正交性与吉布斯现象

设 $f\left(t\right)$ 是周期为 $T > 0$ 的函数，记基频 $f_0 \coloneqq 1 / T$、基角频率 $\omega_0 \coloneqq 2\pi / T$。在经典狄利克雷条件（周期内绝对可积、仅有有限个第一类间断点与有限个极值点）下，函数可展开为三角形式或复指数形式的傅里叶级数（参见微积分篇 @ref(def-calc-fourier-series)）[@stein-shakarchi-fourier]：

$$
\begin{aligned}
f\left(t\right) &\sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl[a_n \cos\left(n\omega_0 t\right) + b_n \sin\left(n\omega_0 t\right)\bigr] \\
  &= \sum_{n=-\infty}^{\infty} c_n \mathrm{e}^{\mathrm{i}n\omega_0 t},
\end{aligned}
$$ {#eq-ca-fourier-series}

其中三角傅里叶系数与复傅里叶系数分别由内积投影给出：

$$
\begin{aligned}
a_n &= \frac{2}{T}\int_{-T/2}^{T/2} f\left(t\right)\cos\left(n\omega_0 t\right)\dif t, \\
b_n &= \frac{2}{T}\int_{-T/2}^{T/2} f\left(t\right)\sin\left(n\omega_0 t\right)\dif t, \\
c_n &= \frac{1}{T}\int_{-T/2}^{T/2} f\left(t\right)\mathrm{e}^{-\mathrm{i}n\omega_0 t}\dif t.
\end{aligned}
$$ {#eq-ca-fourier-coeffs}

对于实值函数，有共轭对称性 $c_{-n} = \overline{c_n}$ 且对 $n > 0$ 有 $c_n = \left(a_n - \mathrm{i}b_n\right) / 2$；常数项 $a_0 / 2 = c_0$ 表示直流分量（周期平均值）。上述系数公式之所以成立，源于复指数函数族在 $L^2\left(-T/2, T/2\right)$ 上的标准正交性：

$$
\frac{1}{T}\int_{-T/2}^{T/2} \mathrm{e}^{\mathrm{i}n\omega_0 t}\mathrm{e}^{-\mathrm{i}m\omega_0 t} \dif t = \delta_{nm}.
$$ {numbered=false}

在狄利克雷条件下，傅里叶级数在 $f$ 的连续点处逐点收敛于 $f\left(t\right)$，而在跳跃间断点处收敛于左右极限的算术平均值 $\frac{1}{2}\bigl[f\left(t^-\right) + f\left(t^+\right)\bigr]$。对于平方可积函数 $f \in L^2\left(-T/2, T/2\right)$，傅里叶级数均方收敛于 $f$，并满足帕塞瓦尔恒等式（@ref(thm-calc-parseval)）：

$$
\begin{aligned}
\frac{1}{T}\int_{-T/2}^{T/2} \left\lvert f\left(t\right) \right\rvert^2 \dif t &= \sum_{n=-\infty}^{\infty} \left\lvert c_n \right\rvert^2 \\
  &= \frac{a_0^2}{4} + \frac{1}{2}\sum_{n=1}^{\infty} \left(a_n^2 + b_n^2\right),
\end{aligned}
$$ {#eq-ca-parseval-series}

表明信号在时域的平均功率等于各次谐波频率分量功率之和。

值得注意的现象出现在跳跃间断点附近。以 $2\pi$-周期方波 $f\left(t\right) = \sgn\left(\sin t\right)$ 为例，其傅里叶级数为

$$
f\left(t\right) \sim \frac{4}{\pi}\left(\sin t + \frac{\sin 3t}{3} + \frac{\sin 5t}{5} + \dots\right).
$$ {numbered=false}

当截断项数 $N \to \infty$ 时，部分和在间断点附近的振荡宽度不断收窄，但最大过冲幅度并不趋于零，而是恒趋近于跳跃总高度的约 $8.949\%$（由正弦积分 $\displaystyle \frac{1}{\pi}\int_0^\pi \frac{\sin u}{u} \dif u - \frac{1}{2} \approx 0.08949$ 给出），这一非一致收敛特征称为吉布斯现象（Gibbs Phenomenon）。

### 傅里叶变换、基本性质与 Plancherel 定理

令周期 $T \to \infty$，离散谱线 $n\omega_0$ 演化为连续角频率变量 $\omega = 2\pi\nu$，傅里叶级数过渡为适用于非周期函数的傅里叶变换（初等定义亦见 @ref(def-calc-fourier-transform)）。

::: definition {#def-ca-fourier-transform title="傅里叶变换与逆变换"}
在角频率约定下，函数 $f \colon \RR \to \CC$ 的傅里叶变换（Fourier Transform）与逆变换（Inverse Fourier Transform）分别定义为

$$
\begin{aligned}
F\left(\omega\right) &= \mathcal{F}\left\{f\right\}\left(\omega\right) \coloneqq \int_{-\infty}^{\infty} f\left(t\right)\mathrm{e}^{-\mathrm{i}\omega t} \dif t, \\
f\left(t\right) &= \mathcal{F}^{-1}\left\{F\right\}\left(t\right) \coloneqq \frac{1}{2\pi}\int_{-\infty}^{\infty} F\left(\omega\right)\mathrm{e}^{\mathrm{i}\omega t} \dif\omega,
\end{aligned}
$$ {#eq-ca-fourier-transform}

  在适当的函数空间或广义函数意义下成立（常简记为 $f\left(t\right) \longleftrightarrow F\left(\omega\right)$ 或 $\widehat{f}\left(\omega\right)$）。
:::

当 $f \in L^1\left(\RR\right)$（即 $\displaystyle \int_{-\infty}^{\infty} \left\lvert f\left(t\right) \right\rvert \dif t < \infty$）时，傅里叶变换 $F\left(\omega\right)$ 处处存在、连续且有界，并满足黎曼–勒贝格引理（Riemann–Lebesgue Lemma）：$\displaystyle \lim_{\left\lvert \omega \right\rvert \to \infty} F\left(\omega\right) = 0$。进一步，傅里叶变换可连续延拓到平方可积空间 $L^2\left(\RR\right)$，成为经 $\left(2\pi\right)^{-1/2}$ 归一化后的酉算子，满足普朗歇雷尔定理（Plancherel's Theorem）：

$$
\begin{aligned}
\int_{-\infty}^{\infty} \left\lvert f\left(t\right) \right\rvert^2 \dif t &= \frac{1}{2\pi}\int_{-\infty}^{\infty} \left\lvert F\left(\omega\right) \right\rvert^2 \dif\omega, \\
\int_{-\infty}^{\infty} f\left(t\right)\overline{g\left(t\right)} \dif t &= \frac{1}{2\pi}\int_{-\infty}^{\infty} F\left(\omega\right)\overline{G\left(\omega\right)} \dif\omega.
\end{aligned}
$$ {#eq-ca-plancherel}

@ref(tab-ca-ft-props) 与@ref(tab-ca-ft-pairs) 汇总了傅里叶变换的核心运算性质与常用变换对（其中 $\operatorname{sinc}\left(x\right) \coloneqq \frac{\sin x}{x}$，$H\left(t\right)$ 为亥维赛单位阶跃函数，$\delta\left(t\right)$ 为狄拉克 $\delta$ 广义函数）。

::: table {#tab-ca-ft-props caption="傅里叶变换的基本运算性质（设 $f \\longleftrightarrow F$，$g \\longleftrightarrow G$）"}
| **性质名称** | **时域表达式** | **频域表达式** |
| --- | --- | --- |
| 线性性 | $a f\left(t\right) + b g\left(t\right)$ | $a F\left(\omega\right) + b G\left(\omega\right)$ |
| 时移性 | $f\left(t - t_0\right)$ | $\mathrm{e}^{-\mathrm{i}\omega t_0} F\left(\omega\right)$ |
| 频移性 | $\mathrm{e}^{\mathrm{i}\omega_0 t} f\left(t\right)$ | $F\left(\omega - \omega_0\right)$ |
| 尺度变换（$a \neq 0$） | $f\left(at\right)$ | $\dfrac{1}{\left\lvert a \right\rvert} F\left(\dfrac{\omega}{a}\right)$ |
| 时间反转与共轭 | $f\left(-t\right)$；$\overline{f\left(t\right)}$ | $F\left(-\omega\right)$；$\overline{F\left(-\omega\right)}$ |
| 对偶性 | $F\left(t\right)$ | $2\pi f\left(-\omega\right)$ |
| 时域微分 | $f^{\left(n\right)}\left(t\right)$ | $\left(\mathrm{i}\omega\right)^n F\left(\omega\right)$ |
| 频域微分 | $t^n f\left(t\right)$ | $\mathrm{i}^n F^{\left(n\right)}\left(\omega\right)$ |
| 时域卷积 | $\left(f * g\right)\left(t\right)$ | $F\left(\omega\right) G\left(\omega\right)$ |
| 时域乘积 | $f\left(t\right) g\left(t\right)$ | $\dfrac{1}{2\pi}\left(F * G\right)\left(\omega\right)$ |
:::

::: table {#tab-ca-ft-pairs caption="常见傅里叶变换对（角频率约定，含广义函数意义下的变换）"}
| **原函数 $f\left(t\right)$** | **傅里叶变换 $F\left(\omega\right)$** |
| --- | --- |
| $\delta\left(t\right)$；$\delta\left(t - t_0\right)$ | $1$；$\mathrm{e}^{-\mathrm{i}\omega t_0}$ |
| $1$；$\mathrm{e}^{\mathrm{i}\omega_0 t}$ | $2\pi\delta\left(\omega\right)$；$2\pi\delta\left(\omega - \omega_0\right)$ |
| $\cos\left(\omega_0 t\right)$；$\sin\left(\omega_0 t\right)$ | $\pi\bigl[\delta\left(\omega - \omega_0\right) + \delta\left(\omega + \omega_0\right)\bigr]$；$\dfrac{\pi}{\mathrm{i}}\bigl[\delta\left(\omega - \omega_0\right) - \delta\left(\omega + \omega_0\right)\bigr]$ |
| $\mathrm{e}^{-at^2}$（$a > 0$） | $\sqrt{\dfrac{\pi}{a}}\,\mathrm{e}^{-\omega^2 / \left(4a\right)}$ |
| $\mathrm{e}^{-a\left\lvert t \right\rvert}$（$a > 0$） | $\dfrac{2a}{a^2 + \omega^2}$ |
| $\mathrm{e}^{-at} H\left(t\right)$（$a > 0$） | $\dfrac{1}{a + \mathrm{i}\omega}$ |
| $\dfrac{1}{t^2 + a^2}$（$a > 0$） | $\dfrac{\pi}{a}\mathrm{e}^{-a\left\lvert \omega \right\rvert}$ |
| $\mathbf{1}_{\{\left\lvert t \right\rvert < T / 2\}}\left(t\right)$ | $T\operatorname{sinc}\left(\dfrac{\omega T}{2}\right)$ |
| $H\left(t\right)$ | $\pi\delta\left(\omega\right) + \operatorname{PV}\dfrac{1}{\mathrm{i}\omega}$ |
:::

将复值频谱写作极坐标形式 $F\left(\omega\right) = \left\lvert F\left(\omega\right) \right\rvert\mathrm{e}^{\mathrm{i}\phi\left(\omega\right)}$，分别称 $\left\lvert F\left(\omega\right) \right\rvert$ 为振幅谱、$\phi\left(\omega\right) = \arg F\left(\omega\right)$ 为相位谱、$\left\lvert F\left(\omega\right) \right\rvert^2$ 为有限能量信号的能量谱密度。高斯函数 $\mathrm{e}^{-t^2 / \left(2\sigma^2\right)} \longleftrightarrow \sqrt{2\pi}\sigma\,\mathrm{e}^{-\sigma^2 \omega^2 / 2}$ 在傅里叶变换下保持高斯形态，且时域宽度 $\sigma$ 与频域宽度 $1 / \sigma$ 呈倒数制约关系。一般地，对单位 $L^2$-范数信号（$\left\lVert f \right\rVert_2 = 1$），其时域标准差 $\sigma_t$ 与角频率标准差 $\sigma_\omega$ 恒满足傅里叶不确定性原理（Fourier Uncertainty Principle）：

$$
\sigma_t \sigma_\omega \geq \frac{1}{2},
$$ {#eq-ca-uncertainty}

且仅当 $f$ 为高斯函数族时取等号；量子力学中的海森堡不确定性关系 $\Delta x \Delta p \geq \hbar / 2$ 正是@ref(eq-ca-uncertainty)经德布罗意关系 $p = \hbar k$ 翻译后的物理体现。

对于 $n$ 维空间函数 $f \colon \RR^n \to \CC$，多维傅里叶变换定义为

$$
\widehat{f}\left(\boldsymbol{\xi}\right) = \int_{\RR^n} f\left(\mathbf{x}\right)\mathrm{e}^{-\mathrm{i}\boldsymbol{\xi} \cdot \mathbf{x}} \dif\mathbf{x},
$$ {#eq-ca-multidim-ft}

它将梯度算子与拉普拉斯算子分别化为代数乘法 $\mathcal{F}\left\{\nabla f\right\} = \mathrm{i}\boldsymbol{\xi}\widehat{f}$ 与 $\mathcal{F}\left\{\Delta f\right\} = -\left\lVert \boldsymbol{\xi} \right\rVert^2 \widehat{f}$，是求解热传导方程、波动方程与二维图像处理频域滤波的基石。

### 卷积、相关、Wiener–Khinchin 定理与广义函数

两个函数 $f, g$ 的连续卷积（Convolution）定义为

$$
\left(f * g\right)\left(t\right) \coloneqq \int_{-\infty}^{\infty} f\left(\tau\right) g\left(t - \tau\right) \dif\tau.
$$ {#eq-ca-convolution}

卷积满足交换律、结合律与分配律，其核心定理——卷积定理（Convolution Theorem）——断言在 $f, g \in L^1\left(\RR\right)$ 条件下有 $\mathcal{F}\left\{f * g\right\} = F\left(\omega\right)G\left(\omega\right)$，即“时域卷积对应频域乘法，时域乘法对应频域卷积（含 $1 / \left(2\pi\right)$ 因子）”。在概率论中，两独立随机变量之和的概率密度是二者密度的卷积，从而其特征函数等于各自特征函数的乘积。

与卷积密切相关的是度量信号相似度的互相关（Cross-correlation）$\displaystyle R_{xy}\left(\tau\right) \coloneqq \int_{-\infty}^{\infty} \overline{x\left(t\right)} y\left(t + \tau\right) \dif t$（满足 $\mathcal{F}\left\{R_{xy}\right\}\left(\omega\right) = \overline{X\left(\omega\right)} Y\left(\omega\right)$）与自相关（Autocorrelation）$R_{xx}\left(\tau\right)$。对于宽平稳随机过程 $\left\{X_t\right\}$，其自相关函数为 $R_X\left(\tau\right) \coloneqq \EE\bigl[\overline{X_t} X_{t+\tau}\bigr]$，而维纳–辛钦定理（Wiener–Khinchin Theorem）指出，功率谱密度（Power Spectral Density）$S_X\left(\omega\right)$ 与自相关函数构成傅里叶变换对：

$$
\begin{aligned}
S_X\left(\omega\right) &= \int_{-\infty}^{\infty} R_X\left(\tau\right)\mathrm{e}^{-\mathrm{i}\omega\tau} \dif\tau, \\
R_X\left(\tau\right) &= \frac{1}{2\pi}\int_{-\infty}^{\infty} S_X\left(\omega\right)\mathrm{e}^{\mathrm{i}\omega\tau} \dif\omega.
\end{aligned}
$$ {#eq-ca-wiener-khinchin}

为了严格处理点源、冲激信号以及常数或纯正弦波的傅里叶变换，需要引入施瓦茨空间（Schwartz Space）$\mathcal{S}\left(\RR\right)$——由无穷次可微且自身及各阶导数均快于任意多项式倒数衰减的速降函数构成——及其连续线性泛函对偶空间，即缓增广义函数空间（Tempered Distributions）$\mathcal{S}'\left(\RR\right)$[@stein-shakarchi-fourier]。其中最基本的两个广义函数是：

1. 狄拉克 $\delta$ 广义函数：由抽样性质 $\displaystyle \langle \delta_{t_0}, \varphi \rangle = \int_{-\infty}^{\infty} \varphi\left(t\right)\delta\left(t - t_0\right) \dif t = \varphi\left(t_0\right)$ 定义，满足卷积单位元性 $f * \delta = f$、尺度变换 $\delta\left(at\right) = \left\lvert a \right\rvert^{-1}\delta\left(t\right)$、分布导数 $\displaystyle \int \varphi\left(t\right)\delta'\left(t - t_0\right) \dif t = -\varphi'\left(t_0\right)$ 以及 $\mathcal{F}\left\{\delta\right\} = 1$；它可作为单位面积高斯核族 $\delta_\varepsilon\left(t\right) = \left(\sqrt{2\pi}\varepsilon\right)^{-1}\mathrm{e}^{-t^2 / \left(2\varepsilon^2\right)}$ 在 $\varepsilon \to 0^+$ 时的分布极限获得。
2. 亥维赛单位阶跃函数（Heaviside Step Function）：当 $t > 0$ 时 $H\left(t\right) = 1$、当 $t < 0$ 时 $H\left(t\right) = 0$，其广义导数恰好满足 $H'\left(t\right) = \delta\left(t\right)$。

## 拉普拉斯变换与线性系统分析 {#sec-ca-laplace}

### 单边与双边拉普拉斯变换及收敛域

许多工程与物理信号（例如阶跃信号、斜坡信号或指数增长模态）并不绝对可积，无法直接应用经典傅里叶变换。通过引入实指数衰减因子 $\mathrm{e}^{-\sigma t}$ 构成复频率 $s = \sigma + \mathrm{i}\omega \in \CC$，便得到拉普拉斯变换（Laplace Transform）。

::: definition {#def-ca-laplace title="单边与双边拉普拉斯变换"}
对定义在 $\left[0, \infty\right)$ 上的函数 $f\left(t\right)$，其单边拉普拉斯变换（Unilateral Laplace Transform）定义为

$$
F\left(s\right) = \mathcal{L}\left\{f\right\}\left(s\right) \coloneqq \int_0^\infty f\left(t\right)\mathrm{e}^{-st} \dif t, \qquad s = \sigma + \mathrm{i}\omega \in \CC.
$$ {#eq-ca-laplace-uni}

  若积分区间延展至整条实轴 $\left(-\infty, \infty\right)$，则称为双边拉普拉斯变换（Bilateral Laplace Transform）$\displaystyle F_B\left(s\right) = \int_{-\infty}^{\infty} f\left(t\right)\mathrm{e}^{-st} \dif t$。使积分绝对收敛的全部复数 $s$ 构成的集合称为收敛域（Region of Convergence, ROC）。
:::

若 $f\left(t\right)$ 在 $\left[0, \infty\right)$ 上分段连续且具有指数阶 $\left\lvert f\left(t\right) \right\rvert \leq M\mathrm{e}^{c t}$，则单边拉普拉斯变换在右半平面 $\operatorname{Re} s > c$ 内绝对收敛且关于复变量 $s$ 解析。然而对双边拉普拉斯变换而言，收敛域是一个垂直带形（或左/右半平面），且必须与代数表达式一并指明才能唯一确定原函数：例如同一个有理函数 $F\left(s\right) = \frac{1}{s - a}$ 当收敛域为右半平面 $\operatorname{Re} s > a$ 时对应右因果信号 $\mathrm{e}^{at} H\left(t\right)$，而当收敛域为左半平面 $\operatorname{Re} s < a$ 时则对应反因果信号 $-\mathrm{e}^{at} H\left(-t\right)$。@ref(fig-ca-roc-comparison) 直观对比了 $s$-平面与下一节 $z$-平面中的典型收敛域几何结构。

![拉普拉斯变换右半平面收敛域与双边 Z 变换圆环收敛域的几何对照](../assets/figures/fig-ca-roc-comparison.svg) {#fig-ca-roc-comparison caption="拉普拉斯变换右半平面收敛域与双边 Z 变换圆环收敛域的几何对照"}

### 核心性质、常用变换表与布罗姆维奇反演

单边拉普拉斯变换将初值问题中的导数与因果卷积自然吸收为代数项，其主要性质包括：

1. 时域微分（自动纳入初始条件）：

$$
\mathcal{L}\left\{f'\right\}\left(s\right) = s F\left(s\right) - f\left(0^-\right), \qquad \mathcal{L}\left\{f^{\left(n\right)}\right\}\left(s\right) = s^n F\left(s\right) - \sum_{k=0}^{n-1} s^{n-1-k} f^{\left(k\right)}\left(0^-\right).
$$ {#eq-ca-laplace-diff}

2. 指数频移与时间延迟：$\mathcal{L}\left\{\mathrm{e}^{at} f\left(t\right)\right\}\left(s\right) = F\left(s - a\right)$；对 $t_0 > 0$ 有 $\mathcal{L}\left\{f\left(t - t_0\right) H\left(t - t_0\right)\right\}\left(s\right) = \mathrm{e}^{-st_0} F\left(s\right)$。

3. 像域微分与因果卷积：$\mathcal{L}\left\{t^n f\left(t\right)\right\}\left(s\right) = \left(-1\right)^n F^{\left(n\right)}\left(s\right)$；对因果卷积 $\displaystyle \left(f * g\right)\left(t\right) = \int_0^t f\left(\tau\right) g\left(t - \tau\right) \dif\tau$ 有 $\mathcal{L}\left\{f * g\right\}\left(s\right) = F\left(s\right) G\left(s\right)$。

4. 周期函数变换：若 $f\left(t + T\right) = f\left(t\right)$（$t \geq 0$），则 $\displaystyle \mathcal{L}\left\{f\right\}\left(s\right) = \frac{1}{1 - \mathrm{e}^{-sT}} \int_0^T f\left(t\right)\mathrm{e}^{-st} \dif t$。

5. 初值定理与终值定理：若 $f$ 不含原点处冲激且相关极限存在，则初值定理给出 $\displaystyle f\left(0^+\right) = \lim_{\operatorname{Re} s \to \infty} s F\left(s\right)$；若 $s F\left(s\right)$ 的全部极点均严格位于左半平面 $\operatorname{Re} s < 0$（确保 $\displaystyle \lim_{t \to \infty} f\left(t\right)$ 存在），则终值定理给出 $\displaystyle \lim_{t \to \infty} f\left(t\right) = \lim_{s \to 0} s F\left(s\right)$。必须警惕：若 $s F\left(s\right)$ 在虚轴或右半平面存在极点（如 $F\left(s\right) = 1 / \left(s^2 + 1\right)$ 对应 $\sin t$），即使 $\displaystyle \lim_{s \to 0} s F\left(s\right)$ 存在，终值定理亦不成立。

@ref(tab-ca-laplace-pairs) 列出了最常用的单边拉普拉斯变换对。

::: table {#tab-ca-laplace-pairs caption="常见单边拉普拉斯变换对及收敛域"}
| **原函数 $f\left(t\right)$（$t \geq 0$）** | **像函数 $F\left(s\right)$** | **收敛域（ROC）** |
| --- | --- | --- |
| $\delta\left(t\right)$；$\delta\left(t - t_0\right)$（$t_0 > 0$） | $1$；$\mathrm{e}^{-st_0}$ | $\CC$ |
| $H\left(t\right)$（常数 $1$）；$H\left(t - t_0\right)$ | $\dfrac{1}{s}$；$\dfrac{\mathrm{e}^{-st_0}}{s}$ | $\operatorname{Re} s > 0$ |
| $t^\alpha$（$\alpha > -1$）；$t^n$（$n \in \NN$） | $\dfrac{\Gamma\left(\alpha + 1\right)}{s^{\alpha + 1}}$；$\dfrac{n!}{s^{n + 1}}$ | $\operatorname{Re} s > 0$ |
| $\mathrm{e}^{at}$；$t^n \mathrm{e}^{at}$ | $\dfrac{1}{s - a}$；$\dfrac{n!}{\left(s - a\right)^{n + 1}}$ | $\operatorname{Re} s > \operatorname{Re} a$ |
| $\sin\left(\omega t\right)$；$\cos\left(\omega t\right)$ | $\dfrac{\omega}{s^2 + \omega^2}$；$\dfrac{s}{s^2 + \omega^2}$ | $\operatorname{Re} s > 0$ |
| $\sinh\left(at\right)$；$\cosh\left(at\right)$ | $\dfrac{a}{s^2 - a^2}$；$\dfrac{s}{s^2 - a^2}$ | $\operatorname{Re} s > \left\lvert \operatorname{Re} a \right\rvert$ |
| $\mathrm{e}^{-at}\sin\left(\omega t\right)$；$\mathrm{e}^{-at}\cos\left(\omega t\right)$ | $\dfrac{\omega}{\left(s + a\right)^2 + \omega^2}$；$\dfrac{s + a}{\left(s + a\right)^2 + \omega^2}$ | $\operatorname{Re} s > -a$ |
:::

除部分分式分解与卷积查表外，拉普拉斯变换的普适反演由复平面上的布罗姆维奇积分（Bromwich Integral）给出：

$$
f\left(t\right) = \frac{1}{2\pi\mathrm{i}} \lim_{T \to \infty} \int_{\gamma - \mathrm{i}T}^{\gamma + \mathrm{i}T} F\left(s\right)\mathrm{e}^{st} \dif s,
$$ {#eq-ca-bromwich}

其中垂直积分线 $\operatorname{Re} s = \gamma$ 位于 $F\left(s\right)$ 收敛域内部（即所有奇点均在其左侧）。当 $t > 0$ 且 $F\left(s\right)$ 在左半平面大圆弧上满足衰减条件时，可在左侧闭合布罗姆维奇围道并由留数定理直接求得 $\displaystyle f\left(t\right) = \sum_k \Res\left(F\left(s\right)\mathrm{e}^{st}, s_k\right)$；若 $F\left(s\right)$ 含分支点（如 $s^{-1/2}$），则需结合绕负实轴支割线的汉克尔围道求值。

### 微分方程、传递函数与线性时不变系统稳定性

借助微分性质 @ref(eq-ca-laplace-diff)，常系数线性常微分方程初值问题以及卷积型沃尔泰拉（Volterra）积分方程 $\displaystyle y\left(t\right) = g\left(t\right) + \int_0^t K\left(t - \tau\right) y\left(\tau\right) \dif\tau$ 均可直接转化为 $s$-域代数方程，解出 $Y\left(s\right)$ 后作逆变换即得精确时域解。

对于零初始状态的连续时间线性时不变（LTI）系统，输出 $Y\left(s\right)$ 与输入 $X\left(s\right)$ 之比称为系统的传递函数（Transfer Function）：

$$
H\left(s\right) \coloneqq \frac{Y\left(s\right)}{X\left(s\right)} = \mathcal{L}\left\{h\right\}\left(s\right),
$$ {#eq-ca-transfer-func}

其中 $h\left(t\right)$ 为系统对 $\delta\left(t\right)$ 的单位冲激响应，一般输入下的输出为卷积 $y\left(t\right) = \left(h * x\right)\left(t\right)$。因果有理系统的稳定性完全由传递函数 $H\left(s\right)$ 的极点位置支配：

1. BIBO（有界输入有界输出）稳定性充要条件为 $\displaystyle \int_0^\infty \left\lvert h\left(t\right) \right\rvert \dif t < \infty$，对有理传递函数等价于 $H\left(s\right)$ 的全部极点均严格位于开左半平面 $\operatorname{Re} p_k < 0$（即收敛域包含虚轴 $\mathrm{i}\RR$）。
2. 在稳定前提下，令 $s = \mathrm{i}\omega$ 即得系统的频率响应 $H\left(\mathrm{i}\omega\right)$；其对数幅频 $20\log_{10}\left\lvert H\left(\mathrm{i}\omega\right) \right\rvert$（单位 $\mathrm{dB}$）与相频 $\arg H\left(\mathrm{i}\omega\right)$ 随 $\log_{10}\omega$ 变化的曲线即为波特图（Bode Plot）。
3. 对于含反馈回路的闭环系统，既可通过劳斯–赫尔维茨（Routh–Hurwitz）代数判据直接判定闭环特征多项式是否全部根在左半平面，也可将辐角原理 @ref(eq-ca-argument-principle)应用于右半平面围道，通过统计开环频率响应 $L\left(\mathrm{i}\omega\right)$ 围绕临界点 $\left(-1, 0\right)$ 的圈数建立奈奎斯特（Nyquist）稳定性判据。

## 离散变换、Z 变换与广义时频分析 {#sec-ca-discrete-and-timefreq}

### DTFT、DFT、FFT 与采样定理

在数字信号处理中，离散时间序列 $x\left[n\right]$（$n \in \ZZ$）的离散时间傅里叶变换（DTFT）定义为 $2\pi$-周期连续频谱：

$$
X\left(\mathrm{e}^{\mathrm{i}\omega}\right) \coloneqq \sum_{n=-\infty}^{\infty} x\left[n\right]\mathrm{e}^{-\mathrm{i}\omega n}, \qquad x\left[n\right] = \frac{1}{2\pi}\int_{-\pi}^{\pi} X\left(\mathrm{e}^{\mathrm{i}\omega}\right)\mathrm{e}^{\mathrm{i}\omega n} \dif\omega.
$$ {#eq-ca-dtft}

对长度为 $N$ 的有限序列 $x\left[0\right], \dots, x\left[N - 1\right]$，离散傅里叶变换（DFT）及其逆变换（IDFT）定义为

$$
\begin{aligned}
X\left[k\right] &= \sum_{n=0}^{N-1} x\left[n\right]\mathrm{e}^{-2\pi\mathrm{i}kn / N}, \\
x\left[n\right] &= \frac{1}{N}\sum_{k=0}^{N-1} X\left[k\right]\mathrm{e}^{2\pi\mathrm{i}kn / N} \qquad \left(k, n = 0, \dots, N - 1\right).
\end{aligned}
$$ {#eq-ca-dft}

记 DFT 矩阵元素为 $W_{kn} = \mathrm{e}^{-2\pi\mathrm{i}kn / N}$，由 $N$ 次单位根正交性有 $\mathbf{W}^* \mathbf{W} = N\mathbf{I}$，从而归一化矩阵 $N^{-1/2}\mathbf{W}$ 是酉矩阵，直接给出离散帕塞瓦尔恒等式 $\displaystyle \sum_{n=0}^{N-1} \left\lvert x\left[n\right] \right\rvert^2 = \frac{1}{N}\sum_{k=0}^{N-1} \left\lvert X\left[k\right] \right\rvert^2$。DFT 将频域逐点乘积对应于时域的 $N$ 点循环卷积；若需用 DFT 实现长度分别为 $L_1, L_2$ 的两序列的线性卷积，必须至少零填充至长度 $N \geq L_1 + L_2 - 1$。直接按@ref(eq-ca-dft)计算 DFT 的复杂度为 $O\left(N^2\right)$，而库利–图基（Cooley–Tukey）基 $2$ 快速傅里叶变换（FFT）利用单位根对称性与周期性将 $N$ 点 DFT 递归拆分为偶下标与奇下标两个 $N / 2$ 点 DFT（满足 $T\left(N\right) = 2T\left(N / 2\right) + O\left(N\right)$），将计算复杂度骤降至 $O\left(N \log N\right)$。

连接连续信号与离散序列的理论基石是奈奎斯特–香农采样定理（Nyquist–Shannon Sampling Theorem）：若连续信号 $x\left(t\right)$ 是带限信号，最高频率为 $f_{\max}$，则当采样频率 $f_s > 2f_{\max}$（$2f_{\max}$ 称为奈奎斯特采样率）时，原始信号可由采样值 $x\left(n / f_s\right)$ 无失真唯一重建；反之若 $f_s < 2f_{\max}$，高频分量将折叠至基带 $\left[0, f_s / 2\right]$ 引发频谱混叠（Aliasing）。在实际有限长信号分析中，数据截断等效于乘以矩形窗（频域与 $\operatorname{sinc}$ 核卷积），若信号频率不在 DFT 频率格点 $k f_s / N$ 上便会出现频谱泄漏；采用汉宁（Hann）等平滑窗可压低旁瓣但展宽主瓣，零填充仅插值加密频域采样点而不提升真实频率分辨力；对含噪随机序列的功率谱估计，巴特利特（Bartlett）与韦尔奇（Welch）分段加窗平均法则在频率分辨率与估计方差之间实现权衡。

### Z 变换与离散时间系统

作为拉普拉斯变换在离散时间域的精确对应，$Z$ 变换将离散序列映射为复平面上的洛朗级数。

::: definition {#def-ca-z-transform title="双边与单边 $Z$ 变换"}
序列 $x\left[n\right]$ 的双边 $Z$ 变换定义为

$$
X\left(z\right) = \mathcal{Z}\left\{x\left[n\right]\right\}\left(z\right) \coloneqq \sum_{n=-\infty}^{\infty} x\left[n\right] z^{-n},
$$ {#eq-ca-z-transform}

  其收敛域（ROC）必为以原点为中心的圆环域 $R_1 < \left\lvert z \right\rvert < R_2$（含特例 $\left\lvert z \right\rvert > R_1$、$\left\lvert z \right\rvert < R_2$ 或整个 $\CC \setminus \left\{0\right\}$；见@ref(fig-ca-roc-comparison)(b)）。当求和仅从 $n = 0$ 到 $\infty$ 时称为单边 $Z$ 变换，专用于求解带初始条件的因果差分方程。
:::

$Z$ 变换满足线性性、时移性（双边：$\mathcal{Z}\left\{x\left[n - k\right]\right\} = z^{-k} X\left(z\right)$；单边：$\mathcal{Z}_+\left\{x\left[n - 1\right]\right\} = z^{-1} X_+\left(z\right) + x\left[-1\right]$）、乘幂微分 $\mathcal{Z}\left\{n x\left[n\right]\right\} = -z \frac{\mathrm{d} X}{\mathrm{d} z}$ 与离散卷积定理 $\mathcal{Z}\left\{x * h\right\} = X\left(z\right) H\left(z\right)$。@ref(tab-ca-z-pairs) 列出了常见基本序列的 $Z$ 变换对（记离散单位阶跃序列 $u\left[n\right] = 1$ 对 $n \geq 0$ 且 $u\left[n\right] = 0$ 对 $n < 0$）。

::: table {#tab-ca-z-pairs caption="常见离散序列的 $Z$ 变换对与收敛域"}
| **离散序列 $x\left[n\right]$** | **$Z$ 变换 $X\left(z\right)$** | **收敛域（ROC）** |
| --- | --- | --- |
| $\delta\left[n\right]$；$\delta\left[n - k\right]$（$k > 0$） | $1$；$z^{-k}$ | $\CC$；$\left\lvert z \right\rvert > 0$ |
| $u\left[n\right]$；$a^n u\left[n\right]$ | $\dfrac{z}{z - 1}$；$\dfrac{z}{z - a}$ | $\left\lvert z \right\rvert > 1$；$\left\lvert z \right\rvert > \left\lvert a \right\rvert$ |
| $-a^n u\left[-n - 1\right]$ | $\dfrac{z}{z - a}$ | $\left\lvert z \right\rvert < \left\lvert a \right\rvert$ |
| $n a^n u\left[n\right]$ | $\dfrac{az}{\left(z - a\right)^2}$ | $\left\lvert z \right\rvert > \left\lvert a \right\rvert$ |
| $\sin\left(\omega_0 n\right) u\left[n\right]$ | $\dfrac{z\sin\omega_0}{z^2 - 2z\cos\omega_0 + 1}$ | $\left\lvert z \right\rvert > 1$ |
| $\cos\left(\omega_0 n\right) u\left[n\right]$ | $\dfrac{z\left(z - \cos\omega_0\right)}{z^2 - 2z\cos\omega_0 + 1}$ | $\left\lvert z \right\rvert > 1$ |
:::

由洛朗系数公@ref(eq-ca-laurent-coeff)直接给出 $Z$ 逆变换的围道积分公式：

$$
x\left[n\right] = \frac{1}{2\pi\mathrm{i}} \oint_C X\left(z\right) z^{n - 1} \dif z,
$$ {#eq-ca-z-inverse}

其中正向闭曲线 $C$ 位于收敛域内并逆时针环绕原点；实际中常结合部分分式与洛朗级数展开求解（与@ref(ch-ca-residues)多圆环展开完全同构）。在离散时间 LTI 系统中，因果有理传递函数 $H\left(z\right)$ 满足 BIBO 稳定的充要条件为 $\displaystyle \sum_n \left\lvert h\left[n\right] \right\rvert < \infty$，等价于全部极点严格落在单位圆内部 $\left\lvert p_k \right\rvert < 1$（即收敛域包含单位圆周 $\left\lvert z \right\rvert = 1$）；此时在单位圆上取 $z = \mathrm{e}^{\mathrm{i}\omega}$ 便回归 DTFT 频率响应 $H\left(\mathrm{e}^{\mathrm{i}\omega}\right)$。经由采样映射 $z = \mathrm{e}^{sT}$，连续系统 $s$-平面的稳定开左半平面 $\operatorname{Re} s < 0$ 恰映为 $z$-平面的稳定开单位圆盘 $\left\lvert z \right\rvert < 1$，虚轴映为单位圆周。这一框架亦无缝推广至时间序列分析中的 $\mathrm{ARMA}\left(p, q\right)$ 模型：传递函数的极点位于单位圆内对应因果平稳性，零点位于单位圆内对应可逆性。

### 广义积分变换、时频分析与跨学科视野

除傅里叶、拉普拉斯与 $Z$ 变换三大经典柱石外，针对特定几何对称性、边值条件与非平稳信号分析，现代应用数学还发展出丰富的广义积分变换与时频分析工具，其核心定义与用途汇总于@ref(tab-ca-other-transforms)。

::: table {#tab-ca-other-transforms caption="其他经典积分变换与时频分析方法概览"}
| **变换名称** | **核心定义** | **典型数学与工程应用** |
| --- | --- | --- |
| 傅里叶正弦/余弦变换 | $\displaystyle F_{s/c}\left(k\right) = \sqrt{\dfrac{2}{\pi}}\int_0^\infty f\left(x\right)\sin\left(kx\right)\text{ 或 }\cos\left(kx\right)\dif x$ | 半无限区间 $x > 0$ 上的齐次狄利克雷或诺伊曼边值热方程 |
| 梅林（Mellin）变换 | $\displaystyle \mathcal{M}\left\{f\right\}\left(s\right) = \int_0^\infty x^{s - 1} f\left(x\right) \dif x$ | 尺度不变算子、乘法卷积、独立正随机变量乘积密度与 $\Gamma, \zeta$ 函数 |
| 汉克尔（Hankel）变换 | $\displaystyle H_\nu\left(k\right) = \int_0^\infty f\left(r\right) J_\nu\left(kr\right) r \dif r$ | 二维径向对称函数的傅里叶变换（$\nu = 0$）、柱坐标偏微分方程与光学衍射 |
| 希尔伯特（Hilbert）变换 | $\displaystyle \mathcal{H}\left\{f\right\}\left(t\right) = \dfrac{1}{\pi}\operatorname{PV}\int_{-\infty}^{\infty} \dfrac{f\left(\tau\right)}{t - \tau} \dif\tau$ | 构造解析信号 $z_a = x + \mathrm{i}\mathcal{H}\left\{x\right\}$、瞬时振幅与瞬时频率；$\mathcal{H}^2 = -\mathcal{I}$ |
| 拉东（Radon）与阿贝尔变换 | 沿直线 $x\cos\theta + y\sin\theta = p$ 的线积分 $Rf\left(\theta, p\right)$；径向特例即阿贝尔变换 | 傅里叶切片定理 $\mathcal{F}_p\left\{Rf\right\}\left(\omega\right) = \widehat{f}\left(\omega\cos\theta, \omega\sin\theta\right)$、CT 断层成像与滤波反投影 |
| 柯西–斯蒂尔杰斯变换 | $\displaystyle G_\mu\left(z\right) = \int \dfrac{\mathrm{d}\mu\left(x\right)}{z - x}$ | 由极点留数或边界虚部恢复概率测度、随机矩阵谱分布 |
| 短时傅里叶变换（STFT） | $\displaystyle \operatorname{STFT}_f\left(\tau, \omega\right) = \int_{-\infty}^{\infty} f\left(t\right)\overline{w\left(t - \tau\right)}\mathrm{e}^{-\mathrm{i}\omega t} \dif t$ | 时频谱图（Spectrogram）、线性调频（Chirp）等非平稳信号分析，但受固定窗口分辨率制约 |
| 连续/离散小波变换 | $\displaystyle W_f\left(a, b\right) = \int_{-\infty}^{\infty} f\left(t\right)\overline{\psi_{a, b}\left(t\right)} \dif t$，其中 $\psi_{a, b}\left(t\right) = \left\lvert a \right\rvert^{-1/2}\psi\left(\dfrac{t - b}{a}\right)$ | 多分辨率分析（MRA）、高频窄窗/低频宽窗自适应时频局部化、哈尔（Haar）正交分解与阈值去噪 |
:::

在小波理论中，母小波 $\psi$ 须满足容许性条件（Admissibility Condition）

$$
C_\psi \coloneqq \int_{-\infty}^{\infty} \frac{\left\lvert \widehat{\psi}\left(\omega\right) \right\rvert^2}{\left\lvert \omega \right\rvert} \dif\omega < \infty,
$$ {#eq-ca-wavelet-admissibility}

这通常要求小波具有零均值 $\displaystyle \int_{\RR} \psi\left(t\right) \dif t = 0$，从而保证连续小波变换的精确重建公式成立；若进一步满足 $\displaystyle \int_{\RR} t^k \psi\left(t\right) \dif t = 0$（$k = 0, \dots, m - 1$），则称 $\psi$ 具有 $m$ 阶消失矩（Vanishing Moments），能够自动滤除次数低于 $m$ 的局部多项式趋势并实现稀疏压缩。

纵观整部复变函数与积分变换理论，其应用已深度融入现代科学与工程的各个核心领域：在数学物理中，傅里叶变换将热传导方程、波动方程与格林函数（如 $\left(-\frac{\mathrm{d}^{2} }{\mathrm{d} x^{2}} + a^2\right)G = \delta$）化为显式核卷积，并与上半平面泊松核遥相呼应；在概率论与随机过程中，特征函数 $\phi_X\left(u\right) = \EE\bigl[\mathrm{e}^{\mathrm{i}uX}\bigr]$ 借助局部泰勒展开与莱维连续性定理给出中心极限定理与莱维–辛钦特征指数的标准证明；在金融数学中，几何布朗运动下的布莱克–斯科尔斯（Black–Scholes）偏微分方程可化归为热方程，而卡尔–马丹（Carr–Madan）阻尼傅里叶方法则借助复平面解析条带与 FFT 实现欧式期权的高速批量定价；在量子力学中，动量空间傅里叶变换直接刻画自由粒子高斯波包的时间演化与波包展宽。@ref(fig-ca-laplace-z-roc)对比了连续时间拉普拉斯变换的 $s$-平面收敛半平面与离散时间 Z 变换的 $z$-平面收敛环域及其稳定性判据。这些跨学科范例将在下一章的综合习题中得到系统训练与深化。

![拉普拉斯变换 s-平面收敛域与 Z 变换 z-平面收敛域及因果稳定性对照](../assets/figures/ca_laplace_z_roc.png) {#fig-ca-laplace-z-roc caption="拉普拉斯变换 s-平面收敛域与 Z 变换 z-平面收敛域及因果稳定性对照"}
