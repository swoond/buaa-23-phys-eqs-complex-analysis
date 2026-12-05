import type { ExperimentDefinition } from '../engines/experiment/types'
import { decimal, sample } from '../engines/math/sampling'

export function gaussianHeat(x: number, diffusionTime: number) {
  const widthSquared = 1 + 4 * diffusionTime
  return Math.exp(-(x ** 2) / widthSquared) / Math.sqrt(widthSquared)
}

export function gaussianHeatSpectrum(omega: number, diffusionTime: number) {
  return Math.sqrt(Math.PI) * Math.exp(-(omega ** 2) * (0.25 + diffusionTime))
}

const probeFrequency = 2

export const heatFourier: ExperimentDefinition = {
  id: 'heat-fourier',
  title: '同一次热扩散的时空曲线与频谱',
  description: '在全直线上扩散高斯初温，同步比较初始与当前的空间剖面和角频谱。',
  observation: '从 t = 0 开始增加时间或扩散系数。观察峰值降低、剖面变宽及高频衰减，同时比较零频与 ω = 2 的读数。',
  offline: true,
  parameters: [
    { kind: 'number', id: 'time', label: '时间 t（时间单位）', initial: 0.75, min: 0, max: 3, step: 0.05 },
    { kind: 'number', id: 'alpha', label: '扩散系数 α（长度²／时间）', initial: 0.4, min: 0.1, max: 1, step: 0.05 },
  ],
  compute(values) {
    const diffusionTime = Number(values.time) * Number(values.alpha)
    return {
      kind: 'curves',
      panels: [
        { title: '空间温度剖面', xLabel: '位置 x', yLabel: '温度 u', yRange: [0, 1.05], curves: [
          { name: '初温', points: sample(-10, 10, 240, x => gaussianHeat(x, 0)), style: 'dashed' },
          { name: '当前剖面', points: sample(-10, 10, 240, x => gaussianHeat(x, diffusionTime)) },
        ] },
        { title: '空间角频谱', xLabel: '角频率 ω', yLabel: '频谱 û', yRange: [0, 1.9], curves: [
          { name: '初始频谱', points: sample(-8, 8, 240, omega => gaussianHeatSpectrum(omega, 0)), style: 'dashed' },
          { name: '当前频谱', points: sample(-8, 8, 240, omega => gaussianHeatSpectrum(omega, diffusionTime)) },
          { name: '当前 ω = 2', points: [{ x: probeFrequency, y: gaussianHeatSpectrum(probeFrequency, diffusionTime) }], style: 'markers' },
        ] },
      ],
      readings: [
        { label: '温度峰值 u(0, t)', value: decimal(gaussianHeat(0, diffusionTime)) },
        { label: '空间标准差', value: decimal(Math.sqrt(0.5 + 2 * diffusionTime)) },
        { label: '全轴积分 = 零频 û(0, t)', value: '√π ≈ ' + decimal(gaussianHeatSpectrum(0, diffusionTime)) },
        { label: 'ω = 2 处保留的频谱比例', value: (100 * Math.exp(-(probeFrequency ** 2) * diffusionTime)).toPrecision(4) + '%' },
      ],
      message: '',
    }
  },
}
