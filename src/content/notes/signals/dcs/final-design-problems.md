---
title: "期末设计题专项（组合 + 同步时序）"
slug: "signals/dcs/final-design-problems"
description: "题干 用最少的与非门实现逻辑函数"
publishDate: "2026-12-26"
createdAt: "2026-12-26T00:00:00Z"
updatedDate: "2026-12-27T00:49:19"
tags: ["signals","设计题"]
series: ["Signals","数字电路与系统"]
---

# 期末设计题专项：组合逻辑 + 同步时序

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**这份笔记是什么**
> 把五份材料里**所有可能考的设计题**按「器件 → 题型」摊平成一张地图（第 0 节），再从每类里挑代表题给出**完整设计过程 + 白线电路图**（A–E 节，共 58 题）。
>
> - **收录**：组合逻辑设计（门电路级 / MSI 组合器件 / PLD）；同步时序逻辑设计（触发器级 / MSI 计数器与移位寄存器 / PLD）；ASM 控制器。
> - **排除**：异步时序（各触发器时钟不同）—— 指导 4-19、4-20、5-4~5-6，教材例 8.11，原书 8.38/8.39 等；纯分析电路、纯画触发器波形。
>
> 来源代号：**真** = 东大《数字电路》期末真题（2019–2023 扫描件）；**指** = 王娜《数字电路与逻辑设计（第三版）学习指导与习题解答》；**教** = 李文渊《数字电路与系统》第 2 版；**期** = [期中复习（一）](/notes/signals/dcs/midterm-review-1/)。
> 记号：★ 真题原题 · ◇ 教材正文例题 · ○ 指导书例题 · ● 教材/指导书习题。

---

## 0 题型地图

> 用法：先看「套路」一列背方法，再按加粗的**编号**（A1、B12…）翻到对应小节；标「—」的题只列题型与出处，可按出处回原书找题。

### 0.1 A 组合逻辑 · 门电路级

| 编号 | 题型 | 出处 | 套路一句话 |
|---|---|---|---|
| **A1** ★ | 最少与非门实现（原变量/反变量、只有原变量、加冗余项再省门） | 指例2-3；教例5.4 三人表决 | 最简与或 → 两次求反；只有原变量时用 $X\cdot\overline{ABCD}$ 合并尾因子 |
| **A2** ★ | 带控制端的多功能组合电路（器件不限） | 指例2-4 | 把控制码当输入变量列真值表，按最小项化简 |
| **A3** ★ | 实际背景 + 与非门（质检器 / 表决器） | 指例2-5；教例5.4 | 先把文字翻成「哪些最小项为 1」，再化简 |
| **A4** ★ | 双输出实际背景（供电控制） | 指例2-6；教例5.5 血型、教例5.7 共用项 | 逐输出独立化简；不允许状态当任意项；多输出先找公共乘积项 |
| **A5** ★ | 竞争冒险判断与消除 | 指例2-7；教例5.8 | $Y=A\bar A$ 型（0 型）看 $B+\bar B$；加冗余项 $AC$、$AB$ |
| **A6** ★ | 或非门实现给定真值表 | 指2-7（四变量奇校验） | $Z=\sum m$ → 8 个或非门出最小项 + 或门 |
| **A7** ★ | 波形图 → 真值表 → 与非门电路 | 指2-9；教例5.6 | 按时间分段读真值表，未出现组合当任意项 |
| **A8** ★ | 最少与非门 + 判断冒险 + 加冗余项（7 小题） | 指2-14 | 每式先化最简与或，再看哪两个乘积项「相切」 |
| — | 用与/或/非、与非、或非直接实现给定表达式 | 指2-4、2-5、2-6 | 逐层套非号，门数 = 非号层数 × 2 |
| — | 多功能真值表（$S_2S_1S_0$ 控制 8 种运算） | 指2-8 | 同 A2：控制码并入变量，卡诺图化简 |
| — | 「1 的个数 ≤ 1」检测 | 指2-10 | $Z=\bar A\bar B+\bar B\bar C+\bar A\bar C$ |
| — | 两个 2 位二进制数比较/奇偶/一奇一偶 | 指2-11 | 只看最低位 $A_0,B_0$ 判奇偶；比较看对应位 |
| — | 楼道双开关、温度控制（双输出） | 指2-12、2-13 | 异或；温度区间 → 两个与或式 |
| — | 由波形设计（含任意项） | 教例5.6 | 同 A7 |

### 0.2 B 组合逻辑 · MSI 器件

| 编号 | 题型 | 出处 | 套路一句话 |
|---|---|---|---|
| **B1** ● | 优先编码（门电路 / 74148 扩展） | 指例3-1 电话编码；指3-2 74148→10-4 BCD | 优先级高的先屏蔽低位；74148 输出低有效要反相 |
| **B2** ★ | 74138 + 与非门做排队/优先电路 | 指例3-2 三线排队 | 输出是最小项之和 → 低有效 $\bar Y_i$ 进与非门 |
| **B3** ★ | 一片 74138 实现三变量函数 | 指例3-3；教例6.1 | 地址接 $A_2A_1A_0$，$\bar Y_i$ 进与非门 |
| **B4** ★ | 74138 实现 8 个三变量函数（八小题） | 指3-4 | 同 B3，换 $\bar Y$ 编号而已 |
| **B5** ★ | 两片 74138 扩展成 4-16 线（六小题） | 指3-5；期 解答题5（5-32） | 高位地址做片选；低有效输出直接接低有效使能，省反相器 |
| **B6** ★ | 74283 码制转换（二→8421 BCD） | 指例3-4；教例6.5（8421→余3） | $B_3B_2+B_3B_1$ 判 ≥10，加 0011 |
| **B7** ★ | 74283 加/减电路 | 指3-10；期 5.1.1 | $Y-X=Y+\bar X+1$：异或门取反 + $C_0=1$ |
| **B8** ★ | 7485 比较器应用（三数判等/最大/最小） | 指例3-5 | 两片 7485 都拿 A 去比，三个与门合输出 |
| **B9** ★ | 74151 实现多功能（$M_1M_0A$ 作地址） | 指例3-7；期 解答题2 | 降维：地址取前 3 个变量，第 4 个变量接 $D_i$ 的 $0/1/B/\bar B$ |
| **B10** ★ | 74151 实现 8 个函数（八小题，含四变量降维） | 指3-12 | 同上；先列 16 行真值表再降维最稳 |
| **B11** ★ | 74151 设计一位全加器（两片） | 指3-13 | 和、进位各一片；地址 $C_IA B$ |
| **B12** ★ | 真题：74151 实现四变量函数（降维） | 真 2022–2023 三 | 卡诺图降维表 → 定 $D_0\sim D_7$ |
| **B13** ★ | 真题：74153 分析 → 改用 74151 重设计 | 真 2021–2022 四 | 先写 $\bar A W_1+AW_2$ 展开成 $\sum m$，再降维 |
| **B14** ★ | 真题：74151 电路分析（写最小项表达式） | 真 2019–2020 四(1) | 按地址逐项写出 $D_i$ 对应的乘积项 |
| — | 74151 实现三/四变量（两片扩展 16 选 1） | 教例6.3、6.4 | 扩展：高位地址做片选，输出或门合并 |
| — | 74283 做 BCD 全加器 / 乘法器 / 比较器 | 教例6.6；期 5.1 | 修正判据 $C_4+S_3S_2+S_3S_1$ |
| — | 74148 级联 32-5；74139 两级 4-16；两片 74151→16 选 1 | 期 5.2 | 使能极性匹配、片选方向、未选中片输出电平 |

### 0.3 C 时序逻辑 · 触发器级（同步）

| 编号 | 题型 | 出处 | 套路一句话 |
|---|---|---|---|
| **C0** ● | 触发器类型转换 | 指例4-4（JK→AB）、4-10（RS→D/JK/T）、4-11（T→RS/JK/D） | 列转换表 → 用待转换触发器的驱动表反解输入 |
| **C1** ★ | 序列检测器（Mealy、可重叠、查自启动） | 指例4-7（≥3 个 1）；教例8.8（1111） | 先画原始状态图 → 状态化简 → 编码 → 卡诺图 → 无效态查自启动 |
| **C2** ★ | 按状态图设计（JK，模 7） | 指4-17；●8.51、8.52 | 状态表 → JK 驱动表（$0\to0:J=0,K=\times$ 等）→ 6 张卡诺图 |
| **C3** ★ | 按波形图设计（D） | 指4-18；●8.57 | 每个 CP 沿采一次，读出状态循环 → 列次态表 |
| **C4** ★ | 模 5 加法计数器（D，可自启动） | 真 2022–2023 五；●8.58 | 5 个有效态 + 3 个无关项 → 卡诺图 → 查 101/110/111 |
| **C5** ★ | 计数型双序列发生器（D，12 位） | 真 2021–2022 三 | 4 位二进制计数 0~11，无效态 1100~1111 作无关项 |
| **C6** ★ | 移位型序列发生器（D，101001） | 真 2019–2020 七；●9.31（11110000） | 移位寄存器型：$D_0=f(Q_0,Q_1,Q_2)$，输出取末级 |
| **C7** ★ | 按状态图设计（D，Moore 模 5） | ●8.51（原书 8.28） | 同 C2，改用 $D_i=Q_i^{n+1}$ |
| **C8** ★ | 可控模计数器（X=1 模 3 / X=0 模 4） | ●8.54（原书 8.31） | 两个循环按 X 合并成一张状态表，未用态作无关项 |
| **C9** ● | 状态表 → D 与 JK 两种实现 | ●8.56（原书 8.33） | 同一张表分别填 D 驱动表、JK 驱动表 |
| **C10** ● | 十一进制计数器 + 自启动检查 | ●8.59（原书 8.36） | 同步清零法：$CLR=Q_3Q_1$，$D_i=D_i^{(\text{二进制})}\cdot\overline{CLR}$ |
| **C11** ● | 序列 0010110111 发生器 | ●8.63（原书 8.40） | 4 位移位不够（状态重复）→ 用 5 位，或 模 10 计数 + 译码 |
| — | 连续两拍输入一致检测 | ●8.60 | 记忆「上一拍是否一致、是 00 还是 11」 |
| — | 3 位二进制加法计数器（JK）/ 8421BCD（D） | 教例8.9、8.10 | $J_0=K_0=1,\ J_1=K_1=Q_0,\ J_2=K_2=Q_1Q_0$ |
| — | 111 序列检测（Moore） | ●8.49、8.53（1111）、8.55（101） | 与 C1 同法，只是输出方程不同 |

### 0.4 D 时序逻辑 · MSI 计数器 / 移位寄存器

| 编号 | 题型 | 出处 | 套路一句话 |
|---|---|---|---|
| **D1** ★ | 74161 任意模值（异步清零 / 同步置数两法） | 指例5-2（模 12）；●9.12（模 13） | 清零法译 $S_N$；置数法译 $S_{N-1}$ 且 $D=0$ |
| **D2** ★ | 两片级联模 N（同步级联） | 指例5-3（模 24）；真 2019–2020 六（模 193） | 低位 $CO\to$ 高位 $ET/EP$；清零译码取高位+低位 |
| **D3** ★ | 74194 + 74151 模 12 | 指例5-4 | 移位寄存器 + MUX 反馈，MUX 地址接 $Q_0Q_1Q_2$ |
| **D4** ★ | 74160 双模计数器（$\overline{LD}$ 置数法） | 指例5-5（模 6 / 模 8） | $CO$ 取反接 $\overline{LD}$；预置数 $=10-N$ |
| **D5** ★ | 74164 环形 / 扭环形计数器 | 指5-13；●9.7（模 7）、9.8、9.9 | 环：$D=Q_n$；扭环：$D=\bar Q_n$；自启动要另加全 0 校正 |
| **D6** ★ | 74194 可控右移/左移环形计数器 | 指5-17 | $S_1=A,\ S_0=\bar A$；$S_R=\bar A Q_3$、$S_L=AQ_0$ |
| **D7** ● | 两片 74194 模 7 环形（自启动） | ●9.7 | 全 0 检测 $Z$ → 并行置数 1000 0000 |
| **D8** ● | 74161 模 13（异步清零 / 同步送数） | ●9.12 | 清零 $\bar CR=\overline{Q_3Q_2Q_0}$；送数 $\bar LD=\overline{Q_3Q_2}$ |
| **D9** ★ | 74163 模 193（两片） | 真 2019–2020 六 | 193 质数 → 计到 192 同步清零，$192=1100\,0000$ |
| **D10** ★ | 74161 + 74151 序列 01100011 | 教例9.3；●9.29 | 模 8 计数 + MUX 地址 $Q_2Q_1Q_0$，$D$ 端按序列接 |
| **D11** ● | M 序列发生器（M=7）+ 全 0 校正 | 教例9.7；●9.33 | $n=3$，$F=Q_1\oplus Q_2+\bar Q_2\bar Q_1\bar Q_0$ |
| **D12** ● | 移位型序列 11110000 | ●9.31 | 4 级右移，$D_0=\bar Q_3+Q_0\bar Q_2$ |
| **D13** ● | 计数型序列 1111000100 | ●9.32 | 74160 模 10 + 74151，$\bar S=\bar Q_3$ |
| **D14** ● | 灯光控制（红黄绿 9 拍循环） | ●9.34 | 模 9 计数器 + 三个译码输出 |
| **D15** ◇ | 交通灯 ASM 控制器 | 教13.4、13.6（习题） | 4 状态 one-hot，$D_A=Q_A(\bar S+\overline{CNT})+Q_D\,CNT$ … |
| — | 74194 模 3 环 / 模 6 扭环 / 两片模 16 扭环 | ●9.6、9.8、9.9 | 扭环模 $2n$；$D_{SR}=\bar Q_{n-1}$ |
| — | 74161 序列 1100110101 | ●9.30 | 模 10 + 组合输出 $Z=\sum m(0,1,4,5,7,9)$ |
| — | 两片 74194 组成 8 位双向移位寄存器 | 指5-16 | 低位 $Q_3\to$ 高位 $S_R$，高位 $Q_0\to$ 低位 $S_L$ |
| — | 逐次逼近 ADC / 串并转换 / 跟踪比较 ADC | 教13.5、13.7、13.8 | ASM 控制器 + 数据通路（处理器）分开设计 |

### 0.5 E 可编程逻辑器件（ROM / PLA / PAL）

| 编号 | 题型 | 出处 | 套路一句话 |
|---|---|---|---|
| **E1** ★ | PLA 实现四位二进制→格雷码 | 真 2022–2023 四 | $G_3=B_3$，$G_i=B_{i+1}\oplus B_i$，展开成 7 个乘积项 |
| **E2** ★ | PLA 实现多输出（共用乘积项） | 指例6-3 | 先各自化简，再合并公共项，列数 = 不同乘积项个数 |
| **E3** ★ | PLA + D 触发器设计同步可逆计数器 | 指例6-4 | 状态表 → $D$、$Y$ 卡诺图 → 乘积项共享 |
| **E4** ★ | 余 3 码 → 8421 BCD（ROM 与 PLA/PAL） | 指例6-6 | ROM 全译码按最小项填；PLA 最简与或（注意 $B_2$ 别漏 $A_2A_1A_0$） |
| **E5** ★ | PROM / PLA 实现全加器 | 指6-3 | $S=\sum m(1,2,4,7)$、$C=\sum m(3,5,6,7)$，共享 $m_7$ |
| **E6** ★ | PLA 供电控制（3 设备 2 机组） | ●11.8 | 按总功率选最小机组组合 → 真值表 → 化简 |
| **E7** ★ | PLA + D 触发器 8421 BCD 计数器 | ●11.10 | 同教例8.10 的驱动方程，写成乘积项填阵列 |
| **E8** ★ | PAL16R8 实现 1111 序列检测器 | ●11.15 | 同教例8.8：$D_1=X(Q_1+Q_0)$、$D_0=X(\bar Q_1+Q_0)$、$Z=XQ_1Q_0$ |
| **E9** ★ | PAL16L8 实现逻辑函数（反极性输出） | 真 2019–2020 四(2) | 先求 $F$ 的「与或非」式，四个与项直接编程 |
| — | ROM 全减器 / 判别电路 / 函数 | ●11.1、11.2、11.7 | 列真值表 → 按地址写数据字 |
| — | PLA 实现 3-8 译码器（高有效） | ●11.5 | 8 个与项 = 8 个最小项，每个或门只接 1 项 |
| — | PAL16L8 全加全减 / 4-2 优先编码器 | ●11.12、11.13 | 输出反相 → 写 $\bar S,\overline{CO}$ 的与或式 |
| — | PAL16R8 余 3 码计数器 | ●11.16 | 4 个 D 触发器，未用态作无关项 |

---

## A 组合逻辑 · 门电路级

### A1 最少与非门实现（指导例 2-3）○

**题干**　用最少的与非门实现逻辑函数
$$
F(A,B,C,D)=\sum m(4,5,6,7,8,9,10,11,12,13,14)
$$
分三种情况讨论：(1) 输入既有原变量又有反变量；(2) 输入只有原变量；(3) 仍只有原变量，但允许利用冗余项进一步减少门数。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　卡诺图化简得最简与或式，再两次求反化为与非-与非式。
$$
F=\sum m(4,5,6,7,8,9,10,11,12,13,14)=A\bar B+\bar AB+B\bar C+A\bar D
$$
（$A\bar B$ 覆盖 8–11，$\bar AB$ 覆盖 4–7，$B\bar C$ 补 12、13，$A\bar D$ 补 12、14，四项均为本质项）

