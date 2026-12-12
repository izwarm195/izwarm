---
title: "第一章 复数与复变函数 核心题型"
slug: "complex/core-problems/ch1"
description: "题 1 z_1 3+4 mathrm{i}, z_2 1 2 mathrm{i} ，求 dfrac{z_1}{z_2} 、 overline{ left( dfrac{z_1}{z_2} right)} ，并验证 overline{ left( dfrac{z_1}{z_2} r…"
publishDate: "2026-11-05"
createdAt: "2026-11-05T00:00:00Z"
tags: ["complex","complex-problem"]
series: ["Complex","复变函数核心题型汇总"]
---

# 第一章 复数与复变函数 核心题型

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**说明**
> - 每型 2 题，仿教材例 1.1 – 例 1.11
> - 解答先交代所用结论成立的条件，再列式计算；主值约定 $\arg z\in(-\pi,\pi]$

## 题型 1 ｜复数的商与共轭运算（例 1.1）

**题 1** $z_1=3+4\mathrm{i},\ z_2=1-2\mathrm{i}$，求 $\dfrac{z_1}{z_2}$、$\overline{\left(\dfrac{z_1}{z_2}\right)}$，并验证 $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2}$。

解：因 $z_2\neq0$，除法有意义。由
$$
\frac{z_1}{z_2}=\frac{(3+4\mathrm{i})(1+2\mathrm{i})}{1^2+2^2}=\frac{-5+10\mathrm{i}}{5}=-1+2\mathrm{i}
$$
得 $\overline{\left(\dfrac{z_1}{z_2}\right)}=-1-2\mathrm{i}$。又
$$
\frac{\bar z_1}{\bar z_2}=\frac{(3-4\mathrm{i})(1-2\mathrm{i})}{5}=\frac{-5-10\mathrm{i}}{5}=-1-2\mathrm{i},
$$
两式相等，故 $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2}$。

**题 2** $z_1=4+\mathrm{i},\ z_2=2-3\mathrm{i}$，同上。

解：因 $z_2\neq0$，
$$
\frac{z_1}{z_2}=\frac{(4+\mathrm{i})(2+3\mathrm{i})}{13}=\frac{5+14\mathrm{i}}{13},\qquad \overline{\left(\frac{z_1}{z_2}\right)}=\frac{5-14\mathrm{i}}{13}.
$$
又
$$
\frac{\bar z_1}{\bar z_2}=\frac{(4-\mathrm{i})(2-3\mathrm{i})}{13}=\frac{5-14\mathrm{i}}{13},
$$
与上式一致。

## 题型 2 ｜共轭恒等式与模不等式（例 1.2、例 1.4）

**题 1** 证明 $\left|z_1+z_2\right|^2+\left|z_1-z_2\right|^2=2\left(\left|z_1\right|^2+\left|z_2\right|^2\right)$。

解：由 $\left|z\right|^2=z\bar z$，
$$
\left|z_1\pm z_2\right|^2=\left|z_1\right|^2+\left|z_2\right|^2\pm\left(z_1\bar z_2+\bar z_1z_2\right)=\left|z_1\right|^2+\left|z_2\right|^2\pm2\operatorname{Re}\left(z_1\bar z_2\right).
$$
两式相加，交叉项抵消，得 $2\left(\left|z_1\right|^2+\left|z_2\right|^2\right)$。

**题 2** 证明 $\left|z_1-z_2\right|\geqslant\left|\left|z_1\right|-\left|z_2\right|\right|$。

解：由三角不等式，
$$
\left|z_1\right|=\left|\left(z_1-z_2\right)+z_2\right|\leqslant\left|z_1-z_2\right|+\left|z_2\right|,
$$
即 $\left|z_1\right|-\left|z_2\right|\leqslant\left|z_1-z_2\right|$。交换 $z_1,z_2$ 又得 $\left|z_2\right|-\left|z_1\right|\leqslant\left|z_1-z_2\right|$，故
$$
\left|\left|z_1\right|-\left|z_2\right|\right|\leqslant\left|z_1-z_2\right|.
$$

## 题型 3 ｜三角表示式与指数表示式（例 1.3）

**题 1** 化 $z=-1+\sqrt3\,\mathrm{i}$ 为三角式与指数式。

解：$r=\left|z\right|=2$，点位于第二象限，故 $\arg z=\pi-\arctan\sqrt3=\dfrac{2\pi}{3}$，于是
$$
z=2\left(\cos\frac{2\pi}{3}+\mathrm{i}\sin\frac{2\pi}{3}\right)=2\mathrm{e}^{\frac{2\pi}{3}\mathrm{i}}.
$$

