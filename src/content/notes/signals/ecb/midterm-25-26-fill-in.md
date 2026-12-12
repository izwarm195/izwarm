---
title: "电子电路基础 25-26 期中选填 批改与加练"
slug: "signals/ecb/midterm-25-26-fill-in"
description: "得分：10/10 题，15/15 分。全对。"
publishDate: "2026-11-24"
createdAt: "2026-11-24T00:00:00Z"
updatedDate: "2026-11-24T10:45:31"
tags: ["signals","electronics","exam"]
series: ["Signals","电子电路基础"]
---

# 电子电路基础 25-26 期中（选填）批改 + 加练三套

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**依据**
> 原卷：`D:\搞学术\大二暑\SEU\DC&AC\AC\考试\信息模电25-26期中（部分）.pdf`（一、填空选择题，10 题 15 分）。原题文字照原卷录入，第 10 题图已转存图床。
> 加练 A/B 卷覆盖原卷 1–9 题考点（不含第 10 题 MOS 数字逻辑）；C 卷打的是本卷未涉及考点。

## 一、批改结果

**得分：10/10 题，15/15 分。全对。**

| 题号 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 判定 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

下面逐题列出**原题、你的答案、判定与机理**（确认不是蒙对）。

### 第 1 题　两种导电电流

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 半导体有两种导电电流：电场作用下产生的 ＿＿＿ 电流和非平衡载流子浓度差作用下产生的 ＿＿＿ 电流。

**你的答案**：漂移，扩散 ｜ **判定**：✅ ｜ **标准答案**：漂移，扩散

漂移 = 电场驱动（$J=\sigma E$）；扩散 = 浓度梯度驱动（$J=-qD\frac{\mathrm dn}{\mathrm dx}$）。记法：PN 结内建电场里的是漂移，正偏注入、基区输运靠的是扩散。

### 第 2 题　杂质半导体类型

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 在硅中掺入五价元素磷形成的杂质半导体称为（　）。
> A. N 型半导体　B. P 型半导体　C. 本征半导体

**你的答案**：A ｜ **判定**：✅ ｜ **标准答案**：A（N 型）

五价磷 = 施主 → 多子为电子 → N 型。判据只看"多子是谁"，与掺杂浓度无关。

### 第 3 题　饱和区中 $V_{BC}$ 增大对电流的影响

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 当 NPN 型晶体三极管两个结均加正偏电压，晶体三极管工作在饱和模式时，随着集电结正偏电压 $V_{BC}$ 的增大，集电极电流 $I_C$ 和发射极电流 $I_E$ ＿＿＿，基极电流 $I_B$ 将大大增加。
> A. 迅速增加　B. 迅速减小　C. 基本不变

**你的答案**：C ｜ **判定**：✅ ｜ **标准答案**：C（基本不变）

饱和区里 $I_C$ 由 $V_{BE}$ 定，不由 $V_{BC}$ 定。$V_{BC}$ 继续正偏加深，只是让集电结向基区多注入空穴（NPN），这部分全走基极，所以 $I_B$ 大增而 $I_C$、$I_E$ 基本不变。关键是"两个结都正偏 ≠ 电流失控"。

### 第 4 题　CE 饱和压降

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 若 NPN 管的 BE 结导通电压为 0.6 V，BC 结导通电压为 0.4 V，该 NPN 管的 CE 饱和电压为 ＿＿＿ V。

**你的答案**：0.2 ｜ **判定**：✅ ｜ **标准答案**：0.2 V

$V_{CE(sat)}=V_{BE(on)}-V_{BC(on)}=0.6-0.4=0.2\ \mathrm V$。这个式子建议直接背，比"0.2/0.3 V"这类经验值可靠——题目给出两个结的导通电压就是在提示用它。

### 第 5 题　输出特性上翘的成因

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 在三极管输出特性曲线的放大区中，$i_B$ 不变时，$i_C$ 随着 $v_{CE}$ 的增加而略微增加，这是由三极管的 ＿＿＿ 效应引起的。

**你的答案**：基区宽度调制 ｜ **判定**：✅ ｜ **标准答案**：基区宽度调制（Early 效应）

$v_{CE}\uparrow$ → 集电结耗尽层变宽 → 有效基区变窄 → $I_C$ 略增，输出特性上翘。等价参数 $r_{ce}=V_A/I_{CQ}$。

