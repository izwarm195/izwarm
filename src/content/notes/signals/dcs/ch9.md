---
title: "第9章 常用的时序逻辑电路模块"
slug: "signals/dcs/ch9"
description: "题9.1 图"
publishDate: "2026-10-18"
createdAt: "2026-10-18T00:00:00Z"
updatedDate: "2026-12-22T11:58:11"
tags: ["signals"]
series: ["Signals","数字电路与系统"]
---

> <img class="callout-badge" src="/media/icons/note.svg" alt="note">**说明**
> **题图重绘（2026-12）**：9.1–9.4、9.11、9.13–9.15、9.17、9.18、9.20、9.22、9.23、9.25–9.28 的题图已按统一网格重绘为白线矢量图（正交走线、引脚对齐、标签不压线）。原图的中文标注改为等效符号：`CLR`＝清零，`CP` 旁的脉冲符号＝计数脉冲；进位输出写作 `Y`。
>
> **74151 引脚**（按第 6 章文末）：使能 $\overline{S}$（低有效），输出 $W$（原码）、$\overline{W}$（反码）；地址 $A_2A_1A_0$。
>
> **标\*题**：9.2、9.4、9.7、9.11、9.12、9.13、9.17、9.28、9.31、9.32（全部已补：9.2、9.4、9.7、9.11–9.13、9.17、9.28、9.31、9.32）。体例：少文字、简公式、尽量配图。
>
> **器件附录**：文末「附 本章主要器件示意图与真值表」汇总 74175、74194、74195、74161、74160、74191 六种器件的逻辑符号与功能表。


## 9.1 分析题 9.1 图所示 74194 构成的计数器电路，写出其主计数循环（START到来后开始对时钟计数）。

![题9.1 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/b220a062d127ebb80624e2f5b2228fb5.svg)

## 9.2* 分析题 9.2 图所示 74194 构成的计数器电路，写出其主计数循环（清零信号后开始计数）。

