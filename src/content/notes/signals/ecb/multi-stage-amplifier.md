---
title: "电子电路基础 多级放大器"
slug: "signals/ecb/multi-stage-amplifier"
description: "放大器的输入信号来自换能器（话筒、传感器等），输出要驱动负载（扬声器等），中间由多级放大器级联完成。"
publishDate: "2026-12-21"
createdAt: "2026-12-21T00:00:00Z"
updatedDate: "2026-12-21T17:15:35"
tags: ["signals","electronics"]
series: ["Signals","电子电路基础"]
---

---

# 电子电路基础 多级放大器

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**依据**
> 课件《电子电路基础》4.5（王蓉，2025 秋，第 9 周；录像 2025-11-18 第 7 节），符号与课件一致。
> 2025 课上 4.5.2 只讲到共集-共发放大器（达林顿电路），共集-共基放大器与 4.5.3 取 2026-11-25 第 7 节补截；插图为课堂原页裁剪，只保留电路图与图注。

## 4.5 多级放大器

### 4.5.1 多级放大器的基本问题

#### 一、耦合方式

放大器的输入信号来自换能器（话筒、传感器等），输出要驱动负载（扬声器等），中间由多级放大器级联完成。

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/f6da739d8c883c64439fc37390c75049.png" /></div>

<div style="text-align:center">音响源 → 多级放大器 → 扬声器</div>

**1、放大器与换能器的连接**

（1）有效地将换能器的输出信号加到放大器输入端；

（2）换能器的接入不影响放大器的静态工作点。

换能器和放大电路之间加电容 $C_B$，可以使换能器既保证换能特性，又不允许直流电流流过；而且由于此电容比较大，在信号频率上可以近似看作短路。

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/070ab50c7b1e6e909300555be8e371cd.png" /></div>

<div style="text-align:center">阻容耦合的共射放大器与信号源 $v_s$、$R_s$ 的连接</div>

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/3c140a78c95465c8020a67f1ffed8cd9.png" /></div>

<div style="text-align:center">（a）阻容耦合　（b）变压器耦合　（c）直接耦合</div>

**2、级间连接**

连接方式：

1. 具有隔直流作用的连接：在这种电路中，一般为电容耦合，需要采用较多的耦合电容和偏置电阻。
2. 直接连接：信号直接从前级传送到后级。这种连接方式更适合集成电路。

- 阻容耦合：$C_c$ 隔直，各级静态工作点互不影响。
- 变压器耦合：级间磁耦合，兼有隔直与阻抗变换。
- 直接耦合：各级直流通路相连，$T_1$ 集电极直接接 $T_2$ 基极，图中逐级标注 $V_{CQ1}$、$V_{BQ2}$、$V_{CQ2}$、$V_{CQ3}$ 等静态电位，便于集成，但带来下面的问题。

   **直接连接需要解决的问题**

1. 由于温度等外界条件变化而引起的工作点漂移会干扰直接耦合的放大器，实际多采用具有低漂移特性的差分放大器。
2. 直接连接时，前后级工作点会相互牵制，所以可在某些级间接入电平位移电路，将不断提高的静态电位下移到较低的电位。

   <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/fa011270f353af11e8e442ef32b5b481.png" /></div>

   <div style="text-align:center">电平位移</div>

- 左图：$T_1$ 集电极（$V_{CQ1}$）接 PNP 管 $T_2$ 发射极，$T_2$ 基极由 $R_B$、$R_E$ 偏置，集电极经 $R_{C2}$ 接地输出 $V_{CQ2}$，静态电位被拉低。
- 右图：$T_1$ 集电极接 PNP 管 $T_2$ 基极，$T_2$ 发射极经 $R_{E2}$ 接负电源，输出 $V_{CQ2}$ 下移。

#### 二、其它问题

**1. 静态工作点的设置**

1）工作点电流直接决定了三极管的等效电路参数；

2）管子的频率参数正比于工作点电流；

3）双极性晶体管的 $\beta$ 在合适的工作点电流情况下才会有较大值；

4）放大器的动态范围与工作点密切相关；

5）放大器的噪声性能与静态工作点有关。

**2. 共电耦合**

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/941b8f0fcaaaa543fd5b40a019123368.png" /></div>

<div style="text-align:center">共电耦合示意（输出回路与输入回路共用电源 $V_{CC}$）</div>

输出信号 $v_o$ 在 $R$ 上产生的压降耦合到 $T_1$、$T_2$ 输入端，称为共电耦合。

为了避免共电耦合的有害影响，应加强电源滤波，尽可能减小电源内阻影响。

### 4.5.2 多级放大器的性能指标计算

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/5a0eb43d250030acf6e13f40463089e8.png" /></div>

<div style="text-align:center">（a）组成框图　（b）输出为电压源的电路模型　（c）输出为电流源的电路模型</div>

组成：信号源 $v_s$、$R_s$ 驱动第一级，经第二级、第三级接负载 $R_L$；$v_{o1}=v_{i2}$，$v_{o2}=v_{i3}$。

