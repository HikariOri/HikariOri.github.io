---
id: ch-rk-rasterizing-curves
title: "A Rasterizing Algorithm for Drawing Curves（论文精读）"
tags: ["rasterization", "curves", "bezier", "anti-aliasing"]
---

# A Rasterizing Algorithm for Drawing Curves（论文精读）

## 一句话总结

Alois Zingl 这篇 2012 年技术文档 [@zingl2012rasterizing] 把 Bresenham 式的误差增量思想 [@bresenham1965algorithm] 推广到隐式曲线：用 $e = f\left(x, y\right)$ 衡量像素到曲线的偏差，通过有限差分（数值差分基础参见 @ref(math-numerical-analysis::sec-na-num-diff, text="数值微分")）和加法/比较选择下一像素，从直线扩展到椭圆、二次/三次 Bézier、有理 Bézier、抗锯齿 [@wu1991efficient]、粗曲线和样条。

## 为什么阅读

- 这篇文章是理解「软件曲线光栅化」的一个非常实用的来源，比普通 Bresenham 直线教程覆盖更广。
- 它把隐式方程、前向差分、Bézier（曲线与几何表示基础参见 @ref(games101-geometry::sec-texel-post, text="GAMES101：几何") 与 @ref(math-numerical-analysis::sec-na-interpolation, text="插值与逼近")）、抗锯齿和曲线细分联系到同一个像素级框架里。
- 刚整理 @ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线") 与 @ref(games101-rasterization::sec-texel-post, text="GAMES101：光栅化") 时，光栅化章节只介绍了 DDA、Bresenham 和扫描线，这篇可以补上曲线光栅化的细节。

## 文章要解决的问题

### 背景

矢量图形使用几何基元表示形状，例如线、圆、椭圆和 Bézier 曲线。但显示器、打印机、绘图仪等输出设备最终都是离散像素或网格，所以连续曲线必须被光栅化。

Bresenham 直线算法的核心价值是：在没有乘法、除法和浮点运算的情况下，用整数加法和比较高效绘制直线。作者希望把这种思想扩展到更复杂的曲线。

### 核心问题

给定一条连续曲线，如何在离散像素网格上选择最合适的一串像素，使它们尽可能贴近真实曲线，同时仍然保持类似 Bresenham 直线算法的高效率？

更具体地说：

- 如何用统一方法处理直线、椭圆、Bézier、样条？
- 如何避免每个像素都重新计算完整曲线方程？
- 如何处理曲线转折、近似直线、尖点、自交、抗锯齿和粗线？

### 现有做法的不足

- 参数曲线可以通过逐步采样 $x(t),y(t)$ 绘制，但采样间隔不好控制，可能漏像素或重复像素。
- 递归细分能把曲线切成近似直线，但会引入近似误差和额外控制逻辑。
- 普通 Bresenham 只直接处理直线，不能直接覆盖椭圆、Bézier、旋转椭圆和复杂曲线。
- 精确距离曲线的抗锯齿计算会变得很复杂，例如二次 Bézier 的 offset curve 可达到六次。

## 文章结构

1. 从矢量图形、光栅化、隐式/参数方程、midpoint/Bresenham 和前向差分讲起。
2. 提出基于隐式方程误差 $e=f(x,y)$ 的通用光栅化决策。
3. 将方法应用到直线、椭圆和圆，并讨论 spurious pixel、扁椭圆和矩形包围椭圆。
4. 推导二次 Bézier、有理二次 Bézier、旋转椭圆和三次 Bézier 的误差与差分更新。
5. 扩展到抗锯齿、粗抗锯齿曲线和样条。
6. 在结论中归纳任意隐式多项式曲线的通用算法和复杂度。

## 核心观点

1. 曲线光栅化可以统一看作：在像素网格上沿着隐式方程 $f(x,y)=0$ 的零等值线前进。
2. 当前像素与曲线的偏差可以用误差值 $e=f(x,y)$ 表示，误差符号和大小用于选择下一像素。
3. 不必每个像素重新计算完整方程；只要维护误差和有限差分，就可以用加法更新。
4. 对多项式曲线，次数越高，需要维护的差分阶数越高，但每像素仍然主要是加法和比较。
5. 实际可用的曲线光栅化不仅是公式问题，还要处理梯度符号变化、曲线细分、自交、尖点、溢出和抗锯齿近似。

