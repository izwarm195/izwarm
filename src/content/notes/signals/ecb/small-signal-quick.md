---
title: "小信号模型速算"
slug: "signals/ecb/small-signal-quick"
description: "三极管与二极管共用 V_T 26 mathrm{mV} （室温），所以 1 mathrm{mA} 对应 38.5 mathrm{mS} 或 26 Omega ， 这两个数背下来 。"
publishDate: "2026-11-20"
createdAt: "2026-11-20T00:00:00Z"
updatedDate: "2026-11-23T14:02:29"
tags: ["signals","electronics"]
series: ["Signals","电子电路基础"]
---

# 小信号模型速算

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**依据**
> 《电子线路 线性部分》第5版 第 1–3 章。原理与符号见 [小信号模型](/notes/signals/ecb/small-signal-model/)，本篇只讲**做题时的顺序**。

## 零、总口诀

> 先定 Q，再求 $g_m$，后补结电容，最后挂 $r_{ce}$、$r_{ds}$。
>
> 所有 $g_m$、$r$ 都只由 **Q 点** 决定，与信号无关；Q 点算错，后面全废。

<svg viewBox="0 0 720 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="#444"/></marker></defs>
<g stroke="#444" stroke-width="2" fill="none">
<rect x="10" y="30" width="110" height="44" rx="6" fill="#eef4fb"/>
<rect x="160" y="30" width="110" height="44" rx="6" fill="#eef4fb"/>
<rect x="310" y="30" width="110" height="44" rx="6" fill="#fdf6e3"/>
<rect x="460" y="30" width="110" height="44" rx="6" fill="#fdf6e3"/>
<rect x="600" y="30" width="110" height="44" rx="6" fill="#f3eefb"/>
<path d="M120,52 H158" marker-end="url(#ar)"/>
<path d="M270,52 H308" marker-end="url(#ar)"/>
<path d="M420,52 H458" marker-end="url(#ar)"/>
<path d="M570,52 H598" marker-end="url(#ar)"/>
</g>
<g fill="#222" text-anchor="middle">
<text x="65" y="50">① 定 Q 点</text><text x="65" y="66">$I_Q$, $V_{GSQ}$</text>
<text x="215" y="50">② 算 $g_m$</text><text x="215" y="66">$I_Q$ ÷ 电压</text>
<text x="365" y="50">③ 换算 $r$</text><text x="365" y="66">$r=1/g_m$ 或 $\beta/g_m$</text>
<text x="515" y="50">④ 挂 $r_{ce}$/$r_{ds}$</text><text x="515" y="66">$V_A/I_Q$</text>
<text x="655" y="50">⑤ 高频件</text><text x="655" y="66">$C_{b'e}$, $C_{b'c}$, $C_{gd}$</text>
</g>
<text x="365" y="105" fill="#666" text-anchor="middle">低频一律省略 ⑤；做题九成只到 ③。</text>
</svg>

## 一、第一步：定 Q 点（唯一要解方程的地方）

| 器件 | 做法 | 坑 |
| --- | --- | --- |
| 二极管 | $I_Q$ 由外电路直给 | 先确认导通；截止则 $r_j\to\infty$ |
| 三极管 | 先判状态，再列 $I_BQ=(V_{BB}-V_{BE(on)})/R_B$ | 放大的前提 $V_{CEQ}>V_{CE(sat)}$，否则模型失效 |
| MOS / 结型管 | 先假设饱和区，解出 $V_{GSQ}$ | **必须回代校验**：MOS 要 $v_{DS}>v_{GS}-V_{th}$，结型管要 $v_{DS}>v_{GS}-V_{GS(off)}$；不满足则进非饱和区，$g_m$ 公式作废 |

> <img class="callout-badge" src="/media/icons/lightbulb.svg" alt="tip">**省时间的判据**
> 放大电路里器件通常已在饱和区（恒流区），做题时可直接假设，但**末尾花 5 秒回代校核**，这是阅卷最常扣分处。

## 二、第二步：$g_m$ 只用「电流 ÷ 电压」

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/11/036a94d67291fd51cfee2d9b16096b0f.svg" /></div>

<div style="text-align:center">Q 点切线的斜率即 $g_m$</div>

