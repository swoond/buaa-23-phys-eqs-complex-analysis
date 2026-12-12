import { describe, expect, it } from 'vitest'
import { differenceQuotient } from '../../src/experiments/complex-derivative'
import { circleIntegral, integrateLinearPath } from '../../src/experiments/complex-integrals'
import { exponentialPartial } from '../../src/experiments/taylor-series'
import { gaussianPulse, poleResponse, pulseSpectrum, squareWavePartial } from '../../src/experiments/transforms'
import { sample, trapezoid } from '../../src/engines/math/sampling'
import { eigenvalue, heatMode, modeShape, waveMode } from '../../src/experiments/normal-modes'
import { besselJ, legendre, positiveBesselZeros } from '../../src/experiments/special-functions'
import {
  boundaryResiduals, eigenPair, interiorNodes, robinCharacteristic, robinWavenumbers, solveSteady,
} from '../../src/experiments/boundary-problems'
import { characteristicSlopes, classify } from '../../src/experiments/characteristics'
import { extendedPulse, halfLineSolution } from '../../src/experiments/wave-reflection'
import {
  basisEigenvalue, basisShape, drivenMode, laplaceTop, liftingModal, liftingRemainder,
  liftingSource, liftingSolution, liftingTerm, poissonConstant, poissonRectangle, rectangleSolution, steadyAmplitude,
  truncationError,
} from '../../src/experiments/separation'

describe('复分析与变换实验', () => {
  it('平方的差商距极限为步长，共轭的实虚方向相反', () => {
    const square = differenceQuotient('square', 0.05, Math.PI / 3)
    expect(Math.hypot(square.x - 2, square.y - 2)).toBeCloseTo(0.05, 14)
    expect(differenceQuotient('conjugate', 0.05, 0).x).toBe(1)
    expect(differenceQuotient('conjugate', 0.05, Math.PI / 2).x).toBe(-1)
  })
  it('线性复积分保留路径差异，并识别落在围道上的极点', () => {
    const a = { x: 0, y: 0 }
    const b = { x: 1, y: 1 }
    expect(integrateLinearPath([a, b], false)).toEqual({ x: 0, y: 1 })
    expect(integrateLinearPath([a, b], true)).toEqual({ x: 1, y: 0 })
    expect(integrateLinearPath([a, { x: 1, y: 0 }, b], true)).toEqual({ x: 1, y: 1 })
    expect(circleIntegral(2, 0.5, -1)).toBe(-2 * Math.PI)
    expect(circleIntegral(1, 1, 1)).toBeNull()
    expect(circleIntegral(1, 2, 1)).toBe(0)
  })
  it('按解析系数与标准变换对检查采样结果', () => {
    expect(exponentialPartial(2, 3)).toBeCloseTo(1 + 2 + 2 + 4 / 3, 14)
    expect(squareWavePartial(Math.PI / 2, 2)).toBeCloseTo(8 / (3 * Math.PI), 14)
    expect(pulseSpectrum(2, 0)).toBe(2)
    expect(pulseSpectrum(2, Math.PI)).toBeCloseTo(0, 14)
    expect(poleResponse(0.5, 2, Math.PI / 4)).toBeCloseTo(Math.exp(-Math.PI / 8) / 2, 14)
  })
  it('高斯面积为一，与余弦的配对符合已知高斯变换', () => {
    for (const sigma of [0.1, 0.5, 1.2]) {
      expect(trapezoid(sample(-8, 8, 1600, x => gaussianPulse(sigma, x)))).toBeCloseTo(1, 8)
      expect(trapezoid(sample(-8, 8, 1600, x => gaussianPulse(sigma, x) * Math.cos(x))))
        .toBeCloseTo(Math.exp(-(sigma ** 2) / 2), 8)
    }
  })
})

