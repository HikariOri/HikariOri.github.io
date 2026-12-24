---
id: ch-notes-ue-knowledge-map
title: "UE 知识点总结"
tags: [Unreal Engine]
---

# UE 知识点总结

> 本页为 Unreal Engine 技能树提纲，系统学习安排见 @ref(ch-notes-unreal-learning-path, text="Unreal Engine 学习路径")，相关外部资料见 @ref(ch-notes-ue-resources, text="UE 资料汇总")。

## UE C++ 基础

- UObject 反射体系（`UCLASS`、`UPROPERTY`、`UFUNCTION`、`USTRUCT`）与垃圾回收（GC）
- Gameplay Framework（`Actor`、`Pawn`、`Character`、`PlayerController`、`GameMode`、`GameState`）与生命周期
- Delegate、Interface、容器（`TArray` / `TMap` / `TSet`）与相机控制（参见 @ref(ch-notes-ue-add-controller, text="UE Add Controller 与 Spring Arm")）

## UE 材质基础

- 节点图工作流、Material Attributes 与材质分层（原理参见 @ref(ch-notes-ue4-real-shading, text="Real Shading in Unreal Engine 4（中文翻译）")）
- PBR 材质参数（`BaseColor`、`Metallic`、`Roughness`、`Specular`）与色彩后处理（参见 @ref(ch-notes-bcs, text="亮度、对比度和饱和度")）

## GAS

- Gameplay Ability System（`AbilitySystemComponent`、`GameplayAbility`、`GameplayEffect`、`AttributeSet`、`GameplayTag`）

## 常用材质实现方法

- 常用数学节点（UV 变换、插值、噪声、Triplanar Projection 等，待研究问题见 @ref(ch-notes-problems, text="待研究问题清单")）
- Landscape 地形材质与混合权重设置

## 高级材质

- Custom HLSL 节点、Global Shader、RDG（Render Dependency Graph）与 SceneViewExtension
- PBR 底层理论详见 @ref(rendering-knowledge::ch-rk-pbr-overview, text="Physically Based Rendering（PBR 核心概念）") 与 @ref(rendering-knowledge::ch-rk-ue4-real-shading, text="Real Shading in Unreal Engine 4（论文精读）")

## Motion Matching

- 运动数据库构建、轨迹预测与姿态特征检索（Pose Search）

## 状态树、行为树

- Behavior Tree（行为树）与 Blackboard（黑板）
- StateTree（状态树）与 AIController 集成

## UE 动画

- 骨骼命名与重定向规范（参见 @ref(bone-chain-naming::sec-texel-post, text="骨骼链命名对照表")）
- Animation Blueprint、State Machine、Blend Space、IK Rig 与 Animation Retargeting
