---
title: "UE Add Controller 与 Spring Arm"
tags: [Unreal Engine, Camera]
---

# UE Add Controller 与 Spring Arm

> 注：相关骨骼命名参考见博客文章《骨骼链命名对照表》。

我们可以使用 Add Controller 来实现 Look 功能，在这种情况下，需要将 Spring Arm 的 Use Pawn Control Rotation 设置为 `true`：

![Add Controller 配置](assets/add-controller.png)

Spring Arm 有一个 Lag 功能，可以让摄像机延迟跟随 Arm：

![Spring Arm Lag 配置](assets/spring-arm-lag.png)
