## 把空间微分换成乘法

在全实轴上，不宜直接套用有限区间的离散正弦模态。傅里叶变换用连续频率表示空间函数，把常系数空间导数变成代数因子。

## 由初温得到频率域解

设 $u_t=\alpha u_{xx}$，$u(x,0)=f(x)$，$\alpha>0$。对 $x$ 按第 5 章约定变换。对于足够衰减的光滑函数，分部积分两次，空间二阶导的变换为 $-\omega^2\widehat u$。因而
$$
\partial_t\widehat u=-\alpha\omega^2\widehat u,\qquad
\widehat u(\omega,t)=\mathrm e^{-\alpha\omega^2t}\widehat f(\omega).
$$
将乘子反演为高斯热核，由卷积定理得到 $u=K_t*f$。高频指数衰减更快，解释了热方程的平滑作用。

## 典型例题

:::example{title="高斯初温随时间展宽"}
$f(x)=\mathrm e^{-x^2}$ 的频谱为 $\sqrt\pi\,\mathrm e^{-\omega^2/4}$。乘上热乘子后，高斯指数的系数成为 $1/4+\alpha t$。反演或比较已知高斯变换对，得到
$$
u(x,t)=\frac1{\sqrt{1+4\alpha t}}\exp\!\left(-\frac{x^2}{1+4\alpha t}\right).
$$
取 $t=0$ 可恢复初温，在全实轴上的面积仍是 $\sqrt\pi$。
:::

## 用波动方程对照热方程的频率解
空间傅里叶变换作用到全线波动方程后，每个 $\omega$ 满足 $\widehat u_{tt}+c^2\omega^2\widehat u=0$。由初位移 $f$ 与初速度 $g$，可写成
$$
\widehat u=\widehat f\cos(c\omega t)+\widehat g\,\frac{\sin(c\omega t)}{c\omega}.
$$
第二个乘子在 $\omega=0$ 连续取值 $t$。在初速度为零时，把余弦分成两个复指数，通过平移性质即可还原两股各占半幅的行波。对照热乘子的指数衰减，波动频率这里以振荡方式演化。

## 交互实验

例题中的高斯温度剖面可与频谱 $\widehat u(\omega,t)=\sqrt\pi\exp[-(1/4+\alpha t)\omega^2]$ 同步比较。在相同的 $\alpha t$ 下，两幅图应完全一致。试着把时间加倍、扩散系数减半，随后用零频读数核对守恒的全轴积分。图中只绘出有限窗口，积分读数由全轴解析式给出。

::experiment{#heat-fourier}

## 练习

1. $\omega=0$ 的分量会改变吗？这个分量代表什么？
2. 若空间源项 $g(x,t)$ 存在，频率域方程如何改变？

:::solution{title="展开参考解答"}
1. 乘子为 $1$，该分量即温度在全轴的积分，因无源而守恒。
2. 方程变成 $\widehat u_t+\alpha\omega^2\widehat u=\widehat g$，可用积分因子对每个频率求解。
:::

参考 [MIT OCW · Infinite Domain Problems and the Fourier Transform](https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/pages/lecture-notes/)。
