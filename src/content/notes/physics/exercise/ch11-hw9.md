---
title: "第9次作业 偏振光（11-37 ~ 11-40）"
slug: "physics/exercise/ch11-hw9"
description: "11 37 今测得从一池静水的表面反射出来的太阳光是线偏振光，问此时太阳处在地平线上的多大仰角处（水的折射率为 1.33）？"
publishDate: "2026-11-14"
createdAt: "2026-11-21T00:00:00Z"
tags: ["physics","exercise"]
series: ["Physics","Exercise","第十一章 光学"]
---

# 第十一章 光学 第9次作业 偏振光（11-37 ~ 11-40）

## 一. 计算题（共4题，100分）

### 1.
11-37 今测得从一池静水的表面反射出来的太阳光是线偏振光，问此时太阳处在地平线上的多大仰角处（水的折射率为 1.33）？

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

反射光为线偏振光即满足布儒斯特定律

$$
\tan i_0=n=1.33\ \Rightarrow\ i_0=53.1^{\circ}
$$

仰角为入射角的余角

$$
\theta=90^{\circ}-i_0=36.9^{\circ}
$$

</details>

### 2.
11-38 使自然光通过两个偏振化方向相交 $60^{\circ}$ 的偏振片，透射光强为 $I_1$。今在这两个偏振片之间插入另一偏振片，它的偏振化方向与前两个偏振片均成 $30^{\circ}$ 角，则透射光强为多少？

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

$$
I_1=\frac{I_0}{2}\cos^{2}60^{\circ}=\frac{I_0}{8}
$$

插入第三片后

$$
I=\frac{I_0}{2}\cos^{2}30^{\circ}\cos^{2}30^{\circ}\cos^{2}30^{\circ}=\frac{I_0}{2}\left(\frac{3}{4}\right)^{3}=\frac{27I_0}{128}
$$

$$
I=\frac{27}{16}I_1\approx1.7I_1
$$

</details>

### 3.
11-39 一束光是自然光和平面线偏振光的混合，当它通过一个偏振片时，发现透射光的强度取决于偏振片的取向，其强度可以变化 5 倍。问入射光中两种光的强度各占总入射光强度的几分之几？

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

设入射光含自然光与线偏振光两部分，透射光强随取向变化

$$
I=\frac{I_n}{2}+I_p\cos^{2}\alpha,\qquad I_{\max}=\frac{I_n}{2}+I_p,\quad I_{\min}=\frac{I_n}{2}
$$

$$
\frac{I_{\max}}{I_{\min}}=5\ \Rightarrow\ I_p=2I_n
$$

$$
\frac{I_n}{I_n+I_p}=\frac{1}{3},\qquad \frac{I_p}{I_n+I_p}=\frac{2}{3}
$$

</details>

### 4.
11-40 试计算用方解石晶体制成的对波长分别为 $\lambda_1=589.3\ \mathrm{nm}$ 的钠黄光和 $\lambda_2=546.1\ \mathrm{nm}$ 的汞灯绿光的 1/4 波片的最小厚度。

<details class="answer">
<summary><img class="callout-badge" src="/media/icons/circled-check.svg" alt="answer"><strong>答案</strong></summary>

方解石双折射率之差取 0.172

$$
\left(n_o-n_e\right)d=\frac{\lambda}{4}\ \Rightarrow\ d=\frac{\lambda}{4\Delta n}
$$

$$
d_1=\frac{589.3\times10^{-9}}{4\times0.172}=8.57\times10^{-7}\ \mathrm{m}
$$

$$
d_2=\frac{546.1\times10^{-9}}{4\times0.172}=7.94\times10^{-7}\ \mathrm{m}
$$

</details>

