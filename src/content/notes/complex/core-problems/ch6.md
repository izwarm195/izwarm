---
title: "第六章 共形映射 核心题型"
slug: "complex/core-problems/ch6"
description: "题 1 w z^3 在 z mathrm{i} 处的伸缩率与转动角；过 mathrm{i} 平行实轴的方向映成何方向？"
publishDate: "2026-11-05"
createdAt: "2026-11-05T00:00:00Z"
tags: ["complex","complex-problem"]
series: ["Complex","复变函数核心题型汇总"]
---

# 第六章 共形映射 核心题型

> <img class="callout-badge" src="/media/icons/circled-info.svg" alt="info">**说明**
> - 每型 2 题，仿教材例 6.1 – 例 6.10
> - 解答先交代映射解析、导数非零等条件，再列式
> - 常用件：$\dfrac{z-\lambda}{z-\bar\lambda}$（上半平面→单位圆）、$\mathrm{e}^{\mathrm{i}\varphi}\dfrac{z-\alpha}{1-\bar\alpha z}$（单位圆→单位圆）、$z^n$（张角放大 $n$ 倍）、$\mathrm{e}^{z}$（带宽 $a$→张角 $a$）

## 题型 1 ｜伸缩率与转动角（例 6.1）

**题 1** $w=z^3$ 在 $z=\mathrm{i}$ 处的伸缩率与转动角；过 $\mathrm{i}$ 平行实轴的方向映成何方向？

解：$w=z^3$ 解析，且 $w'(\mathrm{i})=3z^2\big|_{z=\mathrm{i}}=-3\neq0$，故映射在 $\mathrm{i}$ 处保角且伸缩率不变。由
$$
\left|w'\right|=3,\qquad \arg w'=\pi
$$
得伸缩率为 $3$、转动角为 $\pi$。水平方向的辐角为 $0$，映后的方向为 $\arg w'+0=\pi$，即负实轴方向。

**题 2** $w=\mathrm{e}^z$ 在 $z=\dfrac{\pi}{2}\mathrm{i}$ 处的伸缩率与转动角。

解：$\mathrm{e}^z$ 为整函数，且 $w'=\mathrm{e}^{\pi\mathrm{i}/2}=\mathrm{i}\neq0$，故
$$
\left|w'\right|=1,\qquad \arg w'=\frac{\pi}{2},
$$
即伸缩率为 $1$、转动角为 $\dfrac{\pi}{2}$。

## 题型 2 ｜上半平面 → 单位圆（例 6.2）

**题 1** $\operatorname{Im}z>0\to|w|<1$，$w(2\mathrm{i})=0$，$\arg w'(2\mathrm{i})=\dfrac{\pi}{2}$。

解：因 $2\mathrm{i}$ 在上半平面，所求映射为
$$
w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-2\mathrm{i}}{z+2\mathrm{i}}.
$$
由
$$
w'(2\mathrm{i})=\mathrm{e}^{\mathrm{i}\theta}\frac{4\mathrm{i}}{(4\mathrm{i})^2}=-\frac{\mathrm{e}^{\mathrm{i}\theta}}{4},\qquad \arg w'=\theta+\pi=\frac{\pi}{2}
$$
得 $\theta=-\dfrac{\pi}{2}$，故
$$
w=-\mathrm{i}\frac{z-2\mathrm{i}}{z+2\mathrm{i}}.
$$

**题 2** $\operatorname{Im}z>0\to|w|<1$，$w(1+\mathrm{i})=0$，$\arg w'(1+\mathrm{i})=0$。

解：映射为
$$
w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-1-\mathrm{i}}{z-1+\mathrm{i}}.
$$
由
$$
w'(1+\mathrm{i})=\mathrm{e}^{\mathrm{i}\theta}\frac{2\mathrm{i}}{(2\mathrm{i})^2}=-\frac{\mathrm{i}}{2}\mathrm{e}^{\mathrm{i}\theta},\qquad \arg w'=\theta-\frac{\pi}{2}=0
$$
得 $\theta=\dfrac{\pi}{2}$，故
$$
w=\mathrm{i}\frac{z-1-\mathrm{i}}{z-1+\mathrm{i}}.
$$

