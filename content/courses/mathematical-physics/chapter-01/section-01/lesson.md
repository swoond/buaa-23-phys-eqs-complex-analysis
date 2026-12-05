## 为什么需要复数

在实数中，平方始终非负，因此 $x^2+1=0$ 找不到解。引入一个新单位 $\mathrm i$，要求 $\mathrm i^2=-1$，就能把这个方程写成 $(x-\mathrm i)(x+\mathrm i)=0$。新的数系还给平面旋转提供了简洁的写法，这一点在表示振动的振幅和相位时很有用。

**前置知识**：实数四则运算、平面直角坐标、正弦与余弦、弧度。

学完本节，你可以在代数式、平面点和指数式之间转换，并根据问题选择合适的形式计算。

## 代数形式与复平面

:::definition{title="复数、实部与虚部"}
复数写成 $z=x+\mathrm i y$，其中 $x,y\in\mathbb R$、$\mathrm i^2=-1$。实部 $\operatorname{Re}z=x$，虚部 $\operatorname{Im}z=y$。整组复数记为 $\mathbb C$。两个复数相等，当且仅当它们的实部和虚部分别相等。
:::

把 $z$ 画成平面上的点 $(x,y)$，或画成从原点指向该点的向量。横轴叫实轴，纵轴叫虚轴。令 $y=0$，实数就对应实轴上的点。

:::definition{title="模与共轭"}
点 $(x,y)$ 到原点的距离叫作 $z$ 的**模**，记为 $|z|=\sqrt{x^2+y^2}$。将虚部变号得到**共轭复数** $\overline z=x-\mathrm i y$，几何上是把点沿实轴反射。
:::

共轭有一个重要用途。两因式相乘时，混合项抵消，并且 $\mathrm i^2=-1$，所以

$$
z\overline z=(x+\mathrm i y)(x-\mathrm i y)
=x^2-(\mathrm i y)^2=x^2+y^2=|z|^2.
$$

这把复数乘积变成了实数。后面做除法时，会利用它把复数分母化成实数。

## 三角形式与指数形式

设 $z\ne0$，令 $r=|z|$。从正实轴逆时针量到向量 $z$ 的角叫作**幅角**。任一幅角 $\theta$ 给出 $x=r\cos\theta$、$y=r\sin\theta$，于是

$$
z=r(\cos\theta+\mathrm i\sin\theta).
$$

绕原点转整圈会回到原点出发的同一方向，所以所有可能的幅角是 $\theta+2k\pi$，其中 $k\in\mathbb Z$。本节将 $(-\pi,\pi]$ 中的唯一代表记为主幅角 $\operatorname{Arg}z$。例如 $\operatorname{Arg}(-1)=\pi$。零复数的模为零，幅角无定义。

:::theorem{title="欧拉公式"}
对每个实数 $\theta$，有 $\mathrm e^{\mathrm i\theta}=\cos\theta+\mathrm i\sin\theta$。因此 $z\ne 0$ 时，三角形式可以写成指数形式 $z=r\mathrm e^{\mathrm i\theta}$。
:::

:::proof{title="欧拉公式的级数推导（进阶）"}
用收敛的指数级数定义 $\mathrm e^w=\sum_{n=0}^{\infty}w^n/n!$。对固定的 $w$，相邻项的绝对值之比趋于零，级数绝对收敛，可以按奇偶重排。取 $w=\mathrm i\theta$，偶数次幂为 $\mathrm i^{2k}=(-1)^k$，奇数次幂为 $\mathrm i^{2k+1}=\mathrm i(-1)^k$，所以

$$
\mathrm e^{\mathrm i\theta}
=\sum_{k=0}^{\infty}\frac{(-1)^k\theta^{2k}}{(2k)!}
+\mathrm i\sum_{k=0}^{\infty}\frac{(-1)^k\theta^{2k+1}}{(2k+1)!}.
$$

这两个实系数级数分别是余弦和正弦在零点的泰勒级数，因此得到欧拉公式。第 3 章会系统讲解幂级数。
:::

## 四则运算与几何意义

设 $z=x+\mathrm i y$，$w=u+\mathrm i v$。先处理加减。将实部和虚部分别相加或相减：

$$
z\pm w=(x\pm u)+\mathrm i(y\pm v).
$$

所以 $z+w$ 是两向量首尾相接后的合向量，$z-w$ 则是从点 $w$ 指向点 $z$ 的位移。从原点画到 $z-w$，得到的向量和这个位移平行且等长。

**乘法。** 按分配律展开，把 $\mathrm i^2$ 替换成 $-1$，得到

$$
zw=(xu-yv)+\mathrm i(xv+yu).
$$

若 $z=r(\cos\theta+\mathrm i\sin\theta)$、$w=s(\cos\phi+\mathrm i\sin\phi)$ 均非零，则展开并使用三角加法公式：

$$
\begin{aligned}
zw&=rs\big[(\cos\theta\cos\phi-\sin\theta\sin\phi)
+\mathrm i(\sin\theta\cos\phi+\cos\theta\sin\phi)\big]\\
&=rs\big[\cos(\theta+\phi)+\mathrm i\sin(\theta+\phi)\big].
\end{aligned}
$$