**(1) 原变量、反变量均可用**
$$
F=\overline{\overline{A\bar B}\cdot\overline{\bar AB}\cdot\overline{B\bar C}\cdot\overline{A\bar D}}
$$
4 个 2 输入与非门 + 1 个 4 输入与非门，**共 5 个与非门**。

**(2) 只有原变量**
需 $\bar A,\bar B,\bar C,\bar D$，各用 1 个与非门并接作反相器（$\overline{BB}=\bar B$，余同）：
$$
F=\overline{\overline{A\cdot\overline{BB}}\cdot\overline{\overline{AA}\cdot B}\cdot\overline{B\cdot\overline{CC}}\cdot\overline{A\cdot\overline{DD}}}
$$
4 个反相用与非门 + (1) 中 5 个，**共 9 个与非门**。

**(3) 只有原变量，允许加冗余项**
加冗余项 $A\bar C$、$B\bar D$，再并项：
$$
F=A\bar B+\bar AB+B\bar C+A\bar D+A\bar C+B\bar D=A(\bar B+\bar C+\bar D)+B(\bar A+\bar C+\bar D)=A\cdot\overline{ABCD}+B\cdot\overline{ABCD}
$$
$$
F=\overline{\overline{A\cdot\overline{ABCD}}\cdot\overline{B\cdot\overline{ABCD}}}
$$
1 个 4 输入与非门产生 $\overline{ABCD}$，2 个 2 输入与非门各与 $A$、$B$ 相与非，末级 1 个 2 输入与非门，**共 4 个与非门**。

![图 figA1](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/b5b6aa8abd51d780552c6f1e70e26830.svg)

</details>

### A2 带两个控制信号的多功能电路（指导例 2-4）○

**题干**　设计一个组合逻辑电路，有两个控制信号 $C_1,C_2$，要求：$C_2C_1=00$ 时 $F=A\oplus B$；$=01$ 时 $F=\overline{AB}$；$=10$ 时 $F=\overline{A+B}$；$=11$ 时 $F=AB$。器件不限。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　把控制码 $C_2C_1$ 与 $A,B$ 一并作输入，按 $C_2C_1AB$ 列真值表，再按最小项化简。

| $C_2C_1$ | 要求 | $F=1$ 的最小项 |
|---|---|---|
| 00 | $A\oplus B$ | $m_1,m_2$ |
| 01 | $\overline{AB}$ | $m_4,m_5,m_6$ |
| 10 | $\overline{A+B}$ | $m_8$ |
| 11 | $AB$ | $m_{15}$ |

$$
F=\sum m(1,2,4,5,6,8,15)
$$
卡诺图化简（五项均为本质项）：
$$
F=\bar C_2C_1\bar A+\bar C_2\bar AB+\bar C_2A\bar B+C_2\bar C_1\bar A\bar B+C_2C_1AB
$$
器件不限，取与-或结构：5 个与门（2 输入）+ 1 个 5 输入或门，反变量由非门提供。

</details>

### A3 产品质量检验器（指导例 2-5）○

**题干**　某产品有 $A,B,C,D$ 四项指标，$A$ 为主指标。当包含 $A$ 在内的三项指标合格时产品为正品，否则为废品（1 表示合格，$Y=1$ 表示正品）。用与非门设计该检验器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　正品 = $A$ 合格且 $B,C,D$ 中至少两个合格，$Y=1$ 的最小项为 $m_{11},m_{13},m_{14},m_{15}$。
$$
Y=\sum m(11,13,14,15)
$$
卡诺图化简：$ABD$ 覆盖 $m_{13},m_{15}$，$ACD$ 覆盖 $m_{11},m_{15}$，$ABC$ 覆盖 $m_{14},m_{15}$，三项均本质：
$$
Y=ABD+ACD+ABC
$$
两次求反：
$$
Y=\overline{\overline{ABD}\cdot\overline{ACD}\cdot\overline{ABC}}
$$
3 个 3 输入与非门 + 1 个 3 输入与非门，**共 4 个与非门**；输入全为原变量，不需反相器。

![图 figA3](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/f02f18e1507dc337ef7749c3617a43e3.svg)

</details>

### A4 两台发电机供电控制（指导例 2-6）○

**题干**　四台设备每台 10 kW，由 $F_1$（10 kW）、$F_2$（20 kW）两台发电机供电；四台不能同时工作，且至少有一台工作。设计供电控制电路以节电（$F_1=1$ 表示 $F_1$ 供电）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　设 $A,B,C,D$ 为四台设备（1 = 工作）；$0000$、$1111$ 为不允许状态，作任意项。真值表要点：1 台工作（10 kW）→ $F_1F_2=10$；2 台（20 kW）→ $01$；3 台（30 kW）→ $11$。

| 工作台数 | 总功率 | $F_1F_2$ |
|---|---|---|
| 1 | 10 kW | 10 |
| 2 | 20 kW | 01 |
| 3 | 30 kW | 11 |

**$F_1$（1 台或 3 台工作，即输入中 1 的个数为奇数）**
$$
F_1=\sum m(1,2,4,7,8,11,13,14)+d(0,15)
$$
$$
F_1=\bar A\bar C\bar D+\bar A\bar B\bar C+\bar B\bar C\bar D+\bar A\bar B\bar D+ABC+ABD+BCD+ACD=A\oplus B\oplus C\oplus D
$$
前四项覆盖 $m_0,m_1,m_2,m_4,m_8$（$m_0$ 为任意项，被反复借用），后四项覆盖 $m_7,m_{11},m_{13},m_{14},m_{15}$；等价写法为三个异或门：$F_1=(A\oplus B)\oplus(C\oplus D)$。

**$F_2$（2 台或 3 台工作）**
$$
F_2=\sum m(3,5,6,7,9,10,11,12,13,14)=AB+AC+AD+BC+BD+CD
$$
$$
F_2=\overline{\overline{AB}\cdot\overline{AC}\cdot\overline{AD}\cdot\overline{BC}\cdot\overline{BD}\cdot\overline{CD}}
$$
6 个 2 输入与非门 + 1 个 6 输入与非门，**共 7 个与非门**。

</details>

### A5 竞争冒险的判断与消除（指导例 2-7）○

**题干**　图 2-11 电路中 $Y=ABC+\bar B+\bar C$（$A,B,C$ 进 3 输入与门；$B,C$ 各经非门后进或门）。判断是否存在竞争冒险；若存在，如何消除？

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　静态 0 型冒险源于表达式中同一变量以原、反两种形式出现，即含 $X+\bar X$ 结构。
$$
Y=ABC+\bar B+\bar C
$$
$A=C=1$ 时 $Y=B+\bar B$；$A=B=1$ 时 $Y=C+\bar C$，故存在 **0 型冒险**（$A=1$ 时 $B$ 或 $C$ 单独变化，输出可能出现负窄脉冲）。
消除（增加冗余项，即取共识项：$ABC$ 与 $\bar B$ 的共识项为 $AC$，$ABC$ 与 $\bar C$ 的共识项为 $AB$）：
$$
Y=ABC+\bar B+\bar C+AC+AB
$$
验证：$A=C=1$ 时 $AC=1$ 使 $Y\equiv1$；$A=B=1$ 时 $AB=1$ 使 $Y\equiv1$，冒险消除。
一般规则：两乘积项相切（如 $ABC$ 与 $\bar B$）时加共识项（$AC$），即可消除 0 型冒险。

![图 figA5](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4cb7d577119d19bc33056b778ec4920c.svg)

</details>

### A6 用或非门实现四变量奇校验（指导 2-7）○

**题干**　用或非门设计组合电路，真值表为：输入 $ABCD$ 中 1 的个数为奇数时 $Z=1$，为偶数时 $Z=0$。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　四变量奇校验：$Z=1$ 的最小项为 1 的个数是奇数的 8 个组合；用或非门逐个产生最小项，再用或门汇总。
$$
Z=\sum m(1,2,4,7,8,11,13,14)=\prod M(0,3,5,6,9,10,12,15)
$$
或非门产生最小项（最小项中取 0 的变量送原变量，取 1 的变量送反变量）：$m_i=\overline{\bar x+\bar y+\bar z+\bar w}$，如
$$
m_1=\overline{A+B+C+\bar D},\quad m_7=\overline{A+\bar B+\bar C+\bar D},\quad m_{14}=\overline{\bar A+\bar B+\bar C+D}
$$
$$
Z=m_1+m_2+m_4+m_7+m_8+m_{11}+m_{13}+m_{14}
$$
需 8 个 4 输入或非门 + 1 个 8 输入或门 + 4 个反相器（产生 $\bar A,\bar B,\bar C,\bar D$）。
合计 8 个 4 输入或非门、1 个 8 输入或门、4 个反相器；$Z=0$ 一侧即 $\prod M(0,3,5,6,9,10,12,15)$，与 $\sum m$ 互补，可作校验。

</details>

### A7 由波形图设计组合电路（指导 2-9）○

**题干**　用与非门设计组合逻辑电路，输入 $A,B,C,D$ 与输出 $F$ 的波形如图。由波形读得 $F=1$ 的输入组合为 0000、0001、0010、0101、0111、1000、1001、1010。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　由波形读得 $F=1$ 的输入组合，写最小项表达式，卡诺图化简后两次求反。
$$
F=\sum m(0,1,2,5,7,8,9,10)
$$
其余 8 种组合（$m_3,m_4,m_6,m_{11},m_{12},m_{13},m_{14},m_{15}$）$F=0$，波形已给出全部 16 种组合，无任意项。
卡诺图化简（$\bar B\bar C$ 覆盖 0,1,8,9；$\bar B\bar D$ 覆盖 0,2,8,10；$\bar ABD$ 覆盖 5,7）：
$$
F=\bar B\bar C+\bar B\bar D+\bar ABD
$$
$$
F=\overline{\overline{\bar B\bar C}\cdot\overline{\bar B\bar D}\cdot\overline{\bar ABD}}
$$
4 个反相用与非门（产生 $\bar A,\bar B,\bar C,\bar D$）+ 2 个 2 输入与非门 + 1 个 3 输入与非门 + 末级 1 个 3 输入与非门，**共 8 个与非门**。

![图 figA7](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/1aab5b01f2f6fb07f741708aa0a72809.svg)

</details>

### A8 最少与非门 + 冒险分析 + 加冗余项（指导 2-14）○

**题干**　用最少数目的与非门实现下列函数，分析电路在什么情况下存在竞争冒险，并用增加冗余项的方法消除。
(1) $F_1(A,B,C)=\sum m(0,1,5,7)$；(2) $F_2(A,B,C,D)=\sum m(4,6,8,9,12,14)$；(3) $F_3(A,B,C,D)=\sum m(0,1,3,4,5,11)$；(4) $F_4=\sum m(0,1,2,6,9,10)$；(5) $F_5=\sum m(0,2,6,7,8,10,12,13)$；(6) $F_6=\prod M(1,2,9,10,12,13,14,15)$；(7) $F_7=\prod M(0,1,5,8,10,13,14,15)$。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　最简与或式 → 两次求反得与非-与非式；两乘积项相切（仅一个变量一原一反）时该变量变化产生 0 型冒险，加共识项消除。门数按只给原变量计（反相器用与非门并接）。

| 小题 | 最简与或式 | 冒险条件 | 冗余项 | 门数 |
|---|---|---|---|---|
| (1) | $\bar A\bar B+AC$ | $B=0,C=1$ | $\bar BC$ | 共 5 个 |
| (2) | $B\bar D+A\bar B\bar C$ | $A=1,C=0,D=0$ | $A\bar C\bar D$ | 共 6 个 |
| (3) | $\bar A\bar C+\bar BCD$ | $A=0,B=0,D=1$ | $\bar A\bar B D$ | 共 6 个 |
| (4) | $\bar A\bar B\bar C+\bar B\bar CD+\bar AC\bar D+\bar BC\bar D$ | $A=0,B=0,D=0$ | $\bar A\bar B\bar D$ | 共 9 个 |
| (5) | $\bar B\bar D+\bar ABC+AB\bar C$ | $A=1,C=0,D=0$；$A=0,C=1,D=0$ | $A\bar C\bar D$、$\bar AC\bar D$ | 共 8 个 |
| (6) | $\bar AB+\bar B\bar C\bar D+\bar BCD$ | $A=0,C=0,D=0$；$A=0,C=1,D=1$ | $\bar A\bar C\bar D$、$\bar ACD$ | 共 8 个 |
| (7) | $\bar AC+A\bar BD+B\bar C\bar D$ | $A=0,B=1,D=0$；$B=0,C=1,D=1$ | $\bar AB\bar D$、$\bar BCD$ | 共 8 个 |

(6)(7) 由 $\prod M$ 取反得 $\sum m$ 后化简：(6) $\prod M(1,2,9,10,12,13,14,15)$，(7) $\prod M(0,1,5,8,10,13,14,15)$。改进式（原各项再并冗余项，写与非-与非式）：
(1) $F_1=\overline{\overline{\bar A\bar B}\cdot\overline{AC}\cdot\overline{\bar BC}}$；(2) $F_2=\overline{\overline{B\bar D}\cdot\overline{A\bar B\bar C}\cdot\overline{A\bar C\bar D}}$；(3) $F_3=\overline{\overline{\bar A\bar C}\cdot\overline{\bar BCD}\cdot\overline{\bar A\bar BD}}$；
(4) $F_4=\overline{\overline{\bar A\bar B\bar C}\cdot\overline{\bar B\bar CD}\cdot\overline{\bar AC\bar D}\cdot\overline{\bar BC\bar D}\cdot\overline{\bar A\bar B\bar D}}$；
(5) $F_5=\overline{\overline{\bar B\bar D}\cdot\overline{\bar ABC}\cdot\overline{AB\bar C}\cdot\overline{A\bar C\bar D}\cdot\overline{\bar AC\bar D}}$；(6) $F_6=\overline{\overline{\bar AB}\cdot\overline{\bar B\bar C\bar D}\cdot\overline{\bar BCD}\cdot\overline{\bar A\bar C\bar D}\cdot\overline{\bar ACD}}$；
(7) $F_7=\overline{\overline{\bar AC}\cdot\overline{A\bar BD}\cdot\overline{B\bar C\bar D}\cdot\overline{\bar AB\bar D}\cdot\overline{\bar BCD}}$。

</details>

---

## B 组合逻辑 · MSI 器件

### B1 电话优先编码控制电路（指导例 3-1）○

**题干**　电话室有三种电话，优先级由高到低为火警、急救、工作，编码依次为 00、01、10。设计电话编码控制电路（$A,B,C$ 分别代表火警、急救、工作，铃响为 1）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：$A,B,C$ 分别代表火警、急救、工作电话（1 为铃响），优先级 $A>B>C$，高优先级屏蔽低优先级；编码 $A\to00$、$B\to01$、$C\to10$。

| $A$ | $B$ | $C$ | $Y_1$ | $Y_2$ |
|---|---|---|---|---|
| 1 | × | × | 0 | 0 |
| 0 | 1 | × | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 |

由真值表（$A=1$ 行 $B,C$ 为任意项）化简得
$$
Y_1=\bar A\bar B C,\qquad Y_2=\bar A B
$$
实现：2 个非门（得 $\bar A,\bar B$）+ 1 个 3 输入与门（$\bar A\bar B C$）+ 1 个 2 输入与门（$\bar AB$），共 4 个门。
结论：$Y_1Y_2$ 即当前优先级最高的电话编码，无铃响时为 $00$。

</details>

### B2 三线排队电路（指导例 3-2，74138）○

**题干**　用 3 线—8 线译码器 74138 设计三线排队电路：输入 $A,B,C$ 经排队后由 $F_A,F_B,F_C$ 输出，同一时刻只允许一个信号通过；同时有两个及以上信号时按 $A>B>C$ 优先。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：排队即按 $A>B>C$ 只保留优先级最高者，各输出均为最小项之和，用 74138 的低有效输出 $\bar Y_i=\overline{m_i}$ 进与非门还原。
$$
F_A=\sum m(4,5,6,7),\qquad F_B=\sum m(2,3),\qquad F_C=m(1)
$$

| $A$ | $B$ | $C$ | $F_A$ | $F_B$ | $F_C$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

74138 接法：$A\to A_2$（权 4）、$B\to A_1$（权 2）、$C\to A_0$（权 1）；$S_1=1$，$\bar S_2=\bar S_3=0$。
$$
F_C=\overline{\bar Y_1},\qquad F_B=\overline{\bar Y_2\,\bar Y_3},\qquad F_A=\overline{\bar Y_4\,\bar Y_5\,\bar Y_6\,\bar Y_7}
$$
结论：$\bar Y_1$ 经 1 个非门得 $F_C$；$\bar Y_2,\bar Y_3$ 进 2 输入与非门得 $F_B$；$\bar Y_4\sim\bar Y_7$ 进 4 输入与非门得 $F_A$；$\bar Y_0$ 不用。

![图 figB2](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/15eab98fdcb3702999e73fb8c895e9aa.svg)

</details>

### B3 用一片 74138 和与非门实现函数（指导例 3-3）○

