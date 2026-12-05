## 沿曲线怎样累加复数

实积分的小段是实数 $dx$，复积分的小段 $dz$ 同时有长度和方向。给曲线选定方向后，每一小段都贡献一个复数 $f(z)\Delta z$。因此换路径可能改变结果，即使起点和终点相同。

**前置知识**：参数曲线与弧长、实函数的定积分、复数的乘除。

学完本节，你可以用参数法计算复积分，说明它的基本性质，使用 ML 估计控制积分的模，并解释为什么同一条闭路上的积分有时与路径无关、有时与路径有关。

:::definition{title="按参数计算复积分"}
设曲线 $\Gamma$ 由 $z(t)$（$a\le t\le b$）给出，方向随 $t$ 增大，$z(t)$ 分段连续可微，$f$ 在曲线上连续。定义
$$
\int_\Gamma f(z)\,dz=\int_a^b f(z(t))\,z'(t)\,dt.
$$
右边分别积分实部和虚部。反转方向会改变符号；保向的分段光滑参数变换保持值不变。
:::

## 复积分的性质

由定义立刻得到下列性质，它们与实积分完全平行。

- **线性**：$\int_\Gamma(\alpha f+\beta g)\,dz=\alpha\int_\Gamma f\,dz+\beta\int_\Gamma g\,dz$。
- **路径可加**：若 $\Gamma=\Gamma_1+\Gamma_2$ 是首尾相接的两段，则积分等于两段积分之和。
- **反向变号**：记 $-\Gamma$ 为反向曲线，则 $\int_{-\Gamma}f\,dz=-\int_\Gamma f\,dz$。
- **参数无关**：换用另一个保向参数 $t=\varphi(s)$，由换元公式，积分值不变。

特别地，闭曲线上的积分不依赖起点的选取。把起点沿曲线挪动，只是把闭路拆成两段并重新拼接，两段首尾相接的公共部分互相抵消。

## 展开与估计

写 $f=u+\mathrm iv$、$dz=dx+\mathrm i\,dy$。相乘得到

$$
\int_\Gamma f\,dz=\int_\Gamma(u\,dx-v\,dy)+\mathrm i\int_\Gamma(v\,dx+u\,dy).
$$

这说明复积分就是两个实线积分的组合，因此可以直接使用平面格林公式（§2.2）。

:::theorem{title="ML 估计（积分估值）"}
若 $f$ 在曲线 $\Gamma$ 上连续且 $|f(z)|\le M$，曲线弧长为 $L$，则
$$
\left|\int_\Gamma f(z)\,dz\right|\le ML.
$$
:::

:::proof{title="ML 估计的证明"}
设 $z=z(t)$，$a\le t\le b$。由三角不等式与积分的绝对值不等式，
$$
\left|\int_a^b f(z(t))z'(t)\,dt\right|
\le\int_a^b|f(z(t))|\,|z'(t)|\,dt
\le M\int_a^b|z'(t)|\,dt=ML.
$$
:::

ML 估计不要求曲线是闭的，也不要求 $f$ 解析，因此它是估计"远处弧段贡献"的基本工具。§4.2 证明 Jordan 引理时，就是把 ML 估计和指数因子在上下半平面的衰减结合起来。

## 交互实验

令终点为 $1+\mathrm i$，分别比较直线与两条折线。用 $f(z)=z$ 时三个结果相同；换成 $f(z)=\overline z$ 后，两条折线分别给出 $1+\mathrm i$ 与 $1-\mathrm i$。在每条线段上两个被积函数都对参数呈线性变化，因此实验可用中点值乘增量得到准确积分。

