---
title: "第五章 留数及其应用 核心题型"
slug: "complex/core-problems/ch5"
description: "题 1 判断 z 0 对 f(z) dfrac{ mathrm{e}^z 1 z}{z^2} 的类型。"
publishDate: "2026-11-05"
createdAt: "2026-11-05T00:00:00Z"
tags: ["complex","complex-problem"]
series: ["Complex","复变函数核心题型汇总"]
---

# 第五章 留数及其应用 核心题型

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**说明**
> - 每型 2 题，仿教材例 5.4 – 例 5.16
> - 解答先交代所用规则成立的条件，再列式计算
> - 规则一 $\mathrm{Res}[f,z_0]=\dfrac{1}{(m-1)!}\lim\limits_{z\to z_0}\dfrac{\mathrm{d}^{m-1}}{\mathrm{d}z^{m-1}}\left[(z-z_0)^mf\right]$，规则二 $\mathrm{Res}\left[\dfrac{\varphi}{\psi},z_0\right]=\dfrac{\varphi(z_0)}{\psi'(z_0)}$

## 题型 1 ｜判别可去奇点与本性质奇点（例 5.4、例 5.6）

**题 1** 判断 $z=0$ 对 $f(z)=\dfrac{\mathrm{e}^z-1-z}{z^2}$ 的类型。

解：由 $\mathrm{e}^z$ 的展开式
$$
f=\frac{1}{z^2}\left(\frac{z^2}{2!}+\frac{z^3}{3!}+\cdots\right)=\frac12+\frac{z}{6}+\cdots,
$$
洛朗展开无负幂项，故 $z=0$ 为可去奇点，且 $f(0)=\dfrac12$。

**题 2** 判断 $z=0$ 对 $f(z)=z^2\mathrm{e}^{1/z}$ 的类型。

解：由 $\mathrm{e}^{1/z}$ 的展开式
$$
f=z^2\left(1+\frac1z+\frac{1}{2!z^2}+\frac{1}{3!z^3}+\cdots\right)=z^2+z+\frac12+\frac{1}{6z}+\frac{1}{24z^2}+\cdots,
$$
负幂项有无穷多个，故 $z=0$ 为本性奇点。

## 题型 2 ｜零点的级（例 5.7）

**题 1** 证 $z=0$ 是 $f(z)=\mathrm{e}^z-1-z-\dfrac{z^2}{2}$ 的三级零点。

解：逐阶求导，
$$
f'=\mathrm{e}^z-1-z,\qquad f''=\mathrm{e}^z-1,\qquad f'''=\mathrm{e}^z.
$$
故
$$
f(0)=f'(0)=f''(0)=0,\qquad f'''(0)=1\neq0,
$$
由零点级数的判定，$z=0$ 是三级零点。

**题 2** 求 $f(z)=z^2\sin z$ 在 $z=0$ 的零点级数。

解：由 $\sin z$ 的展开式
$$
z^2\sin z=z^3\left(1-\frac{z^2}{6}+\cdots\right),
$$
括号内函数在 $z=0$ 处等于 $1\neq0$，故 $z=0$ 是三级零点。

## 题型 3 ｜求极点的级数（例 5.8）

**题 1** 求 $f(z)=\dfrac{1}{z^2\sin z}$ 在 $z=0$ 的极点级数。

解：由 $\sin z=z\left(1-\dfrac{z^2}{6}+\cdots\right)$ 得
$$
z^2\sin z=z^3\varphi(z),\qquad \varphi(0)=1,
$$
即 $z=0$ 是 $\dfrac{1}{f}$ 的三级零点。由定理 5.3，$z=0$ 是 $f$ 的三级极点。

**题 2** 求 $f(z)=\dfrac{1}{\cos z}$ 的全部孤立奇点及级数。

解：$\cos z=0$ 的解为 $z=\dfrac{\pi}{2}+k\pi$，且
$$
(\cos z)'=-\sin z=\mp1\neq0,
$$
故这些点都是 $\cos z$ 的一级零点，从而是 $\dfrac{1}{\cos z}$ 的一级极点。

## 题型 4 ｜扩充复平面上的奇点与 $\infty$（例 5.9）

**题 1** 求 $f(z)=\dfrac{z-1}{(\sin\pi z)^2}$ 在扩充复平面上的奇点类型。

解：$\sin\pi z$ 的零点为 $z=k$，且 $(\sin\pi z)'=\pi\cos\pi z=\pm\pi\neq0$，故 $z=k$ 是分母的二级零点。

当 $k\neq1$ 时分子非零，$z=k$ 为二级极点；当 $k=1$ 时分子有一级零点，故 $z=1$ 为一级极点。

又 $k\to\infty$ 时 $z_k\to\infty$，$\infty$ 的任何邻域都含无穷多个奇点，故 $\infty$ 为非孤立奇点。

**题 2** 求 $f(z)=\dfrac{1}{\mathrm{e}^z-1}$ 在扩充复平面上的奇点类型。

解：$\mathrm{e}^z=1$ 的解为 $z=2k\pi\mathrm{i}$，且 $(\mathrm{e}^z)'=1\neq0$，故这些点都是分母的一级零点，即 $f$ 的一级极点。

又 $k\to\infty$ 时 $2k\pi\mathrm{i}\to\infty$，故 $\infty$ 为非孤立奇点。

## 题型 5 ｜留数定理算闭路积分（一级极点，例 5.10）

**题 1** $\displaystyle\oint_{|z|=2}\frac{z\,\mathrm{d}z}{(z-1)(z+3)}$

解：$|z|=2$ 内只有奇点 $z=1$（$z=-3$ 在圆外）。由规则一（$m=1$）
$$
\operatorname{Res}[f,1]=\lim_{z\to1}(z-1)f(z)=\frac{z}{z+3}\Big|_{z=1}=\frac14,
$$
故
$$
\oint_{|z|=2}\frac{z\,\mathrm{d}z}{(z-1)(z+3)}=2\pi\mathrm{i}\cdot\frac14=\frac{\pi\mathrm{i}}{2}.
$$

**题 2** $\displaystyle\oint_{|z|=3}\frac{\mathrm{e}^z}{z^2+4}\mathrm{d}z$

解：$\pm2\mathrm{i}$ 均在 $|z|=3$ 内。取 $\varphi=\mathrm{e}^z$，$\psi=z^2+4$，则 $\psi'(\pm2\mathrm{i})=\pm4\mathrm{i}\neq0$，由规则二
$$
\operatorname{Res}[f,2\mathrm{i}]=\frac{\mathrm{e}^{2\mathrm{i}}}{4\mathrm{i}},\qquad \operatorname{Res}[f,-2\mathrm{i}]=\frac{\mathrm{e}^{-2\mathrm{i}}}{-4\mathrm{i}}.
$$
两留数之和为
$$
\frac{\mathrm{e}^{2\mathrm{i}}-\mathrm{e}^{-2\mathrm{i}}}{4\mathrm{i}}=\frac{\sin2}{2},
$$
故积分为 $\pi\mathrm{i}\sin2$。

## 题型 6 ｜高阶极点处的留数（例 5.11）

**题 1** 求 $f(z)=\dfrac{z}{\sin^2z}$ 在 $z=0$ 的留数。

解：分子有一级零点、分母有二级零点，故 $z=0$ 为一级极点。由规则一（$m=1$）
$$
\operatorname{Res}[f,0]=\lim_{z\to0}z\cdot\frac{z}{\sin^2z}=\lim_{z\to0}\left(\frac{z}{\sin z}\right)^2=1.
$$

**题 2** 求 $f(z)=\dfrac{1-\cos z}{z^5}$ 在 $z=0$ 的留数。

解：$z=0$ 为三级极点。规则一需求二阶导，改用洛朗展开取 $c_{-1}$：
$$
f=\frac{1}{z^5}\left(\frac{z^2}{2!}-\frac{z^4}{4!}+\cdots\right)=\frac{1}{2z^3}-\frac{1}{24z}+\frac{z}{720}-\cdots,
$$
故 $\operatorname{Res}[f,0]=-\dfrac{1}{24}$。

## 题型 7 ｜用 $\infty$ 处留数算积分（例 5.12）

**题 1** $\displaystyle\oint_{|z|=2}\frac{z^6\,\mathrm{d}z}{(z^2+1)(z-1)^3}$

解：$|z|=2$ 内含全部有限奇点 $\pm\mathrm{i},1$，故可用 $\infty$ 处留数：
$$
\oint_{|z|=2}f\,\mathrm{d}z=-2\pi\mathrm{i}\operatorname{Res}[f,\infty]=2\pi\mathrm{i}\operatorname{Res}\left[f\left(\frac1z\right)\frac{1}{z^2},0\right].
$$
而
$$
f\left(\frac1z\right)\frac{1}{z^2}=\frac{1}{z^3(1+z^2)(1-z)^3}=\frac{h(z)}{z^3},\qquad h(z)=\frac{1}{(1+z^2)(1-z)^3}.
$$
由
$$
h(z)=\left(1-z^2+\cdots\right)\left(1+3z+6z^2+\cdots\right)
$$
知 $\dfrac{h''(0)}{2}=6-1=5$，故积分为 $2\pi\mathrm{i}\cdot5=10\pi\mathrm{i}$。

**题 2** $\displaystyle\oint_{|z|=3}\frac{z^4\,\mathrm{d}z}{(z-1)^2(z+2)^2}$

解：有限奇点 $1,-2$ 均在 $|z|=3$ 内，故可用 $\infty$ 处留数：
$$
\oint_{|z|=3}f\,\mathrm{d}z=2\pi\mathrm{i}\operatorname{Res}\left[\frac{g(z)}{z^2},0\right]=2\pi\mathrm{i}\,g'(0),\qquad g(z)=\frac{1}{(1-z)^2(1+2z)^2}.
$$
由
$$
\frac{g'}{g}=\frac{2}{1-z}-\frac{4}{1+2z},\qquad \frac{g'(0)}{g(0)}=-2,\qquad g(0)=1
$$
得 $g'(0)=-2$，故积分为 $-4\pi\mathrm{i}$。

## 题型 8 ｜$\displaystyle\int_0^{2\pi}R(\cos\theta,\sin\theta)\,\mathrm{d}\theta$（例 5.13）

**题 1** $\displaystyle\int_0^{2\pi}\frac{\mathrm{d}\theta}{5+3\cos\theta}$

解：$5+3\cos\theta\geqslant2>0$，分母在 $|z|=1$ 上无零点。令 $z=\mathrm{e}^{\mathrm{i}\theta}$，则 $\mathrm{d}\theta=\dfrac{\mathrm{d}z}{\mathrm{i}z}$，且
$$
5+3\cos\theta=\frac{3z^2+10z+3}{2z}=\frac{3(z+3)\left(z+\frac13\right)}{2z}.
$$
于是
$$
I=\oint_{|z|=1}\frac{2z}{3(z+3)\left(z+\frac13\right)}\cdot\frac{\mathrm{d}z}{\mathrm{i}z}=\frac{2}{3\mathrm{i}}\oint_{|z|=1}\frac{\mathrm{d}z}{(z+3)\left(z+\frac13\right)}.
$$
圆内只有极点 $z=-\dfrac13$，留数为 $\dfrac{1}{-\frac13+3}=\dfrac38$，故
$$
I=\frac{2}{3\mathrm{i}}\cdot2\pi\mathrm{i}\cdot\frac38=\frac{\pi}{2}.
$$

**题 2** $\displaystyle\int_0^{2\pi}\frac{\mathrm{d}\theta}{\frac54-\cos\theta}$

解：$\dfrac54-\cos\theta\geqslant\dfrac14>0$，分母无零点。由
$$
\frac54-\cos\theta=\frac{-(2z-1)(z-2)}{4z},\qquad \mathrm{d}\theta=\frac{\mathrm{d}z}{\mathrm{i}z}
$$
得
$$
I=\oint_{|z|=1}\frac{4\mathrm{i}\,\mathrm{d}z}{(2z-1)(z-2)}.
$$
圆内只有 $z=\dfrac12$，留数为 $\dfrac{4\mathrm{i}}{2\left(\frac12-2\right)}=-\dfrac{4\mathrm{i}}{3}$，故
$$
I=2\pi\mathrm{i}\left(-\frac{4\mathrm{i}}{3}\right)=\frac{8\pi}{3}.
$$

## 题型 9 ｜$\displaystyle\int_0^{\pi}R(\cos x,\sin x)\,\mathrm{d}x$（例 5.14）

**题 1** $\displaystyle\int_0^{\pi}\frac{\cos2x}{5-4\cos x}\mathrm{d}x$

解：被积函数为偶函数，故 $I=\dfrac12\displaystyle\int_{-\pi}^{\pi}\frac{\cos2x}{5-4\cos x}\mathrm{d}x$。又 $\cos2x=\operatorname{Re}\mathrm{e}^{2\mathrm{i}x}$，而 $\dfrac{\sin2x}{5-4\cos x}$ 为奇函数、积分为零，故
$$
I=\frac12\operatorname{Re}\oint_{|z|=1}\frac{z^2}{5-4\cos x}\cdot\frac{\mathrm{d}z}{\mathrm{i}z}.
$$
由 $5-4\cos x=\dfrac{-(2z-1)(z-2)}{z}$ 得
$$
I=\operatorname{Re}\left[-\frac{1}{2\mathrm{i}}\oint_{|z|=1}\frac{z^2}{(2z-1)(z-2)}\mathrm{d}z\right].
$$
圆内只有 $z=\dfrac12$，留数为 $\dfrac{\frac14}{2\left(\frac12-2\right)}=-\dfrac{1}{12}$，故
$$
I=-\frac{1}{2\mathrm{i}}\cdot2\pi\mathrm{i}\cdot\left(-\frac{1}{12}\right)=\frac{\pi}{12}.
$$

**题 2** $\displaystyle\int_0^{\pi}\frac{\mathrm{d}x}{2+\cos x}$

解：被积函数为偶函数，$2+\cos x\geqslant1>0$。由 $2+\cos x=\dfrac{z^2+4z+1}{2z}$ 得
$$
I=\frac12\oint_{|z|=1}\frac{2z}{z^2+4z+1}\cdot\frac{\mathrm{d}z}{\mathrm{i}z}=\frac{1}{\mathrm{i}}\oint_{|z|=1}\frac{\mathrm{d}z}{z^2+4z+1}.
$$
圆内只有 $z=-2+\sqrt3$，留数为
$$
\frac{1}{2z+4}\Big|_{z=-2+\sqrt3}=\frac{1}{2\sqrt3},
$$
故 $I=\dfrac{1}{\mathrm{i}}\cdot2\pi\mathrm{i}\cdot\dfrac{1}{2\sqrt3}=\dfrac{\pi}{\sqrt3}$。

## 题型 10 ｜$\displaystyle\int_{-\infty}^{+\infty}R(x)\mathrm{d}x$ 与 $\displaystyle\int R(x)\mathrm{e}^{\mathrm{i}ax}\mathrm{d}x$（例 5.15、例 5.16）

**题 1** $\displaystyle\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+2x+2}\mathrm{d}x$

