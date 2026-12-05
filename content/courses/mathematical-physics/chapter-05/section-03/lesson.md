## 怎样表示集中于一点的单位作用

窄脉冲的宽度可以缩到零，同时保持面积为 $1$。极限不能用普通函数的逐点值表达，但可以用它对测试函数积分时产生的效果表达。

**前置知识**：广义积分、傅里叶变换、分部积分。

学完本节，你可以用配对的方式使用 $\delta$ 分布，掌握缩放、平移、卷积与导数性质，并写出 $\delta$ 的傅里叶变换。

:::definition{title="狄拉克 δ 分布"}
对光滑紧支撑的测试函数 $\phi$，定义 $\langle\delta_a,\phi\rangle=\phi(a)$，常写作
$$
\int_{\mathbb R}\delta(x-a)\phi(x)\,dx=\phi(a).
$$
$\delta$ 的意义来自配对，它并非一点取无穷大而其余为零的普通函数。
:::

## 常用性质

由配对定义可得下列性质。

- **筛选**：$\int\delta(x-a)\phi(x)\,dx=\phi(a)$。
- **偶性**：$\delta(-x)=\delta(x)$，因此缩放时必须带绝对值。
- **缩放与平移**：$\delta(ax-b)=|a|^{-1}\delta(x-b/a)$，$a\ne0$。
- **卷积**：$\delta_a*f=f(\,\cdot-a)$，特别地 $\delta*f=f$。
- **导数**：$\langle\delta_a',\phi\rangle=-\phi'(a)$，即 $\int\delta'(x-a)\phi(x)\,dx=-\phi'(a)$。一般地，$\int\delta^{(n)}(x-a)\phi(x)\,dx=(-1)^n\phi^{(n)}(a)$。

**一个常用恒等式。** 取 $g(x)=(x-a)\phi(x)$，由导数性质得

$$
\int (x-a)\delta'(x-a)\phi(x)\,dx=-g'(a)=-\phi(a),
$$

因此在分布意义下

$$
(x-a)\delta'(x-a)=-\delta(x-a).
$$

它可以看作 $\delta$ 满足的一个"微分方程"，在含点源的边值问题中会反复出现。

## 复合函数与高维 δ