### 第 6 题　静态点偏移与失真类型

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 设计 NPN 三极管偏置电路时，若输出端集电极直流电压 $V_{CQ}$ 偏高，容易引起 ＿＿＿ 失真（饱和/截止）。

**你的答案**：截止 ｜ **判定**：✅ ｜ **标准答案**：截止

正确姿势：先看 $V_{CQ}$ 高低定 Q 点位置，再看信号把管子推向哪边。$V_{CQ}$ 偏高 → $V_{CEQ}$ 大 → Q 点靠**截止**区 → 输入使 $I_C$ 减小（$v_{CE}$ 增大）的那半周被削 → 截止失真。别记成"电压高 = 截止"这种口诀，要过一遍"Q 点靠哪边"。

### 第 7 题　N 沟道 EMOS 的电压极性

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> N 沟道 EMOS 管正常工作时，$V_{GS}$ 的极性为（　），$V_{DS}$ 的极性为（　）。
> A. 正　B. 负　C. 可正可负　D. 不确定

**你的答案**：A；A ｜ **判定**：✅ ｜ **标准答案**：A；A（均为正）

$V_{GS}>0$（且大于 $V_T$）才反型出沟道；$V_{DS}>0$ 让电子从源漂到漏。

### 第 8 题　P 沟道 FET 的载流子

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> P 沟道场效应管，当外加负值 $V_{DS}$ 电压时，源区中的 ＿＿＿（空穴/电子）将漂移到漏区，形成漏极电流。

**你的答案**：空穴 ｜ **判定**：✅ ｜ **标准答案**：空穴

P 沟道 + $V_{DS}<0$ → 源极电位高于漏极 → 多子**空穴**由源漂向漏。判据：永远问"多子是谁、往哪边被电场推"。

### 第 9 题　差模与共模分解

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 一差分放大器的两个输入信号为：$v_{i1}=50\ \mathrm{mV}$，$v_{i2}=-20\ \mathrm{mV}$，则其差模信号为 ＿＿＿，共模信号为 ＿＿＿。

**你的答案**：70 mV；15 mV ｜ **判定**：✅ ｜ **标准答案**：70 mV；15 mV

$v_{id}=v_{i1}-v_{i2}=50-(-20)=70\ \mathrm{mV}$；$v_{ic}=\frac{v_{i1}+v_{i2}}{2}=\frac{50-20}{2}=15\ \mathrm{mV}$。差模取差、共模取平均，别把 70 再除一次。

### 第 10 题　CMOS 逻辑电路

> <img class="callout-badge" src="/media/icons/circled-question.svg" alt="question">**原题**
> 右图所示 CMOS 逻辑电路的逻辑表达式为（　）。
> A. $F=\overline{AB+CD}$　B. $F=\overline{AB(C+D)}$　C. $F=\overline{(A+B)CD}$

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/11/2862ddd192144906ec6ae3250ceaa0af.jpg" /></div>

<div style="text-align:center">题一10图</div>

**你的答案**：B ｜ **判定**：✅ ｜ **标准答案**：B，$F=\overline{AB(C+D)}$

图判读：下拉网络 =（A、B 串联）再与（C、D 并联）串联 → 导通条件 $AB(C+D)$；上拉网络是其对偶（A∥B 与 C、D 串联）。故 $F=\overline{AB(C+D)}$。

---

## 二、A 卷（同考点，去掉第 10 题 MOS 数字逻辑）

> 覆盖原卷第 1–9 题的九个考点，共 9 题。

