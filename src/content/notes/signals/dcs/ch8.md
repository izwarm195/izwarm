---
title: "第8章 时序逻辑电路的分析与设计"
slug: "signals/dcs/ch8"
description: "题8.1 图"
publishDate: "2026-11-30"
createdAt: "2026-10-18T00:00:00Z"
updatedDate: "2026-12-08T10:30:34"
tags: ["signals"]
series: ["Signals","数字电路与系统"]
---

> <img class="callout-badge" src="/media/icons/note.svg" alt="note">**说明**
> 本章习题按教材第 8 章原书顺序整理（触发器部分并入本章，题号 8.1–8.63），题干依教材原文录入，插图全部重绘为矢量图。
>
> **题图重绘进度（2026-12）**：8.1–8.12、8.18、8.21–8.24、8.26、8.28、8.30–8.33、8.42、8.45–8.47、8.53、8.57 已按统一网格重绘——门框尺寸统一、走线全部正交（无斜线穿门）、标注不再压线、电路与波形共用同一时间轴。其中 **8.4、8.26、8.32、8.33 为第四轮重画**：反馈线改走外侧专用通道，不再与门框/文字相交，折点压到最少；8.26、8.33 补齐了原缺的 (b) 激励波形。其余题图（8.14、8.19、8.20、8.34–8.44 的分析题）仍为旧版或缺图，待续。
>
> **波形对齐**：不再强行把所有通道对齐到 $CP$ 上升沿。8.28 的 $Q_1$、$Q_0$ 是在 $CP$ **下降沿**翻转（旧图错画成上升沿），$X$ 的跳变点又略滞后于下降沿；8.26 的 $A$、8.33 的 $X$ 跳变点也都不在 $CP$ 边沿上——这些一律按原图比例保留。
>
> **标\*题解答**：8.1、8.3、8.9、8.18、8.26、8.30、8.32、8.42、8.49、8.59 已补。8.27 因题给时序图五条通道边沿未对齐、$Y$ 无法唯一读出，暂未给解；8.53、8.57 的题图已按原书补齐，解答待写。见文末说明。

## 8.1* 题8.1图(a)所示电路是锁存器，试画出在如题8.1图(b)所示输入 $\overline{S}$、$\overline{R}$ 的波形作用下，Q 端的输出波形。

