import type { CurveOutput, ExperimentDefinition, Point } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'

/**
 * §7.2 三类边界条件下的稳态热传导。
 * 稳态方程 u'' = 0 的解为 u = A + Bx，两端各给一个条件，化成 2×2 线性方程组。
 * 外法向导数约定：左端 ∂_n u = -u'(0)，右端 ∂_n u = u'(L)；向外热流 q_n = -k ∂_n u。
 */
export type BoundaryKind = 'dirichlet' | 'neumann' | 'robin'
export interface BoundarySpec { kind: BoundaryKind; value: number; h: number }
export interface BoundaryRow { a: number; b: number; c: number }
export interface SteadySolution {
  A: number
  B: number
  determinant: number
  rows: [BoundaryRow, BoundaryRow]
  unique: boolean
}

export function boundaryRow(spec: BoundarySpec, atRight: boolean, length: number, conductivity: number): BoundaryRow {
  if (spec.kind === 'dirichlet') return atRight ? { a: 1, b: length, c: spec.value } : { a: 1, b: 0, c: spec.value }
  // 第二类：给定外法向热流 q_n。左端 q_n = kB，右端 q_n = -kB。
  if (spec.kind === 'neumann') return atRight ? { a: 0, b: -conductivity, c: spec.value } : { a: 0, b: conductivity, c: spec.value }
  // 第三类：牛顿冷却 -k ∂_n u = h(u - T∞)。
  return atRight
    ? { a: -spec.h, b: -(conductivity + spec.h * length), c: -spec.h * spec.value }
    : { a: -spec.h, b: conductivity, c: -spec.h * spec.value }
}

export function solveSteady(left: BoundarySpec, right: BoundarySpec, length: number, conductivity: number): SteadySolution {
  if (!(length > 0) || !(conductivity > 0)) throw new RangeError('杆长和导热系数必须为正。')
  const first = boundaryRow(left, false, length, conductivity)
  const second = boundaryRow(right, true, length, conductivity)
  const determinant = first.a * second.b - first.b * second.a
  if (Math.abs(determinant) < 1e-9) {
    // 只有两端同为第二类时行列式为零，此时要求两端外法向热流之和为零。
    const balanced = Math.abs(left.value + right.value) < 1e-9
    if (!balanced) {
      throw new Error('两端同为第二类且热流不平衡（q左 + q右 ≠ 0），稳态解不存在。')
    }
    return { A: 0, B: left.value / conductivity, determinant, rows: [first, second], unique: false }
  }
  return {
    A: (first.c * second.b - first.b * second.c) / determinant,
    B: (first.a * second.c - first.c * second.a) / determinant,
    determinant,
    rows: [first, second],
    unique: true,
  }
}

