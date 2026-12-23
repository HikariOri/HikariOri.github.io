---
id: ch-rk-gaussian-cluster
title: "Gaussian Cluster"
tags: ["3dgs", "lod"]
---

# Gaussian Cluster

## 一句话解释

**Gaussian Cluster 是一组空间上彼此邻近、被统一用于裁剪、LOD 选择、调度和渲染的 3D Gaussian。**

在 V3DG 中，一个最细层 Cluster 默认包含约 4096 个 Gaussian，是整个层次化 LOD 系统的基本管理单位。

## 直觉理解

不使用复杂术语时，可以把它理解为：**把成千上万个零散的小高斯，打包成一个可以整体管理的“局部块”。**

例如，一棵树可能包含 30 万个 Gaussian。系统不会逐个决定每个 Gaussian 是否应该渲染，而是先把它们划分成几十个局部块：

```text
整棵树
├── Cluster 0：树冠左上区域
├── Cluster 1：树冠右上区域
├── Cluster 2：树干中部区域
├── Cluster 3：树根附近区域
└── ...
```

这里的划分只是空间上的局部划分，并不一定理解“树冠”“树干”等语义。

Cluster 的作用类似于：

- Meshlet 中的一组三角形；
- Nanite 中的 Geometry Cluster；
- 点云系统中的 Point Block；
- 虚拟纹理中的 Tile；
- BVH 中的局部节点。

## 为什么需要它

### 核心问题

它解决的是：

**单个 Gaussian 数量太大，无法高效地逐个进行 LOD、裁剪、Streaming 和调度。**

一个大型 3DGS 场景可能包含上亿个 Gaussian。如果对每个 Gaussian 单独进行：

- LOD 判断；
- 包围体计算；
- Page Residency 查询；
- Streaming 请求；
- CPU 或 GPU 调度；
- Debug 统计；

管理开销会非常大。

### 现有方法的不足

没有 Cluster 时容易遇到以下困难：

- LOD 选择粒度过细，需要检查大量 Gaussian。
- 单独删除 Gaussian 容易造成孔洞和局部消失。
- 很难建立稳定的父子层次关系。
- Streaming 时 Page 过于零散，磁盘随机读取次数过多。
- GPU 请求和间接调度数量过大。
- 无法以较低成本进行粗粒度视锥裁剪和遮挡裁剪。
- 很难保证 LOD 切换后的局部外观完整性。

Cluster 将数千个 Gaussian 变成一个逻辑单位，使系统可以先做粗粒度决策，再处理其中的 Gaussian。

## 正式定义

### 它是什么

设一个 3DGS 资产中的全部 Gaussian 集合为：

$$
G={g_1,g_2,\ldots,g_{N_G}}
$$

一个 Gaussian Cluster 可以定义为 Gaussian 集合 $G$ 的一个局部子集：

$$
C_i\subseteq G
$$

并满足：

$$
|C_i|\approx n_{G\in C}
$$

其中 $n_{G\in C}$ 是目标 Cluster 大小。

在 V3DG 的默认配置中：

$$
n_{G\in C}=4096
$$

不同 Cluster 之间通常由空间聚类算法生成，使同一个 Cluster 中的 Gaussian 中心尽量空间相邻。

### 层次结构

最细层 Cluster 集合可以表示为：

$$
C_0={C_0^1,C_0^2,\ldots,C_0^{N_{C_0}}}
$$

随后通过局部简化生成更粗层级：

$$
C_0\rightarrow C_1\rightarrow C_2\rightarrow\cdots\rightarrow C_m
$$

其中每向上一层，Cluster 数量和 Gaussian 总数大约减半。

## 核心原理

### 1. 将局部相邻 Gaussian 作为一个整体管理

一个 Cluster 中的 Gaussian 应尽量属于同一局部空间区域。

这样做有几个原因：

- 一个包围体可以较紧地覆盖整个 Cluster。
- Cluster 可以整体进行 Frustum Culling。
- 局部区域可以独立选择 LOD。
- 简化操作只需要关注一个有限空间范围。
- Streaming 时读取一个 Cluster，得到的是一块相对完整的局部内容。

如果一个 Cluster 同时包含树根、树冠和远处漂浮噪声，它的包围体会很大，屏幕空间估计和 Streaming 效率都会下降。

