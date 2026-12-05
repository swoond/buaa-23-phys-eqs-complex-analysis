## 围道积分为什么只留下一个系数

在以 $a$ 为心的小圆上，代入 $z-a=r\mathrm e^{\mathrm it}$。于是 $(z-a)^n\,dz=\mathrm i r^{n+1}\mathrm e^{\mathrm i(n+1)t}\,dt$，积分一整圈时，只有 $n=-1$ 的常相位项留下 $2\pi\mathrm i$。

**前置知识**：洛朗展开、柯西积分定理与复合闭路定理、简单极点的极限。

学完本节，你可以用三种方式计算留数，使用留数定理计算闭路积分，并处理绕数不为 $1$ 的围道。

:::definition{title="留数"}
设 $a$ 是 $f$ 的孤立奇点。以 $a$ 为中心的洛朗展开中 $(z-a)^{-1}$ 的系数称为 $\operatorname{Res}(f,a)$。孤立奇点的留数可以为零。
:::

:::theorem{title="留数定理"}
设 $\Gamma$ 是正向简单闭曲线，$f$ 在其上及内部除有限个孤立奇点 $a_k$ 外解析，且奇点均不在曲线上。则
$$
\oint_\Gamma f(z)\,dz=2\pi\mathrm i\sum_k\operatorname{Res}(f,a_k).
$$
:::

## 绕数与推广形式

对不经过 $a$ 的闭曲线 $\Gamma$，定义**绕数**

$$
n(\Gamma,a)=\frac1{2\pi\mathrm i}\oint_\Gamma\frac{dz}{z-a}.
$$

它是一个整数，表示曲线绕 $a$ 的圈数与方向：逆时针一圈为 $1$，顺时针一圈为 $-1$，不绕为 $0$。留数定理的推广形式是

$$
\oint_\Gamma f(z)\,dz=2\pi\mathrm i\sum_k n(\Gamma,a_k)\operatorname{Res}(f,a_k).
$$

对正向简单闭曲线，内部点的绕数为 $1$、外部为 $0$，就回到通常的留数定理。推广形式在处理自交围道、钥匙孔围道（§4.2 的实轴极点）时非常方便。

## 无穷远点的留数

很多问题中有限奇点很多，逐个计算留数很麻烦，此时可以改看无穷远处。

:::definition{title="无穷远点的留数"}
设 $f$ 在圆环域 $R<|z|<\infty$ 内解析，$C$ 为该环域内绕原点的一条正向简单闭曲线。定义
$$
\operatorname{Res}(f,\infty)=-\frac1{2\pi\mathrm i}\oint_C f(z)\,dz .
$$
若 $f$ 在无穷远附近的洛朗展开为 $f(z)=\sum_{n=-\infty}^{\infty}c_nz^n$，则
$$
\operatorname{Res}(f,\infty)=-c_{-1}.
$$
:::

符号与有限点相反，因为绕无穷远"正向"一周等价于在有限平面上顺时针绕一周。

:::theorem{title="留数总和为零"}
若 $f$ 在扩充复平面上只有有限个孤立奇点 $z_1,\ldots,z_n$ 与无穷远点，则
$$
\sum_{k=1}^{n}\operatorname{Res}(f,z_k)+\operatorname{Res}(f,\infty)=0.
$$
:::

证明思路：取充分大的正向圆周 $C$ 包围全部有限奇点，则 $\oint_C f\,dz=2\pi\mathrm i\sum_k\operatorname{Res}(f,z_k)$，而由定义 $\operatorname{Res}(f,\infty)=-\frac1{2\pi\mathrm i}\oint_C f\,dz$，两式相加即得结论。

实际计算时常用代换公式

$$
\operatorname{Res}(f,\infty)=-\operatorname{Res}\left(\frac1{z^2}f\!\left(\frac1z\right),\,0\right).
$$

当有限奇点较多时，先看 $\frac1{z^2}f(1/z)$ 在原点是否解析，往往能一步得出答案。

## 怎样算留数

围绕每个奇点挖去一个小圆盘，柯西定理使外边界积分等于正向小圆积分之和。上面的幂次积分说明，小圆积分只由留数决定。常用公式有三条。

**简单极点。** 若 $a$ 是简单极点，则

$$
\operatorname{Res}(f,a)=\lim_{z\to a}(z-a)f(z).
$$

**商的形式。** 若 $f=p/q$，$q(a)=0$ 且 $q'(a)\ne0$，则

$$
\operatorname{Res}(f,a)=\frac{p(a)}{q'(a)}.
$$

**$m$ 阶极点。** 若 $a$ 是 $m$ 阶极点，令 $g(z)=(z-a)^m f(z)$，它在 $a$ 解析，则

$$
\operatorname{Res}(f,a)=\frac{g^{(m-1)}(a)}{(m-1)!}.
$$

第三条说明：高阶极点必须取 $g$ 的第 $m-1$ 阶导数，而不是只算 $g(a)$。

## m 阶极点的两种算法

高阶极点的留数有两种常用做法，遇到不同类型的题目时各有优势。

**方法一：导数公式（极限形式）。** 若 $a$ 是 $f$ 的 $m$ 阶极点，则

$$
\operatorname{Res}(f,a)
=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{\,m-1}}{dz^{\,m-1}}\Bigl[(z-a)^m f(z)\Bigr].
$$