## 题型 3 ｜单位圆 → 单位圆（例 6.3）

**题 1** $|z|<1\to|w|<1$，$f\left(-\dfrac12\right)=0$，$f'\left(-\dfrac12\right)>0$。

解：取 $\alpha=-\dfrac12$，映射为
$$
w=\mathrm{e}^{\mathrm{i}\varphi}\frac{z+\frac12}{1+\frac12z}.
$$
由
$$
f'\left(-\frac12\right)=\mathrm{e}^{\mathrm{i}\varphi}\frac{1-\left|\alpha\right|^2}{\left(1-\bar\alpha z\right)^2}\Big|_{z=-\frac12}=\frac43\mathrm{e}^{\mathrm{i}\varphi}>0
$$
得 $\varphi=0$，故
$$
w=\frac{z+\frac12}{1+\frac12z}=\frac{2z+1}{2+z}.
$$

**题 2** $|z|<1\to|w|<1$，$f(0)=0$，$\arg f'(0)=\dfrac{\pi}{2}$。

解：$\alpha=0$，映射退化为旋转 $w=\mathrm{e}^{\mathrm{i}\varphi}z$。由 $f'(0)=\mathrm{e}^{\mathrm{i}\varphi}=\mathrm{i}$ 得 $\varphi=\dfrac{\pi}{2}$，故
$$
w=\mathrm{i}z.
$$

## 题型 4 ｜上半平面 → 圆内部（例 6.4）

**题 1** $\operatorname{Im}z>0\to|w-1|<1$，$w(\mathrm{i})=1$，$\arg w'(\mathrm{i})=0$。

解：先取 $\zeta=\dfrac{z-\mathrm{i}}{z+\mathrm{i}}$ 把上半平面映为单位圆，再作平移，$w=1+\mathrm{e}^{\mathrm{i}\psi}\zeta$。由
$$
w'(\mathrm{i})=\mathrm{e}^{\mathrm{i}\psi}\cdot\frac{2\mathrm{i}}{(2\mathrm{i})^2}=\frac{\mathrm{e}^{\mathrm{i}\psi}}{2\mathrm{i}},\qquad \arg w'=\psi-\frac{\pi}{2}=0
$$
得 $\psi=\dfrac{\pi}{2}$，故
$$
w=1+\mathrm{i}\frac{z-\mathrm{i}}{z+\mathrm{i}}.
$$

**题 2** $\operatorname{Im}z>0\to|w+1|<1$，$w(2\mathrm{i})=-1$，$\arg w'(2\mathrm{i})=\dfrac{\pi}{2}$。

解：取 $\zeta=\dfrac{z-2\mathrm{i}}{z+2\mathrm{i}}$，$w=-1+\mathrm{e}^{\mathrm{i}\psi}\zeta$。由
$$
w'(2\mathrm{i})=-\frac{\mathrm{e}^{\mathrm{i}\psi}}{4},\qquad \arg w'=\psi+\pi=\frac{\pi}{2}
$$
得 $\psi=-\dfrac{\pi}{2}$，故
$$
w=-1-\mathrm{i}\frac{z-2\mathrm{i}}{z+2\mathrm{i}}.
$$

## 题型 5 ｜上半平面 → 上半平面（例 6.5）

**题 1** $\operatorname{Im}z>0\to\operatorname{Im}w>0$，$0\mapsto0$，$\mathrm{i}\mapsto2\mathrm{i}$。

解：上半平面到上半平面的分式线性映射为 $w=\dfrac{az+b}{cz+d}$，其中 $a,b,c,d\in\mathbb{R}$ 且 $ad-bc>0$。由 $0\mapsto0$ 得 $b=0$；由
$$
2\mathrm{i}=\frac{a\mathrm{i}}{c\mathrm{i}+d}
$$
得 $c=0$、$a=2d$。故 $w=2z$，且 $ad-bc=2d^2>0$，满足条件。

**题 2** 同上，$0\mapsto1$，$\mathrm{i}\mapsto2\mathrm{i}$。

