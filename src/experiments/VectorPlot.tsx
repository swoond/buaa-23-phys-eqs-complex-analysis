import type { Data, Layout } from 'plotly.js'
import type { Vector } from '../engines/experiment/types'
import { ComplexChart } from './ComplexChart'

const colors: Record<string, string> = { z: '#007454', w: '#395bc0', result: '#b65026', guide: '#738478' }

export default function VectorPlot({ vectors }: { vectors: Vector[] }) {
  const extent = Math.max(2, ...vectors.flatMap(({ end, from }) => [
    Math.abs(end.x), Math.abs(end.y), Math.abs(from?.x ?? 0), Math.abs(from?.y ?? 0),
  ]))
  const traces: Data[] = vectors.map(({ id, name, end, from }) => ({
    type: 'scatter',
    mode: id === 'guide' ? 'lines' : 'lines+markers',
    name,
    x: [from?.x ?? 0, end.x],
    y: [from?.y ?? 0, end.y],
    line: { color: colors[id], width: id === 'guide' ? 1.5 : 2.5, dash: id === 'guide' ? 'dot' : 'solid' },
    marker: { size: [0, id === 'result' ? 10 : 8], color: colors[id] },
    showlegend: false,
    hoverinfo: 'skip',
  }))
  const annotations: Layout['annotations'] = vectors
    .filter(({ end, from }) => end.x !== (from?.x ?? 0) || end.y !== (from?.y ?? 0))
    .map(({ id, end, from }) => ({
      x: end.x, y: end.y, ax: from?.x ?? 0, ay: from?.y ?? 0,
      xref: 'x', yref: 'y', axref: 'x', ayref: 'y',
      text: '', showarrow: true, arrowhead: 2, arrowsize: 1, arrowwidth: 1.5, arrowcolor: colors[id],
    }))

  return <>
    <ComplexChart traces={traces} annotations={annotations} bound={Math.ceil(extent * 1.22)}
      className="vector-plot" label="复平面向量图。实部与虚部使用相同刻度，坐标列于下方表格。" />
    <div className="plot-legend" aria-label="图例">
      {vectors.map(vector => <span key={vector.id}><i style={{ backgroundColor: colors[vector.id] }} />{vector.name}</span>)}
    </div>
  </>
}