### 2. Cluster 是层次结构中的 LOD 节点

在 V3DG 中，Cluster 不只是数据分块，也是 LOD 层次中的节点。

两个相邻的细层 Cluster 可以组成一个 Cluster Group：

$$
CG={C_a,C_b}
$$

然后利用 Local Splatting 生成一个更粗的父 Cluster：

$$
C_a\cup C_b
\xrightarrow{\text{Simplification}}
C_p
$$

形成父子关系：

```text
        Parent Cluster
        /             \
Child Cluster A   Child Cluster B
```

运行时根据屏幕空间 Footprint 选择父层或子层，而不是始终渲染最细层。

## 数学表达

### Cluster 的集合定义

设一个 Cluster 为：

$$
C_i={g_j\mid j\in I_i}
$$

其中 Gaussian 数量约为：

$$
|C_i|\approx n_{G\in C}
$$

V3DG 默认：

$$
n_{G\in C}=4096
$$

### 最细层 Cluster 数量

最细层 Cluster 数量近似为：

$$
N_{C_0}
\approx
\left\lceil
\frac{N_G}{n_{G\in C}}
\right\rceil
$$

### Cluster Bounds

Cluster 或 Cluster Group 的空间中心可以表示为：

$$
\mathbf c=
\frac{1}{|C|}
\sum_{g\in C}\mathbf p_g
$$

包围球半径可以表示为：

$$
r=
\max_{g\in C}
\left|
\mathbf p_g-\mathbf c
\right|
$$

### 父 Cluster 简化关系

两个细层 Cluster 简化为一个父 Cluster：

$$
C_a,C_b
\xrightarrow{\text{Local Splatting}}
C_p
$$

并满足近似关系：

$$
| C_p |
\approx
\frac{|C_a|+|C_b|}{2}
$$

### 符号含义

| 符号 | 含义 |
| --- | --- |
| $G$ | 资产中的全部 Gaussian |
| $g$ | 单个 3D Gaussian |
| $C_i$ | 第 $i$ 个 Cluster |
| $I_i$ | 属于 Cluster $C_i$ 的 Gaussian 索引集合 |
| $N_G$ | 资产中的 Gaussian 总数 |
| $N_{C_0}$ | 最细层 Cluster 数量 |
| $n_{G\in C}$ | 每个 Cluster 的目标 Gaussian 数量 |
| $\mathbf p_g$ | Gaussian $g$ 的中心位置 |
| $\mathbf c$ | Cluster 的空间中心 |
| $r$ | Cluster 的包围球半径 |
| $C_a,C_b$ | 两个细层子 Cluster |
| $C_p$ | 由子 Cluster 简化得到的父 Cluster |

## 推导过程

1. **取得所有 Gaussian 的空间位置**

    对每个 Gaussian 读取中心：

$$
    \mathbf p_g=(x_g,y_g,z_g)
$$

2. **使用空间聚类划分最细层**

    V3DG 使用 Binary Median Split，将 Gaussian 递归分成数量相对均衡的局部集合。

3. **控制每个 Cluster 的 Gaussian 数量**

    当一个集合中的 Gaussian 数量接近 4096 时停止继续划分，形成最细层 Cluster。

4. **重新对 Cluster 进行空间分组**

    将空间相邻的 Cluster 两两组成 Cluster Group。

5. **合并子 Cluster 的 Gaussian**

    取出两个子 Cluster 中约 8192 个 Gaussian：

$$
    G_o=C_a\cup C_b
$$

6. **选择一半 Gaussian 作为粗层初始化**

    根据尺度和不透明度等影响保留约一半 Gaussian：

$$
    8192\rightarrow4096
$$

7. **执行 Local Splatting**

    使用多个伪视角比较原始表示和简化表示，通过可微渲染优化简化 Gaussian。

8. **生成父 Cluster**

    将优化后的约 4096 个 Gaussian 作为新的父层 Cluster。

9. **重复构建更粗层级**

    直到层次顶部只剩少数 Cluster。

## 图示

![Gaussian Cluster Hierarchy](../assets/gaussian-cluster-hierarchy.png)

建议绘制或截取以下两类图：

- 论文第 4 页 Figure 3：最细层 Cluster 和 Cluster Group 的空间划分。
- 论文第 4 页 Figure 6：Cluster 的逐层简化和父子关系。