**题干**　用一个 74138 与适当的与非门实现 $F=\bar AB+\bar BC+\bar CA$。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：把 $F$ 展开成最小项之和，再用 74138 的 $\bar Y_i$ 经与非门实现。
$$
F=\bar AB+\bar BC+\bar CA=\bar AB(C+\bar C)+(A+\bar A)\bar BC+A(B+\bar B)\bar C
$$
$$
=\bar AB\bar C+\bar ABC+\bar A\bar BC+A\bar BC+AB\bar C+ABC=\sum m(1,2,3,4,5,6)
$$
接法：$A\to A_2$，$B\to A_1$，$C\to A_0$；$S_1=1$，$\bar S_2=\bar S_3=0$；$\bar Y_1\sim\bar Y_6$ 接 1 个 6 输入与非门。
$$
F=\overline{\bar Y_1\,\bar Y_2\,\bar Y_3\,\bar Y_4\,\bar Y_5\,\bar Y_6}
$$
结论：$\bar Y_0,\bar Y_7$ 不用，1 片 74138 + 1 个 6 输入与非门即可实现。

![图 figB3](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/d4114162e2f535846965f8a614e0282c.svg)

</details>

### B4 用 74138 和与非门实现 8 个三变量函数（指导 3-4）○

**题干**　用 74138 和与非门实现：
(1) $F_1=AB+C$；(2) $F_2=A\bar B+B\bar C+C\bar A$；(3) $F_3=(\bar A+\bar B)C$；(4) $F_4=(\bar A+B)(\bar B+\bar C)$；
(5) $F_5=\sum m(0,3,5,6)$；(6) $F_6=\sum m(1,2,5,7)$；(7) $F_7=\prod M(0,1,4,5)$；(8) $F_8=\prod M(0,2,3,5,6)$。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

公共接法：$A\to A_2$，$B\to A_1$，$C\to A_0$；$S_1=1$，$\bar S_2=\bar S_3=0$；把最小项编号对应的 $\bar Y_i$ 接入一个多输入与非门，$F=\overline{\prod \bar Y_i}$。

| 小题 | 化简 / 最小项 | 接入与非门的 $\bar Y_i$ | 输入数 |
|---|---|---|---|
| (1) $F_1=AB+C$ | $\sum m(1,3,5,6,7)$ | $\bar Y_1,\bar Y_3,\bar Y_5,\bar Y_6,\bar Y_7$ | 5 |
| (2) $F_2=A\bar B+B\bar C+C\bar A$ | $\sum m(1,2,3,4,5,6)$ | $\bar Y_1\sim\bar Y_6$ | 6 |
| (3) $F_3=(\bar A+\bar B)C$ | $\sum m(1,3,5)$ | $\bar Y_1,\bar Y_3,\bar Y_5$ | 3 |
| (4) $F_4=(\bar A+B)(\bar B+\bar C)$ | $\sum m(0,1,2,6)$ | $\bar Y_0,\bar Y_1,\bar Y_2,\bar Y_6$ | 4 |
| (5) $F_5$ | $\sum m(0,3,5,6)$ | $\bar Y_0,\bar Y_3,\bar Y_5,\bar Y_6$ | 4 |
| (6) $F_6$ | $\sum m(1,2,5,7)$ | $\bar Y_1,\bar Y_2,\bar Y_5,\bar Y_7$ | 4 |
| (7) $F_7=\prod M(0,1,4,5)$ | $\sum m(2,3,6,7)$ | $\bar Y_2,\bar Y_3,\bar Y_6,\bar Y_7$ | 4 |
| (8) $F_8=\prod M(0,2,3,5,6)$ | $\sum m(1,4,7)$ | $\bar Y_1,\bar Y_4,\bar Y_7$ | 3 |

结论：8 个函数各配 1 个与非门，共用 1 片 74138，接法除 $\bar Y_i$ 编号外完全相同。

</details>

### B5 用两片 74138 实现 6 个四变量函数（指导 3-5）○

**题干**　用两个 74138 和与非门实现：
(1) $F_1=A\bar B+B\bar C+C\bar D+D\bar A$；(2) $F_2=AC+\bar BC\bar D+\bar AB\bar CD$；(3) $F_3=\bar A(B+D)+\overline{C+BD}$；
(4) $F_4=\sum m(0,1,4,6,10,11,12,14)$；(5) $F_5=\sum m(2,4,7,8,9,11,13,15)$；(6) $F_6=\prod M(1,3,5,6,8,10,12,13,15)$。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

扩展依据：两片 74138 共 16 个低有效输出，高位 $A$ 作片选，低位 $B,C,D$ 作公共地址；两片 $A_2A_1A_0$ 都接 $B,C,D$（$B\to A_2$，$C\to A_1$，$D\to A_0$），两片 $S_1=1$。上片（输出 $\bar Y_0\sim\bar Y_7$）的 $\bar S_2,\bar S_3$ 并接 $A$，$A=0$ 时选中；下片（输出 $\bar Y_8\sim\bar Y_{15}$）的 $\bar S_2,\bar S_3$ 并接 $\bar A$（由 1 个与非门两输入并接 $A$ 产生），$A=1$ 时选中。所选 $\bar Y_i$ 全部接入 1 个多输入与非门。

| 小题 | 最小项 | 上片（$A=0$） | 下片（$A=1$） |
|---|---|---|---|
| (1) $F_1=A\bar B+B\bar C+C\bar D+D\bar A$ | $\sum m(1\sim14)$ | $\bar Y_1\sim\bar Y_7$ | $\bar Y_8\sim\bar Y_{14}$ |
| (2) $F_2=AC+\bar BC\bar D+\bar AB\bar CD$ | $\sum m(2,5,10,11,14,15)$ | $\bar Y_2,\bar Y_5$ | $\bar Y_{10},\bar Y_{11},\bar Y_{14},\bar Y_{15}$ |
| (3) $F_3=\bar A(B+D)+\overline{C+BD}$ | $\sum m(0,1,3,4,5,6,7,8,9,12)$ | $\bar Y_0,\bar Y_1,\bar Y_3\sim\bar Y_7$ | $\bar Y_8,\bar Y_9,\bar Y_{12}$ |
| (4) $F_4$ | $\sum m(0,1,4,6,10,11,12,14)$ | $\bar Y_0,\bar Y_1,\bar Y_4,\bar Y_6$ | $\bar Y_{10},\bar Y_{11},\bar Y_{12},\bar Y_{14}$ |
| (5) $F_5$ | $\sum m(2,4,7,8,9,11,13,15)$ | $\bar Y_2,\bar Y_4,\bar Y_7$ | $\bar Y_8,\bar Y_9,\bar Y_{11},\bar Y_{13},\bar Y_{15}$ |
| (6) $F_6=\prod M(1,3,5,6,8,10,12,13,15)$ | $\sum m(0,2,4,7,9,11,14)$ | $\bar Y_0,\bar Y_2,\bar Y_4,\bar Y_7$ | $\bar Y_9,\bar Y_{11},\bar Y_{14}$ |

结论：(1) 不接 $\bar Y_0,\bar Y_{15}$，14 根入与非门；(2)(4)(5) 各 6 根；(3) 10 根；(6) 7 根。每片各 1 个与非门，另加 1 个反相用与非门产生 $\bar A$。

</details>

### B6 用 74283 实现四位二进制码→8421 BCD 码（指导例 3-4）○

**题干**　试用 74283 加法器实现四位二进制码到 8421 BCD 码的转换，必要时附加少量门电路。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：$N<10$ 时二进制码即 8421 BCD 码；$N\ge10$ 时需加 $6$ 并产生十位进位 $D_{10}$。由 $B_3B_2B_1B_0=1010\sim1111$ 六格卡诺图得判据
$$
Y=B_3B_2+B_3B_1=B_3(B_2+B_1)
$$
接法：74283 的 $A$ 组 $A_0=B_1,\ A_1=B_2,\ A_2=B_3,\ A_3=0$，即 $A=0B_3B_2B_1=\lfloor N/2\rfloor$；$B$ 组 $B_0=B_1=Y,\ B_2=B_3=0$，即 $B=3Y$；$C_0=0$。$D_1=B_0$ 不经加法器直通，$\Sigma_0\to D_2$，$\Sigma_1\to D_4$，$\Sigma_2\to D_8$，$\Sigma_3\to D_{10}$，$C_4$ 不用。总效果 $D=2\Sigma+B_0=N+6Y$：$N<10$ 输出 $N$，$N\ge10$ 输出 $N+6$（低 4 位为 $N-10$，$D_{10}=1$）。

| $N$ | $B_3B_2B_1B_0$ | $Y$ | $\Sigma=\lfloor N/2\rfloor+3$ | $D_{10}D_8D_4D_2D_1$ |
|---|---|---|---|---|
| 10 | 1010 | 1 | $5+3=8=1000$ | 10000 |
| 11 | 1011 | 1 | $5+3=8=1000$ | 10001 |
| 12 | 1100 | 1 | $6+3=9=1001$ | 10010 |
| 13 | 1101 | 1 | $6+3=9=1001$ | 10011 |
| 14 | 1110 | 1 | $7+3=10=1010$ | 10100 |
| 15 | 1111 | 1 | $7+3=10=1010$ | 10101 |

结论：1 片 74283 + 1 个或门 + 1 个与门（产生 $Y=B_3(B_2+B_1)$）即完成四位二进制→8421 BCD 转换；$0\sim9$ 时 $Y=0$，$\Sigma=N$，输出直接等于输入。

![图 figB6](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/abf92cbecdea63c5d09cf9a96ea3c43a.svg)

</details>

### B7 用 74283 设计四位二进制减法电路（指导 3-10）○

**题干**　用四位加法器 74283（原题印作 74238，系笔误）和门电路设计一个四位二进制减法电路。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：补码减法 $Z=Y-X=Y+\bar X+1$，用 74283 完成 4 位加法，$\bar X$ 由异或门取反得到。
接法（$A$ 组）：$Y_3\sim Y_0\to A_3\sim A_0$。
接法（$B$ 组）：4 个异或门各以 $X_i$ 与 $1$ 为输入（接成反相器），输出 $\bar X_i\to B_i$；$C_0=1$。
输出：和 $\Sigma_3\sim\Sigma_0\to Z_3\sim Z_0$，进位 $C_4\to Z_4$。
$$
Z_3Z_2Z_1Z_0=S_3S_2S_1S_0,\qquad Z_4=C_4
$$
结论：$C_4=1$ 表示 $Y\ge X$（差为正、无借位）；$C_4=0$ 表示 $Y<X$（结果为补码、有借位）。
验证：$Y=6=0110$，$X=3=0011$，$\bar X=1100$，$0110+1100+1=1\,0011$，得 $Z_4Z_3Z_2Z_1Z_0=10011$，即 $+3$；又 $Y=3,X=6$ 时 $0011+1001+1=0\,1101$，$Z=01101$，即 $-3$ 的补码。

</details>

### B8 用两个 7485 判断三数关系（指导例 3-5）○

**题干**　用两个四位数值比较器 7485 组成三个四位二进制数 $A,B,C$ 的判断电路，分别给出「三数相等」「A 最大」「A 最小」的输出信号，可加必要门电路。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：7485 为四位数值比较器，输出 $A<B$、$A=B$、$A>B$ 高有效；级联输入 $P<Q,P=Q,P>Q$ 接 $0,1,0$ 时，输出只由本片两数决定，不继承下级结果。
接法：第 1 片比较 $A$ 与 $B$，第 2 片比较 $A$ 与 $C$；两片级联输入均接 $0,1,0$。
第 1 片输出记为 $(A<B,\ A=B,\ A>B)$，第 2 片输出记为 $(A<C,\ A=C,\ A>C)$。
用三个 2 输入与门合并两片结果：
$$
Y_{\min}=(A<B)(A<C),\qquad Y_{=}=(A=B)(A=C),\qquad Y_{\max}=(A>B)(A>C)
$$
结论：$Y_{=}=1\iff A=B=C$；$Y_{\max}=1\iff A$ 最大；$Y_{\min}=1\iff A$ 最小。
三个输出两两互斥；当 $B<A<C$ 或 $C<A<B$（$A$ 居中）时三者全为 0。

![图 figB8](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/18fe0565d518dfb800fab6f069de4878.svg)

</details>

### B9 74151 实现多功能逻辑电路（指导例 3-7）○

**题干**　设计多功能组合电路：$M_1M_0=00$ 时 $F=\overline{A+B}$，$01$ 时 $F=\overline{AB}$，$10$ 时 $F=A\oplus B$，$11$ 时 $F=A\odot B$。用八选一数据选择器 74151 和门电路实现，规定 $A_2A_1A_0=M_1M_0A$。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：74151 有 $W=\sum_{i=0}^{7}D_i m_i(A_2A_1A_0)$（$\bar S=0$）；规定 $A_2A_1A_0=M_1M_0A$，把 $M_1,M_0,A$ 作地址，对 $B$ 降维。
四种功能：$M_1M_0=00:\ F=\overline{A+B}=\bar A\bar B$；$01:\ F=\overline{AB}=\bar A+\bar B$；$10:\ F=A\oplus B$；$11:\ F=A\odot B$。
真值表（变量序 $M_1M_0AB$）：$F=\sum m(0,4,5,6,9,10,12,15)$。
逐项降维（地址 $k=M_1M_0A$，代入 $A$ 后只留 $B$）：
- $k=000$：$F=\bar A\bar B=\bar B\Rightarrow D_0=\bar B$
- $k=001$：$F=\bar A\bar B=0\Rightarrow D_1=0$
- $k=010$：$F=\bar A+\bar B=1\Rightarrow D_2=1$
- $k=011$：$F=\bar A+\bar B=\bar B\Rightarrow D_3=\bar B$
- $k=100$：$F=A\oplus B=B\Rightarrow D_4=B$
- $k=101$：$F=A\oplus B=\bar B\Rightarrow D_5=\bar B$
- $k=110$：$F=A\odot B=\bar B\Rightarrow D_6=\bar B$
- $k=111$：$F=A\odot B=B\Rightarrow D_7=B$
  接法：$\bar S=0$，$A_2=M_1,\ A_1=M_0,\ A_0=A$，$D_0=D_3=D_5=D_6=\bar B$，$D_1=0$，$D_2=1$，$D_4=D_7=B$，输出 $W=F$。
  结论：一片 74151 加一个反相器（由 $B$ 得 $\bar B$）即可实现。

  ![图 figB9](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/49e7a070f849cb500668da0ae429ba58.svg)

</details>

### B10 用 74151 实现 8 个逻辑函数（指导 3-12）○

**题干**　用八选一数据选择器 74151 实现：
(1) $F_1=A\bar B+\bar AB$；(2) $F_2=\bar A\bar B+\bar B\bar C+\bar A\bar C$；(3) $F_3=A+\bar BC+\bar AB\bar C$；(4) $F_4=\bar A(B+C)+\overline{BC}$；
(5) $F_5=A\bar C+A\bar BD+\bar BCD$；(6) $F_6=\sum m(0,3,5,6)$；(7) $F_7=\sum m(1,3,6,7)$；(8) $F_8=\sum m(3,4,5,10,11,13)$。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：74151 输出 $W=\sum_{i=0}^{7}D_i m_i(A_2A_1A_0)$（$\bar S=0$），各题均取 $W=F_i$。
公共接法：(1) 为二变量函数，取 $A_2=0,\ A_1=A,\ A_0=B$（$D_4\sim D_7$ 不用）；其余七题取 $A_2=A,\ A_1=B,\ A_0=C$，即 $k=4A+2B+C$，四变量题对 $D$ 降维。

| 题 | $D_0$ | $D_1$ | $D_2$ | $D_3$ | $D_4$ | $D_5$ | $D_6$ | $D_7$ | 最小项依据 |
|---|---|---|---|---|---|---|---|---|---|
| (1) | 0 | 1 | 1 | 0 | — | — | — | — | $F_1=A\oplus B$（地址 $0AB$） |
| (2) | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | $\sum m(0,1,2,4)$（$A,B,C$ 至多一个 1） |
| (3) | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | $F_3=A+B\oplus C=\sum m(1,2,8\sim15)$ |
| (4) | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | $F_4=\bar B+\bar C$，仅 $m_3,m_7$ 为 0 |
| (5) | 0 | $D$ | 0 | 0 | 1 | $D$ | 1 | 0 | $\sum m(3,8,9,11,12,13)$（由原式展开） |
| (6) | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | $\sum m(0,3,5,6)$ |
| (7) | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 1 | $\sum m(1,3,6,7)$ |
| (8) | 0 | $D$ | 1 | 0 | 0 | 1 | $D$ | 0 | $\sum m(3,4,5,10,11,13)$ |

四变量题（5）（8）的降维规则：地址 $k$ 对应 $m_{2k}$（$D=0$）与 $m_{2k+1}$（$D=1$），两最小项都不在 $\sum m$ 中取 0，都在取 1，只含 $m_{2k+1}$ 取 $D$。
结论：八题均只需一片 74151，其中 (1)(2)(3)(4)(6)(7) 的 $D_i$ 接 0 或 1，仅 (5)(8) 需把变量 $D$ 直接接入相应 $D_i$。

</details>

### B11 用 74151 设计一位全加器（指导 3-13）○

**题干**　用八选一数据选择器 74151 设计实现一位全加器（输入 $A,B,C_I$，输出和 $F$、进位 $C_O$）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：一位全加器和 $F=\sum m(1,2,4,7)$、进位 $C_O=\sum m(3,5,6,7)$（变量序 $C_IAB$），一片 74151 只有 8 路数据，故和与进位各用一片。
公共接法：两片 $\bar S=0$，地址 $A_2=C_I,\ A_1=A,\ A_0=B$，即 $k=4C_I+2A+B$。

