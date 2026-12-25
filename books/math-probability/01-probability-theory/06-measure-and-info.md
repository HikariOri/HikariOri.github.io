---
id: ch-prob-measure-info
title: "测度论概率基础与信息论度量"
---

# 测度论概率基础与信息论度量

初等概率论将离散求和与连续积分分开处理，难以统一描述混合型随机变量、奇异分布、无穷维随机过程以及关于一般信息域的条件期望。本章一方面引入测度论概率的核心框架——勒贝格积分、积分极限定理、波莱尔–坎泰利引理、一般条件期望与拉东–尼科迪姆测度变换[@billingsley-pm; @durrett-probability]；另一方面系统建立香农熵、KL 散度、互信息与最优传输距离等概率分布度量理论，架起概率论通向信息论与现代机器学习的桥梁。

## 测度论概率基础 {#sec-prob-measure}

### σ-代数、可测函数与勒贝格期望

如《数学基础》@ref(math-foundations::def-sets-sigma-algebra) 与 @ref(math-foundations::def-sets-measure-space) 所述，概率空间是一个总测度为 $1$ 的测度空间 $\left(\Omega, \mathcal{F}, \PP\right)$：事件域 $\mathcal{F} \subseteq \mathcal{P}\left(\Omega\right)$ 包含全集 $\Omega$，且对补集与可数并封闭；而在实轴 $\RR$ 上由全体开区间生成的最小 $\sigma$-代数称为博雷尔 $\sigma$-代数 $\mathcal{B}\left(\RR\right)$。映射 $X \colon \Omega \to \RR$ 为随机变量，严格含义即 $X$ 关于 $\left(\mathcal{F}, \mathcal{B}\left(\RR\right)\right)$ 可测：对任意 $B \in \mathcal{B}\left(\RR\right)$ 有 $X^{-1}\left(B\right) \in \mathcal{F}$。由狄金 $\pi$-$\lambda$ 定理（《数学基础》@ref(math-foundations::thm-sets-pi-lambda)），只要对所有射线 $\left(-\infty, x\right]$ 验证 $\left\{X \leq x\right\} \in \mathcal{F}$ 即可确认可测性。

在测度论框架下，数学期望不再区分离散与连续，而是按标准三步法统一定义为关于概率测度 $\PP$ 的勒贝格积分：

1. 对非负简单随机变量 $\displaystyle X = \sum_{k=1}^m c_k \mathbf{1}_{A_k}$（$c_k \geq 0$，$A_k \in \mathcal{F}$），定义 $\displaystyle \mathbb{E}\left[X\right] = \sum_{k=1}^m c_k \mathbb{P}\left(A_k\right)$；

2. 对一般非负可测随机变量 $X \geq 0$，定义 $\mathbb{E}\left[X\right] = \sup \left\{\mathbb{E}\left[S\right] \mid 0 \leq S \leq X,\; S \text{ 为简单随机变量}\right\}$；

3. 对一般实值随机变量 $X$，分解为正部与负部 $X = X^+ - X^-$（其中 $X^+ = \max\left(X, 0\right)$，$X^- = \max\left(-X, 0\right)$）。当 $\mathbb{E}\left[\left\lvert X \right\rvert\right] = \mathbb{E}\left[X^+\right] + \mathbb{E}\left[X^-\right] < +\infty$ 时，称 $X$ 可积（记作 $X \in L^1\left(\Omega, \mathcal{F}, \PP\right)$），并定义