describe('常见本征模态和特殊函数', () => {
  it('固定端弦满足端点、初值和模态反相', () => {
    expect(Math.abs(waveMode(3, 2, 1, 0.9, 0))).toBe(0)
    expect(Math.abs(waveMode(3, 2, 1, 0.9, 2))).toBe(0)
    expect(waveMode(1, 2, 1, 0, 1)).toBe(1)
    expect(waveMode(1, 2, 1, 2, 1)).toBe(-1)
  })
  it('验证热模态衰减以及固定端本征值与正交', () => {
    const length = 3.6
    expect(heatMode(1, 1, 0.4, 0.5, 0.5)).toBeCloseTo(Math.exp(-0.2 * Math.PI ** 2), 14)
    expect(eigenvalue(2, length)).toBeCloseTo(3.0461741979, 9)
    expect(trapezoid(sample(0, length, 480, x => modeShape(2, length, x) * modeShape(3, length, x)))).toBeCloseTo(0, 13)
    expect(trapezoid(sample(0, length, 480, x => modeShape(2, length, x) ** 2))).toBeCloseTo(1.8, 13)
  })
  it('验证勒让德低阶公式、端点及内积', () => {
    const x = 0.37
    expect(legendre(3, x)).toBeCloseTo((5 * x ** 3 - 3 * x) / 2, 14)
    expect(legendre(8, 1)).toBe(1)
    expect(legendre(7, -1)).toBe(-1)
    expect(trapezoid(sample(-1, 1, 4096, x => legendre(3, x) * legendre(4, x)))).toBeCloseTo(0, 13)
    expect(trapezoid(sample(-1, 1, 4096, x => legendre(3, x) ** 2))).toBeCloseTo(2 / 7, 5)
  })
  it('验证贝塞尔参考值、递推与第一正零点', () => {
    expect(besselJ(0, 0)).toBe(1)
    expect(besselJ(4, 0)).toBe(0)
    expect(besselJ(0, 1)).toBeCloseTo(0.7651976865579666, 13)
    expect(besselJ(1, 5) + besselJ(3, 5)).toBeCloseTo(4 * besselJ(2, 5) / 5, 13)
    for (const [n, reference] of [[0, 2.4048255577], [1, 3.8317059702], [4, 7.5883424345]]) {
      expect(positiveBesselZeros(n, 16)[0]).toBeCloseTo(reference, 9)
    }
  })
})

