---
title: "第二章 解析函数 核心题型"
slug: "complex/core-problems/ch2"
description: "题 1 用定义证 f(z) dfrac1z (z neq0) 可导，并求 f'(z) 。"
publishDate: "2026-11-05"
createdAt: "2026-11-05T00:00:00Z"
tags: ["complex","complex-problem"]
series: ["Complex","复变函数核心题型汇总"]
---

# 第二章 解析函数 核心题型

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**说明**
> - 每型 2 题，仿教材例 2.1 – 例 2.9
> - 解答先交代所用结论成立的条件，再列式计算
> - C-R 方程 $u_x=v_y,\ u_y=-v_x$；$f'(z)=u_x+\mathrm{i}v_x$

## 题型 1 ｜用定义证可导（例 2.1）

**题 1** 用定义证 $f(z)=\dfrac1z\ (z\neq0)$ 可导，并求 $f'(z)$。

解：当 $z\neq0$ 且 $\left|\Delta z\right|$ 充分小时 $z+\Delta z\neq0$，差商为
$$
\frac{f(z+\Delta z)-f(z)}{\Delta z}=\frac{1}{\Delta z}\left(\frac{1}{z+\Delta z}-\frac1z\right)=\frac{-1}{z(z+\Delta z)}.
$$
令 $\Delta z\to0$，无论沿何方向都趋于 $-\dfrac{1}{z^2}$，故 $f$ 可导且
$$
f'(z)=-\frac{1}{z^2}.
$$

**题 2** 用定义证 $f(z)=\bar z$ 在 $\mathbb{C}$ 内处处不可导。

解：设 $\Delta z=\Delta x+\mathrm{i}\Delta y$，则
$$
\frac{\Delta\bar z}{\Delta z}=\frac{\Delta x-\mathrm{i}\Delta y}{\Delta x+\mathrm{i}\Delta y}.
$$
取 $\Delta y=0$，该式为 $1$；取 $\Delta x=0$，该式为 $-1$。两方向极限不等，故 $f(z)=\bar z$ 处处不可导。

## 题型 2 ｜连续但不可导（例 2.2）

**题 1** 讨论 $f(z)=x+2y\mathrm{i}$ 的连续性与可导性。

解：$u=x$、$v=2y$ 均连续，故 $f$ 在 $\mathbb{C}$ 上连续。考察差商：取 $\Delta y=0$ 得 $\dfrac{\Delta x}{\Delta x}=1$，取 $\Delta x=0$ 得 $\dfrac{2\Delta y\mathrm{i}}{\Delta y\mathrm{i}}=2$，两极限不等，故处处不可导。

**题 2** 讨论 $f(z)=\operatorname{Re}z=x$ 的连续性与可导性。

解：$u=x$、$v=0$ 连续，故 $f$ 连续。取 $\Delta y=0$ 得差商 $1$，取 $\Delta x=0$ 得差商 $0$，两极限不等，故处处不可导。

## 题型 3 ｜解析性研究（例 2.3）

**题 1** 研究 $f(z)=\left|z\right|^2$ 的解析性。

解：由 $\left|z_0+\Delta z\right|^2=\left|z_0\right|^2+\bar z_0\Delta z+z_0\overline{\Delta z}+\left|\Delta z\right|^2$，得
$$
\frac{\left|z_0+\Delta z\right|^2-\left|z_0\right|^2}{\Delta z}=\bar z_0+z_0\frac{\overline{\Delta z}}{\Delta z}+\overline{\Delta z}.
$$
当 $z_0=0$ 时该式趋于 $0$，故 $f'(0)=0$；当 $z_0\neq0$ 时，$\dfrac{\overline{\Delta z}}{\Delta z}$ 随方向改变，极限不存在。因此 $f$ 仅在 $z=0$ 可导。而 $0$ 的任何邻域内都含不可导点，故 $f$ 处处不解析。

**题 2** 研究 $f(z)=x^2+\mathrm{i}y^2$ 的解析性。

解：$u=x^2$，$v=y^2$，偏导连续且
$$
u_x=2x,\quad u_y=0,\quad v_x=0,\quad v_y=2y.
$$
C-R 方程 $2x=2y$ 只在直线 $y=x$ 上成立，故 $f$ 在 $y=x$ 上可导。但该直线上任一点的邻域都不全在 $y=x$ 上，故 $f$ 处处不解析。

