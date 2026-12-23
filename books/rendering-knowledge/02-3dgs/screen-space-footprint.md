---
id: ch-rk-screen-space-footprint
title: "Screen-Space Footprint"
tags: ["3dgs", "lod"]
---

# Screen-Space Footprint

## 一句话解释

Screen-Space Footprint 是一个三维对象或 Cluster 投影到屏幕后，大约覆盖多少像素的度量。

在 V3DG 中，它用来判断当前 Cluster 的细节是否足够：覆盖像素越多，就越需要切换到更细的 LOD；覆盖像素越少，就可以使用更粗的 LOD。

## 直觉理解

不使用复杂术语时，可以把它理解为：**这个东西在最终画面里看起来有多大。**

假设场景中有同一棵树：

- 靠近相机时，它可能覆盖几十万个像素；
- 离相机很远时，它可能只覆盖几百个像素。

即使这棵树在世界空间中的真实大小没有变化，它在屏幕上的大小发生了变化，因此需要的细节数量也不同。

Screen-Space Footprint 不直接问：这个物体离相机多远？

而是问：在当前相机、FOV 和分辨率下，它最终占了多少屏幕面积？

这比单纯使用距离更接近实际渲染需求。

## 为什么需要它

### 核心问题

如果只使用相机距离选择 LOD，会遇到以下问题：

- 同样距离下，大型建筑和小型杯子需要的细节完全不同。
- 相同物体经过实例缩放后，原来的距离阈值不再适用。
- 分辨率从 1080p 提升到 4K 后，同一物体会覆盖更多像素，应当使用更细的 LOD。
- 改变相机 FOV 后，同一距离下物体的屏幕大小会变化。
- 不同形状、不同尺寸的 Cluster 很难共用固定距离阈值。

### 现有方法的不足

没有 Screen-Space Footprint 时，通常只能为不同资产手工配置距离阈值：

| 资产类型 | LOD1 切换距离 |
| -------- | ------------- |
| 树       | 30 米         |
| 建筑     | 200 米        |
| 人物     | 50 米         |

这种方式难以扩展到大量 3DGS 资产和任意缩放实例。

## 正式定义

### 它是什么

Screen-Space Footprint 是一个三维对象的包围体经过相机投影后，在最终图像中占据的近似像素面积。

V3DG 将一个 Cluster Group 近似为包围球：

$$
S=(\mathbf c,r)
$$

其中：

- $\mathbf c$ 是包围球中心；
- $r$ 是包围球半径。

包围球经过透视投影后，在屏幕上近似形成一个椭圆。该椭圆覆盖的像素面积就是这个 Cluster Group 的 Screen-Space Footprint。

论文使用符号 $F$ 表示 Footprint。

### 影响因素

Footprint 同时受以下因素影响：

- 世界空间尺寸；
- 相机距离；
- FOV；
- 分辨率；
- 实例缩放；
- 投影方式。

距离只是其中一个变量。

## 核心原理

### 1. 透视投影使物体随距离变小

**内容：**

透视投影下，一个物体的屏幕线性尺寸近似满足：

$$
\text{ProjectedSize}\propto\frac{r}{z}
$$

其中：

- $r$ 是物体尺寸；
- $z$ 是物体到相机的前向深度。

所以：

- 半径扩大两倍，屏幕尺寸约扩大两倍；
- 距离扩大两倍，屏幕尺寸约缩小一半。

由于 Footprint 测量的是面积，因此：

$$
F\propto\frac{r^2}{z^2}
$$

也就是说，距离扩大两倍后，屏幕覆盖面积约变为原来的四分之一。

**我的理解：**

这是 Footprint 的物理基础。它解释了为什么远处物体即使包含同样数量的 Gaussian，实际需要的细节也更少——因为它们在屏幕上的面积按距离平方衰减。

**出处：** V3DG 第 4–5 页 / Section 3.3 / Figure 5

### 2. 屏幕覆盖面积反映所需细节

**内容：**