describe('第 7 章定解问题实验', () => {
  it('稳态热传导按三类边界条件解出 A + Bx 并满足端点条件', () => {
    const length = 2
    const k = 1.5
    const both = solveSteady({ kind: 'dirichlet', value: 1, h: 1 }, { kind: 'dirichlet', value: 4, h: 1 }, length, k)
    expect(both.A).toBeCloseTo(1, 12)
    expect(both.B).toBeCloseTo(1.5, 12)
    expect(both.unique).toBe(true)

    // 左端第一类 u(0)=1，右端第二类给定外法向热流 q：u'(L) = -q/k。
    const mixed = solveSteady({ kind: 'dirichlet', value: 1, h: 1 }, { kind: 'neumann', value: 0.75, h: 1 }, length, k)
    expect(mixed.B).toBeCloseTo(-0.5, 12)
    expect(-k * mixed.B).toBeCloseTo(0.75, 12)

    // 右端第三类：-k u'(L) = h(u(L) - T∞)。
    const robin = solveSteady({ kind: 'dirichlet', value: 2, h: 1 }, { kind: 'robin', value: 0.5, h: 2 }, length, k)
    expect(-k * robin.B).toBeCloseTo(2 * (robin.A + robin.B * length - 0.5), 12)
    expect(robin.determinant).not.toBe(0)
  })

  it('纯第二类边界的稳态问题给出可解条件与不唯一性', () => {
    const balanced = solveSteady({ kind: 'neumann', value: 0.5, h: 1 }, { kind: 'neumann', value: -0.5, h: 1 }, 2, 1)
    expect(balanced.unique).toBe(false)
    expect(balanced.B).toBeCloseTo(0.5, 12)
    expect(() => solveSteady({ kind: 'neumann', value: 0.5, h: 1 }, { kind: 'neumann', value: 0.25, h: 1 }, 2, 1))
      .toThrow(/热流不平衡/)
  })

  it('三类边界条件的本征函数满足各自的端点条件', () => {
    const length = 2
    for (const kind of ['dirichlet', 'neumann', 'robin'] as const) {
      for (const n of [1, 2, 3]) {
        const problem = { kind, length, h: 1 }
        const pair = eigenPair(problem, n)
        const [left, right] = boundaryResiduals(problem, pair)
        expect(Math.abs(left)).toBeLessThan(1e-6)
        expect(Math.abs(right)).toBeLessThan(1e-6)
      }
    }
    expect(eigenPair({ kind: 'dirichlet', length, h: 1 }, 2).k).toBeCloseTo(Math.PI, 12)
    expect(eigenPair({ kind: 'neumann', length, h: 1 }, 2).k).toBeCloseTo(Math.PI, 12)
  })

  it('内部节点计入恰好采到的零点，排除端点，并区分固定端和自由端', () => {
    expect(interiorNodes(x => x * (x - 1) * (x - 2), 2)).toEqual([1])
    for (const kind of ['dirichlet', 'neumann', 'robin'] as const) {
      for (let n = 1; n <= 6; n++) {
        const { shape } = eigenPair({ kind, length: 2, h: 1 }, n)
        const nodes = interiorNodes(shape, 2)
        expect(nodes).toHaveLength(kind === 'neumann' ? n : n - 1)
        for (const x of nodes) expect(shape(x)).toBeCloseTo(0, 6)
      }
    }
  })

  it('第三类本征波数满足特征方程并落在 ((n−1)π/L, nπ/L) 内', () => {
    const length = 2
    const h = 1.25
    const wavenumbers = robinWavenumbers(length, h, 6)
    wavenumbers.forEach((k, index) => {
      expect(Math.abs(robinCharacteristic(k, length, h))).toBeLessThan(1e-9)
      expect(k).toBeGreaterThan(index * Math.PI / length)
      expect(k).toBeLessThan((index + 1) * Math.PI / length)
    })
    // 弹性系数越大，波数越接近固定端的 nπ/L。
    const soft = robinWavenumbers(length, 0.25, 1)[0]
    const stiff = robinWavenumbers(length, 4, 1)[0]
    expect(soft).toBeLessThan(stiff)
    expect(stiff).toBeLessThan(Math.PI / length)
  })

  it('判别式与特征斜率符合三类标准方程', () => {
    expect(classify(-1, 0, 1).type).toBe('hyperbolic')
    expect(classify(-1, 0, 0).type).toBe('parabolic')
    expect(classify(1, 0, 1).type).toBe('elliptic')
    expect(classify(1, 2, 1).discriminant).toBeCloseTo(3, 12)
    expect(characteristicSlopes(1, 2, 1).map(slope => slope)).toEqual([2 + Math.sqrt(3), 2 - Math.sqrt(3)])
    expect(characteristicSlopes(-1, 0, 1)).toEqual([-1, 1])
    expect(characteristicSlopes(1, 0, 1)).toEqual([])
    expect(characteristicSlopes(-1, 0, 0)).toEqual([-0])
  })

  it('奇延拓给出固定端反射，偶延拓给出自由端反射', () => {
    const center = 1.5
    const width = 0.4
    const speed = 1
    for (const time of [0, 0.5, 1.5, 2.5]) {
      expect(Math.abs(halfLineSolution('odd', center, width, speed, time, 0))).toBeLessThan(1e-12)
      const slope = (halfLineSolution('even', center, width, speed, time, 1e-5)
        - halfLineSolution('even', center, width, speed, time, -1e-5)) / 2e-5
      expect(Math.abs(slope)).toBeLessThan(1e-6)
    }
    expect(extendedPulse('odd', center, width, -0.7)).toBeCloseTo(-extendedPulse('odd', center, width, 0.7), 12)
    expect(extendedPulse('even', center, width, -0.7)).toBeCloseTo(extendedPulse('even', center, width, 0.7), 12)
    // 反射完成后（ct > x₀），固定端反射脉冲反相：x = ct − x₀ 处的位移为负。
    expect(halfLineSolution('odd', center, width, speed, 2.5, 1)).toBeLessThan(0)
    expect(halfLineSolution('even', center, width, speed, 2.5, 1)).toBeGreaterThan(0)
  })
})