:::theorem{title="复合函数的 δ"}
设 $\varphi(x)$ 在实轴上只有有限个一阶零点 $x_i$，且 $\varphi'(x_i)\ne0$。则
$$
\delta\bigl[\varphi(x)\bigr]=\sum_i\frac{\delta(x-x_i)}{|\varphi'(x_i)|}.
$$
:::

例如 $\varphi(x)=x^2-a^2$ 的零点为 $\pm a$，$\varphi'(\pm a)=\pm2a$，故

$$
\delta(x^2-a^2)=\frac1{2|a|}\bigl[\delta(x-a)+\delta(x+a)\bigr],\qquad a\ne0.
$$

这条公式是"缩放性质"的推广：换元后每个零点处都要除以导数的绝对值。

**高维 δ 函数。** 三维点源记为 $\delta(\mathbf r-\mathbf r_0)$，它满足 $\iiint\delta(\mathbf r-\mathbf r_0)\,d^3r=1$ 与筛选性质

$$
\iiint f(\mathbf r)\delta(\mathbf r-\mathbf r_0)\,d^3r=f(\mathbf r_0).
$$

它可以分离为各维 $\delta$ 的乘积：

$$
\delta(\mathbf r-\mathbf r_0)=\delta(x-x_0)\delta(y-y_0)\delta(z-z_0).
$$

可分离性使多重积分可以逐维"消去"变量，把重积分降维成源点处的取值。§12.1 的格林函数正是以三维点源为出发点的。

:::theorem{title="δ 的傅里叶变换"}
在本课程的约定下，
$$
\widehat{\delta(t-a)}(\omega)=\mathrm e^{-\mathrm i\omega a},
\qquad
\delta(t-a)=\frac1{2\pi}\int_{\mathbb R}\mathrm e^{\mathrm i\omega(t-a)}\,d\omega.
$$
:::

这说明"频率均匀分布"对应"时间上的一点作用"，也解释了为什么 §5.2 中宽度趋于零的脉冲频谱会趋于常数。

## 用归一化高斯逼近

取 $\rho_\sigma(x)=\mathrm e^{-x^2/(2\sigma^2)}/(\sqrt{2\pi}\,\sigma)$，其中 $\sigma>0$。令 $x=a+\sigma y$，高斯权重变为固定的 $\rho_1(y)$，积分为

$$
\int_{\mathbb R}\rho_1(y)\phi(a+\sigma y)\,dy\longrightarrow
\phi(a)\int_{\mathbb R}\rho_1(y)\,dy=\phi(a).
$$

其中极限交换可由有界测试函数与可积高斯权重的控制收敛推出。

## 交互实验

减小 $\sigma$，观察高度上升但面积维持约 $1$。乘上有界连续测试函数 $\cos x$ 后，数值积分趋于 $1$。图和面积采用有限窗口，正态密度的解析归一化在整条实轴上成立。

::experiment{#delta-pulse}

## 跳跃为什么会产生一个冲量

设 $H(x)$ 在 $x<0$ 时为零，在 $x>0$ 时为一。分布导数通过把微分移到测试函数上定义：

$$
\langle H',\phi\rangle=-\int_0^\infty\phi'(x)\,dx=\phi(0).
$$

故 $H'=\delta$。若一个分段光滑函数在 $a$ 处由 $u_-$ 跳到 $u_+$，分别在两侧分部积分，端点项合为 $(u_+-u_-)\phi(a)$，所以导数等于分段的普通导数再加 $(u_+-u_-)\delta_a$。阶跃在跳点任意赋一个有限值不改变积分；真正贡献冲量的是左右极限之差。

这条性质在物理中非常实用：点电荷、点力、瞬时冲量都可以写成 $\delta$ 源，而对应的解正是后面格林函数与冲激响应（§12.3、§12.4）。

## 典型例题

:::example{title="例 1 · 换元时保留雅可比"}
$a\ne0$ 时，$\delta(ax-b)=|a|^{-1}\delta(x-b/a)$。令 $u=ax-b$ 后，面积元素会带上 $|a|^{-1}$，负斜率时积分限反向也贡献符号。
:::

:::example{title="例 2 · 导数 δ 的筛选"}
求 $\int_{\mathbb R}x^2\delta'(x-1)\,dx$。取 $\phi(x)=x^2$，由导数性质得
$$
\int x^2\delta'(x-1)\,dx=-\phi'(1)=-2.
$$
若误用普通函数的"在一点取无穷大"图像，容易在这里得到错误结果。
:::

:::example{title="例 3 · 频谱为常数的脉冲"}
求 $\delta(t-t_0)$ 的傅里叶变换。由筛选性质
$$
\int_{\mathbb R}\delta(t-t_0)\mathrm e^{-\mathrm i\omega t}\,dt=\mathrm e^{-\mathrm i\omega t_0}.
$$
当 $t_0=0$ 时频谱恒为 $1$，反演给出 $\delta(t)=(2\pi)^{-1}\int\mathrm e^{\mathrm i\omega t}\,d\omega$。它表明"时域无限集中"与"频域完全均匀"是同一件事的两种描述。
:::

:::example{title="例 4 · 常数函数的傅里叶变换"}
求 $f(t)=1$ 的傅里叶变换。把 $1$ 写成 $\delta$ 的积分表示
$$
1=\int_{-\infty}^{\infty}\delta(t-\tau)\,d\tau,
$$
再对每个 $\delta(t-\tau)$ 作变换并交换积分次序，得
$$
\widehat 1(\omega)=\int_{-\infty}^{\infty}\mathrm e^{-\mathrm i\omega\tau}\,d\tau
=2\pi\delta(\omega).
$$
于是 $\delta(t)\leftrightarrow1$ 与 $1\leftrightarrow2\pi\delta(\omega)$ 互为对偶：全频带等权重的叠加在时域上就是一个瞬时冲激。
:::

:::example{title="例 5 · 用复合函数公式化简"}
求 $\displaystyle\int_{-\infty}^{\infty}\delta(x^2-4)\,x^2\,dx$。由复合函数公式，
$$
\delta(x^2-4)=\frac14\bigl[\delta(x-2)+\delta(x+2)\bigr].
$$
筛选性质给出
$$
\int\delta(x^2-4)x^2\,dx=\frac14\bigl(2^2+(-2)^2\bigr)=2.
$$
若忘记除以 $|\varphi'(x_i)|$，就会得到错误的两倍结果。
:::

## 练习

1. 求 $\int \delta(x-2)(x^2-1)\,dx$，积分覆盖全实轴。
2. 写出 $\delta(3x+6)$ 的平移标准形式。
3. 求 $\int_{\mathbb R}x^2\delta'(x-1)\,dx$。
4. 求 $\delta(t-t_0)$ 的傅里叶变换，并写出 $\delta(t)$ 的反演表示。
5. 写出 $\delta(x^2-a^2)$ 的分解式（$a\ne0$）。
6. 求 $\displaystyle\int_{-\infty}^{\infty}\delta(x^2-4)\,x^2\,dx$。

:::solution{title="展开参考解答"}
1. 唯一取样点为 $x=2$，结果是 $3$。
2. 等于 $\delta(x+2)/3$。
3. 由 $\int\phi\,\delta'_a=-\phi'(a)$，取 $\phi=x^2$，结果为 $-2$。
4. $\widehat{\delta(t-t_0)}=\mathrm e^{-\mathrm i\omega t_0}$；$\delta(t)=(2\pi)^{-1}\int_{\mathbb R}\mathrm e^{\mathrm i\omega t}\,d\omega$。
5. $\delta(x^2-a^2)=\dfrac1{2|a|}\bigl[\delta(x-a)+\delta(x+a)\bigr]$。
6. 分解为 $\tfrac14[\delta(x-2)+\delta(x+2)]$，筛选得 $\tfrac14(4+4)=2$。
:::

## 参考资料

- [NIST DLMF §1.17 · Distributions and Delta Function](https://dlmf.nist.gov/1.17)，用于核对 $\delta$ 分布的定义与性质。