假设每个 Cluster 都包含大约 4096 个 Gaussian。

- 如果一个 Cluster 只覆盖 100 个像素，那么平均每个像素对应许多 Gaussian，当前表示可能已经过度精细。
- 如果一个 Cluster 覆盖 100 万个像素，那么 4096 个 Gaussian 可能不足以表现细节，需要继续细分到子 Cluster。

因此，在 V3DG 中：

- Footprint 小：当前 Cluster 足够精细，甚至可以使用更粗层。
- Footprint 大：当前 Cluster 太粗，需要进入子层。
- Footprint 接近阈值：当前 Cluster 是较合适的 LOD。

**我的理解：**

Footprint 本质上是一个**细节密度代理**。它不直接测量视觉误差，而是通过"单位像素能分到多少 Gaussian"来间接判断层级是否合适。这个假设在 Cluster 包含近似相同数量 Gaussian 的前提下成立。

**出处：** V3DG 第 5 页 / Section 3.4 / Figure 6

### 3. 并行 Cluster 选择

**内容：**

每个 Cluster 保存：

- 自己对应的中心和半径；
- 父层对应的中心和半径。

运行时可以为每个 Cluster 并行计算当前层和父层的 Footprint，并判断：

$$
F_c \leq \tau < F_p
$$

满足条件时选择当前 Cluster。

**我的理解：**

这条规则表示：

- 当前层已经足够精细；
- 父层仍然太粗；
- 因此当前层刚好是满足质量要求的最低成本层级。

该设计避免从根节点开始进行串行树遍历，更适合使用 GPU Compute Shader 并行处理。

**出处：** V3DG 第 5 页 / Section 3.4 / Figure 6

## 数学表达

### Cluster Group 的中心

$$
\mathbf c_w =
\frac{1}{N_G}
\sum_{g\in G}\mathbf p_g
$$

### Cluster Group 的半径

$$
r =
\max_{g\in G}
\left|
\mathbf p_g - \mathbf c_w
\right|
$$

### 屏幕空间 Footprint

$$
F =
\frac{a}{4}wh
$$

在透视投影的近似条件下，也可以写成：

$$
F\approx
\pi
\left(\frac{f_x r}{z_v}\right)
\left(\frac{f_y r}{z_v}\right)
=
\pi\frac{r^2}{z_v^2}f_x f_y
$$

### LOD 选择条件

$$
F_c \leq \tau < F_p
$$

### 符号含义

| 符号            | 含义                           |
| ------------- | ---------------------------- |
| $G$           | Cluster Group 中的 Gaussian 集合 |
| $N_G$         | Cluster Group 中的 Gaussian 数量 |
| $\mathbf p_g$ | Gaussian $g$ 的世界空间中心         |
| $\mathbf c_w$ | Cluster Group 的世界空间中心        |
| $r$           | Cluster Group 的包围球半径         |
| $\mathbf c_v$ | 包围球中心变换到 View Space 后的位置     |
| $z_v$         | 包围球中心在相机前向方向上的深度             |
| $f_x, f_y$    | 以像素为单位的水平、垂直焦距               |
| $w, h$        | 渲染图像的宽度和高度                   |
| $a$           | 投影椭圆在 NDC 中的近似面积             |
| $F$           | 投影椭圆覆盖的近似像素数量                |
| $F_c$         | 当前 Cluster 对应的 Footprint     |
| $F_p$         | 父层 Cluster 对应的 Footprint     |
| $\tau$        | 允许的最大 Footprint，即 LOD 容忍阈值   |

注意：如果 $f_x, f_y$ 使用的是 NDC 焦距，而不是像素焦距，则需要显式乘以 $wh/4$ 完成从 NDC 面积到像素面积的转换。

出处：V3DG 第 4–5 页 / Figure 5 / Section 3.3–3.4

## 推导过程

1. **用包围球近似 Cluster Group**
    将大量 Gaussian 的局部空间范围近似为一个中心为 $\mathbf c$、半径为 $r$ 的球体。