| 器件 | 待求量 | 一步公式 | 数据来源 |
| --- | --- | --- | --- |
| 二极管 | $r_j$ | $V_T/I_Q$ | 只需 $I_Q$ |
| 三极管 | $g_m$ | $I_{CQ}/V_T$ | 只需 $I_{CQ}$ |
| 三极管 | $r_{be}$ | $\beta/g_m=\beta V_T/I_{CQ}$ | 需要 $\beta$ |
| MOS | $g_m$ | $\dfrac{2I_{DQ}}{V_{GSQ}-V_{th}}$ | 需要 $V_{GSQ}$ |
| MOS（备用） | $g_m$ | $\sqrt{2\mu_n C_{ox}\frac{W}{L}I_{DQ}}$ | 题目给工艺参数才用 |
| 结型管 | $g_m$ | $\dfrac{2I_{DQ}}{\lvert V_{GSQ}-V_{GS(off)}\rvert}$ | 需要 $V_{GSQ}$ |

- 三极管与二极管共用 $V_T=26\ \mathrm{mV}$（室温），所以 $1\ \mathrm{mA}$ 对应 $38.5\ \mathrm{mS}$ 或 $26\ \Omega$，**这两个数背下来**。
- 结型管**不要**走 $I_{DSS}\to g_{m0}\to g_m$ 的老路，直接用 $I_{DQ}$ 与 $V_{GSQ}$，一步到位。

  $$
  g_{m0}=\frac{2I_{DSS}}{\lvert V_{GS(off)}\rvert},\qquad g_m=g_{m0}\sqrt{\frac{I_{DQ}}{I_{DSS}}}
  $$

  上式为校核用，不是速算用。

## 三、第三步：换算成模型里的电阻

### 1. 输入侧

$$
r_e=\frac{V_T}{I_{EQ}}\approx\frac{1}{g_m},\qquad r_{be}=\frac{V_T}{I_{BQ}}=(1+\beta)r_e=\frac{\beta}{g_m}
$$

- 三极管混 $\pi$ 模型内部已是 $r_{be}=\beta/g_m$，**别再串一次 $r_e$**，重复计入是最常见的错误。
- 若题目给的 $\beta$ 很小（如 $\beta=20$），$r_{be}$ 会失真，需按题意处理。

### 2. 输出侧：$r_{ce}$ 与 $r_{ds}$

三极管的 $r_{ce}$ 和 MOS 的 $r_{ds}$ 是**同一个东西**——厄尔利电压除以工作点电流，只换下标：

$$
r_{ce}=\frac{\lvert V_A\rvert}{I_{CQ}}\quad\text{（BJT）},\qquad r_{ds}=\frac{\lvert V_A\rvert}{I_{DQ}}\quad\text{（MOS）}
$$

| 项              | 说明                                                                       |
| -------------- | ------------------------------------------------------------------------ |
| $V_A$          | 厄尔利电压，BJT 常给 $50\sim150\ \mathrm{V}$（教材例题多用 100、120、150 V）               |
| 题给 $\lambda$ 时 | $r_{ce}=\dfrac{1}{\lambda I_{CQ}}$，$\lambda=\dfrac{1}{\lvert V_A\rvert}$ |
| 题不给时           | 取 $\lvert V_A\rvert=50\ \mathrm{V}$ 并在答案里注明，或直接写「$r_{ce}$ 忽略」            |
| 符号             | NPN 的 $V_A$ 本身带负号，**取绝对值**即可，方向由 $g_mv_{be}$ 决定                          |

- $r_{ce}$ 与 $I_{CQ}$ 成反比：$1\ \mathrm{mA}$、$\lvert V_A\rvert=100\ \mathrm{V}$ 时 $r_{ce}=100\ \mathrm{k\Omega}$；电流降到 $0.1\ \mathrm{mA}$，$r_{ce}$ 升到 $1\ \mathrm{M\Omega}$。
- 因此 **$r_{ce}$ 是大电流工作点才必须挂的项**，小电流时它可以比 $R_C$ 大两个量级。

### 3. 什么时候必须挂 $r_{ce}$

| 场景 | 为什么不能丢 |
| --- | --- |
| 共射 $A_v$ | $A_v=-\dfrac{\beta\left(r_{ce}\parallel R_C\parallel R_L\right)}{r_{be}}$，$r_{ce}$ 直接与 $R_C$ 并联 |
| 增益极限 | $A_{v\max}=-g_mr_{ce}=-\dfrac{\lvert V_A\rvert}{V_T}$，这是单管共射的天花板（4-11 的考点） |
| 有源负载、电流源 | 输出电阻本身就是 $r_{ce}$，它是主角 |
| 共基 $R_o'$ | $r_{ce}$ 被 $\left(1+\dfrac{\beta R_s'}{r_{be}}\right)$ 放大，留与不留差几倍 |
| 差放 $R_{od}$ | 双端输出 $R_{od}=2r_{ce}$ |

判据很简单：**把 $r_{ce}$ 与它并联的电阻比一比**。

