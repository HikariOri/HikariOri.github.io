---
title: "动画"
date: 2023-07-16
author: "Lemon"
categories: "GAMES101"
tags: ["计算机图形学", "动画"]
series: "GAMES101"
seriesOrder: 11
description: "动画是如何生成的"
---

# 动画

> [!NOTE]
> 本文梳理关键帧动画、质点弹簧系统、粒子系统、正向 / 逆向运动学（FK / IK）、常微分方程数值积分以及刚体与流体模拟基础。课程总览见 @ref(rendering-knowledge::ch-rk-games101, text="GAMES101 核心知识精要")；骨骼命名规范见 @ref(bone-chain-naming::sec-texel-post, text="骨骼链命名对照表")；ODE 理论基础见 @ref(mathematics::ch-de-ode-analytic, text="一阶与高阶常微分方程")；流体数值求解实战见 @ref(cfd-python::ch-01-step-1-linear-convection, text="CFD Python：一维线性对流")；上一篇为 @ref(games101-cameras-lenses-light-fields::sec-texel-post, text="GAMES101：相机、镜头和光场")。

动画（Animation）是一门「让物体变活」的技术。可以理解为模型在不同的时间具有不同的几何形状。根据人眼的视觉暂留效应，动画只需要在一定时间内连续播放多张图片就有物体在连续运动的效果。例如电影常见帧率为 24 fps，一般视频为 24–60 fps，而虚拟现实通常需要达到 90 fps 才不易产生眩晕感。

## 关键帧动画

关键帧动画（Keyframe Animation）包含两个部分：一部分是关键帧（Keyframe），是动画中定义核心姿态的帧；两个关键帧之间是过渡帧（Tweens）。关键帧动画中的重要问题就是插值问题。

插值方法有很多，例如线性插值、样条插值等方法。我们希望能有更加自然平滑的插值方式，因此会更多地使用样条插值。

![](assets/img-001.png)

## Physical Simulation

牛顿第二定律：

$$
F = ma
$$

所谓 Physical Simulation 就是通过数值模拟物理定律来仿真不同的物理效果。

### Mass Spring System

质点弹簧系统中最基本的单元是一根弹簧以及两端连接的两个质点。

![](assets/img-002.png)

假设弹簧原长为零，根据胡克定律可以得到：

$$
\mathbf{f}_{a \rightarrow b} = k_s\left(\mathbf{b} - \mathbf{a}\right)
$$

显然有：

$$
\mathbf{f}_{a \rightarrow b} = -\mathbf{f}_{b \rightarrow a}
$$

但实际上弹簧在不受力时也有一定的静止长度 $l$，因此胡克定律应该改写为：

$$
\mathbf{f}_{a \rightarrow b} = k_s \frac{\mathbf{b} - \mathbf{a}}{\left\|\mathbf{b} - \mathbf{a}\right\|}\left(\left\|\mathbf{b} - \mathbf{a}\right\| - l\right)
$$

但这种无阻尼系统会一直振动下去，对于实际的质点弹簧系统来说会受到阻尼力，能量会逐渐衰减。

在质点弹簧系统中，一个质点的简单速度阻尼为：

$$
\mathbf{f} = -k_d \dot{\mathbf{b}}
$$

其中 $k_d$ 为阻尼系数（damping coefficient）。

这样的描述带来的问题是会让所有的质点运动都停下来。如果弹簧的两个端点同时进行匀速直线运动，外部速度阻尼会让整体运动停下，但实际上弹簧本身并没有发生伸缩振动。因此我们需要引入内部阻尼力：

$$
\mathbf{f}_{\mathbf{b}} = -k_d \frac{\mathbf{b} - \mathbf{a}}{\left\|\mathbf{b} - \mathbf{a}\right\|}\left(\left(\dot{\mathbf{b}} - \dot{\mathbf{a}}\right) \cdot \frac{\mathbf{b} - \mathbf{a}}{\left\|\mathbf{b} - \mathbf{a}\right\|}\right)
$$

在这个式子中，我们考虑两个质点间的相对速度（这样可以避免影响整体匀速平移）。同时，只有在两个质点连线方向上的速度投影才会引起弹簧长度改变。例如 $a$ 不动、$b$ 相对于 $a$ 做圆周运动时，弹簧长度没有改变，这个切向速度不引起弹簧内部的能量损耗。

### Structures from Springs

通过不同的弹簧拓扑连接，我们可以模拟各种材料。例如，可以使用质点弹簧系统对布料进行模拟：

![](assets/img-003.png)

对于图 (a)，网格不能很好地抵抗剪切（Shearing）形变，也无法抵抗面外折叠（Out-of-plane Bending）——因此仅靠正交网格的设计并不合理。在图 (b) 中加入单侧斜对角线来抵抗剪切，但依然不能解决折叠问题，并且整个布料是各向异性的。在图 (c) 中再加入另一侧对角线，这样就可以同时抵抗对角线方向的剪切与折叠且保持各向同性，但在水平和垂直方向上依然可以无阻力折叠。在图 (d) 中，进一步在水平和垂直方向每隔一个质点连一条较弱的抗弯弹簧（红线），从而抵抗水平和垂直方向的折叠；其中蓝线提供较强的抗拉伸 / 剪切刚度，红线提供较弱的抗弯刚度。