由于 $g(z)=(z-a)^mf(z)$ 在 $a$ 解析、导数连续，这个极限就是 $g^{(m-1)}(a)$，所以它与上一节的 $g^{(m-1)}(a)/(m-1)!$ 是同一个公式的两种写法。写成极限形式的好处是可以直接代入求导结果，不必先判断 $g$ 的表达式在 $a$ 是否有定义。

**方法二：泰勒（洛朗）展开取系数。** 把 $g(z)=(z-a)^mf(z)$ 在 $a$ 展成泰勒级数

$$
g(z)=\sum_{k=0}^{\infty}b_k(z-a)^k,
\qquad
f(z)=\sum_{k=0}^{\infty}b_k(z-a)^{k-m},
$$

则 $\operatorname{Res}(f,a)=b_{m-1}$。等价地，直接对 $f$ 作洛朗展开取 $c_{-1}$。当分子是 $\mathrm e^z$、$\sin z$、$\cos z$ 这类已知展开的函数，或分母可以因式分解时，展开法通常比求 $m-1$ 次导数更快。

**分母为乘积时的变形。** 若

$$
f(z)=\frac{P(z)}{(z-a)^m Q(z)},\qquad Q(a)\ne0,
$$

则取 $g=P/Q$，再用上面两种方法之一求 $g$ 的 $(z-a)^{m-1}$ 系数。$Q(a)\ne0$ 保证 $g$ 在 $a$ 解析，可以直接求导，也可以把 $1/Q$ 展成泰勒级数与 $P$ 相乘。

:::example{title="例 · 两种算法得到同一结果"}
求 $\operatorname{Res}\bigl(\sin z/z^4,\,0\bigr)$。先判断阶数：$\sin z=z-z^3/3!+\cdots$，故 $f=z^{-3}-\tfrac1{3!}z^{-1}+\cdots$，原点是三阶极点。

方法一：$g(z)=z^3f(z)=\sin z/z=1-\tfrac16z^2+\cdots$，所以
$$
\operatorname{Res}(f,0)=\frac{g''(0)}{2!}=-\frac16.
$$

方法二：直接用 $\sin z$ 的展开除以 $z^4$，$z^{-1}$ 的系数为 $-1/3!=-1/6$。两种方法一致，而展开法只需一次除法。
:::

## 交互实验

圆心固定在原点，被积函数为 $1/(z-a)$。把 $a$ 从圆内调到圆外，记录积分如何从 $2\pi\mathrm i$ 变成 $0$。正好落在圆上时，普通围道积分未定义。切换顺时针，核对符号反转。

