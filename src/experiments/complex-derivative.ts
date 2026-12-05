import { polar } from '../engines/math/complex'
import type { ExperimentDefinition, Point } from '../engines/experiment/types'

export function differenceQuotient(mapping: 'square' | 'conjugate', length: number, angle: number): Point {
  if (!Number.isFinite(length) || length <= 0 || !Number.isFinite(angle)) {
    throw new RangeError('步长必须是有限的正数，方向角必须为有限数。')
  }
  if (mapping === 'square') return { x: 2 + length * Math.cos(angle), y: 2 + length * Math.sin(angle) }
  return { x: Math.cos(2 * angle), y: -Math.sin(2 * angle) }
}

export const complexDerivative = {
  id: 'complex-derivative',
  title: '复导数的方向比较',
  description: '固定基点 z₀ = 1 + i，比较三个方向上的复差商。',
  observation: '将步长调小，比较不同方向的差商。',
  offline: true,
  parameters: [
    { kind: 'choice', id: 'mapping', label: '映射函数', initial: 'square', choices: [
      { value: 'square', label: '平方 f(z) = z²' },
      { value: 'conjugate', label: '共轭 f(z) = z̄' },
    ] },
    { kind: 'number', id: 'length', label: '步长 |h|', initial: 0.5, min: 0.01, max: 1, step: 0.01 },
    { kind: 'number', id: 'angle', label: '自选方向（度）', initial: 45, min: 0, max: 360, step: 5 },
  ],
  compute({ mapping, length, angle }) {
    if ((mapping !== 'square' && mapping !== 'conjugate') || typeof length !== 'number'
      || !Number.isFinite(length) || length < 0.01 || length > 1
      || typeof angle !== 'number' || !Number.isFinite(angle) || angle < 0 || angle > 360) {
      throw new RangeError('请选择函数，并在滑块范围内设置步长和方向。')
    }
    const vectors = [
      { id: 'z', name: '实轴方向 0°', end: differenceQuotient(mapping, length, 0) },
      { id: 'w', name: '虚轴方向 90°', end: differenceQuotient(mapping, length, Math.PI / 2) },
      { id: 'result', name: '自选方向 ' + angle + '°', end: differenceQuotient(mapping, length, angle * Math.PI / 180) },
    ]
    return {
      kind: 'vectors',
      vectors,
      metrics: vectors.map(({ id, name, end }) => ({ id, name, point: end, ...polar(end) })),
      message: mapping === 'square'
        ? '三个差商距离共同极限 2 + 2i 都是 |h|。缩短步长时，三个端点向同一点靠近。'
        : '共轭的差商只取决于方向。实轴方向得到 1，虚轴方向得到 −1，缩短步长也无法消除这个差异。',
    }
  },
} satisfies ExperimentDefinition
