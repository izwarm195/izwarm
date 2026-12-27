---
title: "电子电路基础 集成运放及其应用"
slug: "signals/ecb/integrated-op-amp"
description: "集成运放特点：高增益、高输入阻抗、低输出阻抗。种类：通用型、高输入阻抗型、低温漂型、宽带高速型、低功耗型、高压型、大功率型等。"
publishDate: "2026-12-18"
createdAt: "2026-12-18T00:00:00Z"
updatedDate: "2026-12-19T20:17:58"
tags: ["signals","electronics"]
series: ["Signals","电子电路基础"]
---

---

# 电子电路基础 集成运放及其应用

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**依据**
> 课件《电子电路基础》第 6 章（王蓉，2025 秋，第 12–13 周），符号与课件一致。
> 插图为课堂原页裁剪。

## 6.1 集成运算放大器

### 6.1.1 集成运放概述

集成运放特点：高增益、高输入阻抗、低输出阻抗。种类：通用型、高输入阻抗型、低温漂型、宽带高速型、低功耗型、高压型、大功率型等。

### 6.1.2 MOS 运放核心电路

课件给出两级 CMOS 运放：$T_1$、$T_2$ 为差分输入对，$T_3$、$T_4$ 组成有源负载，$T_6$–$T_8$ 与 $I_{\mathrm{BIAS}}$ 构成偏置电流镜，$T_5$ 为第二级共源放大，$C_c$ 跨接在第一、二级之间作密勒补偿。

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/8f85169a4d6b8f70920de5eb5684e72d.png" /></div>

<div style="text-align:center">MOS 两级运算放大器</div>

## 6.2 集成运放应用电路的组成原理

### 6.2.1 集成运放的理想化条件

$$
A_{vd}=\frac{v_o}{v_{id}}\to\infty,\qquad R_o\to0,\qquad K_{CMR}=\left|\frac{A_{vd}}{A_{vc}}\right|\to\infty
$$

$$
R_{id}=\frac{v_{id}}{i_{id}}\to\infty,\qquad BW_{0.7}\to\infty
$$

失调和漂移趋于零，电源电压抑制能力无穷大。

根据上述理想化条件，当集成运放线性工作时：

$$
A_{vd}\to\infty\ \Longrightarrow\ v_+-v_-=\frac{v_o}{A_{vd}}\to0\ \Longrightarrow\ v_+\to v_-
$$

$$
R_{id}\to\infty\ \Longrightarrow\ i\to0
$$

- $v_+\approx v_-$ 称为虚短路，$i_+\approx i_-\approx0$ 称为虚开路（虚断）。
- 虚短、虚断只适用于运放处于线性工作区（通常有深度负反馈）的情况。

### 6.2.2 集成运放应用电路的分类

**一、闭环应用**

包括基本放大器、各种运算电路、仪器放大器、电流传输器、滤波器等。

**二、开环应用**

包括直接由集成运放构成的电压比较器，或由运放加正反馈构成的迟滞比较器、振荡器等。

**三、混合应用**

根据输入信号幅度范围的不同，集成运放可能工作在闭环状态，也可能工作在开环状态，典型应用是精密整流电路。

- 闭环应用依靠负反馈维持线性，核心是虚短、虚断；开环或正反馈应用则把运放当比较器，输出只有高、低两个饱和电平。

### 6.2.3 集成运放的基本应用电路

**一、反相放大器**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/57413fdc41388d7140861dc5af51c4cc.png" /></div>

<div style="text-align:center">反相放大器</div>

由虚短、虚断，$v_-\approx v_+=0$：

$$
i_1=\frac{v_s-v_-}{R_1}\approx\frac{v_s}{R_1}
$$

$$
i_f=\frac{v_- - v_o}{R_f}\approx-\frac{v_o}{R_f}
$$

由 $i_1=i_f$：

$$
A_{vf}=\frac{v_o}{v_s}=-\frac{R_f}{R_1}
$$

- 理想情况下输入电阻为 $R_1$，输出与输入反相，增益由电阻比决定。

  **二、同相放大器**

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/33c8b1ae77c105b534ff4974e6162189.png" /></div>

  <div style="text-align:center">同相放大器与同相跟随器</div>

  由虚短，$v_-=v_+=v_s$；由虚断，反馈电阻支路电流为 $v_o/(R_1+R_f)$，故

  $$
  v_-=v_o\frac{R_1}{R_1+R_f}
  $$

  $$
  A_{vf}=\frac{v_o}{v_s}=\frac{R_1+R_f}{R_1}=1+\frac{R_f}{R_1}
  $$