## 内容概述

### 整体思路

文章的抽象流程可以整理为：

```mermaid
flowchart TD
    A["连续曲线"] --> B["得到隐式方程 f(x,y)=0"]
    B --> C["初始化起点像素和误差 e"]
    C --> D["初始化有限差分 dx, dy, dxx, dxy, ..."]
    D --> E["比较候选像素误差"]
    E --> F["决定 x step / y step / diagonal step"]
    F --> G["用差分更新误差"]
    G --> H{"到达终点?"}
    H -->|否| E
    H -->|是| I["完成曲线像素序列"]
```

对于复杂曲线，还需要在主循环前做预处理：

```mermaid
flowchart LR
    A["Bezier / Spline"] --> B["寻找水平/垂直 stationary points"]
    B --> C["按梯度符号变化细分"]
    C --> D["处理 cusp / self-intersection / near-straight"]
    D --> E["逐段调用曲线绘制器"]
```

### 输入／前提

- 一条曲线，可以是直线、椭圆、二次/三次 Bézier、有理 Bézier 或样条分段。
- 起点和终点像素。
- 可用于判断误差的隐式方程 $f(x,y)=0$。
- 对算法简化版而言，曲线段的梯度符号需要连续保持正或负；否则要先细分。

### 处理流程／论述线索

1. 用隐式方程 $f(x,y)=0$ 定义曲线，用 $e=f(x,y)$ 作为像素误差。
2. 在当前像素附近只考虑有限候选，例如 $P_X$、$P_Y$、$P_{XY}$。
3. 根据误差关系决定是否增量 x 和/或 y。
4. 用前向差分更新误差，而不是重算完整函数。
5. 对二次曲线维护一阶和二阶差分；对三次曲线再维护三阶差分。
6. 遇到梯度方向变化、自交、尖点或近似直线时，先细分、提高子像素分辨率，或退化成直线。
7. 抗锯齿时，用误差与局部梯度近似距离，再把距离映射成像素强度。

### 输出／结论

- 得到一串尽量贴近真实曲线的像素。
- 对许多曲线可以做到每像素只使用加法、比较和少量分支。
- 复杂曲线的主要成本转移到初始化、细分和差分系数计算。

## 关键内容 {#sec-rk-rc-methods}

### 1. 通用误差决策来自隐式方程

**作者的观点：**

作者令曲线由隐式方程 $f\left(x, y\right) = 0$ 定义，并用 $e = f\left(x, y\right)$ 表示像素偏离曲线的误差（隐式曲面梯度基础见 @ref(math-analysis::sec-va-grad-div-curl-lap, text="梯度、散度、旋度与拉普拉斯算子")）。误差为 $0$ 表示像素在曲线上，正负号表示在曲线两侧。

在假设单调段满足梯度条件 $\frac{\partial f}{\partial x} \ge 0$ 且 $\frac{\partial f}{\partial y} \le 0$ 的情况下（沿 $+x$ 步进使 $f$ 增大、沿 $+y$ 步进使 $f$ 减小），候选像素误差满足单调序 $e_x \ge e_{xy} \ge e_y$，因此可以避免计算绝对值。增量条件为：

```text
if ey + exy < 0 then increment x
if ex + exy > 0 then increment y
```

直觉校验：因为 $e_y \le e_{xy}$，当 $e_y + e_{xy} < 0$ 时说明仅沿 $y$ 步进误差过于偏负（$\left|e_{xy}\right| < \left|e_y\right|$），需要同时增加 $x$ 将误差拉向 $0$；同理因为 $e_x \ge e_{xy}$，当 $e_x + e_{xy} > 0$ 时说明仅沿 $x$ 步进误差过于偏正（$\left|e_{xy}\right| < \left|e_x\right|$），需要同时增加 $y$ 将误差拉向 $0$。

**我的理解：**