可自行绘制：

```text
原始 Gaussian
● ● ● ● ● ● ● ●

        空间聚类
            ↓

┌───────────┐  ┌───────────┐
│ Cluster A │  │ Cluster B │
│ 4096 GS   │  │ 4096 GS   │
└───────────┘  └───────────┘
          \       /
           \     /
        Cluster Group
           8192 GS
               ↓
       Local Splatting
               ↓
       ┌─────────────┐
       │ Parent      │
       │ Cluster     │
       │ 4096 GS     │
       └─────────────┘
```

## 示例

### 简单示例

假设一个资产有：

$$
N_G=32768
$$

个 Gaussian。

每个 Cluster 包含 4096 个 Gaussian，则最细层有：

$$
32768/4096=8
$$

个 Cluster：

| 层级 | Cluster 数 | Gaussian 总数 |
| ------ | ---------- | ------------- |
| Level 0 | 8 | 32768 |
| Level 1 | 4 | 16384 |
| Level 2 | 2 | 8192 |
| Level 3 | 1 | 4096 |

所有层级都被保留，因此总共存储：

$$
32768+16384+8192+4096=61440
$$

个 Gaussian。

### 实际示例

一棵树资产包含约 315,000 个 Gaussian。

按每个 Cluster 4096 个 Gaussian 计算：

$$
315000/4096\approx77
$$

最细层大约产生 77 个 Cluster。

运行时：

- 树冠靠近相机的区域可能选择 Level 0 Cluster；
- 树干中距离区域可能选择 Level 2 Cluster；
- 远处树枝可能选择 Level 4 Cluster。

因此，同一个树实例内部可以同时使用来自不同层级的 Cluster，而不是整棵树统一使用一个 LOD。

### 反例

假设不进行空间聚类，而是按原始文件索引顺序，每 4096 个 Gaussian 划为一组。

如果原始索引没有空间局部性，一个 Cluster 可能包含：

- 一部分树冠；
- 一部分树根；
- 一部分树干；
- 几个远离主体的噪声点。

这会导致：

- Cluster 包围球非常大；
- Footprint 被高估；
- Frustum Culling 效果较差；
- Page Streaming 加载很多当前视角不需要的 Gaussian；
- Local Splatting 需要同时拟合不相邻区域；
- 局部 LOD 选择失去意义。

## 代码实现

以下是概念性的最细层 Cluster 构建流程：

```text
function BuildLeafClusters(Gaussians, TargetClusterSize):

    RootIndices = AllGaussianIndices()

    PendingNodes = Queue()
    PendingNodes.Push(RootIndices)

    Clusters = []

    while PendingNodes is not empty:

        Indices = PendingNodes.Pop()

        if Count(Indices) <= TargetClusterSize:
            Clusters.Add(CreateCluster(Indices))
            continue

        Axis = SelectSplitAxis(Indices)

        Sort Indices by Gaussian.Position[Axis]

        Mid = Count(Indices) / 2

        LeftIndices  = Indices[0 : Mid]
        RightIndices = Indices[Mid : End]

        PendingNodes.Push(LeftIndices)
        PendingNodes.Push(RightIndices)

    return Clusters
```

论文明确使用 Binary Median Split，但正文没有完整说明 `SelectSplitAxis` 的具体策略。工程上通常可以选择：

| 策略 | 说明 |
| ---- | ---- |
| 包围盒最长轴 | 选择 AABB 最长的轴向 |
| 位置方差最大的轴 | 选择高斯中心分布方差最大的轴向 |
| 固定 X/Y/Z 循环 | 按层级依次轮换切分轴 |

Cluster 数据结构：

```text
struct GaussianClusterMeta
{
    uint ClusterId

    uint ParentClusterId
    uint FirstChildClusterId
    uint ChildCount
    uint Level

    float3 Center
    float Radius

    uint GaussianOffset
    uint GaussianCount

    uint PageId
    uint PageOffset
}
```

构建父层：

