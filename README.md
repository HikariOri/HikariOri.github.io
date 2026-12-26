# 个人学习笔记

> 本站已从 Hexo + NexT 迁移至 [Texel](https://github.com/HikariOri/Texel)（GitHub 主题）；原 Hexo 版本备份在 `backup/hexo` 分支。

## 在本机手动编译和预览

站点的 [package.json](package.json) 调用同级目录 `../Texel` 中的 CLI。以下命令在 PowerShell 中执行。日常只改书稿时，直接从站点目录开始。

### 生成静态页面

```powershell
Set-Location D:\workspace\code\HikariOri.github.io
pnpm check
pnpm build
```

`pnpm check` 检查目录、引用和文献。若报错，先按提示修正文件，再执行 `pnpm build`。构建结果写到 `dist`，不会启动服务。

### 选择一种预览方式

| 目的 | 在站点目录执行 | 何时更新 |
| --- | --- | --- |
| 查看已生成的静态页面 | `pnpm preview --port 53187` | 读取已有的 `dist`，改稿后需重新构建 |
| 边写边看 | `pnpm dev --port 53187` | 启动时自动构建，之后监听文件变化 |

等终端显示监听地址后打开 [本地预览](http://127.0.0.1:53187/)。保持终端运行，按 `Ctrl+C` 停止。两种方式共用同一端口时只能运行一种。省略 `--port` 时默认使用 4173。

### 首次准备或更新 Texel 后

先停止旧预览服务。在 Texel 目录中，首次安装或依赖变更时运行 `pnpm install --frozen-lockfile`。然后编译 Rust 引擎、CLI 与前端资源。

```powershell
Set-Location D:\workspace\code\Texel
cargo build --release -p texel-engine --locked
pnpm --filter texel build
Set-Location ..\HikariOri.github.io
```

回到站点目录后再生成静态页面或启动开发预览。若更新 Texel 源码后仍遇到旧版主题配置错误，先确认上面两条编译命令都已成功完成。

## 渲染

- [Physically Based Rendering: From Theory To Implementation](https://www.pbr-book.org/)
- [Ray Tracing in One Weekend — The Book Series](https://raytracing.github.io/)
- [PBR-White-Paper](https://github.com/QianMo/PBR-White-Paper)

<details>
<summary>Real-Time Rendering 4th</summary>

- [Real-Time Rendering Resources](https://www.realtimerendering.com/)
- [Real-Time-Rendering-4th-CN](https://github.com/Morakito/Real-Time-Rendering-4th-CN)
- [Real-Time Rendering 4th 中文版在线阅读](https://www.wolai.com/fkGSwxLu2pjWD7kiBY1V7W)
- [Real-Time-Rendering-4th-Bibliography-Collection](https://github.com/QianMo/Real-Time-Rendering-4th-Bibliography-Collection)

</details>

## 会议、演讲

### GDC

- [GDC Vaults](https://gdcvault.com/browse)

<details>
<summary>想看 / 看过</summary>

- [[GDC 2024] Nanite GPU-Driven Materials](https://gdcvault.com/play/1034407/Nanite-GPU-Driven)
- [[GDC 2024] Advanced Graphics Summit: Making Connections: Real-Time Path-Traced Light Transport in Game Engines](https://www.gdcvault.com/play/1034648/Advanced-Graphics-Summit-Making-Connections)
- [[GDC 2022] Adventures with Deferred Texturing in 'Horizon Forbidden West'](https://gdcvault.com/play/1027553/Adventures-with-Deferred-Texturing-in)
- [[GDC 2021] "Alpha Point" UE5 Demo: Unlocking Artist Potential (Presented by Epic Games - Unreal Engine)](https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo)
- [[GDC 2018] HDR Image Based Lighting: From Acquisition to Render](https://www.gdcvault.com/play/1025148/HDR-Image-Based-Lighting-From)

</details>

### CEDEC

- [CEDEC 官网](https://cedec.cesa.or.jp)
- [CEDEC Digital Library](https://cedil.cesa.or.jp/)

<details>
<summary>想看 / 看过</summary>

- [[CEDEC 2016] Unreal Engine 4 のレンダリングフロー総おさらい](https://www.youtube.com/watch?v=w1TjKgAX1ks)

</details>

## Unreal

<details>
<summary>Ben Cloward</summary>

- [Unreal Material Editor - UE4 Materials 101](https://www.youtube.com/playlist?list=PL78XDi0TS4lFlOVKsNC6LR4sCQhetKJqs)
- [Advanced Materials](https://www.youtube.com/playlist?list=PL78XDi0TS4lGqHdLQGR2GHne85i9PebbN)
- [Procedural Shapes and Patterns](https://www.youtube.com/playlist?list=PL78XDi0TS4lF5ASo3vpUFKenMkhMVeZ5y)
- [Building Worlds in Unreal Engine](https://www.youtube.com/playlist?list=PL78XDi0TS4lHwqv_PmXAdedT2SH1qeRqK)
- [Post-Process Effects for Unreal And Unity](https://www.youtube.com/playlist?list=PL78XDi0TS4lGORvoEKCyw_6dO9tzlu6Ox)

</details>

- [Elden Ring/Soulslike GAS in Unreal Engine 5](https://www.youtube.com/playlist?list=PL7VxpjcexX-CEzyB1PcSEa63Ylzu5Kj69)

## Shader 编程

<details>
<summary>GPU Gems</summary>

- [GPU Gems](https://developer.nvidia.com/gpugems/gpugems/contributors)
- [GPU Gems 2](https://developer.nvidia.com/gpugems/gpugems2/copyright)
- [GPU Gems 3](https://developer.nvidia.com/gpugems/gpugems3/contributors)

</details>

## GPU 知识

- [深入 GPU 硬件架构及运行机制](https://zhuanlan.zhihu.com/p/545056819)

## 数学参考

<details>
<summary>矩阵求导公式的数学推导（知乎）</summary>

- [矩阵求导公式的数学推导（矩阵求导——基础篇）](https://zhuanlan.zhihu.com/p/273729929)
- [矩阵求导公式的数学推导（矩阵求导——进阶篇）](https://zhuanlan.zhihu.com/p/288541909)
- [矩阵求导的本质与分子布局、分母布局的本质（矩阵求导——本质篇）](https://zhuanlan.zhihu.com/p/263777564)

</details>

- [The Matrix Cookbook](https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf)
