---
title: "电子电路基础 负反馈放大器"
slug: "signals/ecb/negative-feedback-amplifier"
description: "反馈：将放大电路的输出信号（电压或电流），按一定路径回送到输入端的过程。反馈放大器由一个基本放大器和一个反馈网络构成闭合回路。"
publishDate: "2026-12-18"
createdAt: "2026-12-18T00:00:00Z"
updatedDate: "2026-12-18T20:17:00"
tags: ["signals","electronics"]
series: ["Signals","电子电路基础"]
---

---

# 电子电路基础 负反馈放大器

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**依据**
> 课件《电子电路基础》第 5 章（王蓉，2025 秋，第 11–13 周），符号与课件一致。
> 2025 回放缺失的 5.2.2–5.2.4 取 2026 年课程补截；插图为课堂原页裁剪。

## 5.1 反馈放大器的基本概念

### 5.1.1 反馈放大器的组成

反馈：将放大电路的输出信号（电压或电流），按一定路径回送到输入端的过程。反馈放大器由一个基本放大器和一个反馈网络构成闭合回路。

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/dc00a2bb3492d505daaa02c134a561b6.png" /></div>

<div style="text-align:center">反馈放大器的组成</div>

设基本放大器增益为 $A$（开环增益），反馈网络反馈系数为 $k_f$，则

$$
x_o=Ax_i'
$$

$$
x_f=k_fx_o
$$

$$
x_i'=x_i-x_f
$$

由上述参数定义反馈放大器增益（闭环增益）：