```text
function BuildParentCluster(ClusterA, ClusterB):

    OriginalGaussians =
        Gather(ClusterA) + Gather(ClusterB)

    SimplifiedGaussians =
        SelectImportantHalf(OriginalGaussians)

    ExpandScale(
        SimplifiedGaussians,
        pow(2, 1 / 6)
    )

    LocalSplattingOptimize(
        OriginalGaussians,
        SimplifiedGaussians
    )

    Parent =
        CreateCluster(SimplifiedGaussians)

    Parent.Children = [ClusterA, ClusterB]

    return Parent
```

运行时层次遍历：

```text
function TraverseCluster(Cluster):

    if not PassFrustumCull(Cluster.Bounds):
        return

    Footprint =
        ComputeScreenSpaceFootprint(Cluster)

    NeedRefine =
        Footprint > Tolerance
        and Cluster.HasChildren

    if not NeedRefine:
        EmitRenderCluster(Cluster)
        return

    if AllChildPagesResident(Cluster):
        for Child in Cluster.Children:
            TraverseCluster(Child)
    else:
        EmitRenderCluster(Cluster)
        RequestChildPages(Cluster)
```

## 在实际系统中的作用

- 作为 LOD 选择的基本单位。
- 作为 Frustum Culling 的基本单位。
- 作为 Occlusion Culling 的候选单位。
- 作为层次树中的父子节点。
- 作为 Local Splatting 的输出单位。
- 作为 GPU Compute Shader 的调度单位。
- 作为 Gaussian Work Item 展开的上层单位。
- 作为 Debug 可视化和性能统计单位。
- 作为 Page Packing 时的最小逻辑数据块。
- 作为 Streaming Request 的来源。
- 作为 Streaming Residency 查询的关联对象。
- 作为实例内部局部 LOD 的单位。
- 降低逐 Gaussian 判断和调度的开销。
- 保持远距离资产局部结构的完整性。

## 在我的项目中的应用

- 项目：**UE 3D Gaussian Splatting 插件**
- 使用位置：
  - 资产导入后的 Offline Build。
  - Binary Median Split 聚类阶段。
  - Local Splatting 层次构建阶段。
  - GPU Cluster Selection Compute Shader。
  - Screen-Space Footprint 计算。
  - Cluster Hierarchy Traversal。
  - Gaussian Page Streaming。
  - GPU Driven Rasterization。
  - Cluster Debug Visualization。
- 最终决策：
  - Cluster 作为 LOD、裁剪和调度单位。
  - Page 作为磁盘 IO、解压和显存驻留单位。
  - Cluster 不直接等同于 Page。
  - 最细层暂时使用约 4096 个 Gaussian。
  - 对 Gaussian 数量不足 4096 的尾部 Cluster 单独保存。
  - Metadata 全部常驻 GPU。
  - Gaussian Payload 按 Page 流式加载。
  - 子 Cluster Page 未全部驻留时继续渲染父 Cluster。
  - 后续根据 GPU Profiling 调整 Cluster 大小。

## 容易混淆的概念

### 与 **Cluster Group** 的区别

| 对比项 | Gaussian Cluster | Cluster Group |
| --- | --- | --- |
| 定义 | 一组空间相邻的 Gaussian | 一组相邻 Cluster 的临时集合 |
| 默认大小 | 约 4096 个 Gaussian | 2 个 Cluster，约 8192 个 Gaussian |
| 是否长期保存 | 是 | 主要用于构建和 Footprint 关系 |
| 作用 | LOD、裁剪、渲染和调度 | 局部简化和父层生成 |
| 是否是运行时选择单位 | 是 | 通常不是最终渲染单位 |
| 层次关系 | 作为树节点存在 | 用于连接和简化相邻节点 |
| 使用场景 | Online Selection | Offline Build |

### 与 **Gaussian Page** 的区别

| 对比项 | Gaussian Cluster | Gaussian Page |
| --- | --- | --- |
| 定义 | 一组具有空间和 LOD 含义的 Gaussian | 一块可以独立读取和驻留的数据 |
| 主要目标 | 视觉和空间局部性 | IO、压缩和显存管理效率 |
| 是否参与 LOD | 是 | 间接参与 |
| 是否参与 Streaming | 产生请求 | 实际被加载和淘汰 |
| 大小依据 | Gaussian 数量和空间范围 | 磁盘读取与显存分配粒度 |
| 一对一关系 | 不一定 | 一个 Page 可包含多个 Cluster |
| 使用场景 | LOD、Culling、Rendering | Streaming、Page Table、VRAM Pool |