$$
\mathbb{E}\left[X\right] = \int_\Omega X\left(\omega\right) \dif \PP\left(\omega\right) \coloneqq \mathbb{E}\left[X^+\right] - \mathbb{E}\left[X^-\right].
$$ {#eq-prob-lebesgue-exp}

勒贝格积分体系的最大优势在于提供了强健而精确的极限与积分交换准则。

::: theorem {#thm-prob-integral-limits title="勒贝格三大积分极限定理"}
设 $\left\{X_n\right\}_{n=1}^\infty$ 为定义在概率空间 $\left(\Omega, \mathcal{F}, \PP\right)$ 上的随机变量序列：

1. 单调收敛定理（MCT）：若 $0 \leq X_1 \leq X_2 \leq \cdots$ 且 $X_n \xrightarrow{\mathrm{a.s.}} X$，则 $\displaystyle \lim_{n \to \infty} \mathbb{E}\left[X_n\right] = \mathbb{E}\left[X\right]$（允许两端同为 $+\infty$）；

2. 法图引理（Fatou's Lemma）：若对一切 $n \geq 1$ 有 $X_n \geq 0$ a.s.，则

$$
\mathbb{E}\left[\liminf_{n \to \infty} X_n\right] \leq \liminf_{n \to \infty} \mathbb{E}\left[X_n\right];
$$ {#eq-prob-fatou}

3. 控制收敛定理（DCT）：若 $X_n \xrightarrow{\mathrm{a.s.}} X$，且存在可积随机变量 $Y \in L^1$ 使得对所有 $n \geq 1$ 有 $\left\lvert X_n \right\rvert \leq Y$ a.s.，则 $X \in L^1$ 且 $\displaystyle \lim_{n \to \infty} \mathbb{E}\left[X_n\right] = \mathbb{E}\left[X\right]$。
:::

### 波莱尔–坎泰利引理

在判断一列随机事件是否会“无限次发生”时，波莱尔–坎泰利引理是最核心的零一律工具。对事件序列 $\left\{A_n\right\}_{n=1}^\infty \subseteq \mathcal{F}$，定义上极限事件（事件无限次发生，infinitely often）为

$$
\left\{A_n \text{ i.o.}\right\} \coloneqq \limsup_{n \to \infty} A_n = \bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k.
$$ {#eq-prob-io-event}

样本点 $\omega \in \left\{A_n \text{ i.o.}\right\}$ 当且仅当对任意 $n \geq 1$ 都存在 $k \geq n$ 使 $\omega \in A_k$，即 $\omega$ 属于无穷多个 $A_k$。

::: lemma {#lem-prob-borel-cantelli title="波莱尔–坎泰利第一、第二引理（Borel–Cantelli Lemmas）"}
设 $\left\{A_n\right\}_{n=1}^\infty \subseteq \mathcal{F}$ 为事件序列：

1. 第一引理：若 $\displaystyle \sum_{n=1}^\infty \mathbb{P}\left(A_n\right) < +\infty$，则 $\mathbb{P}\left(A_n \text{ i.o.}\right) = 0$（无需任何独立性假设）；
2. 第二引理：若事件序列 $\left\{A_n\right\}_{n=1}^\infty$ 相互独立且 $\displaystyle \sum_{n=1}^\infty \mathbb{P}\left(A_n\right) = +\infty$，则 $\mathbb{P}\left(A_n \text{ i.o.}\right) = 1$。
:::

::: proof
先证第一引理。令尾事件 $\displaystyle B_n = \bigcup_{k=n}^\infty A_k$，则 $B_1 \supseteq B_2 \supseteq \cdots$ 且 $\displaystyle \bigcap_{n=1}^\infty B_n = \left\{A_n \text{ i.o.}\right\}$。由概率测度的上连续性（@ref(thm-prob-continuity)）与可列次可加性（@ref(prop-prob-basic-rules)），得

$$
\begin{aligned}
0 \leq \mathbb{P}\left(A_n \text{ i.o.}\right) &= \lim_{n \to \infty} \mathbb{P}\left(B_n\right) \\
  &= \lim_{n \to \infty} \mathbb{P}\left(\bigcup_{k=n}^\infty A_k\right) \\
  &\leq \lim_{n \to \infty} \sum_{k=n}^\infty \mathbb{P}\left(A_k\right) \\
  &= 0,
\end{aligned}
$$ {numbered=false}

  最后一步用到了收敛正项级数的余项趋于零，故 $\mathbb{P}\left(A_n \text{ i.o.}\right) = 0$。

  再证第二引理。取补事件并用德摩根定律，需证 $\displaystyle \mathbb{P}\left(\left\{A_n \text{ i.o.}\right\}^c\right) = \mathbb{P}\left(\bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k^c\right) = 0$。由可列次可加性，只需对每个固定的 $n \geq 1$ 证明 $\displaystyle \mathbb{P}\left(\bigcap_{k=n}^\infty A_k^c\right) = 0$。对任意 $N \geq n$，由于 $\left\{A_k\right\}$ 相互独立（从而 $\left\{A_k^c\right\}$ 亦相互独立）且初等不等式 $1 - x \leq \mathrm{e}^{-x}$ 对一切 $x \in \RR$ 成立，有

$$
\begin{aligned}
\mathbb{P}\left(\bigcap_{k=n}^N A_k^c\right) &= \prod_{k=n}^N \left(1 - \mathbb{P}\left(A_k\right)\right) \\
  &\leq \prod_{k=n}^N \exp\left(-\mathbb{P}\left(A_k\right)\right) \\
  &= \exp\left(-\sum_{k=n}^N \mathbb{P}\left(A_k\right)\right).
\end{aligned}
$$ {numbered=false}

  令 $N \to \infty$，因 $\displaystyle \sum_{k=n}^\infty \mathbb{P}\left(A_k\right) = +\infty$，右端趋于 $0$；而左端由上连续性趋于 $\displaystyle \mathbb{P}\left(\bigcap_{k=n}^\infty A_k^c\right)$。因此对所有 $n \geq 1$ 均有 $\displaystyle \mathbb{P}\left(\bigcap_{k=n}^\infty A_k^c\right) = 0$，从而 $\mathbb{P}\left(A_n \text{ i.o.}\right) = 1$。
:::

### 关于子 σ-代数的条件期望与拉东–尼科迪姆定理

在一般测度论框架中，我们不再局限于以某个离散事件或连续变量取值作为条件，而是将“已知信息”抽象为一个子 $\sigma$-代数 $\mathcal{G} \subseteq \mathcal{F}$。

::: definition {#def-prob-measure-cond-exp title="关于子 $\\sigma$-代数的条件期望"}
设 $X \in L^1\left(\Omega, \mathcal{F}, \PP\right)$，$\mathcal{G} \subseteq \mathcal{F}$ 为子 $\sigma$-代数。若随机变量 $Y$ 满足以下两条性质：

1. $Y$ 关于 $\mathcal{G}$ 可测；

2. 对任意事件 $G \in \mathcal{G}$，均有局部平均守恒

$$
\int_G Y \dif \PP = \int_G X \dif \PP,
$$ {#eq-prob-cond-exp-measure}

  则称 $Y$ 为 $X$ 在给定 $\mathcal{G}$ 下的条件期望，记作 $\mathbb{E}\left[X \mid \mathcal{G}\right]$。
:::

条件期望的存在性与几乎必然唯一性由拉东–尼科迪姆定理保证。当 $\mathcal{G} = \left\{\emptyset, \Omega\right\}$（无任何信息）时，$\mathbb{E}\left[X \mid \mathcal{G}\right] = \mathbb{E}\left[X\right]$；当 $\mathcal{G} = \mathcal{F}$（完全信息）时，$\mathbb{E}\left[X \mid \mathcal{F}\right] = X$；特别地，在@ref(eq-prob-cond-exp-measure)中取 $G = \Omega$ 即立即还原全期望公式 $\mathbb{E}\left[\mathbb{E}\left[X \mid \mathcal{G}\right]\right] = \mathbb{E}\left[X\right]$。

::: theorem {#thm-prob-radon-nikodym title="拉东–尼科迪姆定理（Radon–Nikodym Theorem）与测度变换"}
设 $\PP, \QQ$ 为同一可测空间 $\left(\Omega, \mathcal{F}\right)$ 上的两个概率测度。若 $\QQ$ 关于 $\PP$ 绝对连续（记作 $\QQ \ll \PP$，即对任意 $A \in \mathcal{F}$，$\PP\left(A\right) = 0 \implies \QQ\left(A\right) = 0$），则存在几乎必然唯一的非负 $\mathcal{F}$-可测随机变量 $Z = \frac{\mathrm{d} \QQ}{\mathrm{d} \PP}$（称为拉东–尼科迪姆导数或似然比），使得对任意 $A \in \mathcal{F}$ 与任意 $\QQ$-可积随机变量 $X$ 均有

$$
\QQ\left(A\right) = \int_A \frac{\mathrm{d} \QQ}{\mathrm{d} \PP} \dif \PP, \qquad \EE_{\QQ}\left[X\right] = \EE_{\PP}\left[X \frac{\mathrm{d} \QQ}{\mathrm{d} \PP}\right].
$$ {#eq-prob-radon-nikodym}
:::

@ref(eq-prob-radon-nikodym)的测度变换公式是贯穿应用概率的统一原理：在数值计算中它直接导出重要性采样算法（@ref(sec-prob-monte-carlo)），而在连续时间金融数学中则升华为将物理测度转化为风险中性测度的吉尔萨诺夫（Girsanov）定理。

## 信息论与概率分布度量 {#sec-prob-info}

### 香农熵、微分熵、交叉熵与 KL 散度

信息论从编码长度与不确定性的视角定量刻画概率分布及其差异。

::: definition {#def-prob-entropy title="香农熵与微分熵"}
设离散概率分布 $P$ 支撑于可数集 $\mathcal{X}$，其香农熵（Shannon Entropy）定义为（约定 $0 \ln 0 = 0$）

$$
H\left(P\right) = -\sum_{x \in \mathcal{X}} P\left(x\right) \ln P\left(x\right) = \EE_{X \sim P}\left[-\ln P\left(X\right)\right].
$$ {#eq-prob-entropy}

  采用以 $2$ 为底的对数时单位为比特（bit），采用自然对数时单位为奈特（nat）。对具有概率密度函数 $f\left(x\right)$ 的连续随机变量 $X$，类似定义其微分熵（Differential Entropy）为

$$
h\left(X\right) = -\int_{-\infty}^{+\infty} f\left(x\right)\ln f\left(x\right) \dif x.
$$ {#eq-prob-diff-entropy}
:::

需要注意离散熵与微分熵的本质区别：离散香农熵恒非负（$H\left(P\right) \geq 0$）且在均匀分布处取最大；而微分熵可取负值（例如 $\mathcal{U}\left(0, 1/2\right)$ 的微分熵为 $-\ln 2 < 0$），且在尺度变换 $Y = a X$ 下平移 $\ln \left\lvert a \right\rvert$，不具坐标不变性。

::: definition {#def-prob-kl title="交叉熵与 KL 散度"}
设同一可测空间上的两个离散分布 $P, Q$ 满足绝对连续性 $P \ll Q$（即 $Q\left(x\right) = 0 \implies P\left(x\right) = 0$）。定义 $P$ 关于 $Q$ 的交叉熵（Cross Entropy）与库尔贝克–莱布勒散度（Kullback–Leibler Divergence，简称 KL 散度）分别为

$$
H\left(P, Q\right) = -\sum_x P\left(x\right)\ln Q\left(x\right), \qquad D_{\mathrm{KL}}\left(P \| Q\right) = \sum_x P\left(x\right)\ln\frac{P\left(x\right)}{Q\left(x\right)}.
$$ {#eq-prob-kl}

  对于绝对连续分布，将求和换为积分并用密度函数替代即可；更一般地，借助拉东–尼科迪姆导数可统一写为 $D_{\mathrm{KL}}\left(P \| Q\right) = \EE_P\left[\ln \frac{\mathrm{d} P}{\mathrm{d} Q}\right]$。显然三者满足恒等式

$$
H\left(P, Q\right) = H\left(P\right) + D_{\mathrm{KL}}\left(P \| Q\right).
$$ {#eq-prob-ce-kl}
:::

KL 散度最基本的性质是其非负性与零点唯一性，即著名的吉布斯不等式。

::: theorem {#thm-prob-gibbs title="吉布斯不等式（Gibbs' Inequality）"}
对任意满足 $P \ll Q$ 的概率分布 $P$ 与 $Q$，恒有

$$
D_{\mathrm{KL}}\left(P \| Q\right) \geq 0,
$$ {#eq-prob-gibbs}

  且等号成立当且仅当 $P = Q$（几乎处处相等）。等价地，交叉熵满足 $H\left(P, Q\right) \geq H\left(P\right)$。
:::

::: proof
令集合 $S = \left\{x \mid P\left(x\right) > 0\right\}$（连续情形用密度 $p\left(x\right) > 0$ 的支撑集替代）。由 $P \ll Q$ 知在 $S$ 上 $Q\left(x\right) > 0$。注意到实函数 $\varphi\left(u\right) = -\ln u$ 在 $\left(0, +\infty\right)$ 上严格凸（二阶导数 $\varphi''\left(u\right) = u^{-2} > 0$），且有等价初等切线不等式 $-\ln u \geq 1 - u$（等号当且仅当 $u = 1$）。对随机变量 $U = Q\left(X\right) / P\left(X\right)$（$X \sim P$）应用琴生不等式（@ref(thm-prob-jensen)）：

$$
\begin{aligned}
D_{\mathrm{KL}}\left(P \| Q\right) &= \sum_{x \in S} P\left(x\right) \left(-\ln \frac{Q\left(x\right)}{P\left(x\right)}\right) \\
  &\geq -\ln\left(\sum_{x \in S} P\left(x\right) \frac{Q\left(x\right)}{P\left(x\right)}\right) \\
  &= -\ln\left(\sum_{x \in S} Q\left(x\right)\right) \\
  &\geq -\ln 1 \\
  &= 0,
\end{aligned}
$$ {numbered=false}

  其中最后一步用到了 $\displaystyle \sum_{x \in S} Q\left(x\right) \leq \sum_x Q\left(x\right) = 1$。由 $-\ln u$ 的严格凸性，第一个等号成立当且仅当 $Q\left(x\right)/P\left(x\right)$ 在 $S$ 上为常数 $c$；结合第二个等号 $\displaystyle \sum_{x \in S} Q\left(x\right) = 1$ 得 $c = 1$ 且在 $S^c$ 上 $Q\left(x\right) = 0$，即 $P = Q$。连续情形将求和替换为积分，证明完全相同。
:::

由@ref(eq-prob-ce-kl)可见，当真实数据分布 $P$ 固定时，最小化交叉熵 $H\left(P, Q_\theta\right)$ 与最小化 KL 散度 $D_{\mathrm{KL}}\left(P \| Q_\theta\right)$ 完全等价——这正是分类神经网络采用交叉熵损失以及极大似然估计（MLE）背后的信息论原理。必须注意的是，KL 散度一般不对称（$D_{\mathrm{KL}}\left(P \| Q\right) \neq D_{\mathrm{KL}}\left(Q \| P\right)$），也不满足三角不等式，因此它是一种统计散度而非严格意义下的度量空间距离。

### 互信息与常见概率分布距离对照

在二维随机变量 $\left(X, Y\right)$ 上，互信息（Mutual Information）定义为联合分布 $P_{X,Y}$ 与边缘乘积分布 $P_X \otimes P_Y$ 之间的 KL 散度：

$$
I\left(X; Y\right) = D_{\mathrm{KL}}\left(P_{X,Y} \| P_X \otimes P_Y\right) = H\left(X\right) - H\left(X \mid Y\right) = H\left(Y\right) - H\left(Y \mid X\right).
$$ {#eq-prob-mutual-info}

直接由吉布斯不等式（@ref(thm-prob-gibbs)）立得 $I\left(X; Y\right) \geq 0$，且 $I\left(X; Y\right) = 0$ 当且仅当 $P_{X,Y} = P_X \otimes P_Y$，即 $X$ 与 $Y$ 相互独立。与仅捕获线性关系的皮尔逊相关系数不同，互信息能全面刻画任意非线性的统计相依性。

当两分布的支撑集互不重叠时，KL 散度发散为 $+\infty$，在生成式建模与马尔可夫链混合时间分析中常需引入对称或基于最优传输的距离指标。五类核心概率分布散度与距离的数学性质汇总于@ref(tab-prob-divergences)。

::: table {#tab-prob-divergences caption="常见概率分布散度与距离度量对照"}
| **度量 / 散度** | **数学表达式（离散或一般形式）** | **核心性质与典型应用** |
| --- | --- | --- |
| KL 散度 | $\displaystyle \sum P\left(x\right)\ln\frac{P\left(x\right)}{Q\left(x\right)}$ | 非对称、非度量；MLE 与变分推断（ELBO） |
| JS 散度 | $\frac{1}{2}D_{\mathrm{KL}}\left(P \Vert M\right) + \frac{1}{2}D_{\mathrm{KL}}\left(Q \Vert M\right)$（$M = \frac{P + Q}{2}$） | 对称、有界于 $\left[0, \ln 2\right]$；原始 GAN 目标 |
| 全变差距离（TV） | $\displaystyle \sup_{A \in \mathcal{F}} \left\lvert P\left(A\right) - Q\left(A\right) \right\rvert = \frac{1}{2}\sum \left\lvert P\left(x\right) - Q\left(x\right) \right\rvert$ | 严格度量、有界于 $\left[0, 1\right]$；马尔可夫链混合时间 |
| 海林格距离 | $\displaystyle \sqrt{\frac{1}{2}\sum \left(\sqrt{P\left(x\right)} - \sqrt{Q\left(x\right)}\right)^2}$ | 对称度量、与乘积分布相容、渐近效率分析 |
| 瓦瑟斯坦距离（$W_1$） | $\inf_{\gamma \in \Pi\left(P, Q\right)} \EE_{\left(x, y\right) \sim \gamma}\left[\left\lVert x - y \right\rVert\right]$ | 最优传输严格度量，支撑不交时仍连续（WGAN） |
:::