**题 2** 化 $z=1+\cos\theta+\mathrm{i}\sin\theta\ (0<\theta<\pi)$ 为三角式与指数式。

解：由半角公式 $1+\cos\theta=2\cos^2\dfrac{\theta}{2}$、$\sin\theta=2\sin\dfrac{\theta}{2}\cos\dfrac{\theta}{2}$。因 $0<\theta<\pi$ 时 $\cos\dfrac{\theta}{2}>0$，可取 $r=2\cos\dfrac{\theta}{2}>0$，故
$$
z=2\cos\frac{\theta}{2}\left(\cos\frac{\theta}{2}+\mathrm{i}\sin\frac{\theta}{2}\right)=2\cos\frac{\theta}{2}\,\mathrm{e}^{\frac{\theta}{2}\mathrm{i}}.
$$

## 题型 4 ｜复向量的模与方向（例 1.5）

**题 1** 电场强度 $E=2-2\sqrt3\,\mathrm{i}$，求大小与方向。

解：
$$
\left|E\right|=\sqrt{2^2+\left(2\sqrt3\right)^2}=4.
$$
$E$ 位于第四象限，故 $\arg E=-\arctan\dfrac{2\sqrt3}{2}=-\dfrac{\pi}{3}$，即大小为 $4$，方向与正实轴成 $-\dfrac{\pi}{3}$。

**题 2** 力 $F=-3-3\mathrm{i}$，求大小与方向。

解：$\left|F\right|=3\sqrt2$。$F$ 位于第三象限，故 $\arg F=\arctan1-\pi=-\dfrac{3\pi}{4}$，即大小为 $3\sqrt2$，方向为 $-\dfrac{3\pi}{4}$。

## 题型 5 ｜方根与几何意义（例 1.6）

**题 1** 求 $\sqrt[4]{-4}$，说明几何意义。

解：$-4=4\mathrm{e}^{\pi\mathrm{i}}$，故
$$
\sqrt[4]{-4}=\sqrt2\,\mathrm{e}^{\mathrm{i}\frac{\pi+2k\pi}{4}}=\sqrt2\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{4}+\frac{k\pi}{2}\right)},\qquad k=0,1,2,3,
$$
即 $1+\mathrm{i},\ -1+\mathrm{i},\ -1-\mathrm{i},\ 1-\mathrm{i}$。四点的模均为 $\sqrt2$，辐角依次相差 $\dfrac{\pi}{2}$，故为圆 $\left|z\right|=\sqrt2$ 内接正方形的四个顶点。

**题 2** 求 $\sqrt[3]{8\mathrm{i}}$，说明几何意义。

解：$8\mathrm{i}=8\mathrm{e}^{\frac{\pi}{2}\mathrm{i}}$，故
$$
\sqrt[3]{8\mathrm{i}}=2\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{6}+\frac{2k\pi}{3}\right)},\qquad k=0,1,2,
$$
即 $\sqrt3+\mathrm{i},\ -\sqrt3+\mathrm{i},\ -2\mathrm{i}$，为圆 $\left|z\right|=2$ 内接正三角形的三个顶点。

## 题型 6 ｜直线、线段的复数方程（例 1.7）

**题 1** 求过 $z_1=1+\mathrm{i}$、$z_2=2-3\mathrm{i}$ 的直线与线段的复数方程，及线段中点。

解：因 $z_2-z_1=1-4\mathrm{i}\neq0$，过两点的直线为
$$
z=z_1+t\left(z_2-z_1\right)=1+\mathrm{i}+t(1-4\mathrm{i}),\qquad t\in\mathbb{R},
$$
线段为同一式中的 $t\in[0,1]$。中点为
$$
z=\frac{z_1+z_2}{2}=\frac32-\mathrm{i}.
$$

**题 2** 判断 $z_1=1+\mathrm{i},\ z_2=2+3\mathrm{i},\ z_3=3+5\mathrm{i}$ 是否共线。

解：因 $z_2\neq z_1$，三点共线等价于 $\dfrac{z_3-z_1}{z_2-z_1}\in\mathbb{R}$。由
$$
\frac{z_3-z_1}{z_2-z_1}=\frac{2+4\mathrm{i}}{1+2\mathrm{i}}=2\in\mathbb{R}
$$
知三点共线，且 $z_2$ 位于 $z_1,z_3$ 之间。

## 题型 7 ｜方程（不等式）表示的图形（例 1.8）

**题 1** 说明 $\left|z-1+\mathrm{i}\right|=\left|z+2\right|$ 表示的图形。