2. **计算投影后的水平和垂直半径**
    在小角度近似下，包围球投影后的像素半径为：

$$
    r_x\approx\frac{f_x r}{z_v},\quad
    r_y\approx\frac{f_y r}{z_v}
$$

3. **把投影区域近似为椭圆**
    椭圆面积为：

$$
    F\approx\pi r_x r_y
$$

4. **代入两个投影半径**

$$
    F\approx
    \pi
    \frac{f_x r}{z_v}
    \frac{f_y r}{z_v}
$$

5. **整理得到**

$$
    F\approx
    \pi
    \frac{r^2}{z_v^2}
    f_x f_y
$$

6. **与容忍阈值比较**
    如果当前 Cluster 的 Footprint 太大：

$$
    F>\tau
$$

    说明当前层太粗，需要进入子层。

    如果当前 Cluster 满足阈值，但它的父层不满足：

$$
    F_c\leq\tau<F_p
$$

    说明当前 Cluster 是"刚好够用"的层级。

## 图示

![V3DG Screen-Space Footprint](../assets/v3dg-figure-5-screen-space-footprint.png)

建议从论文第 4 页的 Figure 5 截图。图中展示了：

```text
世界空间包围球
        ↓ View Transform
相机空间中的球体
        ↓ Perspective Projection
屏幕上的椭圆
        ↓
椭圆覆盖像素面积 F
```

也可以后续制作一张自己的 Excalidraw 图，专门画出从世界空间包围球到屏幕空间椭圆面积的投影过程。

## 示例

### 数值示例

假设一个 Cluster Group：

- 包围球半径 $r=1$ 米；
- 距离相机 $z=10$ 米；
- 分辨率为 1920×1080；
- 垂直 FOV 为 $60^\circ$。

垂直像素焦距约为：

$$
f_y=
\frac{1080}
{2\tan(60^\circ/2)}
\approx 935
$$

假设像素为正方形，可以近似使用 $f_x\approx f_y\approx 935$。

投影半径约为：

$$
r_x\approx r_y\approx\frac{935\times1}{10}=93.5
$$

Footprint 为：

$$
F\approx\pi\times93.5^2
\approx 27470
$$

即这个 Cluster Group 大约覆盖 2.75 万个像素。

如果距离变为 20 米：$F\approx\frac{27470}{4}\approx 6868$

如果距离变为 40 米：$F\approx\frac{27470}{16}\approx 1717$

可以看到，距离扩大四倍后，覆盖面积约缩小为原来的十六分之一。

### 实际 LOD 决策示例

假设在我的 3DGS 插件中设置 $\tau=2048$。

同一个树木 Cluster Group：

| 距离 | Footprint | 决策                   |
| ---: | --------: | ---------------------- |
| 10 m |     27470 | 当前层太粗，继续细分   |
| 20 m |      6868 | 当前层太粗，继续细分   |
| 40 m |      1717 | 当前层已经足够         |
| 80 m |       429 | 可以考虑使用更粗的父层 |

如果当前 Cluster 的 Footprint 为 1717，而父 Cluster 的 Footprint 为 3500：

$$
1717 \leq 2048 < 3500
$$

则选择当前 Cluster。

### 反例：只根据距离判断

| 距离条件   | LOD 等级 |
| ---------- | -------- |
| 距离 < 50 米 | LOD0     |
| 距离 > 50 米 | LOD1     |

假设同样距离相机 40 米：

- 一个半径 20 米的建筑 Cluster；
- 一个半径 0.2 米的杯子 Cluster。

虽然距离相同，但建筑在屏幕上可能占几十万个像素，杯子可能只占几十个像素。

如果使用相同距离阈值：

- 建筑可能过早使用粗 LOD；
- 杯子可能一直使用过细 LOD。

Screen-Space Footprint 会自动考虑两者尺寸差异。

另一个反例是非常细长的 Cluster。使用包围球可能覆盖大量空白区域，从而高估实际 Footprint，导致系统选择比实际需要更细的 LOD。