$$
A_f=\frac{x_o}{x_i}=\frac{Ax_i'}{x_i'+x_f}=\frac{A}{1+\frac{x_f}{x_i'}}=\frac{A}{1+T}=\frac{A}{F}
$$

$$
T=\frac{x_f}{x_i'}=\frac{x_f}{x_o}\cdot\frac{x_o}{x_i'}=k_fA
$$

$$
F=1+T=1+k_fA
$$

- $T$ 为环路增益，$F$ 为反馈深度。
- 以 $x_i$ 极性为参考：$x_f$ 为正时 $x_i'=x_i-x_f<x_i$，为负反馈；$x_f$ 为负时 $x_i'>x_i$，为正反馈。
- 负反馈的作用：自动调节、扩展带宽、减小非线性失真、改变输入和输出电阻；代价是增益下降。

### 5.1.2 四种类型负反馈放大器

按输出端采样对象分：

- **电压反馈**：反馈网络在输出端采样输出电压。
- **电流反馈**：反馈网络在输出端采样输出电流。

  按输入端比较方式分：

- **串联反馈**：基本放大器输入端与反馈网络输出端串联，实现电压比较。
- **并联反馈**：基本放大器输入端与反馈网络输出端并联，实现电流比较。

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/ca5c5548962eef632d9256a7a7b71bd4.png" /></div>

  <div style="text-align:center">四种反馈类型</div>

  | 类型 | $A$ | $k_f$ | $T$ | $A_f$ |
  | --- | --- | --- | --- | --- |
  | 电压串联负反馈 | $A_v=\dfrac{v_o}{v_i'}$ | $k_{fv}=\dfrac{v_f}{v_o}$ | $T_v=\dfrac{v_f}{v_i'}$ | $A_{vf}=\dfrac{A_v}{1+T}$ |
  | 电流串联负反馈 | $A_g=\dfrac{i_o}{v_i'}$ | $k_{fr}=\dfrac{v_f}{i_o}$ | $T_r=\dfrac{v_f}{v_i'}$ | $A_{gf}=\dfrac{A_g}{1+T}$ |
  | 电压并联负反馈 | $A_r=\dfrac{v_o}{i_i'}$ | $k_{fg}=\dfrac{i_f}{v_o}$ | $T_g=\dfrac{i_f}{i_i'}$ | $A_{rf}=\dfrac{A_r}{1+T}$ |
  | 电流并联负反馈 | $A_i=\dfrac{i_o}{i_i'}$ | $k_{fi}=\dfrac{i_f}{i_o}$ | $T_i=\dfrac{i_f}{i_i'}$ | $A_{if}=\dfrac{A_i}{1+T}$ |

- 不同的反馈类型，$A$、$k_f$、$A_f$ 必须采用相应的输出量和增益量，不能混用。

### 5.1.3 反馈放大器的判别

**一、反馈元件的判别**

从输入回路与输出回路的公共部分或跨接部分找反馈元件。课件例子：共射电路的 $R_E$ 是输入、输出回路的公共部分，构成电流串联反馈；跨接在输入、输出之间的 $R_f$ 构成电压并联反馈。

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/3010d4fbaeb37c67a288325831fe6d7d.png" /></div>

<div style="text-align:center">反馈元件的判别：共用部分与跨接部分</div>

**二、类型判别（短路法）**

- 输入端短接：反馈网络输出仍作用于基本放大器输入端，为串联反馈；反馈网络输出被短接到地，为并联反馈。
- 输出端短接：反馈网络输入端被短接到地、无信号输入，为电压反馈；输出电流仍作为反馈网络输入，为电流反馈。

  **三、极性判别**

  在闭环任一处断开，假定该处信号极性，沿闭合环路判断电压、电流的极性转换，回到断点：

- 返回极性与初始假定相同，为正反馈；
- 返回极性与初始假定相反，为负反馈。

  判别时不计信号源影响：电压源短路，电流源开路。

## 5.2 负反馈对放大器性能的影响

### 5.2.1 输入电阻

- 串联负反馈使电路的输入电阻增加 $F$ 倍：

  $$
  R_{if}=R_i(1+T)=R_iF
  $$

- 并联负反馈使电路的输入电阻减小 $F$ 倍：

  $$
  R_{if}=\frac{R_i}{1+T}=\frac{R_i}{F}
  $$

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/0796dfb932070e881cdeb389a74d8cfa.png" /></div>

  <div style="text-align:center">串联反馈与并联反馈的输入电阻</div>

### 5.2.2 增益及其稳定性

增益灵敏度：闭环增益 $A_f$（或 $A_{fs}$）对开环增益 $A$（或 $A_s$）变化的敏感程度。

$$
S_{A_f}^{A}=\frac{\Delta A_f/A_f}{\Delta A/A}=\frac{A}{A_f}\cdot\frac{\partial A_f}{\partial A}=\frac{1}{1+T}=\frac{1}{F}
$$

$$
S_{A_{fs}}^{A_s}=\frac{A_s}{A_{fs}}\cdot\frac{\partial A_{fs}}{\partial A_s}=\frac{1}{1+T_s}=\frac{1}{F_s}
$$

对决定 $A$ 的某一参数 $x$，灵敏度可扩展到

$$
S_{A_f}^{x}=\frac{x}{A_f}\frac{\partial A_f}{\partial x}=\frac{x}{A_f}\frac{\partial A_f}{\partial A}\frac{\partial A}{\partial x}=S_{A_f}^{A}S_{A}^{x}
$$

- $F$ 或 $F_s$ 越大，$S_{A_f}^{A}$ 或 $S_{A_{fs}}^{A_s}$ 越小，闭环增益越稳定。
- 反馈只减小相应增益量的灵敏度：例如电流反馈只能减小互导增益灵敏度，不能降低电压增益灵敏度。

  **二、源增益**

  输入信号为 $v_s$ 或 $i_s$ 时，相应增益为反馈放大器的源增益。两种处理方法：

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/8e864ecb659b2db95849a7baf5f33a08.png" /></div>

  <div style="text-align:center">源增益：$R_s$ 并入与不并入基本放大器</div>

  法一：$R_s$ 并入基本放大器：

  $$
  A_s=\frac{R_i}{R_i+R_s}A
  $$

  $$
  A_{fs}=\frac{A_s}{1+T_s}=\frac{A_s}{1+k_fA_s}
  $$

  法二：$R_s$ 不并入基本放大器：

  $$
  A_f=\frac{A}{1+T}
  $$

  $$
  A_{fs}=\frac{R_{if}}{R_{if}+R_s}A_f
  $$

### 5.2.3 输出电阻

**电压负反馈使输出电阻减小：**

$$
R_{of}=\frac{R_o}{1+k_{fv}A_{vst}}=\frac{R_o}{1+T_{st}}=\frac{R_o}{F_{st}}
$$

$$
F_{st}=F_s(R_L\to\infty)=1+T_{st},\qquad T_{st}=k_{fv}A_{vst}
$$

$$
A_{vst}=\frac{R_i}{R_s+R_i}A_{vt}
$$

其中 $A_{vt}$ 为 $R_L\to\infty$ 时基本放大器的电压增益。

**电流负反馈使输出电阻增加：**

$$
R_{of}=R_o(1+k_{fi}A_{isn})=R_o(1+T_{sn})=R_oF_{sn}
$$

$$
F_{sn}=1+k_{fi}A_{isn},\qquad A_{isn}=\frac{R_s}{R_s+R_i}A_{in}
$$

其中 $A_{in}$ 为 $R_L\to0$ 时基本放大器的电流增益。

### 5.2.4 失真和噪声

**一、频率失真**

单极点放大器的开环增益：

$$
A(s)=\frac{A_I}{1+\frac{s}{\omega_p}}
$$

施加反馈系数 $k_f$ 的负反馈后：

$$
A_f(s)=\frac{A(s)}{1+k_fA(s)}=\frac{A_I}{(1+k_fA_I)\left(1+\frac{s}{\omega_{pf}}\right)}
$$

反馈放大器的上限角频率：

$$
\omega_{pf}=\omega_H(1+k_fA_I)=\omega_HF
$$

反馈放大器中频增益：

$$
A_{fI}=\frac{A_I}{1+k_fA_I}=\frac{A_I}{F}
$$

- 负反馈使上限频率扩大到 $F$ 倍、中频增益下降到 $1/F$，增益带宽积近似不变。
- 2026 补充课只展开到频率失真；非线性失真与噪声未在课堂展开。

## 5.3 负反馈放大器的性能分析

### 5.3.1 反馈放大器的分析

从实际反馈放大器中分离基本放大器：

1. 考虑反馈网络对基本放大器输入端的负载效应时：电压反馈令 $v_o=0$（输出端短路），电流反馈令 $i_o=0$（输出端开路），此时实际反馈放大器的输入回路即计及负载效应的基本放大器输入回路。
2. 考虑反馈网络对基本放大器输出端的负载效应时：并联反馈令 $v_i=0$（输入端短路），串联反馈令 $i_i=0$（输入端开路），此时实际反馈放大器的输出回路即计及负载效应的基本放大器输出回路。
3. 反馈系数和反馈网络对基本放大器输出端的负载效应均在同样条件下求得，因此 $k_f$ 可直接借助计及反馈网络负载效应的基本放大器输出回路获得。

   分析五步：

1. 确定反馈元件和反馈类型；
2. 画出计及反馈网络影响的基本放大器等效电路；
3. 计算基本放大器指标（$A$、$R_i$、$R_o$ 等）；
4. 借用基本放大器的输出回路，计算 $k_f$；
5. 计算反馈放大器指标（$A_f$、$R_{if}$、$R_{of}$ 等）。

   <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/6976229a3dcbf5a0a735b1bcf873ed9e.png" /></div>

   <div style="text-align:center">电压串联负反馈：分离基本放大器并求 $k_f$</div>

   例中 $k_{fv}=\dfrac{v_f}{v_o}=\dfrac{R_{E1}}{R_f+R_{E1}}$。

   电压并联负反馈的电压增益：

   $$
   A_{rf}=\frac{v_o}{i_i'}=\frac{A_r}{1+A_rk_{fg}},\qquad R_{if}=\frac{R_i}{1+A_rk_{fg}}
   $$

   $$
   A_{vf}=\frac{v_o}{v_i}=\frac{A_{rf}}{R_{if}}=\frac{A_r}{R_i}=A_v
   $$

- 电压并联负反馈的电压增益即基本放大器的电压增益；同理，电流串联负反馈的电流增益即基本放大器的电流增益。

### 5.3.3 深度负反馈

在负反馈中，环路增益 $T\gg1$ 或 $T_s\gg1$，称为深度负反馈。此时

$$
A_f=\frac{A}{1+T}=\frac{A}{1+k_fA}\approx\frac{1}{k_f}
$$

$$
A_{fs}=\frac{A_s}{1+k_fA_s}\approx\frac{1}{k_f}
$$

- 闭环增益近似等于反馈系数的倒数，与开环增益 $A$（或 $A_s$）无关；$A$ 或 $A_s$ 变化对 $A_f$ 或 $A_{fs}$ 影响很小。
- 深度负反馈时，输入电阻：串联趋于无穷，并联趋于零；输出电阻：电压趋于零，电流趋于无穷。
- 加到基本放大器输入端的电压、电流均趋于零：$v_i'\to0$ 称为虚短路，$i_i'\to0$ 称为虚开路。

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/0b2087e045a6e6db47681c404ee68bcb.png" /></div>

  <div style="text-align:center">深度负反馈例题：电流并联负反馈的源电压增益</div>

  例中电流并联负反馈：

  $$
  k_{fi}=\frac{i_f}{i_o}=-\frac{R_{E2}}{R_f+R_{E2}}
  $$

  $$
  A_{ifs}=\frac{1}{k_{fi}}=-\frac{R_f+R_{E2}}{R_{E2}}
  $$

  $$
  v_o=-i_o(R_L\parallel R_{C2})=-i_oR_L',\qquad v_s=i_sR_s
  $$

  $$
  A_{vfs}=\frac{-i_oR_L'}{i_sR_s}=-A_{ifs}\frac{R_L'}{R_s}=\frac{R_L'(R_f+R_{E2})}{R_sR_{E2}}
  $$

- 直接用反馈放大器增益公式求得的是 $A_{ifs}$；再根据增益转换公式求得 $A_{vfs}$。

## 5.4 负反馈放大器的稳定性

### 5.4.1 判别稳定性的准则

**一、不自激条件**

反馈放大器频率特性：

$$
A_f(j\omega)=\frac{A(j\omega)}{1+T(j\omega)}
$$

中频区 $A(j\omega)=A_I$，$T=k_fA_I$，满足负反馈条件。高频区当

$$
T(j\omega_{\mathrm{osc}})=T(\omega_{\mathrm{osc}})e^{j\varphi_T(\omega_{\mathrm{osc}})}=-1
$$

即

$$
T(\omega_{\mathrm{osc}})=1,\qquad \varphi_T(\omega_{\mathrm{osc}})=\pm\pi
$$

时，即使无输入信号，放大器照样有信号输出，为自激条件。

不产生自激的条件：

$$
\varphi_T(\omega)=\pm\pi,\quad T(\omega)<1\ \text{或}\ T(\omega)<0\ \mathrm{dB}
$$

或

$$
T(\omega)=1\ \text{或}\ 0\ \mathrm{dB}\ \text{时},\quad |\varphi_T(\omega)|<\pi
$$

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/10dc2b836e80b0563aa2fe7f2dec1e0b.png" /></div>

<div style="text-align:center">由 $T(j\omega)$ 波特图判别自激</div>

- $\omega_g$：增益交界角频率，$T(\omega_g)=0\ \mathrm{dB}$。
- $\omega_\varphi$：相角交界角频率，$\varphi_T(\omega_\varphi)=-\pi$。
- 图中在 $\omega_g$ 处 $|\varphi_T|<\pi$，在 $\omega_\varphi$ 处 $T<0\ \mathrm{dB}$，满足不自激条件。

  **二、稳定裕量**

  稳定裕量是反馈放大器远离自激状态的程度。

  相位裕量：

  $$
  \gamma_\varphi=180^\circ-|\varphi_T(\omega_g)|
  $$

  增益裕量：

  $$
  r_g=0-20\lg T(\omega_\varphi)\ \text{或}\ r_g=\frac{1}{T(\omega_\varphi)}
  $$

- 相位裕量为正时放大器稳定，反之自激；增益裕量为正时稳定，且越大越稳定。
- 相位裕度越大，系统越稳定，但时域响应速度越慢；工程上一般取 $\gamma_\varphi=45^\circ\sim60^\circ$。

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/501fbecd6c2e05ef2e9e064735378a1b.png" /></div>

  <div style="text-align:center">相位裕量与阶跃响应</div>

  **三、在幅频特性渐近波特图上判别稳定性**

  $$
  T(\omega_g)=k_fA(\omega_g)=1
  $$

  将 $A(\omega_g)=1/k_f$ 写成

  $$
  20\lg A(\omega_g)=20\lg\frac{1}{k_f}
  $$

  在 $A(\omega)$ 的波特图上作 $20\lg(1/k_f)$ 的水平线，与 $A(\omega)$ 的交点即 $\omega_g$；再在该频率处读出相角，求相位裕量。

- 中频区满足深度负反馈时，闭环增益近似为 $1/k_f$，所以 $1/k_f$ 水平线又称为反馈增益线。
- 单极点系统无条件稳定。

### 集成运放的相位补偿技术

相位补偿技术：在基本放大器或反馈网络中添加电阻、电容等元件，修改环路增益波特图，使得增大 $k_f$ 时仍能获得所需相位裕量。

基本出发点：保证中频增益不变的情况下，增大波特图上第一和第二个极点角频率的间距。

**一、简单电容补偿技术**

将一只补偿电容 $C_\varphi$ 接在集成运放中产生第一个极点频率的节点上，使第一个极点角频率由 $\omega_{p1}$ 降低到 $\omega_d$。

$$
\omega_{p1}=\frac{1}{RC}
$$

加上补偿电容后：

$$
\omega_d=\frac{1}{R(C+C_\varphi)}
$$

<div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/bd0f450c1e179e58010c8fba4b4fa6aa.png" /></div>

<div style="text-align:center">简单电容补偿</div>

- 简单电容补偿所需电容很大，常达 $\mu\mathrm{F}$ 量级，集成工艺难以实现，因此一般改用密勒补偿。

  **二、利用密勒倍增效应实现相位补偿**

  在第二级放大器输入、输出之间跨接补偿电容 $C_c$。$C_c$ 产生两个结果：

1. 与 $R_I$ 并联的有效电容大约增加到 $g_{m\mathrm{II}}R_{\mathrm{II}}C_c$，使第一极点 $p_1$ 向复频面原点移动；
2. 负反馈降低了第二极点 $p_2$ 的阻抗，使 $p_2$ 向远离原点方向移动。

  两极点间距扩大，加长了斜率为 $-20\ \mathrm{dB/十倍频}$ 的下降线段，故又称极点分离技术。

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/e6543b3c84aa318d1d975352b6c1a1e5.png" /></div>

  <div style="text-align:center">密勒补偿的等效电路</div>

  未加补偿电容时：

  $$
  \omega_{p1}=\frac{1}{R_IC_I},\qquad \omega_{p2}=\frac{1}{R_{\mathrm{II}}C_{\mathrm{II}}}
  $$

  加补偿电容后：

  $$
  A_v(s)=\frac{V_o(s)}{V_{in}(s)}=\frac{\left(1-\frac{sC_c}{g_{m\mathrm{II}}}\right)g_{m\mathrm{I}}g_{m\mathrm{II}}R_IR_{\mathrm{II}}}{1+as+bs^2}
  $$

  $$
  a=(C_{\mathrm{II}}+C_c)R_{\mathrm{II}}+(C_I+C_c)R_I+g_{m\mathrm{II}}R_IR_{\mathrm{II}}C_c
  $$

  $$
  b=R_IR_{\mathrm{II}}(C_IC_{\mathrm{II}}+C_cC_I+C_cC_{\mathrm{II}})
  $$

  当 $\omega_{p2}\gg\omega_{p1}$ 时：

  $$
  \omega_{p1}\approx\frac{1}{g_{m\mathrm{II}}R_IR_{\mathrm{II}}C_c},\qquad \omega_{p2}\approx\frac{g_{m\mathrm{II}}C_c}{C_{\mathrm{II}}C_I+C_c(C_I+C_{\mathrm{II}})}
  $$

- 增大 $C_c$，$\omega_{p1}$ 更小、$\omega_{p2}$ 更大，间隔进一步扩大。
- 传函分子还引入零点 $\omega_z\approx g_{m\mathrm{II}}/C_c$，为右半平面零点，对稳定性不利。

  **三、极零点抵消补偿技术**

  针对两个最低极点系统，通过附加电路在第二个极点处引入一个零点以抵消它；由此引入的新极点必须高于原第二个极点，以增加补偿后两极点间的距离。

  <div style="text-align:center"><img src="https://s3.su.bcebos.com/izwarm-obsidian/2026/12/975b7a464c23613f3f10fdaa64e232f7.png" /></div>

  <div style="text-align:center">调零电阻 $R_z$ 与 $C_c$ 串联的极零点抵消补偿</div>

  在补偿电容支路串入调零电阻 $R_z$：

  $$
  \omega_{p3}=-\frac{1}{R_zC_I}
  $$

  $$
  \omega_{z1}=\frac{1}{R_zC_c-C_c/g_{m\mathrm{II}}}
  $$

- $R_z<1/g_{m\mathrm{II}}$：右半平面零点；$R_z\to1/g_{m\mathrm{II}}$ 时 $\omega_{z1}\uparrow$，对稳定性影响减小。
- $R_z>1/g_{m\mathrm{II}}$：左半平面零点。
- $\omega_{z1}=\omega_{p2}$：极零点抵消；$\omega_{p3}>\mathrm{GBW}$ 时为全补偿。
- 采用该补偿电路后主极点一般大于密勒补偿后的主极点，可获得更高的上限频率。

## 一句话

> 负反馈用增益换稳定：$T$ 决定反馈深度，$F=1+T$ 同时管住增益、输入/输出电阻和带宽；环路增益的相位裕量决定它会不会自激，密勒补偿则用一只电容把主极点压低、第二极点推高。

