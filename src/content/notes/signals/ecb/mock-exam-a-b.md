---
title: "电子电路基础 模拟卷 A B（4.4 及以前）"
slug: "signals/ecb/mock-exam-a-b"
description: "两卷逐段对应：同一段考同一块知识，但题型互补（A 偏计算，B 偏推导与设计）。"
publishDate: "2026-11-24"
createdAt: "2026-11-24T00:00:00Z"
tags: ["signals","electronics","exercise"]
series: ["Signals","电子电路基础"]
---

# 电子电路基础 模拟卷 A / B（4.4 及以前）

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**组卷依据**
> 题源：《电子线路 线性部分》第5版 学习指导与习题详解。取第1章（晶体二极管）、第3章（场效应管，含 3.4 MOS 门电路）、第4章 4.1–4.4（放大器基础、差分放大器、电流源）。
> **不含**多级／组合放大器（4-28、4-30、4-31），**不含** 4.5 频率响应与噪声。每卷 100 分 + 附加题 10 分，建议 120 min。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/document.svg" alt="abstract"><strong>组卷顺序</strong></summary>

一、二极管计算 → 二、MOS 门电路 → 三、三极管放大器 → 四、MOS 管放大器 → 五、电流源、差分等组合的放大器电路 → 附加题。

</details>

## 一、双向细目表（两卷对照）

| 段 | 考点 | A 卷 | B 卷 |
| --- | --- | --- | --- |
| 一 | 二极管：小信号模型 / 限幅 / 钳位 / 大信号 | 1-19、1-22 | 1-20、1-23 |
| 二 | MOS 门电路：分析 / 设计 | 3-18 | 3-19 |
| 三 | BJT 组态性能 / 有源负载 | 4-11、4-19(a) | 4-16、4-14 |
| 四 | MOS 单管 / 集成 MOS | 4-8、4-10 | 4-9、4-6 |
| 五 | 差放 / 电流源 | 4-38、4-47 | 4-55、4-34 |
| 附加 | 识图改错 / 画三类图 | 4-1 | 4-7 |

- 两卷逐段对应：同一段考同一块知识，但题型互补（A 偏计算，B 偏推导与设计）。
- 分值分布一致：20 / 10 / 28 / 22 / 20，附加 10。

  ---

## A 卷

### 一、二极管计算（20 分，建议 20 min）

**1.（8 分）** 二极管电路如图 P1-19，已知 $V_{D(on)}=0.25\ \mathrm{V}$、$R_D=7\ \Omega$、$r_S=2\ \Omega$、$V_{DD}=1\ \mathrm{V}$、$v_s=20\sin\omega t\ \mathrm{mV}$。求流过二极管的电流 $i_D=I_{DQ}+i_d$。

**2.（12 分）** 双向限幅电路如图 P1-22，二极管 $V_{D(on)}=0.7\ \mathrm{V}$、$R_D=100\ \Omega$。

- （1）画出 $v_o$–$v_i$ 限幅特性曲线，标出转折点与各段斜率；
- （2）若 $v_i=5\sin\omega t\ \mathrm{V}$，画 $v_o$ 波形并标出峰值。

### 二、MOS 门电路（10 分，建议 10 min）

**3.（10 分）** 电路如图 P3-18。

- （1）说明 NMOS 与 PMOS 的连接关系如何对应「与」「或」；
- （2）写出输出逻辑表达式。

### 三、三极管放大器（28 分，建议 35 min）

**4.（20 分）** 共射放大器如图 P4-11，各电容对信号短路。已知 $\beta=200$、$V_{BE(on)}=0.7\ \mathrm{V}$、$\lvert V_A\rvert=150\ \mathrm{V}$。

- （1）画直流通路、交流通路与小信号等效电路；
- （2）求 $R_i'$、$R_o$、$A_i$、$A_v$、$A_{vs}$；
- （3）求最大电压增益极限 $A_{v\max}$，并说明其物理含义。

  **5.（8 分）** 有源负载共射放大器如图 P4-19(a)，$C_E$ 对交流短路。导出输出电阻 $R_o$ 的表达式，并说明 $T_2$ 管为何能提高增益。

