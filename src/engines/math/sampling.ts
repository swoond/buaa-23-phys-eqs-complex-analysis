import type { Point } from '../experiment/types'

export function sample(from: number, to: number, steps: number, value: (x: number) => number): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = from + (to - from) * i / steps
    return { x, y: value(x) }
  })
}

export function trapezoid(points: Point[]): number {
  return points.slice(1).reduce((sum, point, index) => {
    const previous = points[index]
    return sum + (point.x - previous.x) * (point.y + previous.y) / 2
  }, 0)
}

export function decimal(value: number, places = 4): string {
  return Number(value.toFixed(places)).toString()
}