解：分母次数比分子高 $2$，大圆弧上的积分趋于零；分母无实零点，上半平面只有极点 $z=-1+\mathrm{i}$。由规则二
$$
\operatorname{Res}\left[\frac{\mathrm{e}^{\mathrm{i}z}}{z^2+2z+2},-1+\mathrm{i}\right]=\frac{\mathrm{e}^{\mathrm{i}(-1+\mathrm{i})}}{2(-1+\mathrm{i})+2}=\frac{\mathrm{e}^{-1-\mathrm{i}}}{2\mathrm{i}},
$$
故
$$
\int_{-\infty}^{+\infty}\frac{\mathrm{e}^{\mathrm{i}x}}{x^2+2x+2}\mathrm{d}x=2\pi\mathrm{i}\cdot\frac{\mathrm{e}^{-1-\mathrm{i}}}{2\mathrm{i}}=\pi\mathrm{e}^{-1-\mathrm{i}},
$$
取实部得 $I=\dfrac{\pi\cos1}{\mathrm{e}}$。

**题 2** $\displaystyle\int_{-\infty}^{+\infty}\frac{x\sin x}{x^2+1}\mathrm{d}x$

解：分母次数比分子高 $1$，且 $\mathrm{e}^{\mathrm{i}z}$ 满足 Jordan 引理；分母无实零点，上半平面只有极点 $z=\mathrm{i}$。由规则二
$$
\operatorname{Res}\left[\frac{z\mathrm{e}^{\mathrm{i}z}}{z^2+1},\mathrm{i}\right]=\frac{\mathrm{i}\mathrm{e}^{-1}}{2\mathrm{i}}=\frac{1}{2\mathrm{e}},
$$
故
$$
\int_{-\infty}^{+\infty}\frac{x\mathrm{e}^{\mathrm{i}x}}{x^2+1}\mathrm{d}x=2\pi\mathrm{i}\cdot\frac{1}{2\mathrm{e}}=\frac{\pi\mathrm{i}}{\mathrm{e}},
$$
取虚部得 $I=\dfrac{\pi}{\mathrm{e}}$。