| $I_{CQ}$ | $r_{ce}$（$\lvert V_A\rvert=100\ \mathrm{V}$） | 与 $R_C=5\ \mathrm{k\Omega}$ 之比 | 处理 |
| --- | --- | --- | --- |
| $0.1\ \mathrm{mA}$ | $1\ \mathrm{M\Omega}$ | 200 倍 | 可丢，误差 0.5% |
| $1\ \mathrm{mA}$ | $100\ \mathrm{k\Omega}$ | 20 倍 | 可丢，误差 5% |
| $5\ \mathrm{mA}$ | $20\ \mathrm{k\Omega}$ | 4 倍 | **不能丢**，误差 20% |

- 丢掉时要在答案里写一句「忽略 $r_{ce}$（因 $R_C\ll r_{ce}$）」，这是给分点。

## 四、第四步：挂结电容（只在高频题）

$$
\omega_T=\frac{g_m}{C_{b'e}+C_{b'c}},\qquad C_{\mu}\text{ 用米勒等效拆成 }C_{in}=C_{\mu}(1+A_v)\ \text{与}\ C_{out}=C_{\mu}(1+1/A_v)
$$

- 先算**中频** $A_v$，再算米勒电容，最后算 $f_H$；顺序反了会循环。
- 低频题把所有 $C$ 开路、$L$ 短路，模型只剩 $r$ 与 $g_m$，**不必画出电容**。

## 五、常见器件速查数（$V_T=26\ \mathrm{mV}$）

| $I_{CQ}$ / $I_{DQ}$ | 三极管 $g_m$ | 三极管 $r_{ce}$（$\lvert V_A\rvert=100\ \mathrm{V}$） | 二极管 $r_j$ |
| --- | --- | --- | --- |
| $0.1\ \mathrm{mA}$ | $3.85\ \mathrm{mS}$ | $1\ \mathrm{M\Omega}$ | $260\ \Omega$ |
| $0.5\ \mathrm{mA}$ | $19.2\ \mathrm{mS}$ | $200\ \mathrm{k\Omega}$ | $52\ \Omega$ |
| $1\ \mathrm{mA}$ | $38.5\ \mathrm{mS}$ | $100\ \mathrm{k\Omega}$ | $26\ \Omega$ |
| $2\ \mathrm{mA}$ | $76.9\ \mathrm{mS}$ | $50\ \mathrm{k\Omega}$ | $13\ \Omega$ |
| $5\ \mathrm{mA}$ | $192\ \mathrm{mS}$ | $20\ \mathrm{k\Omega}$ | $5.2\ \Omega$ |

- $r_{ce}$ 与 $g_m$ 反向变化：$g_m\propto I_{CQ}$，$r_{ce}\propto1/I_{CQ}$，两者乘积恒为 $\lvert V_A\rvert/V_T$——这正是增益极限的来源。

## 六、四步校核清单

1. **量纲**：$g_m$ 应是 mA/V 或 mS；若算出 $10^{-4}$ 量级，多半 $V_T$ 用了 0.026 V 但电流用的 A，统一单位。
2. **数量级**：三极管 $g_m$ 在数 mS 到数百 mS；MOS $g_m$ 常在 $0.1\sim10\ \mathrm{mS}$；$r_{ce}$、$r_{ds}$ 在 $10\ \mathrm{k}\Omega\sim1\ \mathrm{M}\Omega$（$\lvert V_A\rvert=100\ \mathrm{V}$ 时等于 $100\ \mathrm{V}/I_Q$）。算出 $r_{ce}$ 只有几百欧，多半把 mA 代成了 A。
3. **符号与方向**：$g_m v_{be}$ 是受控源，方向从 $c$ 流向 $e$（NPN）；MOS 从 $d$ 流向 $s$（NMOS），别把受控源当独立源解。
4. **$r_{ce}$ 该不该留**：与它并联的 $R_C$（或 $R_L$）比一比，比值超过 10 倍可丢，不到 5 倍必留。

## 七、一句话

> 速算 = 定 Q 点 → 电流除以电压 → 参数反比换算（$r_{ce}$ 与 $g_m$ 的乘积恒为 $\lvert V_A\rvert/V_T$）→ 低频丢掉电容；受控源只写 $g_m v$，永不与 $r$ 重复计入。

相关：[小信号模型](/notes/signals/ecb/small-signal-model/) · [电子电路基础 公式背诵表 4.1-4.4](/notes/signals/ecb/formula-sheet-4-1/) · [电子电路基础 习题分类 第4章](/notes/signals/ecb/exercise-ch4/)

