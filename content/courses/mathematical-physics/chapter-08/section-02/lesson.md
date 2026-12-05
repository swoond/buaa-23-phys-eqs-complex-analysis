## 外力进入每个模态后怎样求解

当空间边界齐次、方程右侧有源项时，仍然可以用同一组空间本征函数：把未知函数和源项都投影到这组模态上，每个模态就变成一个有输入的常微分方程。**非齐次项不会破坏解耦，只会变成模态方程的右端。**

**前置知识**：§8.1 的本征函数展开、常系数线性常微分方程的常数变易法、变上限积分求导。

学完本节，你可以把非齐次波动方程和热方程化为模态方程并用杜阿梅尔积分求解，说明共振为什么表现为振幅随时间线性增长，并掌握一阶输运方程沿特征线的解法。

## 受迫弦的模态方程

设 $u_{tt}-c^2u_{xx}=F(x,t)$，两端固定。把未知函数与源项都按固定端模态展开：

$$
u(x,t)=\sum_{n=1}^{\infty}q_n(t)\sin\frac{n\pi x}{L},\qquad
F(x,t)=\sum_{n=1}^{\infty}F_n(t)\sin\frac{n\pi x}{L},
$$

其中 $F_n(t)=\dfrac2L\int_0^LF(x,t)\sin(n\pi x/L)\,dx$。代入方程并利用正交性（每个 $\sin$ 只与同序号的一项配对），得到

$$
q_n''+\omega_n^2q_n=F_n(t),\qquad \omega_n=\frac{cn\pi}{L}.
$$

这里的 $\omega_n^2$ 来自 $-c^2\partial_x^2$ 作用在第 $n$ 个正弦模态上，$F_n(t)$ 来自外力在该模态上的投影。因此只需把一个偏微分方程化为一族独立的常微分方程。若某个 $F_n$ 恒为零且该模态的两个初值都是零，它就不会被激发。

## 杜阿梅尔积分

:::theorem{title="受迫振子的杜阿梅尔公式"}
零初值时 $q_n''+\omega_n^2q_n=F_n(t)$ 的解为

$$
q_n(t)=\int_0^t\frac{\sin\bigl(\omega_n(t-s)\bigr)}{\omega_n}F_n(s)\,\mathrm ds .
$$

