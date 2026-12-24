---
id: ch-notes-ue-add-controller
title: "UE Add Controller 与 Spring Arm"
tags: [Unreal Engine, Camera]
---

# UE Add Controller 与 Spring Arm

> 注：相关角色骨骼命名规范可参阅 @ref(bone-chain-naming::sec-texel-post, text="骨骼链命名对照表")；UE 相机与角色控制的基础学习路径见 @ref(ch-notes-unreal-learning-path, text="Unreal Engine 学习路径")。

我们可以使用 `Add Controller Yaw/Pitch Input` 来实现 Look（视角旋转）功能。在这种情况下，需要将 Spring Arm 组件的 **Use Pawn Control Rotation** 设置为 `true`：

![Add Controller 配置](assets/add-controller.png){#fig-notes-add-controller}

Spring Arm 提供 **Camera Lag** 功能，可以让摄像机平滑延迟跟随 Spring Arm：

![Spring Arm Lag 配置](assets/spring-arm-lag.png){#fig-notes-spring-arm-lag}