### 与 **单个 3D Gaussian** 的区别

| 对比项 | Gaussian Cluster | 单个 Gaussian |
| --- | --- | --- |
| 定义 | 数千个 Gaussian 的集合 | 一个椭球图元 |
| 作用 | 管理和调度 | 最终渲染 |
| 数量 | 相对较少 | 可达到上亿 |
| LOD 判断 | 适合 | 过于细粒度 |
| 包围体 | 一个 Cluster Bounds | Gaussian 自身椭球 |
| Streaming | 适合作为逻辑单位 | 不适合逐个加载 |

### 与 **Nanite Cluster** 的区别

| 对比项 | Gaussian Cluster | Nanite Cluster |
| --- | --- | --- |
| Primitive | 3D Gaussian | 三角形 |
| 表示内容 | 几何、颜色、透明度、可能包含 SH | 几何和材质属性 |
| 简化方式 | Local Splatting 外观优化 | Mesh Simplification |
| 边界性质 | Gaussian 边界柔性、可重叠 | Mesh 边界通常需要保持连续 |
| 最终渲染方式 | Splatting 与 Alpha Blending | Triangle Rasterization |
| 核心目标 | 控制 Gaussian 数量 | 控制 Triangle 数量 |

## 常见误解

### 误解一

错误理解：Cluster 是一个语义完整的物体部分，例如树冠或树干。

正确理解：Cluster 主要由空间聚类得到，不保证具有语义意义。它可能大致落在树冠区域，但算法并不知道”树冠”这个概念。

### 误解二

错误理解：两个 Cluster 合并，就是把高斯数组拼接起来。

正确理解：直接拼接后 Gaussian 数量不会减少。V3DG 的”合并”指通过 Local Splatting，用更少 Gaussian 重新拟合两个子 Cluster 的整体外观。

### 误解三

错误理解：一个 Cluster 只能属于一个固定 LOD。

正确理解：一个具体 Cluster 节点属于一个层级，但一个资产在运行时可以同时选择多个层级中的不同 Cluster。

### 误解四

错误理解：Cluster 和 Page 必须一一对应。

正确理解：Cluster 是视觉和 LOD 单位，Page 是 IO 和 Residency 单位。一个 Page 可以包含多个 Cluster，一个较大 Cluster 也可以拆成多个数据块。

### 误解五

错误理解：Cluster 越小越好。

正确理解：

Cluster 太小时：

- Metadata 数量增加；
- GPU 遍历开销增加；
- Page 请求更零散；
- Draw 或 Dispatch 调度变多。

Cluster 太大时：

- LOD 粒度过粗；
- Bounds 不够紧；
- Streaming 加载无用数据；
- 局部细化能力变弱。

Cluster 大小是性能、画质和管理开销之间的折中。

### 误解六

错误理解：父 Cluster 中的 Gaussian 是子 Cluster Gaussian 的简单平均。

正确理解：父 Cluster 通过多视角可微渲染进行外观拟合，不存在稳定的一一对应关系。

## 优点

- 显著减少 LOD 判断对象数量。
- 适合 GPU 并行处理。
- 便于构建父子层次结构。
- 支持同一资产内部使用不同 LOD。
- 便于进行粗粒度 Frustum Culling。
- 便于进行 Occlusion Culling。
- 便于生成稳定的 Streaming 请求。
- 可以作为 Page Packing 的逻辑输入。
- Local Splatting 可以在局部范围内并行构建。
- 能避免简单逐 Gaussian 删除形成的大面积孔洞。
- Metadata 体积通常较小，适合全部常驻 GPU。
- 与 Nanite、Meshlet 和虚拟几何系统的设计思路兼容。

## 局限性

### 论文说明的局限

- 层级全部保存会增加磁盘占用。
- 父子层切换可能产生 Popping。
- Local Splatting 构建成本较高。
- 简化后的父 Cluster 可能抑制部分高频细节。
- 当前层次关系主要适合刚性资产，对动态变形资产支持有限。

### 我发现的局限