$$
A_{v\Sigma}=\frac{v_o}{v_i}=\frac{v_{i2}}{v_i}\cdot\frac{v_{i3}}{v_{i2}}\cdot\frac{v_o}{v_{i3}}=\frac{v_{o1}}{v_i}\cdot\frac{v_{o2}}{v_{i2}}\cdot\frac{v_o}{v_{i3}}=A_{v1}\cdot A_{v2}\cdot A_{v3}
$$

$$
A_{vs}=\frac{R_i}{R_s+R_i}A_{v\Sigma}=\frac{R_{i1}}{R_s+R_{i1}}A_{v1}\cdot A_{v2}\cdot A_{v3}
$$

$$
R_i=R_{i1},\qquad R_o=R_{o3}
$$

- 多级总增益等于各级增益之积（后一级的输入就是前一级的负载，按模型直接相乘）。
- 总输入电阻等于第一级输入电阻，总输出电阻等于最后一级输出电阻。

#### 放大器组态的选择

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/841dc3180745696b8ec1003bb105c892.png" /></div>

<div style="text-align:center">（a）多级共基放大器　（b）多级共集放大器　（c）由共集放大器作为隔离级的两级放大器</div>

- （a）CB–CB–CB：$R_i\ll R_o$，适合高频/宽带放大。
- （b）CC–CC–CC：$R_i\gg R_o$，适合作缓冲、阻抗变换。
- （c）CE–CC–CE：共集级作隔离级，消除前后级阻抗牵连。

  多级放大器是由多个单级放大器级联而成，前一级的输出是后一级的信号源，后一级的输入就作为前一级的负载。

#### 共集-共发放大器——达林顿电路

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/842391ce86c7efd172541c935bac05a5.png" /></div>

<div style="text-align:center">共集-共发放大器（$T_1$ 共集、$T_2$ 共发复合）</div>

$T_1$、$T_2$ 构成达林顿复合管，$T_1$ 的发射极直接驱动 $T_2$ 的基极：

$$
R_i=r_{be1}+(1+\beta_1)r_{be2}
$$

#### 共集-共基放大器

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/a3774bba2ce6a39e3c8774dc9c061dea.png" /></div>

<div style="text-align:center">交流通路：$T_1$ 共集（射极跟随），$T_2$ 共基（基极交流接地）</div>

$$
R_i=r_{be1}+r_{be2}\frac{1+\beta_1}{1+\beta_2}
$$

$$
R_i=2r_{be}
$$

$$
A_v=\frac{v_o}{v_i}=\frac{(1+\beta)\alpha i_i R_L}{i_i\,2r_{be}}=\frac{\beta R_L}{2r_{be}}=\frac{\beta R_L}{2(r_{bb'}+r_{b'e})}
$$

其值相当于一级共发放大器电压增益的一半，且 $v_o$ 和 $v_i$ 同相。

- 两管电流相等时 $R_i=r_{be1}+r_{be2}\approx2r_{be}$，输入电阻比单管共发大一倍，增益为其一半，且输出与输入同相——宽带放大的常用组合。

### 4.5.3 一个实际的多级放大器

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/10ba8cff4003dbe0cee734178163a1a3.png" /></div>

<div style="text-align:center">集成运放符号：反相输入端 $v_-$、同相输入端 $v_+$、输出端 $v_o$</div>

集成运算放大器是实现高增益放大功能的集成器件。它接近理想的电压放大器，高输入电阻（从几 kΩ 到 $10^5\,\mathrm{M\Omega}$）和低输出电阻（几十 Ω），高电压增益（$10^4\sim10^7$ 或 $80\sim140\,\mathrm{dB}$）。

它有两个输入端和一个输出端。两个输入端中一个是反相输入端，表示由该输入端电压 $v_-$ 产生的 $v_o$ 与 $v_-$ 反相；一个同相输入端，表示由该输入端电压 $v_+$ 产生的 $v_o$ 与 $v_+$ 同相。其内部电路是一个由多级放大器构成的系统。

#### F007 集成运放的内部电路

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/063afe359f0191f8649940511527241a.png" /></div>

<div style="text-align:center">F007 内部电路（$V_{CC}$、$V_{EE}$ 双电源）</div>

- **输入级**：$T_1$、$T_2$ 为 NPN 差分对，$T_3$、$T_4$ 为共基管，组成共集-共基差分输入级；$T_5$、$T_6$、$T_7$ 与 $R_1$、$R_2$、$R_3$ 构成电流镜有源负载及偏置，$R_W$ 为调零电位器。
- **中间级**：$T_{16}$、$T_{17}$ 复合管作共发放大，提供主要电压增益；$C$ 为相位补偿电容（密勒补偿）。
- **输出级**：$T_{14}$（NPN）与 $T_{20}$（PNP）构成互补输出，$R_6=27\,\Omega$、$R_7=22\,\Omega$ 为过流保护取样电阻，$T_{15}$、$T_{21}$、$T_{23}$、$T_{24}$ 等为保护与偏置电路。
- **偏置电路**：$T_8$、$T_9$、$T_{10}$、$T_{11}$、$T_{12}$、$T_{13A}$、$T_{13B}$ 及 $R_c=39\,\mathrm{k\Omega}$、$R_4=5\,\mathrm{k\Omega}$、$R_5=1\,\mathrm{k\Omega}$ 等构成镜像电流源，为各级提供静态工作电流。

