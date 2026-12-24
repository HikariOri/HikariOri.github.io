---
id: ch-notes-unreal-learning-path
title: "Unreal Engine 学习路径"
tags: [Unreal Engine, C++, 蓝图]
---

# Unreal Engine 学习路径

> 配套知识图谱与外部资料见 @ref(ch-notes-ue-knowledge-map, text="UE 知识点总结") 与 @ref(ch-notes-ue-resources, text="UE 资料汇总")；渲染与着色原理可结合 @ref(ch-notes-ue4-real-shading, text="Real Shading in Unreal Engine 4（中文翻译）") 与 @ref(rendering-knowledge::ch-rk-pbr-overview, text="Physically Based Rendering（PBR 核心概念）") 阅读。

下面是一套面向工程落地的 Unreal Engine 4 个月学习路线，适合对图形学与渲染有兴趣、希望进入 UE 技术开发方向（Gameplay、Tool、渲染、Shader、插件、技术美术、图形程序）的开发者。

| 月份 | 目标 |
| --- | --- |
| 第 1 月 | 学会 UE 编辑器 + 蓝图思维 |
| 第 2 月 | 掌握 Gameplay Framework + 蓝图完整小游戏 |
| 第 3 月 | 系统学习 UE C++ |
| 第 4 月 | 蓝图 + C++ 混合开发与方向深化 |

## 第 1 个月：UE 蓝图入门 {#sec-notes-ue-month1}

**目标**：熟悉 UE 编辑器、理解 Gameplay Framework、学会组织游戏逻辑。这一阶段**暂不深入复杂 C++**。

### UE 编辑器

重点掌握：

- Content Browser
- Level
- Actor 与 Component
- Material
- World Outliner
- Input（Enhanced Input）
- Collision

### 蓝图基础

重点掌握：`Event BeginPlay`、`Tick`、`Branch`、`ForEach`、`Cast`、`Interface`、`Timeline`、`Event Dispatcher`。

### Gameplay Framework（核心）

| 类 | 作用 |
| --- | --- |
| `Actor` | 世界中的对象 |
| `Pawn` | 可被控制的对象 |
| `Character` | 内置角色移动组件的 `Pawn` |
| `PlayerController` | 玩家输入与视角控制（参见 @ref(ch-notes-ue-add-controller, text="UE Add Controller 与 Spring Arm")） |
| `GameMode` | 单局游戏规则（仅服务器 / 单机） |
| `GameState` | 全局同步状态 |
| `Widget` | UI 界面（UMG） |

### 第 1 个月实战小项目

避免一开始做大项目，依次完成三个小练习：

1. **第三人称角色**：移动、跳跃、镜头控制；
2. **交互系统**：开门、拾取、血条与 UI；
3. **简单战斗**：发射物、敌人 AI、HP 与死亡逻辑。

### 第 1 个月推荐课程