这是整篇文章最关键的抽象。Bresenham 直线算法不再只是「画线的小技巧」，而是一个更一般的隐式曲线追踪方法：

- 曲线提供误差函数；
- 差分提供便宜的误差更新；
- 比较规则决定下一步像素。

只要能得到曲线的隐式方程和稳定的差分更新，就可以套入同一个框架。

**出处：** 第 10-11 页 / Section 1.3-1.5 / Figure 2 / Listing 1

### 2. Bresenham 直线算法是通用框架的一阶特例

**作者的观点：**

直线从 $P_0(x_0,y_0)$ 到 $P_1(x_1,y_1)$ 的隐式方程是：

$$
(x_1-x_0)(y-y_0)-(x-x_0)(y_1-y_0)=0
$$

令 $dx=x_1-x_0$、$dy=y_1-y_0$，误差增量可用加法维护。作者给出一个 x/y 对称的 Bresenham 直线程序，可以处理任意方向直线。

**我的理解：**

普通讲法常把 Bresenham 分成斜率小于 1 和大于 1 两种情况，而作者的版本用对称结构同时处理 x/y 两方向。它多了一个分支判断，但让后续推广到曲线更自然。

**出处：** 第 12-14 页 / Section 1.6-1.7 / Listing 2

### 3. 椭圆和圆展示了对称性、溢出和特殊像素问题

**作者的观点：**

椭圆可以用隐式方程表示：

$$
x^2b^2+y^2a^2-a^2b^2=0
$$

算法按象限绘制，通过对称性一次设置四个像素。优化版本引入增量变量后，绘制椭圆也只需要整数加减。

作者还讨论了圆在 45 度附近可能出现的 spurious pixel：从误差最小角度看这些像素是合理的，但视觉上可能显得多余。可通过额外的 look-ahead 检查避免。

**我的理解：**

椭圆章节说明这个算法不是「越数学越干净」。即使每次都选误差最小的像素，视觉上也可能出现不希望的像素。图形算法经常要在「最接近连续曲线」和「人眼认为顺滑」之间折中。

这里也提醒实现时要关注数值范围：椭圆误差可能很大，变量位宽不足会溢出。

**出处：** 第 15-21 页 / Section 2 / Figure 4-6 / Listing 3-6

### 4. 二次 Bézier 需要从参数形式转成隐式方程

**作者的观点：**

二次 Bézier 的参数形式是：

$$
B_2(t)=(1-t)^2P_0+2(1-t)tP_1+t^2P_2
$$

为了套用误差算法，需要推导对应的隐式二次方程。作者通过控制点平移、矩阵方程和曲率项 $cur$ 得到二次 Bézier 的隐式表达，并进一步推导误差差分。

二次曲线要求梯度符号稳定；如果存在水平或垂直 turning point，需要把曲线细分成最多三段再绘制。

**我的理解：**

Bézier 曲线天然是参数形式，但 Bresenham 式误差决策更适合隐式形式。文章的难点就在于「参数曲线隐式化 + 差分化」。

工程上，二次 Bézier 的几个麻烦点是：

- 近似直线时，另一半抛物线可能靠近当前像素，扰乱误差场；
- 转折点会改变 x/y 步进方向；
- 子分段取整会带来可见误差。

作者提供的处理策略包括：退化成两条直线、使用高分辨率子像素网格、从更长的一端开始绘制、按水平/垂直 turning point 细分。

**出处：** 第 22-35 页 / Section 3 / Figure 8-12 / Listing 7-10

### 5. 有理二次 Bézier 同时覆盖圆锥曲线和旋转椭圆

**作者的观点：**

有理 Bézier 给控制点引入权重：