## 题型 4 ｜C-R 方程判别（例 2.4）

**题 1** 判断 $f(z)=\bar z z^2$ 的可导性与解析性。

解：由 $z^2=(x^2-y^2)+2xy\mathrm{i}$ 乘 $x-\mathrm{i}y$ 得
$$
u=x^3+xy^2,\qquad v=x^2y+y^3,
$$
偏导连续，且
$$
u_x=3x^2+y^2,\quad u_y=2xy,\quad v_x=2xy,\quad v_y=x^2+3y^2.
$$
C-R 方程为
$$
3x^2+y^2=x^2+3y^2,\qquad 2xy=-2xy,
$$
即 $x^2=y^2$ 且 $xy=0$，只有 $x=y=0$。故 $f$ 仅在 $z=0$ 可导，处处不解析。

**题 2** 判断 $f(z)=x^2+2xy\mathrm{i}$ 的可导性与解析性。

解：$u=x^2$，$v=2xy$，偏导连续且
$$
u_x=2x,\quad u_y=0,\quad v_x=2y,\quad v_y=2x.
$$
C-R 方程中 $2x=2x$ 恒成立，$0=-2y$ 要求 $y=0$。故 $f$ 在实轴上可导。实轴不含任何邻域，故 $f$ 处处不解析。

## 题型 5 ｜验证解析并求 $f'(z)$（例 2.5）

**题 1** 证 $f(z)=\mathrm{e}^{2x}(\cos2y+\mathrm{i}\sin2y)$ 处处解析，求 $f'$。

解：$u=\mathrm{e}^{2x}\cos2y$，$v=\mathrm{e}^{2x}\sin2y$，偏导连续且
$$
u_x=2\mathrm{e}^{2x}\cos2y=v_y,\qquad u_y=-2\mathrm{e}^{2x}\sin2y=-v_x,
$$
即 C-R 方程在 $\mathbb{C}$ 上处处成立，故 $f$ 处处解析。由 $f'=u_x+\mathrm{i}v_x$ 得
$$
f'(z)=2\mathrm{e}^{2x}\left(\cos2y+\mathrm{i}\sin2y\right)=2f(z).
$$

**题 2** 证 $f(z)=\mathrm{e}^{x}(x\cos y-y\sin y)+\mathrm{i}\,\mathrm{e}^{x}(y\cos y+x\sin y)$ 处处解析，求 $f'$。

解：记
$$
u=\mathrm{e}^{x}(x\cos y-y\sin y),\qquad v=\mathrm{e}^{x}(y\cos y+x\sin y),
$$
偏导连续，且
$$
u_x=\mathrm{e}^{x}(x\cos y-y\sin y+\cos y)=v_y,
$$
$$
u_y=-\mathrm{e}^{x}(x\sin y+y\cos y+\sin y)=-v_x,
$$
故 $f$ 处处解析。又
$$
f'=u_x+\mathrm{i}v_x=\mathrm{e}^{x}\left[(x\cos y-y\sin y+\cos y)+\mathrm{i}(x\sin y+y\cos y+\sin y)\right]=(1+z)\mathrm{e}^{z}.
$$

## 题型 6 ｜由 $f'$ 或 $\operatorname{Im}f$ 判定为常数（例 2.6）

**题 1** 设 $f$ 在 $D$ 解析且 $\operatorname{Im}f(z)\equiv c$，证 $f$ 为常数。

解：由 $v\equiv c$ 得 $v_x=v_y=0$，代入 C-R 方程得 $u_x=u_y=0$。$D$ 为区域，连通，故 $u$ 为常数，从而 $f=u+\mathrm{i}c$ 为常数。

**题 2** 设 $f$ 在 $D$ 解析且 $\left|f(z)\right|\equiv c$，证 $f$ 为常数。

解：$c=0$ 时 $f\equiv0$。设 $c>0$，由 $u^2+v^2=c^2$ 两边求偏导，得
$$
uu_x+vv_x=0,\qquad uu_y+vv_y=0.
$$
用 C-R 方程消去 $u_y,v_y$，第二式化为 $vu_x-uv_x=0$。关于 $u_x,v_x$ 的系数行列式为
$$
\begin{vmatrix}u&v\\v&-u\end{vmatrix}=-\left(u^2+v^2\right)=-c^2\neq0,
$$
故 $u_x=v_x=0$，进而 $f'\equiv0$，$f$ 为常数。