- **官方（必看）**：[Epic Developer Community](https://dev.epicgames.com/documentation/unreal-engine) — Epic 官方文档与学习平台。
- **蓝图主线推荐**：[Stephen Ulibarri UE5 Blueprints Course](https://www.udemy.com/course/ue5-ultimate-bp-course/) — 重视架构与蓝图组织方式。
- **免费参考**：
  - [Unreal Sensei](https://www.youtube.com/@UnrealSensei) — 快速建立 UE 编辑器直觉；
  - [Mathew Wadstein](https://www.youtube.com/@MathewWadsteinTutorials) — 蓝图节点字典式讲解。

## 第 2 个月：深入 UE Gameplay {#sec-notes-ue-month2}

**目标**：从「会拖节点」过渡到「独立设计完整的游戏逻辑」。

### 核心模块

- **AI**：Behavior Tree、Blackboard、`AIController`（以及 UE5 的 StateTree）
- **动画系统**：Animation Blueprint、State Machine、Blend Space（骨骼命名规范参见 @ref(bone-chain-naming::sec-texel-post, text="骨骼链命名对照表")）
- **UI**：Widget Blueprint、HUD、Inventory UI
- **数据驱动**：`DataTable`、`DataAsset`、`SaveGame`

### 第 2 个月项目

完成一个完整小型游戏（TPS / Roguelike / 小型动作游戏），涵盖 UI、敌人、技能、背包、存档与音效。完成后即具备良好的框架直觉，适合正式进入 UE C++ 阶段。

## 第 3 个月：UE C++ 入门 {#sec-notes-ue-month3}

这一阶段学习的不是纯标准 C++，而是 **Unreal C++**——在标准 C++ 基础上叠加了 `UObject`、反射系统（Reflection）、宏（`UCLASS` / `UPROPERTY` / `UFUNCTION`）、垃圾回收（GC）、Delegate 与组件系统。如需巩固现代 C++ 基础，可配合本站博客 @ref(cpp-oop::sec-texel-post, text="C++ OOP")、@ref(cpp-template::sec-texel-post, text="C++ Template") 与 @ref(cpp-stl::sec-texel-post, text="C++ STL")。

### 必学清单

| 内容 | 重要度 |
| --- | --- |
| `UCLASS` | ★★★★★ |
| `UPROPERTY` | ★★★★★ |
| `UFUNCTION` | ★★★★★ |
| Actor 生命周期 | ★★★★★ |
| Component | ★★★★★ |
| Delegate | ★★★★ |
| Interface | ★★★★ |
| `TArray` / `TMap` | ★★★★ |

### 学习方式：蓝图 → C++ 映射

不要一开始脱离蓝图硬写底层代码，推荐路径是：

1. 先用蓝图实现功能；
2. 再用 UE C++ 重写对应逻辑；
3. 对照理解蓝图节点与 C++ API / 反射宏之间的映射关系。

### 第 3 个月推荐课程

- **第一推荐**：[Stephen Ulibarri UE5 C++ Course](https://www.udemy.com/course/unreal-engine-5-the-ultimate-game-developer-course/) — 重点讲解 Component、Delegate、Gameplay Framework 与蓝图/C++ 协作。
- **进阶推荐**：[Tom Looman UE C++ Course](https://tomlooman.com/) — 偏工业级工程结构与职业化实践。
- **C++ 语言基础**：[LearnCpp](https://www.learncpp.com/) — 系统的免费现代 C++ 教程。

## 第 4 个月：蓝图与 C++ 混合开发 {#sec-notes-ue-month4}

**目标**：清晰划分职责边界——**C++ 负责核心系统、算法、AI、网络与性能关键逻辑**；**蓝图负责调参、技能表现、UI、关卡逻辑与动画事件**。

### 第 4 个月综合项目

构建一个「真正的小型游戏」（TPS Shooter / Soulslike Demo / Roguelike / 生存建造）：

- **C++ 层**：Inventory、Attribute、Combat、Interaction 等核心子系统；
- **蓝图层**：技能配置、UI 表现、特效与动画事件绑定。

### 后续进阶方向

- **渲染方向**：Material、HLSL、Custom Node、Global Shader、RDG（Render Dependency Graph）、SceneViewExtension（理论可结合 @ref(rendering-knowledge::ch-rk-rendering-pipeline, text="细说图形学渲染管线") 与 @ref(rendering-knowledge::ch-rk-ue4-real-shading, text="UE4 Real Shading 论文精读")）
- **技术美术方向**：Niagara、Material Function、PCG、Animation System
- **Gameplay 方向**：GAS（Gameplay Ability System）、Network、Replication、Subsystem

## 推荐课程组合 {#sec-notes-ue-courses}

1. [Unreal Sensei](https://www.youtube.com/@UnrealSensei) — 建立引擎直觉
2. [Stephen Ulibarri Blueprint Course](https://www.udemy.com/course/ue5-ultimate-bp-course/) — 建立 UE 蓝图与框架思维
3. [LearnCpp](https://www.learncpp.com/) — 夯实标准 C++ 基础
4. [Stephen Ulibarri C++ Course](https://www.udemy.com/course/unreal-engine-5-the-ultimate-game-developer-course/) — 进入 UE C++
5. [Tom Looman Courses](https://tomlooman.com/) — 工程化与职业进阶

> [!TIP]
> **小项目循环**是效率最高的学习方式：避免连续看 30 小时视频教程，保持「学习 20 分钟 + 动手实现 2 小时」的节奏。真正的成长不在于记住多少节点，而在于理解**为什么这样组织系统**。
