## 激起共振，既要看推法也要看节拍

假设你按相同的节拍推一根两端固定的弦：第一次沿整根弦均匀向上推，第二次左半段向上、右半段向下推。哪一种推法更容易激起中间有节点、左右反相振动的第二模态？

这里其实要过两关。第一关是**空间形状**：第二模态左正右负，均匀向上的力在左右两半做功正好抵消，根本推不动它；而左正右负的力正好顺着它的形状发力。第二关是**时间节拍**：就算形状对上了，推的频率如果不接近它的固有频率，振幅也不会持续放大。

本节用到 §8.1 的正弦正交性和简谐振动。核心思路拆成两步：先把外力投影到各个空间模态，看每个模态分到多少力；再对每个模态解受迫常微分方程，算出外力从过去到现在累积了多少位移。最后我们会把同一套做法搬到带热源的热方程，再和一阶输运方程做个对照。

## 先投影外力，找出受激的模态

设弦长为 $L$、波速为 $c>0$，两端固定。沿用 §7.1 的受力平衡，这里已把单位长度的外力除以线密度，记所得加速度为 $F(x,t)$，于是 $u_{tt}-c^2u_{xx}=F(x,t)$。记

$$
X_n(x)=\sin\frac{n\pi x}{L},\qquad
-X_n''=\lambda_n X_n,\qquad \lambda_n=(n\pi/L)^2,\quad n\ge1 .
$$

**先试只有一种形状的力。** 若 $F=p(t)X_2(x)$，初位移和初速度都为零，试取 $u=q_2(t)X_2(x)$。代入得到 $(q_2''+c^2\lambda_2q_2)X_2=p(t)X_2$。比较同一形状的系数，就只剩一个受迫振子方程。

**再处理一般外力。** 把未知函数与源项都按固定端模态展开：

$$
u(x,t)=\sum_{n=1}^{\infty}q_n(t)\sin\frac{n\pi x}{L},\qquad
F(x,t)=\sum_{n=1}^{\infty}F_n(t)\sin\frac{n\pi x}{L},
$$

要比较两侧同一模态的系数，先看左边。代入后，左边第 $j$ 项为 $(q_j''+c^2\lambda_jq_j)X_j$。两边乘 $X_n$ 并对 $x$ 从 $0$ 积到 $L$，所有 $j\ne n$ 的项都因正交性消失。留下

$$
(q_n''+c^2\lambda_nq_n)\frac L2=\int_0^L F(x,t)X_n(x)\,\mathrm dx .
$$

两边除以 $L/2$。右端得到的数 $F_n(t)=\dfrac2L\int_0^LF(x,t)X_n(x)\,\mathrm dx$ 就叫外力在第 $n$ 个模态上的投影系数。于是

$$
q_n''+\omega_n^2q_n=F_n(t),\qquad \omega_n=\frac{cn\pi}{L}.
$$

例如开头的第一种推法 $F=p(t)$ 给出 $F_2=0$，第二种若取 $F=p(t)X_2$ 则 $F_2=p(t)$。若有非零初位移 $f$ 和初速度 $g$，用相同的投影算出 $q_n(0)=f_n$ 和 $q_n'(0)=g_n$。只有当外力投影与两个初值都为零，这个模态才始终静止。

## 用杜阿梅尔积分累加每次推动的贡献

每个模态现在变成了独立的受迫振子 $q_n''+\omega_n^2q_n=F_n(t)$，怎么用物理直觉写出它的通解？不妨把连续外力切成许多极短的脉冲：在时刻 $s$ 附近持续 $\Delta s$ 的一次推动，会给模态带来约 $F_n(s)\Delta s$ 的速度增量。

回忆一下，振子从零位移、单位初速度出发的自由振动是 $K(\tau)=\sin(\omega_n\tau)/\omega_n$（除以 $\omega_n$ 正好保证 $K'(0)=1$）。从施力时刻 $s$ 到观测时刻 $t$ 经过了 $\tau=t-s$，因此这一次脉冲在时刻 $t$ 留下的位移约为 $K(t-s)F_n(s)\Delta s$。把 $[0,t]$ 内所有脉冲的贡献线性叠加并取极限，就得到杜阿梅尔积分。

:::theorem{title="受迫振子的杜阿梅尔公式"}
设 $F_n$ 连续、$\omega_n>0$。零初值时 $q_n''+\omega_n^2q_n=F_n(t)$ 的解为