## 代码实现

以下代码假设：

- `FocalX` 和 `FocalY` 使用像素单位；
- `CenterWS` 是 Cluster Group 世界空间中心；
- `RadiusLS` 是资产局部空间半径；
- 实例可能存在缩放。

```text
function ComputeFootprintPixels(
    CenterLS,
    RadiusLS,
    LocalToWorld,
    WorldToView,
    FocalX,
    FocalY):

    CenterWS = TransformPosition(LocalToWorld, CenterLS)
    CenterVS = TransformPosition(WorldToView, CenterWS)

    # 不同引擎的 View Space 前向轴不同
    Depth = GetPositiveViewDepth(CenterVS)

    # 非均匀缩放时采用最大轴缩放，得到保守包围球
    ScaleX = Length(LocalToWorld.AxisX)
    ScaleY = Length(LocalToWorld.AxisY)
    ScaleZ = Length(LocalToWorld.AxisZ)
    MaxScale = Max(ScaleX, ScaleY, ScaleZ)

    RadiusWS = RadiusLS * MaxScale

    # 与相机过近或穿过近裁剪面时，强制认为 Footprint 很大
    if Depth <= RadiusWS:
        return INFINITY

    RadiusPixelsX = FocalX * RadiusWS / Depth
    RadiusPixelsY = FocalY * RadiusWS / Depth

    Footprint =
        PI *
        RadiusPixelsX *
        RadiusPixelsY

    return Footprint
```

LOD 选择：

```text
CurrentFootprint =
    ComputeFootprintPixels(CurrentCluster)

ParentFootprint =
    ComputeFootprintPixels(ParentCluster)

SelectCurrent =
    CurrentFootprint <= Tolerance
    and
    Tolerance < ParentFootprint
```

对于 Streaming-aware 层次遍历，可以写成：

```text
function TraverseCluster(Cluster):

    Footprint = ComputeFootprintPixels(Cluster)

    NeedRefine =
        Footprint > Tolerance
        and
        Cluster.HasChildren

    if not NeedRefine:
        Render(Cluster)
        return

    if AreAllChildPagesResident(Cluster):
        for Child in Cluster.Children:
            TraverseCluster(Child)
    else:
        Render(Cluster)
        RequestChildPages(Cluster)
```

这样子 Page 尚未加载时仍渲染父 Cluster，不会出现孔洞。

## 在实际系统中的作用

- 作为 Cluster LOD 选择的主要指标。
- 作为 GPU Cluster Selection 的并行计算输入。
- 作为 Page Streaming 请求优先级的一部分。
- 作为 Debug 可视化中判断过细或过粗 LOD 的指标。
- 作为不同相机、分辨率、FOV 下统一比较 Cluster 屏幕重要性的尺度。
- 作为距离 LOD 的替代或补充，减少手工配置资产距离阈值。
- 作为后续结合简化误差、注视点和运动预测的基础信号。

## 在我的项目中的应用

- 项目：**UE 3D Gaussian Splatting 插件**
- 使用位置：
  - GPU Cluster Selection Compute Shader。
  - Cluster Hierarchy Traversal。
  - Gaussian Page Streaming Request Pass。
  - Page 预取优先级计算。
  - LOD Debug Visualization。
- 最终决策：
  - 使用像素面积作为主要 LOD 指标。
  - Metadata 和包围体永久驻留 GPU。
  - 根据当前 Cluster Footprint 判断是否需要继续细分。
  - 子 Page 不驻留时继续渲染父 Cluster，并提交异步 Page Request。
  - 使用 Footprint 与阈值的比例计算 Streaming 优先级。
  - 加入预取阈值和滞回阈值，减少 Page Thrashing。

建议使用两套阈值：

```text
PrefetchThreshold = 0.7 × Tolerance
RefineThreshold   = 1.0 × Tolerance
CoarsenThreshold  = 0.8 × Tolerance
```

