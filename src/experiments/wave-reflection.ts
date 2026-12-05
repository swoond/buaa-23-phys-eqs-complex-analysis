import type { CurveOutput, ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'

/**
 * §7.4 半无界弦的延拓法。
 * 初始位移 f 只定义在 x > 0。固定端 u(0,t)=0 用奇延拓，自由端 u_x(0,t)=0 用偶延拓，
 * 延拓后直接代入全直线上的达朗贝尔公式，初速度取零。
 */
export type Extension = 'odd' | 'even'

export function extendedPulse(extension: Extension, center: number, width: number, x: number): number {
  const base = Math.exp(-(((Math.abs(x) - center) / width) ** 2))
  return extension === 'odd' ? Math.sign(x) * base : base
}

export function halfLineSolution(extension: Extension, center: number, width: number, speed: number, time: number, x: number): number {
  const shifted = (argument: number) => extendedPulse(extension, center, width, argument)
  return (shifted(x - speed * time) + shifted(x + speed * time)) / 2
}

const between = (value: number | string, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max
const span = 4

export const halfLineReflection = {
  id: 'half-line-reflection', title: '半无界弦的反射与延拓',
  description: '用奇延拓（固定端，第一类）或偶延拓（自由端，第二类）把半无界弦化到全直线，观察脉冲在端点的反射。',
  observation: '把时刻调到脉冲到达端点之后，比较两种延拓下反射脉冲的符号。', offline: true,
  parameters: [
    { kind: 'choice', id: 'extension', label: '延拓方式', initial: 'odd', choices: [
      { value: 'odd', label: '奇延拓 · 固定端 u(0,t)=0' },
      { value: 'even', label: '偶延拓 · 自由端 u_x(0,t)=0' },
    ] },
    { kind: 'number', id: 'speed', label: '波速 c', initial: 1, min: 0.5, max: 2, step: 0.25 },
    { kind: 'number', id: 'time', label: '时刻 t', initial: 2, min: 0, max: 4, step: 0.05 },
    { kind: 'number', id: 'center', label: '初始脉冲中心 x₀', initial: 1.5, min: 0.5, max: 3, step: 0.25 },
    { kind: 'number', id: 'width', label: '脉冲宽度 σ', initial: 0.4, min: 0.2, max: 1, step: 0.1 },
  ],
  compute({ extension, speed, time, center, width }): CurveOutput {
    if (extension !== 'odd' && extension !== 'even') throw new RangeError('请选择奇延拓或偶延拓。')
    if (!between(speed, 0.5, 2) || !between(time, 0, 4) || !between(center, 0.5, 3) || !between(width, 0.2, 1)) {
      throw new RangeError('请在给定范围内设置波速、时刻、脉冲中心和宽度。')
    }
    const boundary = [{ x: 0, y: -1.2 }, { x: 0, y: 1.2 }]
    const travelled = speed * time
    const reflected = travelled > center
    return {
      kind: 'curves',
      panels: [
        { title: '延拓到全直线的初始位移（x > 0 为物理区域）', xLabel: '位置 x', yLabel: '初始位移 f(x)', yRange: [-1.2, 1.2], curves: [
          { name: '延拓后的初值', points: sample(-span, span, 400, x => extendedPulse(extension, center, width, x)) },
          { name: '端点 x = 0', points: boundary, style: 'dashed' },
        ] },
        { title: '当前时刻的解 u(x,t) = [f(x−ct) + f(x+ct)]/2', xLabel: '位置 x', yLabel: '位移 u(x,t)', yRange: [-1.2, 1.2], curves: [
          { name: '当前位移', points: sample(-span, span, 400, x => halfLineSolution(extension, center, width, speed, time, x)) },
          { name: '端点 x = 0', points: boundary, style: 'dashed' },
        ] },
      ],
      readings: [
        { label: '端点位移 u(0,t)', value: decimal(halfLineSolution(extension, center, width, speed, time, 0)) },
        { label: '反射系数', value: extension === 'odd' ? '−1（反相）' : '+1（同相）' },
        { label: '右行脉冲中心 x₀ + ct', value: decimal(center + travelled) },
        { label: '左行或反射脉冲中心', value: decimal(Math.abs(center - travelled)) + (reflected ? '（已反射）' : '（尚未到达端点）') },
        { label: '反射时刻 x₀/c', value: decimal(center / speed) },
      ],
      message: extension === 'odd'
        ? '奇延拓使延拓后的初值关于 x = 0 反对称，两个行波在端点处的位移始终相消，因此 u(0,t)=0，反射波反相。'
        : '偶延拓使延拓后的初值关于 x = 0 对称，两个行波在端点处的斜率始终相消，因此 u_x(0,t)=0，反射波同相。',
    }
  },
} satisfies ExperimentDefinition