- $R_f=0$、$R_1\to\infty$ 时构成同相跟随器，$A_{vf}\approx1$，输入电阻趋于无穷、输出电阻趋于零。

## 6.3 集成运放应用电路

### 6.3.1 闭环应用

#### 一、运算电路

**1. 加、减法器电路**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/7531c5b4cc2dc0e55394de3eff368781.png" /></div>

<div style="text-align:center">（a）反相加法器；（b）同相加法器</div>

反相加法器，利用线性叠加原理：

$$
v_O=v_{O1}+v_{O2}=-\frac{R_f}{R_1}v_{S1}-\frac{R_f}{R_2}v_{S2}
$$

同相加法器，利用线性叠加原理：

$$
v_O=\left(1+\frac{R_f}{R_3}\right)\left(\frac{R_2}{R_1+R_2}v_{S1}+\frac{R_1}{R_1+R_2}v_{S2}\right)
$$

**2. 积分和微分电路**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/ae148994dacd352a93a69eafe57cc8aa.png" /></div>

<div style="text-align:center">积分电路与微分电路</div>

积分电路：

$$
i_1\approx\frac{v_s}{R}
$$

若 $C$ 上的起始电压为零：

$$
v_O=-\frac{1}{C}\int_0^t i_1\mathrm{d}t=-\frac{1}{RC}\int_0^t v_s\mathrm{d}t
$$

微分电路：

$$
v_O\approx-i_1R\approx-RC\frac{\mathrm{d}v_s}{\mathrm{d}t}
$$

**3. 对数和反对数放大器**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/43cb845a8847b97bd7c19c2b2bf291ea.png" /></div>

<div style="text-align:center">对数放大器与反对数放大器</div>

对数放大器：

$$
v_O=-v_{BE}=-V_T\ln\frac{i_C}{I_S}=-V_T\ln\frac{v_s}{I_SR}
$$

反对数放大器：

$$
v_O=i_fR=i_CR=I_SRe^{v_{BE}/V_T}=I_SRe^{-v_s/V_T}
$$

由于 $V_T$ 和 $I_S$ 是温度敏感参数，为减小温度对输出的影响，对数放大器可作改进：用两只匹配晶体管，取

$$
v_{B2}=v_{BE2}-v_{BE1}\approx V_T\ln\frac{i_{C2}}{i_{C1}}=2.3V_T\lg\frac{i_{C2}}{i_{C1}}
$$

$$
i_{C1}\approx\frac{v_S}{R_1},\qquad i_{C2}\approx\frac{V_{CC}-v_{B2}}{R_2}\approx\frac{V_{CC}}{R_2}
$$

$$
v_{B2}=-2.3V_T\lg\frac{i_{C1}}{i_{C2}}=-2.3V_T\lg\frac{R_2v_S}{R_1V_{CC}}
$$

$$
v_O=\left(1+\frac{R_3}{R_4}\right)v_{B2}=-2.3\left(1+\frac{R_3}{R_4}\right)V_T\lg Kv_S
$$

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/114bb5e5b43587431596d350688c9eac.png" /></div>

<div style="text-align:center">具有温度补偿的对数放大器</div>

- 按类似原理可构成具有温度补偿作用的反对数放大器。

#### 二、仪器放大器

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/e83144fa4d6f0d1ed56c8a3b626b845e.png" /></div>

<div style="text-align:center">仪器放大器</div>

利用叠加原理，先令 $v_{I2}=0$，由 $v_{I1}$ 在 $A_1$、$A_2$ 输出端产生的电压分别为

$$
v_{O1}'=\left(1+\frac{R_1}{R_G}\right)v_{I1},\qquad v_{O2}'=-\frac{R_2}{R_G}v_{I1}
$$

令 $v_{I1}=0$，由 $v_{I2}$ 产生的电压分别为

$$
v_{O1}''=-\frac{R_1}{R_G}v_{I2},\qquad v_{O2}''=\left(1+\frac{R_2}{R_G}\right)v_{I2}
$$

当 $R_1=R_2=R$ 时：

$$
v_{O1}-v_{O2}=(1+2R/R_G)(v_{I1}-v_{I2})
$$

由于 $R_3=R_5$、$R_4=R_6$：

$$
v_O=-\frac{R_4}{R_3}(v_{O1}-v_{O2})=-\frac{R_4}{R_3}\left(1+\frac{2R}{R_G}\right)(v_{I1}-v_{I2})
$$