| 输出 | $D_0$ | $D_1$ | $D_2$ | $D_3$ | $D_4$ | $D_5$ | $D_6$ | $D_7$ |
|---|---|---|---|---|---|---|---|---|
| $F$（上片） | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| $C_O$（下片） | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 |

校验：$F$ 在 $C_IAB$ 含奇数个 1 时取 1，对应 $k=1,2,4,7$；$C_O$ 在含两个及以上 1 时取 1，对应 $k=3,5,6,7$。
结论：共 2 片 74151，两片输出 $W$ 即分别为 $F$ 与 $C_O$，无需外加门电路。

</details>

### B12 【真题】用 74151 实现逻辑函数（2022–2023 一 三）★

**题干**　试用一片八选一数据选择器 74151 实现逻辑函数 $F=\bar AB\bar D+\bar AB\bar C+\bar BD$，写出设计过程，画出电路逻辑图。（10 分）

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：一片 74151 有 3 位地址，四变量函数取 $A_2A_1A_0=ABC$，对 $D$ 降维，$D_i\in\{0,1,D,\bar D\}$，$\bar S=0$ 时 $W=F$。
原式 $F=\bar AB\bar D+\bar AB\bar C+\bar BD$，写成最小项 $F=\sum m(1,3,4,5,6,9,11)$（变量序 $ABCD$）。
逐项降维（地址 $ABC$，代入后只留 $D$）：
- $ABC=000$：$F=0+0+D=D\Rightarrow D_0=D$
- $ABC=001$：$F=0+0+D=D\Rightarrow D_1=D$
- $ABC=010$：$F=\bar D+1+0=1\Rightarrow D_2=1$
- $ABC=011$：$F=\bar D+0+0=\bar D\Rightarrow D_3=\bar D$
- $ABC=100$：$F=0+0+D=D\Rightarrow D_4=D$
- $ABC=101$：$F=0+0+D=D\Rightarrow D_5=D$
- $ABC=110$：$F=0+0+0=0\Rightarrow D_6=0$
- $ABC=111$：$F=0+0+0=0\Rightarrow D_7=0$
  降维卡诺图（行 $AB$、列 $C$，格内为对 $D$ 的函数）：

  | $AB\backslash C$ | 0 | 1 |
  |---|---|---|
  | 00 | $D$ | $D$ |
  | 01 | $1$ | $\bar D$ |
  | 11 | $0$ | $0$ |
  | 10 | $D$ | $D$ |

  接法：$\bar S=0$，$A_2=A,\ A_1=B,\ A_0=C$，$D_0=D_1=D_4=D_5=D$，$D_2=1$，$D_3=\bar D$，$D_6=D_7=0$，输出 $W=F$。
  结论：一片 74151 加一个反相器（由 $D$ 得 $\bar D$）即可实现。

  ![图 figB12](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/b13aeb8e51a537f2b79a7d3e19ee25ed.svg)

</details>

### B13 【真题】74153 电路分析 + 改用 74151 实现（2021–2022 一 四）★

**题干**　74153 双 4 选 1 数据选择器电路：地址 $A_1=B,A_0=C$；$1\bar E=A$、$2\bar E=\bar A$；$1D_0=0,1D_1=\bar D,1D_2=D,1D_3=1$；$2D_0=\bar D,2D_1=1,2D_2=\bar D,2D_3=1$；输出 $F=\bar A W_1+AW_2$。
(1) 分析电路，写出 $F$ 的最小项表达式；(2) 改用 74151 实现 $F$，写出设计过程并画逻辑图。（13 分）

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

(1) 依据：74153 输出 $W_i=\sum_{j=0}^{3}D_{ij}m_j$，$\bar E_i=0$ 时使能；$1\bar E=A$、$2\bar E=\bar A$，故 $A=0$ 时 $W_1$ 工作、$A=1$ 时 $W_2$ 工作，$F=\bar AW_1+AW_2$。
地址 $A_1=B,\ A_0=C$：
$$
W_1=\bar B\bar C\cdot0+\bar BC\bar D+B\bar C\cdot D+BC\cdot1=\bar BC\bar D+B\bar CD+BC
$$
$$
W_2=\bar B\bar C\bar D+\bar BC\cdot1+B\bar C\bar D+BC\cdot1=\bar B\bar C\bar D+\bar BC+B\bar C\bar D+BC
$$
展开：$F=\bar A(\bar BC\bar D+B\bar CD+BC)+A(\bar B\bar C\bar D+\bar BC+B\bar C\bar D+BC)$
$$
F=\sum m(2,5,6,7,8,10,11,12,14,15)\quad(\text{变量序 }ABCD)
$$
(2) 依据：改用一片 74151，取 $A_2=A,\ A_1=C,\ A_0=D$，对 $B$ 降维，$\bar S=0$，$W=F$。
- $ACD=000$（$A=0$）：$W_1=0\Rightarrow D_0=0$
- $ACD=001$：$W_1=B\bar C D=B\Rightarrow D_1=B$
- $ACD=010$：$W_1=\bar BC\bar D+BC=\bar B+B=1\Rightarrow D_2=1$
- $ACD=011$：$W_1=BC=B\Rightarrow D_3=B$
- $ACD=100$（$A=1$）：$W_2=\bar B\bar C\bar D+B\bar C\bar D=1\Rightarrow D_4=1$
- $ACD=101$：$W_2=0\Rightarrow D_5=0$
- $ACD=110$：$W_2=\bar BC+BC=1\Rightarrow D_6=1$
- $ACD=111$：$W_2=\bar BC+BC=1\Rightarrow D_7=1$
  接法：$A_2=A,\ A_1=C,\ A_0=D$，$D_0=0,\ D_1=B,\ D_2=1,\ D_3=B,\ D_4=1,\ D_5=0,\ D_6=1,\ D_7=1$；与 $\sum m$ 核对一致。
  注：卷面图中 $D_0,D_1$ 标成 $D_0=B,D_1=0$ 与最小项不符，应为 $D_0=0,D_1=B$。

  ![图 figB13a](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/37df22c67e6bf105f89a9b3df2d25367.svg)

  ![图 figB13b](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/31b4e59b8b40bc91452352dbfb5ee8e5.svg)

</details>

### B14 【真题】74151 电路分析（2019–2020 二 四(1)）★

**题干**　74151 电路：地址 $A_2=A,A_1=B,A_0=C$，$\bar S=0$；$D_0=1,D_1=\bar D,D_2=0,D_3=\bar D,D_4=0,D_5=1,D_6=1,D_7=0$；输出 $Y=F$。写出 $F$ 的逻辑表达式（并改写成最简形式）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：74151 输出 $Y=\sum_{i=0}^{7}D_i m_i(A_2A_1A_0)$（$\bar S=0$），地址 $A_2A_1A_0=ABC$，输出 $Y=F$。
按地址逐项写出：
$$
F=\bar A\bar B\bar C\cdot1+\bar A\bar BC\cdot\bar D+\bar AB\bar C\cdot0+\bar ABC\cdot\bar D+A\bar B\bar C\cdot0+A\bar BC\cdot1+AB\bar C\cdot1+ABC\cdot0
$$
即 $F=\bar A\bar B\bar C+\bar A\bar BC\bar D+\bar ABC\bar D+A\bar BC+AB\bar C$。
最小项（变量序 $ABCD$）：$F=\sum m(0,1,2,6,10,11,12,13)$。
化简：$\bar A\bar BC\bar D+\bar ABC\bar D=\bar AC\bar D$，故最简与或式为 $F=\bar A\bar B\bar C+\bar AC\bar D+A\bar BC+AB\bar C$。
改写为与或非形式（供 E9 用）：
$$
F=\overline{\bar ACD+\bar AB\bar C+A\bar B\bar C+ABC}
$$
结论：$F=\sum m(0,1,2,6,10,11,12,13)$，最简与或式四项，等效与或非式含四个与项。

![图 figB14](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/e22ac7cd50c9651723e481e168735a0d.svg)

</details>


---

## C 时序逻辑 · 触发器级（同步）

### C0 触发器类型转换（指导例 4-4、4-10、4-11）○

**题干**　(1) 画出 JK 触发器转换成 AB 触发器的逻辑图（AB 触发器功能表：$AB=00$ 翻转、$01$ 置 1、$10$ 保持、$11$ 置 0），写出设计过程；(2) 将 RS 触发器分别转换为 D、JK、T 触发器；(3) 将 T 触发器分别转换为 RS、D、JK 触发器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　触发器转换：列目标功能表 → 写次态方程 → 与待用触发器特征方程对比，反解驱动输入。

**(1) JK→AB**　AB 触发器功能表：$AB=00$ 翻转、$01$ 置 1、$10$ 保持、$11$ 置 0，故
$$
Q^{n+1}=\bar A\bar B\bar Q+\bar AB+A\bar BQ=\bar A\bar Q+(\bar AB+A\bar B)Q
$$
与 $Q^{n+1}=J\bar Q+\bar KQ$ 比较得
$$
J=\bar A,\qquad K=\overline{\bar AB+A\bar B}=A\odot B
$$
即 $J$ 接 $\bar A$（非门 1），$K$ 接 $A\odot B$（同或门 1）。

**(2) RS→D/JK/T**　由 $Q^{n+1}=S+\bar RQ\ (SR=0)$：
$$
S=D,\ R=\bar D;\qquad S=J\bar Q,\ R=KQ;\qquad S=T\bar Q,\ R=TQ
$$

**(3) T→RS/JK/D**　由 $Q^{n+1}=T\bar Q+\bar TQ$：
$$
T=S\bar Q+RQ;\qquad T=J\bar Q+KQ;\qquad T=D\oplus Q
$$

**汇总**

| 转换 | 驱动式 | 附加门 |
|---|---|---|
| JK→AB | $J=\bar A,\ K=A\odot B$ | 非门 1 + 同或门 1 |
| RS→D | $S=D,\ R=\bar D$ | 非门 1 |
| RS→JK | $S=J\bar Q,\ R=KQ$ | 与门 2 |
| RS→T | $S=T\bar Q,\ R=TQ$ | 与门 2 |
| T→RS | $T=S\bar Q+RQ$ | 与门 2 + 或门 1 |
| T→JK | $T=J\bar Q+KQ$ | 与门 2 + 或门 1 |
| T→D | $T=D\oplus Q$ | 异或门 1 |

</details>

### C1 连续 3 个及以上 1 的串行检测器（指导例 4-7）○

**题干**　设计一个串行数据检测器，输入端 $X$，当连续输入三个 1（以及三个以上 1）时输出 $Y=1$，否则 $Y=0$。用下降沿 D 触发器和门电路实现，并检查自启动。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　原始状态图 → 等价合并 → 二进制编码 → 卡诺图 → 驱动/输出方程 → 无效态检验。

**(1) 状态设定与化简**　$S_0$：未收到 1；$S_1$：连续 1 个 1；$S_2$：连续 2 个 1；$S_3$：连续 ≥3 个 1。$S_2,S_3$ 在 $X=0$ 均回 $S_0$、$X=1$ 均留在本组且输出同为 1，等价合并为 $S_2$，得 3 个状态（Mealy 型）。

**(2) 编码状态表**（$S_0=00,\ S_1=01,\ S_2=11$，$10$ 未用；格内「次态 / $Y$」）

| $Q_1Q_0$ | $X=0$ | $X=1$ |
|---|---|---|
| 00 | 00 / 0 | 01 / 0 |
| 01 | 00 / 0 | 11 / 0 |
| 11 | 00 / 0 | 11 / 1 |

**(3) 驱动方程与输出方程**（D 触发器 $D_i=Q_i^{n+1}$，卡诺图化简）
$$
D_0=X,\qquad D_1=XQ_0,\qquad Y=XQ_1
$$

**(4) 无效态检验**　$10$：$X=0$ 时 $D_1D_0=00$，次态 $00$、$Y=0$；$X=1$ 时 $D_1D_0=01$，次态 $01$、$Y=1$。均进入主循环，**能自启动**。

**(5) 结论**　2 个下降沿 D 触发器共用 $CP$：$D_0=X$，$D_1=XQ_0$，$Y=XQ_1$。

</details>

### C2 按状态图用 JK 触发器设计（指导 4-17，模 7）○

**题干**　用上升沿触发的边沿 JK 触发器和与非门设计同步电路，状态图（状态变量顺序 $Q_2Q_1Q_0$）为
$$
000\to001\to010\to011\to100\to101\to110\to000
$$
（无输出标注，$111$ 未用）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　状态图 → 状态表 → JK 驱动表 → 6 张卡诺图 → 驱动方程 → 无效态检验。

**(1) 状态表与驱动表**（$CP_2=CP_1=CP_0=CP$ 同步，$111$ 为无关项）

| $Q_2Q_1Q_0$ | 次态 | $J_2$ | $K_2$ | $J_1$ | $K_1$ | $J_0$ | $K_0$ |
|---|---|---|---|---|---|---|---|
| 000 | 001 | 0 | × | 0 | × | 1 | × |
| 001 | 010 | 0 | × | 1 | × | × | 1 |
| 010 | 011 | 0 | × | × | 0 | 1 | × |
| 011 | 100 | 1 | × | × | 1 | × | 1 |
| 100 | 101 | × | 0 | 0 | × | 1 | × |
| 101 | 110 | × | 0 | 1 | × | × | 1 |
| 110 | 000 | × | 1 | × | 1 | 0 | × |

**(2) 驱动方程**（卡诺图化简，$111$ 作无关项）
$$
J_2=Q_1Q_0,\ K_2=Q_1;\qquad J_1=Q_0,\ K_1=Q_0+Q_2;\qquad J_0=\overline{Q_1Q_2},\ K_0=1
$$

**(3) 状态方程**（代入 $Q^{n+1}=J\bar Q+\bar KQ$，无外部输出）
$$
Q_2^{n+1}=Q_1Q_0\bar Q_2+\bar Q_1Q_2
$$
$$
Q_1^{n+1}=Q_0\bar Q_1+\bar Q_0\bar Q_2Q_1
$$
$$
Q_0^{n+1}=\overline{Q_1Q_2}\,\bar Q_0
$$

**(4) 无效态检验**　$111$：$J_2=K_2=1\to Q_2^{n+1}=0$，$J_1=K_1=1\to Q_1^{n+1}=0$，$J_0=0,K_0=1\to Q_0^{n+1}=0$，次态 $000$，进入主循环，**能自启动**。

**(5) 结论**　模 7 同步加法计数器；3 个上升沿 JK 触发器共用 $CP$，按上述 6 式接 $J,K$ 端，$\overline{Q_1Q_2}$ 用与非门实现。

![图 figC1](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/8f689f56e8a202ba908f25db0e01429f.svg)

![图 figC2](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/e339af448aa839d12e4fff6e95cd51a6.svg)

</details>

### C3 按波形图用 D 触发器设计（指导 4-18）○

**题干**　用下降沿触发的边沿 D 触发器和与非门设计同步电路，其时序如图：$CP$ 下降沿翻转，初态 $Q_2Q_1Q_0=000$，逐拍状态循环为
$$
000\to001\to010\to011\to100\to111\to110\to101\to000
$$

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　在每个 $CP$ 下降沿采样一次，读出一个周期的状态序列 → 次态表 → $D_i=Q_i^{n+1}$ → 卡诺图。

**(1) 状态循环**（8 个状态全用，无无效态）
$$
000\to001\to010\to011\to100\to111\to110\to101\to000
$$

**(2) 次态表**

| $Q_2Q_1Q_0$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $Q_2^{n+1}$ | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| $Q_1^{n+1}$ | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| $Q_0^{n+1}$ | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |

**(3) 驱动方程**（D 触发器 $D_i=Q_i^{n+1}$，卡诺图化简）
$$
D_0=\bar Q_0,\qquad D_2=Q_2\bar Q_0+Q_1Q_0
$$
$$
D_1=\sum m(1,2,4,7)=\bar Q_2\bar Q_1Q_0+\bar Q_2Q_1\bar Q_0+Q_2\bar Q_1\bar Q_0+Q_2Q_1Q_0
$$
$D_1$ 四项两两不相邻，已最简；用与非-与非式实现：
$$
D_1=\overline{\overline{\bar Q_2\bar Q_1Q_0}\cdot\overline{\bar Q_2Q_1\bar Q_0}\cdot\overline{Q_2\bar Q_1\bar Q_0}\cdot\overline{Q_2Q_1Q_0}}
$$

**(4) 自启动**　3 位共 8 个状态全部在主循环内，无无效态，**天然自启动**。

**(5) 结论**　3 个下降沿 D 触发器共用 $CP$：$D_0=\bar Q_0$，$D_1$ 如上，$D_2=Q_2\bar Q_0+Q_1Q_0$。

![图 figC3](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/937a14c80160b1d7bc5e6fdc3706fb76.svg)

</details>

### C4 【真题】D 触发器设计可自启动同步模 5 加法计数器（2022–2023 一 五）★

**题干**　使用 D 触发器和适当的门电路设计一个可自启动的同步模 5 加法计数器，写出设计过程并画出逻辑图。（13 分）

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　模 5 计数器：5 个有效态 + 3 个无关项 → $D_i=Q_i^{n+1}$ → 卡诺图 → 输出 $Z$ → 无效态检验。

**(1) 状态表**（加法计数，$Z$ 为模 5 进位标志）

