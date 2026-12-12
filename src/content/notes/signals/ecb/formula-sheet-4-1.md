---
title: "电子电路基础 公式背诵表 4.1-4.4"
slug: "signals/ecb/formula-sheet-4-1"
description: "带载与源增益换算（四条全背）："
publishDate: "2026-11-20"
createdAt: "2026-11-20T00:00:00Z"
tags: ["signals","electronics"]
series: ["Signals","电子电路基础"]
---

# 电子电路基础 公式背诵表（4.1–4.4）

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**依据**
> 课件《电子电路基础》4.1–4.4（`基本、差分` 第 1–51 页），**只收 4.4 及以前**，4.5 频率响应不在表内。
> 全表用**首次推导结果**：不取 $r_{ce}\to\infty$、$\beta\to\infty$、$1+g_mr_{ds}\approx g_mr_{ds}$ 等收尾近似；近似式单列于第八节，仅供校核。
> **级联／组合放大器不考**，故本表不收 $A_v=A_{v1}A_{v2}$、级间 $R_i$ 一类结论；所有组态均按单级处理。

<details class="callout-fold">
<summary><img class="callout-badge" src="/media/icons/document.svg" alt="abstract"><strong>符号约定</strong></summary>

- $r_{be}=r_{bb'}+r_{b'e}$，$r_{b'e}=\dfrac{V_T}{I_{BQ}}$，$r_{bb'}$ 为基区体电阻。
- $R_L'$ 为该级交流负载：共射 / 共基取 $R_C\parallel R_L$，共集取 $R_E\parallel R_L$，共源取 $R_D\parallel R_L$，共漏取 $R_S\parallel R_L$。
- $g_{mb}=\eta g_m$（$\eta=0.1\sim0.3$），$g_{ds}=1/r_{ds}$，$g_{ce}=1/r_{ce}$。
- 「前提」列：**含** = 该式未忽略此量；**忽略** = 课件推导起手即舍弃此量。

</details>

## 一、四端网络基本量（4.1）

| 量 | 定义式 |
| --- | --- |
| 输入电阻 | $R_i=\dfrac{v_i}{i_i}$ |
| 输出电阻 | $R_o=\dfrac{v}{i}$（$v_s=0$、$i_s=0$，**保留** $R_s$，移去 $R_L$ 后自输出端看入） |
| 电压增益 | $A_v=\dfrac{v_o}{v_i}$ |
| 电流增益 | $A_i=\dfrac{i_o}{i_i}$ |
| 开路电压增益 | $A_{vt}=\dfrac{v_{ot}}{v_i}$（$R_L$ 开路） |
| 短路电流增益 | $A_{in}=\dfrac{i_{on}}{i_i}$（$R_L$ 短路） |

带载与源增益换算（四条全背）：

$$
A_v=A_{vt}\frac{R_L}{R_o+R_L},\qquad A_i=A_{in}\frac{R_o}{R_o+R_L}
$$

$$
A_v=-A_i\frac{R_L}{R_i},\qquad A_{vs}=A_v\frac{R_i}{R_s+R_i}
$$

- 第一式说明 $R_o$ 越小 $A_v$ 越接近 $A_{vt}$；第二式说明 $R_i$ 越大 $A_{vs}$ 越接近 $A_v$。
- 理想化方向：电压输出要 $R_o\ll R_L$，电压输入要 $R_i\gg R_s$；电流输出要 $R_o\gg R_L$，电流输入要 $R_i\ll R_s$。

## 二、MOS 三种组态（4.2.1）