1. PN 结内建电场作用下，P 区空穴向 N 区的运动属于 ＿＿＿ 运动；由载流子浓度差引起的运动属于 ＿＿＿ 运动。
2. 在硅中掺入三价元素硼，形成的杂质半导体称为 ＿＿＿ 型半导体，其多数载流子是 ＿＿＿。
3. 某 NPN 管两结均正偏、工作在饱和区。若继续增大 $V_{BC}$，则 $I_C$ 和 $I_E$ ＿＿＿，$I_B$ ＿＿＿。（填"增大/减小/基本不变"）
4. 某 PNP 管 BE 结导通电压 0.7 V，BC 结导通电压 0.5 V，则 $|V_{CE(sat)}|=$ ＿＿＿ V。
5. 三极管输出特性在放大区随 $v_{CE}$ 增大而略微上翘，该现象称为 ＿＿＿ 效应；与之对应的参数是 ＿＿＿（写符号或名称）。
6. 共射放大电路静态工作点 $V_{CEQ}$ 偏低时，输入信号增大首先出现 ＿＿＿ 失真；为消除它应把基极偏置电阻 $R_B$ ＿＿＿（增大/减小）。
7. N 沟道增强型 MOSFET 的 $V_T=2\ \mathrm V$。$V_{GS}=1.5\ \mathrm V$ 时管子处于 ＿＿＿ 状态；$V_{GS}=4 \mathrm V$、$V_{DS}=0.5 \mathrm V$ 时工作在 ＿＿＿ 区。
8. P 沟道增强型 MOSFET 导通的条件是 $V_{GS}$ ＿＿＿ $V_T$（$V_T$ 为负值，填">"或"<"）；导通后漏极电流由 ＿＿＿ 从源区漂移到漏区形成。
9. 差分放大器两输入为 $v_{i1}=25\ \mathrm{mV}$、$v_{i2}=5\ \mathrm{mV}$，则差模信号为 ＿＿＿，共模信号为 ＿＿＿。

### A 卷答案

1. 漂移；扩散
2. P；空穴
3. 基本不变；增大 —— 与第 3 题同源：饱和区 $I_C$ 受 $V_{BE}$ 控制，$V_{BC}$ 加深只增加基极复合/注入电流。
4. $0.7-0.5=0.2\ \mathrm V$ —— PNP 写成 $|V_{CE}|=|V_{EB}|-|V_{CB}|$，形式与 NPN 完全一致。
5. 基区宽度调制（Early）；$r_{ce}=V_A/I_{CQ}$（或 Early 电压 $V_A$）
6. 饱和；增大 —— $R_B$ 增大 → $I_{BQ}$ 减小 → $I_{CQ}$ 减小 → $V_{CEQ}$ 抬高，Q 点离开饱和区。
7. 截止（$1.5<2$）；可变电阻区（$V_{DS}=0.5<V_{GS}-V_T=2$）。判饱和用 $V_{DS}\gtrless V_{GS}-V_T$。
8. $<$（更负，如 $V_{GS}=-3\ \mathrm V<V_T=-2\ \mathrm V$）；空穴
9. $v_{id}=20\ \mathrm{mV}$；$v_{ic}=15\ \mathrm{mV}$

   ---

## 三、B 卷（同考点，换问法）

> 同样是九个考点，但把"正向结论"改成"反向追问"，检验是不是真懂。

1. 半导体中漂移电流的大小取决于载流子的 ＿＿＿ 与所在处的 ＿＿＿。
2. 掺入五价元素的硅中，多子为电子，该材料称为 ＿＿＿ 型；其费米能级靠近 ＿＿＿ 带。
3. NPN 管处于饱和区时，$V_{BC}$ 增大使 $I_B$ 大增而 $I_C$ 几乎不变，这说明饱和区中 $I_C$ 主要受 ＿＿＿ 控制。
4. 已知某 NPN 管 $V_{BE(on)}=0.7\ \mathrm V$、$V_{CE(sat)}=0.2\ \mathrm V$，此时 $V_{BC}=$ ＿＿＿ V。
5. 基区宽度调制效应使输出特性在放大区 ＿＿＿（上翘/下弯）；若 $I_{CQ}=1\ \mathrm{mA}$、$V_A=100\ \mathrm V$，则 $r_{ce}=$ ＿＿＿ kΩ。
6. 某共射电路 $V_{CQ}$ 偏低，输出波形首先削掉的是 ＿＿＿ 半周（正/负），属于 ＿＿＿ 失真；应将 $R_B$ ＿＿＿。
7. N 沟道 EMOS 的 $V_T=1\ \mathrm V$，$V_{GS}=5\ \mathrm V$。$V_{DS}=0.5\ \mathrm V$ 时工作在 ＿＿＿ 区；$V_{DS}=5\ \mathrm V$ 时工作在 ＿＿＿ 区。
8. P 沟道 MOSFET 加上负 $V_{DS}$ 后，源极电位 ＿＿＿ 漏极电位，＿＿＿ 由源区漂移到漏区。
9. 差分放大器两输入为 $v_{i1}=-60\ \mathrm{mV}$、$v_{i2}=20\ \mathrm{mV}$，则 $v_{id}=$ ＿＿＿，$v_{ic}=$ ＿＿＿。