- Cluster 边界不一定符合物体语义。
- 固定 Gaussian 数量不代表固定空间尺寸。
- 稀疏区域的 Cluster 可能覆盖很大范围。
- 密集区域的 Cluster 可能空间范围很小。
- Binary Median Split 未必得到最优空间划分。
- 包围球可能高估细长或稀疏 Cluster 的范围。
- Cluster 太大会降低 LOD 选择精度。
- Cluster 太小会增加 Metadata 和遍历成本。
- Cluster 内部仍可能包含不可见 Gaussian。
- Cluster 级裁剪无法代替最终 Gaussian 级投影和 Tile Culling。
- 对动态变形资产，预构建 Cluster Bounds 和层次关系可能失效。
- 非均匀缩放会使包围球变得保守。
- Cluster 只是逻辑单位，还需要 Page、Streaming 和 Residency 系统才能真正支持超大场景。

### 改进方向

- 为每个 Cluster 同时保存 Sphere 和 AABB，降低细长 Cluster 的保守误差。
- 为父子关系保存 Local Splatting Error，使 LOD 决策不只依赖 Footprint。
- 根据资产密度、GPU 时间和 Page 利用率动态调整目标 Cluster 大小。
- 将 Cluster 与 Page 分离设计，但让相邻兄弟 Cluster 尽量打包到同一 Refinement Group。

## 适用场景

- 大规模 3D Gaussian Splatting。
- Cluster-based LOD。
- Nanite 风格的虚拟化 3DGS。
- Gaussian Page Streaming。
- Out-of-Core Rendering。
- GPU Driven Gaussian Rendering。
- 多实例森林、人群和城市。
- VR、XR 和高分辨率实时渲染。
- Cluster 级 Occlusion Culling。
- Cluster 级 Streaming 优先级计算。
- Gaussian 资产编辑器和调试工具。
- 分布式或离线 Gaussian 简化构建。

## 来源与证据

### 来源一

- 来源：@ref(ch-rk-virtualized-3dgs, text="V3DG")
- 位置：第 3–4 页 / Section 3.1 / Figure 2–3
- 支持的结论：
  - Cluster 是 V3DG LOD 系统的基本单位。
  - Gaussian 会首先按照空间位置被划分成最细层 Cluster。
  - 默认每个 Cluster 包含约 4096 个 Gaussian。
  - 作者使用 Binary Median Split 构建最细层 Cluster。

### 来源二

- 来源：@ref(ch-rk-virtualized-3dgs, text="V3DG")
- 位置：第 4 页 / Section 3.2 / Figure 4、Figure 6
- 支持的结论：
  - 相邻 Cluster 会组成 Cluster Group。
  - 默认两个 Cluster 为一组。
  - Cluster Group 中的 Gaussian 被简化一半。
  - Local Splatting 用于保持简化前后的局部外观。
  - 默认形成二叉树式的父子层次。

### 来源三

- 来源：**V3DG 附录**
- 位置：第 12 页 / Appendix B / Algorithm 1
- 支持的结论：
  - 最细层 Cluster 通过 `Split` 生成。
  - 每一层对 Cluster 重新分组并执行 `Simplify`。
  - 更粗层的 Cluster 数量约为上一层的一半。
  - 全部层级最终被写入 Bundle。

### 来源四

- 来源：**V3DG 消融实验**
- 位置：第 15 页 / Appendix C.1 / Figure 19 / Table 5
- 支持的结论：
  - 作者测试了不同 Cluster 大小与 Cluster Group 大小组合。
  - $(4096\times2)$ 是论文采用的默认配置。
  - 在其测试中，树结构和更复杂分组配置的最终质量差异不明显。

## 不同来源的观点

### 共同结论

- 单个 Primitive 数量过大时，需要采用 Cluster 进行分组管理。
- Cluster 应尽量具有空间局部性。
- Cluster 可以作为裁剪、LOD 和 Streaming 的上层单位。
- 层次结构允许远处使用更粗的局部表示。
- Cluster 大小需要在管理成本和细节粒度之间平衡。

### 存在差异的地方

- V3DG Cluster 主要用于组织 Gaussian。
- Nanite Cluster 主要用于组织三角形。
- Meshlet 通常强调固定顶点和三角形数量限制。
- 点云系统可能按 Octree 节点或固定空间体素构建 Cluster。
- 有些方法以固定 Primitive 数量划分，有些以固定世界空间大小划分。
- V3DG 使用 Binary Median Split，而其他系统可能使用：
  - Morton Code；
  - KD-Tree；
  - Octree；
  - Graph Partition；
  - K-Means；
  - BVH SAH。