::experiment{#residue-contour}

## 二阶极点的留数需要哪一项

求 $\operatorname{Res}(\exp(z)/(z-2)^2,2)$。将分子写成 $\mathrm e^2[1+(z-2)+\frac12(z-2)^2+\cdots]$。除以 $(z-2)^2$ 后，首项是二阶主部，留数来自下一项，所以为 $\mathrm e^2$。直接算 $(z-2)^2f(z)$ 的极限虽然在这个例子恰好同值，一般只会给出二阶主部系数。

例如把分子改为 $z+3$，展开是 $5+(z-2)$，二阶主部系数是 $5$，留数为 $1$。一般 $m$ 阶极点先构造解析函数 $g=(z-a)^mf$，取 $g^{(m-1)}(a)/(m-1)!$。

## 典型例题

:::example{title="例 1 · 对称极点的留数可以抵消"}
$f(z)=1/(z^2-1)$ 在 $1,-1$ 的留数分别是 $1/2,-1/2$。沿 $|z|=2$ 正向积分，两者抵消，结果是 $0$。围道内有奇点仍可能算得零。
:::

:::example{title="例 2 · 二阶极点与导数公式"}
求 $\operatorname{Res}\bigl(1/(z^2+1)^2,\mathrm i\bigr)$，并计算 $\oint_{|z|=2}\dfrac{dz}{(z^2+1)^2}$。在 $z=\mathrm i$ 处是二阶极点，取 $g(z)=(z-\mathrm i)^2f(z)=1/(z+\mathrm i)^2$，则
$$
\operatorname{Res}(f,\mathrm i)=g'(\mathrm i)=-\frac{2}{(2\mathrm i)^3}=-\frac{\mathrm i}{4}.
$$
同理 $\operatorname{Res}(f,-\mathrm i)=\mathrm i/4$。两个留数之和为零，故积分为 $0$。这个例子说明：只算 $g(\mathrm i)$ 会得到二阶主部系数，而不是留数。
:::

:::example{title="例 3 · 用留数定理计算闭路积分"}
求 $\oint_{|z|=2}\dfrac{\mathrm e^z}{z^2-1}\,dz$。奇点为 $\pm1$，都在圆内。用商的形式，
$$
\operatorname{Res}\left(\frac{\mathrm e^z}{z^2-1},1\right)=\frac{\mathrm e}{2},\qquad
\operatorname{Res}\left(\frac{\mathrm e^z}{z^2-1},-1\right)=-\frac{\mathrm e^{-1}}{2}.
$$
故积分为 $2\pi\mathrm i\cdot(\mathrm e-\mathrm e^{-1})/2=2\pi\mathrm i\sinh 1$。
:::

:::example{title="例 4 · 用无穷远留数简化计算"}
求 $\oint_{|z|=2}\dfrac{z}{z^4-1}\,dz$。四个极点 $\pm1,\pm\mathrm i$ 都在圆内，直接计算留数可得
$$
\operatorname{Res}\left(\frac{z}{z^4-1},z_k\right)=\frac{z_k}{4z_k^3}=\frac1{4z_k^2},
$$
四个留数为 $1/4,1/4,-1/4,-1/4$，和为零。更快的做法是看无穷远：
$$
\frac1{z^2}f\!\left(\frac1z\right)=\frac1{z^2}\cdot\frac{1/z}{1/z^4-1}=\frac{z}{1-z^4},
$$
它在原点解析，留数为零，故 $\operatorname{Res}(f,\infty)=0$，原积分为 $-2\pi\mathrm i\operatorname{Res}(f,\infty)=0$。两种做法结论一致。
:::

:::example{title="例 5 · 高阶极点的一般结果"}
求 $\operatorname{Res}\bigl(\mathrm e^z/z^n,\,0\bigr)$，其中 $n\ge1$。原点是 $n$ 阶极点。由 $m$ 阶极点公式，
$$
\operatorname{Res}\left(\frac{\mathrm e^z}{z^n},0\right)
=\frac1{(n-1)!}\left.\frac{d^{\,n-1}}{dz^{\,n-1}}\mathrm e^z\right|_{z=0}
=\frac1{(n-1)!}.
$$
这与 $\mathrm e^z=\sum z^k/k!$ 中 $z^{n-1}$ 的系数 $1/(n-1)!$ 完全一致，说明洛朗系数与导数公式是同一件事的两种写法。
:::

:::example{title="例 6 · 混合阶极点的闭路积分"}
求 $\oint_{|z|=2}\dfrac{\mathrm e^z}{z(z-1)^2}\,dz$。$z=0$ 是一阶极点，$z=1$ 是二阶极点。
$$
\operatorname{Res}(f,0)=\lim_{z\to0}z\frac{\mathrm e^z}{z(z-1)^2}=1,
$$
而
$$
\operatorname{Res}(f,1)=\left.\frac{d}{dz}\frac{\mathrm e^z}{z}\right|_{z=1}
=\left.\frac{\mathrm e^z(z-1)}{z^2}\right|_{z=1}=0.
$$
故积分为 $2\pi\mathrm i$。二阶极点的留数恰好为零并不奇怪：它只说明 $(z-1)^{-1}$ 项的系数为零。
:::

## 小结与练习

先用洛朗展开或极点公式求留数，再按绕数求和。遇到高阶极点要取导数；遇到多个奇点要逐个列出，不要漏掉落在围道上的奇点（此时定理条件失效）。

1. 求 $f(z)=\exp z/z^2$ 在原点的留数。
2. 求 $\oint_{|z|=1/2}(z^2-1)^{-1}\,dz$。
3. 求 $\operatorname{Res}\bigl(1/(z^2+1)^2,\mathrm i\bigr)$ 与 $\oint_{|z|=2}dz/(z^2+1)^2$。
4. 求 $\oint_{|z|=2}\dfrac{\mathrm e^z}{z^2-1}\,dz$。
5. 求 $\operatorname{Res}\bigl(\mathrm e^z/z^3,\,0\bigr)$。
6. 用无穷远点的留数计算 $\oint_{|z|=2}\dfrac{z}{z^4-1}\,dz$。

:::solution{title="展开参考解答"}
1. $z^{-2}\exp z=z^{-2}+z^{-1}+\cdots$，留数为 $1$。
2. 两个极点都在圆外，被积函数在闭圆盘附近解析，积分为 $0$。
3. 留数为 $-\mathrm i/4$；另一极点留数为 $\mathrm i/4$，故积分为 $0$。
4. 留数之和为 $(\mathrm e-\mathrm e^{-1})/2=\sinh1$，积分为 $2\pi\mathrm i\sinh1$。
5. 由 $\operatorname{Res}(\mathrm e^z/z^n,0)=1/(n-1)!$，取 $n=3$ 得 $1/2$。
6. $\dfrac1{z^2}f(1/z)=\dfrac{z}{1-z^4}$ 在原点解析，故 $\operatorname{Res}(f,\infty)=0$，积分为 $-2\pi\mathrm i\operatorname{Res}(f,\infty)=0$。
:::

## 参考资料

- [NIST DLMF §1.10(iv) · Residues](https://dlmf.nist.gov/1.10.iv)，用于核对留数定义、极点公式与留数定理。