解：由 $0\mapsto1$ 得 $b=d$；由
$$
2\mathrm{i}=\frac{a\mathrm{i}+d}{c\mathrm{i}+d}
$$
比较实虚部得 $d=-2c$、$a=2d$。取 $d=1$，则 $a=2$、$b=1$、$c=-\dfrac12$，故
$$
w=\frac{2z+1}{1-\frac z2}=\frac{4z+2}{2-z},
$$
且 $ad-bc=2+\dfrac12=\dfrac52>0$。

## 题型 6 ｜角形域 → 单位圆（例 6.6）

**题 1** $0<\arg z<\dfrac{\pi}{3}\to|w|<1$。

解：$z^3$ 把张角 $\dfrac{\pi}{3}$ 放大为 $\pi$，即把角形域映为上半平面；再用 $\dfrac{\zeta-\mathrm{i}}{\zeta+\mathrm{i}}$ 映为单位圆。故
$$
w=\frac{z^3-\mathrm{i}}{z^3+\mathrm{i}}.
$$

**题 2** $\dfrac{\pi}{4}<\arg z<\dfrac{3\pi}{4}\to|w|<1$。

解：先旋转 $\zeta=\mathrm{e}^{-\mathrm{i}\pi/4}z$，把角形域化为 $0<\arg\zeta<\dfrac{\pi}{2}$；再平方放大为 $\pi$。因 $\zeta^2=-\mathrm{i}z^2$，故
$$
w=\frac{-\mathrm{i}z^2-\mathrm{i}}{-\mathrm{i}z^2+\mathrm{i}}=\frac{z^2+1}{z^2-1}.
$$

## 题型 7 ｜圆弧围成区域 → 简单域（例 6.7）

**题 1** 上半单位圆域 $|z|<1,\ \operatorname{Im}z>0\to$ 第一象限。

解：$w=\dfrac{1+z}{1-z}$ 把圆周 $|z|=1$ 映为虚轴：当 $z=\mathrm{e}^{\mathrm{i}\theta}$ 时
$$
w=\frac{2\cos\frac{\theta}{2}\mathrm{e}^{\mathrm{i}\theta/2}}{-2\mathrm{i}\sin\frac{\theta}{2}\mathrm{e}^{\mathrm{i}\theta/2}}=\mathrm{i}\cot\frac{\theta}{2}.
$$
又把 $[-1,1]$ 映为正实轴，$z=0$ 映为 $1$。故上半单位圆域映为第一象限（由 $z=\mathrm{i}\mapsto\mathrm{i}$ 定侧）。

**题 2** 上半单位圆域 $\to|w|<1$。

解：由题 1，$\zeta=\left(\dfrac{1+z}{1-z}\right)^2$ 把上半单位圆域映为上半平面；再用 $\dfrac{\zeta-\mathrm{i}}{\zeta+\mathrm{i}}$ 映为单位圆。故
$$
w=\frac{\left(\frac{1+z}{1-z}\right)^2-\mathrm{i}}{\left(\frac{1+z}{1-z}\right)^2+\mathrm{i}}.
$$

## 题型 8 ｜带形域 → 单位圆（例 6.8）

**题 1** $0<\operatorname{Im}z<2\pi\to|w|<1$。

解：带形域宽 $2\pi$，$\zeta=\mathrm{e}^{z/2}$ 使 $0<\operatorname{Im}\dfrac z2<\pi$，即把带形域映为上半平面。故
$$
w=\frac{\mathrm{e}^{z/2}-\mathrm{i}}{\mathrm{e}^{z/2}+\mathrm{i}}.
$$

**题 2** $-\dfrac{\pi}{2}<\operatorname{Im}z<\dfrac{\pi}{2}\to|w|<1$。

解：$\zeta=\mathrm{e}^z$ 把带形域映为右半平面；当 $\operatorname{Re}\zeta>0$ 时
$$
\left|\zeta-1\right|^2-\left|\zeta+1\right|^2=-4\operatorname{Re}\zeta<0,
$$
故 $\dfrac{\zeta-1}{\zeta+1}$ 把右半平面映为单位圆。于是
$$
w=\frac{\mathrm{e}^z-1}{\mathrm{e}^z+1}=\tanh\frac z2.
$$

