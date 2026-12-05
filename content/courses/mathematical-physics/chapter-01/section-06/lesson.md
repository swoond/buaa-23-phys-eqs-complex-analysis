## 绕原点一周发生了什么

同一个非零复数的幅角可以相差 $2\pi$。在平方根里，幅角除以二后，这个差变成 $\pi$，两个输出方向相反。要讨论连续性和导数，必须把连续选取的函数值与所有可能值区分开。

**前置知识**：指数函数与欧拉公式、复对数、柯西–黎曼方程。

学完本节，你可以判断一个多值函数的支点在哪里，用支割线取出一个解析分支，并解释为什么某些分支必须在绕支点若干圈后才能回到原值。

:::definition{title="多值关系与单值分支"}
若同一输入对应多个候选值，如 $w^2=z$ 或 $\exp w=z$，通常称为多值函数。把定义域限制到适当区域，并为每一点连续地选出一个候选值，得到单值分支。在开域内解析的这种选择称为解析分支。
:::

## 对数与平方根的主分支

设 $z=r\mathrm e^{\mathrm i\theta}\ne0$。从 $\exp w=z$ 得实部 $\operatorname{Re}w=\ln r$，虚部为 $\theta+2k\pi$，$k\in\mathbb Z$。取割线为非正实轴，在

$$
D=\mathbb C\setminus(-\infty,0]
$$

上连续选 $\theta\in(-\pi,\pi)$，定义 $\operatorname{Log}z=\ln r+\mathrm i\theta$。这就是本节的主对数分支，$\exp(\operatorname{Log}z)=z$。主平方根可写为

$$
S(z)=\exp\bigl(\tfrac12\operatorname{Log}z\bigr),\qquad S(z)^2=z.
$$

另一个分支是 $-S(z)$。若从割线上方趋近 $-r$，$S$ 的极限为 $\mathrm i\sqrt r$；从下方趋近，极限为 $-\mathrm i\sqrt r$。割线的位置是选择的一部分，分支点 $0$ 总要单独处理。

:::proof{title="为何穿过完整圆周会改变符号"}
令输入 $z(t)=\mathrm e^{\mathrm i t}$，$0\le t\le2\pi$。从根 $1$ 连续跟踪时，$S_t=\mathrm e^{\mathrm i t/2}$ 是一条连续候选，且与另一个候选始终相距 $2$。连续选择无法跳到另一个候选，因此走完整圈到达 $-1$，即使输入已回到 $1$。
:::

## 幂函数与根式

解 $w^n=z$（$n\ge2$）得到 $n$ 个候选值

$$
w_k=r^{1/n}\mathrm e^{\mathrm i(\theta+2k\pi)/n},\qquad k=0,1,\ldots,n-1.
$$

相邻两个候选值相差因子 $\mathrm e^{2\pi\mathrm i/n}$。当输入绕原点一周，$\theta$ 增加 $2\pi$，所跟踪的根移动到下一个候选值；绕 $n$ 圈才回到原来的值。因此 $0$ 是 $z^{1/n}$ 的**支点**，无穷远处也是支点。

更一般地，定义 $z^\alpha=\exp(\alpha\operatorname{Log}z)$。当 $\alpha$ 为整数时它是单值函数；$\alpha=p/q$ 为既约有理数时有 $q$ 个值；$\alpha$ 为无理数时有无穷多个值，并且绕原点一周后每个值乘上 $\mathrm e^{2\pi\mathrm i\alpha}$，永远不会回到自身。

## 支点、支割线与黎曼面

:::definition{title="支点与支割线"}
设 $z_0$ 是某点。若存在一条绕 $z_0$ 一周的闭曲线，使函数值沿曲线连续变化一周后不能回到起始值，则称 $z_0$ 为该多值函数的**支点**。连接支点、把区域切开使分支可以单值定义的曲线称为**支割线**。
:::

支割线的形状可以自由选择，只要它把支点之间的通路切断。例如 $\operatorname{Log}z$ 的支点是 $0$ 与 $\infty$，割线可以取非正实轴，也可以取正实轴或任意从原点出发的射线。不同割线给出不同的分支，在公共定义域的每个连通分支上只相差一个常数。

**黎曼面**是把多值函数"几何化"的办法：把 $n$ 个叶片沿割线交叉粘合起来，使函数在整个曲面上单值。对 $w=\sqrt z$，把两个叶片沿割线一侧的上缘与另一叶片的下缘粘合，就得到一个两叶曲面，输入绕原点两圈才回到起点。对 $w=\operatorname{Log}z$，需要无穷多个叶片，绕原点一圈就移到相邻叶片。黎曼面把"多值"变成"曲面上的单值"，是讨论解析延拓与代数函数的标准语言。

## 反三角函数

反三角函数由对数表示，因此也是多值的。例如解 $\sin w=z$ 可得

$$
\arcsin z=-\mathrm i\,\operatorname{Log}\bigl(\mathrm i z+\sqrt{1-z^2}\bigr).
$$

其中根式与对数各自带来多值性，支点位于 $z=\pm1$。实际使用时必须同时说明根式分支与对数分支，才能得到确定的单值函数。

## 典型例题