![题8.1 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/5fc884bd2e0b24c1eb81cac4adf76c13.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**功能表**（与非门锁存器）：$\overline{S}\overline{R}=01\Rightarrow Q=1$；$10\Rightarrow Q=0$；$11\Rightarrow$ 保持；$00\Rightarrow Q=\overline{Q}=1$（非互补，禁止）。

设初态 $Q=0$、$\overline{Q}=1$（初始 $\overline{S}=\overline{R}=1$，锁存器保持原态，题目未给初态，按 $Q=0$ 作）。

| 时刻 | 事件 | 判据 | 结果 |
| :--: | :-- | :-- | :-- |
| 17.0 | $\overline{R}\downarrow$ | $\overline{Q}=(0\cdot Q)'=1$，$Q=(1\cdot1)'=0$ | 不变 |
| 28.35 | $\overline{S}\downarrow$ | $Q=(0\cdot\overline{Q})'=1$，随即 $\overline{Q}=(0\cdot1)'=1$ | $Q=1,\ \overline{Q}=1$ |
| 48.2 | $\overline{R}\uparrow$ | $\overline{Q}=(1\cdot1)'=0$ | $Q=1,\ \overline{Q}=0$ |
| 49.6 | $\overline{S}\uparrow$ | 全 1，保持 | 不变 |
| 68.0 | $\overline{S}\downarrow$ | $Q=(0\cdot0)'=1$ | 不变 |
| 70.9 | $\overline{R}\downarrow$ | $\overline{Q}=(0\cdot1)'=1$ | $Q=1,\ \overline{Q}=1$ |
| 89.3 | $\overline{S}\uparrow$ | $Q=(1\cdot1)'=0$ | $Q=0,\ \overline{Q}=1$ |
| 90.7 | $\overline{R}\uparrow$ | 全 1，保持 | 不变 |

结论：**$Q$ 在 $\overline{S}$ 的第一个下降沿（28.35）置 1，在第二个上升沿（89.3）复 0，其间保持 1**；$\overline{Q}$ 则在 48.2 复 0、70.9 复 1。注意 $\overline{S}=\overline{R}=0$ 的两段里 $Q=\overline{Q}=1$，两输出**不互补**——这是与非锁存器 $00$ 输入的必然结果，画波形时必须体现。

</details>

## 8.2 试分析题8.2图所示电路的逻辑功能，列出状态转移真值表。

![题8.2 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1b218fbca4cc8795f15c9d39c21e06d9.svg)

## 8.3* 画出题8.3图(a)所示由或非门组成的锁存器输出端 Q 的电压波形，输入端 S、R 的电压波形如题8.3图(b)所示。

![题8.3 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/ed06a7779b879d36e879a4680fb305fc.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**功能表**（或非门锁存器）：$SR=10\Rightarrow Q=1$；$01\Rightarrow Q=0$；$00\Rightarrow$ 保持；$11\Rightarrow Q=\overline{Q}=0$（禁止）。

初态：$S=R=1$，故 $Q=\overline{Q}=0$。逐段推演：

| 时刻 | 事件 | 判据 | 结果 |
| :--: | :-- | :-- | :-- |
| 15 | $R\downarrow$ | $\overline{Q}=(0+0)'=1$ | $Q=0,\ \overline{Q}=1$ |
| 26 | $S\downarrow$ | $Q=(0+1)'=0$ | 不变（保持） |
| 44 | $S\uparrow$ | $Q=(1+1)'=0$ | $Q=0,\ \overline{Q}=0$ |
| 46 | $R\uparrow$ | $\overline{Q}=(1+0)'=0$ | 不变 |
| 63 | $S\downarrow$ | $Q=(0+0)'=1$，$\overline{Q}=(1+1)'=0$ | $Q=1,\ \overline{Q}=0$ |
| 68 | $R\downarrow$ | $\overline{Q}=(0+1)'=0$ | 不变 |
| 84 | $S\uparrow$ | $Q=(1+0)'=0$，$\overline{Q}=(0+0)'=1$ | $Q=0,\ \overline{Q}=1$ |
| 88 | $R\uparrow$ | $\overline{Q}=(1+0)'=0$ | $Q=\overline{Q}=0$ |

结论：**$Q$ 在 63 置 1、84 复 0**；$\overline{Q}$ 在 15 置 1、46 复 0、84 再置 1、88 复 0。$S=R=1$ 的两段（开头与 84–88）两输出同时为 0，同样不互补。

</details>

## 8.4 由或非门组成的锁存器和输入端信号如题8.4图所示，设锁存器的初始状态为 1，画出输出端 Q 的波形。

![题8.4 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/2ec5d2b6ac34ccaf5e2c7134f35a852b.svg)

## 8.5 题8.5图(a)是为防抖动输出设计的开关电路，其中的锁存器是由两个与非门构成的。当拨动开关 S 时，开关触点会在瞬间发生抖动。假设拨动开关 S 时，$\overline{S}_D$、$\overline{R}_D$ 的电压波形如题8.5图(b)所示，试画出 Q 端对应的输出波形。

![题8.5 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/0cdfe75f7fe09a3521d0810d26850b60.svg)

## 8.6 在题8.6图所示电路中，若 CP、S、R 的电压波形如图中所示，试画出 Q 端的电压波形。假定锁存器的初始状态为 Q=0。

![题8.6 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/555dc4a6ddadab586b4a00abe2b9d14a.svg)

## 8.7 题8.7图所示电路的初始状态为 Q=1，R、S 端和 CP 端的输入信号如图所示，试画出电路的输出端 Q 和 $\overline{Q}$ 的波形。

![题8.7 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/51e299bbdca4223045a7457986ebcd4e.svg)

## 8.8 门控 R-S 锁存器如题8.8图所示，设锁存器的初始状态为 0，画出在门控端作用下，对应于 R、S 输入信号波形的输出端 Q 的波形。

![题8.8 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/59d5712cfe0666ed606c4f5bb08406b3.svg)

## 8.9* 电路及 CP 波形如题8.9图所示，试画出输出端 Q 的波形，设触发器的起始状态为 0。

![题8.9 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4d5e3ef1c5e5cdc2d0e39f59b85fc50b.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

图中 $D$ 端接固定电平 $1$，$C1$ 端无取反圈 ⇒ **上升沿触发的 D 触发器**，$Q^{n+1}=D=1$。

起始 $Q=0$；$CP$ 的第一个上升沿（$t=22.7$，即第一个低电平半周结束处）到来后 $Q$ 被置 1，此后 $D$ 恒为 1，每个上升沿都重新写入 1，**$Q$ 保持 1 不再变化**。

所以波形是：$Q$ 从 0 起一段低电平，在第一个 $CP$ 上升沿处跳变到高电平，之后一条直线到结束。

</details>

## 8.10 电路及 CP、D 的波形如题8.10图所示，试画出对应的输出端 Q 的波形。

![题8.10 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/0abc0adb49ff2bf6da133821bab8a4a6.svg)

## 8.11 电路及 CP 波形如题8.11图所示，试画出输出端 Q 的波形，设触发器的起始状态为 0。

![题8.11 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/7aaebb7afd74401d165374ef68e95369.svg)

## 8.12 在题8.12图所示电路中，已知输入信号 $V_I$ 的电压波形，试画出与之对应的输出电压 $V_o$ 的波形。触发器初始状态为 Q=0。

![题8.12 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1d1847404f5401cf69729dbbfbfe0f43.svg)

## 8.13 归纳 R-S 锁存器、门控锁存器、主从触发器和边沿触发器翻转的特点。

## 8.14 电路如题8.14图所示，假设触发器的初始状态为 0，画出在 CP 作用下，Q 端的输出波形。

![题8.14 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4ba0b12638c058572dd50e5d5db8cda4.svg)

## 8.15 电路如题8.15图所示，假设触发器的初始状态为 0，画出在 CP 作用下 Q 端的波形。

![题8.15 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/0fabc83e865f26f5cba8fb39565eeb82.svg)

## 8.16 电路如题8.16图所示，画出在图所示的 CP 和 K 波形作用下的 Q 端波形。

![题8.16 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/434e3aeb3db8265a8b439e49d362fb90.svg)

## 8.17 说明描述触发器逻辑功能常用的几种方法。

## 8.18* 画出题8.18图所示触发器在图示波形作用下对应的 Q 端波形，假设 $\overline{S}_D$ 为 1，Q 初始为 0。

![题8.18 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/0699da1fc3664534cbd3c9a651dcc552.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

$\overline{S}_D$ 恒为 1（异步置位无效），只有 $\overline{R}_D$ 会动作；触发器为上升沿触发，$Q^{n+1}=D$。

$CP$ 上升沿在 22.7、45.4、68、90.7。

| 时刻 | 事件 | 结果 |
| :--: | :-- | :-- |
| 22.7 | 上升沿，$D=1$ | $Q=1$ |
| 39.7 | $\overline{R}_D\downarrow$ | **异步**清零，$Q=0$（不等时钟） |
| 45.4 | 上升沿，$D=0$ | $Q=0$ |
| 53.9 | $\overline{R}_D\uparrow$ | 复位解除，仍 $Q=0$ |
| 68 | 上升沿，$D=1$ | $Q=1$ |
| 70.9 | $\overline{R}_D\downarrow$ | 再次异步清零，$Q=0$ |
| 79.4 / 90.7 | 上升沿，$D=0$ | $Q$ 保持 0 |

要点：$\overline{R}_D$ 的两段低电平在波形上表现为**与 $CP$ 无关的立即可见的下跌沿**，这正是异步端的判别特征。

</details>

## 8.19 画出题8.19图所示 D 触发器构成的电路在时钟和输入 S、R 的作用下 Q 端的波形。

![题8.19 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1fd5ef9c31bc926af3fcb5e374ba51d7.svg)

## 8.20 画出题8.20图所示 D 触发器构成的电路在时钟和输入的作用下 Q 端的波形。

![题8.20 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/eea92e8457aa235820e5b0dcdde0447f.svg)

## 8.21 画出题8.21图所示电路在 CP 和输入 S 的作用下 Q 端的波形。

![题8.21 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/5627fe11cd690ca036540ef131f886da.svg)

## 8.22 画出题8.22图所示 D 触发器构成的电路在时钟和输入的作用下 Q 端的波形。

![题8.22 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1a490ca1f0f3e657330fc551ed95e4eb.svg)

## 8.23 电路如题8.23图所示。假设触发器的初始状态为 0，画出在连续脉冲 CP 作用下 Y 端的输出波形。

![题8.23 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1e4f48a6b88b2bd77e4a31a1d2d1448f.svg)

## 8.24 分析题8.24图所示电路，画出电路状态转移真值表。

![题8.24 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/8d61cf6f69aa90539d2247726c324dfc.svg)

## 8.25 试说明组合逻辑电路与时序逻辑电路在电路结构和输入输出关系上的区别。

## 8.26* 试画出题8.26图(a)所示电路的输出 Y、Z 波形。输入信号 A 和时钟 CP 的波形如题8.26图(b)所示，触发器的初始状态为 0。

![题8.26 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/61a99503a82ee158cd21b240b5352fb9.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

读图：$D_1=A$、$D_2=\overline{Q_1}$，两级共用 $CP$（上升沿）；$Y$ 是 $\geq 1$ **带取反圈**（或非），$Z$ 是 $\&$ **带取反圈**（与非），故
$$
Q_1^{n+1}=A^n,\qquad Q_2^{n+1}=\overline{Q_1^{\,n}}
$$
$$
Y=\overline{\overline{Q_1}+Q_2}=Q_1\overline{Q_2},\qquad Z=\overline{Q_1\overline{Q_2}}=\overline{Y}
$$
即 $Q_1$ 是 $A$ 延迟一拍，$Q_2$ 是 $Q_1$ 取反再延迟一拍。逐拍代入得 $Y=A^{n-1}A^{n-2}$：**$A$ 连续两拍为 1 时 $Y=1$**，其余恒为 0；$Z$ 与 $Y$ 恰好互补。

画法：每个 $CP$ 上升沿把当时的 $A$ 采样成 $Q_1$、把上一拍的 $\overline{Q_1}$ 给 $Q_2$，再按上式算 $Y$、$Z$。(b) 中 $A$ 的跳变点并不落在 $CP$ 边沿上（原图如此），采样时取上升沿**当时**的 $A$ 值即可。

</details>

## 8.27* 电路的时序图如题8.27图所示，画出电路的状态转换图，其中 Y 为输出。

![题8.27 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/dc30e9f571d7d46606a1b4f32a9f03c1.svg)

## 8.28 电路的时序图如题8.28图所示，画出电路的状态转移真值表和状态转换图，其中 X 为输入，Y 为输出。

![题8.28 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/d15a4b7ca344f0bfdd3ab50d2900021b.svg)

> <img class="callout-badge" src="/media/icons/triangle-exclaimation.svg" alt="warning">**读图提示**
> 原图里 $Q_1$ 与 $Q_0$ 两条波形**完全相同**（两触发器始终同态，状态只出现 00 与 11），照原样重绘，未作"修正"。另外 $Q_1$、$Q_0$ 是在 $CP$ **下降沿**翻转，$X$ 的跳变点落在下降沿之后一点点，$Y$ 随 $X$ 或 $Q$ 变化——三条通道的边沿并不重合。

## 8.29 两个前边沿 D 触发器构成的同步时序逻辑电路驱动方程和输出方程为

$$
D_{1}=X_{1}X_{2}+X_{1}Q_{1}^{n}+X_{2}Q_{2}^{n},\quad D_{2}=X_{1}\oplus X_{2}\oplus Q_{1}^{n},\quad Z=Q_{2}^{n}
$$

输入信号的波形如题8.29图所示，试画出初态为 00 时 $Q_1$、$Q_2$ 和 Z 的波形。

![题8.29 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/2cd93142972c44a09b81ddbf1a1f70a4.svg)

## 8.30* 电路如题8.30图(a)所示，画出题8.30图(b)中的 $Q_0$、$Q_1$ 波形（初始状态为 00）。

![题8.30 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/c8b3dfbb45b53cbb07d6204bd27e401c.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

$D_0=X$，$D_1=Q_0$，两级共用一个 $CP$（上升沿），故 $Q_0^{n+1}=X^n$、$Q_1^{n+1}=Q_0^n$——**串入并出移位寄存器**，$Q_1$ 比 $Q_0$ 滞后一拍。

$CP$ 上升沿在 9.9、29.7、49.6、69.4、89.3。逐拍采样 $X$：

| 上升沿 | $X$ | $Q_0$（本拍后） | $Q_1$（本拍后） |
| :--: | :--: | :--: | :--: |
| 9.9 | 0 | 0 | 0 |
| 29.7 | 1 | 1 | 0 |
| 49.6 | 0 | 0 | 1 |
| 69.4 | 1 | 1 | 0 |
| 89.3 | 0 | 0 | 1 |

所以 $Q_0$ 依次为 $0\,|\,1\,|\,0\,|\,1\,|\,0$，$Q_1$ 为 $0\,|\,0\,|\,1\,|\,0\,|\,1$——**$Q_1$ 的形状就是把 $Q_0$ 整体右移一个时钟周期**。

</details>

## 8.31 电路如题8.31图所示，画出在脉冲作用下 $Q_3Q_2Q_1Q_0$ 的输出波形（初态为 0000）。

![题8.31 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4a42b79ed765d48a6b4710d40ed2841c.svg)

## 8.32* 写出题8.32图所示电路的状态转移方程、输出方程、状态转移真值表、状态转换图和时序图。

![题8.32 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/7c460c26484dea949bff4722d7cc3f76.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

读图（按原图逐段追线）：$D_0=\overline{Q_0}$；异或门的两个输入是 $Q_0$ 与 $\overline{Q_1}$，即 $D_1=Q_0\oplus\overline{Q_1}$；$Z=Q_0Q_1$。两级共用 $CP$。

**状态转移方程**：$Q_0^{n+1}=\overline{Q_0^{\,n}}$，$Q_1^{n+1}=Q_0^{\,n}\oplus\overline{Q_1^{\,n}}$；**输出方程**：$Z=Q_0^{\,n}Q_1^{\,n}$。

| $Q_1^nQ_0^n$ | $Q_1^{n+1}Q_0^{n+1}$ | $Z$ |
| :--: | :--: | :--: |
| 00 | 11 | 0 |
| 01 | 00 | 0 |
| 10 | 01 | 0 |
| 11 | 01 | 1 |

状态图：$00\to11\to01\to00$ 构成三态循环，$10\to01$ 一拍后并入循环——**四个状态都能自启动**。

时序图（初态 00）：$Q_1Q_0$ 依次为 $00\to11\to01\to00\to11\cdots$，$Z$ 只在 $11$ 态为 1（宽度一拍）。

</details>

## 8.33 电路如题8.33图(a)所示，在题8.33图(b)中画出 Q 的波形，触发器的初始状态为 0。

![题8.33 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/dd6323b346d9167ea506fb432f35207e.svg)

## 8.34 分析题8.34图所示电路，写出状态转移真值表和状态转换图。

## 8.35 电路如题8.35图所示，两个触发器的初态都为 0，画出 Z 的波形。

## 8.36 分析题8.36图所示电路，写出状态转移方程、输出方程、状态转移真值表、状态转换图和时序图。

## 8.37 分析题8.37图所示的逻辑电路，写出状态转移方程、状态转移表和状态图。

## 8.38 分析题8.38图所示的逻辑电路，写出状态转移方程、输出方程、状态转移真值表和状态转换图。

## 8.39 分析题8.39图所示的逻辑电路，画出状态转换图。

## 8.40 分析题8.40图所示的逻辑电路，写出状态转移真值表和状态转换图。

## 8.41 分析如题8.41图所示电路，写出其状态转移真值表，画出时序图。

## 8.42* 电路如题8.42图(a)所示，画出(b)中 B、C 的波形，触发器的初始状态为 0。

![题8.42 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/a75fdd440128447542f7fb1efc9acc42.svg)


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

两触发器均下降沿触发。$D_1=\overline{Q_1}$、时钟取 $A$ ⇒ $Q_1$ 每遇 $A\downarrow$ 翻转；$\overline{R_1}=\overline{Q_2}$ ⇒ $Q_2=1$ 时 $Q_1$ 被异步清零；$D_2=Q_1$、时钟取 $CP$。又 $B=Q_1$、$C=Q_2$。

故 $B$ 的高电平 =「$A\downarrow$」到「其后第一个 $CP\downarrow$」（宽 $<T$），$C$ 的高电平恰为 $1T$：

![题8.42 解答波形](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4b012aa90d074bc618a8612c622af276.svg)

</details>

## 8.43 分析题8.43图所示电路，写出其状态方程和时钟方程，作出状态转移真值表。

## 8.44 分析题8.44图所示电路，写出状态转移方程，画出状态转移真值表和时序图。

## 8.45 时序电路的状态转换图如题8.45图所示，若该电路的初态为 00，当输入序列 X=010110（左位先入），写出电路的输出序列 Z。

![题8.45 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/db0e5a605e13b057cc606c3beaa79645.svg)

## 8.46 化简题8.46图所示的状态转换图。

![题8.46 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/0f05debca24572f49e6c401f590aa951.svg)

## 8.47 化简题8.47图所示的状态转换图。

![题8.47 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1ec722da3ac89463fa777a4e71d8f424.svg)

## 8.48 已知状态转移真值表如题8.48表所示，作出对应的状态转换图。

| 现态 | $X_2X_1=00$ | $X_2X_1=01$ | $X_2X_1=11$ | $X_2X_1=10$ | 输出 $Z_2$ |
| :--: | :--: | :--: | :--: | :--: | :--: |
| $S_0$ | $S_0/0$ | $S_1/0$ | $S_2/1$ | $S_3/0$ | 1 |
| $S_1$ | $S_1/0$ | $S_2/1$ | $S_0/0$ | $S_3/1$ | 1 |
| $S_2$ | $S_2/0$ | $S_1/0$ | $S_3/0$ | $S_3/0$ | 0 |
| $S_3$ | $S_3/0$ | $S_0/1$ | $S_2/1$ | $S_2/0$ | 1 |

## 8.49* 设计 111 序列检测器。


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**① 建立原始状态图（Moore 型，检测到连续三个 1 输出 1）**

$S_0$（无 1）、$S_1$（1 个 1）、$S_2$（连续 2 个 1）、$S_3$（连续 3 个 1，输出 1）。

| 现态 | $X=0$ | $X=1$ | $Z$ |
| :--: | :--: | :--: | :--: |
| $S_0$ | $S_0$ | $S_1$ | 0 |
| $S_1$ | $S_0$ | $S_2$ | 0 |
| $S_2$ | $S_0$ | $S_3$ | 0 |
| $S_3$ | $S_0$ | $S_3$ | 1 |

**② 状态编码**（4 个状态，2 个触发器）：$S_0=00,\ S_1=01,\ S_2=10,\ S_3=11$，令 $A=Q_1,\ B=Q_0$。

**③ 求激励方程**（D 触发器 $D=Q^{n+1}$）

$$
D_1=X(A+B),\qquad D_0=X(A+\overline{B}),\qquad Z=AB
$$

校验：$S_0(00),X=1\Rightarrow D_1=0,D_0=1\Rightarrow 01$ ✓；$S_1(01),X=1\Rightarrow D_1=1,D_0=0\Rightarrow 10$ ✓；$S_2(10),X=1\Rightarrow D_1=1,D_0=1\Rightarrow 11$ ✓；$S_3(11),X=1\Rightarrow$ 仍 11 ✓；任意态 $X=0\Rightarrow D=00$ ✓。

**④ 电路**：2 个上升沿 D 触发器共用 $CP$，$D_1$ 用一个或门 + 一个与门实现，$D_0$ 用一个非门 + 一个或门 + 一个与门实现，$Z$ 取 $A\cdot B$。

若改用 Mealy 型只需 3 个状态（$S_0,S_1,S_2$），$Z=X\cdot Q_1$，触发器可减到 2 个但输出会带毛刺风险。

</details>

## 8.50 设计 1110 序列检测器。

## 8.51 设计同步时序逻辑电路，状态转换图如题8.51图所示。

![题8.51 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/774eca2e374efe657d775755bfef65ad.svg)

## 8.52 用 D 触发器和门电路设计一个同步时序逻辑电路，状态转换图如题8.52图所示。

![题8.52 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/5a556e1d67d444fc5b8ab60f66f35453.svg)

## 8.53* 用 D 触发器设计逻辑电路实现如题8.53图所示的状态转移。

![题8.53 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/bfa525e4ad7c979633aa40b8a340ea65.svg)

## 8.54 试用 D 触发器设计一个可控模计数器，要求：当 X=1 时，计数器的输出 $Q_2Q_1Q_0$ 的状态转换如题8.54图(a)所示；当 X=0 时，计数器的输出 $Q_2Q_1Q_0$ 的状态转换如题8.54图(b)所示。

![题8.54 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/6b38f3ec749e4538a513ebcc2fcb8066.svg)

## 8.55 试用后沿 D 触发器设计同步时序逻辑电路，电路状态转换图如题8.55图所示，按照如下编码：$S_0:00,\ S_1:10,\ S_2:01$。

![题8.55 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1baf05328c04bac13049ef430d28d13f.svg)

## 8.56 根据题8.56表所示的状态转移真值表，分别用 D 触发器和 J-K 触发器设计电路。

| $A^nB^n$ | $A^{n+1}B^{n+1}$（X=0） | $A^{n+1}B^{n+1}$（X=1） | Z（X=0） | Z（X=1） |
| :--: | :--: | :--: | :--: | :--: |
| 00 | 11 | 00 | 0 | 1 |
| 01 | 00 | 01 | 0 | 0 |
| 10 | 01 | 11 | 1 | 0 |
| 11 | 00 | 00 | 1 | 1 |

## 8.57* 用 D 触发器设计一个时序逻辑电路，实现题8.57图所示的时序。

![题8.57 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/5ec26b16ce4fc087551344e44cf8d63c.svg)

## 8.58 试用 D 触发器设计一个同步五进制加法计数器。

## 8.59* 用 D 触发器和门电路设计一个十一进制计数器，并检查设计的电路能否自启动。


<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

11 进制计数器需 $\lceil\log_2 11\rceil=4$ 个触发器，状态 $0000\sim1010$（共 11 个），$1011\sim1111$ 为多余态。取同步方案：在 $Q_3Q_2Q_1Q_0=1010$ 时把次态强制为 $0000$。

令译码条件 $CLR=Q_3Q_1$（只有 1010、1110 满足，1110 是多余态，可当无关项用）。

**激励方程**

$$D_0=\overline{Q_0}\,\overline{CLR},\qquad
D_1=(Q_0\oplus Q_1)\,\overline{CLR},\qquad
D_2=Q_1Q_0,\qquad
D_3=(Q_3+Q_2Q_1Q_0)\,\overline{CLR}$$

校验 $1010$：$CLR=1\Rightarrow D_3D_2D_1D_0=0000$ ✓；$1001$：$CLR=0$，$D_3=1,D_2=0,D_1=(1\oplus0)=1,D_0=1\Rightarrow1010$ ✓；$0111$：$D_3=(0+1)=1,D_2=1,D_1=0,D_0=0\Rightarrow1000$ ✓。

**自启动检查**（把多余态逐一代入）

| 多余态 $Q_3Q_2Q_1Q_0$ | $CLR$ | 次态 | 结论 |
| :--: | :--: | :--: | :-- |
| 1011 | 1 | 0100 | 入主循环 |
| 1100 | 0 | 1001 | 入主循环 |
| 1101 | 0 | 1010 | 入主循环 |
| 1110 | 1 | 0000 | 入主循环 |
| 1111 | 1 | 0010 | 入主循环 |

五个多余态全部在一个时钟内进入主循环，**电路能自启动**，主循环为 $0000\to0001\to\cdots\to1010\to0000$。

门电路实现：$CLR$ 一个与门；$D_2$ 一个与门；$D_0$、$D_1$、$D_3$ 各需一个与非门（取 $\overline{CLR}$）加与/或门，共约 6 个门。

</details>

## 8.60 用 D 触发器和适当的门电路设计时序逻辑电路，两输入端 $X_1$、$X_2$ 在连续两个时钟或两个以上时钟输入一致时，输出 Y 为 1。

## 8.61 用上升沿 D 触发器设计 4 位二进制异步加法计数器。

## 8.62 用下降沿 D 触发器设计 3 位二进制异步减法计数器。

## 8.63 用 D 触发器和门电路设计一个序列信号发生器电路，周期性输出“0010110111”的序列。

---

## 待补：标\*题的剩余缺口

> <img class="callout-badge" src="/media/icons/triangle-exclaimation.svg" alt="warning">**需要原书图才能作答**
> - **8.27\***：题给的是 $CP$、$Q_2$、$Q_1$、$Q_0$、$Y$ 五条时序波形，要求反推状态转换图。笔记里的旧图各通道边沿没有对齐（$Q_0$ 的翻转点与 $CP$ 上升沿差半格），$Y$ 的取值无法唯一读出，硬答会出错。补一张对齐的波形图即可立刻给出 $000\to001\to\cdots\to111\to000$ 的循环与 $Y$ 的 Moore 输出列。
>
> **8.42 已补（2026-12-08）**：原书 (a) 的接法经逐段核对为 $D_1=\overline{Q_1}$、时钟取 $A$（下降沿）、$\overline{R_1}=\overline{Q_2}$、$D_2=Q_1$、$B$ 是 $Q_1$ 的抽头，据此可唯一确定 $B$、$C$ 波形，见正文。
>
> 8.53 与 8.57 已按原书重绘（2026-12），不再算缺图：8.53 的四个状态转移自洽，$S_0:\ 0/0\to S_0,\ 1/0\to S_1$；$S_1:\ 0/0\to S_0,\ 1/0\to S_2$；$S_2:\ 0/0\to S_0,\ 1/0\to S_3$；$S_3:\ 0/1\to S_0,\ 1/1\to S_3$。8.57 的 $Q_0$、$Q_1$、$Q_2$ 三条通道也已补齐；两题的解答仍待写。

