import { describe, expect, it } from 'vitest'
import { mapComplex, mapGrid } from '../../src/engines/math/complex-map'
import { defaultValues } from '../../src/engines/experiment/registry'
import type { ParameterValues } from '../../src/engines/experiment/types'
import { complexGrid } from '../../src/experiments/complex-grid'

describe('复函数网格映射', () => {
  it('平方映射合并相反点，竖线的像满足抛物线方程', () => {
    expect(mapComplex({ x: 1, y: 1 }, 'square')).toEqual({ x: 0, y: 2 })
    expect(mapComplex({ x: -1, y: -1 }, 'square')).toEqual({ x: 0, y: 2 })
    const { image } = mapGrid('square', 0.5)
    const vertical = (a: number) => image.find(line => line.family === 'vertical' && line.coordinate === a)!
    for (const { x: u, y: v } of vertical(0.5).points) {
      expect(u).toBeCloseTo(0.25 - v * v, 12)
    }
    for (const { x: u, y: v } of vertical(0).points) {
      expect(u).toBeLessThanOrEqual(0)
      expect(Math.abs(v)).toBe(0)
    }
  })

  it('复指数将竖线映到定半径的圆上，将横线映到定方向的射线上', () => {
    const { image } = mapGrid('exponential', 1)
    const vertical = image.find(line => line.family === 'vertical' && line.coordinate === 1)!
    const horizontal = image.find(line => line.family === 'horizontal' && line.coordinate === -1)!
    for (const point of vertical.points) {
      expect(Math.hypot(point.x, point.y)).toBeCloseTo(Math.E, 12)
    }
    for (const point of horizontal.points) {
      expect(Math.atan2(point.y, point.x)).toBeCloseTo(-1, 12)
    }
    const first = mapComplex({ x: 1, y: 0.5 }, 'exponential')
    const next = mapComplex({ x: 1, y: 0.5 + 2 * Math.PI }, 'exponential')
    expect(next.x).toBeCloseTo(first.x, 12)
    expect(next.y).toBeCloseTo(first.y, 12)
  })

  it('共轭逐点反射，网格保留每条输入线和端点的对应关系', () => {
    const { input, image } = mapGrid('conjugate', 1)
    expect(input).toHaveLength(10)
    expect(image).toHaveLength(10)
    const index = input.findIndex(line => line.family === 'horizontal' && line.coordinate === 2)
    expect(input[index].points).toHaveLength(65)
    expect(input[index].points[0]).toEqual({ x: -2, y: 2 })
    expect(image[index].points[0]).toEqual({ x: -2, y: -2 })
    expect(image[index].points.at(-1)).toEqual({ x: 2, y: -2 })
  })

  it('实验拒绝无效函数、网格间距和探针参数', () => {
    const defaults = defaultValues(complexGrid)
    expect(complexGrid.compute(defaults).image).toHaveLength(18)
    const invalidParameters: ParameterValues[] = [
      { mapping: 'unknown' }, { spacing: '0' }, { probeReal: NaN }, { probeImaginary: 2.25 },
    ]
    for (const invalid of invalidParameters) {
      expect(() => complexGrid.compute({ ...defaults, ...invalid })).toThrow(RangeError)
    }
  })
})
