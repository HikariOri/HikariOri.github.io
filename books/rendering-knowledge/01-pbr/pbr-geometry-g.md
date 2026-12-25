---
id: ch-rk-pbr-geometry-g
title: "PBR 几何遮蔽函数 G"
tags: ["pbr", "rendering", "whitepaper"]
---

# PBR 几何遮蔽函数 G

## 一句话解释

微平面几何函数衡量微表面在入射与观察方向上的遮蔽/阴影损失，是 @ref(ch-rk-pbr-microfacet-dfg, text="Microfacet BRDF — DFG 项") 的 $G$ 项 [@heitz2014understanding]。

## $G_1$ 与 $G_2$ {#sec-rk-g1-g2}

- $G_1\left(\mathbf{v}, \mathbf{m}\right)$：单个方向的遮蔽（masking）。
- $G_2\left(\mathbf{l}, \mathbf{v}, \mathbf{m}\right)$：同时考虑光源方向与视线方向的可见性（masking-shadowing）。
- Smith 模型通过微表面高度统计假设，从 NDF 导出方向遮蔽函数；不同联合方式反映不同相关性假设 [@heitz2014understanding]。

## Smith GGX 的常见形式 {#sec-rk-smith-ggx}

严格形式中，Smith 遮蔽函数还携带正向半球指示因子 $\chi^+\left(\mathbf{v} \cdot \mathbf{m}\right)$（即当 $\mathbf{v} \cdot \mathbf{m} > 0$ 时取 $1$，否则取 $0$），用于保证背向视线的微平面不参与可见性贡献；对联合项 $G_2$ 则同时带有 $\chi^+\left(\mathbf{l} \cdot \mathbf{m}\right)\chi^+\left(\mathbf{v} \cdot \mathbf{m}\right)$ [@walter2007microfacet; @heitz2014understanding]。

在各向同性 GGX 且满足 $\mathbf{n} \cdot \mathbf{v} > 0$、$\mathbf{v} \cdot \mathbf{m} > 0$ 时，令：

$$
\Lambda\left(\mathbf{v}\right) = \frac{\sqrt{1 + \alpha^2 \tan^2\theta_v} - 1}{2},
\qquad
G_1\left(\mathbf{v}, \mathbf{m}\right) = \frac{\chi^+\left(\mathbf{v} \cdot \mathbf{m}\right)}{1 + \Lambda\left(\mathbf{v}\right)}
$$ {#eq-rk-smith-lambda}

一种常见高度相关的联合近似（height-correlated Smith）为 [@heitz2014understanding]：

$$
G_2\left(\mathbf{l}, \mathbf{v}, \mathbf{m}\right) = \frac{\chi^+\left(\mathbf{l} \cdot \mathbf{m}\right)\chi^+\left(\mathbf{v} \cdot \mathbf{m}\right)}{1 + \Lambda\left(\mathbf{l}\right) + \Lambda\left(\mathbf{v}\right)}
$$ {#eq-rk-smith-g2}

与分离式 $G_1\left(\mathbf{l}, \mathbf{m}\right) G_1\left(\mathbf{v}, \mathbf{m}\right)$ 不同；不要把二者混称为同一个公式。数值实现需处理掠射角与退化输入（例如将 $\tan^2\theta_v$ 改写为 $\frac{1 - \cos^2\theta_v}{\cos^2\theta_v}$ 避免奇异）。

## 白炉测试与弱白炉测试 {#sec-rk-white-furnace}

- **白炉测试**：在单位均匀入射辐射环境中，检验 BRDF/BSDF 积分后的出射响应是否满足预期能量约束（数值积分参考 @ref(math-numerical-analysis::sec-na-quadrature, text="数值积分") 与 @ref(math-probability::sec-prob-monte-carlo, text="蒙特卡洛方法")）。对理想无吸收、完整多次散射反射模型，预期可达到单位反射 [@heitz2014understanding]。
- **弱白炉测试**：使用简化反射假设检查几何函数与分布的一致性，不能替代完整模型的能量检验。
- 单次散射微平面 BRDF 即使实现正确，也可能因未模拟多次散射而在白炉下偏暗；不应简单认定为程序错误 [@pharr2023pbrt]。

## 工程检查 {#sec-rk-g-checklist}

1. 检查 $D$ 与 $G$ 的微表面假设是否一致。
2. 对不同 roughness 和视角数值积分，验证非负性及能量上界。
3. 对比高度相关与分离式的掠射角响应（UE4 实时近似见 @ref(ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4")，Disney 修正见 @ref(ch-rk-disney-pbs, text="Physically-Based Shading at Disney")）。
4. 如引入多次散射补偿，分别测试补偿前后。

## 来源

- [白皮书第五章：几何函数](https://github.com/QianMo/PBR-White-Paper/blob/master/content/part%205/README.md)