::experiment{#complex-paths}

## 典型例题

:::example{title="例 1 · 沿圆周计算 1/z 的积分"}
令 $z(t)=R\mathrm e^{\mathrm it}$，$0\le t\le2\pi$，$R>0$。$z'=\mathrm iR\mathrm e^{\mathrm it}$，所以 $(1/z)z'=\mathrm i$，正向一圈积分为 $2\pi\mathrm i$。圆周上的函数连续，但圆内的原点不在 $1/z$ 的定义域内。这个结果与半径无关，是后面留数定理的原型。
:::

:::example{title="例 2 · 圆周上的整数次幂"}
设 $n$ 为整数，求 $\oint_{|z|=R}z^n\,dz$。取 $z=R\mathrm e^{\mathrm it}$，则 $z^n\,dz=\mathrm i R^{n+1}\mathrm e^{\mathrm i(n+1)t}\,dt$。当 $n\ne-1$ 时，$\mathrm e^{\mathrm i(n+1)t}$ 在 $[0,2\pi]$ 上积分为零；当 $n=-1$ 时被积函数恒为 $\mathrm i\,dt$，积分为 $2\pi\mathrm i$。结论是：除 $n=-1$ 外，圆周积分为零。
:::

:::example{title="例 3 · 用 ML 估计给出上界"}
估计 $I=\oint_{|z|=2}\dfrac{dz}{z^2+1}$ 的模。在 $|z|=2$ 上，由反三角不等式 $|z^2+1|\ge|z|^2-1=3$，故 $|f|\le1/3$。圆周长为 $4\pi$，所以 $|I|\le\dfrac{4\pi}{3}$。这里只给出上界，不涉及奇点是否在圆内；§4.1 会用留数定理算出它的精确值。
:::

## 折线路径的实部与虚部各来自哪里

从 $0$ 出发先走到 $a$ 再走到 $a+\mathrm i b$，其中 $a,b>0$。对 $f(z)=\overline z$，横段取 $z=x$ 得 $\int_0^a x\,dx=a^2/2$。竖段取 $z=a+\mathrm i y$，$dz=\mathrm i\,dy$，积分微元为 $(a-\mathrm i y)\mathrm i\,dy=(y+\mathrm ia)\,dy$，得到 $b^2/2+\mathrm iab$。

改成先竖后横，计算得实部仍为 $(a^2+b^2)/2$，虚部变成 $-ab$。从一般式 $\overline z\,dz=x\,dx+y\,dy+\mathrm i(x\,dy-y\,dx)$ 可看出，实部是 $\tfrac12d(x^2+y^2)$，虚部依赖路径。用两条路径组成正向矩形时，积分是 $2\mathrm i$ 乘矩形面积。

同样的计算对 $f(z)=z$ 给出 $z\,dz=\tfrac12d(z^2)$，实部与虚部都是某个函数的全微分，因此与路径无关。这一差别正是 §2.3 的主题：能否写成全微分，决定积分是否只依赖端点。

## 小结与练习

先写路径、方向和参数区间，再带入 $z'(t)$。遗漏 $z'$ 会同时漏掉方向与速度。估计大弧段上的积分时，优先使用 ML 估计。

1. 沿 $z(t)=t(1+\mathrm i)$（$0\le t\le1$）求 $\int\overline z\,dz$。
2. 沿顺时针圆周求 $\int dz/z$。
3. 求 $\oint_{|z|=1}z^n\,dz$，其中 $n$ 为整数。
4. 用 ML 估计说明：当 $R\to\infty$ 时，$\oint_{|z|=R}\dfrac{dz}{z^2+1}\to0$。

:::solution{title="展开参考解答"}
1. 乘积 $t(1-\mathrm i)(1+\mathrm i)=2t$，积分为 $1$。
2. 方向反转，积分为 $-2\pi\mathrm i$。
3. 当 $n=-1$ 时为 $2\pi\mathrm i$，其余整数 $n$ 均为 $0$。
4. 在 $|z|=R$ 上，$|z^2+1|\ge R^2-1$，故模不超过 $2\pi R/(R^2-1)$，当 $R\to\infty$ 时趋于零。
:::

## 参考资料

- [NIST DLMF §1.9(iii) · Integration](https://dlmf.nist.gov/1.9.iii)，用于核对复积分的定义与估计。