$$
B_n\left(t\right) = \frac{\sum_{i=0}^{n} \binom{n}{i} \left(1 - t\right)^{n - i} t^i w_i P_i}{\sum_{i=0}^{n} \binom{n}{i} \left(1 - t\right)^{n - i} t^i w_i}
$$ {#eq-rk-rc-rational-bezier}

对二次有理 Bézier，可以把端点权重归一化（$w_0 = w_2 = 1$），只保留中间点权重 $w = w_1$。作者指出：

- $w = 1$：抛物线；
- $0 < w < 1$：椭圆；
- $w = 0$：直线；
- $w > 1$：双曲线。

旋转椭圆可拆成四段有理二次 Bézier，再复用有理 Bézier 绘制器。

**我的理解：**

这一节很漂亮：作者没有为旋转椭圆再写一套完全独立算法，而是把它归约到已有的有理二次 Bézier 绘制。这个思路比具体代码更重要：把特殊曲线统一到可复用的曲线段表示。

**出处：** 第 36-43 页 / Section 4 / Figure 13-15 / Listing 11-13

### 6. 三次 Bézier 的复杂性主要来自自交、尖点和隐式化

**作者的观点：**

三次 Bézier 可以出现 loop、cusp 和 self-intersection。作者先讨论用两个二次 Bézier 近似三次曲线，再用 resultants 推导三次 Bézier 的隐式方程。

三次曲线的误差仍然可以用前向差分更新，但需要维护更高阶差分。曲线必须按水平/垂直 stationary points 细分；自交和尖点附近可能需要从两端绘制、提高子像素分辨率，或者退化成直线完成剩余段。

**我的理解：**

三次 Bézier 是本文从「优雅统一」走向「工程复杂」的地方。框架仍然成立，但初始化、特殊情况和数值稳定性迅速变复杂。

这说明通用曲线光栅化的瓶颈不是像素循环，而是：

- 如何得到稳定的隐式方程；
- 如何识别需要细分的参数点；
- 如何避免自交/尖点导致误差场歧义。

**出处：** 第 44-61 页 / Section 5 / Figure 16-23 / Listing 14-15

### 7. 抗锯齿复用误差作为距离近似

**作者的观点：**

抗锯齿需要根据像素到曲线的距离设置强度。精确 offset curve 很复杂，因此作者用隐式误差值 $e$ 与局部一阶差分梯度幅值来近似欧氏距离（即一阶泰勒 / Taubin 近似）。

局部梯度缩放因子（单位距离对应的误差变化量）为：

$$
e_d = \pm \sqrt{d_x^2 + d_y^2}, \qquad d \approx \frac{\left|e\right|}{\left|e_d\right|}
$$ {#eq-rk-rc-aa-dist}

其中 $e_d$ 是局部梯度模长（带符号缩放因子），而非距离本身；像素到曲线的近似欧氏距离为 $d \approx \left|e\right| / \left|e_d\right|$。为了避免在像素循环里频繁开方，椭圆和 Bézier 的抗锯齿版本还使用近似公式。作者将这种方法扩展到直线、圆、椭圆、二次/有理二次 Bézier 和三次 Bézier。

**我的理解：**

抗锯齿在这篇文章里不是另起炉灶，而是同一个误差框架的连续化版本：

- 非抗锯齿：误差决定点亮哪个像素；
- 抗锯齿：误差决定像素亮度；
- 粗线：误差决定某个距离范围内的像素覆盖程度。

但这个近似在尖点、自交和曲率剧烈变化处会出问题，因为局部差分不再能稳定代表距离。

**出处：** 第 67-80 页 / Section 7 / Figure 25-32 / Listing 16-21

### 8. 最终通用算法是「隐式多项式 + 有限差分 + 细分」

**作者的观点：**

结论中作者归纳了绘制隐式方程曲线的一般步骤：

1. 因为算法依赖连续正/负梯度，所以曲线要在 stationary points 或 self-intersections 处分段。
2. 步进增量由隐式方程的 successive differences 计算。
3. 初始化差分来自起始像素的有限前向差分。
4. 如果函数另一部分靠近当前像素，需要特殊处理。

作者认为任何连续函数都可以用多项式逼近，因此这种方法理论上可用于绘制任意函数，且复杂曲线只是每像素需要更多加法。

**我的理解：**

这就是文章的总纲：像素循环快，是因为高阶复杂性被「有限差分状态」吸收了；但稳定性依赖分段、初始化和特殊情况处理。它不是一个几行代码解决所有曲线的魔法算法，而是一套构造曲线 rasterizer 的方法论。

**出处：** 第 90-91 页 / Section 10.1-10.4

## 关键公式／模型 {#sec-rk-rc-formulas}

### 隐式曲线误差

$$
e = f\left(x, y\right)
$$ {#eq-rk-rc-implicit-err}

符号含义：

- $f\left(x, y\right) = 0$：曲线的隐式方程；
- $e$：当前像素或候选像素相对曲线的误差；
- $e = 0$ 表示位于曲线上；
- $e$ 的正负表示位于曲线两侧。

出处：第 10 页 / Section 1.4

### 通用步进条件（在 $\frac{\partial f}{\partial x} \ge 0, \, \frac{\partial f}{\partial y} \le 0$ 约定下）

```text
if ey + exy < 0 then increment x
if ex + exy > 0 then increment y
```

符号含义：

- $e_x$：$x$ 方向候选像素误差；
- $e_y$：$y$ 方向候选像素误差；
- $e_{xy}$：对角候选像素误差（满足 $e_x \ge e_{xy} \ge e_y$）。

出处：第 11 页 / Section 1.4-1.5

### 直线隐式方程

$$
\left(x_1 - x_0\right)\left(y - y_0\right) - \left(x - x_0\right)\left(y_1 - y_0\right) = 0
$$

出处：第 12 页 / Equation 1

### 椭圆隐式方程

$$
x^2 b^2 + y^2 a^2 - a^2 b^2 = 0
$$

出处：第 15 页 / Equation 2

### 二次 Bézier 参数方程

$$
B_2\left(t\right) = \left(1 - t\right)^2 P_0 + 2\left(1 - t\right)t P_1 + t^2 P_2
$$

出处：第 22 页 / Equation 5

### 有理 Bézier 参数方程

$$
B_n\left(t\right) = \frac{\sum_{i=0}^{n} \binom{n}{i} \left(1 - t\right)^{n - i} t^i w_i P_i}{\sum_{i=0}^{n} \binom{n}{i} \left(1 - t\right)^{n - i} t^i w_i}
$$

出处：第 36 页 / Equation 11

### 抗锯齿梯度缩放因子与近似欧氏距离

$$
e_d = \pm \sqrt{d_x^2 + d_y^2}, \qquad d \approx \frac{\left|e\right|}{\left|e_d\right|}
$$

其中 $e_d$ 为局部梯度缩放因子（单位像素位移引起的误差变化量），$d \approx \frac{\left|e\right|}{\left|e_d\right|}$ 为像素到曲线的近似欧氏距离。

出处：第 67 页 / Equation 45

### 复杂度

$$
\text{operations per pixel} \sim \frac{n\left(n + 1\right)}{2} = O\left(n^2\right)
$$ {#eq-rk-rc-complexity}

符号含义：

- $n$：隐式多项式曲线的次数。
- 次数越高，需要维护的差分状态越多。

出处：第 90 页 / Section 10.2

## 示例代码或操作流程

```text
function rasterizeImplicitCurve(f, start, end):
    split curve where gradient direction changes
    for each monotone segment:
        initialize current pixel at segment start
        initialize error for one-step-ahead candidates
        initialize finite differences from f

        while current pixel is not segment end:
            set current pixel

            if x-step condition is true:
                increment x
                update error and differences for x

            if y-step condition is true:
                increment y
                update error and differences for y

            if error field becomes ambiguous:
                subdivide, increase sub-pixel resolution,
                or finish remaining segment as a line
```

代码作用：

这段伪代码概括了文章从直线到 Bézier 的共同结构。具体曲线的差异主要在初始化误差和差分，以及遇到特殊形状时的处理策略。

注意事项：

- 曲线段最好保持 x/y 步进方向稳定。
- 自交、尖点、极扁曲线和近似直线会让误差场出现歧义。
- 高阶曲线的初始化公式可能非常大，数值位宽和浮点精度很关键。

## 重要图片或图表

文章中值得回看的图：

- Figure 2：隐式曲线像素网格与候选像素，解释 $P_X$、$P_Y$、$P_{XY}$。
- Figure 3：直线误差值示例，展示 Bresenham 误差更新。
- Figure 4：椭圆象限误差值。
- Figure 8：二次 Bézier 的误差值。
- Figure 9：近似直线导致算法无路可走的例子。
- Figure 10：用子像素高分辨率网格解决歧义。
- Figure 12：二次 Bézier 按水平/垂直转折点细分。
- Figure 16：三次 Bézier 的多种复杂形态。
- Figure 21：三次 Bézier 自交/尖点附近的混乱误差。
- Figure 26：Xiaolin Wu 抗锯齿直线与本文算法对比。
- Figure 33：用误差值控制线宽和像素强度。

说明：

这篇文章大量图表都是「误差场可视化」，非常适合作为理解 Bresenham 扩展算法的辅助材料。源笔记暂不嵌入截图，后续概念笔记可以按需截取 Figure 2、Figure 9、Figure 21。

## 案例与效果

### 文中案例

- 直线：给出 x/y 对称的 Bresenham 程序。
- 椭圆：四象限对称绘制，并处理扁椭圆提前停止。
- 圆：讨论 45 度附近 spurious pixel。
- 二次 Bézier：从隐式方程推导误差和差分，按 turning point 细分。
- 有理二次 Bézier：覆盖椭圆、双曲线和旋转椭圆。
- 三次 Bézier：使用 resultants 做隐式化，处理 loop、cusp 和 self-intersection。
- 抗锯齿：用误差近似距离，再转成像素强度。
- 粗线：用误差距离控制线宽范围内的像素强度。
- 样条：把 B-spline 转换为连续 Bézier 段绘制。

### 主要结论

- 曲线光栅化可以统一在隐式误差框架下理解。
- 每像素循环可以保持很快，复杂度主要体现在差分阶数和初始化。
- 复杂曲线必须分段处理，不能指望单一像素循环覆盖所有形态。
- 抗锯齿和粗线也可以通过误差距离扩展出来。

### 我的判断

这篇文章很适合当「工程算法笔记」而不是纯理论论文读。它给出了大量 C 代码和边界情况讨论，价值在于把数学推导落到实际像素循环。

## 局限性

### 作者说明的局限

- 曲线必须在梯度符号稳定的分段上绘制；否则要先细分。
- 如果函数的另一部分靠近当前像素，误差场可能会误导算法。
- 三次 Bézier 的自交、尖点和扁 loop 会带来困难。
- 抗锯齿版本在自交或近奇异点附近可能出现可见瑕疵。
- Rational cubic Bézier 的直接隐式算法过于复杂，文中改为细分和近似。
- 源码经过测试但不提供任何 warranty。

### 我发现的局限

- 文档非常工程化，公式和代码多，核心思想容易被大量特殊情况淹没。
- 现代 GPU 矢量曲线渲染常用 signed distance field、stencil cover、analytic coverage、Loop-Blinn、MSAA/path rendering 等方案；本文更偏 CPU/整数像素循环视角。
- 抗锯齿质量依赖误差和梯度近似，不等同于真实 area coverage。
- 高阶曲线初始化公式复杂，移植到现代语言或 SIMD/GPU 前需要重新整理数值范围。
- PDF 中部分公式抽取和排版较难读，需要回看原图确认符号。

## 重要摘录

> "More complex curves only need more additions per pixel."

出处：第 90 页 / Section 10.2

> "The programs have no copyright"

出处：第 92 页 / Section 10.5

## 可信度与时效性

- 作者是否具备相关经验：Alois Zingl 给出完整推导、C 代码和测试说明，文档偏工程实践。
- 是否引用可靠来源／是否来自权威课程：引用 Bresenham 1965、Foley 1995、Marsh 2005、Piegl & Tiller 1996、Xiaolin Wu 1991、Taubin 1994、Loop & Blinn 2005 等。
- 软件／API 版本：不是某个图形 API 文档，而是独立的 CPU/低级曲线 rasterizer 算法。
- 内容是否可能过时：基础有限差分和隐式曲线光栅化思想仍有价值；但现代 GPU 文本/矢量渲染已有更多并行化和覆盖率算法。
- 是否经过实际验证：文中包含大量 C 示例代码，并说明源码公开且经过测试；我本次只阅读 PDF，没有编译运行代码。

## 我的理解

### 新学到的内容

- Bresenham 可以被理解为「隐式方程误差 + 前向差分」的一阶特例。
- 椭圆、Bézier 和有理 Bézier 的差异主要在隐式化和差分初始化，而像素步进框架可以保持相似。
- 曲线是否好画，很大程度取决于误差场是否单调、是否有另一段曲线靠近。
- 抗锯齿可以自然地从误差值扩展出来，但误差不是严格距离，奇异点附近会出问题。

### 这篇文章改变了我哪些认识

- 我以前更容易把 Bresenham 看成「画直线算法」，这篇文章把它提升成一种通用曲线 rasterization 思路。
- 曲线光栅化真正麻烦的不是每像素循环，而是前处理：隐式化、细分、转折点、自交、位宽、舍入。
- 「误差最小」不一定视觉最好，spurious pixel 和 sharp turn 都说明视觉质量需要额外策略。

### 可以应用到哪里

- 软件渲染器、嵌入式显示、绘图仪、打印机、字体/矢量图形 rasterizer。
- 学习 **Rasterization**、**Bresenham Algorithm**、**Bezier Curve** 和 **Anti-Aliasing**。
- 做 CPU 端 debug drawing 或无 GPU 环境下的曲线绘制。
- 理解现代 path rendering 中为什么要关注曲线细分、coverage 和距离场。

### 没有解释清楚的地方

- 各类复杂曲线的数值稳定性界限没有系统评估。
- 抗锯齿误差近似与真实像素覆盖率之间的误差没有定量比较。
- 与现代 GPU 曲线渲染方法的性能和质量对比不多。
- Rational cubic Bézier 没有完整直接 rasterizer，只给出细分/近似方向。

## 不理解的问题

- [ ] 对二次/三次 Bézier，隐式化公式是否可以整理成更现代、更易实现的矩阵形式？
- [ ] 本文抗锯齿与 area coverage、signed distance field、MSAA 的视觉差异有多大？
- [ ] 对 self-intersection 和 cusp，是否有更稳健的统一分段策略？
- [ ] 这些算法在 SIMD/GPU 上是否仍然比细分三角形或 SDF 更有优势？
- [ ] 现代字体 rasterizer 是否仍在某些路径上使用类似误差增量方法？

## 需要实际验证

- [ ] 编译作者的 C 示例，绘制直线、椭圆、二次 Bézier、三次 Bézier。
- [ ] 用同一组曲线对比本文算法、Xiaolin Wu、DDA/采样细分、SDF。
- [ ] 构造 Figure 9 / Figure 21 的困难样例，观察算法退化到直线或子像素网格的效果。
- [ ] 测试不同整数位宽下椭圆和高阶 Bézier 的溢出边界。
- [ ] 把核心二次 Bézier 光栅化整理成独立概念笔记和可运行小 demo。

## 相关资料与延伸阅读

- **书内章节**：@ref(ch-rk-rendering-pipeline, text="细说图形学渲染管线") · @ref(ch-rk-games101, text="GAMES101 核心知识精要") · @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint")
- **站内专题与数学基础**：@ref(games101-rasterization::sec-texel-post, text="GAMES101：光栅化") · @ref(games101-geometry::sec-texel-post, text="GAMES101：几何") · @ref(math-numerical-analysis::sec-na-num-diff, text="数值微分") · @ref(math-numerical-analysis::sec-na-interpolation, text="插值与逼近") · @ref(math-analysis::sec-va-grad-div-curl-lap, text="梯度、散度、旋度与拉普拉斯算子")
- **参考文献**：[@zingl2012rasterizing] · [@bresenham1965algorithm] · [@wu1991efficient] · [@loop2005resolution]

## 后续行动

- [ ] 将核心二次 Bézier 光栅化与抗锯齿距离近似整理为可运行 demo。
- [ ] 对比 Loop-Blinn [@loop2005resolution] 的 GPU 隐式曲线着色方案与本文 CPU 有限差分方案的边界情况。