## Particle Systems

现实生活中很多物体都是由大量粒子组成的，我们称之为粒子系统。对于粒子系统，可能需要大量粒子来模拟复杂现象，并结合空间加速结构加快粒子间作用力的计算。粒子系统的模拟通常分为以下几个步骤：

1. 产生新的粒子（如果有需要）；
2. 计算每一个粒子受到的作用力；
3. 更新每一个粒子的位置和速度；
4. 移除死亡的粒子（如果有需要）；
5. 渲染粒子。

在粒子系统中可以考虑多种作用力：引力和斥力（如万有引力、电磁力、弹力、推进力）、阻尼力（如摩擦力、空气阻力、黏滞力），以及碰撞产生的接触力。

## Kinematics（运动学）

运动学（Kinematics）包括正向运动学（Forward Kinematics，FK）以及逆向运动学（Inverse Kinematics，IK）。如下图所示是一个人体骨骼的抽象。在正向运动学中，我们已知所有关节的旋转角度，计算末端效应器（尖端）的位置；在逆向运动学中，已知末端效应器的目标位置，需要反推出各个关节的旋转角度。

![](assets/img-004.png)

### Forward Kinematics（正向运动学）

在正向运动学中，计算末端位置主要通过层级变换与三角函数依次递推。以下图为例，是一个简单的骨骼系统计算尖端位置的方法：

![](assets/img-005.png)

正向运动学能够方便地直接控制每个关节角度且计算开销小，但在保证物理连贯性与脚部贴地等约束时不够直观，对于动画师来说逐关节微调往往非常耗时。

### Inverse Kinematics（逆向运动学）

逆向运动学中，在给定末端目标位置后，我们需要求解各个关节的旋转角度。下图提供了一个简单两节关节的解析求解方式：

![](assets/img-006.png)

在逆向运动学中主要面对以下几个问题：

- 解不一定唯一：

![](assets/img-007.png)

- 关节连接越多，解析求解越困难；
- 在目标超出可达范围时可能不存在解：

![](assets/img-008.png)

目前有很多数值优化方法可以解决这些问题，例如对于 $N$ 关节链的 IK 问题：

- 选择初始关节姿态；
- 定义末端位置与目标之间的误差度量函数；
- 计算误差函数关于各关节角的梯度；
- 使用梯度下降等优化算法迭代更新关节角度。

## 单粒子模拟

我们假设粒子在一个速度场 / 力场之中，场中的任意一点都定义了该处粒子的速度或受力大小与方向；在已知粒子起点的情况下，需要计算出粒子在场中的运动轨迹。

![](assets/img-009.png)

在这样的系统中，我们需要求解的是位置 $x$ 关于时间 $t$ 的常微分方程（ODE）：

$$
\frac{\mathrm{d}x}{\mathrm{d}t} = \dot{x} = v\left(x, t\right)
$$

### 欧拉方法

显式欧拉方法（Euler's Method）非常简单且常用，但往往不够稳定，欧拉方法的更新公式为：

$$
\begin{aligned}
\mathbf{x}^{t + \Delta t} &= \mathbf{x}^t + \Delta t \, \dot{\mathbf{x}}^t \\
\dot{\mathbf{x}}^{t + \Delta t} &= \dot{\mathbf{x}}^t + \Delta t \, \ddot{\mathbf{x}}^t
\end{aligned}
$$

欧拉方法误差的大小与步长的选择有关，步长越小，单步截断误差越小。

![](assets/img-010.png)

另一方面，即使是减小步长，在某些力场中依然会有不稳定的情况产生。例如在圆周运动的速度场中，粒子理论上应做闭合圆周运动，但使用显式欧拉方法后，模拟出的路径会一步一步螺旋远离中心，这就是数值不稳定性。

![](assets/img-011.png)

误差和不稳定性是衡量数值积分方法的核心指标：误差会在每一步积累，降低路径模拟的准确性；不稳定性则会导致模拟发散。下面介绍几种改进稳定性和精度的方法。

### 中点法

![](assets/img-012.png)

中点法的步骤如下：

1. 使用欧拉方法预估下一时刻粒子的位置；
2. 计算当前点与预估点中点处的导数（速度）；
3. 使用中点处的导数更新该点的最终位置。

对于匀加速近似可写出公式：

$$
\begin{aligned}
\mathbf{x}^{t + \Delta t} &= \mathbf{x}^t + \frac{\Delta t}{2}\left(\dot{\mathbf{x}}^t + \dot{\mathbf{x}}^{t + \Delta t}\right) \\
\dot{\mathbf{x}}^{t + \Delta t} &= \dot{\mathbf{x}}^t + \Delta t \, \ddot{\mathbf{x}}^t \\
\mathbf{x}^{t + \Delta t} &= \mathbf{x}^t + \Delta t \, \dot{\mathbf{x}}^t + \frac{\left(\Delta t\right)^2}{2} \ddot{\mathbf{x}}^t
\end{aligned}
$$