| $Q_2Q_1Q_0$ | 次态 | $Z$ |
|---|---|---|
| 000 | 001 | 0 |
| 001 | 010 | 0 |
| 010 | 011 | 0 |
| 011 | 100 | 0 |
| 100 | 000 | 1 |
| 101,110,111 | × | × |

**(2) 驱动与输出方程**（$101,110,111$ 作无关项）
$$
D_2=Q_1Q_0,\qquad D_1=Q_1\oplus Q_0,\qquad D_0=\bar Q_2\bar Q_0,\qquad Z=Q_2\bar Q_1\bar Q_0
$$

**(3) 无效态检验**（代入状态方程，$Z$ 同式）
$$
101\to010,\qquad 110\to010,\qquad 111\to100,\qquad Z(101)=Z(110)=Z(111)=0
$$
三个无效态经 1～2 拍均进入主循环，**能自启动**。

**(4) 结论**　3 个 D 触发器共用 $CP$，按上述 $D_2,D_1,D_0$ 接法，仅在 $100$ 时 $Z=1$。

![图 figC4](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/979c52cfe8f659a2c56a2cf4232ba70d.svg)

</details>

### C5 【真题】D 触发器设计计数型双序列信号发生器（2021–2022 一 三）★

**题干**　用 D 触发器与门电路设计计数型序列信号发生器，同时产生周期序列
$$
Y_1:110010001110,\qquad Y_2:101011001100
$$
写出状态转移表、状态转移方程和 $Y_1$、$Y_2$ 的输出方程，画出逻辑电路图。（15 分）

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　计数型序列发生器：4 位二进制计 0～11（模 12）→ 12 行状态表 → 卡诺图 → 状态方程与输出方程 → 无效态检验。

**(1) 状态表**（$Y_1:110010001110$，$Y_2:101011001100$，Moore 型）

| $Q_3Q_2Q_1Q_0$ | 次态 | $Y_1$ | $Y_2$ |
|---|---|---|---|
| 0000 | 0001 | 1 | 1 |
| 0001 | 0010 | 1 | 0 |
| 0010 | 0011 | 0 | 1 |
| 0011 | 0100 | 0 | 0 |
| 0100 | 0101 | 1 | 1 |
| 0101 | 0110 | 0 | 1 |
| 0110 | 0111 | 0 | 0 |
| 0111 | 1000 | 0 | 0 |
| 1000 | 1001 | 1 | 1 |
| 1001 | 1010 | 1 | 1 |
| 1010 | 1011 | 1 | 0 |
| 1011 | 0000 | 0 | 0 |
| 1100～1111 | × | × | × |

**(2) 状态方程**（$1100\sim1111$ 作无关项）
$$
Q_0^{n+1}=\bar Q_0,\qquad Q_1^{n+1}=Q_1\oplus Q_0
$$
$$
Q_2^{n+1}=Q_2\bar Q_1+\bar Q_3\bar Q_2Q_1Q_0+Q_2\bar Q_0,\qquad Q_3^{n+1}=Q_3\bar Q_1+Q_3\bar Q_0+Q_2Q_1Q_0
$$

**(3) 输出方程**　由表得 $Y_1=\sum m(0,1,4,8,9,10)$，$Y_2=\sum m(0,2,4,5,8,9)$（无关项 $12\sim15$），卡诺图化简：
$$
Y_1=\bar Q_2\bar Q_1+\bar Q_1\bar Q_0+Q_3\bar Q_0
$$
$$
Y_2=\bar Q_3\bar Q_2\bar Q_0+\bar Q_1(Q_2+Q_3)=\bar Q_3\bar Q_2\bar Q_0+Q_2\bar Q_1+Q_3\bar Q_1
$$

**(4) 无效态检验**　$1100\to1101\to1110\to1111\to1000$，均进入主循环，**能自启动**。

**(5) 结论**　4 个 D 触发器共用 $CP$，按上述 4 个状态方程接 $D_3\sim D_0$，两个输出端按 $Y_1,Y_2$ 方程接译码门。

![图 figC5](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/c583785b53cf13d86e16fcd26bfb6e94.svg)

</details>

### C6 【真题】D 触发器设计 101001 序列信号发生器（2019–2020 二 七）★

**题干**　用 D 触发器和少量门电路设计 101001 周期序列信号发生器，先输出高位，写出逻辑表达式、状态转移图、电路逻辑图。（10 分）

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　移位型序列发生器：3 个 D 触发器串接 $Q_0\to Q_1\to Q_2$，$D_0$ 为反馈，输出取末级 $Q_2$，周期 6 拍。

**(1) 状态表**（$Q_0Q_1Q_2$ 为现态，次态 $=D_0Q_0Q_1$）

| 现态 $Q_0Q_1Q_2$ | 次态 | $D_0$ |
|---|---|---|
| 101 | 010 | 0 |
| 010 | 001 | 0 |
| 001 | 100 | 1 |
| 100 | 110 | 1 |
| 110 | 011 | 0 |
| 011 | 101 | 1 |

**(2) 反馈方程**（卡诺图化简，$000,111$ 作无关项）
$$
D_0=\bar Q_0Q_2+\bar Q_1\bar Q_2
$$

**(3) 无效态检验**　$000$：$D_0=1$，次态 $100$；$111$：$D_0=0$，次态 $011$。均进入主循环，**能自启动**。

**(4) 输出**　$Y=Q_2$，循环中 $Q_2$ 依次为 $1,0,1,0,0,1$，即周期序列 $101001$（先出高位）。

**(5) 结论**　3 个 D 触发器共用 $CP$，$D_0=\bar Q_0Q_2+\bar Q_1\bar Q_2$，$Q_0\to Q_1\to Q_2$ 移位，输出 $Y=Q_2$。

![图 figC6](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/c36b48eb8e99e6f745b7fe327c8a027c.svg)

</details>

### C7 按状态图用 D 触发器设计（教材 8.51 = 原书 8.28）●

**题干**　设计同步时序逻辑电路，状态图如题 8.51 图所示（$000\to001\to010\to011\to100\to000$，Moore 输出仅 $100$ 时 $Z=1$）。

