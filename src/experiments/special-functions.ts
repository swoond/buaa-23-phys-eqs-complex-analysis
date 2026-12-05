import type { CurveOutput, ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample, trapezoid } from '../engines/math/sampling'

export function legendre(n: number, x: number): number {
  if (n === 0) return 1
  let previous = 1
  let current = x
  for (let k = 1; k < n; k++) {
    const next = ((2 * k + 1) * x * current - k * previous) / (k + 1)
    previous = current
    current = next
  }
  return current
}

export function besselJ(n: number, x: number): number {
  let term = 1
  for (let j = 1; j <= n; j++) term *= x / (2 * j)
  let sum = term
  for (let k = 1; k <= 80; k++) {
    term *= -(x * x) / (4 * k * (n + k))
    sum += term
    if (k > Math.abs(x) && Math.abs(term) < 1e-16) break
  }
  return sum
}

export function positiveBesselZeros(n: number, limit: number) {
  const zeros: number[] = []
  const count = Math.ceil(limit / 0.05)
  let left = 0
  let yLeft = besselJ(n, left)
  for (let i = 1; i <= count; i++) {
    const right = limit * i / count
    const yRight = besselJ(n, right)
    if (yLeft * yRight < 0) {
      let a = left
      let b = right
      for (let step = 0; step < 40; step++) {
        const mid = (a + b) / 2
        if (besselJ(n, mid) * yLeft > 0) a = mid
        else b = mid
      }
      zeros.push((a + b) / 2)
    } else if (yRight === 0) {
      zeros.push(right)
    }
    left = right
    yLeft = yRight
  }
  return zeros
}

const validOrder = (n: number | string, max: number): n is number =>
  typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max

export const legendrePolynomials = {
  id: 'legendre-polynomials', title: 'Legendre 多项式',
  description: '比较两个阶数的多项式及其在 −1 至 1 上的内积。',
  observation: '检查端点、奇偶性和不同阶数的正交性。', offline: true,
  parameters: [
    { kind: 'number', id: 'n', label: '阶数 ℓ', initial: 3, min: 0, max: 8, step: 1 },
    { kind: 'number', id: 'm', label: '对照阶数 k', initial: 2, min: 0, max: 8, step: 1 },
  ],
  compute({ n, m }): CurveOutput {
    if (!validOrder(n, 8) || !validOrder(m, 8)) throw new RangeError('阶数须为 0 至 8 的整数。')
    const approximate = trapezoid(sample(-1, 1, 4096, x => legendre(n, x) * legendre(m, x)))
    return {
      kind: 'curves',
      panels: [{ title: '勒让德多项式', xLabel: 'x = cos θ', yLabel: 'P(x)', yRange: [-1.15, 1.15], curves: [
        { name: '主曲线 P' + n, points: sample(-1, 1, 240, x => legendre(n, x)) },
        { name: '对照 P' + m, points: sample(-1, 1, 240, x => legendre(m, x)), style: 'dashed' },
      ] }],
      readings: [
        { label: '主曲线在 x=−1 的值', value: String((-1) ** n) },
        { label: '解析内积', value: n === m ? decimal(2 / (2 * n + 1), 8) : '0' },
        { label: '梯形求积内积', value: decimal(approximate, 8) },
      ],
      message: '右端值恒为 1，左端值等于 −1 的 ℓ 次方。不同阶数的精确内积为 0，有限步长求积可能留下小误差。',
    }
  },
} satisfies ExperimentDefinition

export const besselZeros = {
  id: 'bessel-zeros', title: 'Bessel 函数与零点',
  description: '计算低阶第一类贝塞尔函数，在图上标出数值正零点。',
  observation: '改变阶数，比较第一个正零点的位置。', offline: true,
  parameters: [{ kind: 'number', id: 'n', label: '整数阶数 n', initial: 0, min: 0, max: 4, step: 1 }],
  compute({ n }): CurveOutput {
    if (!validOrder(n, 4)) throw new RangeError('阶数须为 0 至 4 的整数。')
    const zeros = positiveBesselZeros(n, 16)
    return {
      kind: 'curves',
      panels: [{ title: '第一类贝塞尔函数 Jₙ', xLabel: '变量 x', yLabel: 'Jₙ(x)', curves: [
        { name: 'J' + n, points: sample(0, 16, 400, x => besselJ(n, x)) },
        { name: '检测到的正零点', points: zeros.map(x => ({ x, y: 0 })), style: 'markers' },
      ] }],
      readings: [
        { label: 'Jₙ(0)', value: n === 0 ? '1' : '0' },
        { label: '区间 (0,16] 内的正零点', value: zeros.map(value => decimal(value, 6)).join('，') },
      ],
      message: '此实验在低阶和有限区间内用幂级数求值，再在发生变号的区间用二分法近似正零点。',
    }
  },
} satisfies ExperimentDefinition