### 自适应步长

自适应步长的方法可以通过误差估计动态调整步长大小，具体步骤如下：

1. 计算步长为 $T$ 时欧拉方法移动一步的位置 $x_T$；
2. 计算步长为 $\frac{T}{2}$ 时欧拉方法连续移动两步的位置 $x_{\frac{T}{2}}$；
3. 计算误差 $\left\|x_T - x_{\frac{T}{2}}\right\|$；
4. 如果误差大于阈值，减小步长并重复以上过程。

![](assets/img-013.png)

### 隐式欧拉方法

在隐式欧拉方法（Implicit Euler Method）中，我们使用下一时刻的导数来更新状态，因此需要求解关于 $\mathbf{x}^{t + \Delta t}$ 与 $\dot{\mathbf{x}}^{t + \Delta t}$ 的方程（通常采用牛顿法求解，计算较复杂，但具有极好的无条件稳定性）：

$$
\begin{aligned}
\mathbf{x}^{t + \Delta t} &= \mathbf{x}^t + \Delta t \, \dot{\mathbf{x}}^{t + \Delta t} \\
\dot{\mathbf{x}}^{t + \Delta t} &= \dot{\mathbf{x}}^t + \Delta t \, \ddot{\mathbf{x}}^{t + \Delta t}
\end{aligned}
$$

我们常用局部截断误差（单步误差）和全局截断误差（整体累计误差）的阶来衡量数值方法的精度。隐式欧拉方法是一阶方法，其单步误差为 $\mathcal{O}\left(h^2\right)$，整体累计误差为 $\mathcal{O}\left(h\right)$，其中 $h$ 为步长 $\Delta t$。

### Runge-Kutta 方法

Runge-Kutta（RK）方法适合求解非线性 ODE，其中 4 阶方法（RK4）最为常用。

给定初值问题：

$$
\frac{\mathrm{d}y}{\mathrm{d}t} = f\left(t, y\right), \quad y\left(t_0\right) = y_0
$$

迭代更新为：

$$
\begin{aligned}
y_{n + 1} &= y_n + \frac{1}{6} h\left(k_1 + 2k_2 + 2k_3 + k_4\right) \\
t_{n + 1} &= t_n + h
\end{aligned}
$$

其中：

$$
\begin{aligned}
k_1 &= f\left(t_n, y_n\right) \\
k_2 &= f\left(t_n + \frac{h}{2}, y_n + h\frac{k_1}{2}\right) \\
k_3 &= f\left(t_n + \frac{h}{2}, y_n + h\frac{k_2}{2}\right) \\
k_4 &= f\left(t_n + h, y_n + h k_3\right)
\end{aligned}
$$

### Position-Based 方法

基于位置的动力学（Position-Based Dynamics，PBD）不严格通过力—加速度积分更新，而是直接投影修正粒子的位置以满足几何约束，再反推速度。这种方法速度快、稳定性极好且实现简单，但并不严格满足能量守恒。

## 刚体模拟（Rigid Body Simulation）

刚体不会发生形变，因此刚体的整体运动可以类比单粒子模拟，只需在状态向量中同时追踪平动与转动相关的物理量：

$$
\frac{\mathrm{d}}{\mathrm{d}t}\begin{bmatrix}
\mathbf{X} \\
\theta \\
\dot{\mathbf{X}} \\
\omega
\end{bmatrix} = \begin{bmatrix}
\dot{\mathbf{X}} \\
\omega \\
\mathbf{F} / M \\
\Gamma / I
\end{bmatrix}
$$

这里：$\mathbf{X}$ 是位置，$\theta$ 是旋转角，$\dot{\mathbf{X}}$ 是线速度，$\omega$ 是角速度，$\mathbf{F}$ 是合外力，$M$ 是质量，$\Gamma$ 是力矩，$I$ 是转动惯量。

## 流体模拟（Fluid Simulation）

基于位置的流体模拟（Position-Based Fluids）具有以下基本思想：

- 假设液体由大量微小粒子组成；
- 假设液体不可压缩（密度恒定）；
- 一旦局部密度偏离静态密度，通过调整粒子位置来恢复密度约束；
- 计算每个粒子处密度关于位置的梯度；
- 利用梯度下降 / 投影迭代修正粒子位置。

在流体模拟中主要包含两种视角，分别是**质点法**（Lagrangian Approach）和**网格法**（Eulerian Approach）。质点法追踪每个流体质点随时间的运动轨迹；网格法将空间划分为固定网格，观察每个网格单元内流体属性随时间的变化。

此外还有结合两者优势的混合方法（Hybrid）：将粒子携带的物理属性插值传递到背景网格上求解受力与形变，再将网格更新结果回写到粒子上，其中最具代表性的方法叫做物质点方法（Material Point Method，MPM）。