![题8.51 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/774eca2e374efe657d775755bfef65ad.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　Moore 型同步时序电路，3 个上升沿 D 触发器共用 $CP$，$D_i=Q_i^{n+1}$；未用态 $101,110,111$ 作无关项。

**(1) 状态表**（现态 $\to$ 次态 $/Z$）

| 现态 | 次态/$Z$ | 现态 | 次态/$Z$ |
|---|---|---|---|
| 000 | 001/0 | 100 | 000/1 |
| 001 | 010/0 | 101 | 010/0 |
| 010 | 011/0 | 110 | 010/0 |
| 011 | 100/0 | 111 | 100/0 |

**(2) 驱动方程**（卡诺图化简）
$$
D_2=Q_1Q_0,\qquad D_1=Q_1\oplus Q_0,\qquad D_0=\bar Q_2\bar Q_0
$$

**(3) 输出方程**
$$
Z=Q_2\bar Q_1\bar Q_0
$$

**(4) 自启动检查**　无效态 $101\to010$，$110\to010$，$111\to100$，均进入主循环 $000\to001\to010\to011\to100\to000$，故**能自启动**。

**(5) 结论**　3 个 D 触发器共用 $CP$，按上式接 $D_2D_1D_0$；$Z$ 仅在状态 $100$ 时为 1，构成 Moore 模 5 计数器。

![图 figC7](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/97ea7cd402714e1ccab8585e87e0590f.svg)

</details>

### C8 可控模计数器（教材 8.54 = 原书 8.31）●

**题干**　用 D 触发器设计可控模计数器：$X=1$ 时 $Q_2Q_1Q_0$ 状态转换为 $000\to011\to110\to000$；$X=0$ 时为 $000\to011\to100\to110\to000$。

![题8.54 图](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/6b38f3ec749e4538a513ebcc2fcb8066.svg)

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　3 个 D 触发器共用 $CP$，$D_i=Q_i^{n+1}$；按 $X$ 合并两个计数循环，未用态及无关组合作无关项。

**(1) 状态表**

| $X$ | $Q_2Q_1Q_0$ | 次态 | $X$ | $Q_2Q_1Q_0$ | 次态 |
|---|---|---|---|---|---|
| 0 | 000 | 011 | 1 | 000 | 011 |
| 0 | 011 | 100 | 1 | 011 | 110 |
| 0 | 100 | 110 | 1 | 110 | 000 |
| 0 | 110 | 000 | 1 | — | — |

**(2) 驱动方程**（无关项：$X=0$ 时 $001,010,101,111$；$X=1$ 时 $100,001,010,101,111$）
$$
D_2=\bar Q_2Q_1Q_0+\bar XQ_2\bar Q_1,\qquad D_1=\bar Q_1\bar Q_0+XQ_1Q_0,\qquad D_0=\bar Q_2\bar Q_1\bar Q_0
$$

**(3) 输出方程**　无独立输出端，状态 $Q_2Q_1Q_0$ 即输出；$X$ 控制模值。

**(4) 无效态与自启动**　$X=0$：$001\to000$，$010\to000$，$101\to100$，$111\to000$；$X=1$：$001,010,101\to000$，$111\to010\to000$。均入主循环，故**能自启动**。

**(5) 结论**　$X=1$ 时 $000\to011\to110\to000$（模 3）；$X=0$ 时 $000\to011\to100\to110\to000$（模 4）。

![图 figC8](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/f1c2e295c172404e2cc4565601fdf638.svg)

</details>

### C9 状态表 → D 触发器与 JK 触发器实现（教材 8.56 = 原书 8.33）●

**题干**　根据状态转移真值表，分别用 D 触发器和 JK 触发器设计电路（$A^nB^n$ 为现态，$X$ 为输入，格内为「次态 / 输出 $Z$」）：

| $A^nB^n$ | $X=0$ | $X=1$ |
|---|---|---|
| 00 | 11 / 0 | 00 / 1 |
| 01 | 00 / 0 | 01 / 0 |
| 10 | 01 / 1 | 11 / 0 |
| 11 | 00 / 1 | 00 / 1 |

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　2 个触发器 $A,B$，现态 $A^nB^n$、输入 $X$，表列次态 $A^{n+1}B^{n+1}/Z$；D 触发器 $D_A=A^{n+1},D_B=B^{n+1}$；JK 触发器按驱动表 $0\to0:0\times$、$0\to1:1\times$、$1\to0:\times1$、$1\to1:\times0$ 反解。

**(1) 两种实现对比**

| 项目 | D 触发器实现 | JK 触发器实现 |
|---|---|---|
| $A$ 驱动 | $D_A=\bar B(A\odot X)=\bar B(AX+\bar A\bar X)$ | $J_A=\bar X\bar A\bar B,\quad K_A=A(\bar X+B)$ |
| $B$ 驱动 | $D_B=\bar B(\bar X+A)+\bar ABX=\bar B\bar X+A\bar B+\bar ABX$ | $J_B=\bar B(\bar X+A),\quad K_B=B(\bar X+A)$ |
| 输出 | $Z=\bar XA+AB+X\bar A\bar B$ | $Z=\bar XA+AB+X\bar A\bar B$ |
| 无效态 | 无（4 态全用） | 无（4 态全用） |

**(2) 代入验证**（$AB=00,X=0$，表给次态 $11,Z=0$）
- D：$D_A=\bar0(0\odot0)=1$，$D_B=\bar0(1+0)+\bar0\cdot0\cdot1=1$ → 次态 $11$，$Z=0$，符合；
- JK：$J_A=\bar0\cdot\bar0\cdot\bar0=1,\ K_A=0$（$A:0\to1$）；$J_B=\bar0(1+0)=1,\ K_B=0$（$B:0\to1$）→ 次态 $11$，$Z=0$，符合。

  **(3) 代入验证**（$AB=10,X=1$，表给次态 $11,Z=0$）
- D：$D_A=\bar0(1\odot1)=1$，$D_B=\bar0(0+1)=1$ → 次态 $11$，$Z=0$，符合；
- JK：$A:1\to1$ 需 $J_A=0,K_A=0$，得 $J_A=\bar1\cdot\bar1\cdot\bar0=0$，$K_A=1(0+0)=0$；$B:0\to1$ 需 $J_B=1$，得 $J_B=\bar0(0+1)=1$ → 次态 $11$，$Z=0$，符合。

  **(4) 结论**　4 个状态 $00,01,10,11$ 全部使用，无无效态，不存在自启动问题；D 实现需 2 个 D 触发器，JK 实现需 2 个 JK 触发器，输出方程相同。

</details>

### C10 用 D 触发器设计十一进制计数器并检查自启动（教材 8.59 = 原书 8.36）●

**题干**　用 D 触发器和门电路设计一个十一进制计数器，并检查设计的电路能否自启动。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　4 个 D 触发器构成同步计数器，$D_i=Q_i^{n+1}$；$0000\sim1010$ 为 11 个有效态，用同步清零截断，取 $CLR=Q_3Q_1$（状态 $1010,1110$ 时为 1）。

**(1) 状态表**（$CLR=Q_3Q_1$，$CLR=1$ 时次态强制为 $0000$）

| 现态 | 次态 | 现态 | 次态 |
|---|---|---|---|
| 0000 | 0001 | 1000 | 1001 |
| 0001 | 0010 | 1001 | 1010 |
| 0010 | 0011 | 1010 | 0000 |
| 0011 | 0100 | 1011 | 0000 |
| 0100 | 0101 | 1100 | 1101 |
| 0101 | 0110 | 1101 | 1110 |
| 0110 | 0111 | 1110 | 0000 |
| 0111 | 1000 | 1111 | 0000 |

**(2) 驱动方程**（$CLR=Q_3Q_1$，$\overline{CLR}=\overline{Q_3Q_1}$ 由 1 个 2 输入与非门产生；亦可写成 $D_i=\overline{\overline{D_i^{(\text{二进制})}+CLR}}$）
$$
D_0=\bar Q_0\cdot\overline{CLR},\qquad D_1=(Q_1\oplus Q_0)\cdot\overline{CLR}
$$
$$
D_2=(Q_2\oplus Q_1Q_0)\cdot\overline{CLR},\qquad D_3=(Q_3\oplus Q_2Q_1Q_0)\cdot\overline{CLR}
$$

**(3) 输出方程**　无独立输出端，计数输出即状态 $Q_3Q_2Q_1Q_0$（模 11，状态 $0000\sim1010$）。

**(4) 无效态与自启动**　$1011\to0000$，$1100\to1101\to1110\to0000$，$1111\to0000$，全部进入主循环 $0000\to0001\to\cdots\to1010\to0000$，故**能自启动**；4 个 D 触发器共用 $CP$，构成同步十一进制计数器。

注：指导书/笔记若见 $D_2=Q_1Q_0$ 是笔误，应为 $Q_2\oplus Q_1Q_0$。

</details>

### C11 序列 0010110111 发生器（教材 8.63 = 原书 8.40）●

**题干**　用 D 触发器和门电路设计一个序列信号发生器，周期性输出「0010110111」。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　序列周期 10 位，可用计数型（模 10 计数器 + 译码）或移位型（移位寄存器 + 反馈）实现；先判断移位型所需级数。

**(1) 方法一：计数型（推荐）**
74160 接成 8421 BCD 计数器：$CT_T=CT_P=\overline{CR}=\overline{LD}=1$，状态 $Q_3Q_2Q_1Q_0$ 按 $0000\to0001\to\cdots\to1001\to0000$ 循环（模 10），每来一个 $CP$ 输出一位。
序列 $0010110111$ 中 1 出现在第 $2,4,5,7,8,9$ 拍（从 0 计），故输出译码式
$$
Z=\sum m(2,4,5,7,8,9)
$$
以 $1010\sim1111$ 为无关项化简得
$$
Z=Q_3\bar Q_2\bar Q_1+\bar Q_3Q_2\bar Q_1+\bar Q_3Q_2Q_0+\bar Q_2Q_1\bar Q_0
$$
逐状态核对：

| 状态 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| $Z$ | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 |

输出依次为 $0,0,1,0,1,1,0,1,1,1$，即周期序列 $0010110111$。

**(2) 方法二：移位型（判断级数）**
4 级移位寄存器的状态由连续 4 位决定。循环序列中 4 位窗口「1011」出现两次：第 3 位起 $b_2b_3b_4b_5=1011$，后继 $b_6=0$；第 6 位起 $b_5b_6b_7b_8=1011$，后继 $b_9=1$。同一状态要求两个不同次态，**状态冲突，4 级不够**。
故需 5 级 D 触发器（$Q_4Q_3Q_2Q_1Q_0$），输出取末级 $Z=Q_0$，反馈 $D_{SR}=f(Q_4Q_3Q_2Q_1Q_0)$ 由 10 个有效状态列卡诺图求得，其余 $32-10=22$ 个状态作无关项（具体化简略）。

</details>

---

## D 时序逻辑 · MSI 计数器与移位寄存器

### D1 用 74LS161 构成十二进制计数器（指导例 5-2）○

**题干**　用 74LS161 构成一个十二进制计数器（分别用异步清零端和同步置数端两种方法）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　74LS161：$\overline{CR}$ 异步清零（低有效），$\overline{LD}$ 同步置数（低有效），$CO=CT_TQ_3Q_2Q_1Q_0$；模 12 需 12 个有效状态。

**(1) 异步清零法**
- 译码状态：$S_{12}=12=(1100)_2$，清零译码式
  $$
  \overline{CR}=\overline{Q_3Q_2}
  $$
  （2 输入与非门，$Q_3,Q_2$ 接输入）。
- 引脚接法：$CT_T=CT_P=1$，$D_3D_2D_1D_0=0000$，$\overline{LD}=1$。
- 状态循环：$0000\to0001\to\cdots\to1011\to0000$，稳定循环含 $0000\sim1011$ 共 12 态；$1100$ 为瞬时译码态，靠异步清零立即回到 $0000$。

  **(2) 同步置数法**
- 译码状态：$S_{11}=11=(1011)_2$，置数译码式
  $$
  \overline{LD}=\overline{Q_3Q_1Q_0}
  $$
  （3 输入与非门，$Q_3,Q_1,Q_0$ 接输入）。
- 引脚接法：$D_3D_2D_1D_0=0000$，$\overline{CR}=1$，$CT_T=CT_P=1$。
- 状态循环：$0000\to0001\to\cdots\to1011\to0000$，共 12 态；在 $1011$ 后的 $CP$ 沿同步置入 $0000$，**无译码瞬态**。

  ![图 figD1](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/bb3d8568a5170258edd029cde8a32016.svg)

</details>

### D2 用两片 74LS161 构成二十四进制计数器（指导例 5-3）○

**题干**　用 74LS161 构成一个二十四进制计数器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　两片 74LS161 同步级联，模 $24=16+8$；低位片计满 16 次进位，高位片再计 8 个状态。

**(1) 级联与引脚接法**
- 两片共用 $CP$；两片 $\overline{CR}$ 并联、$\overline{LD}=1$，$D_3D_2D_1D_0=0000$。
- 低位片：$CT_T=CT_P=1$，其进位输出 $CO_{\text{低}}$ 接高位片 $CT_P$。
- 高位片：$CT_T=1$（$CT_P$ 接 $CO_{\text{低}}$）。

  **(2) 清零译码式**
  计到第 24 个状态时高位 $0001$、低位 $1000$，故两片清零端
  $$
  \overline{CR}_{(\text{两片})}=\overline{Q_{0,\text{高}}\cdot Q_{3,\text{低}}}
  $$
  用一个 2 输入与非门，输出同时接两片 $\overline{CR}$。

  **(3) 状态循环**
- 高位 $0000$：低位计 $0000\sim1111$，对应十进制 $0\sim15$；
- 低位由 $1111\to0000$ 进位，高位变 $0001$：低位计 $0000\sim0111$，对应 $16\sim23$；
- 到 $0001\,1000$（24）时 $\overline{CR}=0$，异步清零回 $0000\,0000$。

  **(4) 结论**　稳定循环为十进制 $0\sim23$，共 24 个状态，构成二十四进制计数器。

  ![图 figD2](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/c24f89669bbce8ce8ac4623beac8e953.svg)

</details>

### D3 74194 + 8 选 1 数据选择器实现模 12 计数器（指导例 5-4）○

**题干**　已知 74194 功能（$\bar CR=0$ 异步清 0；$M_1M_0=11$ 并入、$01$ 右移、$10$ 左移、$00$ 保持）。用 74194 和 8 选 1 数据选择器实现模 12 计数器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　74194 右移（$M_1M_0=01$）：$Q_0\leftarrow D_{SR},\ Q_1\leftarrow Q_0,\ Q_2\leftarrow Q_1,\ Q_3\leftarrow Q_2$；74151 输出 $Y$ 作 $D_{SR}$，地址 $A_2A_1A_0=Q_0Q_1Q_2$。

**(1) 引脚接法**
- 74194：$M_1M_0=01$，$\overline{CR}=1$，$CP$ 为公共时钟。
- 74151：$\bar S=0$，$A_2A_1A_0=Q_0Q_1Q_2$，输出 $Y\to D_{SR}$；
  $$
  D_0=1,\ D_1=\bar Q_3,\ D_2=0,\ D_3=\bar Q_3,\ D_4=Q_3,\ D_5=1,\ D_6=Q_3,\ D_7=0
  $$

  **(2) 状态方程**
  $$
  D_{SR}=Y=\sum_{i=0}^{7}D_i\,m_i(Q_0Q_1Q_2)
  $$
  次态按右移连接：$Q_0^{n+1}=D_{SR}$，$Q_1^{n+1}=Q_0$，$Q_2^{n+1}=Q_1$，$Q_3^{n+1}=Q_2$。

  **(3) 状态循环**（按 $Q_0Q_1Q_2Q_3$ 排列）
  $$
  1000\to0100\to0010\to1001\to1100\to0110\to1011\to1101\to1110\to0111\to0011\to0001\to1000
  $$
  共 12 个有效状态，构成模 12 计数器。

  **(4) 无效态与自启动**　$0101\to0010$，$1010\to1101$，$1111\to0111$，均进入主循环，故**能自启动**。

  ![图 figD3](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/60a38f315b0f69c95d0cb253210d9a39.svg)

</details>

### D4 用 74160 设计双模计数器（指导例 5-5）○

**题干**　用 74160 设计双模计数器：$M=0$ 时模 6，$M=1$ 时模 8。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　74160 为同步十进制计数器，$\overline{LD}$ 同步置数（低有效），$CO=CT_TQ_3Q_0$（计到 9 即 $Q_3Q_0=1$ 时 $CO=1$）；用 $CO$ 置数法，预置数 $=10-N$。

**(1) 引脚接法**
- $\overline{LD}=\overline{CO}$（$CO$ 经非门接 $\overline{LD}$），$CT_T=CT_P=\overline{CR}=1$。
- 置数端：$D_3=0,\ D_2=\bar M,\ D_1=M,\ D_0=0$，即
  $$
  D_3D_2D_1D_0=\begin{cases}0100=(4)_{10},&M=0\\ 0010=(2)_{10},&M=1\end{cases}
  $$

  **(2) 状态循环**
- $M=0$（模 6）：预置 $10-6=4$，循环
  $$
  4\to5\to6\to7\to8\to9\to4
  $$
- $M=1$（模 8）：预置 $10-8=2$，循环
  $$
  2\to3\to4\to5\to6\to7\to8\to9\to2
  $$

  **(3) 无效态与自启动**　$0000\sim0011$ 为非主循环状态：上电后从任一态计数至 $1001$ 时 $CO=1$、$\overline{LD}=0$，下一 $CP$ 置入预置数。$M=0$ 时 $0\to1\to2\to3\to4$，$M=1$ 时 $0\to1\to2$，均进入主循环，故**能自启动**。

  **(4) 结论**　$M=0$ 时模 6（状态 $4\sim9$），$M=1$ 时模 8（状态 $2\sim9$），实现双模计数器。

  ![图 figD4](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/ed53f62fec8eec652a9748b3912c3d79.svg)

</details>

### D5 用 74164 构造六位环形 / 六位扭环形计数器（指导 5-13）○

**题干**　用 74164 和门电路分别构造：(1) 六位环形计数器；(2) 六位扭环形计数器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：74164 为 8 位串入并出移位寄存器（$Q_0\to Q_1\to\cdots\to Q_7$），两串入端内部相与，串入数据 $D_{SR}=A\cdot B$；本题只用 $Q_0\sim Q_5$，$Q_6,Q_7$ 不用，$\overline{CR}=1$。
(1) 六位环形：反馈取第 6 级 $Q_5$，令 $A=B=Q_5$（两串入端并接），即 $D_{SR}=Q_5$。
状态循环（位序 $Q_5Q_4Q_3Q_2Q_1Q_0$，模 6）：
$$
000001\to000010\to000100\to001000\to010000\to100000\to000001
$$
自启动：全 0 时 $A\cdot B=0$，次态仍为 $000000$，为锁死态；含 2 个及以上 1 的状态不进入单 1 循环，64 个状态不能全部归入主循环。
结论：实现模 6 环形计数器，但**不能自启动**，须预置初态为 $000001$（任一单 1 态）。
(2) 六位扭环形：反馈取 $\bar Q_5$，令 $A=B=\bar Q_5$（$Q_5$ 经非门），即 $D_{SR}=\bar Q_5$。
状态循环（模 12）：
$$
000000\to000001\to000011\to000111\to001111\to011111\to111111\to111110\to111100\to111000\to110000\to100000\to000000
$$
自启动：全 0 已在主循环内，清零后可自动进入；但 64 个状态分为 5 条 12 态循环 + 1 条 4 态循环，其余 4 条循环不在主循环上。
结论：实现模 12 扭环形计数器；全 0 可自行恢复，但严格说并非全局自启动，仍建议预置初态。

</details>

### D6 用 74194 构造可控四位右移/左移环形计数器（指导 5-17）○

**题干**　用 74194 和门电路构造可控计数器：控制信号 $A=0$ 时为四位右移环形计数器，$A=1$ 时为四位左移环形计数器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：74194 四位双向移位寄存器，$S_1S_0=01$ 右移（$D_{SR}\to Q_0$，$Q_0\to Q_3$），$10$ 左移（$D_{SL}\to Q_3$，$Q_3\to Q_0$），$11$ 并行置数，$\overline{CR}=1$，$CP$ 接外部时钟。
控制端：$S_1=A$，$S_0=\bar A$（$A$ 经非门）。$A=0$ 时 $S_1S_0=01$ 右移；$A=1$ 时 $S_1S_0=10$ 左移。
数据端：$D_{SR}=\bar A Q_3$（与门），$D_{SL}=AQ_0$（与门）；即右移时末级 $Q_3$ 回送串入端，左移时 $Q_0$ 回送串入端。
$A=0$（$S_1S_0=01$，右移环形，位序 $Q_0Q_1Q_2Q_3$）：
$$
1000\to0100\to0010\to0001\to1000
$$
$A=1$（$S_1S_0=10$，左移环形）：
$$
0001\to0010\to0100\to1000\to0001
$$
自启动：全 0 时 $D_{SR}=D_{SL}=0$，次态仍为 $0000$，为锁死态；含 2 个或 3 个 1 的状态自成循环，不能进入单 1 循环。
结论：实现可控模 4 环形计数器（$A$ 切换移向），但**不能自启动**，须预置初态为单 1 态。
注：指导书功能表把「$A=0$ 右移 / $A=1$ 左移」印反，应按 $S_1S_0=01$ 右移、$10$ 左移理解。

</details>

### D7 用两片 74194 设计模 7 环形计数器（教材 9.7）●

**题干**　试用两片 74194 设计模 7 环形计数器（要求能自启动）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：两片 74194 级联成 8 位右移寄存器，$CP$ 共用，$\overline{CR}=1$，$S_1S_0=01$ 时右移。
级联与数据端：$D_{SR,A}=0$；$D_{SR,B}=Q_{3A}$（A 片末级送 B 片串入端），即 $Q_{0A}\to Q_{3A}$ 后移入 $Q_{0B}$；两片 $D_{SL}$ 不用（接 0）。
全 0 检测（8 输入或非）：
$$
Z=\overline{Q_{0A}+Q_{1A}+Q_{2A}+Q_{3A}+Q_{0B}+Q_{1B}+Q_{2B}+Q_{3B}}
$$
控制端：$S_0=1$，$S_1=Q_{2B}+Z$（或门）。
- 平时 $S_1S_0=01$：右移，$D_{SR,A}=0$ 补 0；
- $Q_{2B}=1$（第 7 级为 1）或全 0（$Z=1$）时 $S_1S_0=11$：并行置数，A 片 $D_{0A}D_{1A}D_{2A}D_{3A}=1000$、B 片 $D_{0B}\sim D_{3B}=0000$，即置入 $1000\,0000$。
  主循环（位序 $Q_{0A}Q_{1A}Q_{2A}Q_{3A}Q_{0B}Q_{1B}Q_{2B}Q_{3B}$，模 7）：
  $$
  1000\,0000\to0100\,0000\to0010\,0000\to0001\,0000\to0000\,1000\to0000\,0100\to0000\,0010\to1000\,0000
  $$
  第 7 态 $0000\,0010$ 的 $Q_{2B}=1$，下一拍并行置数回 $1000\,0000$，循环长度 7。
  自启动：全 0 由 $Z=1$ 置入 $1000\,0000$；其余非主循环状态的 1 右移出界，或先到 $Q_{2B}$ 触发置数，或变为全 0 再置数，均能进入主循环。
  结论：实现模 7 环形计数器，且**能自启动**。

  ![题9.7 解答](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/3dd0eb81bc4f1e99c26c1ceb923bafc8.svg)

</details>

### D8 74161 模 13 计数器（异步清零法与同步送数法）（教材 9.12）●

**题干**　用 74161 和适当的门电路，用异步清零法和同步送数法设计模 13 计数器，画出电路图及工作波形图。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：74161 四位同步二进制计数器，$\overline{CR}$ 异步清零（低有效），$\overline{LD}$ 同步置数（低有效），$CT_T=CT_P=1$ 时计数。
(1) 异步清零法：译状态 $S_{13}=1101$，取
$$
\overline{CR}=\overline{Q_3Q_2Q_0},\qquad \overline{LD}=1,\qquad CT_T=CT_P=1
$$
状态 $1101$ 一出现即异步清零，稳定循环 $0000\sim1100$，共 13 态（模 13）。
自启动：$1110\to1111\to0000$，$1101$ 为瞬态立即清零，无效态均能回到主循环，**能自启动**。
(2) 同步送数法：译状态 $S_{12}=1100$，取
$$
\overline{LD}=\overline{Q_3Q_2},\qquad D_3D_2D_1D_0=0000,\qquad \overline{CR}=1,\qquad CT_T=CT_P=1
$$
计到 $1100$ 时 $\overline{LD}=0$，下一 $CP$ 上升沿置入 $0000$，稳定循环同为 $0000\sim1100$，共 13 态。
自启动：无效态 $1101,1110,1111$ 均满足 $\overline{LD}=0$，下一拍置 $0000$，**能自启动**。
比较：异步清零法在 $1101$ 出现短暂译码态（有毛刺）；同步送数法无瞬态，输出干净。
结论：两法均为模 13 计数器，均能自启动；考试优先写同步送数法。

![题9.12 异步清零法解答](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/0e8cb73465a17dc201f49867b3087ad2.svg)

![题9.12 同步送数法解答](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/9dedec3d6aa8af51502fd561ed0e94e0.svg)

</details>

### D9 【真题】用 74163 设计模 193 计数器（2019–2020 二 六）★

**题干**　用集成计数器 74163 和少量门电路设计模 193 计数器，写出设计过程，画出电路逻辑图。（10 分）

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：74163 四位同步二进制计数器，$\overline{CR}$ 为**同步**清零；193 为质数，不能拆成两级模数相乘，只能整体取模。
方案：两片同步级联，计到 192 时同步清零，循环 $0\sim192$ 共 193 态。
$$
192=128+64=1100\,0000_2
$$
级联（共用 $CP$）：低位片 $CT_T=CT_P=1$，低位 $CO$ 接高位片 $CT_T,CT_P$；两片 $\overline{LD}=1$，数据端不用。
清零译码：高位片计到 $1100$（$Q_DQ_C=11$）即总数 192，用 2 输入与非门：
$$
\overline{CR}=\overline{Q_{D,\text{高}}\cdot Q_{C,\text{高}}}\quad(\text{两片}\ \overline{CR}\ \text{并接})
$$
状态循环：$0000\,0000\to0000\,0001\to\cdots\to1100\,0000\to0000\,0000$，共 193 个稳定状态。
时序：计到 192 时 $\overline{CR}=0$，须等下一 $CP$ 上升沿才清零，192 本身是有效状态，故模值为 193。
自启动：未用态 $193\sim255$ 的高位片均为 $11xx$，$\overline{CR}=0$，下一拍清零回 0，**能自启动**。
结论：两片 74163 加一个 2 输入与非门构成模 193 计数器，$\overline{CR}=\overline{Q_{D,H}Q_{C,H}}$。

![图 figD9](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/9fb8e877878cbf09f2cf0383d9c7c295.svg)

</details>

### D10 74161 + 数据选择器设计 01100011 序列发生器（教材例 9.3 / 9.29）◇

**题干**　试用计数器 74161 和数据选择器设计一个 01100011 序列发生器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：序列周期为 8，用 74161 接成模 8 计数器产生地址，74151 作 8 选 1 译码输出。
74161（模 8）：
$$
\overline{LD}=\bar Q_3,\qquad D_3D_2D_1D_0=0000,\qquad CT_T=CT_P=\overline{CR}=1
$$
$Q_3=1$（计到 $1000$）时 $\overline{LD}=0$，下一拍同步置 $0000$，故低 3 位 $Q_2Q_1Q_0$ 循环 $000\sim111$；未用态 $1000\sim1111$ 均满足 $\overline{LD}=0$，能自启动。
74151：$\bar S=0$，地址 $A_2A_1A_0=Q_2Q_1Q_0$，输出 $Y=W$。
序列 01100011 按状态 $0\sim7$ 逐位对应：

| 状态 $Q_2Q_1Q_0$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| 序列位 | 0 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |
| 数据端 | $D_0$ | $D_1$ | $D_2$ | $D_3$ | $D_4$ | $D_5$ | $D_6$ | $D_7$ |

数据端接法：$D_0=0,\ D_1=1,\ D_2=1,\ D_3=0,\ D_4=0,\ D_5=0,\ D_6=1,\ D_7=1$，即 $D_7D_6D_5D_4D_3D_2D_1D_0=11000110$。
结论：74161 模 8 计数 + 74151（$A_2A_1A_0=Q_2Q_1Q_0$，$D_7\cdots D_0=11000110$）输出周期序列 01100011。

![图 figD10](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/c6d78d37311b9b23e828979e0a421833.svg)

</details>

### D11 74194 设计 M 序列发生器（M=7）及全 0 校正（教材例 9.7）◇

**题干**　采用双向移位寄存器 74194 设计产生 $M=7$ 的 M 序列码，并解决全 0 锁死问题。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：$M=2^n-1=7\Rightarrow n=3$，用 74194 的低 3 级 $Q_0,Q_1,Q_2$ 构成 3 位右移寄存器。
控制端：$S_1S_0=01$（右移），$\overline{CR}=1$，$CP$ 接外部时钟；$Q_3$、$D_{SL}$ 不用。
反馈：$F=Q_1\oplus Q_2$ 接 $D_{SR}$，即 $Q_0^{n+1}=Q_1\oplus Q_2,\ Q_1^{n+1}=Q_0,\ Q_2^{n+1}=Q_1$。
主循环（位序 $Q_2Q_1Q_0$，全 0 除外，7 态）：
$$
001\to010\to101\to011\to111\to110\to100\to001
$$
输出（取 $Q_0$）：$1,0,1,1,1,0,0$，周期 7，即 $M$ 序列。
全 0 锁死：$000$ 时 $F=0\oplus0=0$，次态仍为 $000$，不能进入主循环。
校正：加全 0 检测项 $\bar Q_2\bar Q_1\bar Q_0$，
$$
F=Q_1\oplus Q_2+\bar Q_2\bar Q_1\bar Q_0
$$
全 0 时 $F=1$，下一拍 $Q_0=1$，进入 $001$，此后按主循环运行。
自启动：加校正后 8 个状态全部汇入主循环，**能自启动**。
另一法：用 $\bar Q_2\bar Q_1\bar Q_0$ 检测全 0，经 $\overline{LD}$ 并行置数置入非 0 初态（如 $001$）。
推广到 $n$ 位：$F=Q_{n-2}\oplus Q_{n-1}+\overline{Q_{n-1}}\cdots\overline{Q_0}$，全 0 时反馈为 1。
结论：3 级 74194 + 异或门 + 带反相输入的 3 输入与门实现 $M=7$ 的 $M$ 序列发生器，且自启动。

![图 figD11](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/ec5e113722c59a7723ccbe62333cd237.svg)

</details>

### D12 移位型序列发生器 11110000（教材 9.31）●

**题干**　用 D 触发器设计移存型序列信号发生器，产生周期性序列 11110000。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　移存型序列发生器：4 个 D 触发器串接右移 $Q_0\to Q_1\to Q_2\to Q_3$，$D_0$ 为反馈，输出取末级 $Y=Q_3$；周期 8 拍占 8 个状态，其余 8 态作无关项。

**(1) 反馈方程**（卡诺图化简，8 个未用态作无关项）
$$
D_0=\bar Q_3+Q_0\bar Q_2
$$
实现：非门 1（得 $\bar Q_3$）、2 输入与门 1（$Q_0\bar Q_2$）、2 输入或门 1。

**(2) 主循环**（$Q_0Q_1Q_2Q_3$，次态 $=D_0Q_0Q_1Q_2$）

| 现态 | 1111 | 0111 | 0011 | 0001 | 0000 | 1000 | 1100 | 1110 |
|---|---|---|---|---|---|---|---|---|
| 次态 | 0111 | 0011 | 0001 | 0000 | 1000 | 1100 | 1110 | 1111 |
| $Y=Q_3$ | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |

8 个状态构成模 8 循环，$Y$ 依次为 $11110000$，周期 8 拍。

**(3) 自启动检验**　未用态：$1001\to1100$，$1101\to1110$，$0010\to1001\to1100$，$0100\to1010\to1101\to1110$，$0101\to0010\to1001\to1100$，$1010\to1101\to1110$，$1011\to0101\to0010\to1001\to1100$，$0110\to1011\to0101\to\cdots\to1100$；最多 5 拍进入主循环，**能自启动**。

**(4) 结论**　4 个 D 触发器共用 $CP$，$Q_0\to Q_1\to Q_2\to Q_3$ 右移，$D_0=\bar Q_3+Q_0\bar Q_2$，$Y=Q_3$，输出周期序列 $11110000$。

![题9.31 解答](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/b982a2aaf4d4824691f5077d4bcdcdc4.svg)

</details>

### D13 计数法序列发生器 1111000100（教材 9.32）●

**题干**　用计数器法设计序列信号发生器，产生周期性序列 1111000100。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　计数型序列发生器：74160 模 10 计数（$Q_3Q_2Q_1Q_0$ 循环 0～9），74151 作 8 选 1 数据选择器，$Q_3$ 控使能、$Q_2Q_1Q_0$ 作地址，输出 $Y=W$。

**(1) 地址与使能**
$$
A_2A_1A_0=Q_2Q_1Q_0,\qquad \bar S=\bar Q_3
$$
$Q_3=1$（状态 8、9）时 $\bar S=0$，74151 禁止，$W=0$。

**(2) 数据端接法**（状态 0～9 的输出即 $D_0\sim D_7$）

| 状态 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| 地址 $A_2A_1A_0$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 | × | × |
| 数据端 | $D_0$ | $D_1$ | $D_2$ | $D_3$ | $D_4$ | $D_5$ | $D_6$ | $D_7$ | — | — |
| $Y=W$ | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |

故 $D_7D_6D_5D_4D_3D_2D_1D_0=10001111$，即 $D_0=D_1=D_2=D_3=D_7=1$，$D_4=D_5=D_6=0$。

**(3) 结论**　74160 模 10 计数，$Q_3Q_2Q_1Q_0$ 由 0 计到 9；$Y=W$ 依次输出 $1111000100$，周期 10 拍。状态 8、9 被 $\bar S$ 封锁而输出 0，正好补足序列末尾两个 0。

![题9.32 解答](https://s3.su.bcebos.com/izwarm-obsidian/2026/12/4018719b4bf09d1865878854b9083ba4.svg)

</details>

### D14 灯光控制电路（教材 9.34）●

**题干**　用中规模集成电路设计灯光控制电路，红、黄、绿三色灯在时钟作用下按表循环（1 亮 0 灭）：

| CP | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| 红 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 |
| 黄 | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 |
| 绿 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　74160 构成模 9 计数器（状态 0～8），红、黄、绿三色灯为状态 0～8 的三个输出函数，$m_9\sim m_{15}$ 作无关项。

**(1) 模 9 计数**　异步清零法：$\overline{CR}=\overline{Q_3Q_0}$，译出状态 $1001$ 即清零，有效状态 $0000\sim1000$（0～8）循环。

**(2) 最小项与化简**　由题表 $R=\sum m(3,4,5)$，$Y=\sum m(2,4,6)$，$G=\sum m(1,4,7)$，卡诺图化简：
$$
R=\bar Q_3Q_2\bar Q_1+\bar Q_2Q_1Q_0
$$
$$
Y=\bar Q_3\bar Q_0(Q_1+Q_2)
$$
$$
G=\bar Q_2\bar Q_1Q_0+Q_2\bar Q_1\bar Q_0+\bar Q_3Q_2Q_1Q_0
$$

**(3) 逐拍核对**

| $Q_3Q_2Q_1Q_0$ | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 |
|---|---|---|---|---|---|---|---|---|---|
| 红 $R$ | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 |
| 黄 $Y$ | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 |
| 绿 $G$ | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |

**(4) 结论**　9 拍输出与题表完全一致（状态 4 三灯全亮）；三色灯各由与-或门按上式驱动，计数器状态 9 仅作瞬态清零。

![图 figD14](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/400195d0e5ff3eb43645bba04fede19e.svg)

</details>

### D15 交通灯控制系统的控制器（教材 13.6，ASM）◇

**题干**　用 D 触发器设计交通灯控制系统（教材图 13.12 ASM 图）的控制器电路，可使用中规模器件。要求：主干道绿灯每次 ≥60 s，次干道绿灯 15 s，黄灯均 4 s，仅当次干道有请求 $S$ 时切换。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　ASM 图 → 四状态 one-hot 编码 → D 触发器次态方程 → 灯输出与计数器控制信号。

**(1) 编码**　$A$ 主干绿、$B$ 主干黄、$C$ 次干绿、$D$ 次干黄；4 个 D 触发器 $Q_A\sim Q_D$（one-hot），$CNT=CTM+CTC$（主/次计数器计数完成），$S$ 为次干请求。

**(2) 转移条件**　$A\xrightarrow{S\cdot CTM}B\xrightarrow{CNT}C\xrightarrow{CTC}D\xrightarrow{CNT}A$；即 $A$ 仅当 $S=1$ 且主计数器计满才切换，$B$、$D$ 计满即转，$C$ 由次计数器 $CTC$ 转。

**(3) 激励方程**（$D_i=Q_i^{n+1}$）
$$
D_A=Q_A(\bar S+\overline{CNT})+Q_D\,CNT
$$
$$
D_B=Q_AS\,CNT+Q_B\overline{CNT},\quad D_C=Q_B\,CNT+Q_C\overline{CNT},\quad D_D=Q_C\,CNT+Q_D\overline{CNT}
$$

**(4) 灯输出**　$MG=Q_A$，$MY=Q_B$，$MR=Q_C+Q_D$，$CG=Q_C$，$CY=Q_D$，$CR=Q_A+Q_B$。

**(5) 计数器控制**
$$
LDM=Q_DCNT+Q_AS\,CNT+Q_BCNT,\quad LDC=Q_DCNT+Q_BCNT+Q_CCNT,\quad STOP=Q_ACNT
$$
置数（教材表）：主计数器 A→04、B→19、D→60；次计数器 B→15、C→04、D→64；对应主干绿 ≥60 s、次干绿 15 s、黄灯 4 s。

**(6) 结论**　4 个 D 触发器共用 $CP$，按 (3) 接 $D_A\sim D_D$；灯信号与计数器控制信号按 (4)(5) 用或门、与门实现。

</details>


---

## E 可编程逻辑器件（ROM / PLA / PAL）

### E1 【真题】PLA 实现四位二进制码→格雷码（2022–2023 一 四）★

**题干**　试在图 2 所示 PLA（10 个与项、4 个输出，输入 $B_3B_2B_1B_0$）上设计将四位二进制数 $B_3B_2B_1B_0$ 转换为格雷码 $G_3G_2G_1G_0$ 的电路，并给出设计过程。（12 分）

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　格雷码 $G_3=B_3$，$G_i=B_i\oplus B_{i+1}$；PLA 与、或阵列均可编程，乘积项可被多个输出共用。真值表（$B_3B_2B_1B_0\to G_3G_2G_1G_0$）：

| $B_3B_2B_1B_0$ | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 |
|---|---|---|---|---|---|---|---|---|
| $G_3G_2G_1G_0$ | 0000 | 0001 | 0011 | 0010 | 0110 | 0111 | 0101 | 0100 |
| $B_3B_2B_1B_0$ | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |
| $G_3G_2G_1G_0$ | 1100 | 1101 | 1111 | 1110 | 1010 | 1011 | 1001 | 1000 |

**(1) 化简**　$G_3=B_3$，$G_2=B_3\bar B_2+\bar B_3B_2=B_3\oplus B_2$，$G_1=B_2\oplus B_1$，$G_0=B_1\oplus B_0$；共 7 个乘积项：$B_3$、$B_3\bar B_2$、$\bar B_3B_2$、$B_2\bar B_1$、$\bar B_2B_1$、$B_1\bar B_0$、$\bar B_1B_0$。

**(2) 阵列规格与接法**　输入 $B_3\sim B_0$ 经反相器得 8 条输入线；与阵列 $8\times10$，或阵列 $10\times4$；用 7 条与项线，8～10 号空。

| 与项线 | 乘积项 | 接入或门（输出） |
|---|---|---|
| 1 | $B_3$ | $G_3$ |
| 2、3 | $B_3\bar B_2$、$\bar B_3B_2$ | $G_2$ |
| 4、5 | $B_2\bar B_1$、$\bar B_2B_1$ | $G_1$ |
| 6、7 | $B_1\bar B_0$、$\bar B_1B_0$ | $G_0$ |
| 8～10 | 不用 | — |

**(3) 结论**　4 个或门分别输出 $G_3\sim G_0$，纯组合 PLA、无反馈；最高位直通，其余 3 位各用 2 条与项线异或。

![图 figE1a](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/c994218d131eb901808669e239d01430.svg)

![图 figE1b](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/370c8a45991b02b6b2a0362a9ed98a2f.svg)

</details>

### E2 用 PLA 实现组合逻辑函数（指导例 6-3）○

**题干**　已知 $F_1(A,B,C)=\sum m(2,5,6,7)$，$F_2(A,B,C)=\sum m(1,2,3,4,5,6)$，试画出其 PLA 逻辑映像图（可编程与阵列 + 可编程或阵列）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　三变量函数化为最简与或式 → 提取共用乘积项 → 画 PLA（与阵列可编程 + 或阵列可编程）映像。

**(1) 化简**
$$
F_1=\sum m(2,5,6,7)=B\bar C+AC,\qquad F_2=\sum m(1,2,3,4,5,6)=A\bar B+B\bar C+\bar AC
$$

**(2) 共用乘积项**　两式均含 $B\bar C$，合并后仅需 4 个乘积项：
$$
P_1=A\bar B,\quad P_2=B\bar C,\quad P_3=\bar AC,\quad P_4=AC
$$

**(3) 阵列规格**　输入 $A,B,C$ 及反变量共 6 条输入线；与阵列 $6\times4$，或阵列 $4\times2$（● 表示该列接入对应或门）。

| 列（与项线） | 乘积项 | $F_1$ | $F_2$ |
|---|---|---|---|
| 1 | $A\bar B$ |  | ● |
| 2 | $B\bar C$ | ● | ● |
| 3 | $\bar AC$ |  | ● |
| 4 | $AC$ | ● |  |

即 $F_1=P_2+P_4$（接第 2、4 列），$F_2=P_1+P_2+P_3$（接第 1、2、3 列）。

**(4) 结论**　共用 $B\bar C$ 后总乘积项 4 个；若各自单独实现需 $2+3=5$ 个，**共用省 1 个乘积项（省 1 条与项线）**。

![图 figE2](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/04e95e57aa2b8a3222ba2e78b167e4cf.svg)

</details>

### E3 PLA + D 触发器设计两位同步可逆计数器（指导例 6-4）○

**题干**　用 PLA 和 D 触发器设计两位二进制同步可逆计数器：$X=0$ 加法计数，$X=1$ 减法计数，进位/借位信号为 $Y$。画出 PLA 阵列逻辑图。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

**依据**　两位同步可逆计数器：$X=0$ 加法、$X=1$ 减法 → 状态表（含 $Y$）→ 卡诺图 → $D_2,D_1,Y$ → PLA 与或阵列。

**(1) 状态表**（$XQ_2Q_1$ → 次态 / $Y$）

| $XQ_2Q_1$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| 次态 | 01 | 10 | 11 | 00 | 11 | 00 | 01 | 10 |
| $Y$ | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |

**(2) 驱动与输出方程**
$$
D_2=\bar X\bar Q_2Q_1+\bar XQ_2\bar Q_1+X\bar Q_2\bar Q_1+XQ_2Q_1
$$
$$
D_1=\bar Q_1,\qquad Y=X\bar Q_2\bar Q_1+\bar XQ_2Q_1
$$

**(3) PLA 阵列**（输入 $X,Q_2,Q_1$ 及反变量共 6 条输入线；与阵列 $6\times6$，或阵列 $6\times3$）

| 列 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 乘积项 | $\bar Q_1$ | $\bar X\bar Q_2Q_1$ | $\bar XQ_2\bar Q_1$ | $X\bar Q_2\bar Q_1$ | $XQ_2Q_1$ | $\bar XQ_2Q_1$ |
| 接入或门 | $D_1$ | $D_2$ | $D_2$ | $D_2,Y$ | $D_2$ | $Y$ |

即 $D_2$ 接第 2,3,4,5 列，$Y$ 接第 4,6 列，$D_1$ 接第 1 列；$X\bar Q_2\bar Q_1$ 被 $D_2,Y$ 共用。

**(4) 结构与结论**　$D_2,D_1$ 各接一个 D 触发器，两者共用 $CP$，$Q_2Q_1$ 反馈回 PLA 输入端。$X=0$：$00\to01\to10\to11\to00$（加计数，$11\to00$ 时 $Y=1$ 进位）；$X=1$：$00\to11\to10\to01\to00$（减计数，$00\to11$ 时 $Y=1$ 借位）。4 个状态全部有效，**天然自启动**。

![图 figE3](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/9dfd865bdf2278be8a2be5a7e50fba77.svg)

</details>

### E4 余 3 码 → 8421 BCD 码转换（指导例 6-6）○

**题干**　设计余三码到 8421 BCD 码的转换电路，分别用 ROM 和 PAL（书解答用 PLA）实现，画出与或阵列图。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：余三码 $d$ 的输入为 $d+3$，即字线 $d$ 对应最小项 $m_{d+3}$；$0000\sim0010$、$1101\sim1111$ 六种输入不出现，作无关项。
对应关系（$d=0\sim9$）：$0011\to0000$，$0100\to0001$，$0101\to0010$，$0110\to0011$，$0111\to0100$，$1000\to0101$，$1001\to0110$，$1010\to0111$，$1011\to1000$，$1100\to1001$。
(1) ROM：$2^4\times4$（16 字×4 位），与阵列为全译码器，字线 $W_d=m_{d+3}$，无关项数据取 0。
$$
B_3=\sum m(11,12),\quad B_2=\sum m(7,8,9,10),\quad B_1=\sum m(5,6,9,10),\quad B_0=\sum m(4,6,8,10,12)
$$
或阵列按字线接：$B_3$ 接 8,9；$B_2$ 接 4,5,6,7；$B_1$ 接 2,3,6,7；$B_0$ 接 1,3,5,7,9。
数据字（$d=0\sim9$，高位 $B_3$）：$0000,0001,0010,0011,0100,0101,0110,0111,1000,1001$；$d=10\sim15$ 填 $0000$。
(2) PLA/PAL：按无关项化简得最简与或式
$$
B_3=A_3A_2+A_3A_1A_0,\qquad B_2=\bar A_2\bar A_1+\bar A_2\bar A_0+A_2A_1A_0
$$
$$
B_1=\bar A_1A_0+A_1\bar A_0,\qquad B_0=\bar A_0
$$
共 8 个乘积项：$A_3A_2$、$A_3A_1A_0$、$\bar A_2\bar A_1$、$\bar A_2\bar A_0$、$A_2A_1A_0$、$\bar A_1A_0$、$A_1\bar A_0$、$\bar A_0$。
或阵列：$B_3$ 接第 1、2 项；$B_2$ 接第 3、4、5 项；$B_1$ 接第 6、7 项；$B_0$ 接第 8 项。
注：指导书原解（7 项）漏了 $A_2A_1A_0$，输入 $0111$（代表 4）时 $B_2$ 会错成 0，必须补上；若用 PAL，则 $B_2$ 对应或门需 3 个乘积项输入。
结论：ROM 用 $2^4\times4$ 一片；PLA 规格为 4 输入、8 乘积项、4 输出；PAL 需每路或门至少 3 个乘积项输入（$B_2$ 用 3 项）。

![图 figE4](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4df95ea87b43026608f2786c5bd333cd.svg)

</details>

### E5 分别用 PROM、PLA 实现全加器（指导 6-3）○

**题干**　分别用 PROM、PLA 器件实现一个全加器（输入 $a,b,c$，输出和 $S$、进位 $C$）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：全加器 $S=\sum m(1,2,4,7)=a\oplus b\oplus c$，$C=\sum m(3,5,6,7)=ab+bc+ca$（变量序 $abc$）。
(1) PROM：$2^3\times2$（8 字×2 位），与阵列固定译出 $m_0\sim m_7$ 八条字线，或阵列按最小项选接。
$$
S=m_1+m_2+m_4+m_7,\qquad C=m_3+m_5+m_6+m_7
$$
或阵列：$S$ 接 $m_1,m_2,m_4,m_7$；$C$ 接 $m_3,m_5,m_6,m_7$；$m_0$ 不接。
数据字（$abc=000\sim111$，高位 $S$）：$00,10,10,01,10,01,01,11$。
(2) PLA：与阵列可编程，只保留有效乘积项 $m_1\sim m_7$ 共 7 条（$m_0$ 不用）。
或阵列：$S$ 接 $m_1,m_2,m_4,m_7$；$C$ 接 $m_3,m_5,m_6,m_7$，$m_7$ 为两者共用。
乘积线数：$4+4-1=7$（$S$、$C$ 各需 4 项，共享 $m_7$ 省 1 项）。
器件规格：PROM 为 3 输入、8 与项（固定）、2 输出；PLA 为 3 输入、7 与项（可编程）、2 输出。
结论：PROM 按字线直连最小项；PLA 共享 $m_7$，最少 7 条乘积线。

</details>

### E6 PLA 供电控制电路（教材 11.8）●

**题干**　三台用电设备 $A$（15 kW）、$B$（10 kW）、$C$（5 kW）与两台发电机组 $X$（10 kW）、$Y$（20 kW）。试用题 11.5 图所示 PLA（3 输入、8 与项、8 输出）设计供电控制电路，以节电。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：$A=15$ kW、$B=10$ kW、$C=5$ kW，$X=10$ kW、$Y=20$ kW；按总功率选机组，单台可带则开一台（$X\le10$、$Y\le20$），超 20 kW 时 $X,Y$ 同开。
真值表（$ABC$，1=工作；输出先 $X$ 后 $Y$，1=开机）：

| $ABC$ | 总功率/kW | $X$ | $Y$ |
|---|---|---|---|
| 000 | 0 | 0 | 0 |
| 001 | 5 | 1 | 0 |
| 010 | 10 | 1 | 0 |
| 011 | 15 | 0 | 1 |
| 100 | 15 | 0 | 1 |
| 101 | 20 | 0 | 1 |
| 110 | 25 | 1 | 1 |
| 111 | 30 | 1 | 1 |

由表得 $X=\sum m(1,2,6,7)$、$Y=\sum m(3,4,5,6,7)$，化简：
$$
X=\bar AB\bar C+\bar A\bar BC+AB,\qquad Y=A+BC
$$
PLA 乘积项共 5 条：$\bar AB\bar C$、$\bar A\bar BC$、$AB$、$A$、$BC$。
或阵列：$X$ 接第 1、2、3 项；$Y$ 接第 3、4、5 项，其中 $AB$ 为两者共用。
器件规格：题 11.5 图 PLA 为 3 输入、8 与项、8 输出；本设计用 5 条与项，余 3 条不用。
结论：$X=\bar AB\bar C+\bar A\bar BC+AB$，$Y=A+BC$，共用 $AB$，共 5 个乘积项。

![图 figE6](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/4069d05b373e9b5d2964ce04becb61f5.svg)

</details>

### E7 PLA + 触发器设计 8421 BCD 同步计数器（教材 11.10）●

**题干**　用 PLA 和触发器设计 8421 BCD 码同步计数器，给出状态转移表，画出 PLA 阵列逻辑图（用「×」表示编程连接）。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：8421 BCD 计数器用 4 个 D 触发器，状态 $Q_3Q_2Q_1Q_0$ 按 $0000\to0001\to\cdots\to1001\to0000$ 循环，$D_i=Q_i^{n+1}$；未用态 $1010\sim1111$ 作无关项。
状态转移表：

| 现态 | 次态 | 现态 | 次态 |
|---|---|---|---|
| 0000 | 0001 | 0101 | 0110 |
| 0001 | 0010 | 0110 | 0111 |
| 0010 | 0011 | 0111 | 1000 |
| 0011 | 0100 | 1000 | 1001 |
| 0100 | 0101 | 1001 | 0000 |

由卡诺图（$1010\sim1111$ 为无关项）得驱动方程：
$$
D_0=\bar Q_0
$$
$$
D_1=\bar Q_3\bar Q_1Q_0+\bar Q_3Q_1\bar Q_0
$$
$$
D_2=\bar Q_3Q_2\bar Q_1+\bar Q_3Q_2\bar Q_0+\bar Q_2Q_1Q_0
$$
$$
D_3=\bar Q_3Q_2Q_1Q_0+Q_3\bar Q_2\bar Q_0
$$
共 8 个乘积项：$\bar Q_0$、$\bar Q_3\bar Q_1Q_0$、$\bar Q_3Q_1\bar Q_0$、$\bar Q_3Q_2\bar Q_1$、$\bar Q_3Q_2\bar Q_0$、$\bar Q_2Q_1Q_0$、$\bar Q_3Q_2Q_1Q_0$、$Q_3\bar Q_2\bar Q_0$。
或阵列：$D_0$ 接第 1 项；$D_1$ 接第 2、3 项；$D_2$ 接第 4、5、6 项；$D_3$ 接第 7、8 项。
器件规格：PLA 需 4 输入、8 乘积项、4 输出；4 个 D 触发器共用时钟 $CP$（同步计数）。
注：与教材例 8.10 的异或式等价：$D_1=Q_1\oplus Q_0\bar Q_3$，$D_2=Q_2\oplus Q_0Q_1$，$D_3=Q_3\oplus(Q_0Q_3+Q_0Q_1Q_2)$。
结论：8 个乘积项实现 8421 BCD 同步计数器，或阵列按 $D_0$:1、$D_1$:2–3、$D_2$:4–6、$D_3$:7–8 连接。

</details>

### E8 PAL16R8 实现 1111 序列检测器（教材 11.15）●

**题干**　试用 PAL16R8 实现 1111 序列检测器。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：1111 可重叠检测，用 2 个 D 触发器记忆已连续收到的 1 的个数，$Q_1Q_0=00,01,10,11$ 分别表示连续收到 0、1、2、3 个 1；PAL16R8 的寄存器输出经与阵列反馈，可作状态变量。
状态表（$X$ 为串行输入，$Z$ 为 Mealy 输出）：

| $Q_1Q_0$ | $X=0$（次态/$Z$） | $X=1$（次态/$Z$） |
|---|---|---|
| 00 | 00/0 | 01/0 |
| 01 | 00/0 | 10/0 |
| 10 | 00/0 | 11/0 |
| 11 | 00/0 | 11/1 |

由表（4 个状态全用，无无关项）得
$$
D_1=X(Q_1+Q_0)=XQ_1+XQ_0,\qquad D_0=X(\bar Q_0+Q_1)=X\bar Q_0+XQ_1
$$
$$
Z=XQ_1Q_0
$$
乘积项共 4 条：$XQ_1$、$XQ_0$、$X\bar Q_0$、$XQ_1Q_0$。
与阵列接法：$D_1$ 接 $XQ_1$、$XQ_0$；$D_0$ 接 $X\bar Q_0$、$XQ_1$；$Z$ 接 $XQ_1Q_0$。
器件：PAL16R8 为 8 路寄存器输出、每路 8 条乘积线；取 2 路作 $Q_1,Q_0$（$D_1,D_0$ 经寄存器输出并反馈），$Z$ 为 Mealy 输出，用组合输出宏单元实现。
结论：$D_1=X(Q_1+Q_0)$、$D_0=X(\bar Q_0+Q_1)$、$Z=XQ_1Q_0$；4 个状态全部使用，无无效态，不存在自启动问题。

![图 figE8](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/22be76a50357c316399151bd369931e2.svg)

</details>

### E9 【真题】PAL16L8 实现逻辑函数（2019–2020 二 四(2)）★

**题干**　用 PAL16L8 实现 B14 中的逻辑函数 $F=\overline{\bar ACD+\bar AB\bar C+A\bar B\bar C+ABC}$，给出设计过程并画出阵列连接图。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="success"><strong>解答</strong></summary>

依据：B14 已得 $F=\bar A\bar B\bar C+\bar A\bar BC\bar D+\bar ABC\bar D+A\bar BC+AB\bar C=\sum m(0,1,2,6,10,11,12,13)$（变量序 $ABCD$）。
PAL16L8 的或阵列固定、输出低有效（反相），故先求 $\bar F$ 的与或式：
$$
\bar F=\sum m(3,4,5,7,8,9,14,15)=\bar ACD+\bar AB\bar C+A\bar B\bar C+ABC
$$
取反得「与或非」式：
$$
F=\overline{\bar ACD+\bar AB\bar C+A\bar B\bar C+ABC}
$$
校验：$\bar ACD\to m_3,m_7$；$\bar AB\bar C\to m_4,m_5$；$A\bar B\bar C\to m_8,m_9$；$ABC\to m_{14},m_{15}$，恰为 $\bar F$ 的全部最小项。
编程：4 个与项 $\bar ACD$、$\bar AB\bar C$、$A\bar B\bar C$、$ABC$ 依次接入第 1 路输出的 4 条乘积线，输出端经反相即得 $F$。
输入接法：$A,B,C,D$ 经缓冲器/反相器送入与阵列（原变量、反变量各一条竖线），其余输入与其余 7 路输出不用。
器件规格：PAL16L8 为 16 输入（10 专用 + 6 反馈）、8 路低有效输出，每路 8 条乘积线（1 条作三态使能，逻辑可用 7 条）；本设计用 4 条，满足。
结论：$\bar F$ 的 4 个与项直接编程到第 1 路输出的 4 条乘积线，输出反相后即为 $F$，无需外加门电路。

![图 figE9](https://izwarm-obsidian.s3.su.bcebos.com/2026/12/3826e3c51be27701381a758ad0ad807a.svg)

</details>

---

## F 考场速查

### F1 设计题通用流程（照抄即可）

| 类型 | 步骤 | 每步产出 |
|---|---|---|
| **门电路级组合** | ① 文字 → 真值表（不允许组合当 ×）② 卡诺图化简（多输出先找公共项）③ 按门型变换：与非-与非 / 或非-或非 / 与或非 ④ 画图（注意反相器也算门）⑤ 查冒险、加冗余项 | 真值表、最简式、变换式、逻辑图 |
| **MSI 组合** | ① 写出 $\sum m$ ② 选器件：74138 → $\bar Y_i$ 进与非门；74151 → 降维表定 $D_i$；74283 → 判修正条件；7485 → 直接比 | 最小项、引脚接法表、电路图 |
| **触发器级时序** | ① 状态图（原始 → 化简 → 编码）② 状态表 ③ 选触发器填驱动表（D：$D=Q^{n+1}$；JK：$0\to0:0\times$、$0\to1:1\times$、$1\to0:\times1$、$1\to1:\times0$）④ 卡诺图求驱动/输出方程 ⑤ **查无效态能否进入主循环** | 状态表、驱动方程、输出方程、自启动结论 |
| **MSI 时序** | ① 定模值 $N$ ② 选方案：单级 74161/160 → 清零法译 $S_N$ / 置数法译 $S_{N-1}$；多级 → 同步级联 $CO\to ET$ ③ 写 $\bar CR$ / $\bar LD$ / $D$ / $S_1S_0$ ④ 写状态循环 | 译码式、接法、状态循环 |
| **PLD** | ① 真值表/状态表 ② 化简成与或式 ③ 数乘积项个数（共享）④ 填与阵列、或阵列 ⑤ 标输入/输出 | 乘积项表、阵列图 |

### F2 易错点清单

- **与非门实现**：只有原变量时别忘了反相器也要用与非门（输入并接）。
- **或非门实现**：输出要「或」时，得先用或非门出最小项（带非号），末级用或门；或全用或非门两次取反。
- **74151 降维**：每个地址 $k$ 要把 $D_k=0$ 和 $D_k=1$ 各代一遍，得到 $0/1/D/\bar D$ 四种之一，不能凭印象。
- **74138**：输出是**低有效**，所以 $F=\sum m$ 对应「$\bar Y_i$ 进与非门」；若用或门则要再接反相器。
- **74153**：使能 $\bar E$ 低有效，$A=0$ 时第一组工作，输出要分别与 $\bar A$、$A$ 相与再或。
- **D 触发器**：$D_i=Q_i^{n+1}$，无需驱动表；**JK** 一定要列驱动表，别用 $Q^{n+1}$ 直接当 $J$。
- **自启动**：必须把每个无效态代入**状态方程**（不是驱动方程）算次态，逐个写明去向；只要有一个无效态进不了主循环就「不能自启动」。
- **74161/163**：$\overline{CR}$ 是**异步**清零（译 $S_N$，有瞬态毛刺），$\overline{LD}$ 是**同步**置数（译 $S_{N-1}$，$D=0$）；74163 的 $\overline{CR}$ 是**同步**清零，所以模 193 译 $S_{192}$ 时要等下一个沿。
- **74194**：$S_1S_0=01$ 右移（$D_{SR}\to Q_0$），$10$ 左移（$D_{SL}\to Q_3$），别记反。
- **环形/扭环**：环形计数器全 0 锁死、**不能自启动**，必须另加全 0 校正或并行置数。
- **PLA/PAL**：PAL 或阵列固定，每个输出项数不能超；PAL16L8 输出**反相**（低有效），要写 $\bar F$ 的与或式。

### F3 三张必背表

**① 74138 使能**：$S_1=1$、$\bar S_2=\bar S_3=0$ 时工作；输出 $\bar Y_i=\overline{m_i}$。

**② 74151**：$\bar S=0$ 工作，$W=\sum D_i m_i(A_2A_1A_0)$，$\bar W=\overline W$。

**③ JK 驱动表**

| $Q^n\to Q^{n+1}$ | $J$ | $K$ |
|---|---|---|
| $0\to0$ | 0 | × |
| $0\to1$ | 1 | × |
| $1\to0$ | × | 1 |
| $1\to1$ | × | 0 |

---

## 相关

- [期中复习（一）](/notes/signals/dcs/midterm-review-1/) —— 器件组合与扩展专项（283 加减/码制转换、74138 扩展、74148 级联、7485 级联）
- [第5章 组合逻辑电路的分析与设计](/notes/signals/dcs/ch5/)
- [第6章 常用的组合逻辑功能器件](/notes/signals/dcs/ch6/)
- [第8章 时序逻辑电路的分析与设计](/notes/signals/dcs/ch8/)
- [第9章 常用的时序逻辑电路模块](/notes/signals/dcs/ch9/)
- [第11章 可编程逻辑器件](/notes/signals/dcs/ch11/)
- [第13章 数字系统设计](/notes/signals/dcs/ch13/)
- [《数字电路与系统》李文渊第2版 习题&解答](/notes/signals/dcs/dcs-exercises/)

> <img class="callout-badge" src="/media/icons/note.svg" alt="note">**图片来源**
> 本笔记插图均为 TikZ 重绘的白线 SVG（`figs/design_review/`），经图床上传；题 8.51、8.54 题干图与 9.7、9.12、9.31、9.32 解答图直接复用第 8、9 章笔记已有插图。