若初值不为零，再加上齐次解 $q_n(0)\cos\omega_nt+\dfrac{q_n'(0)}{\omega_n}\sin\omega_nt$。
:::

:::proof{title="验证杜阿梅尔积分满足方程和初值"}
对积分求第一次导数，上端项为 $\sin0=0$，所以 $q_n'=\int_0^t\cos(\omega_n(t-s))F_n(s)\,ds$。再求一次导，上端项为 $\cos0\cdot F_n(t)=F_n(t)$，而被积式求导后给出 $-\omega_n^2q_n$。两项相加得到 $q_n''=F_n(t)-\omega_n^2q_n$。取 $t=0$ 时，原积分和一阶导数的积分区间长度都为零，因此 $q_n(0)=q_n'(0)=0$。
:::

**物理解释。** 核 $\sin(\omega_n(t-s))/\omega_n$ 是单位冲量在时刻 $s$ 作用后的自由响应（冲量响应），杜阿梅尔积分把持续的外力看成无穷多个小冲量的叠加。§12.4 将用冲量定理法系统处理这一思想。

**热方程的情形。** 对 $u_t-\alpha u_{xx}=F$，模态方程是一阶的 $q_n'+\alpha\lambda_nq_n=F_n$，其零初值解为

$$
q_n(t)=\int_0^t\mathrm e^{-\alpha\lambda_n(t-s)}F_n(s)\,\mathrm ds .
$$

核变成指数衰减：越早的源项贡献越小，这与波动方程的"记忆不衰减"形成对比。

## 共振为什么是振幅线性增长

考虑单个模态 $q''+\omega^2q=F_0\cos(\omega t)$，零初值。直接用杜阿梅尔公式积分得

$$
q(t)=\frac{F_0}{2\omega}\,t\sin(\omega t).
$$

也可以试设特解 $q_p=At\sin(\omega t)$。求两次导数后，含 $t\sin$ 的项在 $q_p''+\omega^2q_p$ 中抵消，剩下 $2A\omega\cos(\omega t)$，故 $A=F_0/(2\omega)$，且它恰好满足零初值。共振时线性增长的是**振幅包络**。能量 $E=\tfrac12(q'^2+\omega^2q^2)$ 的主导项为 $F_0^2t^2/8$。

若驱动频率 $\omega\ne\omega_n$，杜阿梅尔积分给出

$$
q(t)=\frac{F_0}{\omega_n^2-\omega^2}\bigl(\cos\omega t-\cos\omega_nt\bigr),
$$

振幅有界，表现为两个频率的拍。对**多个模态**的源，必须先投影判断哪个模态的 $F_n(t)$ 含有频率 $\omega_n$ 的分量，只有那个模态会共振。

:::note{title="有阻尼时共振振幅有限"}
若模态方程带阻尼 $q''+2\gamma q'+\omega_n^2q=F_0\cos\omega t$，取 $\gamma>0$，稳态振幅为 $|F_0|/\sqrt{(\omega_n^2-\omega^2)^2+(2\gamma\omega)^2}$。若 $2\gamma^2<\omega_n^2$，峰值出现在 $\omega=\sqrt{\omega_n^2-2\gamma^2}$，其大小为 $|F_0|/(2\gamma\sqrt{\omega_n^2-\gamma^2})$。若 $2\gamma^2\ge\omega_n^2$，最大响应在 $\omega=0$ 处。
:::

## 一阶输运方程作为对照

在无界直线上，$u_t+cu_x=F(x,t)$ 可以沿特征线 $x(s)=x-c(t-s)$ 积分，因为沿这条线的全导数正是右端：

$$
\frac{\mathrm d}{\mathrm ds}u\bigl(x-c(t-s),s\bigr)
=u_t+c\,u_x=F\bigl(x-c(t-s),s\bigr).
$$

初值为 $f$ 时，

$$
u(x,t)=f(x-ct)+\int_0^tF\bigl(x-c(t-s),s\bigr)\,\mathrm ds .
$$

这里传播的是**沿特征线累积的源项**，没有模态、没有衰减，也没有共振。它属于双曲型方程的解法（§7.4），与抛物型的模态衰减形成鲜明对照。

## 交互实验

把驱动频率比调到 $1$、阻尼调到 $0$，观察响应曲线随时间线性增长；再逐步加大阻尼，比较稳态振幅曲线的峰值如何降低并向低频一侧移动。下图给出稳态振幅随驱动频率的变化，标出当前工作点。注意无阻尼共振时振幅无界，图中按上限截断显示。

::experiment{#forced-mode-response}

## 典型例题

:::example{title="例 1 · 恒力激发单个弦模态"}
若右端为 $F_0X_1(x)$、初值为零，则只有 $q_1$ 非零。在杜阿梅尔积分中对 $\sin(\omega_1(t-s))$ 积分，得

$$
q_1(t)=\frac{F_0}{\omega_1^2}\bigl(1-\cos(\omega_1t)\bigr).
$$

恒力把弦拉向新的平衡位置，随后绕该位置振荡，振幅为 $2F_0/\omega_1^2$。
:::

:::example{title="例 2 · 常热源趋向稳态"}
热方程只受第 $n$ 模态的常源 $F_n$、零初值时，

$$
q_n(t)=\frac{F_n}{\alpha\lambda_n}\bigl(1-\mathrm e^{-\alpha\lambda_nt}\bigr).
$$

$t\to\infty$ 时 $q_n\to F_n/(\alpha\lambda_n)$，正是泊松方程的解（§8.4）：**长时间后的温度分布就是稳态边值问题的解**。
:::

:::example{title="例 3 · 均匀热源在固定端杆上的响应"}
设 $F(x,t)=Q$ 为常数，两端固定。投影得 $F_n=2Q[1-(-1)^n]/(n\pi)$，只有奇数模态受激。于是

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

源项使解随时间均匀增长，而波形保持不变地向右平移。
:::

## 常见错误与小结

- **忘记对源项做投影**。直接把 $F(x,t)$ 当成模态方程的右端是错的，必须先算 $F_n(t)$。
- **把杜阿梅尔核写错**。波动方程的核是 $\sin(\omega_n(t-s))/\omega_n$（带 $1/\omega_n$），热方程的核是 $\mathrm e^{-\alpha\lambda_n(t-s)}$。
- **共振时仍用 $\cos\omega t$ 试特解**。此时左端恒为零，必须改用 $t\sin\omega t$。
- **忽略初值项**。非零初值时，杜阿梅尔积分只给出零初值部分，还要加上齐次解。
- **把输运方程当扩散方程**。输运方程沿特征线积分，没有模态衰减。

非齐次问题的处理流程：**齐次边界 → 源项投影 → 解模态常微分方程（杜阿梅尔积分）→ 叠加齐次解 → 合成**。共振、稳态、衰减等物理特征都体现在模态方程的核上。

## 练习

1. 热方程只受第 $n$ 模态的常源 $F_n$，零初值下写出模态响应。
2. 输运方程 $F=0$，初值 $f=\sin x$，写出解。
3. 受迫模态 $q''+\omega_n^2q=F_0\cos(\omega t)$、$\omega\ne\omega_n$、零初值，写出解并说明最大振幅。
4. 两端固定的弦受均匀外力 $F(x,t)=F_0$，哪些模态被激发？为什么？
5. 模态方程 $q''+\omega_n^2q=F_0\cos(\omega t)$ 中，若 $\omega=\omega_n$ 且初值为零，用杜阿梅尔公式直接积分验证 $q=F_0t\sin(\omega_nt)/(2\omega_n)$。
6. 说明为什么热方程的模态响应"忘记"早期源项，而波动方程不会。

:::solution{title="展开参考解答"}
1. $q_n=F_n(1-\mathrm e^{-\alpha\lambda_n t})/(\alpha\lambda_n)$，其中固定端的 $\lambda_n>0$。
2. $u(x,t)=\sin(x-ct)$。
3. $q=\dfrac{F_0}{\omega_n^2-\omega^2}(\cos\omega t-\cos\omega_nt)$，最大振幅为 $2F_0/\lvert\omega_n^2-\omega^2\rvert$。
4. 均匀力的投影系数 $F_n=2F_0[1-(-1)^n]/(n\pi)$，只有奇数模态非零；偶数模态与常函数正交。
5. $\displaystyle\int_0^t\frac{\sin(\omega_n(t-s))}{\omega_n}F_0\cos(\omega_ns)\,ds=\frac{F_0}{2\omega_n}t\sin(\omega_nt)$，与试设特解的结果一致。
6. 热方程的核 $\mathrm e^{-\alpha\lambda_n(t-s)}$ 随 $t-s$ 指数衰减，早期源项的贡献被压低；波动方程的核 $\sin(\omega_n(t-s))/\omega_n$ 幅度不随时间衰减，早期冲量的影响一直保留。
:::

## 参考资料

- [MIT OCW · PDEs and Separation of Variables](https://ocw.mit.edu/courses/es-1803-differential-equations-spring-2024/mites_1803_s24_topic25.pdf)，用于核对非齐次问题的模态方程与杜阿梅尔积分。
- [高等教育出版社 · 《数学物理方法》（第五版）目录](https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=61704c84938b7cc2960edca7)，用于核对 §8.2 的内容组织与术语。
