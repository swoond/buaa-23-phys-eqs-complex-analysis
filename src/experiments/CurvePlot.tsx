import { useEffect, useRef, useState } from 'react'
import * as Plotly from 'plotly.js-basic-dist-min'
import type { Data, Layout } from 'plotly.js'
import type { CurveOutput, CurvePanel } from '../engines/experiment/types'
import ModeMap from './ModeMap'

const colors = ['#007454', '#3858be', '#ad4c28', '#73519b']

function CurveFigure({ panel }: { panel: CurvePanel }) {
  const graph = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const element = graph.current
    if (!element) return
    let live = true
    const traces: Data[] = panel.curves.map(({ name, points, style, fillToZero }, index) => ({
      type: 'scatter',
      mode: style === 'markers' ? 'markers' : 'lines',
      name,
      x: points.map(point => point?.x ?? null),
      y: points.map(point => point?.y ?? null),
      line: { color: colors[index % colors.length], width: 2, dash: style === 'dashed' ? 'dash' : 'solid' },
      marker: { size: 8, color: colors[index % colors.length] },
      fill: fillToZero ? 'tozeroy' : undefined,
      connectgaps: false,
    }))
    const axis = { fixedrange: true, gridcolor: '#dfe8df', zerolinecolor: '#82978b', automargin: true }
    const layout: Partial<Layout> = {
      margin: { t: 10, r: 14, b: 44, l: 48 },
      plot_bgcolor: '#f6faf6',
      paper_bgcolor: '#f6faf6',
      font: { color: '#284c3e', size: 12 },
      xaxis: { ...axis, title: { text: panel.xLabel } },
      yaxis: { ...axis, title: { text: panel.yLabel }, range: panel.yRange, ...(panel.equalAxes ? { scaleanchor: 'x', scaleratio: 1 } : {}) },
      showlegend: false,
    }
    void Plotly.react(element, traces, layout, { displayModeBar: false, responsive: true, scrollZoom: false })
      .then(() => { if (live) setFailed(false) })
      .catch(() => { if (live) setFailed(true) })
    return () => { live = false }
  }, [panel])
  useEffect(() => {
    const element = graph.current
    if (element) return () => { Plotly.purge(element) }
  }, [])
  return <figure className="plot-frame grid-plane">
    <figcaption>{panel.title}</figcaption>
    {failed && <p role="alert" className="plot-fault">绘图失败。可查阅下方数值和实验说明。</p>}
    <div className="curve-plot" ref={graph} role="img" aria-label={panel.title + ' · ' + panel.xLabel + ' 与 ' + panel.yLabel} />
    <div className="plot-legend" aria-label="曲线图例">
      {panel.curves.map((curve, index) => <span key={curve.name}>
        <i className={curve.style === 'dashed' ? 'curve-dashed' : undefined} style={{ color: colors[index % colors.length] }} />
        {curve.name}
      </span>)}
    </div>
  </figure>
}

export default function CurvePlot({ panels, modeMap }: Pick<CurveOutput, 'panels' | 'modeMap'>) {
  return <div className={modeMap ? 'curve-panels mode-pair' : 'curve-panels'}>
    {modeMap && <ModeMap {...modeMap} />}
    {panels.map(panel => <CurveFigure key={panel.title} panel={panel} />)}
  </div>
}