### 四、MOS 管放大器（22 分，建议 30 min）

**6.（12 分）** 共源放大电路如图 P4-8，$g_m=1\ \mathrm{mS}$、$r_{ds}=200\ \mathrm{k\Omega}$。

- （1）画小信号等效电路；
- （2）求 $A_v$、$R_i$、$R_o'$、$R_o$，并说明 $R_o'$ 为何远大于 $r_{ds}$。

  **7.（10 分）** 共漏放大电路如图 P4-10，设 $r_{ds}$ 与 $R_L$ 的作用忽略不计。推导 $A_{vs}$、$R_i$、$R_o$ 的表达式。

### 五、电流源、差分等组合的放大器（20 分，建议 25 min）

**8.（12 分）** 差分放大器如图 P4-38，$\beta=100$、$V_{BE(on)}=0.7\ \mathrm{V}$、$R_L=10\ \mathrm{k\Omega}$、$r_{ce}$ 可忽略。

- （1）画差模、共模交流通路；
- （2）求 $R_{id}$、$R_{od}$、$A_{vd}$、$R_{ic}$、$R_{oc}$、$A_{vc}$、$K_{CMR}$。

  **9.（8 分）** 比例式电流源如图 P4-47，各管特性一致，$V_{BE(on)}=0.7\ \mathrm{V}$、$\beta=100$、$\lvert V_A\rvert=120\ \mathrm{V}$。求 $I_{C1}$、$I_{C3}$ 与 $T_3$ 侧输出交流电阻 $R_{o3}$。

### 附加题（10 分）

**10.** 改正图 P4-1 四个放大电路的错误，并指出各电路采用的器件名称与组态。

---

## B 卷

### 一、二极管计算（20 分，建议 20 min）

**1.（9 分）** 二极管电路如图 P1-20，$V_{D(on)}=0.7\ \mathrm{V}$、$R_D=0$、$r_S=5\ \Omega$、$v_s=10\sin\omega t\ \mathrm{mV}$。

- （1）求图 (a) 中的 $V$、$I$；
- （2）图 (b) 中 $C$ 对交流短路、$R=50\ \Omega$，分别求 $I_D=1\ \mathrm{mA}$ 与 $0.1\ \mathrm{mA}$ 时的 $v_o$。

  **2.（11 分）** 负峰钳位电路如图 P1-23，电容初始电压为零，$V_m=15\ \mathrm{V}$、$V_{D(on)}=0.7\ \mathrm{V}$。

- （1）画出 $v_o$ 波形；
- （2）求电容两端最终电压与输出正峰值，并解释「钳位」的实质。

### 二、MOS 门电路（10 分，建议 10 min）

**3.（10 分）** 用 CMOS 电路实现 $F=\overline{(A+C)(B+D)}$。

- （1）画出电路；
- （2）说明 NMOS 与 PMOS 的对偶接法。

### 三、三极管放大器（28 分，建议 35 min）

**4.（16 分）** 共集放大器如图 P4-16，$I_{CQ}=1\ \mathrm{mA}$、$\beta=100$、$\lvert V_A\rvert=100\ \mathrm{V}$。

- （1）画交流通路，求 $R_i$、$R_o$、$A_v$、$A_{vs}$；
- （2）当 $R_L$ 由 $2\ \mathrm{k\Omega}$ 改为 $0.5\ \mathrm{k\Omega}$，重求 $A_{vs}$ 并比较。

  **5.（12 分）** 共基放大器基极接 $R_B$，交流通路如图 P4-14，$r_{ce}$ 忽略。

- （1）画小信号等效电路；
- （2）写出 $R_i$、$R_o$、$A_i$、$A_{vs}$ 的表达式。

### 四、MOS 管放大器（22 分，建议 30 min）

**6.（12 分）** 共栅放大电路如图 P4-9，$g_m=1.5\ \mathrm{mS}$、$r_{ds}=100\ \mathrm{k\Omega}$、$v_s=5\ \mathrm{mV}$。