$$
q_n(t)=\int_0^t\frac{\sin\bigl(\omega_n(t-s)\bigr)}{\omega_n}F_n(s)\,\mathrm ds .
$$

若初值不为零，再加上齐次解 $q_n(0)\cos\omega_nt+\dfrac{q_n'(0)}{\omega_n}\sin\omega_nt$。
:::

:::proof{title="验证杜阿梅尔积分满足方程和初值"}
对积分求第一次导数，上端项为 $\sin0=0$，所以 $q_n'=\int_0^t\cos(\omega_n(t-s))F_n(s)\,ds$。再求一次导，上端项为 $\cos0\cdot F_n(t)=F_n(t)$，而被积式求导后给出 $-\omega_n^2q_n$。两项相加得到 $q_n''=F_n(t)-\omega_n^2q_n$。取 $t=0$ 时，原积分和一阶导数的积分区间长度都为零，因此 $q_n(0)=q_n'(0)=0$。
:::

**先用恒力试一下。** 令 $F_n(s)=1$，初值为零。把积分变量改成已经过去的时间 $\tau=t-s$，得到

$$
q_n(t)=\int_0^t\frac{\sin(\omega_n\tau)}{\omega_n}\,\mathrm d\tau
=\frac{1-\cos(\omega_nt)}{\omega_n^2}.
$$

推了半个周期，位移达到 $2/\omega_n^2$。推满一个周期，位移却又回到零。恒力一直向上，早先和后来两段推动对当前位移的贡献却能相消。下面把恒力换成有节拍的力。§12.4 会用冲量定理法继续研究这种叠加。

## 无阻尼共振时，线性增长的是振幅包络

把恒力换成周期驱动力，就能看到共振是怎么发生的。单独拎出一个模态，设 $q''+\omega_n^2q=F_0\cos(\omega t)$，零初值，$\omega\ge0$ 为驱动角频率。

**先看非共振情形（$\omega\ne\omega_n$）。** 因为余弦求两次导还是同频余弦，先试特解 $q_p=A\cos(\omega t)$，代入得 $A=F_0/(\omega_n^2-\omega^2)$。为了满足 $q(0)=0$，再减去一项自由振动 $A\cos(\omega_nt)$（两项初速度都为零，初速度条件自动满足），于是：

$$
q(t)=\frac{F_0}{\omega_n^2-\omega^2}\bigl(\cos\omega t-\cos\omega_nt\bigr).
$$

只要 $\omega\ne\omega_n$，振幅始终有界；两频率接近时会出现忽大忽小的拍频现象。

**再看共振情形（$\omega=\omega_n$）。** 此时原来的试解本身就是齐次解，代回左边恒等于零，必须改试 $q=At\sin(\omega_nt)$，靠因子 $t$ 求导多出一项来匹配右端：

$$
q'=A\sin(\omega_nt)+A\omega_nt\cos(\omega_nt),\qquad
q''+\omega_n^2q=2A\omega_n\cos(\omega_nt).
$$

对比系数得 $A=F_0/(2\omega_n)$，而且零初位移、零初速度恰好都满足。注意看解的形态：$q(t)$ 是在两条斜线 $\pm |F_0|t/(2\omega_n)$ 之间来回振荡，线性增长的是**振幅包络**，位移本身仍会不断过零；能量 $\tfrac12(q'^2+\omega_n^2q^2)$ 则按 $F_0^2t^2/8$ 随时间平方增长。

回到开头的问题：就算均匀外力的驱动频率刚好等于 $\omega_2$，第二模态也不会共振，因为它的空间投影 $F_2=0$。判断会不会共振，必须同时过**空间投影非零**和**时间频率匹配**两关。

:::note{title="有阻尼时共振振幅有限"}
若模态方程带阻尼 $q''+2\gamma q'+\omega_n^2q=F_0\cos\omega t$，取 $\gamma>0$，稳态振幅为 $|F_0|/\sqrt{(\omega_n^2-\omega^2)^2+(2\gamma\omega)^2}$。若 $2\gamma^2<\omega_n^2$，峰值出现在 $\omega=\sqrt{\omega_n^2-2\gamma^2}$，其大小为 $|F_0|/(2\gamma\sqrt{\omega_n^2-\gamma^2})$。若 $2\gamma^2\ge\omega_n^2$，最大响应在 $\omega=0$ 处。
:::

## 交互实验

实验取 $\omega_n=1,F_0=1$。频率比设为 $1$、阻尼设为 $0$，上图应为 $q=t\sin t/2$，在 $t=\pi,2\pi,\ldots$ 仍然过零。再把阻尼调到 $0.25$，下图在频率比 $1$ 处的稳态振幅应为 $1/(2\times0.25)=2$。

下图纵轴显示到 $12$。无阻尼时自由振动不衰减，离开共振点后，下图给的是同频特解的振幅，上图还包含自由振动。不要把两张图的纵坐标直接等同。

::experiment{#forced-mode-response}

## 短时加热留下的温差按指数衰减

弦的核函数是正弦，所以早先的推动和后来的推动可能互相抵消。把同一套思路搬到带热源的热杆上，差别立刻就出来了。

对两端零温的热杆 $u_t-\alpha u_{xx}=F$（$\alpha>0$），空间投影步骤和弦完全一样，只是时间方程变成了一阶的 $q_n'+a q_n=F_n$（记 $a=\alpha\lambda_n$）。两边乘以积分因子 $\mathrm e^{at}$，左边恰好合成一个全导数：

$$
(\mathrm e^{at}q_n)'=\mathrm e^{at}F_n,\qquad
\mathrm e^{at}q_n(t)-q_n(0)=\int_0^t\mathrm e^{as}F_n(s)\,\mathrm ds .
$$

除回 $\mathrm e^{at}$，得到

$$
q_n(t)=q_n(0)\mathrm e^{-at}+\int_0^t\mathrm e^{-a(t-s)}F_n(s)\,\mathrm ds .
$$

仍取 $F_n=1$ 和零初值，积分得到 $q_n=(1-\mathrm e^{-at})/a$。与刚才的恒力比较，热模态单调趋近 $1/a$，不会在某个周期后回到零。每段加热的贡献随时间衰减，符号始终不变。这里用到了 $a>0$，绝热杆的常数模态要在 §8.5 单独处理。

## 沿特征线累加输运途中的浓度变化

作为对照，最后看一类不需要做模态展开的非齐次问题：一阶输运方程。想象一团染料以恒速 $c$ 随水流前进，想知道它在 $(x,t)$ 处的浓度，只需顺着它走过的轨迹，把初始浓度加上沿途注入的源项即可。经过 $(x,t)$ 且速度为 $c$ 的轨迹，在更早的时刻 $s$ 位于 $x(s)=x-c(t-s)$。

对无界直线上的 $u_t+cu_x=F(x,t)$，沿这条特征线求全导数，正好等于方程左端：

$$
\frac{\mathrm d}{\mathrm ds}u\bigl(x-c(t-s),s\bigr)
=u_t+c\,u_x=F\bigl(x-c(t-s),s\bigr).
$$

初值为 $f$ 时，

$$
u(x,t)=f(x-ct)+\int_0^tF\bigl(x-c(t-s),s\bigr)\,\mathrm ds .
$$

当 $F=0$ 时只剩 $f(x-ct)$。和 §7.4 相比，这里沿一条特征线回溯就够了，一阶方程也只需要一份初值。

## 典型例题

:::example{title="例 1 · 恒力激发单个弦模态"}
若右端为 $F_0X_1(x)$、初值为零，则只有 $q_1$ 非零。在杜阿梅尔积分中对 $\sin(\omega_1(t-s))$ 积分，得

$$
q_1(t)=\frac{F_0}{\omega_1^2}\bigl(1-\cos(\omega_1t)\bigr).
$$

新平衡位置是 $q_*=F_0/\omega_1^2$。减去它，得到 $q_1-q_*=-q_*\cos(\omega_1t)$。所以绕新平衡位置的振幅为 $|q_*|$，相对初始位置的最大偏移为 $2|q_*|$。
:::

:::example{title="例 2 · 常热源趋向稳态"}
热方程只受第 $n$ 模态的常源 $F_n$、零初值时，

$$
q_n(t)=\frac{F_n}{\alpha\lambda_n}\bigl(1-\mathrm e^{-\alpha\lambda_nt}\bigr).
$$

$t\to\infty$ 时 $q_n\to F_n/(\alpha\lambda_n)$，正是泊松方程的解（§8.4）：**长时间后的温度分布就是稳态边值问题的解**。
:::

:::example{title="例 3 · 均匀热源在固定端杆上的响应"}
设 $F(x,t)=Q$ 为常数，两端保持零温，初温为零。投影得 $F_n=2Q[1-(-1)^n]/(n\pi)$，只有奇数模态受激。于是

$$
u(x,t)=\sum_{n\ \text{奇}}\frac{2Q[1-(-1)^n]}{n\pi\,\alpha\lambda_n}
\bigl(1-\mathrm e^{-\alpha\lambda_nt}\bigr)\sin\frac{n\pi x}{L}.
$$

高频模态的稳态幅值按 $1/n^3$ 衰减（源系数 $1/n$ 再除以 $\lambda_n\propto n^2$），所以长时间后的温度分布很光滑。
:::

:::example{title="例 4 · 带源的输运方程"}
设 $u_t+cu_x=F_0$（常源）、初值 $f(x)$。沿特征线积分得

$$
u(x,t)=f(x-ct)+F_0t .
$$

源项使解随时间均匀增长，而波形以速度 $c$ 平移。
:::

## 受迫响应自查与小结

- **忘记对源项做投影**。直接把 $F(x,t)$ 当成模态方程的右端是错的，必须先算 $F_n(t)$。
- **把杜阿梅尔核写错**。波动方程的核是 $\sin(\omega_n(t-s))/\omega_n$（带 $1/\omega_n$），热方程的核是 $\mathrm e^{-\alpha\lambda_n(t-s)}$。
- **共振时仍用 $\cos\omega t$ 试特解**。此时左端恒为零，必须改用 $t\sin\omega t$。
- **忽略初值项**。非零初值时，杜阿梅尔积分只给出零初值部分，还要加上齐次解。
- **把输运方程当扩散方程**。输运方程沿特征线积分，没有模态衰减。

非齐次问题的处理流程：**齐次边界 → 源项投影 → 解模态常微分方程（杜阿梅尔积分）→ 叠加齐次解 → 合成**。共振、稳态、衰减等物理特征都体现在模态方程的核上。

## 练习

1. 热方程只受第 $n$ 模态的常源 $F_n$，零初值下写出模态响应。
2. 输运方程 $F=0$，初值 $f=\sin x$，写出解。
3. 受迫模态 $q''+\omega_n^2q=F_0\cos(\omega t)$、$\omega\ne\omega_n$、零初值，写出解并给出位移绝对值的一个上界。
4. 两端固定的弦受均匀外力 $F(x,t)=F_0$，哪些模态被激发？为什么？
5. 模态方程 $q''+\omega_n^2q=F_0\cos(\omega t)$ 中，若 $\omega=\omega_n$ 且初值为零，用杜阿梅尔公式直接积分验证 $q=F_0t\sin(\omega_nt)/(2\omega_n)$。
6. 说明为什么热方程的模态响应"忘记"早期源项，而波动方程不会。

:::solution{title="展开参考解答"}
1. $q_n=F_n(1-\mathrm e^{-\alpha\lambda_n t})/(\alpha\lambda_n)$，其中固定端的 $\lambda_n>0$。
2. $u(x,t)=\sin(x-ct)$。
3. $q=\dfrac{F_0}{\omega_n^2-\omega^2}(\cos\omega t-\cos\omega_nt)$。两个余弦之差的绝对值至多为 $2$，故 $|q(t)|\le 2|F_0|/|\omega_n^2-\omega^2|$。这个上界不一定能取到。
4. 均匀力的投影系数 $F_n=2F_0[1-(-1)^n]/(n\pi)$，只有奇数模态非零；偶数模态与常函数正交。
5. 先用积化和差，$2\sin(\omega_n(t-s))\cos(\omega_ns)=\sin(\omega_nt)+\sin(\omega_n(t-2s))$。后一项关于 $s=t/2$ 反对称，积分为零。前一项与 $s$ 无关，积分后乘上 $t$，故 $q=F_0t\sin(\omega_nt)/(2\omega_n)$。
6. 热方程的核 $\mathrm e^{-\alpha\lambda_n(t-s)}$ 随 $t-s$ 指数衰减，早期源项的贡献被压低；波动方程的核 $\sin(\omega_n(t-s))/\omega_n$ 幅度不随时间衰减，早期冲量的影响一直保留。
:::

## 参考资料

- [波特兰州立大学 · Nonhomogeneous Problems](https://web.pdx.edu/~daescu/mth427_527/notes_weeks6-7.pdf)，对照第 6–7 页的受迫弦投影、周期驱动与共振。
- [高等教育出版社 · 《数学物理方法》（第五版）目录](https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=61704c84938b7cc2960edca7)，用于核对 §8.2 的内容组织与术语。