$$
A_{vf}=\frac{v_O}{v_{I1}-v_{I2}}=-\frac{R_4}{R_3}\left(1+\frac{2R}{R_G}\right)
$$

- 第一级为同相缓冲差分放大，第二级为减法器；核心特征是输入电阻高、共模抑制能力强，增益由 $R_G$ 调节。

#### 三、电流传输器

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/ac29fa0203bf3f2867cb6b02e5dbd481.png" /></div>

<div style="text-align:center">电流传输器</div>

- Y 端口输入阻抗无穷大（$i_Y=0$），X 端口电压跟随 Y 端口电压（$v_X=v_Y$），呈现零输入阻抗。
- 流进 X 端口的电流被传输到高阻抗输出 Z 端口（$i_Z=\pm i_X$），且与输出端口电压 $v_Z$ 无关。
- $i_Z=i_X$ 为 CCII+，$i_Z=-i_X$ 为 CCII−；利用运放的两个输入端和理想化特性可构成性能良好的电流传输器。

### 6.3.2 开环应用

> <img class="callout-badge" src="/media/icons/note.svg" alt="note">**Note**
> 2025 课件把“混合应用”页标为 6.3.2；按 6.2.2 的闭环 / 开环 / 混合三分法，这里将电压比较器列为 6.3.2 开环应用，整流与转折点列为 6.3.3 混合应用。

#### 一、电压比较器

**1. 单限电压比较器（过零检测器）**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/5db95a3af11a8993224c1312916a116d.png" /></div>

<div style="text-align:center">单限电压比较器与过零检测波形</div>

输出高、低电平由稳压管和二极管限定：

$$
V_{OH}=V_{Z1}+V_{D2(\mathrm{on})},\qquad V_{OL}=-(V_{Z2}+V_{D1(\mathrm{on})})
$$

**2. 迟滞比较器**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/5c32a13573850d22ca3408ebcaf53a0c.png" /></div>

<div style="text-align:center">迟滞比较器与传输特性</div>

$$
v_+=\frac{R_2}{R_1+R_2}V_O+\frac{R_1}{R_1+R_2}V_{REF}
$$

上门限、下门限：

$$
V_{IH}=\frac{R_2}{R_1+R_2}V_{OH}+\frac{R_1}{R_1+R_2}V_{REF}
$$

$$
V_{IL}=\frac{R_2}{R_1+R_2}V_{OL}+\frac{R_1}{R_1+R_2}V_{REF}
$$

回差电压：

$$
\Delta V=V_{IH}-V_{IL}=\frac{R_2}{R_1+R_2}(V_{OH}-V_{OL})
$$

**3. 方波发生电路**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/1116e146ad2b2254746e7b63a5dc3cef.png" /></div>

<div style="text-align:center">采用迟滞比较器构成方波发生电路</div>

$$
V_{IH}=V_{OH}\frac{R_2}{R_1+R_2},\qquad V_{IL}=V_{OL}\frac{R_2}{R_1+R_2}
$$

$$
T=2RC\ln\left(1+\frac{2R_2}{R_1}\right)
$$

### 6.3.3 混合应用

#### 一、整流电路

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/1efaefad6065e2efb6f061dd2bcf841b.png" /></div>

<div style="text-align:center">精密半波整流电路与传输特性</div>

- $v_I>0$ 时，$v_O'<0$，$D_2$ 导通、$D_1$ 截止，运放闭环工作，$v_O=0$；
- $v_I<0$ 时，$v_O'>0$，$D_1$ 导通、$D_2$ 截止，运放闭环工作，$v_O=-\dfrac{R_2}{R_1}v_I$；
- $v_I=0$ 时，$v_O'=0$，$D_1$、$D_2$ 都截止，运放开环工作，$v_O=0$。

#### 二、精密转折点电路

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/c9feee6185e65a8927d31cab04a7b64f.png" /></div>

<div style="text-align:center">精密转折点电路与分段线性传输特性</div>

转折点电压就是 $D_1$、$D_2$ 都截止、运放开环作为比较器时的门限电压；改变该门限电压即可改变电路转折点。

当

$$
v_I<-V_R\frac{R_3}{R_1}
$$

时，$D_1$ 导通、$D_2$ 截止，构成反相放大器：

$$
v_O=-\frac{R_2}{R_3}\left(v_I+\frac{R_3}{R_1}V_R\right)
$$

## 一句话

> 运放闭环应用的主线只有两条：虚短（$v_+\approx v_-$）和虚断（$i\approx0$）；开环或正反馈时则把它当比较器，二者之间靠反馈极性切换。

