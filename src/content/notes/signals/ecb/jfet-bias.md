---
title: "结型场效应管 直流工作点"
slug: "signals/ecb/jfet-bias"
description: "上式只在 饱和区 成立；非饱和区是另一条含 v_{DS} 的式子，做工作点题时很少用。"
publishDate: "2026-11-21"
createdAt: "2026-11-21T00:00:00Z"
tags: ["signals","electronics"]
series: ["Signals","电子电路基础"]
---

# 结型场效应管 直流工作点

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**依据**
> 《电子线路 线性部分》第5版 第3章 3.3、第4章 4.2.1；符号与该书一致。小信号参数见 [小信号模型](/notes/signals/ecb/small-signal-model/)，本文只讲**直流量**。

## 一、只有两个参数

$$
i_D=I_{DSS}\left(1-\frac{v_{GS}}{V_{GS(\mathrm{off})}}\right)^2\qquad\text{（饱和区）}
$$

| 参数 | 含义 | N 沟道 | P 沟道 |
| --- | --- | --- | --- |
| $I_{DSS}$ | $v_{GS}=0$ 时的漏极电流 | 正 | 正（取绝对值） |
| $V_{GS(\mathrm{off})}$ | 夹断电压，使 $i_D=0$ 的栅源电压 | 负 | 正 |
| $g_{m0}$ | $v_{GS}=0$ 处的跨导 | $\dfrac{2I_{DSS}}{\lvert V_{GS(\mathrm{off})}\rvert}$ | 同式 |

- 上式只在**饱和区**成立；非饱和区是另一条含 $v_{DS}$ 的式子，做工作点题时很少用。
- JFET 没有「增强」模式：$v_{GS}$ 只能朝夹断方向走，越过 0 会使栅结正偏。

## 二、三种偏置的解析解法

### 1. 自给偏置（自偏置）

栅极经 $R_G$ 接地、源极经 $R_S$ 接地，靠 $I_DR_S$ 自己产生负偏压。

$$
V_G=0,\qquad v_{GS}=-I_DR_S
$$

代入平方律：

$$
I_D=I_{DSS}\left(1+\frac{I_DR_S}{V_{GS(\mathrm{off})}}\right)^2=I_{DSS}\left(1-\frac{I_DR_S}{\lvert V_{GS(\mathrm{off})}\rvert}\right)^2
$$

- 这是关于 $I_D$ 的一元二次方程，两个根中只有一个物理上成立。
- 优点：只需一组电源；缺点：$I_D$ 受管子参数离散影响大。

### 2. 分压式偏置

$R_{G1}$、$R_{G2}$ 分压定栅极电位，源极仍有 $R_S$。

$$
V_G=\frac{R_{G2}}{R_{G1}+R_{G2}}V_{DD},\qquad v_{GS}=V_G-I_DR_S
$$

$$
I_D=I_{DSS}\left(1-\frac{V_G-I_DR_S}{V_{GS(\mathrm{off})}}\right)^2
$$

- 栅极电流为零，故 $R_{G1}\parallel R_{G2}$ 只影响输入电阻，不影响工作点（但要取大，如 MΩ 量级）。
- 4-6(a) 即此结构：$V_G=3.13\ \mathrm{V}$，$R_S=2\ \mathrm{k\Omega}$，$V_{GS(\mathrm{off})}=-2\ \mathrm{V}$，$I_{DSS}=5\ \mathrm{mA}$，解得 $I_{DQ}=1.94\ \mathrm{mA}$、$V_{GSQ}=-0.75\ \mathrm{V}$。

### 3. 固定偏置

栅极直接接 $V_{GG}$，源极接地：

$$
v_{GS}=V_{GG}\ \text{（常量）},\qquad I_D=I_{DSS}\left(1-\frac{V_{GG}}{V_{GS(\mathrm{off})}}\right)^2
$$

- 无需求方程，直接代；$R_S$ 不存在，稳定性最差，实际只用于双电源场合。

## 三、舍根的判据

二次方程必出两根，**按物理约束舍一根**，判据依次为：

1. $0\le I_D\le I_{DSS}$；
2. $V_{GS(\mathrm{off})}\le v_{GS}\le0$（N 沟道）；
3. 回代 $v_{DS}=V_{DD}-I_D(R_D+R_S)$，须满足饱和判据（见第四节）。

   以 4-6(a) 为例，两根为 $1.94\ \mathrm{mA}$ 与 $3.39\ \mathrm{mA}$；后者对应 $v_{GS}=-3.65\ \mathrm{V}<V_{GS(\mathrm{off})}=-2\ \mathrm{V}$，沟道已夹断，舍去。

> <img class="callout-badge" src="/media/icons/lightbulb.svg" alt="tip">**更快的一步**
> 直接把平方律代入 $v_{GS}=V_G-I_DR_S$，**先解 $v_{GS}$ 的二次方程**，再用 $I_D=(V_G-v_{GS})/R_S$ 回代。$v_{GS}$ 的两个根一个落在 $[V_{GS(\mathrm{off})},0]$、一个落在区间外，判断比 $I_D$ 直观。

