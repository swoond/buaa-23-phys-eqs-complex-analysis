import type { GridLine, Point } from '../experiment/types'
import { calculateComplex } from './complex'

export const mapKinds = ['square', 'exponential', 'conjugate'] as const
export type MapKind = typeof mapKinds[number]
export const gridLimit = 2
export const gridSpacings = [0.5, 1] as const
export type GridSpacing = typeof gridSpacings[number]

export function mapComplex(z: Point, kind: MapKind): Point {
  if (![z.x, z.y].every(Number.isFinite)) throw new RangeError('请输入有限的坐标。')
  if (kind === 'square') return calculateComplex(z, z, 'multiply')
  if (kind === 'conjugate') return { x: z.x, y: -z.y }
  const radius = Math.exp(z.x)
  return { x: radius * Math.cos(z.y), y: radius * Math.sin(z.y) }
}

export function mapGrid(kind: MapKind, spacing: GridSpacing) {
  const steps = 64
  const samples = Array.from({ length: steps + 1 }, (_, i) => -gridLimit + 2 * gridLimit * i / steps)
  const input: GridLine[] = []
  for (let coordinate = -gridLimit; coordinate <= gridLimit; coordinate += spacing) {
    input.push(
      { family: 'horizontal', coordinate, points: samples.map(x => ({ x, y: coordinate })) },
      { family: 'vertical', coordinate, points: samples.map(y => ({ x: coordinate, y })) },
    )
  }
  const image = input.map(line => ({ ...line, points: line.points.map(point => mapComplex(point, kind)) }))
  return { input, image }
}