## 题型 9 ｜两相切圆周围成区域 → 上半平面（例 6.9）

**题 1** $|z|<1$ 与 $\left|z-\dfrac12\right|>\dfrac12$ 之交（$z=1$ 处相切）$\to\operatorname{Im}w>0$。

解：两圆在 $z=1$ 相切，取 $z_1=\dfrac{z}{z-1}$ 使 $z=1\mapsto\infty$，两圆化为平行线。由
$$
\operatorname{Re}z_1=\operatorname{Re}\frac{z(\bar z-1)}{\left|z-1\right|^2}=\frac{\left|z\right|^2-\operatorname{Re}z}{\left|z-1\right|^2}
$$
得：$\left|z\right|=1$ 时 $\operatorname{Re}z_1=\dfrac{1-\operatorname{Re}z}{2-2\operatorname{Re}z}=\dfrac12$；$\left|z-\dfrac12\right|=\dfrac12$ 时 $\left|z\right|^2=\operatorname{Re}z$，故 $\operatorname{Re}z_1=0$。于是区域映为
$$
0<\operatorname{Re}z_1<\frac12.
$$
再取 $z_2=2\pi\mathrm{i}z_1$，得 $0<\operatorname{Im}z_2<\pi$；最后 $w=\mathrm{e}^{z_2}$，故
$$
w=\mathrm{e}^{2\pi\mathrm{i}\frac{z}{z-1}}.
$$

**题 2** $|z|>1$ 与 $|z-2|<1$ 之交（$z=1$ 处相切）$\to\operatorname{Im}w>0$。

解：同样取 $z=1\mapsto\infty$ 的映射 $z_1=\dfrac{1}{z-1}$。由
$$
\operatorname{Re}z_1=\frac{\operatorname{Re}z-1}{\left|z-1\right|^2}
$$
得：$\left|z\right|=1$ 时 $\operatorname{Re}z_1=\dfrac{\operatorname{Re}z-1}{2-2\operatorname{Re}z}=-\dfrac12$；$\left|z-2\right|=1$ 时 $\left|z\right|^2=4\operatorname{Re}z-3$，$\left|z-1\right|^2=2\operatorname{Re}z-2$，故 $\operatorname{Re}z_1=\dfrac12$。区域映为
$$
-\frac12<\operatorname{Re}z_1<\frac12.
$$
再取 $z_2=\pi\mathrm{i}z_1$，得 $-\dfrac{\pi}{2}<\operatorname{Im}z_2<\dfrac{\pi}{2}$；$\mathrm{e}^{z_2}$ 映为右半平面，乘 $\mathrm{i}$ 得上半平面，故
$$
w=\mathrm{i}\exp\frac{\pi\mathrm{i}}{z-1}.
$$

## 题型 10 ｜半带形域 → 上半平面（例 6.10）

**题 1** $0<\operatorname{Im}z<\dfrac{\pi}{2},\ \operatorname{Re}z<0\to\operatorname{Im}w>0$。

解：$\zeta_1=\mathrm{e}^z$ 把半带形域映为四分之一圆域 $\left|\zeta_1\right|<1$、$0<\arg\zeta_1<\dfrac{\pi}{2}$；$\zeta_2=\zeta_1^2=\mathrm{e}^{2z}$ 映为上半单位圆域；$\dfrac{1+\zeta_2}{1-\zeta_2}$ 映为第一象限，再平方得上半平面。故
$$
w=\left(\frac{1+\mathrm{e}^{2z}}{1-\mathrm{e}^{2z}}\right)^2.
$$

**题 2** $0<\operatorname{Im}z<\dfrac{\pi}{2}\to\operatorname{Im}w>0$。

解：带形域宽 $\dfrac{\pi}{2}$，乘 $2$ 后宽为 $\pi$，故 $\mathrm{e}^{2z}$ 把其映为上半平面：
$$
w=\mathrm{e}^{2z}.
$$