describe('第 8 章分离变数法实验', () => {
  it('受迫模态满足零初值与模态方程，共振时振幅线性增长', () => {
    const residual = (time: number, omega: number, gamma: number) => {
      const h = 1e-4
      const q = (s: number) => drivenMode(s, omega, gamma)
      const second = (q(time + h) - 2 * q(time) + q(time - h)) / h ** 2
      const first = (q(time + h) - q(time - h)) / (2 * h)
      return second + 2 * gamma * first + q(time) - Math.cos(omega * time)
    }
    for (const [omega, gamma] of [[1, 0], [1.5, 0], [1, 0.3], [0.6, 0.8]] as const) {
      expect(drivenMode(0, omega, gamma)).toBeCloseTo(0, 12)
      expect((drivenMode(1e-4, omega, gamma) - drivenMode(-1e-4, omega, gamma)) / 2e-4).toBeCloseTo(0, 6)
      expect(Math.abs(residual(3.7, omega, gamma))).toBeLessThan(1e-5)
    }
    expect(drivenMode(10, 1, 0)).toBeCloseTo(5 * Math.sin(10), 12)
    expect(steadyAmplitude(1, 0)).toBe(Number.POSITIVE_INFINITY)
    expect(steadyAmplitude(1, 0.3)).toBeCloseTo(1 / (2 * 0.3), 12)
  })

  it('边界提升保持端点值，剩余部分满足带源方程', () => {
    const problem = { length: 2, alpha: 0.2, a0: 1, a1: 0.5, b0: -0.5, b1: 0.25, amplitude: 0.5 }
    const terms = 20
    for (const time of [0, 0.7, 2.5]) {
      expect(liftingSolution(problem, terms, 0, time)).toBeCloseTo(problem.a0 + problem.a1 * time, 12)
      expect(liftingSolution(problem, terms, problem.length, time)).toBeCloseTo(problem.b0 + problem.b1 * time, 12)
    }
    // 源项投影与直接数值积分一致。
    for (const n of [1, 2, 3]) {
      const integrand = sample(0, problem.length, 4000, x =>
        ((1 - x / problem.length) * problem.a1 + (x / problem.length) * problem.b1) * Math.sin(n * Math.PI * x / problem.length))
      expect(trapezoid(integrand) * 2 / problem.length).toBeCloseTo(liftingSource(problem, n), 6)
    }
    // 剩余部分满足 v_t − αv_xx = −b_t。源项在端点不为零，其正弦级数只在内点逐点收敛，
    // 因此与截断后的源项级数比较。
    const x = problem.length / 3
    const time = 0.7
    const h = 1e-4
    const v = (s: number, t: number) => liftingRemainder(problem, terms, s, t)
    const derivativeT = (v(x, time + h) - v(x, time - h)) / (2 * h)
    const secondX = (v(x + h, time) - 2 * v(x, time) + v(x - h, time)) / h ** 2
    let truncatedSource = 0
    for (let n = 1; n <= terms; n++) truncatedSource -= liftingSource(problem, n) * Math.sin(n * Math.PI * x / problem.length)
    expect(derivativeT - problem.alpha * secondX).toBeCloseTo(truncatedSource, 4)
    // 边值恒定时源项消失，只剩第一模态衰减。
    const steady = { ...problem, a1: 0, b1: 0 }
    expect(liftingSource(steady, 1)).toBe(0)
    expect(liftingModal(steady, 1, 0)).toBeCloseTo(problem.amplitude, 12)
    expect(liftingModal(steady, 2, 1)).toBe(0)
    expect(liftingTerm(steady, 1, 3)).toBeCloseTo(0.25, 12)
  })

  it('矩形级数解满足边界条件、调和性与截断收敛', () => {
    const a = 2
    const b = 1.5
    // 泊松解：单项时等于 16/(π²λ₁₁)·sin·sin。
    const lambda11 = (Math.PI / a) ** 2 + (Math.PI / b) ** 2
    expect(poissonConstant(a, b, 0.5, 0.25, 1)).toBeCloseTo(16 / (Math.PI ** 2 * lambda11) * Math.sin(Math.PI * 0.5 / a) * Math.sin(Math.PI * 0.25 / b), 12)
    // 泊松解在边界上为零。
    expect(poissonConstant(a, b, 0, 0.4, 3)).toBeCloseTo(0, 12)
    expect(poissonConstant(a, b, 0.6, b, 3)).toBeCloseTo(0, 12)
    // 拉普拉斯解：每一项都是调和函数，上边界在内部趋近于 1。
    const x = 0.9
    const y = 0.6
    const h = 1e-4
    const u = (s: number, t: number) => laplaceTop(a, b, s, t, 6)
    const laplacian = (u(x + h, y) - 2 * u(x, y) + u(x - h, y)) / h ** 2 + (u(x, y + h) - 2 * u(x, y) + u(x, y - h)) / h ** 2
    expect(Math.abs(laplacian)).toBeLessThan(1e-4)
    expect(laplaceTop(a, b, a / 2, b, 40)).toBeCloseTo(1, 1)
    expect(laplaceTop(a, b, 0, 0.5, 5)).toBe(0)
    // 截断误差随项数下降。
    expect(truncationError('poisson', 1, 1, 12, 40)).toBeLessThan(truncationError('poisson', 1, 1, 1, 40))
    expect(truncationError('laplace', 1, 1, 12, 40)).toBeLessThan(truncationError('laplace', 1, 1, 1, 40))
    expect(rectangleSolution('poisson', a, b, 0.5, 0.5, 4)).toBe(poissonConstant(a, b, 0.5, 0.5, 4))
  })

  it('矩形实验在截断上限仍给出有限读数，并按展开方向统计模态', () => {
    for (const problem of ['poisson', 'laplace'] as const) {
      const result = poissonRectangle.compute({ problem, width: 1, height: 3, terms: 20, slice: 0.95 })
      const readings = Object.fromEntries(result.readings.map(({ label, value }) => [label, value]))
      expect(readings['非零模态个数']).toBe(problem === 'poisson' ? '400' : '20')
      expect(Number(readings['当前网格最大误差'])).toBeCloseTo(truncationError(problem, 1, 3, 20, 40), 6)
      expect(result.panels[1].curves[0].points).toHaveLength(20)
    }
    // 矩形再高，顶边中点的同阶部分和也不变。
    expect(laplaceTop(1, 3, 0.5, 3, 40)).toBeCloseTo(laplaceTop(1, 1, 0.5, 1, 40), 12)
  })

  it('两类基底的本征函数满足端点条件与本征方程', () => {
    const length = 2
    for (const basis of ['dirichlet', 'neumann'] as const) {
      for (const n of [1, 2, 3]) {
        const lambda = basisEigenvalue(n, length)
        const x = 0.7
        const h = 1e-4
        const X = (s: number) => basisShape(basis, n, length, s)
        const second = (X(x + h) - 2 * X(x) + X(x - h)) / h ** 2
        expect(second).toBeCloseTo(-lambda * X(x), 4)
      }
      expect(basisShape(basis, 2, length, 0)).toBe(basis === 'dirichlet' ? 0 : 1)
      expect(basisShape(basis, 2, length, length)).toBe(basis === 'dirichlet' ? 0 : 1)
    }
    expect(basisEigenvalue(3, length)).toBeCloseTo((3 * Math.PI / 2) ** 2, 12)
  })
})