- V3DG 的父 Cluster 通过外观拟合产生，而 Mesh LOD 的父节点通常通过几何简化产生。

### 我的判断

- 对当前 UE 3DGS 插件，使用 Gaussian Cluster 作为 LOD 和渲染调度单位是合理的。
- 第一版可以继续采用论文中的 4096 Gaussian，但不应把这个值视为普遍最优值。
- 最终 Cluster 大小应通过 GPU Profiling 决定，重点观察：
  - Cluster Traversal 时间；
  - Gaussian 展开时间；
  - Tile Binning 时间；
  - Page 内数据利用率；
  - Streaming 请求数量；
  - VRAM 使用；
  - LOD 误差。
- Cluster 和 Page 应分离设计：
  - Cluster 解决“选什么”；
  - Page 解决“数据放在哪里、何时加载”。
- 对 Streaming，两个兄弟 Cluster 最好打包进同一个 Refinement Page，或通过 Refinement Group 保证原子驻留。
- 后续可以根据离线 Local Splatting Error，而不仅是 Gaussian 数量，对 Cluster 的重要性进行加权。
- 对细长或稀疏资产，可以考虑使用多个 Sphere、AABB 或 OBB 改善 Bounds。

## 尚未解决的问题

-  Binary Median Split 的切分轴在作者代码中如何选择？
-  最细层不足 4096 个 Gaussian 的 Cluster 如何处理？
-  4096 是否适合当前 UE Rasterizer 的线程组和缓存结构？
-  Cluster Bounds 是否应该考虑 Gaussian 本身的尺度？
-  是否应该为每个 Cluster 保存 AABB、Sphere，还是两者都保存？
-  Cluster Group 如何确定“相邻”关系？
-  父 Cluster 的 Gaussian 索引如何在文件中布局？
-  Local Splatting 是否能批量优化多个 Cluster Group？
-  高阶 SH 会对 Cluster 简化质量产生多大影响？
-  Cluster 边界附近是否容易出现不连续或重复覆盖？
-  是否应该为每个父子关系保存离线视觉误差？
-  4096、2048、1024 中哪个对消费级 GPU 更合适？
-  Cluster 是否应该跨 Page？
-  一个 Page 最适合包含多少个 Cluster？
-  多个实例共享 Cluster Payload 时如何聚合 Streaming 请求？
-  动态非均匀缩放如何更新 Cluster Bounds？
-  骨骼动画或非刚性变形下如何更新 Cluster 层次？
-  Cluster 的 Morton 排序是否能改善磁盘和显存局部性？
-  是否需要在 Cluster 内继续进行 Gaussian 级可见性过滤？

## 相关概念

### 前置知识

- **3D Gaussian Splatting**
- **3D Gaussian**
- **空间聚类**
- **Binary Median Split**
- **KD-Tree**
- **Level of Detail**
- **包围体**
- **可微渲染**

### 组成部分

- **Gaussian Primitive**
- **Cluster Metadata**
- **Cluster Bounds**
- **Parent Cluster**
- **Child Cluster**
- **Cluster Hierarchy**
- **Cluster Group**
- **Local Splatting**
- **Gaussian Payload**

### 相似概念

- **Nanite Cluster**
- **Meshlet**
- **Point Cloud Node**
- **Octree Node**
- **BVH Node**
- **Geometry Cluster**
- **Surfel Cluster**
- **Voxel Brick**

### 后续知识

- @ref(ch-rk-screen-space-footprint, text="Screen-Space Footprint")
- **Cluster-based LOD**
- **Cluster Cut**
- **Gaussian Page**
- **Gaussian Page Streaming**
- **Residency-Aware Traversal**
- **GPU Cluster Selection**
- **Refinement Group**
- **Out-of-Core Rendering**
- **Virtualized 3D Gaussian**
- **GPU Driven Rendering**

## 所属主题地图

- **3D Gaussian Splatting MOC**
- **Gaussian LOD MOC**
- **Virtualized 3D Gaussian MOC**
- **GPU Driven Rendering MOC**
- **实时渲染 MOC**
- **UE 3DGS 插件开发 MOC**
