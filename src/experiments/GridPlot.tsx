import type { Data } from 'plotly.js'
import type { GridLine, GridOutput, Point } from '../engines/experiment/types'
import { ComplexChart } from './ComplexChart'

const colors = { horizontal: '#167452', vertical: '#395bc0', probe: '#ba4e24' }

function GridPlane({ lines, point, title }: { lines: GridLine[]; point: Point; title: string }) {
  const traces: Data[] = lines.map(({ family, coordinate, points }) => ({
    type: 'scatter',
    mode: 'lines',
    x: points.map(({ x }) => x),
    y: points.map(({ y }) => y),
    name: (family === 'horizontal' ? 'y = ' : 'x = ') + coordinate,
    line: { color: colors[family], width: coordinate === 0 ? 2.3 : 1.25, dash: family === 'vertical' ? 'dash' : 'solid' },
    showlegend: false,
    hovertemplate: '%{fullData.name}<extra></extra>',
  }))
  traces.push({
    type: 'scatter',
    mode: 'markers',
    x: [point.x], y: [point.y],
    marker: { color: colors.probe, size: 12, line: { color: '#ffffff', width: 2 } },
    showlegend: false,
    hovertemplate: '(%{x:.4f}, %{y:.4f})<extra></extra>',
  })
  const extent = lines.reduce((bound, line) => line.points.reduce(
    (maximum, { x, y }) => Math.max(maximum, Math.abs(x), Math.abs(y)), bound,
  ), Math.max(Math.abs(point.x), Math.abs(point.y)))
  return <figure className="plot-frame grid-plane">
    <figcaption>{title}</figcaption>
    <ComplexChart traces={traces} bound={Math.max(2.25, Math.ceil(extent * 1.12 * 2) / 2)}
      className="grid-plot" label={title + '。实部和虚部各使用相同的刻度。'} />
  </figure>
}

export default function GridPlot({ output }: { output: GridOutput }) {
  return <>
    <div className="grid-planes">
      <GridPlane lines={output.input} point={output.probe.input} title="输入平面 z" />
      <GridPlane lines={output.image} point={output.probe.image} title="像平面 w" />
    </div>
    <div className="plot-legend grid-legend" aria-label="网格图例">
      <span><i className="legend-line" style={{ borderColor: colors.horizontal }} />横线 y 固定</span>
      <span><i className="legend-line dashed" style={{ borderColor: colors.vertical }} />竖线 x 固定</span>
      <span><i className="legend-dot" style={{ backgroundColor: colors.probe }} />探针</span>
    </div>
    <p className="grid-scale">两图各自选取显示范围，每幅图内横纵轴等比例。比较大小时请查看坐标刻度。</p>
  </>
}