### B 卷答案

1. 浓度（数量）；电场强度 —— $J=qn\mu E$，两个因子缺一不可。
2. N；导带
3. $V_{BE}$（基射正偏电压）
4. $0.7-0.2=0.5\ \mathrm V$ —— 第 4 题的反向问法，$V_{BC}=V_{BE}-V_{CE}$。
5. 上翘；$r_{ce}=V_A/I_{CQ}=100\ \mathrm V/1\ \mathrm{mA}=100\ \mathrm{k\Omega}$
6. 负（输出波形的底部）；饱和；增大 —— $V_{CQ}$ 偏低说明 Q 点已靠饱和，须减小 $I_{CQ}$：$R_B\uparrow\Rightarrow I_{BQ}\downarrow\Rightarrow I_{CQ}\downarrow\Rightarrow V_{CEQ}\uparrow$。
7. 可变电阻（线性）区（$V_{DS}=0.5<V_{GS}-V_T=4\ \mathrm V$）；饱和（恒流）区（$V_{DS}=5>4\ \mathrm V$）。判据永远是 $V_{DS}$ 与 $V_{GS}-V_T$ 比大小，与 $V_{DS}$ 的绝对值无关。
8. 高于；空穴
9. $v_{id}=-60-20=-80\ \mathrm{mV}$；$v_{ic}=(-60+20)/2=-20\ \mathrm{mV}$

   ---

## 四、C 卷（本次选填**未涉及**的考点）

> 十题分别打在：PN 结 / 二极管电路 / 稳压管 / 三种组态 / 分压偏置 Q 点 / 旁路电容 / 小信号模型与增益 / 频率响应 / 共模抑制比 / 电流源。