例如：

- $F>0.7\tau$：开始预取子 Page。
- $F>\tau$：子 Page 已驻留时进入细层。
- $F<0.8\tau$：允许退回父层。

## 容易混淆的概念

### 与 **距离 LOD** 的区别

| 对比项       | Screen-Space Footprint                 | 距离 LOD                    |
| ------------ | -------------------------------------- | --------------------------- |
| 定义         | 对象投影后覆盖的近似像素面积           | 对象或 Cluster 到相机的距离 |
| 考虑对象尺寸 | 是                                     | 通常否                      |
| 考虑分辨率   | 是                                     | 否                          |
| 考虑 FOV     | 是                                     | 否                          |
| 考虑实例缩放 | 可以                                   | 通常需要额外处理            |
| 作用         | 根据最终画面大小选择 LOD               | 根据世界距离选择 LOD        |
| 使用场景     | GPU Driven LOD、虚拟几何、3DGS Cluster | 简单物体 LOD                |
| 可迁移性     | 较强                                   | 需要针对不同资产配置        |
| 精确程度     | 更接近视觉需求                         | 实现简单但较粗糙            |

### 与 **Screen-Space Radius** 的区别

Screen-Space Radius 测量投影后的线性半径：

$$
\rho\propto\frac{r}{z}
$$

Screen-Space Footprint 测量投影后的面积：

$$
F\propto\rho^2
$$

二者可以互相转换：

$$
F\approx\pi\rho_x\rho_y
$$

Radius 更适合：

- 判断单个 Gaussian 是否小于一个像素；
- 做半径裁剪；
- 估计 tile 覆盖范围。

Footprint 更适合：

- 判断整个 Cluster 的细节密度；
- 选择 Cluster LOD；
- 估计一个局部区域的总屏幕重要性。

### 与 **Screen-Space Error** 的区别

Screen-Space Footprint 衡量：这个 Cluster 在屏幕上有多大。

Screen-Space Error 衡量：使用当前简化表示，相比更精细表示可能产生多大的屏幕误差。

Footprint 是一种间接指标。它隐含假设不同 Cluster：

- Gaussian 数量接近；
- 简化质量接近；
- 细节密度接近。

如果不同 Cluster 的简化误差差异很大，那么使用真正的 Screen-Space Error 会比单纯 Footprint 更准确。

## 常见误解

### 误解一

错误理解：Footprint 越大，说明当前 Cluster 越精细。

正确理解：Footprint 越大，只说明当前 Cluster 在屏幕上覆盖得越大。

如果不同 Cluster 包含近似相同数量的 Gaussian，那么覆盖范围越大，单位屏幕面积获得的 Gaussian 越少，因此当前层反而可能不够精细。

### 误解二

错误理解：Footprint 就是物体和相机之间的距离。

正确理解：Footprint 同时受世界空间尺寸、相机距离、FOV、分辨率、实例缩放和投影方式共同影响。距离只是其中一个变量。

### 误解三

错误理解：只要 $F<\tau$，当前 Cluster 就一定应该被选择。

正确理解：仅有 $F_c\leq\tau$ 还不够，因为它的父 Cluster 也可能满足阈值。完整选择条件是 $F_c\leq\tau<F_p$，这保证选择的是满足要求的最粗层级，而不是任意一个足够细的层级。

### 误解四

错误理解：Footprint 是精确的像素覆盖数量。

正确理解：论文使用包围球和近似透视投影，因此 Footprint 是估计值，不是逐像素统计结果。它的主要用途是稳定而快速地进行 LOD 决策，而不是精确计算实际覆盖像素。

### 误解五

错误理解：所有项目都可以直接使用论文中的 $\tau=2048$。

正确理解：$\tau$ 是经验参数，会受到 Cluster 中的 Gaussian 数量、Gaussian 压缩方式、资产重建质量、Local Splatting 简化误差、显示设备、目标帧率以及是否使用 TAA 或 TSR 等因素影响。需要在自己的项目中重新标定。

