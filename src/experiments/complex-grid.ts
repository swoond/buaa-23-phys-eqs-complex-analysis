import { gridLimit, gridSpacings, mapComplex, mapGrid, mapKinds } from '../engines/math/complex-map'
import type { ExperimentDefinition } from '../engines/experiment/types'

const explanations = {
  square: '网格弯成抛物线，经过原点的两条轴映为两条实射线。试把探针 z 的两个分量都变号，观察像点重合。',
  exponential: '竖线的像是定半径的圆弧，横线的像在射线上。固定虚部调实部，像点沿同一射线移动。',
  conjugate: '网格的形状保持不变，探针关于实轴反射。固定实部调虚部，比较两图纵坐标的符号。',
}

export const complexGrid = {
  id: 'complex-grid',
  title: '复函数网格映射',
  description: '同色曲线对应同一族网格线。移动橙色探针，比较输入 z 和像点 w。',
  observation: '选取两个输入点，比较它们映射后的位置。',
  offline: true,
  parameters: [
    { kind: 'choice', id: 'mapping', label: '映射函数', initial: 'square', choices: [
      { value: 'square', label: '平方 w = z²' },
      { value: 'exponential', label: '指数 w = exp(z)' },
      { value: 'conjugate', label: '共轭 w = z̄' },
    ] },
    { kind: 'choice', id: 'spacing', label: '网格间距', initial: '0.5', choices: [
      { value: '0.5', label: '0.5' },
      { value: '1', label: '1' },
    ] },
    { kind: 'number', id: 'probeReal', label: '探针实部', initial: 1, min: -gridLimit, max: gridLimit, step: 0.25 },
    { kind: 'number', id: 'probeImaginary', label: '探针虚部', initial: 1, min: -gridLimit, max: gridLimit, step: 0.25 },
  ],
  compute({ mapping, spacing, probeReal, probeImaginary }) {
    const kind = mapKinds.find(option => option === mapping)
    const step = gridSpacings.find(option => String(option) === spacing)
    if (!kind || !step || typeof probeReal !== 'number' || typeof probeImaginary !== 'number'
      || ![probeReal, probeImaginary].every(value => Number.isFinite(value) && Math.abs(value) <= gridLimit)) {
      throw new RangeError('请选择有效的函数和网格间距，并将探针的两个分量设在 −2 至 2 之间。')
    }
    const point = { x: probeReal, y: probeImaginary }
    return {
      kind: 'grid',
      ...mapGrid(kind, step),
      probe: { input: point, image: mapComplex(point, kind) },
      message: explanations[kind],
    }
  },
} satisfies ExperimentDefinition