1. 硅 PN 结的内建电位约 ＿＿＿ V；温度每升高 1 ℃，内建电位约下降 ＿＿＿ mV。
2. 电路：$V_{CC}=3\ \mathrm V$ 经 $R=1\ \mathrm{k\Omega}$ 接二极管（导通压降 0.7 V）到地。二极管电流为 ＿＿＿ mA。
3. 稳压管正常稳压时工作在 ＿＿＿ 区，使用时必须串联 ＿＿＿。若 $V_Z=6\ \mathrm V$、输入 10 V、限流电阻 200 Ω、负载 1 kΩ，则稳压管电流 $I_Z=$ ＿＿＿ mA。
4. 共集电极电路（射极跟随器）的电压增益约 ＿＿＿，输入电阻 ＿＿＿（大/小），输出电阻 ＿＿＿（大/小），常作 ＿＿＿ 级使用。
5. 分压式偏置：$V_{CC}=12\ \mathrm V$，$R_{b1}=60\ \mathrm{k\Omega}$，$R_{b2}=20\ \mathrm{k\Omega}$，$R_c=3\ \mathrm{k\Omega}$，$R_e=1.5\ \mathrm{k\Omega}$，$\beta=50$，$V_{BE}=0.7\ \mathrm V$。求 $V_B$、$I_{CQ}$、$V_{CEQ}$。
6. $R_e$ 两端并联旁路电容 $C_e$ 的作用是 ＿＿＿，它使中频电压增益 ＿＿＿（提高/降低），而直流工作点 ＿＿＿（改变/不变）。
7. 接上题，$r_{bb'}=200\ \Omega$，$R_L=3\ \mathrm{k\Omega}$。求 $r_{be}$ 与 $A_v$。
8. 某共射放大器中频增益 $|A_{vm}|=100$，$f_L=20\ \mathrm{Hz}$，$f_H=200\ \mathrm{kHz}$。$f_L$ 由 ＿＿＿ 决定，$f_H$ 由 ＿＿＿ 决定；增益带宽积为 ＿＿＿；若负反馈使增益降为 10，则 $f_H\approx$ ＿＿＿。
9. 差分放大器 $A_d=1000$、$A_c=0.5$，则 $K_{CMR}=$ ＿＿＿（倍数）$=$ ＿＿＿ dB。
10. 镜像电流源：$V_{CC}=15\ \mathrm V$，$R=14.3\ \mathrm{k\Omega}$，$V_{BE}=0.7\ \mathrm V$，$\beta=100$。求基准电流与输出电流，并说明误差来源。

### C 卷答案

1. 约 0.7（硅，0.6~0.75）；约 2（2~2.5，工程上取 2 mV/℃）。10 ℃ 约降 20 mV。
2. $I=(3-0.7)/1\ \mathrm{k\Omega}=2.3\ \mathrm{mA}$
3. 反向击穿（稳压）区；限流电阻。$I_L=6\ \mathrm V/1\ \mathrm{k\Omega}=6\ \mathrm{mA}$，$I_R=(10-6)/200=20\ \mathrm{mA}$，$I_Z=20-6=14\ \mathrm{mA}$。（须校核 $I_Z>I_{Z(min)}$）
4. $\approx 1$（略小于 1）；大；小；缓冲（输出/阻抗变换）级
5. $V_B=12\times\frac{20}{80}=3\ \mathrm V$；$V_E=2.3\ \mathrm V$，$I_{EQ}=2.3/1.5\ \mathrm k=1.53\ \mathrm{mA}$，$I_{CQ}\approx1.53\ \mathrm{mA}$；$V_{CEQ}=12-1.53\times(3+1.5)=5.1\ \mathrm V$。（$I_B=1.53/50\approx31\ \mu\mathrm A$，$I_2\approx V_B/R_{b2}=150\ \mu\mathrm A$，$I_2\gg I_B$ 的近似成立）
6. 对交流短路 $R_e$，消除 $R_e$ 对交流增益的负反馈；提高；不变（电容不参与直流）
7. $r_{be}=200+(1+50)\times\frac{26\ \mathrm{mV}}{1.53\ \mathrm{mA}}=200+866\approx1.07\ \mathrm{k\Omega}$；$R_c'=3\ \mathrm k\parallel3\ \mathrm k=1.5\ \mathrm{k\Omega}$，$A_v=-\frac{50\times1.5}{1.07}\approx-70$（若 $C_e$ 开路则 $A_v\approx-\frac{50\times1.5}{1.07+51\times1.5}\approx-0.95$，可见旁路电容的威力）
8. $f_L$ 由耦合电容、旁路电容（及其所接电阻）决定；$f_H$ 由晶体管结电容、密勒电容（负载/分布电容）决定；$GBW=100\times200\ \mathrm{kHz}=20\ \mathrm{MHz}$；增益降为 10 时 $f_H\approx20\ \mathrm{MHz}/10=2\ \mathrm{MHz}$
9. $K_{CMR}=1000/0.5=2000$，$20\lg2000\approx66\ \mathrm{dB}$
10. $I_{REF}=(15-0.7)/14.3\ \mathrm k=1.0\ \mathrm{mA}$，$I_O\approx I_{REF}=1\ \mathrm{mA}$；误差来自两管 $V_{BE}$ 不完全相同、基极电流分流（相对误差约 $2/\beta=2\%$）、以及 $V_A$ 有限导致的 $I_O$ 随 $V_{CE}$ 变化。

   ---

## 五、考点覆盖对照

| 原题 | 考点 | A 卷 | B 卷 | C 卷 |
| --- | --- | --- | --- | --- |
| 1 | 漂移 / 扩散 | 1 | 1 | — |
| 2 | 杂质半导体类型 | 2 | 2 | — |
| 3 | 饱和区 $I_C$ 与 $V_{BC}$ 无关 | 3 | 3 | — |
| 4 | $V_{CE(sat)}=V_{BE(on)}-V_{BC(on)}$ | 4 | 4 | — |
| 5 | 基区宽度调制 | 5 | 5 | — |
| 6 | Q 点偏移 → 失真类型 | 6 | 6 | — |
| 7 | N 沟道 EMOS 极性 | 7 | 7 | — |
| 8 | P 沟道 FET 载流子 | 8 | 8 | — |
| 9 | 差模 / 共模分解 | 9 | 9 | — |
| 10 | CMOS 逻辑（本次不练） | — | — | — |
| 新增 | PN 结 / 二极管 / 稳压管 | — | — | 1–3 |
| 新增 | 三种组态 | — | — | 4 |
| 新增 | 分压偏置 Q 点、旁路电容 | — | — | 5–6 |
| 新增 | 小信号模型与增益 | — | — | 7 |
| 新增 | 频率响应 / GBW | — | — | 8 |
| 新增 | CMRR | — | — | 9 |
| 新增 | 镜像电流源 | — | — | 10 |

