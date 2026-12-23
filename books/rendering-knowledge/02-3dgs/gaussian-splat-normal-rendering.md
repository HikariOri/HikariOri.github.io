---
id: ch-rk-gs-normal-rendering
title: "Gaussian Splat 法线渲染笔记"
---

# Gaussian Splat 法线渲染笔记

## 目标

Normal Rendering Mode 用于可视化每个 Gaussian splat 的近似表面法线，并且不需要在资产里额外存储显式 normal 数据。

当前实现从 3D Gaussian 的协方差矩阵中推导法线。这个做法基于 3DGS 中常见的假设：用于表示表面的 splat 通常是扁盘状椭球，椭球最薄的方向就是表面法线方向。

## 实现位置

- `Shaders/Private/CalcViewData.usf`
  - 构造 `cov3D_world`。
  - 从协方差矩阵中提取最小特征值对应的特征向量，作为 `normalWorld`。
  - 将 normal 打包进 `FGaussianSplatViewData::Padding`。
- `Shaders/Private/GaussianSplatRendering.usf`
  - 解包 normal。
  - 在 Normal Rendering Mode 下将 normal 从 `[-1, 1]` 映射到 `[0, 1]` RGB。
- `Source/AI3DGS/Public/GaussianDataTypes.h`
  - 记录 C++ 侧 `Padding` 的共享布局。
- `Shaders/Private/GaussianDataTypes.ush`
  - 记录 shader 侧 `Padding` 的共享布局。

## 数据流

`FGaussianSplatViewData` 仍然保持 64 bytes，不新增字段。

`Padding` 被复用为一个打包 bit field：

```text
bits  0..7   selected LOD level
bits  8..15  normal.x，UNORM8
bits 16..23  normal.y，UNORM8
bits 24..31  normal.z，UNORM8
```

低 8 bit 保留给原有 LOD debug 使用；高 24 bit 用来保存 world-space normal。

## 算法流程

### 1. 构造 world-space 协方差矩阵

`CalcViewData.usf` 中已经会根据 splat 的 rotation 和 scale 构造局部协方差矩阵：

```hlsl
float3x3 cov3D_local = CalcCovariance3D(rotation, scale);
```

然后将它变换到 world space：

```hlsl
float3x3 localToWorldRot = (float3x3)LocalToWorld;
float3x3 cov3D_world = mul(transpose(localToWorldRot), mul(cov3D_local, localToWorldRot));
```

后续法线提取使用的就是 `cov3D_world`。

### 2. 用伴随矩阵法求对称 3x3 矩阵的逆

对称协方差矩阵可以写成：

```text
Sigma =
[ a b c ]
[ b d e ]
[ c e f ]
```

shader 里使用伴随矩阵法计算 `Sigma^-1`：

```hlsl
float co00 = d * f - e * e;
float co01 = c * e - b * f;
float co02 = b * e - c * d;
float co11 = a * f - c * c;
float co12 = b * c - a * e;
float co22 = a * d - b * b;

float det = a * co00 + b * co01 + c * co02;
float invDet = 1.0 / max(abs(det), 1e-12);
```

`max(abs(det), 1e-12)` 用于避免矩阵接近奇异时除以 0。

### 3. 逆幂迭代求最小特征向量

对 `Sigma^-1` 做幂迭代，会收敛到 `Sigma^-1` 的最大特征值对应的特征向量。

由于矩阵求逆后特征值会取倒数，所以 `Sigma^-1` 的最大特征值方向，对应原始协方差矩阵 `Sigma` 的最小特征值方向。

这个方向就是 Gaussian 椭球最薄的方向，也就是近似表面法线。

```hlsl
float3x3 invSigma = InverseSymmetric3x3(sigma);
float3 n = normalize(float3(1.0, 1.0, 1.0));

[unroll]
for (int i = 0; i < 3; ++i)
{
    n = normalize(mul(n, invSigma));
}
```

当前迭代 3 次。这个计算发生在每个可见 splat 的 compute shader 中，迭代次数需要控制，避免增加过多 GPU 成本。

### 4. 稳定法线方向

特征向量有正负二义性：`n` 和 `-n` 都是合法解。

为了让 Normal mode 的颜色稳定，shader 使用“绝对值最大分量为正”的规则固定方向：

```hlsl
float3 absN = abs(n);
if (absN.x >= absN.y && absN.x >= absN.z)
{
    n = (n.x < 0.0) ? -n : n;
}
else if (absN.y >= absN.z)
{
    n = (n.y < 0.0) ? -n : n;
}
else
{
    n = (n.z < 0.0) ? -n : n;
}
```

这里不是让 normal 朝向相机，而是一个确定性的符号规则，用于保证颜色不会随机翻转。

### 5. 打包 normal

normal 从 `[-1, 1]` 映射到 `[0, 255]`，再写入 `Padding` 的高 24 bit：

```hlsl
uint3 packedNormal = (uint3)round(saturate(normalWorld * 0.5 + 0.5) * 255.0);
return (lodLevel & 0xFFu)
    | (packedNormal.x << 8)
    | (packedNormal.y << 16)
    | (packedNormal.z << 24);
```

### 6. 显示 normal

pixel shader 解包 normal 后，再映射回 RGB：

```hlsl
float3 normalWorld = DecodePackedWorldNormal(Input.PackedViewDataFlags);
color.rgb = normalWorld * 0.5 + 0.5;
```

Normal Rendering Mode 只替换 RGB，不改变 alpha falloff。因此法线模式仍然保留和 Color/Depth mode 一致的 splat footprint 和透明度形状。

## 为什么这样做

训练后的 3D Gaussian splat 如果表示的是表面，通常会是各向异性的扁盘状椭球。协方差矩阵描述了这个椭球的空间形状。最小特征值对应的方向，就是方差最小、也就是椭球最薄的方向。

因此，从协方差矩阵提取最小特征向量，可以得到不依赖 mesh、不依赖显式 normal 数据的近似表面法线。

它和传统 mesh normal 的区别：

- 不需要三角面。
- 不需要资产里存 normal attribute。
- 完全从每个 Gaussian 的几何协方差推导出来。

## 限制

- 这是近似法线，不是重建 mesh 后的几何法线。
- 如果某个 Gaussian 接近球形，各方向方差差不多，就没有明确的“最薄方向”，normal 可能不稳定或视觉上比较随机。
- normal 每个分量只用 UNORM8 存储，因为它被塞进 `Padding` 的剩余 24 bit；这足够做可视化，但不适合高精度光照。
- 法线方向使用确定性符号规则，不是 view-facing。这样做是为了 Normal mode 颜色稳定。
