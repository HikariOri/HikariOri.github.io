---
id: ch-nt-analytic
title: "解析、加法与概率数论导引"
---

# 解析、加法与概率数论导引

初等数论聚焦于单个整数或特定方程的算术性质，而当考察范围扩展至大尺度自然数集合时，素数与算术函数展现出惊人的统计规律与解析结构。本章介绍解析数论（素数定理、黎曼 $\zeta$ 函数与狄利克雷 $L$ 函数）、加法与组合数论（哥德巴赫猜想、分拆函数、和集与等差数列），以及概率数论（互素概率与埃尔德什–卡茨定理），并梳理数论领域的若干核心未解难题[@hardy-wright; @ireland-rosen]。

## 解析数论：素数分布、黎曼 $\zeta$ 函数与 $L$ 函数 {#sec-nt-analytic-nt}

### 素数计数函数与素数定理

记素数计数函数（Prime Counting Function）为不超过正实数 $x$ 的素数个数：

$$
\pi\left(x\right) \coloneqq \sum_{p \leq x} 1.
$$ {#eq-nt-pi-x}

例如 $\pi\left(10\right) = 4$，$\pi\left(100\right) = 25$，$\pi\left(1000\right) = 168$，$\pi\left(10^6\right) = 78498$（注意区分函数 $\pi\left(x\right)$ 与圆周率 $\pi$）。阿达马（Hadamard）与德拉瓦莱-普桑（de la Vallée Poussin）在 1896 年各自独立借助黎曼 $\zeta$ 函数在直线 $\operatorname{Re}\left(s\right) = 1$ 上无零点证明了素数定理。

::: theorem {#thm-nt-pnt title="素数定理（Prime Number Theorem，PNT）"}
当 $x \to +\infty$ 时，素数计数函数满足渐近等价关系

$$
\pi\left(x\right) \sim \frac{x}{\ln x}, \qquad \text{即 } \lim_{x \to +\infty} \frac{\pi\left(x\right)}{x / \ln x} = 1.
$$ {#eq-nt-pnt}

  采用对数积分函数 $\displaystyle \operatorname{Li}\left(x\right) \coloneqq \int_2^x \frac{\dif t}{\ln t}$ 可获得更精确的渐近主项：$\pi\left(x\right) \sim \operatorname{Li}\left(x\right)$。
:::

素数定理表明，在大整数 $x$ 附近，素数的平均密度约为 $1 / \ln x$，随 $x$ 增大缓慢衰减但永不枯竭；相邻素数间距 $g_n \coloneqq p_{n+1} - p_n$ 的平均量级约为 $\ln p_n$。在解析推导中，常以更便于积分变换的切比雪夫（Chebyshev）函数替代 $\pi\left(x\right)$：

$$
\vartheta\left(x\right) \coloneqq \sum_{p \leq x} \ln p, \qquad
  \psi\left(x\right) \coloneqq \sum_{n \leq x} \Lambda\left(n\right) = \sum_{p^k \leq x} \ln p.
$$ {numbered=false}

利用阿贝尔分部求和可证，素数定理与 $\vartheta\left(x\right) \sim x$ 或 $\psi\left(x\right) \sim x$ 彼此等价。

### 黎曼 $\zeta$ 函数、欧拉乘积与黎曼猜想

::: definition {#def-nt-zeta title="黎曼 $\\zeta$ 函数"}
对满足 $\operatorname{Re}\left(s\right) > 1$ 的复数 $s \in \CC$，定义黎曼 $\zeta$ 函数为狄利克雷级数

$$
\zeta\left(s\right) \coloneqq \sum_{n=1}^{\infty} \frac{1}{n^s}.
$$ {#eq-nt-zeta-def}
:::

欧拉早在十八世纪便算出了偶数点处的精确值，如 $\zeta\left(2\right) = \pi^2 / 6$，$\zeta\left(4\right) = \pi^4 / 90$，并发现了沟通加法级数与素数乘积的桥梁。

::: theorem {#thm-nt-euler-product title="欧拉乘积公式"}
在半平面 $\operatorname{Re}\left(s\right) > 1$ 上，黎曼 $\zeta$ 函数满足绝对收敛的无穷乘积展开：

$$
\zeta\left(s\right) = \prod_{p} \frac{1}{1 - p^{-s}},
$$ {#eq-nt-euler-product}

  其中乘积遍历全体素数 $p$。
:::

::: proof
当 $\sigma = \operatorname{Re}\left(s\right) > 1$ 时，$\left\lvert p^{-s} \right\rvert = p^{-\sigma} < 1$，故每个因子可展为绝对收敛几何级数 $\displaystyle \left(1 - p^{-s}\right)^{-1} = \sum_{k=0}^{\infty} p^{-ks}$。对任意有限界 $X$，取前若干素数的有限乘积展开，据算术基本定理（@ref(thm-nt-fta)），凡最大素因子不超过 $X$ 的正整数 $n$ 恰出现一次，从而

$$
\left\lvert \zeta\left(s\right) - \prod_{p \leq X} \frac{1}{1 - p^{-s}} \right\rvert \leq \sum_{n > X} n^{-\sigma} \longrightarrow 0 \qquad \left(X \to +\infty\right).
$$ {numbered=false}
:::

欧拉乘积正是算术基本定理的解析化身。黎曼在 1859 年的奠基性论文中将 $\zeta\left(s\right)$ 解析延拓至全复平面上的亚纯函数（仅在 $s = 1$ 处有一个留数为 $1$ 的简单极点），并确立了函数方程

$$
\zeta\left(s\right) = 2^s \pi^{s-1} \sin\left(\frac{\pi s}{2}\right) \Gamma\left(1 - s\right) \zeta\left(1 - s\right).
$$ {#eq-nt-zeta-fe}

引入完备化的 $\xi$ 函数 $\xi\left(s\right) \coloneqq \frac{1}{2} s\left(s - 1\right) \pi^{-s/2} \Gamma\left(s / 2\right) \zeta\left(s\right)$，函数方程化为高度对称的形式

$$
\xi\left(s\right) = \xi\left(1 - s\right).
$$ {#eq-nt-xi-fe}

由函数方程可知，$\zeta\left(s\right)$ 具有两类零点：位于负偶整数处的平凡零点 $s = -2, -4, -6, \dots$，以及全部落于临界带（Critical Strip）$0 < \operatorname{Re}\left(s\right) < 1$ 内的非平凡零点。由于 $\overline{\zeta\left(s\right)} = \zeta\left(\overline{s}\right)$ 且 $\xi\left(s\right) = \xi\left(1 - s\right)$，非平凡零点关于实轴与临界线（Critical Line）$\operatorname{Re}\left(s\right) = 1 / 2$ 呈四重对称（@ref(fig-nt-riemann-strip)）。黎曼猜想（Riemann Hypothesis，简称 RH）断言：$\zeta\left(s\right)$ 的所有非平凡零点均位于临界线 $\operatorname{Re}\left(s\right) = 1 / 2$ 上。黎曼猜想等价于对素数分布误差项的精细控制：

$$
\pi\left(x\right) = \operatorname{Li}\left(x\right) + O\left(\sqrt{x} \ln x\right).
$$ {#eq-nt-rh-pnt}

![黎曼 ζ 函数在复平面上的临界带、极点与零点分布示意（实轴与虚轴采用不同缩放比例）](../assets/figures/fig-nt-riemann-strip.svg) {#fig-nt-riemann-strip caption="黎曼 ζ 函数在复平面上的临界带、极点与零点分布示意（实轴与虚轴采用不同缩放比例）"}

### 狄利克雷级数、$L$ 函数与算术级数素数定理

对一般算术函数 $f$，定义其狄利克雷级数（Dirichlet Series）为 $\displaystyle D_f\left(s\right) \coloneqq \sum_{n=1}^{\infty} f\left(n\right) n^{-s}$。在公共绝对收敛半平面内，狄利克雷卷积对应于级数乘积：$D_{f * g}\left(s\right) = D_f\left(s\right) D_g\left(s\right)$。由此可直接从@ref(prop-nt-conv-identities) 导出：

$$
\sum_{n=1}^{\infty} \frac{\mu\left(n\right)}{n^s}  = \frac{1}{\zeta\left(s\right)} \qquad \left(\operatorname{Re}\left(s\right) > 1\right),
$$ {#eq-nt-dirichlet-mu}

$$
\sum_{n=1}^{\infty} \frac{\tau\left(n\right)}{n^s}  = \zeta\left(s\right)^2 \qquad \left(\operatorname{Re}\left(s\right) > 1\right),
$$ {#eq-nt-dirichlet-tau}

$$
\sum_{n=1}^{\infty} \frac{\varphi\left(n\right)}{n^s}  = \frac{\zeta\left(s - 1\right)}{\zeta\left(s\right)} \qquad \left(\operatorname{Re}\left(s\right) > 2\right),
$$ {#eq-nt-dirichlet-phi}

$$
-\frac{\zeta'\left(s\right)}{\zeta\left(s\right)}  = \sum_{n=1}^{\infty} \frac{\Lambda\left(n\right)}{n^s} \qquad \left(\operatorname{Re}\left(s\right) > 1\right).
$$ {#eq-nt-dirichlet-mangoldt}

为研究等差数列中的素数分布，狄利克雷引入了模 $q$ 狄利克雷特征标（Dirichlet Character）：即映射 $\chi \colon \ZZ \to \CC$，满足周期性 $\chi\left(n + q\right) = \chi\left(n\right)$、完全积性 $\chi\left(mn\right) = \chi\left(m\right) \chi\left(n\right)$，以及 $\chi\left(n\right) = 0 \iff \gcd\left(n, q\right) > 1$（本质上是群同态 $\left(\ZZ / q\ZZ\right)^\times \to \CC^\times$ 的周期延拓）。与之关联的狄利克雷 $L$ 函数定义为

$$
\begin{aligned}
L\left(s, \chi\right) &\coloneqq \sum_{n=1}^{\infty} \frac{\chi\left(n\right)}{n^s} \\
  &= \prod_{p} \left(1 - \chi\left(p\right) p^{-s}\right)^{-1} \qquad \left(\operatorname{Re}\left(s\right) > 1\right).
\end{aligned}
$$ {#eq-nt-dirichlet-l}

借助非主特征标满足 $L\left(1, \chi\right) \neq 0$ 这一关键解析事实，狄利克雷于 1837 年证明了算术级数定理。

::: theorem {#thm-nt-dirichlet-ap title="狄利克雷算术级数素数定理"}
若正整数 $a, q$ 满足 $\gcd\left(a, q\right) = 1$，则等差数列 $a, a + q, a + 2q, \dots$ 中包含无穷多个素数。进一步地，记 $\pi\left(x; q, a\right) \coloneqq \left\lvert \left\{p \leq x \mid p \equiv a \pmod{q}\right\} \right\rvert$，则素数在各既约剩余类中渐近均匀分布：

$$
\pi\left(x; q, a\right) \sim \frac{\operatorname{Li}\left(x\right)}{\varphi\left(q\right)} \qquad \left(x \to +\infty\right).
$$ {#eq-nt-pnt-ap}
:::

现代解析数论还依赖一系列强有力的分析工具，汇总于@ref(tab-nt-analytic-tools)。

::: table {#tab-nt-analytic-tools caption="解析数论的核心分析工具与主要用途"}
| **工具名称** | **英文名称** | **主要用途** |
| --- | --- | --- |
| 渐近分析与大 $O$ 记号 | Asymptotic Analysis | 刻画算术函数增长阶与余项误差 |
| 指数和与高斯和 | Exponential & Gauss Sums | 控制相位抵消、证明互反律与特征标分析 |
| 克洛斯特曼和 | Kloosterman Sums | 精细指数和估计与自守形式谱理论 |
| 梅林变换与 Perron 公式 | Mellin Transform & Perron's Formula | 连接算术部分和与狄利克雷级数复围道积分 |
| 陶伯定理 | Tauberian Theorems | 由解析边界行为反推数列渐近规律 |
| 筛法理论与大筛法 | Sieve Theory & Large Sieve | 研究素数、几乎素数分布及模数族平均误差 |
| 哈代–利特伍德圆法 | Hardy–Littlewood Circle Method | 将加法表示计数化为优弧与劣弧积分 |
| 零点自由区域 | Zero-free Region | 限制 $\zeta$ 与 $L$ 函数零点以改进误差余项 |
:::

@ref(fig-nt-prime-counting)比较了素数计数函数 $\pi(x)$ 与主项 $x/\ln x$ 及对数积分 $\operatorname{Li}(x)$ 的逼近精度，直观印证了素数定理的渐近规律。

![素数计数函数 π(x) 与 x/ln x、Li(x) 的渐近逼近对比](../assets/figures/nt_prime_counting_pnt.png) {#fig-nt-prime-counting caption="素数计数函数 π(x) 与 x/ln x、Li(x) 的渐近逼近对比"}

## 加法数论、组合数论与概率数论 {#sec-nt-additive-prob}

### 加法表示、分拆函数与加法组合

与素因数分解揭示的乘法结构相对应，加法数论探讨整数如何通过加法组合而成。

1. 哥德巴赫猜想（Goldbach Conjecture）：强哥德巴赫猜想断言每个大于 $2$ 的偶数 $2n$（$n \geq 2$）均可表为两个素数之和（如 $20 = 3 + 17 = 7 + 13$），至今未解（陈景润证明了“$1 + 2$”结果）。弱哥德巴赫定理（已由 Helfgott 结合维诺格拉多夫圆法完成证明）的准确表述为：每个大于 $5$ 的奇数均可表示为三个素数之和（若要求三个素数均为奇素数，则适用于所有大于 $7$ 的奇数）。

2. 华林问题（Waring's Problem）与四平方和定理：希尔伯特在 1909 年证明对任意 $k \in \NN^+$，存在仅依赖于 $k$ 的正整数 $s$，使得每个非负整数均可表为至多 $s$ 个非负整数的 $k$ 次幂之和。当 $k = 2$ 时，拉格朗日四平方和定理（Lagrange's Four-Square Theorem）断言每个非负整数均可表为四个整数的平方之和：$n = a^2 + b^2 + c^2 + d^2$。

3. 整数分拆函数（Partition Function）：记 $p\left(n\right)$ 为将正整数 $n$ 写作若干正整数无序之和的方法数（约定 $p\left(0\right) = 1$）。例如 $p\left(4\right) = 5$（对应 $4, 3+1, 2+2, 2+1+1, 1+1+1+1$）。欧拉给出了其无穷乘积生成函数，而哈代与拉马努金借圆法确立了著名的渐近公式：

$$
\sum_{n=0}^{\infty} p\left(n\right) x^n = \prod_{k=1}^{\infty} \frac{1}{1 - x^k}, \qquad
    p\left(n\right) \sim \frac{1}{4n\sqrt{3}} \exp\left(\pi \sqrt{\frac{2n}{3}}\right).
$$ {#eq-nt-partition}

在组合数论（加法组合学）中，对有限非空整数集 $A, B \subset \ZZ$，定义和集（Sumset）$A + B \coloneqq \left\{a + b \mid a \in A,\, b \in B\right\}$，加倍常数 $K \coloneqq \left\lvert A + A \right\rvert / \left\lvert A \right\rvert$，以及加法能量（Additive Energy）

$$
E\left(A\right) \coloneqq \left\lvert \left\{\left(a, b, c, d\right) \in A^4 \mid a + b = c + d\right\} \right\rvert = \sum_{s \in A + A} r_{A+A}\left(s\right)^2,
$$ {#eq-nt-additive-energy}

其中 $r_{A+A}\left(s\right) = \left\lvert \left\{\left(a, b\right) \in A^2 \mid a + b = s\right\} \right\rvert$。和集规模恒满足下界 $\left\lvert A + B \right\rvert \geq \left\lvert A \right\rvert + \left\lvert B \right\rvert - 1$（等号在等差数列处取到）；结合柯西–施瓦茨不等式与 $\displaystyle \sum_s r_{A+A}\left(s\right) = \left\lvert A \right\rvert^2$，立得加法能量下界

$$
E\left(A\right) \geq \frac{\left\lvert A \right\rvert^4}{\left\lvert A + A \right\rvert}.
$$ {numbered=false}

较小的加倍常数与较大的加法能量均刻画了集合内部的强加法结构（如广义等差数列）。关于整数子集中等差数列的存在性，组合数论取得了四项著名里程碑：范德瓦尔登定理（Van der Waerden's Theorem，有限染色整数必含任意长单色等差数列）、罗斯三项等差数列定理（Roth's Theorem，正上密度集必含三项等差数列，注意区分于丢番图逼近中的罗斯定理）、塞迈雷迪定理（Szemerédi's Theorem，正上密度集含任意长等差数列），以及格林–陶定理（Green–Tao Theorem，素数集合虽然自然密度为零，仍包含任意长度的等差数列）。

### 概率数论与经典未解猜想

概率数论将均匀取自 $\left\{1, 2, \dots, N\right\}$ 的随机整数 $n$ 及其算术函数视为随机变量，研究 $N \to +\infty$ 时的渐近统计规律。对固定正整数 $d$，整除事件概率满足 $\mathbb{P}\left(d \mid n\right) = \left\lfloor N / d \right\rfloor / N \to 1 / d$。若独立均匀选取两个整数 $a, b \in \left\{1, \dots, N\right\}$，利用@ref(eq-nt-coprime-count)与控制收敛，即得经典的互素概率定理：

$$
\begin{aligned}
\lim_{N \to +\infty} \mathbb{P}\left(\gcd\left(a, b\right) = 1\right) &= \sum_{d=1}^{\infty} \frac{\mu\left(d\right)}{d^2} \\
  &= \prod_{p} \left(1 - \frac{1}{p^2}\right) \\
  &= \frac{1}{\zeta\left(2\right)} \\
  &= \frac{6}{\pi^2} \\
  &\approx 60.79\%.
\end{aligned}
$$ {#eq-nt-coprime-prob}

类似地，独立均匀选取 $k \geq 2$ 个整数时，它们互素的概率极限为 $1 / \zeta\left(k\right)$；无平方因子整数的自然密度亦恰好等于 $6 / \pi^2$。

关于随机整数的互异素因子个数 $\omega\left(n\right)$，由于不同素数的整除事件在渐近意义下近乎独立，哈代–拉马努金定理（1917 年）首先指出 $\omega\left(n\right)$ 具有正常阶 $\ln \ln n$，即对任意 $\varepsilon > 0$，满足 $\left\lvert \omega\left(n\right) - \ln \ln n \right\rvert < \varepsilon \ln \ln n$ 的整数密度为 $1$。埃尔德什与卡茨（Erd\H{o}s–Kac，1940 年）进一步证明了数论中的中心极限定理。

::: theorem {#thm-nt-erdos-kac title="埃尔德什–卡茨定理（Erd\\H{o}s–Kac Theorem）"}
设 $n$ 均匀取自 $\left\{1, 2, \dots, N\right\}$，则当 $N \to +\infty$ 时，标准化互异素因子个数依分布收敛于标准正态分布：

$$
\frac{\omega\left(n\right) - \ln \ln N}{\sqrt{\ln \ln N}} \xrightarrow{d} \mathcal{N}\left(0, 1\right).
$$ {#eq-nt-erdos-kac}
:::

纵观整个数论发展史，众多表述简明却直指数学本质的经典猜想持续驱动着新理论的诞生。除前文已述的黎曼猜想、哥德巴赫猜想与费马大定理外，三个极具代表性的问题还包括：

- 孪生素数猜想（Twin Prime Conjecture）：存在无穷多对满足 $p_{n+1} - p_n = 2$ 的相邻素数（张益唐、梅纳德与陶哲轩等人已证明素数有界间距 $\displaystyle \liminf_n \left(p_{n+1} - p_n\right) \leq 246$）。
- ABC 猜想（Oesterlé–Masser）：对任意互素正整数 $a, b, c$ 满足 $a + b = c$ 及任意 $\varepsilon > 0$，存在仅依赖于 $\varepsilon$ 的常数 $K_\varepsilon$，使得 $c \leq K_\varepsilon \operatorname{rad}\left(abc\right)^{1 + \varepsilon}$。该猜想深刻联结了整数的加法与乘法结构（关于其证明的学术界共识仍存争议，故仍视作未公认解决的猜想）。
- 考拉兹猜想（Collatz Conjecture，$3n + 1$ 问题）：定义迭代 $T\left(n\right) = n / 2$（$n$ 为偶）与 $T\left(n\right) = 3n + 1$（$n$ 为奇），猜想从任意正整数出发经有限次迭代必落入循环 $4 \to 2 \to 1$。

::: table {#tab-nt-conjectures caption="数论重要猜想与已攻克经典难题一览"}
| **问题名称** | **核心内容** | **当前状态** |
| --- | --- | --- |
| 黎曼猜想（RH） | $\zeta\left(s\right)$ 非平凡零点全在 $\operatorname{Re}\left(s\right) = 1 / 2$ 上 | 开放（千禧年难题） |
| 广义黎曼猜想（GRH） | 将黎曼猜想推广至狄利克雷 $L$ 函数等 | 开放 |
| 强哥德巴赫猜想 | 大于 $2$ 的偶数均可表为两素数之和 | 开放 |
| 孪生素数猜想 | 存在无穷多对差为 $2$ 的素数 | 开放（有界间距已证） |
| 勒让德猜想 | 任意 $n^2$ 与 $\left(n + 1\right)^2$ 之间必有素数 | 开放 |
| ABC 猜想 | $a + b = c$ 与根基 $\operatorname{rad}\left(abc\right)$ 的幂次约束 | 存在争议，未公认解决 |
| BSD 猜想 | 椭圆曲线秩等于其 $L$ 函数在 $s = 1$ 处零点阶 | 开放（千禧年难题） |
| 考拉兹猜想 | 奇偶迭代 $T\left(n\right)$ 终将到达 $1$ | 开放 |
| 朗兰兹纲领 | 伽罗瓦表示与自守表示及 $L$ 函数的对应 | 部分情形已证，总体开放 |
| 费马大定理 | $x^n + y^n = z^n$（$n > 2$）无正整数解 | 已证明（Wiles，1995） |
| 卡塔兰猜想 | 连续非平凡完全幂仅有 $8$ 与 $9$ | 已证明（Mih\u{a}ilescu，2002） |
| 格林–陶定理 | 素数包含任意长度的等差数列 | 已证明（2004） |
:::