const kindLabels: Record<BoundaryKind, string> = { dirichlet: '第一类', neumann: '第二类', robin: '第三类' }
const between = (value: number | string, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max
const isKind = (value: number | string): value is BoundaryKind =>
  value === 'dirichlet' || value === 'neumann' || value === 'robin'

export const steadyBoundaryTypes = {
  id: 'steady-boundary-types', title: '三类边界条件的稳态热传导',
  description: '在杆两端分别选择第一类（给定温度）、第二类（给定热流）或第三类（牛顿冷却），观察稳态温度分布与求解方程组。',
  observation: '先保持两端为第一类，再把右端换成第二类、第三类，比较温度分布和端点热流。', offline: true,
  parameters: [
    { kind: 'choice', id: 'leftKind', label: '左端边界', initial: 'dirichlet', choices: [
      { value: 'dirichlet', label: '第一类 · 给定温度' },
      { value: 'neumann', label: '第二类 · 给定外法向热流' },
      { value: 'robin', label: '第三类 · 牛顿冷却' },
    ] },
    { kind: 'choice', id: 'rightKind', label: '右端边界', initial: 'robin', choices: [
      { value: 'dirichlet', label: '第一类 · 给定温度' },
      { value: 'neumann', label: '第二类 · 给定外法向热流' },
      { value: 'robin', label: '第三类 · 牛顿冷却' },
    ] },
    { kind: 'number', id: 'leftValue', label: '左端给定值（温度 / 热流 / 环境温度）', initial: 1, min: -2, max: 2, step: 0.25 },
    { kind: 'number', id: 'rightValue', label: '右端给定值（温度 / 热流 / 环境温度）', initial: 0, min: -2, max: 2, step: 0.25 },
    { kind: 'number', id: 'leftH', label: '左端换热系数 h', initial: 1, min: 0.25, max: 4, step: 0.25,
      disabled: values => values.leftKind !== 'robin' },
    { kind: 'number', id: 'rightH', label: '右端换热系数 h', initial: 1, min: 0.25, max: 4, step: 0.25,
      disabled: values => values.rightKind !== 'robin' },
    { kind: 'number', id: 'conductivity', label: '导热系数 k', initial: 1, min: 0.5, max: 3, step: 0.25 },
    { kind: 'number', id: 'length', label: '杆长 L', initial: 2, min: 1, max: 4, step: 0.25 },
  ],
  compute(values): CurveOutput {
    const { leftKind, rightKind, leftValue, rightValue, leftH, rightH, conductivity, length } = values
    if (!isKind(leftKind) || !isKind(rightKind)) throw new RangeError('请选择有效的边界类型。')
    if (!between(leftValue, -2, 2) || !between(rightValue, -2, 2) || !between(leftH, 0.25, 4)
      || !between(rightH, 0.25, 4) || !between(conductivity, 0.5, 3) || !between(length, 1, 4)) {
      throw new RangeError('请在给定范围内设置端点数值、换热系数、导热系数和杆长。')
    }
    const left: BoundarySpec = { kind: leftKind, value: leftValue, h: leftH }
    const right: BoundarySpec = { kind: rightKind, value: rightValue, h: rightH }
    const solution = solveSteady(left, right, length, conductivity)
    const { A, B } = solution
    const profile = (x: number) => A + B * x
    const outwardLeft = conductivity * B
    const outwardRight = -conductivity * B
    const [first, second] = solution.rows
    return {
      kind: 'curves',
      panels: [
        { title: '稳态温度分布 u(x) = A + Bx', xLabel: '位置 x', yLabel: '温度 u', curves: [
          { name: '稳态温度', points: sample(0, length, 120, profile) },
          { name: '两端温度', points: [{ x: 0, y: A }, { x: length, y: profile(length) }], style: 'markers' },
        ] },
        { title: '两端外法向热流（向外为正）', xLabel: '位置 x', yLabel: '外法向热流 qₙ', curves: [
          { name: '零热流参考', points: [{ x: 0, y: 0 }, { x: length, y: 0 }], style: 'dashed' },
          { name: '端点外法向热流', points: [{ x: 0, y: outwardLeft }, { x: length, y: outwardRight }], style: 'markers' },
        ] },
      ],
      readings: [
        { label: '左端 · ' + kindLabels[leftKind], value: 'u(0) = ' + decimal(A) },
        { label: '右端 · ' + kindLabels[rightKind], value: 'u(L) = ' + decimal(profile(length)) },
        { label: '第一行 a₁₁A + a₁₂B = b₁', value: `${decimal(first.a)}·A + ${decimal(first.b)}·B = ${decimal(first.c)}` },
        { label: '第二行 a₂₁A + a₂₂B = b₂', value: `${decimal(second.a)}·A + ${decimal(second.b)}·B = ${decimal(second.c)}` },
        { label: '系数行列式', value: decimal(solution.determinant) },
        { label: '斜率 B = u′', value: decimal(B) },
        { label: '轴向热流 −kB', value: decimal(-conductivity * B) },
        { label: '左端外法向热流', value: decimal(outwardLeft) },
        { label: '右端外法向热流', value: decimal(outwardRight) },
      ],
      message: solution.unique
        ? `两端外法向热流之和为 ${decimal(outwardLeft + outwardRight)}，与无源稳态的能量守恒一致。方程组行列式不为零，稳态解唯一。`
        : '两端同为第二类且热流平衡：方程组行列式为零，稳态解不唯一，相差任意常数。这里取 u(0)=0 作规范。',
    }
  },
} satisfies ExperimentDefinition

/**
 * §7.2 三类边界条件下的本征函数。
 * 弦方程分离变数后得到 X'' + k²X = 0，边界条件决定 k 与 X 的形状。
 * 第三类（弹性支承）两端条件为 X'(0) = hX(0)、X'(L) = -hX(L)，其中 h = K/T > 0，
 * 特征方程 (h² − k²) sin kL + 2hk cos kL = 0，用变号扫描加二分法求根。
 */
export function robinCharacteristic(k: number, length: number, h: number): number {
  return (h * h - k * k) * Math.sin(k * length) + 2 * h * k * Math.cos(k * length)
}

export function robinWavenumbers(length: number, h: number, count: number): number[] {
  const roots: number[] = []
  const step = Math.min(0.01, Math.PI / (length * 60))
  let left = 1e-6
  let yLeft = robinCharacteristic(left, length, h)
  const limit = (count + 3) * Math.PI / length + 2 * h
  while (roots.length < count && left < limit) {
    const right = left + step
    const yRight = robinCharacteristic(right, length, h)
    if (yLeft * yRight < 0) {
      let a = left
      let b = right
      for (let i = 0; i < 60; i++) {
        const mid = (a + b) / 2
        if (robinCharacteristic(mid, length, h) * yLeft > 0) a = mid
        else b = mid
      }
      roots.push((a + b) / 2)
    }
    left = right
    yLeft = yRight
  }
  if (roots.length < count) throw new Error('在给定范围内未能求出足够多的第三类本征值。')
  return roots
}

export function robinShape(k: number, h: number, x: number): number {
  return Math.cos(k * x) + (h / k) * Math.sin(k * x)
}

export type EigenKind = 'dirichlet' | 'neumann' | 'robin'
export interface EigenProblem { kind: EigenKind; length: number; h: number }
export interface EigenPair { k: number; lambda: number; shape: (x: number) => number }

export function eigenPair(problem: EigenProblem, n: number): EigenPair {
  const { kind, length, h } = problem
  if (kind === 'dirichlet') {
    const k = n * Math.PI / length
    return { k, lambda: k * k, shape: x => (x === 0 || x === length ? 0 : Math.sin(k * x)) }
  }
  if (kind === 'neumann') {
    const k = n * Math.PI / length
    return { k, lambda: k * k, shape: x => Math.cos(k * x) }
  }
  const k = robinWavenumbers(length, h, n)[n - 1]
  return { k, lambda: k * k, shape: x => robinShape(k, h, x) }
}

/** 两端边界条件的残差，用来检验求出的本征函数确实满足边界条件。 */
export function boundaryResiduals(problem: EigenProblem, pair: EigenPair): [number, number] {
  const { kind, length, h } = problem
  const X = pair.shape
  const derivative = (x: number) => (X(x + 1e-6) - X(x - 1e-6)) / 2e-6
  if (kind === 'dirichlet') return [X(0), X(length)]
  if (kind === 'neumann') return [derivative(0), derivative(length)]
  return [derivative(0) - h * X(0), derivative(length) + h * X(length)]
}

export function interiorNodes(shape: (x: number) => number, length: number): number[] {
  const nodes: number[] = []
  const steps = 2000
  let previous = shape(0)
  for (let i = 1; i <= steps; i++) {
    const x = length * i / steps
    const current = shape(x)
    // 采样点恰好落在零点时也要计入，但始终排除两端。
    if (current === 0 && i < steps) nodes.push(x)
    else if (previous * current < 0) nodes.push(x - (length / steps) * current / (current - previous))
    previous = current
  }
  return nodes
}

const eigenLabels: Record<EigenKind, string> = {
  dirichlet: '第一类 · 两端固定 X = 0',
  neumann: '第二类 · 两端自由 X′ = 0',
  robin: '第三类 · 弹性支承 ∂ₙX + hX = 0',
}

export const boundaryEigenmodes = {
  id: 'boundary-eigenmodes', title: '三类边界条件的本征函数',
  description: '比较固定端、自由端和弹性支承三种边界条件下的本征值与本征函数形状。',
  observation: '切换边界类型，观察本征函数在端点的取值和导数如何被边界条件约束。', offline: true,
  parameters: [
    { kind: 'choice', id: 'kind', label: '边界类型', initial: 'robin', choices: [
      { value: 'dirichlet', label: '第一类 · 固定端' },
      { value: 'neumann', label: '第二类 · 自由端' },
      { value: 'robin', label: '第三类 · 弹性支承' },
    ] },
    { kind: 'number', id: 'length', label: '弦长 L', initial: 2, min: 1, max: 4, step: 0.25 },
    { kind: 'number', id: 'h', label: '弹性系数 h = K/T', initial: 1, min: 0.25, max: 4, step: 0.25,
      disabled: values => values.kind !== 'robin' },
    { kind: 'number', id: 'mode', label: '模态序号 n', initial: 2, min: 1, max: 6, step: 1 },
  ],
  compute({ kind, length, h, mode }): CurveOutput {
    if (kind !== 'dirichlet' && kind !== 'neumann' && kind !== 'robin') throw new RangeError('请选择有效的边界类型。')
    if (!between(length, 1, 4) || !between(h, 0.25, 4) || !between(mode, 1, 6) || !Number.isInteger(mode)) {
      throw new RangeError('请在给定范围内设置弦长、弹性系数和整数模态序号。')
    }
    const problem: EigenProblem = { kind, length, h }
    const pair = eigenPair(problem, mode)
    const nodes = interiorNodes(pair.shape, length)
    const peak = Math.max(...sample(0, length, 400, x => Math.abs(pair.shape(x))).map(point => point.y))
    const normalized = (x: number) => pair.shape(x) / peak
    const spectrum = Array.from({ length: 6 }, (_, j) => eigenPair(problem, j + 1))
    const [leftResidual, rightResidual] = boundaryResiduals(problem, pair)
    const spectrumPoints: Point[] = spectrum.map((item, j) => ({ x: j + 1, y: item.k }))
    const reference: Point[] = Array.from({ length: 7 }, (_, j) => ({ x: j, y: j * Math.PI / length }))
    const messages: Record<EigenKind, string> = {
      dirichlet: '固定端要求 X(0)=X(L)=0，允许的正波数为 kₙ=nπ/L，本征值为 λₙ=kₙ²。正弦形状在两端为零。',
      neumann: '第二类（自由端）要求 X′(0)=X′(L)=0，本征函数是余弦；另有 k=0 对应常数模态，即整根弦的刚性平移。',
      robin: '弹性支承要求 X′(0)=hX(0)、X′(L)=−hX(L)。第 n 个正波数位于 (n−1)π/L 和 nπ/L 之间。增大 h，波数趋近固定端的 nπ/L。减小 h，第一根趋近自由端的零模态。',
    }
    return {
      kind: 'curves',
      panels: [
        { title: '第 n 个本征函数 Xₙ(x)（按最大绝对值归一）', xLabel: '位置 x', yLabel: 'Xₙ(x)', yRange: [-1.15, 1.15], curves: [
          { name: '本征函数 Xₙ', points: sample(0, length, 240, normalized) },
          { name: '内部节点', points: nodes.map(x => ({ x, y: 0 })), style: 'markers' },
        ] },
        { title: '前六个本征波数 kₙ 与 nπ/L 的比较', xLabel: '模态序号 n', yLabel: '波数 kₙ', curves: [
          { name: '本征波数 kₙ', points: spectrumPoints, style: 'markers' },
          { name: '参考线 nπ/L', points: reference, style: 'dashed' },
        ] },
      ],
      readings: [
        { label: eigenLabels[kind], value: 'kₙ = ' + decimal(pair.k, 6) },
        { label: '本征值 λₙ = kₙ²', value: decimal(pair.lambda, 6) },
        { label: '与 nπ/L 的偏差', value: decimal(pair.k - mode * Math.PI / length, 6) },
        { label: '内部节点数', value: String(nodes.length) },
        { label: '左端边界残差', value: decimal(leftResidual, 8) },
        { label: '右端边界残差', value: decimal(rightResidual, 8) },
      ],
      message: messages[kind],
    }
  },
} satisfies ExperimentDefinition