因此乘以 $w$ 相当于将 $z$ 的长度乘以 $s=|w|$，再旋转 $\phi$。例如乘以 $\mathrm i$ 会逆时针转 $\pi/2$，长度保持不变。若有一个因数为零，乘积为零，幅角相加的说法须保留非零条件。

**除法。** 仅当 $w\ne0$ 时可计算 $z/w$。把分子和分母同乘 $\overline w$：

$$
\frac zw=\frac{z\overline w}{|w|^2}
=\frac{xu+yv}{u^2+v^2}
+\mathrm i\frac{yu-xv}{u^2+v^2}.
$$

分母由 $u^2+v^2>0$ 保证有效。若分子也非零，可将上式理解为把模除以 $|w|$，并从幅角减去 $w$ 的幅角。

:::note{title="幅角相加后要检查区间"}
乘积的一个幅角为 $\theta+\phi$，但它可能落在 $(-\pi,\pi]$ 之外。要求主幅角时，通过加减 $2\pi$ 将结果归回该区间。指数式的乘除可以直接使用任一个幅角。
:::

## 交互实验

先比较 $z$、$w$ 和运算结果在复平面上的位置。选择「乘法」，将 $w$ 调为 $0+1\mathrm i$，观察结果转过 $90^\circ$。再将 $w$ 改成 $0+2\mathrm i$，检验转角和模的变化能够分别由 $w$ 的幅角和模解释。

::experiment{#complex-plane}

## 典型例题

:::example{title="例 1 · 将分母化为实数"}
计算 $(3+\mathrm i)/(1-2\mathrm i)$。分母已经是代数形式，所以选用共轭化简。共轭是 $1+2\mathrm i$，乘积为 $1^2+2^2=5$。分子为

$$
(3+\mathrm i)(1+2\mathrm i)=3+6\mathrm i+\mathrm i+2\mathrm i^2=1+7\mathrm i,
$$

因此商为 $1/5+(7/5)\mathrm i$。将商乘回 $1-2\mathrm i$ 可得到 $3+\mathrm i$，可用来检验实部和虚部的符号。
:::

:::example{title="例 2 · 用指数形式计算幂"}
求 $(-1+\mathrm i)^4$。点 $(-1,1)$ 在第二象限，模为 $\sqrt 2$，主幅角为 $3\pi/4$。连续乘四次时模相乘、角相加，所以

$$
(-1+\mathrm i)^4=(\sqrt2)^4\mathrm e^{3\pi\mathrm i}=-4.
$$

幅角 $3\pi$ 与主幅角 $\pi$ 相差一整圈。
:::

## 常见错误与小结

- 把 $\mathrm i y$ 当作虚部。虚部是实数系数 $y$。
- 直接用 $\arctan(y/x)$ 求幅角。它无法区分正、反方向，也不能用于 $x=0$。先看象限，或用计算程序中的 $\operatorname{atan2}(y,x)$ 并统一端点约定。
- 把模的加法当成向量加法。取 $z=1$、$w=-1$，则 $|z+w|=0$，但 $|z|+|w|=2$。
- 把共轭与取倒数混用。只有当 $|z|=1$ 时才有 $1/z=\overline z$。

加减用坐标分量。乘法用模相乘、幅角相加。除法可用共轭得到实分母，也可用模相除、幅角相减。幅角法要求参与计算的复数非零。

## 用复数计算同频振动
设两个同频振动分别为 $3\cos(\omega t)$ 和 $4\cos(\omega t+\pi/2)$。采用 $x(t)=\operatorname{Re}(Z\mathrm e^{\mathrm i\omega t})$ 的约定，把幅度和初相位分别存入 $Z$ 的模与幅角。两项对应 $Z_1=3$、$Z_2=4\mathrm i$。取实部与加法可交换，所以合振动由 $Z=3+4\mathrm i$ 给出，幅度为 $5$，相位为 $\arctan(4/3)$。
从实式核对，第二项等于 $-4\sin(\omega t)$。如果误把 $Z$ 的虚部当成正弦的系数，就会把相位方向算反。换用 $\mathrm e^{-\mathrm i\omega t}$ 的约定也可以，但要同时改变所有振幅的虚部符号。

将复振幅 $Z$ 乘以 $\mathrm i$，对应的振动相位就超前 $\pi/2$。在这一约定下，求时间导数相当于将 $Z$ 乘 $\mathrm i\omega$，所以速度相对位移有同样的相位差，振幅则乘以 $\omega$。

## 练习

1. 求 $z=-\sqrt{3}-\mathrm i$ 的模、主幅角和共轭。
2. 将 $(2-\mathrm i)/(1+\mathrm i)$ 化为代数形式。
3. 已知 $z\ne0$。若 $w=2\mathrm e^{-\mathrm i\pi/3}$，乘以 $w$ 如何改变 $z$ 的长度和方向？

:::solution{title="展开参考解答"}
1. $|z|=\sqrt{3+1}=2$。点在第三象限，参考角是 $\pi/6$，所以主幅角为 $-5\pi/6$，共轭为 $-\sqrt 3+\mathrm i$。
2. 分子分母同乘 $1-\mathrm i$，得 $(1-3\mathrm i)/2$。
3. 模变为原来的两倍，方向顺时针旋转 $\pi/3$。
:::

## 参考资料

- [NIST Digital Library of Mathematical Functions §1.9(i) · Complex Numbers](https://dlmf.nist.gov/1.9.i)，用于核对符号、极形式与共轭。
