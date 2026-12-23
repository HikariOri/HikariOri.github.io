---
id: ch-rk-pbr-geometry-g
title: "PBR 几何遮蔽函数 G"
tags: ["pbr", "rendering", "whitepaper"]
---

# PBR 几何遮蔽函数 G

## 一句话解释
微平面几何函数衡量微表面在入射与观察方向上的遮蔽/阴影损失，是 @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF - DFG") 的 G 项。

## G1 与 G2
- $G_1(v,m)$：一个方向的遮蔽（masking）。
- $G_2(l,v,m)$：同时考虑光源方向与视线方向的可见性（masking-shadowing）。
- Smith 模型通过微表面高度统计假设，从 NDF 导出方向遮蔽函数；不同联合方式反映不同相关性假设。

## Smith GGX 的常见形式
各向同性 GGX、$n\cdot v>0$ 时，令
$$
\Lambda(v)=\frac{\sqrt{1+\alpha^2\tan^2\theta_v}-1}{2},
\qquad G_1(v)=\frac{1}{1+\Lambda(v)}
$$
一种常见高度相关的联合近似为
$$
G_2(l,v)=\frac{1}{1+\Lambda(l)+\Lambda(v)}
$$
与分离式 $G_1(l)G_1(v)$ 不同；不要把二者混称为同一个公式。数值实现需处理掠射角与退化输入。

## 白炉测试与弱白炉测试
- **白炉测试**：在单位均匀入射辐射环境中，检验 BRDF/BSDF 积分后的出射响应是否满足预期能量约束。对理想无吸收、完整多次散射反射模型，预期可达到单位反射。
- **弱白炉测试**：使用简化反射假设检查几何函数与分布的一致性，不能替代完整模型的能量检验。
- 单次散射微平面 BRDF 即使实现正确，也可能因未模拟多次散射而在白炉下偏暗；不应简单认定为程序错误。

## 工程检查
1. 检查 D 与 G 的微表面假设是否一致。
2. 对不同 roughness 和视角数值积分，验证非负性及能量上界。
3. 对比高度相关与分离式的掠射角响应。
4. 如引入多次散射补偿，分别测试补偿前后。

## 来源
[白皮书第五章：几何函数](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%205/README.md)
