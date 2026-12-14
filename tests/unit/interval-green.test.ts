import { describe, expect, it } from 'vitest'
import { sample, trapezoid } from '../../src/engines/math/sampling'
import { greenKernel, greenSeries, intervalGreen } from '../../src/experiments/interval-green'

describe('两端零温的单位杆格林函数', () => {
  it('满足边界、互易性和单位源斜率跳跃，积分恢复均匀源解', () => {
    for (const source of [0.05, 0.23, 0.5, 0.95]) {
      const g = (x: number) => greenKernel(x, source)
      expect(g(0)).toBe(0)
      expect(g(1)).toBe(0)
      expect(g(0.37)).toBe(greenKernel(source, 0.37))
      const step = 0.01
      const left = (g(source) - g(source - step)) / step
      const right = (g(source + step) - g(source)) / step
      expect(right - left).toBeCloseTo(-1, 12)
      expect(trapezoid(sample(0, 1, 100, g))).toBeCloseTo(source * (1 - source) / 2, 12)
    }
  })

  it('中点不激发偶模态，截断误差不超过绝对收敛级数的尾和上界', () => {
    expect(greenSeries(0.5, 0.5, 2)).toBeCloseTo(2 / Math.PI ** 2, 12)
    expect(greenSeries(0.5, 0.5, 3)).toBeCloseTo(20 / (9 * Math.PI ** 2), 12)
    for (const terms of [1, 3, 10, 40]) {
      for (const source of [0.05, 0.3, 0.5, 0.95]) {
        for (const x of [0, 0.17, source, 0.84, 1]) {
          const error = Math.abs(greenSeries(x, source, terms) - greenKernel(x, source))
          expect(error).toBeLessThanOrEqual(2 / (Math.PI ** 2 * terms))
        }
      }
    }
  })

  it('拒绝越界位置和非法项数', () => {
    const defaults = { source: 0.5, probe: 0.5, terms: 1 }
    for (const values of [{ source: 0 }, { probe: 1 }, { terms: 0 }, { terms: 1.5 }, { terms: 41 }]) {
      expect(() => intervalGreen.compute({ ...defaults, ...values })).toThrow(RangeError)
    }
  })
})