## 四、图解法与饱和校核

图解法：在转移特性 $i_D$–$v_{GS}$ 平面上画直流负载线

$$
i_D=\frac{V_G-v_{GS}}{R_S}
$$

它与转移特性的交点即 Q 点。自给偏置时 $V_G=0$，负载线过原点，斜率 $-1/R_S$。

饱和区（放大区）判据：

$$
v_{DS}>v_{GS}-V_{GS(\mathrm{off})}\qquad\Longleftrightarrow\qquad v_{GD}<V_{GS(\mathrm{off})}
$$

- 右边形式更好用：只要**栅-漏电压比夹断电压更负**，漏端就已夹断。
- 若不满足，管子进入非饱和区（可变电阻区），平方律失效，$g_m$ 公式也不能用。
- 4-6(a) 校核：$v_{GD}=V_{DD}-I_D(R_D+R_S)$ 一侧算得 $11\ \mathrm{V}$，远大于 $-2\ \mathrm{V}$，故在饱和区。

## 五、N 沟道与 P 沟道的区别

| 项 | N 沟道 | P 沟道 |
| --- | --- | --- |
| 导电载流子 | 电子 | 空穴 |
| 栅极材料 | P 型（与 N 沟道形成 PN 结） | N 型 |
| 栅结偏置 | $v_{GS}\le0$（反偏） | $v_{GS}\ge0$（反偏） |
| $V_{GS(\mathrm{off})}$ | 负，如 $-2\sim-6\ \mathrm{V}$ | 正，如 $+2\sim+6\ \mathrm{V}$ |
| $v_{GS}$ 允许范围 | $V_{GS(\mathrm{off})}\le v_{GS}\le0$ | $0\le v_{GS}\le V_{GS(\mathrm{off})}$ |
| $v_{DS}$ 极性 | 正 | 负 |
| 电流方向 | 漏 → 源 | 源 → 漏 |
| 电源 | 正电源，源极接低电位 | 负电源，源极接高电位 |
| 符号箭头 | 指向沟道（栅极箭头朝里） | 背离沟道（栅极箭头朝外） |
| 转移特性 | 第二象限（$v_{GS}<0$，$i_D>0$） | 第四象限（$v_{GS}>0$，$i_D<0$） |
| 平方律 | 同式 | 同式 |
| 小信号模型 | 完全相同 | 完全相同 |

关键一句：**P 沟道的转移特性就是 N 沟道曲线绕原点旋转 180°**——电压、电流同时反号，形状不变。

## 六、P 沟道的统一处理法

不必重背一套公式，二选一：

**法一：取绝对值。** 令 $I_D=\lvert i_D\rvert$、$V_{GS}=\lvert v_{GS}\rvert$、$V_{GS(\mathrm{off})}=\lvert V_{GS(\mathrm{off})}\rvert$、$V_{DS}=\lvert v_{DS}\rvert$，则 N 沟道的**全部公式、判据、二次方程原样可用**。

**法二：整体翻转。** 把 P 沟道电路画成「源极在上、负电源在下、电流向上」，再与 N 沟道电路逐点对照，所有方程形式不变。

- 两种法的实质相同：JFET 的方程是**奇对称**的，反号后仍成立。
- 唯一要单独记的是**符号与方向**：电源极性、电流箭头、$V_{GS(\mathrm{off})}$ 的正负。

## 七、易错点

1. **把 $V_{GS(\mathrm{off})}$ 当正值代入**：N 沟道必须代负值，否则 $(1-v_{GS}/V_{GS(\mathrm{off})})$ 整项符号错，解出的 $I_D$ 会大于 $I_{DSS}$。
2. **忘了 $R_S$ 的压降**：栅极电位是 $V_G$，源极不是地；$v_{GS}=V_G-I_DR_S$，不是 $V_G$。
3. **解完不校核饱和**：两根都「看起来合理」时，只有回代 $v_{DS}$ 才能定。
4. **把 $I_{DSS}$ 当成最大电流之外的量**：$I_{DSS}$ 就是 $v_{GS}=0$ 时的 $I_D$，是 JFET 的最大漏流，$I_D$ 不可能超过它。
5. **P 沟道照抄 N 沟道的电源极性**：P 沟道源极接高电位，栅极相对源极为正，电路图上下颠倒。

## 一句话

> 结型管的直流工作点只有一条方程 $i_D=I_{DSS}(1-v_{GS}/V_{GS(\mathrm{off})})^2$ 加一条偏置关系 $v_{GS}=V_G-I_DR_S$；N 与 P 的差别不在公式，只在**电压电流的符号与电源极性**，取绝对值后两者完全同解。

相关：[小信号模型](/notes/signals/ecb/small-signal-model/) · [电子电路基础 公式背诵表 4.1-4.4](/notes/signals/ecb/formula-sheet-4-1/) · [电子电路基础 习题分类 第4章](/notes/signals/ecb/exercise-ch4/)