| 组态 | $R_i$ | $R_o$ | $A_v$ | 前提 |
| --- | --- | --- | --- | --- |
| 共源 CS | $\to\infty$ | $r_{ds}\parallel R_D$ | $-g_m\left(r_{ds}\parallel R_D\parallel R_L\right)$ | 含 $r_{ds}$ |
| 共栅 CG | $\dfrac{r_{ds}+R_L'}{1+g_mr_{ds}}$ | $R_D\parallel\left[R_s+\left(1+g_mR_s\right)r_{ds}\right]$ | $\dfrac{\left(1+g_mr_{ds}\right)R_L'}{r_{ds}+R_L'}$ | 含 $r_{ds}$ |
| 共漏 CD | $\to\infty$ | $r_{ds}\parallel R_S\parallel\dfrac{1}{g_m}$ | $\dfrac{g_m\left(r_{ds}\parallel R_L'\right)}{1+g_m\left(r_{ds}\parallel R_L'\right)}$，$R_L'=R_S\parallel R_L$ | 含 $r_{ds}$ |

- 共栅的 $R_L'=R_D\parallel R_L$，其 $R_i$ 分母的 $g_mr_{ds}$ 只在 $R_L'\ll r_{ds}$、$g_mr_{ds}\gg1$ 时才退化为 $1/g_m$。
- 共漏的 $A_v$ 里 $r_{ds}$ 与 $R_S$ 都并在源极，**必须一起并进 $R_L'$ 再乘 $g_m$**，不能分开写。

## 三、BJT 三种组态（4.2.2）

| 组态 | $R_i$ | $R_o$ | $A_v$ | 前提 |
| --- | --- | --- | --- | --- |
| 共射 CE | $r_{bb'}+r_{b'e}$ | $r_{ce}\parallel R_C$ | $-\dfrac{\beta\left(r_{ce}\parallel R_C\parallel R_L\right)}{r_{bb'}+r_{b'e}}$ | 含 $r_{ce}$ |
| 共射接 $R_E$ | $r_{bb'}+r_{b'e}+(1+\beta)R_E$ | $R_C\parallel R_o'$ | $-\dfrac{\beta\left(R_C\parallel R_L\right)}{r_{bb'}+r_{b'e}+(1+\beta)R_E}$ | $R_o'$ 含 $r_{ce}$ |
| 共基 CB | $\dfrac{\left(r_{ce}+R_L'\right)\left(r_{bb'}+r_{b'e}\right)}{r_{ce}+R_L'+r_{bb'}+r_{b'e}+\beta r_{ce}}$ | $R_C\parallel R_o'$ | $\dfrac{R_L'\left(r_{bb'}+r_{b'e}+\beta r_{ce}\right)}{\left(r_{bb'}+r_{b'e}\right)\left(r_{ce}+R_L'\right)}$ | 含 $r_{ce}$ |
| 共集 CC | $r_{bb'}+r_{b'e}+(1+\beta)\left(R_E\parallel R_L\right)$ | $\dfrac{r_{bb'}+r_{b'e}+R_s}{1+\beta}\parallel R_E$ | $\dfrac{(1+\beta)\left(R_E\parallel R_L\right)}{r_{bb'}+r_{b'e}+(1+\beta)\left(R_E\parallel R_L\right)}$ | 忽略 $r_{ce}$ |

共基输出电阻的首次推导式：

$$
R_o'=R_s\parallel r_{b'e}+\left[1+g_m\left(R_s\parallel r_{b'e}\right)\right]r_{ce}
$$

共射接 $R_E$ 时管子本身的输出电阻（$R_s=0$ 即理想电压源激励，见习题 4-18）：

$$
R_o'=\left(1+\frac{\beta R_E}{r_{b'e}+R_E}\right)r_{ce}+\frac{r_{b'e}R_E}{r_{b'e}+R_E}
$$

- 共射 $A_v$ 的分子带 $r_{ce}$、分母不带：$r_{ce}$ 只在集电极并联，不进输入回路。
- 共基 $A_v$ 取正号、共射取负号；共基分子比共射多一项 $\beta r_{ce}$，只有当 $r_{ce}\to\infty$ 时才退化为 $\dfrac{\beta R_L'}{r_{bb'}+r_{b'e}}$。
- 共集 $A_v<1$ 恒成立，$R_i$ 是 $r_{be}$ 加 $(1+\beta)R_E'$，$R_o$ 是 $r_{be}+R_s$ 除以 $1+\beta$——$(1+\beta)$ 一乘一除，方向别反。

## 四、集成 MOS 放大器（4.2.3）

| 电路 | 首推结果 |
| --- | --- |
| E/E、E/D（耗尽型负载） | $R_d=\dfrac{1}{g_{d2}+g_{m2}+g_{mb2}}$，$R_o=r_{ds1}\parallel R_d=\dfrac{1}{g_{ds1}+g_{ds2}+g_{m2}+g_{mb2}}$ |
| 同上，电压增益 | $A_v=-g_{m1}R_o=\dfrac{-g_{m1}}{g_{ds1}+g_{ds2}+g_{m2}+g_{mb2}}$ |
| CMOS 电流源负载 | $A_v=-g_{m1}\left(r_{ds1}\parallel r_{ds2}\right)$ |
| 推挽 CMOS | $A_v=-\dfrac{g_{m1}+g_{m2}}{g_{ds1}+g_{ds2}}$ |
| CMOS 共栅 | $R_i=\dfrac{r_{ds1}+r_{ds2}}{1+g_{m1}r_{ds1}}$，$A_v=\dfrac{\left(1+g_{m1}r_{ds1}\right)r_{ds2}}{r_{ds1}+r_{ds2}}$ |
| CMOS 共漏 | $A_v=\dfrac{g_{m1}}{g_{m1}+g_{mb1}+1/r_{ds1}+1/r_{ds2}}$ |

- 有源负载把 $R_D$ 换成 $1/g_{m2}$ 或 $r_{ds2}$，增益公式的分母就是各电导之和——**分母恒为「所有并到该节点的电导」**，这一条可代替死记。
- 计入体效应时，凡出现 $g_m$ 的位置补成 $g_m+g_{mb}$。

## 五、差分放大器（4.3）

### 1. 指标

| 指标 | MOS 差放 | 双极差放 |
| --- | --- | --- |
| $R_{id}$ | $\to\infty$ | $2\left(r_{bb'}+r_{b'e}\right)$ |
| $R_{od}$（双端） | $2\left(r_{ds}\parallel R_D\right)$ | $2r_{ce}$ |
| $R_{ic}$ | $\to\infty$ | $r_{bb'}+r_{b'e}+(1+\beta)2R_{EE}$ |
| $R_{oc}'$ | $r_{ds}+2R_{SS}+2g_mr_{ds}R_{SS}$ | $\approx R_C$（课件只给结论，无首推式） |
| $A_{vd}$（双端） | $-g_mR_D$ | $-\dfrac{\beta R_C}{r_{bb'}+r_{b'e}}$ |
| $A_{vc}$（单端） | $\dfrac{-g_mR_D}{1+2g_mR_{SS}}$ | $-\dfrac{\beta R_C}{r_{bb'}+r_{b'e}+(1+\beta)2R_{EE}}$ |
| $K_{CMR}$ | $\dfrac{1+2g_mR_{SS}}{2}$ | $\dfrac{r_{bb'}+r_{b'e}+(1+\beta)2R_{EE}}{2\left(r_{bb'}+r_{b'e}\right)}$ |

- 单端输出差模增益 $A_{vd1}=\dfrac{1}{2}A_{vd}$，取另一端时差一负号。
- $K_{CMR}$ 由定义 $\left|\dfrac{A_{vd}/2}{A_{vc}}\right|$ 直接代入得到，**不是**直接写 $g_mR_{SS}$。

### 2. 合成输出

$$
v_{o1}=A_{vc}v_{ic}+\frac{1}{2}A_{vd}v_{id}=\frac{1}{2}A_{vd}\left[v_{id}+\frac{1}{K_{CMR}}v_{ic}\right]
$$

$$
v_{o2}=-\frac{1}{2}A_{vd}\left[v_{id}-\frac{1}{K_{CMR}}v_{ic}\right],\qquad v_o=v_{o1}-v_{o2}=A_{vd}v_{id}
$$

### 3. 差模传输特性

| 项 | 双极差放 | MOS 差放 |
| --- | --- | --- |
| 单管电流 | $i_{C1}=\dfrac{I_{EE}}{1+e^{-v_{ID}/V_T}}$ | $i_{D1}=\dfrac{I_{SS}}{2}\left[1+\dfrac{v_{ID}}{V_{GSQ}-V_{GS(\mathrm{th})}}\sqrt{1-\dfrac{1}{4}\left(\dfrac{v_{ID}}{V_{GSQ}-V_{GS(\mathrm{th})}}\right)^2}\right]$ |
| 差电流 | $i_{C1}-i_{C2}=I_{EE}\operatorname{th}\dfrac{v_{ID}}{2V_T}$ | $i_{D1}-i_{D2}=I_{SS}\dfrac{v_{ID}}{V_{GSQ}-V_{GS(\mathrm{th})}}\sqrt{1-\dfrac{1}{4}\left(\dfrac{v_{ID}}{V_{GSQ}-V_{GS(\mathrm{th})}}\right)^2}$ |
| 原点斜率 | $g_m=\dfrac{I_{EE}}{2V_T}$ | $g_m=\dfrac{I_{SS}}{V_{GSQ}-V_{GS(\mathrm{th})}}$ |
| 线性区 | $\lvert v_{ID}\rvert\lesssim V_T=26\ \mathrm{mV}$ | $\lvert v_{ID}\rvert\ll2\left(V_{GSQ}-V_{GS(\mathrm{th})}\right)$ |
| 限幅点 | $4V_T\approx104\ \mathrm{mV}$ | $\lvert v_{ID}\rvert=\sqrt{2}\left(V_{GSQ}-V_{GS(\mathrm{th})}\right)$ |

- 双极是 $\operatorname{th}$，MOS 是带根号的代数式——**两者的平方项都被 $1/4$ 系数和根号「抵消」到只剩奇次项**，故小信号下都退化为直线。
- 双极的限幅是「一管截止」导致发射结击穿，故要限制 $v_{ID}$，引出 $V_{(BR)BEO}$。

## 六、电流源（4.4）

| 电路 | 输出电流（首推） | 参考电流 | $R_o$ |
| --- | --- | --- | --- |
| BJT 基本镜像 | $I_O=\dfrac{I_R}{1+2/\beta}$ | $I_R=\dfrac{V_{CC}-V_{BE(\mathrm{on})}}{R}$ | $r_{ce2}$ |
| 减小 $\beta$ 影响 | $I_O=\dfrac{\beta^2+\beta}{\beta^2+\beta+2}I_R$ | $I_R=\dfrac{V_{CC}-2V_{BE(\mathrm{on})}}{R}$ | $r_{ce2}$ |
| 比例式镜像 | $I_OR_2-I_RR_1=V_T\ln\dfrac{I_R}{I_O}$ | $I_R=\dfrac{V_{CC}-V_{BE(\mathrm{on})}}{R+R_1}$ | 见下式 |
| 微电流源 | $I_OR_2=V_T\ln\dfrac{I_R}{I_O}$ | $I_R=\dfrac{V_{CC}-V_{BE(\mathrm{on})}}{R}$ | $r_{ce2}$ |
| MOS 镜像 | $I_O=\dfrac{(W/l)_2}{(W/l)_1}I_R$ | 由外部电阻设定 | $r_{ds2}$ |

比例式镜像的输出电阻首推式：

$$
R_o=\left(1+\frac{\beta R_2}{R\parallel R_1+r_{b'e2}+R_2}\right)r_{ce2}+\frac{\left(R\parallel R_1+r_{b'e2}\right)R_2}{R\parallel R_1+r_{b'e2}+R_2}
$$

- 微电流源的 $I_O$ 是**隐式方程**，需迭代或近似求解；比例式的 $I_O$ 也是隐式，$I_OR_2\approx I_RR_1$ 只是它的近似解。
- 镜像源的误差全来自基极电流分流：基本镜像分掉 $2I_B$，所以分母是 $1+2/\beta$；加一级 $T_3$ 后分掉的是 $2I_B/\beta_3$，故误差降一个 $\beta$ 量级。

### 有源负载差分放大器

$$
i_o=i_{d2}-i_{d4}=g_mv_{id},\qquad R_o=r_{ds2}\parallel r_{ds4}
$$

$$
A_{vd}=g_m\left(r_{ds2}\parallel r_{ds4}\right)
$$

- 差模靠镜像「复制」半边电流再相减，共模因两路相等而相消，故 $A_{vc}=0$ 是结构性的，不靠对称电阻。
- 输出只能取自 $T_4$ 漏极：$T_3$ 侧负载是 $1/g_{m1}$（低阻，利于传流），$T_4$ 侧是 $r_{ds2}$（高阻，利于增益）。

## 七、易混点

| 易混 | 正确记法 |
| --- | --- |
| $(1+\beta)$ 乘还是除 | 共射、共集的 **$R_i$** 里乘；共基的 $R_i$ 整体除；共集的 $R_o$ 除。一句：**从基极看射极的电阻要乘，从射极看基极的电阻要除** |
| $R_E$ 与 $R_E'$ | 凡 $A_v$、$R_i$ 里出现的发射极电阻都要先并 $R_L$ |
| 共漏的 $R_L'$ | 必须写成 $r_{ds}\parallel R_S\parallel R_L$，$r_{ds}$ 不能事后补 |
| 差模 / 共模半电路 | 差模 $R_{SS}$ 短路、共模 $R_{SS}$ 加倍；两条半电路**电阻取值相同、接法不同** |
| 单端 / 双端 | 增益差 2 倍，输出电阻差 2 倍（双端为两半之和） |
| $K_{CMR}$ | 先写定义式再代入，别直接背 $g_mR_{SS}$ |
| $r_{bb'}$ | 与 $\beta$ 无关的串联项只在**共基 $R_i$**、**共集 $R_o$** 两处被 $1+\beta$ 除，其余位置原样保留 |

## 八、近似式对照（仅校核量级，不作答案）

| 首推原式 | 近似 | 近似前提 |
| --- | --- | --- |
| $-\dfrac{\beta(r_{ce}\parallel R_C\parallel R_L)}{r_{bb'}+r_{b'e}}$ | $-g_m\left(R_C\parallel R_L\right)$ | $r_{ce}\to\infty$、$r_{bb'}=0$ |
| $-\dfrac{\beta(R_C\parallel R_L)}{r_{bb'}+r_{b'e}+(1+\beta)R_E}$ | $-\dfrac{R_C\parallel R_L}{R_E}$ | $(1+\beta)R_E\gg r_{be}$、$\beta\gg1$ |
| $\dfrac{r_{ds}+R_L'}{1+g_mr_{ds}}$ | $\dfrac{1}{g_m}$ | $g_mr_{ds}\gg1$、$R_L'\ll r_{ds}$ |
| $r_{ds}\parallel R_S\parallel\dfrac{1}{g_m}$ | $\dfrac{1}{g_m}$ | $g_mr_{ds}\gg1$、$g_mR_S\gg1$ |
| $\dfrac{\beta(R_C\parallel R_L)}{r_{bb'}+r_{b'e}}$ | $g_m\left(R_C\parallel R_L\right)$ | $r_{bb'}=0$ |
| $\dfrac{(1+\beta)(R_E\parallel R_L)}{r_{be}+(1+\beta)(R_E\parallel R_L)}$ | $1$ | $(1+\beta)R_E'\gg r_{be}$ |
| $\dfrac{1+2g_mR_{SS}}{2}$ | $g_mR_{SS}$ | $g_mR_{SS}\gg1$ |
| $\dfrac{r_{be}+(1+\beta)2R_{EE}}{2r_{be}}$ | $g_mR_{EE}$ | $\beta\gg1$、$(1+\beta)R_{EE}\gg r_{be}$ |
| $I_OR_2-I_RR_1=V_T\ln\dfrac{I_R}{I_O}$ | $I_O=I_R\dfrac{R_1}{R_2}$ | $v_{BE1}=v_{BE2}$ |
| $I_OR_2=V_T\ln\dfrac{I_R}{I_O}$ | 迭代求 $I_O$ | 无闭式解 |

## 九、三轮背诵法

- [ ] **第一轮：记骨架** —— 只记每格的「形状」：分子是 $\beta$ 或 $g_m$ 乘负载，分母是输入回路的串联电阻。合上书能说出六个组态各有几项。
- [ ] **第二轮：记分母** —— 全部精力放在分母上。共射类分母 $r_{bb'}+r_{b'e}+(1+\beta)R_E$，共源类分母 $1+g_mr_{ds}$，差分类分母 $1+2g_mR_{SS}$。分母错则全错，分子错只错一项。
- [ ] **第三轮：查特例** —— 用第八节的近似式反推原式是否成立；若把输入短路、负载开路后代不出教科书结论，说明原式记漏了并联项。

## 一句话

> 4.1–4.4 的全部公式只有三条主线：**分母是该节点的总串联电阻、分子是受控源乘并联负载、并联项一个都不能丢**——差放不过是把 $R_{SS}$ 按差模短路、共模加倍各算一次。

相关：[小信号模型](/notes/signals/ecb/small-signal-model/) · [电子电路基础 基本放大器](/notes/signals/ecb/basic-amplifier/) · [电子电路基础 差分放大器](/notes/signals/ecb/differential-amplifier/)