:::example{title="例 1 · 在同一点区分全体值和主值"}
设 $z=-\mathrm i$。模是 $1$，主幅角为 $-\pi/2$，所有对数是 $\mathrm i(-\pi/2+2k\pi)$。主平方根是 $\mathrm e^{-\mathrm i\pi/4}=(1-\mathrm i)/\sqrt2$，另一根是它的相反数。
:::

:::example{title="例 2 · 立方根的三个值"}
求 $z=1$ 的三个立方根，并说明沿单位圆逆时针走一圈时连续跟踪的根如何变化。由 $w^3=1$ 得 $w_k=\mathrm e^{2k\pi\mathrm i/3}$，$k=0,1,2$，即 $1$、$(-1+\sqrt3\,\mathrm i)/2$、$(-1-\sqrt3\,\mathrm i)/2$。沿 $z(t)=\mathrm e^{\mathrm i t}$ 连续跟踪时，$w(t)=\mathrm e^{\mathrm i t/3}$ 从 $1$ 变到 $\mathrm e^{2\pi\mathrm i/3}$，需要走三圈才回到 $1$。
:::

:::example{title="例 3 · 为平移的对数选割线"}
讨论 $f(z)=\operatorname{Log}(z-1)$ 的支点与割线。把 $z-1$ 看作新的变量，支点在 $z=1$ 与无穷远。取割线为从 $1$ 出发的正实轴，即 $D=\mathbb C\setminus[1,+\infty)$。在 $D$ 上 $\operatorname{Arg}(z-1)\in(0,2\pi)$ 连续取值，于是 $f(z)=\ln|z-1|+\mathrm i\operatorname{Arg}(z-1)$ 是单值解析分支，导数为 $1/(z-1)$。若改取负实轴方向的割线，则主幅角落在 $(-\pi,\pi)$。两个分支在上半平面相同，在下半平面相差 $2\pi\mathrm i$。
:::

## 一条割线为何允许求导

在主对数定义域内，$r=\sqrt{x^2+y^2}$，局部连续的幅角为 $\theta$。微分给出

$$
d\ln r=\frac{x\,dx+y\,dy}{r^2},\qquad
d\theta=\frac{-y\,dx+x\,dy}{r^2}.
$$

相加为 $d\ln r+\mathrm i\,d\theta=(dx+\mathrm i\,dy)/z$，所以每一个解析对数分支的导数都为 $1/z$。若在同一连通区域选了两个分支，差只能是常数 $2k\pi\mathrm i$；连续性意味着整数 $k$ 不能随点跳变。

这也解释为何不能在整个去心平面连续选一支：若能选出解析对数，$1/z$ 就有单值原函数，但绕圆一周的积分等于 $2\pi\mathrm i$。沿割线两侧趋近同一点时的跳变正是这一障碍的表现。同理，$1/(z-1)$ 在绕 $z=1$ 一周的闭路上积分也不为零，所以 $\operatorname{Log}(z-1)$ 必须用割线切开。

## 交互实验

令 $t$ 表示输入转过的圈数，连续跟踪从 $1$ 出发的根 $w(t)=\exp(2\pi\mathrm i t/n)$。主根则把输入幅角先取到 $(-\pi,\pi)$ 再除以 $n$。比较半圈前后的读数，并用 $n=3$ 核对例 2 中回到初始根所需的圈数。

::experiment{#root-branches}

## 练习

1. 求 $z=\mathrm i$ 在主分支下的对数和平方根。
2. 沿单位圆连续跟踪一个平方根，回到初始值至少需要绕几圈？
3. 求 $z=-8$ 的三个立方根。
4. 比较 $\alpha=1/2$ 与 $\alpha=\sqrt2$ 时 $z^\alpha$ 的值的个数。
5. 指出 $\operatorname{Log}(z-1)$ 的支点，并给出一条使它成为单值解析函数的割线。

:::solution{title="展开参考解答"}
1. 主对数为 $\mathrm i\pi/2$，主平方根是 $(1+\mathrm i)/\sqrt2$。
2. 绕一圈根变号，第二圈再变号，因此至少两圈。
3. $-8=8\mathrm e^{\mathrm i\pi}$，三个立方根为 $2\mathrm e^{\mathrm i\pi/3}=1+\sqrt3\,\mathrm i$、$2\mathrm e^{\mathrm i\pi}=-2$、$2\mathrm e^{\mathrm i5\pi/3}=1-\sqrt3\,\mathrm i$。
4. $\alpha=1/2$ 给出两个值；$\alpha=\sqrt2$ 给出无穷多个值，绕原点一周后每个值乘上 $\mathrm e^{2\pi\mathrm i\sqrt2}$，不会重复。
5. 支点为 $z=1$ 与无穷远。取割线 $[1,+\infty)$，在 $\mathbb C\setminus[1,+\infty)$ 上用 $\operatorname{Arg}(z-1)\in(0,2\pi)$ 定义分支，即得单值解析函数。
:::

## 参考资料

- [NIST DLMF §4.2 · Logarithm, Exponential, Powers](https://dlmf.nist.gov/4.2)，用于核对复对数、幂函数与分支。
- [NIST DLMF §4.23 · Inverse Trigonometric Functions](https://dlmf.nist.gov/4.23)，用于核对反三角函数的对数表示与支点。
