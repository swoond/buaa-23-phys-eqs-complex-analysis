import type { ExperimentDefinition } from '../engines/experiment/types'
import { calculateComplex, operations, polar } from '../engines/math/complex'

const descriptions = {
  add: '沿 z 的末端平移 w，所到的位置就是 z + w。',
  subtract: '从 w 指向 z 的虚线位移，与原点出发的结果向量平行且等长。',
  multiply: '两因数非零时，模相乘、幅角相加。主幅角按 (-π, π] 归约。',
  divide: '当 z 和 w 均非零时，模相除、幅角相减。',
  conjugate: '结果与 z 关于实轴对称，模保持相同。',
}
const resultNames = { add: 'z + w', subtract: 'z − w', multiply: 'z × w', divide: 'z ÷ w', conjugate: 'z̄' }
const ignoresW = (values: Record<string, number | string>) => values.operation === 'conjugate'

export const complexPlane = {
  id: 'complex-plane',
  title: '复平面与复数运算',
  description: '改变两个复数的分量，比较计算结果的模、方向与位置。',
  observation: '将乘数 w 设为 i，检查 z 是否逆时针转 90°。',
  offline: true,
  parameters: [
    { kind: 'choice', id: 'operation', label: '运算', initial: 'add', choices: [
      { value: 'add', label: '加法 z + w' },
      { value: 'subtract', label: '减法 z − w' },
      { value: 'multiply', label: '乘法 z × w' },
      { value: 'divide', label: '除法 z ÷ w' },
      { value: 'conjugate', label: '共轭 z̄' },
    ] },
    { kind: 'number', id: 'zx', label: 'z 的实部', initial: 2, min: -4, max: 4, step: 0.25 },
    { kind: 'number', id: 'zy', label: 'z 的虚部', initial: 1, min: -4, max: 4, step: 0.25 },
    { kind: 'number', id: 'wx', label: 'w 的实部', initial: 1, min: -4, max: 4, step: 0.25, disabled: ignoresW },
    { kind: 'number', id: 'wy', label: 'w 的虚部', initial: 2, min: -4, max: 4, step: 0.25, disabled: ignoresW },
  ],
  compute(values) {
    const operation = operations.find(option => option === values.operation)
    const inputs = ['zx', 'zy', 'wx', 'wy'].map(key => values[key])
    if (!operation || !inputs.every(value => typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= 4)) {
      throw new RangeError('请选择运算，并将四个分量设在 −4 至 4 之间。')
    }
    const [zx, zy, wx, wy] = inputs as number[]
    const z = { x: zx, y: zy }
    const w = { x: wx, y: wy }
    const vectors = [{ id: 'z', name: 'z', end: z }]
    if (operation !== 'conjugate') vectors.push({ id: 'w', name: 'w', end: w })
    const metrics = vectors.map(({ id, name, end }) => ({ id, name, point: end, ...polar(end) }))

    if (operation === 'divide' && wx === 0 && wy === 0) {
      return { kind: 'vectors', vectors, metrics, message: '把 w 移离原点后可以计算商。', error: '除数 w 为 0，商无定义。' }
    }
    const result = calculateComplex(z, w, operation)
    const name = resultNames[operation]
    metrics.push({ id: 'result', name, point: result, ...polar(result) })
    const geometry = [...vectors, { id: 'result', name, end: result }]
    if (operation === 'add') {
      return { kind: 'vectors', vectors: [...geometry, { id: 'guide', name: '平移 w', from: z, end: result }], metrics, message: descriptions[operation] }
    }
    if (operation === 'subtract') {
      return { kind: 'vectors', vectors: [...geometry, { id: 'guide', name: '从 w 到 z', from: w, end: z }], metrics, message: descriptions[operation] }
    }
    return { kind: 'vectors', vectors: geometry, metrics, message: descriptions[operation] }
  },
} satisfies ExperimentDefinition