## 优点

- 计算简单，只需要中心、半径和相机参数。
- 非常适合 GPU 并行执行。
- 不需要访问 Cluster 中每个 Gaussian。
- 比纯距离 LOD 更符合最终视觉结果。
- 自动适应分辨率和 FOV。
- 自动适应不同尺寸的资产。
- 能作为统一的 LOD 和 Streaming 重要性指标。
- 适合拥有大量实例的组合场景。
- 可以避免为每种资产手工配置距离阈值。
- 对相同 Gaussian 数量的 Cluster 具有较好的可比较性。

## 局限性

### 论文说明的局限

- 包围球可能高估细长或稀疏 Cluster 的实际屏幕覆盖面积。
- 论文的半径主要由 Gaussian 中心位置得到，可能没有完整考虑 Gaussian 自身尺度。
- 当 Cluster 接近相机或穿过近裁剪面时，$r/z$ 近似可能失效。
- 离屏幕中心较远时，简单椭圆近似可能不够准确。

### 我发现的局限

- 只衡量屏幕面积，不直接衡量简化产生的视觉误差。
- 不考虑颜色、透明度和高频纹理的重要性。
- 不考虑 Cluster 是否被其他物体遮挡。
- 不考虑观察者的注视点和视觉显著性。
- 阈值通常需要结合资产和渲染器进行经验调节。
- 非均匀缩放时使用最大缩放轴会产生保守估计。
- 相机快速运动时，单帧 Footprint 无法预测未来需求，可能产生 Streaming 延迟。
- 在阈值附近可能出现 LOD 来回切换，需要 Hysteresis。

### 改进方向

对于实际引擎，可以把包围球半径改为更保守的形式：

$$
r=
\max_g
\left(
\left|\mathbf p_g-\mathbf c\right|
+
k\sigma_{\max,g}
\right)
$$

其中：

- $\sigma_{\max,g}$ 是 Gaussian 最大主轴尺度；
- $k$ 表示希望覆盖多少个标准差，例如 2 或 3。

这样能够把 Gaussian 自身的空间范围纳入 Bounds。

## 适用场景

- 3D Gaussian Splatting Cluster LOD。
- Nanite 风格的虚拟化几何。
- 点云和 Surfel LOD。
- GPU Driven Rendering。
- Out-of-Core Rendering。
- Page Streaming 请求调度。
- 大型城市、森林和人群场景。
- 多实例资产组合场景。
- VR 和 XR 动态细节管理。
- Foveated Rendering。
- 屏幕空间重要性排序。
- Occlusion Culling 前的粗粒度优先级判断。

## 来源与证据

### 来源一

- 来源：@ref(ch-rk-virtualized-3dgs, text="Virtualized 3D Gaussians")
- 位置：第 4–5 页 / Section 3.3–3.4 / Figure 5、Figure 6
- 支持的结论：
  - Cluster Group 可以使用包围球表示。
  - 包围球投影后的屏幕面积可以作为 Footprint。
  - Footprint 会随半径、深度、焦距和分辨率变化。
  - 可以使用 $F_c\leq\tau<F_p$ 选择合适的 Cluster。
  - Footprint Tolerance 可以在运行时调节，以平衡性能和质量。

### 来源二

- 来源：**Virtualized 3D Gaussians 实验与消融**
- 位置：第 8–9 页 / Section 5.4.2 / Figure 11、Figure 12 / Table 1
- 支持的结论：
  - 较小的 $\tau$ 会选择更细的 Cluster。
  - 较大的 $\tau$ 会减少选中的 Gaussian 数量并提高渲染速度。
  - $\tau$ 过大时会造成视觉质量下降。
  - Forest 场景的主要实验使用 $\tau=2048$。

## 不同来源的观点

### 共同结论

- LOD 决策应当与对象在最终屏幕上的大小相关。
- 单纯使用世界空间距离无法完整描述视觉细节需求。
- 屏幕空间指标能够适应不同距离、尺寸、FOV 和分辨率。
- 运行时应选择满足视觉要求的最低成本表示。