- （1）画小信号等效电路（先做戴维宁等效）；
- （2）求 $v_o$，并说明用完整等效电路与用近似公式两种做法的差别。

  **7.（10 分）** 电路如图 P4-6，图 (a) 为 N 沟道 JFET（$V_{GS(\mathrm{off})}=-2\ \mathrm{V}$、$I_{DSS}=5\ \mathrm{mA}$），图 (b) 为 N 沟道 DMOS（$V_{GS(\mathrm{th})}=-2\ \mathrm{V}$、$\mu_nC_{ox}W/(2l)=0.6\ \mathrm{mA/V^2}$）。分别求 $V_{GSQ}$、$I_{DQ}$、$V_{DSQ}$，并舍去不合理的根。

### 五、电流源、差分等组合的放大器（20 分，建议 25 min）

**8.（12 分）** 差分放大器如图 P4-55，各管 $\beta=100$、$\lvert V_A\rvert=100\ \mathrm{V}$、$V_{BE(on)}=0.7\ \mathrm{V}$、$r_{bb'}\approx0$；MOS 管 $\mu_nC_{ox}W/(2l)=0.5\ \mathrm{mA/V^2}$、$V_{GS(\mathrm{th})}=2\ \mathrm{V}$。

- （1）求 $T_1$、$T_2$ 的静态工作点电流；
- （2）求 $R_{id}$、$R_{od}$、$A_{vd}$（$C_C$ 为隔直电容）。

  **9.（8 分）** MOSFET 差分放大器如图 P4-34，$I_{SS}=25\ \mu\mathrm{A}$、$V_{GS(\mathrm{th})}=1\ \mathrm{V}$、$W=120\ \mu\mathrm{m}$、$l=6\ \mu\mathrm{m}$、$\mu_nC_{ox}=20\ \mu\mathrm{A/V^2}$。求 $V_{GSQ}$、$g_m$、$\lvert V_{ID}\rvert_{\max}$。

### 附加题（10 分）

**10.** 各放大电路如图 P4-7，电容对信号短路。分别画出三组电路的直流通路、交流通路与小信号等效电路。

---

## 二、答案要点与评分

### A 卷

| 题 | 关键结果 | 评分点 |
| --- | --- | --- |
| 1 | $I_{DQ}=\dfrac{1-0.25}{50+7}=13.16\ \mathrm{mA}$；$r_j=V_T/I_{DQ}\approx2\ \Omega$；$i_d=\dfrac{20\sin\omega t}{2+2+50}\approx0.37\sin\omega t\ \mathrm{mA}$ | 大信号模型代换 2 分；$I_{DQ}$ 2 分；$r_j$ 2 分；$i_d$ 2 分 |
| 2 | 转折点 $\pm(3+0.7)=\pm3.7\ \mathrm{V}$；限幅段斜率 $\dfrac{R_D}{R+R_D}=0.019$；$V_{o\max}=\pm3.725\ \mathrm{V}$ | 转折点 4 分；分段写 $v_o$ 4 分；波形 4 分 |
| 3 | $F=\overline{AB+CD}$ | 串联→与、并联→或 5 分；PMOS 对偶 2 分；表达式 3 分 |
| 4 | $I_{CQ}=1.15\ \mathrm{mA}$；$r_{b'e}=4.52\ \mathrm{k\Omega}$；$g_m=44.28\ \mathrm{mS}$；$r_{ce}=130.43\ \mathrm{k\Omega}$；$R_i'=4.52\ \mathrm{k\Omega}$、$R_i=3.11\ \mathrm{k\Omega}$；$R_o\approx4\ \mathrm{k\Omega}$；$A_i=110.19$；$A_v=-35.42$；$A_{vs}=-26.8$；$A_{v\max}=-5769$ | 三图 6 分；Q 点 3 分；参数 4 分；$R_i,R_o$ 4 分；$A_i,A_v,A_{vs}$ 5 分；$A_{v\max}$ 2 分 |
| 5 | $R_o=r_{ce1}\parallel r_{ce2}$ | 两管各自输出电阻 4 分；并联 2 分；增益解释 2 分 |
| 6 | $A_v=-\dfrac{g_mR_D}{1+g_mR_{S1}}\approx-0.33$；$R_i=1075\ \mathrm{k\Omega}$；$R_o'=(1+g_mr_{ds})R_{S1}+r_{ds}=602\ \mathrm{k\Omega}$；$R_o\approx9.84\ \mathrm{k\Omega}$ | 等效电路 4 分；$A_v$ 3 分；$R_i$ 2 分；$R_o'$ 3 分 |
| 7 | $R_i=R_1+R_3+R_1R_3\dfrac{g_m}{1+g_mR_2}$；$A_v=\dfrac{R_3+g_m\left(R_1R_2+R_2R_3+R_1R_3\right)}{R_1+R_3+g_m\left(\cdots\right)}$；$R_o=\dfrac{\left(R_1+R_s\right)\parallel\left(R_3+R_2\right)}{1+g_m\left(\frac{R_1R_3}{R_1+R_s+R_3}+R_2\right)}$ | 每式 3 分，$R_o$ 4 分 |
| 8 | $R_{id}=10.1\ \mathrm{k\Omega}$；$R_{od}=10.2\ \mathrm{k\Omega}$；$A_{vd}=-50.5$；$R_{ic}=1.04\ \mathrm{M\Omega}$；$R_{oc}=5.1\ \mathrm{k\Omega}$；$A_{vc}=-0.5$；$K_{CMR}=50.5$ | 两条交流通路 4 分；差模三项 4 分；共模三项 3 分；$K_{CMR}$ 1 分 |
| 9 | $I_{C2}=2\ \mathrm{mA}$；$I_{C1}=1.13\ \mathrm{mA}$；$I_{C3}=3.33\ \mathrm{mA}$；$R_{o3}\approx1.017\ \mathrm{M\Omega}$ | 参考电流 3 分；比例 2 分；$R_{o3}$ 3 分 |
| 附 | 4-1 的四处错：极性、旁路电容短路基极、$R_1$ 不能正偏、栅极悬空 | 每图 2.5 分 |

### B 卷

| 题 | 关键结果 | 评分点 |
| --- | --- | --- |
| 1 | (1) $V=4.24\ \mathrm{V}$、$I=0.212\ \mathrm{mA}$；(2) $I_D=1\ \mathrm{mA}$ 时 $r_j=26\ \Omega$、$v_o=3.827\sin\omega t\ \mathrm{mV}$；$0.1\ \mathrm{mA}$ 时 $r_j=260\ \Omega$、$v_o=8.41\sin\omega t\ \mathrm{mV}$ | 戴维宁 3 分；$V,I$ 3 分；两个 $v_o$ 各 1.5 分 |
| 2 | 负峰钳位在 $-0.7\ \mathrm{V}$；$V_{C}=V_m-0.7=14.3\ \mathrm{V}$；正峰 $2V_m-0.7=29.3\ \mathrm{V}$ | 波形 6 分；$V_C$ 2 分；正峰 2 分；解释 1 分 |
| 3 | NMOS：$A,C$ 并联、$B,D$ 并联，两支路串联；PMOS 对偶 | 电路 6 分；对偶说明 4 分 |
| 4 | $r_{b'e}=2.6\ \mathrm{k\Omega}$；$R_i'=118.75\ \mathrm{k\Omega}$、$R_i=15.86\ \mathrm{k\Omega}$；$R_o=35.13\ \Omega$；$A_v=0.98$、$A_{vs}=0.92$；$R_L=0.5\ \mathrm{k\Omega}$ 时 $R_i'=45.02\ \mathrm{k\Omega}$、$A_{vs}=0.87$ | 交流通路 3 分；第一问 8 分；第二问 4 分；比较 1 分 |
| 5 | $R_i=\dfrac{R_B+r_{b'e}}{1+\beta}$；$R_o\to\infty$；$A_i=-\alpha$；$A_{vs}=\dfrac{\beta R_L}{R_B+r_{b'e}+(1+\beta)R_s}$ | 等效电路 4 分；每式 2 分 |
| 6 | 戴维宁 $v_s'\approx4.29\ \mathrm{mV}$、$R_s\approx0.43\ \mathrm{k\Omega}$、$R_L'=8\ \mathrm{k\Omega}$；完整解 $v_o\approx29.89\ \mathrm{mV}$；公式解 $29.04\ \mathrm{mV}$ | 等效电路 + 戴维宁 5 分；$v_o$ 5 分；两种做法比较 2 分 |
| 7 | (a) $V_{GSQ}=-0.75\ \mathrm{V}$、$I_{DQ}=1.94\ \mathrm{mA}$、$V_{GDQ}=11\ \mathrm{V}$；(b) $V_{GSQ}=-468\ \mathrm{mV}$、$I_{DQ}=1.41\ \mathrm{mA}$、$V_{GDQ}=8.55\ \mathrm{V}$ | 每图 5 分（方程 2、舍根 2、结果 1） |
| 8 | $I_{CQ1}=I_{CQ2}=1\ \mathrm{mA}$；$R_{id}=2\left(2.6+0.5\right)=6.2\ \mathrm{k\Omega}$；$R_{od}=50\ \mathrm{k\Omega}$；$A_{vd}=268.82$ | Q 点 3 分；$R_{id}$ 3 分；$R_{od}$ 3 分；$A_{vd}$ 3 分 |
| 9 | $V_{GSQ}=1.25\ \mathrm{V}$；$g_m=0.1\ \mathrm{mS}$；$\lvert V_{ID}\rvert_{\max}=353.6\ \mathrm{mV}$ | $I_D=I_{SS}/2$ 3 分；$V_{GSQ}$ 3 分；$g_m$ 2 分；限幅 2 分 |
| 附 | 三组各画三类图：直流（$C$ 开路）、交流（大 $C$ 短路、电源短路）、小信号（逐脚接入模型） | 每组 3 分，电极标注 1 分 |

## 三、使用说明

- **限时**：120 min 完成后 100 分部分；附加题另给 15 min。
- **评分线**：≥85 可直接进入真题；70–84 回看对应章节例题；<70 先做 [电子电路基础 习题分类 第4章](/notes/signals/ecb/exercise-ch4/) 的轮一、轮二。
- **错题归因**：每题错在哪一步，回到 [电子电路基础 公式背诵表 4.1-4.4](/notes/signals/ecb/formula-sheet-4-1/) 的对应小节；二极管与 MOS 门电路的公式在教材第 1、3 章，不在该表内。
- **两卷的关系**：A 卷偏算，B 卷偏推与设计。先做 A 卷定位薄弱段，再用 B 卷的同一段补同知识点的另一种题型。

## 四、题源行号

题图均在《电子线路 线性部分》第5版 学习指导与习题详解的 OCR 稿中，按下列行号可直达题干与解答：

| 题号 | 行 | 题号 | 行 |
| --- | --- | --- | --- |
| 1-19 | 639 | 4-1 | 2821 |
| 1-20 | 672 | 4-6 | 2945 |
| 1-22 | 741 | 4-7 | 3014 |
| 1-23 | 780 | 4-8 | 3061 |
| 3-18 | 2567 | 4-9 | 3113 |
| 3-19 | 2573 | 4-10 | 3172 |
| 4-11 | 3218 | 4-14 | 3359 |
| 4-16 | 3447 | 4-19 | 3531 |
| 4-34 | 4118 | 4-38 | 4216 |
| 4-47 | 4516 | 4-55 | 4802 |

> <img class="callout-badge" src="/media/icons/lightbulb.svg" alt="tip">**卷面提醒**
> 五段的分值比是 20 : 10 : 28 : 22 : 20，放大器两块（三、四）合计 50 分，是唯一值得花一半时间的地方；二极管与门电路各只占一成，不要恋战。

## 一句话

> 两卷同构不同题：A 卷考「会不会算」，B 卷考「会不会推」；五段顺序即复习顺序，段段对应一张公式表小节。