![题9.2图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/ef180350324d42b549a93a9341aa6841.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

图中 $S_0S_1=10\Rightarrow$ 右移（$D_{SR}\to Q_0$，$Q_0\to Q_1\to Q_2\to Q_3$）；反相器输入接在 $Q_2$，故 $D_{SR}=\overline{Q_2}$；$\overline{R_D}=0$ 异步清零 $\Rightarrow Q_0Q_1Q_2Q_3=0000$。

清零后 $0000\to1000$ 进入主循环：$1000\to1100\to1110\to0111\to0011\to0001\to1000$（状态按 $Q_0Q_1Q_2Q_3$ 排列），主循环 6 个状态，**模 6**；另有孤立循环 $0101\leftrightarrow1010$，故不能自启动。

![题9.2 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/0e02ce382322ee79a7e31fbf20abd133.svg)

</details>

## 9.3 分析题 9.3 图所示电路，画出其从 0000 开始的状态图。

![题9.3 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/cbd7e4d0e006139caf0551b1eeb6ae72.svg)

## 9.4* 分析题 9.4 图所示电路，画出在清零信号作用后，电路的状态图。

![题9.4 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/9e6ea40b4d6bb99c90cb2dfbfaea60a6.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

两片 $SH/\overline{LD}=1$ 均处于移位模式（$Q_1\leftarrow Q_0$，$Q_2\leftarrow Q_1$，$Q_3\leftarrow Q_2$）；$J_A=\overline{K_A}=Q_{2B}Q_{3B}$（与门输出），$J_B=\overline{K_B}=\overline{Q_{3A}}$，故 $Q_{0A}^{n+1}=Q_{2B}Q_{3B}$，$Q_{0B}^{n+1}=\overline{Q_{3A}}$。

$\overline{CR}=0$ 清零得 $0000\,0000$，进入主循环：$0000\,0000\to0000\,1000\to0000\,1100\to\cdots\to0001\,0000\to0000\,0000$（按 $Q_{0A}Q_{1A}Q_{2A}Q_{3A}\,Q_{0B}Q_{1B}Q_{2B}Q_{3B}$ 排列），**模 15**。

另有 3 个 15 状态循环、1 个 5 状态循环、1 个 3 状态循环（图中 loop 2–6），故**不能自启动**。

![题9.4 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/8c2212678eab772cd455f1529b486363.svg)

</details>

## 9.5 试用两片74195右移移位寄存器实现7位右移移位寄存器，画出逻辑图。

## 9.6 试用 74194 设计模 3 环形计数器。

## 9.7* 试用两片 74194 设计模 7 环形计数器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

两片 74194 级联成 8 位右移链：$D_{SR,A}=0$，$Q_{3A}\to D_{SR,B}$。全 0 检测 $Z=\overline{Q_{0A}+Q_{1A}+\cdots+Q_{3B}}$，$S_0=1$，$S_1=Q_{2B}+Z$：正常时 $S_1S_0=01$ 右移；$Q_{2B}=1$ 或全 0 时 $S_1S_0=11$，两片同步并行置数 $D_{3A}D_{2A}D_{1A}D_{0A}=0001$（$D_{0A}=1$）、片 B 全 0，即初态 $1000\,0000$。

主循环（按 $Q_{0A}Q_{1A}Q_{2A}Q_{3A}\,Q_{0B}Q_{1B}Q_{2B}Q_{3B}$）：$1000\,0000\to0100\,0000\to0010\,0000\to0001\,0000\to0000\,1000\to0000\,0100\to0000\,0010\to1000\,0000$，共 7 态，**模 7**（跳过 $0000\,0001$）；穷举 256 态验证：全部状态均能进入主循环，**能自启动**。

![题9.7 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/3dd0eb81bc4f1e99c26c1ceb923bafc8.svg)

</details>

## 9.8 试用 74194 设计模 6 的扭环计数器。

## 9.9 试用两片 74194 设计模 16 的扭环计数器。

## 9.10 试用74194和组合电路构成能产生序列信号为00001101的序列信号发生器。

## 9.11* 分析题 9.11 图所示电路，画出其状态图。

![题9.11 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/d89f4b129270ed5190bfa5c0743ea644.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

$\overline{CR}=1$，$ET=EP=1$，$D_3D_2D_1D_0=0000$；与非门输入接 $Q_3$、$Q_0$，故 $\overline{LD}=\overline{Q_3Q_0}$：$Q_3Q_0=11$ 时同步置数 $0000$，否则加 1 计数。

主循环（按 $Q_3Q_2Q_1Q_0$）：$0000\to0001\to\cdots\to1001\to0000$，共 10 态，**模 10**；过渡态 $1010\to1011\to0000$、$1100\to1101\to0000$、$1110\to1111\to0000$，全部 16 态均能进入主循环，**能自启动**，无其它循环。

![题9.11 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/72ae59d9bf0aa2afeda426f887266907.svg)

</details>

## 9.12* 用74161和适当的门电路，用异步清零法和同步送数法，设计模13计数器，画出电路图及工作波图。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**异步清零法**：$ET=EP=1$，$\overline{LD}=1$，$D_3D_2D_1D_0=0000$，3 输入与非门译码 $\overline{CR}=\overline{Q_3Q_2Q_0}$。计数 $0000\to1100$ 共 13 个稳定状态；状态 $1101$ 一出现即令 $\overline{CR}=0$ 异步清零，$1101$ 仅为瞬态窄脉冲，故为**模 13**。

**同步送数法**：$ET=EP=1$，$\overline{CR}=1$，$D_3D_2D_1D_0=0000$，2 输入与非门译码 $\overline{LD}=\overline{Q_3Q_2}$。计数 $0000\to1100$ 共 13 态；末态 $1100$ 时 $\overline{LD}=0$，下一 $CP$ 上升沿同步装入 $0000$，故为**模 13**。

穷举 16 态验证：两方案主循环均为 13 态且无其它循环，全部状态均能进入主循环，**均能自启动**。

![题9.12 解答 异步清零法](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/0e8cb73465a17dc201f49867b3087ad2.svg)

![题9.12 解答 同步送数法](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/9dedec3d6aa8af51502fd561ed0e94e0.svg)

</details>

## 9.13* 分析题9.13图所示电路，画出状态图。 $\overline{CR}$端所加信号为初始化信号。

![题9.13 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/633c7a2342e05cff8364bd6251c2a9f6.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

两片共用 $CP$（同步）；左片 $EP=ET=1$，右片 $EP=ET=CO_A$；两片 $\overline{LD}=\overline{Q_{0A}Q_{1A}Q_{1B}Q_{3B}}$，$D_3\sim D_0=0000$；$\overline{CR}$ 接初始化信号，清 0 后初态 $0000\,|\,0000$。

主循环（按 $Q_{3A}Q_{2A}Q_{1A}Q_{0A}\,|\,Q_{3B}Q_{2B}Q_{1B}Q_{0B}$）：$0000|0000\to0001|0000\to\cdots\to1111|0000\to0000|0001\to\cdots\to1111|1001\to0000|1010\to0001|1010\to0010|1010\to0011|1010\to0000|0000$，共 $10\times16+4=164$ 态，**模 164**；左片模 16，右片模 11。

穷举 256 态：仅此 1 个循环，其余 92 态均为过渡态（$B=1011\sim1111$ 全部及 $B=1010$、$A=0100\sim1111$），最长 36 拍汇入主循环，无孤立循环，**能自启动**。

![题9.13 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/f9399bf67a177b919f77c5af3ef2c662.svg)

</details>

## 9.14 分析题9.14图所示电路，说明两片电路构成的计数器模值，两片74161各自的计数模值和状态转。

![题9.14 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/03eddcc085a763f070e50ae20f9553ab.svg)

## 9.15 试分析题 9.15 图所示电路，画出两片各自的状态图，说明该计数器电路的计数模值。

![题9.15 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/7809d1574f99727955221ce452378e98.svg)

## 9.16 用 74161 构成模 72 计数器，画出电路图。

## 9.17* 分析题 9.17 图所示电路，写出状态图及输出 Z。

![题9.17 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/e677ead751b1a5aed32ee45acd06517c.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

74161：$Q_3$ 经非门接 $\overline{CR}$，$\overline{CR}=\overline{Q_3}$，$\overline{LD}=1$，$EP=ET=1$：$Q_3=1$ 时异步清零，稳定状态 $0000\sim0111$，**模 8**（$0111$ 计到 $1000$ 即清零回 $0000$）。

74151：$\overline{S}=0$ 使能，$A_2A_1A_0=Q_2Q_1Q_0$，$D_7\sim D_0=11010110$，$Z=W=\sum m(1,2,4,6,7)$，故 $Z$ 随 $Q_2Q_1Q_0$ 依次取 $0,1,1,0,1,0,1,1$。

主循环（按 $Q_3Q_2Q_1Q_0$）：$0000\to0001\to\cdots\to0111\to0000$，共 8 态，**模 8**；输出序列 $Z=01101011\cdots$（周期 8）。穷举 16 态：$1000\sim1111$ 均异步清零至 $0000$，无其它循环，**能自启动**。

![题9.17 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/5029c1695a61b1e5a69082722c652f2d.svg)

</details>

## 9.18 分析题 9.18 图所示电路，画出 CP 作用卜 Y 的波形。

![题9.18 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/eade723fbe9d80fe81ff91c103c57b7c.svg)

## 9.19 分析题 9.19 图所示电路，画出状态图。

## 9.20 分析题 9.20 图所示电路，画出状态图。

![题9.20 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/3ea7e3419ee3088333dd7479da04c121.svg)

## 9.21 分析题 9.21 图所示电路，画出状态图。

## 9.22 用两片 74191 构成的电路如题 9.22 图所示，分析其功能。

![题9.22 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/3c68c199435a26d111173aaa99cf914a.svg)

## 9.23 分析题 9.23 图所示电路，画出状态图。

![题9.23 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/40eaee82e79e86167aa4abfd12f481f0.svg)

## 9.24 分析题9.24图所示电路，画出状态图。

## 9.25 分析题9.25图所示电路，说明其计数模值。

![题9.25 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/8a6e529210365594f4d3b6085ac2c216.svg)

## 9.26 分析题 9.26 图所示计数器电路，说明每一片 74160 的进制和两片合起来的进制。

![题9.26 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/ca170ea584bc65762929cb744e93a92b.svg)

## 9.27 分析题9.27图所示电路，画出CP作用下F的波形。

![题9.27 图](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/7f1e3a5b9f1e9721e9003ace218a2dc7.svg)

## 9.28* 分析题 9.28 图所示电路，画出 CP 作用下 Y 的波形。

![题9.28 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/57561abb6b428704f033434bcf29c7bb.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

74160：$\overline{CR}=F+\overline{Q_1Q_2}$，$\overline{LD}=1$，$EP=ET=1$，上升沿计数；74151：$\overline{S}=0$，$A_2A_1A_0=Q_2Q_1Q_0$，$D_7\sim D_0=01100101$，故 $F=W=\sum m(0,2,5,6)$。

清零条件 $\overline{CR}=0\iff F=0$ 且 $Q_2Q_1=11$，可达态中仅 $0111$ 满足：状态 $0000\to0001\to\cdots\to0110$ 共 7 个稳定态，第 ⑦ 个 $CP$ 后进入 $0111$ 随即**异步清零**回 $0000$（$0111$ 只存 $t_{pd}$）。故 $Y$ 稳定序列 $1\,0\,1\,0\,0\,1\,1$（周期 $7T$），每循环末在 $Y$ 上留下一个窄负脉冲（毛刺）。

![题9.28 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/46a476ad06de5f0c4646b87220a5ebd1.svg)

</details>

## 9.29 用同步二进制计数器74161和数据选择器设计一个01100011序列信号发生器。

## 9.30 用同步二进制计数器74161和组合电路设计1100110101的序列信号发生器。

## 9.31* 用 D 触发器设计移存型序列信号发生器，要求产生的周期性序列为 11110000。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

4 个 D 触发器右移级联（$Q_0\to D_1$、$Q_1\to D_2$、$Q_2\to D_3$），状态按 $Q_0Q_1Q_2Q_3$ 排列，输出 $Y=Q_3$。主循环：$1111\to0111\to0011\to0001\to0000\to1000\to1100\to1110\to1111$（8 态），$Y$ 依次为 $11110000\cdots$（周期 8）。

反馈：主循环 8 态定值、其余 8 态为无关项，卡诺图仅用无关项得 $D_0=\overline{Q_3}$，但此时另 8 态自成 8 循环、不能自启动；取 $Q_0\overline{Q_2}$ 项（使 $1001$、$1101$ 处为 1）打破该循环，得 $D_0=\overline{Q_3}+Q_0\overline{Q_2}=\overline{Q_3\cdot\overline{Q_0\overline{Q_2}}}$。穷举 16 态：唯一 8 态循环，其余 8 态 1～5 拍汇入，能自启动。

![题9.31 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/b982a2aaf4d4824691f5077d4bcdcdc4.svg)

</details>

## 9.32* 试用计数器法设计序列信号发生器，要求产生的周期性序列为1111000100。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

74160 接成模 10 计数器：$\overline{CR}=\overline{LD}=1$，$EP=ET=1$，$D_3\sim D_0=0000$（不用），状态 $0000\sim1001$ 循环，**模 10**。

74151 译码输出：$\overline{S}=\overline{Q_3}$，$A_2A_1A_0=Q_2Q_1Q_0$，$D_7\cdots D_0=10001111$。状态 $0\sim7$ 时 $\overline{S}=0$，$Y=W=\sum m(0,1,2,3,7)$；状态 8、9（$Q_3=1$）时 $\overline{S}=1$，74151 禁止，$Y=0$。故状态 $0\sim9$ 依次输出 $Y=1111000100$，周期 10。

穷举 16 态：主循环 10 态，$1010\sim1111$ 均计数回到 $0000$，无其它循环，**能自启动**。

![题9.32 解答](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4018719b4bf09d1865878854b9083ba4.svg)

</details>

## 9.33 采用双向移位寄存器74194设计产生M=6的M序列码。

## 9.34 采用中规模集成电路设计一个灯光控制逻辑电路。要求红、绿、黄三种颜色的灯在时钟信号作用下安题9.34表规定的顺序转移状态。表中的1表示“亮”，0表示“灭”。

| CP | 红 | 黄 | 绿 |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 |
| 2 | 0 | 1 | 0 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 1 | 1 |
| 5 | 1 | 0 | 0 |
| 6 | 0 | 1 | 0 |
| 7 | 0 | 0 | 1 |
| 8 | 0 | 0 | 0 |

## 附 本章主要器件示意图与真值表

本章 9.1 ~ 9.34 反复用到 6 种集成器件，这里统一给出逻辑符号与功能表。**符号标注一律照教材**（图 9.1、9.7、9.9、9.35、9.38、9.42 及表 9.1、9.3、9.4、9.9、9.10、9.12）；图中引脚在框边带小圆圈者为低电平有效，带 `>` 者为时钟输入端（上升沿触发）。教材功能表里 74161/74160 的输入记作 $D、C、B、A$、输出记作 $Q_D、Q_C、Q_B、Q_A$，本笔记统一写作 $D_3\sim D_0$、$Q_3\sim Q_0$，其中 $D_3$（$Q_D$）为最高位。

### 1. 74175 四位寄存器

![74175 逻辑符号](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/bf9362ee72fa864268ba7f45279c5c97.svg)

4 个 D 触发器共用一个时钟 $CP$，$\overline{R_D}$ 为异步清零端。$D_0\sim D_3$ 并行输入，$Q_0\sim Q_3$ 为原码输出，$\overline{Q}_0\sim\overline{Q}_3$ 为反码输出。

| $\overline{R_D}$ | $CP$ | $D_0\sim D_3$ | $Q_0\sim Q_3$ | 工作模式 |
|---|---|---|---|---|
| 0 | × | × | 0 0 0 0 | 异步清零 |
| 1 | ↑ | $D_0\sim D_3$ | $D_0\sim D_3$ | 并行送数 |
| 1 | 1 | × | 保持 | 数据保持 |
| 1 | 0 | × | 保持 | 数据保持 |

### 2. 74194 四位双向移位寄存器

![74194 逻辑符号](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1cbe23976379682dc8603eaecd1c6849.svg)

$D_{SR}$ 为右移串行输入（右移时 $Q_3$ 为串行输出），$D_{SL}$ 为左移串行输入（左移时 $Q_0$ 为串行输出）；$S_1$、$S_0$ 为工作方式控制端，$\overline{CR}$ 异步清零。

| $\overline{CR}$ | $S_1$ | $S_0$ | $CP$ | $Q_0^{n+1}Q_1^{n+1}Q_2^{n+1}Q_3^{n+1}$ | 工作模式 |
|---|---|---|---|---|---|
| 0 | × | × | × | 0 0 0 0 | 异步清零 |
| 1 | 0 | 0 | × | $Q_0^nQ_1^nQ_2^nQ_3^n$ | 保持 |
| 1 | 0 | 1 | ↑ | $D_{SR}\,Q_0^n\,Q_1^n\,Q_2^n$ | 右移 |
| 1 | 1 | 0 | ↑ | $Q_1^n\,Q_2^n\,Q_3^n\,D_{SL}$ | 左移 |
| 1 | 1 | 1 | ↑ | $D_0D_1D_2D_3$ | 并行置数 |

### 3. 74195 四位右移移位寄存器

![74195 逻辑符号](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/afd2428cc303dbb523a4cbea5682e467.svg)

$SH/\overline{LD}$ 为移位/置数控制端（0 置数、1 移位）；$J$、$\overline{K}$ 为串行输入端，第一级按 $Q_0^{n+1}=J\overline{Q_0^n}+\overline{K}Q_0^n$ 翻转，其余各级依次右移；末级双端输出 $Q_3$、$\overline{Q}_3$。

| $\overline{CR}$ | $SH/\overline{LD}$ | $J$ | $\overline{K}$ | $CP$ | $Q_0^{n+1}$ | $Q_1^{n+1}Q_2^{n+1}Q_3^{n+1}$ | 功能 |
|---|---|---|---|---|---|---|---|
| 0 | × | × | × | × | 0 | 0 0 0 | 异步清零 |
| 1 | 0 | × | × | ↑ | $D_0$ | $D_1D_2D_3$ | 并行送数 |
| 1 | 1 | 0 | 0 | ↑ | 0 | $Q_0^nQ_1^nQ_2^n$ | 串入、右移 |
| 1 | 1 | 0 | 1 | ↑ | $Q_0^n$ | $Q_0^nQ_1^nQ_2^n$ | 串入、右移 |
| 1 | 1 | 1 | 0 | ↑ | $\overline{Q}_0^n$ | $Q_0^nQ_1^nQ_2^n$ | 串入、右移 |
| 1 | 1 | 1 | 1 | ↑ | 1 | $Q_0^nQ_1^nQ_2^n$ | 串入、右移 |

### 4. 74161 四位二进制同步加法计数器

![74161 逻辑符号](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/f4bb369615252cb9d4dece62fc59e0ef.svg)

$\overline{CR}$ 异步清零，$\overline{LD}$ 同步预置（上升沿送数），$EP$、$ET$ 为两个计数使能端，二者同时为 1 才计数。进位输出 $CO=ET\cdot Q_3Q_2Q_1Q_0$，计到 1111 且 $ET=1$ 时 $CO=1$。74163 与它只差一点：$\overline{CR}$ 为**同步**清零，其余完全相同。

| $\overline{CR}$ | $\overline{LD}$ | $EP$ | $ET$ | $CP$ | $D_3D_2D_1D_0$ | $Q_3Q_2Q_1Q_0$ | 工作模式 |
|---|---|---|---|---|---|---|---|
| 0 | × | × | × | × | × | 0 0 0 0 | 异步清零 |
| 1 | 0 | × | × | ↑ | $d_3d_2d_1d_0$ | $d_3d_2d_1d_0$ | 同步预置 |
| 1 | 1 | 0 | 1 | × | × | 保持 | 保持，$CO$ 保持 |
| 1 | 1 | × | 0 | × | × | 保持 | 保持，$CO=0$ |
| 1 | 1 | 1 | 1 | ↑ | × | 加法计数 | 0000 ~ 1111 循环 |

### 5. 74160 十进制同步加法计数器（8421BCD）

![74160 逻辑符号](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/2303f3600337ebda2e01821c0b7ebfad.svg)

引脚与 74161 完全相同，只是计数按 8421BCD 码在 0000 ~ 1001 之间循环；进位输出 $RCO=ET\cdot Q_3Q_0$（$Q_3Q_0=11$ 且 $ET=1$ 时为 1）。

| $\overline{CR}$ | $\overline{LD}$ | $EP$ | $ET$ | $CP$ | $D_3D_2D_1D_0$ | $Q_3Q_2Q_1Q_0$ | 工作模式 |
|---|---|---|---|---|---|---|---|
| 0 | × | × | × | × | × | 0 0 0 0 | 异步清零 |
| 1 | 0 | × | × | ↑ | $d_3d_2d_1d_0$ | $d_3d_2d_1d_0$ | 同步预置 |
| 1 | 1 | 0 | 1 | × | × | 保持 | 保持，$RCO$ 保持 |
| 1 | 1 | × | 0 | × | × | 保持 | 保持，$RCO=0$ |
| 1 | 1 | 1 | 1 | ↑ | × | 十进制计数 | 0000 ~ 1001 循环 |

### 6. 74191 四位二进制同步可逆计数器

![74191 逻辑符号](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/c4733e32e52527054443138ee813401f.svg)

$\overline{LD}$ 为异步预置（与 $CP$ 无关），$EN$ 低有效使能，$D/\overline{U}$ 为加/减控制（0 加法、1 减法）。没有清零端，需要清零时用预置数置 0000。计到最大值 1111（加法）或最小值 0000（减法）时 $MAX/MIN=1$，此时若 $EN=0$ 且 $CP=0$，则 $\overline{RCO}=0$，发出进位/借位脉冲。

| $\overline{LD}$ | $EN$ | $D/\overline{U}$ | $CP$ | $D_3D_2D_1D_0$ | $Q_3Q_2Q_1Q_0$ | 工作模式 |
|---|---|---|---|---|---|---|
| 0 | × | × | × | $d_3d_2d_1d_0$ | $d_3d_2d_1d_0$ | 异步预置 |
| 1 | 1 | × | × | × | 保持 | 保持 |
| 1 | 0 | 0 | ↑ | × | 加法计数 | 加 1 |
| 1 | 0 | 1 | ↑ | × | 减法计数 | 减 1 |