## 题型 7 ｜正交曲线族（例 2.7）

**题 1** 验证 $w=z^2$ 的曲线族 $x^2-y^2=c_1$ 与 $2xy=c_2$ 在 $z\neq0$ 处正交。

解：$f=z^2$ 解析，且 $f'(z)=2z\neq0\ (z\neq0)$，故两族正交。$u=x^2-y^2$，$v=2xy$，两族斜率分别为
$$
k_1=-\frac{u_x}{u_y}=-\frac{2x}{-2y}=\frac{x}{y},\qquad k_2=-\frac{v_x}{v_y}=-\frac{2y}{2x}=-\frac{y}{x},
$$
故 $k_1k_2=-1$。

**题 2** 验证 $w=\mathrm{e}^{z}$ 的 $u=c_1$ 与 $v=c_2$ 正交。

解：$\mathrm{e}^z$ 解析且 $(\mathrm{e}^z)'=\mathrm{e}^z\neq0$，故两族正交。$u=\mathrm{e}^x\cos y$，$v=\mathrm{e}^x\sin y$，斜率为
$$
k_1=-\frac{u_x}{u_y}=\cot y,\qquad k_2=-\frac{v_x}{v_y}=-\tan y,
$$
故 $k_1k_2=-1$。

## 题型 8 ｜对数 $\mathrm{Ln}\,z$ 与主值（例 2.8）

**题 1** 求 $\mathrm{Ln}(-1+\mathrm{i})$ 及其主值。

解：$\left|-1+\mathrm{i}\right|=\sqrt2$，$\arg(-1+\mathrm{i})=\pi-\dfrac{\pi}{4}=\dfrac{3\pi}{4}$，故
$$
\mathrm{Ln}(-1+\mathrm{i})=\frac12\ln2+\mathrm{i}\left(\frac{3\pi}{4}+2k\pi\right),\qquad k\in\mathbb{Z},
$$
主值为 $\dfrac12\ln2+\dfrac{3\pi}{4}\mathrm{i}$。

**题 2** 求 $\mathrm{Ln}\,\mathrm{i}$ 与 $\mathrm{Ln}(-3)$ 及其主值。

解：$\left|\mathrm{i}\right|=1$，$\arg\mathrm{i}=\dfrac{\pi}{2}$，故
$$
\mathrm{Ln}\,\mathrm{i}=\mathrm{i}\left(\frac{\pi}{2}+2k\pi\right),
$$
主值为 $\dfrac{\pi}{2}\mathrm{i}$。又 $\left|-3\right|=3$，$\arg(-3)=\pi$，故
$$
\mathrm{Ln}(-3)=\ln3+\mathrm{i}(\pi+2k\pi),
$$
主值为 $\ln3+\pi\mathrm{i}$。

## 题型 9 ｜一般乘幂 $a^b=\mathrm{e}^{b\mathrm{Ln}a}$（例 2.9）

**题 1** 求 $2^{\mathrm{i}}$ 的值与主值。

解：底数 $2\neq0$，由 $a^b=\mathrm{e}^{b\mathrm{Ln}a}$，
$$
2^{\mathrm{i}}=\mathrm{e}^{\mathrm{i}\left(\ln2+2k\pi\right)}=\mathrm{e}^{-2k\pi}\left(\cos\ln2+\mathrm{i}\sin\ln2\right).
$$
取 $k=0$ 得主值 $\cos\ln2+\mathrm{i}\sin\ln2=\mathrm{e}^{\mathrm{i}\ln2}$。

**题 2** 求 $(1+\mathrm{i})^{\mathrm{i}}$ 的值与主值。

解：$\mathrm{Ln}(1+\mathrm{i})=\dfrac12\ln2+\mathrm{i}\left(\dfrac{\pi}{4}+2k\pi\right)$，故
$$
(1+\mathrm{i})^{\mathrm{i}}=\mathrm{e}^{\mathrm{i}\mathrm{Ln}(1+\mathrm{i})}=\mathrm{e}^{-\left(\frac{\pi}{4}+2k\pi\right)}\mathrm{e}^{\mathrm{i}\frac{\ln2}{2}}.
$$
取 $k=0$ 得主值 $\mathrm{e}^{-\frac{\pi}{4}}\left(\cos\dfrac{\ln2}{2}+\mathrm{i}\sin\dfrac{\ln2}{2}\right)$。