### 存在差异的地方

- V3DG 使用 Cluster Group 的投影面积作为细节需求代理。
- 传统 Mesh LOD 经常使用投影后的几何误差，即 Screen-Space Error。
- 单个 Gaussian 裁剪通常使用 Screen-Space Radius。
- Nanite 类型系统通常同时考虑 Cluster Bounds 和预计算简化误差。
- V3DG 当前的 Footprint 更简单，但没有直接表达不同 Cluster 的简化质量差异。

### 我的判断

- 对第一版 3DGS Cluster LOD，Footprint 是非常合适的指标，因为计算简单、稳定且容易并行。
- 如果后续希望提高 LOD 精度，应为每个父子层级预计算一个 Local Splatting Error。
- 最终可以把 Footprint 和简化误差结合成类似 Screen-Space Error 的指标：

$$
    E_{\text{screen}} = F \cdot E_{\text{local}}
$$

    或者：

$$
    E_{\text{screen}} = \frac{f}{z}E_{\text{world}}
$$

- 对 Streaming 系统，Footprint 不仅应该决定是否细分，还应影响：
  - Page Request Priority；
  - Prefetch 时机；
  - Page Eviction 权重；
  - 每个资产的显存预算。
- 对靠近相机、快速移动或位于视线中心的 Cluster，可以额外提高优先级。

## 尚未解决的问题

- 论文中的 $f_x, f_y$ 最终使用的是像素焦距还是 NDC 焦距？
- 作者代码中是否严格使用论文公式，还是存在额外缩放系数？
- 包围球半径是否考虑 Gaussian 的尺度，还是只考虑 Gaussian 中心？
- 对非常细长的 Cluster，包围球估计会产生多大误差？
- 非均匀实例缩放时，作者如何计算世界空间半径？
- Cluster 穿过 Near Plane 时如何处理？
- 是否应该使用视点到包围球表面的距离代替中心深度？
- 不同 FOV 和分辨率下，$\tau$ 是否能够保持完全一致？
- 是否可以把 Local Splatting 的离线误差加入 LOD 决策？
- 是否应该使用包围椭球代替包围球？
- Footprint 与实际 Gaussian Tile 数量之间的相关性有多强？
- 是否可以使用前一帧的 Footprint 变化率进行 Streaming 预测？
- UE 中 TSR 是否允许使用更大的 $\tau$ 而保持相似画质？
- Streaming Page 应按 Footprint、LOD Gap 还是实例请求数量排序？
- 屏幕外但即将进入视锥体的 Cluster 应如何预取？

## 相关概念

### 前置知识

- **透视投影**
- **View Space**
- **Screen Space**
- **Normalized Device Coordinates**
- **相机焦距与 FOV**
- **包围球**
- **3D Gaussian Splatting**
- **Level of Detail**

### 组成部分

- **Cluster Bounds**
- **Projected Radius**
- **Pixel Focal Length**
- **Footprint Tolerance**
- **Parent-Child Cluster**
- **Cluster Cut**
- **LOD Selection**

### 相似概念

- **Screen-Space Radius**
- **Screen-Space Error**
- **Projected Area**
- **Solid Angle**
- **距离 LOD**
- **Geometric Error**
- **Mip Level Selection**

### 后续知识

- **GPU Cluster Selection**
- **Virtualized 3D Gaussian**
- **Gaussian Page Streaming**
- **Residency-Aware Traversal**
- **LOD Hysteresis**
- **LOD Popping**
- **Page Request Priority**
- **GPU Driven Rendering**
- **Nanite Cluster Cut**
- **Out-of-Core Rendering**

## 所属主题地图

- **3D Gaussian Splatting MOC**
- **实时渲染 MOC**
- **Level of Detail MOC**
- **GPU Driven Rendering MOC**
- **Virtualized Geometry MOC**
- **UE 3DGS 插件开发 MOC**