解：等式两端非负，可平方。几何上它表示到 $1-\mathrm{i}$ 与 $-2$ 距离相等的点集，即两点连线的中垂线。由
$$
(x-1)^2+(y+1)^2=(x+2)^2+y^2
$$
化简得 $y=3x+1$。

**题 2** 说明 $1<\left|z-2\mathrm{i}\right|\leqslant2$ 表示的图形。

解：它表示以 $2\mathrm{i}$ 为心、内半径 $1$（不含）、外半径 $2$（含）的圆环域。

## 题型 8 ｜旋转法求多边形顶点（例 1.9）

**题 1** 正三角形两顶点 $z_1=0,\ z_2=2$，求第三顶点。

解：第三顶点由 $z_2$ 绕 $z_1$ 旋转 $\pm\dfrac{\pi}{3}$ 得到，故有两个解：
$$
z_3=z_1+\mathrm{e}^{\pm\frac{\pi}{3}\mathrm{i}}\left(z_2-z_1\right)=2\mathrm{e}^{\pm\frac{\pi}{3}\mathrm{i}},
$$
即 $z_3=1+\sqrt3\,\mathrm{i}$ 或 $z_3'=1-\sqrt3\,\mathrm{i}$。

**题 2** 正方形一边两端点 $z_1=1+\mathrm{i},\ z_2=3+\mathrm{i}$，求另两顶点。

解：边向量 $z_2-z_1=2$，旋转 $\pm\dfrac{\pi}{2}$ 得
$$
z_3=z_2\pm\mathrm{i}\left(z_2-z_1\right),\qquad z_4=z_1\pm\mathrm{i}\left(z_2-z_1\right).
$$
取 $+$ 号得 $z_3=3+3\mathrm{i},\ z_4=1+3\mathrm{i}$；取 $-$ 号得 $z_3=3-\mathrm{i},\ z_4=1-\mathrm{i}$。

## 题型 9 ｜证明极限不存在（例 1.10）

**题 1** 证明 $\lim\limits_{z\to0}\dfrac{\bar z}{z}$ 不存在。

解：沿射线 $z=r\mathrm{e}^{\mathrm{i}\theta}$（$\theta$ 固定，$r\to0^+$）趋于零，有
$$
\frac{\bar z}{z}=\frac{r\mathrm{e}^{-\mathrm{i}\theta}}{r\mathrm{e}^{\mathrm{i}\theta}}=\mathrm{e}^{-2\theta\mathrm{i}},
$$
其值只与 $\theta$ 有关。取 $\theta=0$ 得极限 $1$，取 $\theta=\dfrac{\pi}{4}$ 得 $-\mathrm{i}$，两值不同，故极限不存在。

**题 2** 证明 $\lim\limits_{z\to0}\dfrac{\operatorname{Re}z\cdot\operatorname{Im}z}{\left|z\right|^2}$ 不存在。

解：$z\neq0$ 时 $\left|z\right|^2\neq0$。沿射线 $z=r\mathrm{e}^{\mathrm{i}\theta}$ 有 $\operatorname{Re}z\operatorname{Im}z=r^2\cos\theta\sin\theta$，故
$$
f(z)=\cos\theta\sin\theta=\frac12\sin2\theta.
$$
取 $\theta=0$ 得 $0$，取 $\theta=\dfrac{\pi}{4}$ 得 $\dfrac12$，故极限不存在。

## 题型 10 ｜连续性（例 1.11）

**题 1** 证明 $f(z)=\left|z\right|$ 在 $\mathbb{C}$ 上处处连续。

解：由 $\left|\left|z\right|-\left|z_0\right|\right|\leqslant\left|z-z_0\right|$，对任意 $\varepsilon>0$ 取 $\delta=\varepsilon$，当 $\left|z-z_0\right|<\delta$ 时 $\left|f(z)-f(z_0)\right|<\varepsilon$。由 $z_0$ 的任意性，$f$ 在 $\mathbb{C}$ 上连续。

**题 2** 证明 $f(z)$ 在 $z_0$ 连续 $\Leftrightarrow$ $\operatorname{Re}f(z)$、$\operatorname{Im}f(z)$ 在 $z_0$ 连续。

解：设 $f=u+\mathrm{i}v$，$f(z_0)=u_0+\mathrm{i}v_0$。由
$$
\left|u-u_0\right|,\ \left|v-v_0\right|\leqslant\left|f(z)-f(z_0)\right|\leqslant\left|u-u_0\right|+\left|v-v_0\right|
$$
两端夹逼：右端趋于零时左端随之趋于零，左端趋于零时右端也趋于零。故 $f(z)\to f(z_0)$ 当且仅当 $u\to u_0$ 且 $v\to v_0$。

