---
id: ch-rk-pbr-microfacet-dfg
title: "Microfacet BRDF — DFG 项"
tags: ["pbr", "rendering", "whitepaper"]
---

# Microfacet BRDF — DFG 项

## 一句话解释
微平面镜面 BRDF 将亚像素表面看作大量微镜面，其反射由法线统计分布 D、Fresnel 反射 F 和几何可见性 G 联合决定。

## 标准反射模型
$$
f_r(l,v)=\frac{D(h)F(v,h)G(l,v,h)}{4(n\cdot l)(n\cdot v)}
$$
其中 $h=\operatorname{normalize}(l+v)$；通常要求 $n\cdot l>0$ 且 $n\cdot v>0$。这是单次散射、反射型、常见宏观微平面形式，不能直接当作完整材质 BSDF。

- **D（NDF）**：不同微平面法线朝向的面积密度，见 @ref(ch-rk-pbr-ndf, text="PBR 法线分布函数 NDF")。
- **F（Fresnel）**：微平面界面的角度相关反射率，见 @ref(ch-rk-pbr-optics-fresnel, text="PBR 光学与 Fresnel")。
- **G（Geometry）**：微平面被光源与观察方向同时看到的比例，见 @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G")。

## 为什么不能任意拼接 D、F、G
D 与 G 通常基于同一微表面统计假设推导；随意组合可能破坏可见性一致性或归一化。实时引擎采用近似时，需要额外验证。

## 能量与测试
- 单次散射微平面 BRDF 在粗糙表面会损失多次散射能量；补偿模型需另行考虑。
- 对 BRDF 积分检验能量约束；参见 @ref(ch-rk-pbr-geometry-g, text="PBR 几何遮蔽函数 G") 的白炉测试。
- 镜面项与漫反射项的混合也要避免双重计算能量。

## 与 Disney 的关系
Disney Principled 通过艺术家友好的参数控制多个反射波瓣与材质特征，常见组件包括 Disney Diffuse、GTR NDF、Schlick Fresnel、Smith-GGX Geometry。不同实现版本与实时引擎简化版不能混为一谈。

## 来源
[白皮书第三章](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%203/README.md) · [第四章](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%204/README.md) · [第五章](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%205/README.md)
