---
id: ch-it-continuous-rd
title: "连续信息论、高斯信道与率失真理论"
---

# 连续信息论、高斯信道与率失真理论

前两章聚焦于离散字母表上的无损压缩与离散信道通信。然而，现实世界中的物理信号（如无线电磁波、声学语音与图像像素）本质上是连续实值随机变量。对连续分布直接套用离散熵会面临发散难题，由此引出微分熵、高斯最大熵定理与熵功率不等式；将其应用于加性高斯白噪声信道，便导出通信工程中最负盛名的香农–哈特利定理与注水功率分配算法。进一步地，任何连续信源若要求绝对无失真传输都需要无穷大比特率，因此必须在允许一定失真的框架下重新界定压缩极限——这正是香农率失真理论的核心内容[@cover-thomas; @mackay-info]。

## 微分熵、高斯最大熵与熵功率不等式 {#sec-it-diff-entropy}

### 微分熵、量化关系与坐标变换

::: definition {#def-it-diff-entropy title="微分熵（Differential Entropy）"}
设连续随机变量 $X$（或随机向量 $\mathbf{X} \in \RR^d$）具有概率密度函数 $f\left(x\right)$，其微分熵定义为（当积分存在时）

$$
h\left(X\right) \coloneqq -\int_{\supp\left(f\right)} f\left(x\right)\log f\left(x\right) \dif x = \mathbb{E}\left[-\log f\left(X\right)\right].
$$ {#eq-it-diff-entropy}

  采用自然对数时单位为 nat，采用以 $2$ 为底的对数时单位为 bit。类似地，连续条件微分熵与互信息分别定义为 $\displaystyle h\left(X \mid Y\right) = -\iint f\left(x, y\right)\log f\left(x \mid y\right) \dif x \dif y$ 与 $I\left(X; Y\right) = h\left(X\right) - h\left(X \mid Y\right) = D_{\mathrm{KL}}\bigl(f_{X, Y} \,\|\, f_X f_Y\bigr)$。
:::

虽然微分熵在形式上与香农熵极其相似，但两者存在本质差异：

1. 可取负值：因为概率密度函数可以大于 $1$，微分熵没有非负性约束。例如 $X \sim \mathcal{U}\left(0, 0.1\right)$ 的微分熵为 $h\left(X\right) = \log_2 0.1 \approx -3.3219$ bit；

2. 与离散量化的联系：若将连续变量 $X$ 按步长 $\Delta > 0$ 均匀量化为离散变量 $X_\Delta$，在密度黎曼可积等正则条件下有

$$
H\left(X_\Delta\right) = h\left(X\right) + \log\frac{1}{\Delta} + o\left(1\right) \qquad \left(\Delta \to 0^+\right),
$$ {#eq-it-quantization-entropy}

  表明描述连续随机变量至精度 $\Delta$ 所需的比特数随 $\Delta \to 0^+$ 以 $\log\left(1/\Delta\right)$ 发散，而微分熵恰为其有限偏移常数；

3. 坐标变换法则：对平移不变（$h\left(X + b\right) = h\left(X\right)$），但对缩放敏感。对标量 $a \neq 0$ 有 $h\left(a X + b\right) = h\left(X\right) + \log\left\lvert a \right\rvert$；对可逆矩阵 $\mathbf{A} \in \RR^{d \times d}$ 有 $h\left(\mathbf{A}\mathbf{X} + \mathbf{b}\right) = h\left(\mathbf{X}\right) + \log\left\lvert \det\mathbf{A} \right\rvert$；更一般地，对可微一一映射 $\mathbf{Y} = g\left(\mathbf{X}\right)$，由变量替换密度公式 $f_{\mathbf{Y}}\left(g\left(\mathbf{x}\right)\right) = f_{\mathbf{X}}\left(\mathbf{x}\right)/\left\lvert \det\mathbf{J}_g\left(\mathbf{x}\right) \right\rvert$ 立得

$$
h\left(\mathbf{Y}\right) = h\left(\mathbf{X}\right) + \mathbb{E}\left[\log\left\lvert \det\mathbf{J}_g\left(\mathbf{X}\right) \right\rvert\right].
$$ {#eq-it-diff-entropy-transform}

  值得注意的是，在计算连续互信息 $I\left(X; Y\right)$ 与连续 KL 散度 $D_{\mathrm{KL}}\left(P \,\|\, Q\right)$ 时，雅可比行列式因子在比值中精确抵消，因此互信息与 KL 散度在任意可逆光滑坐标变换下严格保持不变且恒非负！

常见连续概率分布的微分熵（自然对数单位）汇总于@ref(tab-it-cont-entropy)。

::: table {#tab-it-cont-entropy caption="常见连续概率分布的微分熵（以自然对数 $\\ln$ 计，单位 nat）"}
| **概率分布** | **概率密度函数** | **微分熵 $h\left(X\right)$** |
| --- | --- | --- |
| 均匀分布 $\mathcal{U}\left(a, b\right)$ | $\frac{1}{b - a}\;\left(a < x < b\right)$ | $\ln\left(b - a\right)$ |
| 指数分布 $\operatorname{Exponential}\left(\lambda\right)$ | $\lambda\mathrm{e}^{-\lambda x}\;\left(x \geq 0\right)$ | $1 - \ln\lambda$ |
| 拉普拉斯分布 $\operatorname{Laplace}\left(\mu, b\right)$ | $\frac{1}{2 b}\mathrm{e}^{-\left\lvert x - \mu \right\rvert/b}$ | $1 + \ln\left(2 b\right)$ |
| 正态分布 $\mathcal{N}\left(\mu, \sigma^2\right)$ | $\frac{1}{\sqrt{2\pi\sigma^2}}\mathrm{e}^{-\left(x - \mu\right)^2/\left(2\sigma^2\right)}$ | $\frac{1}{2}\ln\left(2\pi\mathrm{e}\sigma^2\right)$ |
| 多元高斯分布 $\mathcal{N}\left(\boldsymbol{\mu}, \boldsymbol{\Sigma}\right)$ | $\left(2\pi\right)^{-d/2}\left(\det\boldsymbol{\Sigma}\right)^{-1/2}\mathrm{e}^{-\frac{1}{2}\left(\mathbf{x} - \boldsymbol{\mu}\right)^{\mathsf{T}}\boldsymbol{\Sigma}^{-1}\left(\mathbf{x} - \boldsymbol{\mu}\right)}$ | $\frac{1}{2}\ln\bigl(\left(2\pi\mathrm{e}\right)^d \det\boldsymbol{\Sigma}\bigr)$ |
:::

### 高斯最大熵定理、多元高斯信息量与熵功率不等式

在所有具有给定二阶矩（协方差矩阵）的连续分布中，高斯分布具有最大的微分熵。这一极值性质是推导高斯信道容量与高斯率失真函数的核心引擎。

::: theorem {#thm-it-gauss-max-entropy title="高斯分布的最大微分熵性质"}
设连续随机向量 $\mathbf{X} \in \RR^d$ 具有均值 $\boldsymbol{\mu}$ 与正定协方差矩阵 $\boldsymbol{\Sigma} = \mathbb{E}\left[\left(\mathbf{X} - \boldsymbol{\mu}\right)\left(\mathbf{X} - \boldsymbol{\mu}\right)^{\mathsf{T}}\right]$，其概率密度为 $p\left(\mathbf{x}\right)$。则（以自然对数计）

$$
h\left(\mathbf{X}\right) \leq \frac{1}{2}\ln\bigl(\left(2\pi\mathrm{e}\right)^d \det\boldsymbol{\Sigma}\bigr),
$$ {#eq-it-gauss-max-entropy}

  等号成立当且仅当 $\mathbf{X} \sim \mathcal{N}\left(\boldsymbol{\mu}, \boldsymbol{\Sigma}\right)$ 几乎处处成立。特别地，一维情形有 $h\left(X\right) \leq \frac{1}{2}\ln\left(2\pi\mathrm{e}\sigma^2\right)$。
:::

::: proof
构造与 $\mathbf{X}$ 具有相同均值 $\boldsymbol{\mu}$ 与协方差矩阵 $\boldsymbol{\Sigma}$ 的多元高斯密度 $q\left(\mathbf{x}\right)$。利用 $\ln q\left(\mathbf{x}\right) = -\frac{1}{2}\ln\bigl(\left(2\pi\right)^d\det\boldsymbol{\Sigma}\bigr) - \frac{1}{2}\left(\mathbf{x} - \boldsymbol{\mu}\right)^{\mathsf{T}}\boldsymbol{\Sigma}^{-1}\left(\mathbf{x} - \boldsymbol{\mu}\right)$ 及矩阵迹的循环不变性，计算交叉熵：

$$
\begin{aligned}
-\EE_p\left[\ln q\left(\mathbf{X}\right)\right]
    &= \frac{1}{2}\ln\bigl(\left(2\pi\right)^d\det\boldsymbol{\Sigma}\bigr) + \frac{1}{2}\tr\Bigl(\boldsymbol{\Sigma}^{-1}\EE_p\bigl[\left(\mathbf{X} - \boldsymbol{\mu}\right)\left(\mathbf{X} - \boldsymbol{\mu}\right)^{\mathsf{T}}\bigr]\Bigr) \\
    &= \frac{1}{2}\ln\bigl(\left(2\pi\right)^d\det\boldsymbol{\Sigma}\bigr) + \frac{1}{2}\tr\left(\mathbf{I}_d\right) = \frac{1}{2}\ln\bigl(\left(2\pi\mathrm{e}\right)^d\det\boldsymbol{\Sigma}\bigr) = h\left(q\right).
\end{aligned}
$$ {numbered=false}

  由吉布斯不等式（@ref(thm-it-gibbs)），$0 \leq D_{\mathrm{KL}}\left(p \,\|\, q\right) = -h\left(p\right) - \EE_p\left[\ln q\left(\mathbf{X}\right)\right] = h\left(q\right) - h\left(p\right)$，立得@ref(eq-it-gauss-max-entropy)，且等号当且仅当 $p = q$ 几乎处处成立。
:::

例如在均值 $0$、方差 $1$ 的一维分布中，高斯分布的微分熵约为 $1.4189$ nat，严格高于同方差拉普拉斯分布（约 $1.3466$ nat）与均匀分布 $\mathcal{U}\left(-\sqrt{3}, \sqrt{3}\right)$（约 $1.2425$ nat）。进一步地，利用多元高斯微分熵公式可直接写出多元高斯分布的两大核心信息量公式（均以自然对数计）：

1. 联合高斯随机向量 $\mathbf{X}, \mathbf{Y}$ 的互信息：记拼接向量 $\left(\mathbf{X}^{\mathsf{T}}, \mathbf{Y}^{\mathsf{T}}\right)^{\mathsf{T}}$ 的联合协方差矩阵为 $\boldsymbol{\Sigma}_{\mathbf{X}\mathbf{Y}}$，则

$$
I\left(\mathbf{X}; \mathbf{Y}\right) = h\left(\mathbf{X}\right) + h\left(\mathbf{Y}\right) - h\left(\mathbf{X}, \mathbf{Y}\right) = \frac{1}{2}\ln\frac{\det\boldsymbol{\Sigma}_{\mathbf{X}}\det\boldsymbol{\Sigma}_{\mathbf{Y}}}{\det\boldsymbol{\Sigma}_{\mathbf{X}\mathbf{Y}}}.
$$ {#eq-it-mv-gauss-mi}

2. 两个 $d$ 维正定多元高斯分布 $P = \mathcal{N}\left(\boldsymbol{\mu}_P, \boldsymbol{\Sigma}_P\right)$ 与 $Q = \mathcal{N}\left(\boldsymbol{\mu}_Q, \boldsymbol{\Sigma}_Q\right)$ 之间的 KL 散度：

$$
D_{\mathrm{KL}}\left(P \,\|\, Q\right) = \frac{1}{2}\left[\tr\left(\boldsymbol{\Sigma}_Q^{-1}\boldsymbol{\Sigma}_P\right) + \left(\boldsymbol{\mu}_Q - \boldsymbol{\mu}_P\right)^{\mathsf{T}}\boldsymbol{\Sigma}_Q^{-1}\left(\boldsymbol{\mu}_Q - \boldsymbol{\mu}_P\right) - d + \ln\frac{\det\boldsymbol{\Sigma}_Q}{\det\boldsymbol{\Sigma}_P}\right].
$$ {#eq-it-mv-gauss-kl}

  当 $d = 1$ 时退化为 $D_{\mathrm{KL}}\left(P \,\|\, Q\right) = \ln\frac{\sigma_Q}{\sigma_P} + \frac{\sigma_P^2 + \left(\mu_P - \mu_Q\right)^2}{2\sigma_Q^2} - \frac{1}{2}$。在高维数值计算中，应避免显式求逆 $\boldsymbol{\Sigma}_Q^{-1}$ 与直接计算行列式（以防数值溢出与病态放大），而是采用 Cholesky 分解 $\boldsymbol{\Sigma}_P = \mathbf{L}_P \mathbf{L}_P^{\mathsf{T}}$、$\boldsymbol{\Sigma}_Q = \mathbf{L}_Q \mathbf{L}_Q^{\mathsf{T}}$，借由对数行列式 $\displaystyle \ln\det\boldsymbol{\Sigma} = 2\sum_i \ln L_{ii}$ 以及下三角方程组求解 $\mathbf{L}_Q \mathbf{A} = \mathbf{L}_P$（得 $\tr\left(\boldsymbol{\Sigma}_Q^{-1}\boldsymbol{\Sigma}_P\right) = \left\lVert \mathbf{A} \right\rVert_{\mathrm{F}}^2$）与 $\mathbf{L}_Q \mathbf{b} = \boldsymbol{\mu}_Q - \boldsymbol{\mu}_P$（得二次型 $\left\lVert \mathbf{b} \right\rVert_2^2$）来稳定计算。

对于独立随机向量的和，其方差满足直接可加性，而微分熵却并不直接相加。为了刻画独立和的微分熵下界，香农引入了熵功率的概念。

::: theorem {#thm-it-epi title="熵功率不等式（Entropy Power Inequality, EPI）"}
对 $d$ 维连续随机向量 $\mathbf{X}$，在自然对数定义下称 $N\left(\mathbf{X}\right) \coloneqq \frac{1}{2\pi\mathrm{e}}\exp\left(\frac{2}{d} h\left(\mathbf{X}\right)\right)$ 为 $\mathbf{X}$ 的熵功率（即与 $\mathbf{X}$ 具有相同微分熵的各向同性高斯向量的单分量方差）。对任意两个相互独立的 $d$ 维连续随机向量 $\mathbf{X}, \mathbf{Y}$，恒有

$$
N\left(\mathbf{X} + \mathbf{Y}\right) \geq N\left(\mathbf{X}\right) + N\left(\mathbf{Y}\right),
$$ {#eq-it-epi}

  等号成立当且仅当 $\mathbf{X}, \mathbf{Y}$ 均为高斯向量且协方差矩阵成正比。
:::

## 高斯信道与注水算法 {#sec-it-awgn-waterfilling}

### 加性高斯白噪声信道与香农–哈特利定理

加性高斯白噪声（AWGN）信道是连续时间与离散时间物理层通信最核心的基准模型。

::: theorem {#thm-it-awgn-capacity title="离散时间高斯信道容量与香农–哈特利定理"}
1. 考虑实值离散时间 AWGN 信道 $Y = X + N$，其中加性噪声 $N \sim \mathcal{N}\left(0, \sigma_N^2\right)$ 与输入 $X$ 独立，且输入满足平均功率约束 $\mathbb{E}\left[X^2\right] \leq P$。该信道的容量为

$$
C = \max_{\mathbb{E}\left[X^2\right] \leq P} I\left(X; Y\right) = \frac{1}{2}\log_2\left(1 + \frac{P}{\sigma_N^2}\right)\quad\text{（bit/次信道使用）}.
$$ {#eq-it-awgn-discrete}

2. 对于带宽为 $B$（Hz）、双边噪声功率谱密度为 $N_0 / 2$（总带内噪声功率 $N = N_0 B$）、平均发射功率受限于 $P$ 的连续时间理想带限 AWGN 信道，每秒可传输 $2 B$ 个独立实值采样，由此导出著名的香农–哈特利（Shannon–Hartley）定理：

$$
C = B\log_2\left(1 + \mathrm{SNR}\right) = B\log_2\left(1 + \frac{P}{N_0 B}\right)\quad\text{（bit/s）},
$$ {#eq-it-shannon-hartley}

其中 $\mathrm{SNR}$ 为线性信噪比，与分贝值 $\mathrm{SNR}_{\mathrm{dB}}$ 的换算关系为 $\mathrm{SNR} = 10^{\mathrm{SNR}_{\mathrm{dB}}/10}$。
:::

::: proof
因噪声 $N$ 与输入 $X$ 独立，利用微分熵的平移不变性得 $h\left(Y \mid X\right) = h\left(X + N \mid X\right) = h\left(N \mid X\right) = h\left(N\right) = \frac{1}{2}\log_2\left(2\pi\mathrm{e}\sigma_N^2\right)$。另一方面，输出信号的二阶矩满足

$$
\operatorname{Var}\left(Y\right) \leq \mathbb{E}\left[Y^2\right] = \mathbb{E}\left[X^2\right] + 2\mathbb{E}\left[X\right]\mathbb{E}\left[N\right] + \mathbb{E}\left[N^2\right] \leq P + \sigma_N^2.
$$ {numbered=false}

  应用高斯最大微分熵定理（@ref(thm-it-gauss-max-entropy)），有 $h\left(Y\right) \leq \frac{1}{2}\log_2\bigl(2\pi\mathrm{e}\left(P + \sigma_N^2\right)\bigr)$，两式相减即得

$$
I\left(X; Y\right) = h\left(Y\right) - h\left(N\right) \leq \frac{1}{2}\log_2\left(1 + \frac{P}{\sigma_N^2}\right).
$$ {numbered=false}

  当取零均值高斯输入 $X \sim \mathcal{N}\left(0, P\right)$ 时，输出 $Y \sim \mathcal{N}\left(0, P + \sigma_N^2\right)$，所有不等式同时取等号，由此证得@ref(eq-it-awgn-discrete)。由奈奎斯特–香农采样定理，带宽 $B$ Hz 的带限信道在时长 $T$ 内具有约 $2 B T$ 个独立实值正交自由度，每个自由度的噪声方差为 $N_0 / 2$、平均分配信号功率为 $P / \left(2 B\right)$，故单位时间容量为 $2 B \cdot \frac{1}{2}\log_2\bigl(1 + \frac{P/\left(2 B\right)}{N_0 / 2}\bigr) = B\log_2\bigl(1 + \frac{P}{N_0 B}\bigr)$。
:::

观察香农–哈特利公@ref(eq-it-shannon-hartley)在极限带宽下的行为极具启发性：当固定总发射功率 $P$ 与噪声谱密度 $N_0$ 而令带宽 $B \to +\infty$ 时，总噪声功率 $N_0 B$ 同步增长，利用 $\displaystyle \lim_{u \to 0}\frac{\ln\left(1 + u\right)}{u} = 1$ 得无限带宽香农极限：

$$
\begin{aligned}
C_\infty &= \lim_{B \to +\infty} B\log_2\left(1 + \frac{P}{N_0 B}\right) \\
  &= \frac{P}{N_0 \ln 2} \\
  &\approx 1.4427\,\frac{P}{N_0}\quad\text{（bit/s）}.
\end{aligned}
$$ {numbered=false}

由此立得可靠通信所需的最低每比特能量噪声比（香农功率极限）：$\frac{E_b}{N_0} = \frac{P / C_\infty}{N_0} \geq \ln 2 \approx -1.59\text{ dB}$。

### 并行高斯信道与注水功率分配

在实际多载波通信（如 OFDM）或带色噪声高斯信道中，系统可分解为 $k$ 个相互独立的并行实值高斯子信道：$Y_j = X_j + N_j$（$j = 1, \dots, k$），其中 $N_j \sim \mathcal{N}\left(0, \sigma_j^2\right)$ 相互独立，且所有子信道共享总功率预算 $\displaystyle \sum_{j=1}^k \mathbb{E}\left[X_j^2\right] = \sum_{j=1}^k P_j \leq P$（$P_j \geq 0$）。此时容量求解化为如下凸优化问题：

$$
C = \max_{\substack{P_j \geq 0 \\ \sum_{j=1}^k P_j \leq P}} \frac{1}{2}\sum_{j=1}^k \log_2\left(1 + \frac{P_j}{\sigma_j^2}\right).
$$ {#eq-it-waterfilling-opt}

::: theorem {#thm-it-waterfilling title="注水功率分配定理（Water-Filling Algorithm）"}
优化问题 @ref(eq-it-waterfilling-opt)的唯一最优功率分配由“注水”法则给出：

$$
P_j^* = \left(\nu - \sigma_j^2\right)^+ \coloneqq \max\left\{0,\; \nu - \sigma_j^2\right\}, \qquad j = 1, \dots, k,
$$ {#eq-it-waterfilling}

  其中唯一水位常数 $\nu > 0$ 由总功率平衡方程 $\displaystyle \sum_{j=1}^k \left(\nu - \sigma_j^2\right)^+ = P$ 确定。
:::

::: proof
目标函数关于 $\left(P_1, \dots, P_k\right)$ 严格凹，约束为线性不等式，故 KKT 条件为全局最优的充要条件。构造拉格朗日函数（以自然对数计，不影响最优解）：

$$
\mathcal{L}\left(P_1, \dots, P_k, \lambda, \mu_1, \dots, \mu_k\right) = \frac{1}{2}\sum_{j=1}^k \ln\left(1 + \frac{P_j}{\sigma_j^2}\right) - \lambda\left(\sum_{j=1}^k P_j - P\right) + \sum_{j=1}^k \mu_j P_j,
$$ {numbered=false}

  其中 $\lambda \geq 0$、$\mu_j \geq 0$。驻点条件给出 $\frac{1}{2\left(\sigma_j^2 + P_j\right)} = \lambda - \mu_j$，结合互补松弛条件 $\mu_j P_j = 0$：若 $P_j > 0$，则 $\mu_j = 0$，故 $\sigma_j^2 + P_j = \frac{1}{2\lambda} \eqqcolon \nu$；若 $P_j = 0$，则 $\frac{1}{2\sigma_j^2} = \lambda - \mu_j \leq \lambda$，即 $\sigma_j^2 \geq \nu$。合写两种情况即得@ref(eq-it-waterfilling)。
:::

几何上，想象将各子信道的噪声方差 $\sigma_j^2$ 视作容器底部高低不平的台阶，向容器中注入总体积为 $P$ 的水：水位将稳定在统一高度 $\nu$，噪声越低（信道条件越好）的子信道分得越多功率，而噪声高于水位 $\nu$ 的劣质子信道则不分配任何功率。这与直觉中“补偿弱信道”的想法恰恰相反，体现了最大化总信息吞吐量的边际收益均等原则。

## 率失真理论与有损压缩 {#sec-it-rate-distortion}

### 失真度量与香农率失真定理

对于图像、音频、视频或连续实值信源，无损恢复既不必要也在数学上代价高昂（甚至需无穷比特率）。率失真理论（Rate–Distortion Theory）研究的核心问题是：在允许重建数据 $\hat{X}$ 与原始信源 $X$ 之间的平均失真不超过给定阈值 $D$ 的前提下，描述信源所需的最低渐近信息速率是多少？

设信源字母表为 $\mathcal{X}$，重建字母表为 $\hat{\mathcal{X}}$，单字母非负失真函数记为 $d \colon \mathcal{X} \times \hat{\mathcal{X}} \to \left[0, +\infty\right)$，序列失真取逐符号平均 $\displaystyle d\left(x^n, \hat{x}^n\right) = \frac{1}{n}\sum_{i=1}^n d\left(x_i, \hat{x}_i\right)$。常见失真度量汇总于@ref(tab-it-distortion-measures)。

::: table {#tab-it-distortion-measures caption="率失真理论中的常见失真度量"}
| **失真度量名称** | **数学表达式 $d\left(x, \hat{x}\right)$** | **典型应用场景** |
| --- | --- | --- |
| 汉明失真（Hamming） | $\mathbf{1}_{\left\{x \neq \hat{x}\right\}}$ | 离散符号错误率控制、二元信源 |
| 均方误差（Squared Error） | $\left(x - \hat{x}\right)^2$ | 连续信号、高斯信源、音频与图像压缩 |
| 绝对误差（Absolute Error） | $\left\lvert x - \hat{x} \right\rvert$ | 拉普拉斯信源、鲁棒量化 |
| 加权二次误差 | $\left(\mathbf{x} - \hat{\mathbf{x}}\right)^{\mathsf{T}}\mathbf{W}\left(\mathbf{x} - \hat{\mathbf{x}}\right)$ | 多维信号、频域感知加权 |
| 感知失真（Perceptual） | $\left\lVert \phi\left(\mathbf{x}\right) - \phi\left(\hat{\mathbf{x}}\right) \right\rVert^2$ | 深度学习神经压缩与视觉质量优化 |
:::

::: definition {#def-it-rate-distortion title="信息率失真函数（Rate–Distortion Function）"}
对于独立同分布信源 $X \sim p\left(x\right)$ 与有界失真函数 $d\left(x, \hat{x}\right)$，信息率失真函数定义为在满足平均失真约束的所有测试信道 $p\left(\hat{x} \mid x\right)$ 上的最小互信息：

$$
R\left(D\right) \coloneqq \min_{\substack{p\left(\hat{x} \mid x\right): \\ \mathbb{E}\left[d\left(X, \hat{X}\right)\right] \leq D}} I\left(X; \hat{X}\right).
$$ {#eq-it-rd-func}
:::

香农率失真定理指出：信息率失真函数 $R\left(D\right)$ 精确等于满足平均失真不超过 $D$ 的最低可达有损编码速率；它关于 $D$ 单调非增、凸且连续，并在最大有效失真 $D_{\max} \coloneqq \min_{\hat{x}}\mathbb{E}\left[d\left(X, \hat{x}\right)\right]$ 处降至 $0$。注意@ref(eq-it-rd-func)与信道容量 $C = \max_{p\left(x\right)} I\left(X; Y\right)$ 构成优美的数学对偶：信道容量在给定信道 $p\left(y \mid x\right)$ 下关于输入分布 $p\left(x\right)$ 最大化互信息，而率失真函数在给定信源 $p\left(x\right)$ 下关于条件分布 $p\left(\hat{x} \mid x\right)$ 最小化互信息。

### 二元与高斯信源的率失真函数

::: theorem {#thm-it-rd-binary-gauss title="公平二元信源与高斯信源的率失真函数"}
1. 设 $X \sim \operatorname{Bernoulli}\left(0.5\right)$，失真为汉明失真 $d\left(x, \hat{x}\right) = \mathbf{1}_{\left\{x \neq \hat{x}\right\}}$，则

$$
R\left(D\right) = \begin{cases} 1 - h_2\left(D\right), & 0 \leq D \leq 0.5, \\ 0, & D \geq 0.5. \end{cases}
$$ {#eq-it-rd-binary}

2. 设高斯信源 $X \sim \mathcal{N}\left(0, \sigma^2\right)$，失真为均方误差 $d\left(x, \hat{x}\right) = \left(x - \hat{x}\right)^2$，则

$$
R\left(D\right) = \begin{cases} \frac{1}{2}\log_2\frac{\sigma^2}{D}, & 0 < D < \sigma^2, \\ 0, & D \geq \sigma^2. \end{cases}
$$ {#eq-it-rd-gauss}

等价地，给定速率 $R \geq 0$ 时的最小可达均方失真为失真率函数 $D\left(R\right) = \sigma^2 2^{-2 R}$。
:::

::: proof
对公平二元信源，当 $D \geq 0.5$ 时，恒输出常值 $\hat{X} \equiv 0$ 即满足 $\mathbb{E}\left[d\left(X, \hat{X}\right)\right] = 0.5 \leq D$ 且 $I\left(X; \hat{X}\right) = 0$。当 $0 \leq D \leq 0.5$ 时，令错误指示变量 $E \coloneqq X \oplus \hat{X}$，则 $\mathbb{P}\left(E = 1\right) = \mathbb{E}\left[d\left(X, \hat{X}\right)\right] \leq D$。利用条件化减熵与 $h_2$ 在 $\left[0, 0.5\right]$ 上单调递增，有

$$
I\left(X; \hat{X}\right) = H\left(X\right) - H\left(X \mid \hat{X}\right) = 1 - H\left(E \mid \hat{X}\right) \geq 1 - H\left(E\right) \geq 1 - h_2\left(D\right).
$$ {numbered=false}

  为证下界可达，反向构造联合分布：令 $\hat{X} \sim \operatorname{Bernoulli}\left(0.5\right)$ 与 $E \sim \operatorname{Bernoulli}\left(D\right)$ 相互独立，并设 $X = \hat{X} \oplus E$（即测试信道为翻转概率 $D$ 的 BSC），直接验算得 $X \sim \operatorname{Bernoulli}\left(0.5\right)$、$\mathbb{P}\left(X \neq \hat{X}\right) = D$ 且 $I\left(X; \hat{X}\right) = 1 - h_2\left(D\right)$。

  对高斯信源，若 $D \geq \sigma^2$，令 $\hat{X} \equiv 0$ 即得 $\mathbb{E}\left[X^2\right] = \sigma^2 \leq D$ 与 $R\left(D\right) = 0$。当 $0 < D < \sigma^2$ 时，由微分熵平移不变性、条件化减熵与高斯最大熵定理（@ref(thm-it-gauss-max-entropy)）：

$$
\begin{aligned}
I\left(X; \hat{X}\right) &= h\left(X\right) - h\left(X - \hat{X} \mid \hat{X}\right) \\
  &\geq h\left(X\right) - h\left(X - \hat{X}\right) \\
  &\geq \frac{1}{2}\log_2\left(2\pi\mathrm{e}\sigma^2\right) - \frac{1}{2}\log_2\left(2\pi\mathrm{e} D\right) \\
  &= \frac{1}{2}\log_2\frac{\sigma^2}{D},
\end{aligned}
$$ {numbered=false}

  其中用到了 $\operatorname{Var}\left(X - \hat{X}\right) \leq \mathbb{E}\left[\left(X - \hat{X}\right)^2\right] \leq D$。反向测试信道取独立高斯变量 $\hat{X} \sim \mathcal{N}\left(0, \sigma^2 - D\right)$ 与 $N \sim \mathcal{N}\left(0, D\right)$ 并令 $X = \hat{X} + N$，即可精确达到上述下界。
:::

由@ref(eq-it-rd-gauss)可见，对连续高斯信源，每增加 $1$ bit/样本的编码速率，理论最小均方误差下降为原来的 $1/4$（即约 $6.02$ dB 的信噪比增益）；而当 $D \to 0^+$ 时 $R\left(D\right) \to +\infty$，印证了连续信源无法以有限速率实现零失真压缩。更一般地，对任意具有微分熵 $h\left(X\right)$ 的连续信源，上述证明的第一行立刻导出香农下界（Shannon Lower Bound）：$R\left(D\right) \geq h\left(X\right) - \frac{1}{2}\log_2\left(2\pi\mathrm{e} D\right)$。

### 拉格朗日优化与反向注水算法

对一般离散信源，引入乘子 $\beta \geq 0$（代表斜率 $\beta = -R'\left(D\right)$，以自然对数计）极小化拉格朗日泛函 $\mathcal{L} = I\left(X; \hat{X}\right) + \beta \mathbb{E}\left[d\left(X, \hat{X}\right)\right]$。固定输出边缘分布 $q\left(\hat{x}\right)$ 对条件分布 $p\left(\hat{x} \mid x\right)$ 求变分，得到具有玻尔兹曼–Softmax 形式的最优测试信道：

$$
\begin{aligned}
p\left(\hat{x} \mid x\right) &= \frac{q\left(\hat{x}\right)\,\mathrm{e}^{-\beta d\left(x, \hat{x}\right)}}{\sum_{\hat{x}'} q\left(\hat{x}'\right)\,\mathrm{e}^{-\beta d\left(x, \hat{x}'\right)}}, \\
q\left(\hat{x}\right) &= \sum_x p\left(x\right) p\left(\hat{x} \mid x\right).
\end{aligned}
$$ {#eq-it-rd-ba}

在@ref(eq-it-rd-ba)两式间交替迭代即构成率失真 Blahut–Arimoto 算法，扫描参数 $\beta \in \left(0, +\infty\right)$ 即可描出完整的率失真曲线。

进一步考虑由 $k$ 个独立高斯分量构成的并行信源 $X_i \sim \mathcal{N}\left(0, \lambda_i\right)$（$i = 1, \dots, k$），在总均方误差约束 $\displaystyle \sum_{i=1}^k D_i \leq D$ 下最小化总速率 $\displaystyle \sum_{i=1}^k \max\left\{0, \frac{1}{2}\log_2\left(\lambda_i / D_i\right)\right\}$。类似@ref(thm-it-waterfilling) 应用 KKT 条件，得到著名的反向注水定理（Reverse Water-Filling）：最优失真分配与总速率由统一失真阈值 $\theta > 0$ 决定：

$$
D_i^* = \min\left\{\lambda_i,\; \theta\right\}, \qquad R\left(D\right) = \frac{1}{2}\sum_{i=1}^k \max\left\{0,\; \log_2\frac{\lambda_i}{\theta}\right\},
$$ {#eq-it-reverse-waterfilling}

其中 $\theta$ 由 $\displaystyle \sum_{i=1}^k \min\left\{\lambda_i, \theta\right\} = D$ 唯一确定。对于协方差矩阵为 $\boldsymbol{\Sigma}$ 的一般相关多元高斯向量，先通过正交特征分解（主成分分析 PCA）解耦为方差等于特征值 $\lambda_1 \geq \cdots \geq \lambda_k$ 的独立主成分，再施加反向注水分配：方差大于 $\theta$ 的高能量主成分均被压缩至统一残差方差 $\theta$，而方差小于 $\theta$ 的微弱主成分则完全丢弃（分配 $0$ 比特速率）。这为变换编码（如 JPEG 的 DCT 变换）与主成分降维提供了严格的信息论基础。@ref(fig-it-waterfilling-rd)直观展示了并行高斯信道容量最大化中的正向注水功率分配与高斯信源率失真函数曲线。

![并行高斯信道的注水功率分配方案与高斯信源率失真函数 R(D)](../assets/figures/it_waterfilling_rd.png) {#fig-it-waterfilling-rd caption="并行高斯信道的注水功率分配方案与高斯信源率失真函数 R(D)"}
