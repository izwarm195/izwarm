---
title: "第七章 解析函数在科技中的应用选讲 核心题型"
slug: "complex/core-problems/ch7"
description: "题 1 复势 f(z) (2+ mathrm{i})z 。"
publishDate: "2026-11-05"
createdAt: "2026-11-05T00:00:00Z"
tags: ["complex","complex-problem"]
series: ["Complex","复变函数核心题型汇总"]
---

# 第七章 解析函数在科技中的应用 核心题型

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**说明**
> - 每型 2 题，仿教材例 7.1 – 例 7.10
> - 解答先交代复势解析、曲线不经过奇点等条件，再列式
> - 复势 $f=\varphi+\mathrm{i}\psi$：$v=\overline{f'(z)}$；流线 $\psi=c$，等势线 $\varphi=c$；电场 $E=-\mathrm{i}f'(z)$
> - 对数留数 $\dfrac{1}{2\pi\mathrm{i}}\oint_C\dfrac{f'}{f}\mathrm{d}z=N-P$

## 题型 1 ｜由复势求速度、流线、等势线（例 7.1、例 7.2）

**题 1** 复势 $f(z)=(2+\mathrm{i})z$。

解：$f$ 为整函数，场无源无旋。由
$$
f=(2x-y)+\mathrm{i}(x+2y),\qquad f'=2+\mathrm{i}
$$
得
$$
v=\overline{f'}=2-\mathrm{i},\qquad \left|v\right|=\sqrt5.
$$
流线为 $\psi=x+2y=c_1$，等势线为 $\varphi=2x-y=c_2$。两族斜率分别为 $-2$ 与 $2$，乘积为 $-1$，故正交。

**题 2** 复势 $f(z)=z+\dfrac1z$（圆柱绕流）。

解：$f$ 在 $z\neq0$ 解析。由
$$
f=z+\frac1z=\left(x+\frac{x}{x^2+y^2}\right)+\mathrm{i}\left(y-\frac{y}{x^2+y^2}\right)
$$
得
$$
\varphi=x+\frac{x}{r^2},\qquad \psi=y\left(1-\frac{1}{r^2}\right).
$$
流线为 $y\left(1-\dfrac{1}{r^2}\right)=c$；$\left|z\right|=1$ 时 $\psi=0$，即圆柱面本身为流线。又
$$
v=\overline{f'}=\overline{1-\frac{1}{z^2}}.
$$

## 题型 2 ｜源、汇与偶极子的复势（例 7.3、例 7.4）

**题 1** 源点在 $z=1$，强度 $N=4\pi$，求复势、速度、流线、等势线。

解：取 $\mathrm{Ln}(z-1)$ 的单值分支，则
$$
f(z)=\frac{N}{2\pi}\mathrm{Ln}(z-1)=2\mathrm{Ln}(z-1).
$$
故 $v=\overline{f'}=\dfrac{2}{\bar z-1}$。流线为 $\arg(z-1)=c$（射线），等势线为 $\left|z-1\right|=c$（圆）。

**题 2** 复势 $f(z)=\mathrm{Ln}\dfrac{z-1}{z+1}$（源 + 汇）。

解：$f$ 在 $z\neq\pm1$ 解析，取单值分支后
$$
\varphi=\ln\left|\frac{z-1}{z+1}\right|,\qquad \psi=\arg\frac{z-1}{z+1}.
$$
故流线为过 $\pm1$ 的圆弧族，等势线为 Apollonius 圆族 $\dfrac{\left|z-1\right|}{\left|z+1\right|}=c$。又
$$
v=\overline{f'}=\overline{\frac{2}{z^2-1}}.
$$

## 题型 3 ｜电场的复势与力线、等位线（例 7.5）

**题 1** 复势 $f(z)=\mathrm{Ln}z$。

解：取 $\ln z$ 的主值支，则
$$
\varphi=\ln\left|z\right|,\qquad \psi=\arg z,\qquad E=-\mathrm{i}f'=-\frac{\mathrm{i}}{z}.
$$
等位线为 $\left|z\right|=c$（圆），电力线为 $\arg z=c$（射线），即带电直线的场。

**题 2** 复势 $f(z)=\dfrac1z$（电偶极子）。

解：$f$ 在 $z\neq0$ 解析，且
$$
\varphi=\frac{x}{x^2+y^2},\qquad \psi=-\frac{y}{x^2+y^2}.
$$
等位线 $\varphi=c$ 即
$$
\left(x-\frac{1}{2c}\right)^2+y^2=\frac{1}{4c^2},
$$
为心在实轴的圆族；电力线 $\psi=c$ 即
$$
x^2+\left(y+\frac{1}{2c}\right)^2=\frac{1}{4c^2},
$$
为心在虚轴的圆族。两族正交。

## 题型 4 ｜对数留数（例 7.6）

**题 1** 求 $f(z)=\dfrac{(z-1)^2(z+2)}{z^2+4}$ 关于 $|z|=3$ 的对数留数。

解：$|z|=3$ 上 $f$ 无零点无极点（零点 $1,-2$ 与极点 $\pm2\mathrm{i}$ 的模都小于 $3$）。零点中 $1$ 为二级、$-2$ 为一级，故 $N=3$；极点 $\pm2\mathrm{i}$ 各一级，故 $P=2$。于是对数留数为
$$
N-P=1.
$$

**题 2** 求 $f(z)=\dfrac{z^2+1}{z(z-2)^3}$ 关于 $|z|=4$ 的对数留数。

解：$|z|=4$ 上无零点无极点。零点 $\pm\mathrm{i}$ 均一级，$N=2$；极点 $0$ 一级、$2$ 三级，$P=4$。故对数留数为
$$
N-P=-2.
$$

## 题型 5 ｜辐角原理判零点所在半平面（例 7.7）

**题 1** 用辐角原理验证 $P(z)=z^2+2z+2$ 的零点全在左半平面。

解：$P(\mathrm{i}y)=(2-y^2)+2y\mathrm{i}$，实部与虚部不能同时为零，故虚轴上无零点。其轨迹为抛物线
$$
u=2-\frac{v^2}{4},
$$
当 $y$ 由 $-\infty$ 增至 $+\infty$ 时，$\arg P(\mathrm{i}y)$ 由 $-\pi$ 连续增至 $\pi$，故
$$
\Delta\arg P(\mathrm{i}y)=2\pi=n\pi\qquad(n=2),
$$
满足零点全在左半平面的条件（实际零点为 $-1\pm\mathrm{i}$）。

**题 2** 判断 $P(z)=z^3+z^2+1$ 的零点是否全在左半平面。

解：$P(\mathrm{i}y)=(1-y^2)-y^3\mathrm{i}$，虚轴上无零点。当 $y$ 由 $-\infty$ 增至 $+\infty$ 时，$\arg P(\mathrm{i}y)$ 由 $\dfrac{\pi}{2}$ 连续减至 $-\dfrac{\pi}{2}$，故
$$
\Delta\arg P(\mathrm{i}y)=-\pi.
$$
零点全在左半平面需 $\Delta\arg=n\pi=3\pi$，条件不满足，故有零点在右半平面。事实上右半平面的零点数为
$$
\frac{n\pi-\Delta\arg}{2\pi}=\frac{3\pi+\pi}{2\pi}=2.
$$

## 题型 6 ｜Rouché 定理证根的个数（例 7.8）

**题 1** 证 $z^4-6z+3=0$ 恰有 4 个根。

解：取 $f=z^4$，$g=-6z+3$，二者均为整函数。在 $|z|=2$ 上
$$
\left|z^4\right|=16>\left|-6z+3\right|\leqslant12+3=15,
$$
由儒歇定理，$z^4-6z+3$ 与 $z^4$ 在 $|z|<2$ 内零点数相同，即有 $4$ 个根。

又当 $|z|>2$ 时 $\left|z\right|^4>6\left|z\right|+3$，故圆外无根。因此方程恰有 $4$ 个根。

**题 2** 证 $z^5+3z^2+1=0$ 恰有 5 个根。

解：取 $f=z^5$，$g=3z^2+1$。在 $|z|=2$ 上
$$
\left|z^5\right|=32>\left|3z^2+1\right|\leqslant13,
$$
故 $|z|<2$ 内有 $5$ 个根。又当 $|z|>2$ 时 $\left|z\right|^5>3\left|z\right|^2+1$，圆外无根。因此方程恰有 $5$ 个根。

## 题型 7 ｜Rouché 定理判单位圆内根数（例 7.9）

**题 1** 求 $z^4+5z^3+1=0$ 在 $|z|<1$ 内的根数。

解：取 $f=5z^3$，$g=z^4+1$。在 $|z|=1$ 上
$$
\left|5z^3\right|=5>\left|z^4+1\right|\leqslant2,
$$
故 $z^4+5z^3+1$ 与 $5z^3$ 在 $|z|<1$ 内零点数相同，即有 $3$ 个根。

**题 2** 求 $z^8-4z^5+z+1=0$ 在 $|z|<1$ 内的根数。

解：取 $f=-4z^5$，$g=z^8+z+1$。在 $|z|=1$ 上
$$
\left|-4z^5\right|=4>\left|z^8+z+1\right|\leqslant3,
$$
故与 $-4z^5$ 零点数相同，即有 $5$ 个根。

## 题型 8 ｜Rouché 定理判圆环域内根分布（例 7.10）

**题 1** 证 $z^4+3z+5=0$ 的根全在 $1<|z|<2$ 内。

解：在 $|z|=1$ 上
$$
5>\left|z^4+3z\right|\leqslant4,
$$
故 $z^4+3z+5$ 与 $5$ 在 $|z|<1$ 内零点数相同，即无根（该不等式同时说明 $|z|=1$ 上无根）。

在 $|z|=2$ 上
$$
\left|z^4\right|=16>\left|3z+5\right|\leqslant11,
$$
故 $|z|<2$ 内有 $4$ 个根。因此 $4$ 个根全在 $1<\left|z\right|<2$ 内。

**题 2** 证 $z^5+2z^2+6=0$ 的根全在 $1<|z|<2$ 内。

解：在 $|z|=1$ 上
$$
6>\left|z^5+2z^2\right|\leqslant3,
$$
故 $|z|<1$ 内无根。在 $|z|=2$ 上
$$
\left|z^5\right|=32>\left|2z^2+6\right|\leqslant14,
$$
故 $|z|<2$ 内有 $5$ 个根。因此 $5$ 个根全在 $1<\left|z\right|<2$ 内。

