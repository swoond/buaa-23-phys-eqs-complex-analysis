import type { CurveOutput, ExperimentDefinition, Point } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'

const between = (value: number | string, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max

/**
 * §8.2 受迫模态。把非齐次方程按本征函数投影后，每个模态满足一个受迫振子方程。
 * 这里用无量纲形式 q'' + 2γq' + q = cos(ωt)，q(0)=q'(0)=0，固有频率归一化为 1。
 */
export function drivenMode(time: number, omega: number, gamma: number): number {
  if (gamma === 0) {
    // 无阻尼：ω ≠ 1 时为两个余弦之差；ω = 1 时出现共振项 t·sin t。
    if (Math.abs(omega - 1) < 1e-9) return 0.5 * time * Math.sin(time)
    return (Math.cos(omega * time) - Math.cos(time)) / (1 - omega * omega)
  }
  const denominator = (1 - omega * omega) ** 2 + (2 * gamma * omega) ** 2
  const cosine = (1 - omega * omega) / denominator
  const sine = (2 * gamma * omega) / denominator
  const damped = Math.sqrt(1 - gamma * gamma)
  const homogeneousCosine = -cosine
  const homogeneousSine = (-gamma * cosine - omega * sine) / damped
  return cosine * Math.cos(omega * time) + sine * Math.sin(omega * time)
    + Math.exp(-gamma * time) * (homogeneousCosine * Math.cos(damped * time) + homogeneousSine * Math.sin(damped * time))
}

export function steadyAmplitude(omega: number, gamma: number): number {
  const denominator = (1 - omega * omega) ** 2 + (2 * gamma * omega) ** 2
  return denominator === 0 ? Number.POSITIVE_INFINITY : 1 / Math.sqrt(denominator)
}

export const forcedModeResponse = {
  id: 'forced-mode-response', title: '受迫模态与共振',
  description: '观察单个模态在周期驱动下的响应：无阻尼共振时振幅随时间线性增长，有阻尼时振幅有界。',
  observation: '把驱动频率比调到 1 并把阻尼调到 0，观察振幅随时间增长；再逐步加大阻尼，比较稳态振幅。', offline: true,
  parameters: [
    { kind: 'number', id: 'omega', label: '驱动频率比 ω/ωₙ', initial: 1, min: 0.25, max: 2, step: 0.05 },
    { kind: 'number', id: 'gamma', label: '阻尼系数 γ', initial: 0, min: 0, max: 0.9, step: 0.05 },
  ],
  compute({ omega, gamma }): CurveOutput {
    if (!between(omega, 0.25, 2) || !between(gamma, 0, 0.9)) {
      throw new RangeError('请在给定范围内设置驱动频率比和阻尼系数。')
    }
    const span = 20
    const cap = 12
    const amplitude = steadyAmplitude(omega, gamma)
    const resonance = gamma === 0 && Math.abs(omega - 1) < 1e-9
    return {
      kind: 'curves',
      panels: [
        { title: '零初值模态响应 q(t)', xLabel: '时间 t', yLabel: '模态幅值 q', curves: [
          { name: 'q(t)', points: sample(0, span, 400, t => drivenMode(t, omega, gamma)) },
        ] },
        { title: '稳态振幅随驱动频率的变化', xLabel: '驱动频率比 ω/ωₙ', yLabel: '稳态振幅', yRange: [0, cap], curves: [
          { name: '稳态振幅', points: sample(0.25, 2, 350, w => Math.min(steadyAmplitude(w, gamma), cap)) },
          { name: '当前驱动频率', points: [{ x: omega, y: Math.min(amplitude, cap) }], style: 'markers' },
        ] },
      ],
      readings: [
        { label: '驱动频率比 ω/ωₙ', value: decimal(omega) },
        { label: '阻尼系数 γ', value: decimal(gamma) },
        { label: '稳态振幅', value: Number.isFinite(amplitude) ? decimal(amplitude) : '无界（无阻尼共振）' },
        { label: '共振峰值频率比', value: gamma === 0 ? '1' : decimal(Math.sqrt(Math.max(1 - 2 * gamma * gamma, 0))) },
        { label: 't = 20 时的响应', value: decimal(drivenMode(span, omega, gamma)) },
      ],
      message: resonance
        ? '无阻尼且驱动频率等于固有频率：位移 q(t) = t·sin(t)/2 反复过零，振幅包络 t/2 线性增长。'
        : gamma === 0
          ? '无阻尼且频率不匹配时，自由振动一直存在。下图只给同频特解的振幅，上图包含两个频率的振动。'
          : '有阻尼时瞬态部分按 e^{−γt} 衰减，响应趋于周期稳态；稳态振幅在频率比 √max(1 − 2γ², 0) 处最大。峰值位置可能在图示范围左侧。',
    }
  },
} satisfies ExperimentDefinition

/**
 * §8.3 边界提升。热方程 u_t = αu_xx，两端边值随时间线性变化：
 * g₀(t) = a₀ + a₁t，g₁(t) = b₀ + b₁t。取线性提升 b(x,t) 后，v = u − b 满足齐次边界，
 * 源项为 −b_t。按固定端正弦模态投影后，每个模态满足一阶常系数方程。
 */
export interface LiftingProblem {
  length: number
  alpha: number
  a0: number
  a1: number
  b0: number
  b1: number
  amplitude: number
}

export function liftingTerm(problem: LiftingProblem, x: number, time: number): number {
  const { length, a0, a1, b0, b1 } = problem
  return (1 - x / length) * (a0 + a1 * time) + (x / length) * (b0 + b1 * time)
}

/** b_t 的投影系数。剩余方程的源为 −b_t，在使用时取反。 */
export function liftingSource(problem: LiftingProblem, n: number): number {
  const sign = n % 2 === 1 ? 1 : -1
  return (2 / (n * Math.PI)) * (problem.a1 + sign * problem.b1)
}

export function liftingModal(problem: LiftingProblem, n: number, time: number): number {
  const { length, alpha, amplitude } = problem
  const lambda = (n * Math.PI / length) ** 2
  const initial = n === 1 ? amplitude : 0
  const decay = Math.exp(-alpha * lambda * time)
  return initial * decay - liftingSource(problem, n) * (1 - decay) / (alpha * lambda)
}

export function liftingRemainder(problem: LiftingProblem, terms: number, x: number, time: number): number {
  let sum = 0
  for (let n = 1; n <= terms; n++) sum += liftingModal(problem, n, time) * Math.sin(n * Math.PI * x / problem.length)
  return sum
}

export function liftingSolution(problem: LiftingProblem, terms: number, x: number, time: number): number {
  return liftingTerm(problem, x, time) + liftingRemainder(problem, terms, x, time)
}

export const boundaryLifting = {
  id: 'boundary-lifting', title: '非齐次边界的提升分解',
  description: '把两端随时间变化的边值交给线性提升项 b(x,t)，剩余部分 v = u − b 满足齐次边界并按正弦模态展开。',
  observation: '改变两端温度的变化率，观察提升项留在方程中的源项如何驱动各模态；核对 u 的两个端点始终等于给定边值。', offline: true,
  parameters: [
    { kind: 'number', id: 'length', label: '杆长 L', initial: 2, min: 1, max: 4, step: 0.25 },
    { kind: 'number', id: 'alpha', label: '热扩散系数 α', initial: 0.2, min: 0.05, max: 0.6, step: 0.05 },
    { kind: 'number', id: 'a0', label: '左端初始温度 a₀', initial: 1, min: -2, max: 2, step: 0.25 },
    { kind: 'number', id: 'a1', label: '左端升温速率 a₁', initial: 0.5, min: -1, max: 1, step: 0.25 },
    { kind: 'number', id: 'b0', label: '右端初始温度 b₀', initial: 0, min: -2, max: 2, step: 0.25 },
    { kind: 'number', id: 'b1', label: '右端升温速率 b₁', initial: 0, min: -1, max: 1, step: 0.25 },
    { kind: 'number', id: 'amplitude', label: '初值模态幅值 A', initial: 0.5, min: -1, max: 1, step: 0.25 },
    { kind: 'number', id: 'time', label: '时刻 t', initial: 1, min: 0, max: 4, step: 0.05 },
    { kind: 'number', id: 'terms', label: '模态项数 N', initial: 20, min: 1, max: 40, step: 1 },
  ],
  compute(values): CurveOutput {
    const { length, alpha, a0, a1, b0, b1, amplitude, time, terms } = values
    if (!between(length, 1, 4) || !between(alpha, 0.05, 0.6) || !between(a0, -2, 2) || !between(a1, -1, 1)
      || !between(b0, -2, 2) || !between(b1, -1, 1) || !between(amplitude, -1, 1) || !between(time, 0, 4)
      || !between(terms, 1, 40) || !Number.isInteger(terms)) {
      throw new RangeError('请在给定范围内设置杆长、扩散系数、端点数据、初值、时刻和模态项数。')
    }
    const problem: LiftingProblem = { length, alpha, a0, a1, b0, b1, amplitude }
    const first = liftingModal(problem, 1, time)
    const second = liftingModal(problem, 2, time)
    return {
      kind: 'curves',
      panels: [
        { title: '当前时刻的分解 u = b + v', xLabel: '位置 x', yLabel: '温度', curves: [
          { name: '解 u(x,t)', points: sample(0, length, 160, x => liftingSolution(problem, terms, x, time)) },
          { name: '提升项 b(x,t)', points: sample(0, length, 160, x => liftingTerm(problem, x, time)), style: 'dashed' },
          { name: '剩余 v(x,t)', points: sample(0, length, 160, x => liftingRemainder(problem, terms, x, time)), style: 'dashed' },
        ] },
        { title: '剩余部分的前两个模态', xLabel: '位置 x', yLabel: '模态贡献', curves: [
          { name: '剩余 v(x,t)', points: sample(0, length, 160, x => liftingRemainder(problem, terms, x, time)) },
          { name: '第一模态 q₁X₁', points: sample(0, length, 160, x => first * Math.sin(Math.PI * x / length)), style: 'dashed' },
          { name: '第二模态 q₂X₂', points: sample(0, length, 160, x => second * Math.sin(2 * Math.PI * x / length)), style: 'dashed' },
        ] },
      ],
      readings: [
        { label: '左端给定值 g₀(t)', value: decimal(a0 + a1 * time) },
        { label: '左端解 u(0,t)', value: decimal(liftingSolution(problem, terms, 0, time)) },
        { label: '右端给定值 g₁(t)', value: decimal(b0 + b1 * time) },
        { label: '右端解 u(L,t)', value: decimal(liftingSolution(problem, terms, length, time)) },
        { label: '源项系数 −(b_t)₁', value: decimal(-liftingSource(problem, 1)) },
        { label: '源项系数 −(b_t)₂', value: decimal(-liftingSource(problem, 2)) },
        { label: '第一模态 q₁(t)', value: decimal(first) },
        { label: '第二模态 q₂(t)', value: decimal(second) },
      ],
      message: '提升项 b(x,t) 只负责满足边界条件，它在方程中留下源项 −b_t；剩余 v 的两端恒为零，因此可以直接用固定端正弦模态展开。合成后的 u 在两个端点始终等于给定边值。',
    }
  },
} satisfies ExperimentDefinition

/**
 * §8.4 矩形区域上的泊松方程与拉普拉斯方程。
 * 泊松问题：−Δu = 1，四边为零，双重正弦展开，只有奇数指标有贡献。
 * 拉普拉斯问题：Δu = 0，上边界 u(x,b) = 1，其余三边为零，按 sinh 分离后只含奇数模态。
 */
export type RectangleProblem = 'poisson' | 'laplace'

export function poissonConstant(a: number, b: number, x: number, y: number, terms: number): number {
  let sum = 0
  for (let m = 1; m <= 2 * terms - 1; m += 2) {
    const sineX = Math.sin(m * Math.PI * x / a)
    for (let n = 1; n <= 2 * terms - 1; n += 2) {
      const lambda = (m * Math.PI / a) ** 2 + (n * Math.PI / b) ** 2
      sum += 16 / (m * n * Math.PI ** 2 * lambda) * sineX * Math.sin(n * Math.PI * y / b)
    }
  }
  return sum
}

export function laplaceTop(a: number, b: number, x: number, y: number, terms: number): number {
  let sum = 0
  for (let n = 1; n <= 2 * terms - 1; n += 2) {
    const k = n * Math.PI / a
    // 同除以 exp(kb)，避免在窄高矩形的高阶参考解中出现 Infinity / Infinity。
    const ratio = Math.exp(k * (y - b)) * Math.expm1(-2 * k * y) / Math.expm1(-2 * k * b)
    sum += (4 / (n * Math.PI)) * ratio * Math.sin(k * x)
  }
  return sum
}

export function rectangleSolution(problem: RectangleProblem, a: number, b: number, x: number, y: number, terms: number): number {
  return problem === 'poisson' ? poissonConstant(a, b, x, y, terms) : laplaceTop(a, b, x, y, terms)
}

/** 在给定网格上比较截断解与高阶参考解的最大偏差。 */
export function truncationError(problem: RectangleProblem, a: number, b: number, terms: number, reference: number): number {
  const steps = 16
  let worst = 0
  for (let i = 1; i < steps; i++) {
    const x = a * i / steps
    for (let j = 1; j < steps; j++) {
      const y = b * j / steps
      const difference = Math.abs(rectangleSolution(problem, a, b, x, y, terms) - rectangleSolution(problem, a, b, x, y, reference))
      if (difference > worst) worst = difference
    }
  }
  return worst
}

const referenceTerms = 40
const maxRectangleTerms = 20

export const poissonRectangle = {
  id: 'poisson-rectangle', title: '矩形区域的泊松与拉普拉斯级数解',
  description: '每个展开方向保留前 N 个奇数指标。比较截断解和 N = 40 的参考解，观察内点网格上的最大偏差。',
  observation: '先从 N = 1 调到 2，比较两种问题的非零模态个数，再观察剖面靠近上边时的偏差。', offline: true,
  parameters: [
    { kind: 'choice', id: 'problem', label: '问题', initial: 'poisson', choices: [
      { value: 'poisson', label: '泊松方程 −Δu = 1，四边为零' },
      { value: 'laplace', label: '拉普拉斯方程，上边界 u = 1' },
    ] },
    { kind: 'number', id: 'width', label: '矩形宽 a', initial: 1, min: 1, max: 3, step: 0.25 },
    { kind: 'number', id: 'height', label: '矩形高 b', initial: 1, min: 1, max: 3, step: 0.25 },
    { kind: 'number', id: 'terms', label: '截断项数 N', initial: 3, min: 1, max: maxRectangleTerms, step: 1 },
    { kind: 'number', id: 'slice', label: '剖面位置 y₀/b', initial: 0.5, min: 0.05, max: 0.95, step: 0.05 },
  ],
  compute({ problem, width, height, terms, slice }): CurveOutput {
    if (problem !== 'poisson' && problem !== 'laplace') throw new RangeError('请选择有效的问题类型。')
    if (!between(width, 1, 3) || !between(height, 1, 3) || !between(terms, 1, maxRectangleTerms) || !Number.isInteger(terms)
      || !between(slice, 0.05, 0.95)) {
      throw new RangeError('请在给定范围内设置矩形尺寸、截断项数和剖面位置。')
    }
    const y0 = slice * height
    const errors: Point[] = Array.from({ length: maxRectangleTerms }, (_, index) => ({
      x: index + 1,
      y: truncationError(problem, width, height, index + 1, referenceTerms),
    }))
    const center = { x: width / 2, y: height / 2 }
    return {
      kind: 'curves',
      panels: [
        { title: `剖面 u(x, y₀ = ${decimal(y0, 2)})`, xLabel: '位置 x', yLabel: 'u(x, y₀)', curves: [
          { name: `截断解 N = ${terms}`, points: sample(0, width, 160, x => rectangleSolution(problem, width, height, x, y0, terms)) },
          { name: `参考解 N = ${referenceTerms}`, points: sample(0, width, 160, x => rectangleSolution(problem, width, height, x, y0, referenceTerms)), style: 'dashed' },
        ] },
        { title: '网格最大截断误差随项数的变化', xLabel: '截断项数 N', yLabel: '最大误差', curves: [
          { name: '最大截断误差', points: errors, style: 'markers' },
        ] },
      ],
      readings: [
        { label: '本征值 λ₁₁ = (π/a)² + (π/b)²', value: decimal((Math.PI / width) ** 2 + (Math.PI / height) ** 2) },
        { label: '截断解在中心点', value: decimal(rectangleSolution(problem, width, height, center.x, center.y, terms), 6) },
        { label: '参考解在中心点', value: decimal(rectangleSolution(problem, width, height, center.x, center.y, referenceTerms), 6) },
        { label: '当前网格最大误差', value: decimal(errors[terms - 1].y, 6) },
        { label: '非零模态个数', value: String(problem === 'poisson' ? terms * terms : terms) },
      ],
      message: problem === 'poisson'
        ? '常源在两个方向上都只激发奇数模态，系数为 16/(mnπ²)，再除以本征值 λ_mn。项数增加时低频模态先稳定下来，剩余误差来自高频项。'
        : '上边界为常数时，边值的正弦系数是 4/(nπ)（n 为奇数），解为 Σ (4/(nπ))·sinh(nπy/a)/sinh(nπb/a)·sin(nπx/a)。角点处边值不连续，级数在角点附近收敛较慢。',
    }
  },
} satisfies ExperimentDefinition

/**
 * §8.5 同一组空间本征函数在三类方程下的响应。
 * 热方程给出指数衰减，波动方程给出振荡，泊松方程给出静态分布。
 */
export type BasisKind = 'dirichlet' | 'neumann'

export function basisEigenvalue(n: number, length: number): number {
  return (n * Math.PI / length) ** 2
}

export function basisShape(basis: BasisKind, n: number, length: number, x: number): number {
  const argument = n * Math.PI * x / length
  if (basis === 'dirichlet') return x === 0 || x === length ? 0 : Math.sin(argument)
  return Math.cos(argument)
}

export const modeResponseTypes = {
  id: 'mode-response-types', title: '三类方程的模态响应',
  description: '同一组空间本征函数在热方程、波动方程和泊松方程中分别给出衰减、振荡和静态分布。',
  observation: '切换边界类型并改变模态序号，比较衰减率、频率和泊松系数随本征值的变化。', offline: true,
  parameters: [
    { kind: 'choice', id: 'basis', label: '空间基底', initial: 'dirichlet', choices: [
      { value: 'dirichlet', label: '第一类 · 固定端正弦' },
      { value: 'neumann', label: '第二类 · 自由端余弦' },
    ] },
    { kind: 'number', id: 'mode', label: '模态序号 n', initial: 2, min: 1, max: 6, step: 1 },
    { kind: 'number', id: 'length', label: '区间长度 L', initial: 2, min: 1, max: 4, step: 0.25 },
    { kind: 'number', id: 'alpha', label: '热扩散系数 α', initial: 0.2, min: 0.05, max: 0.6, step: 0.05 },
    { kind: 'number', id: 'speed', label: '波速 c', initial: 1, min: 0.5, max: 2, step: 0.25 },
    { kind: 'number', id: 'time', label: '时刻 t', initial: 0.5, min: 0, max: 4, step: 0.05 },
  ],
  compute({ basis, mode, length, alpha, speed, time }): CurveOutput {
    if (basis !== 'dirichlet' && basis !== 'neumann') throw new RangeError('请选择有效的空间基底。')
    if (!between(mode, 1, 6) || !Number.isInteger(mode) || !between(length, 1, 4)
      || !between(alpha, 0.05, 0.6) || !between(speed, 0.5, 2) || !between(time, 0, 4)) {
      throw new RangeError('请在给定范围内设置模态序号、区间长度、扩散系数、波速和时刻。')
    }
    const lambda = basisEigenvalue(mode, length)
    const decayRate = alpha * lambda
    const frequency = speed * Math.sqrt(lambda)
    const span = 4
    return {
      kind: 'curves',
      panels: [
        { title: '热方程模态 q′ + αλq = 0', xLabel: '时间 t', yLabel: 'q(t)', yRange: [-1.15, 1.15], curves: [
          { name: 'q(t) = e^{−αλt}', points: sample(0, span, 200, t => Math.exp(-decayRate * t)) },
          { name: '当前时刻', points: [{ x: time, y: Math.exp(-decayRate * time) }], style: 'markers' },
        ] },
        { title: '波动方程模态 q″ + c²λq = 0', xLabel: '时间 t', yLabel: 'q(t)', yRange: [-1.15, 1.15], curves: [
          { name: 'q(t) = cos(c√λ t)', points: sample(0, span, 200, t => Math.cos(frequency * t)) },
          { name: '当前时刻', points: [{ x: time, y: Math.cos(frequency * time) }], style: 'markers' },
        ] },
        { title: '泊松方程模态 u = X/λ', xLabel: '位置 x', yLabel: 'u(x)', curves: [
          { name: 'u(x) = Xₙ(x)/λₙ', points: sample(0, length, 200, x => basisShape(basis, mode, length, x) / lambda) },
        ] },
      ],
      readings: [
        { label: '本征值 λₙ = (nπ/L)²', value: decimal(lambda, 6) },
        { label: '热方程衰减率 αλₙ', value: decimal(decayRate, 6) },
        { label: '波动方程角频率 c√λₙ', value: decimal(frequency, 6) },
        { label: '波动周期 2π/(c√λₙ)', value: decimal(2 * Math.PI / frequency, 6) },
        { label: '泊松系数 1/λₙ', value: decimal(1 / lambda, 6) },
        { label: '当前热模态值', value: decimal(Math.exp(-decayRate * time), 6) },
        { label: '当前波动模态值', value: decimal(Math.cos(frequency * time), 6) },
      ],
      message: basis === 'dirichlet'
        ? '固定端基底没有零模态，所有本征值都为正：热模态全部衰减，波动模态全部振荡，泊松问题可以直接逐项除以本征值。'
        : '自由端基底还包含 λ = 0 的常数模态：热方程中它保持不变（平均温度守恒），波动方程中它满足 q″ = 0，泊松方程中它要求源项的投影为零。',
    }
  },
} satisfies ExperimentDefinition
