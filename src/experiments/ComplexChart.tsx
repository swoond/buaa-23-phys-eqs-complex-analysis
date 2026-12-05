import { useEffect, useRef, useState } from 'react'
import * as Plotly from 'plotly.js-basic-dist-min'
import type { Data, Layout } from 'plotly.js'

interface ComplexChartProps {
  traces: Data[]
  annotations?: Layout['annotations']
  bound: number
  className: string
  label: string
}

export function ComplexChart({ traces, annotations, bound, className, label }: ComplexChartProps) {
  const graph = useRef<HTMLDivElement>(null)
  const [fault, setFault] = useState(false)

  useEffect(() => {
    const element = graph.current
    if (!element) return
    let live = true
    const axis = {
      range: [-bound, bound],
      fixedrange: true,
      gridcolor: '#dfe8df',
      zerolinecolor: '#82978b',
      zerolinewidth: 1.5,
      tickfont: { color: '#4e6457', size: 11 },
    }
    const layout: Partial<Layout> = {
      autosize: true,
      margin: { t: 12, r: 18, b: 47, l: 49 },
      plot_bgcolor: '#f6faf6',
      paper_bgcolor: '#f6faf6',
      font: { color: '#284c3e', size: 12 },
      xaxis: { ...axis, title: { text: '实部 Re' }, constrain: 'domain' },
      yaxis: { ...axis, title: { text: '虚部 Im' }, scaleanchor: 'x', scaleratio: 1, constrain: 'domain' },
      annotations,
    }
    void Plotly.react(element, traces, layout, {
      displayModeBar: false, responsive: true, scrollZoom: false, doubleClick: false,
    }).then(() => {
      if (live) setFault(false)
    }).catch(() => {
      if (live) setFault(true)
    })
    return () => { live = false }
  }, [traces, annotations, bound])

  useEffect(() => {
    const element = graph.current
    if (element) return () => { Plotly.purge(element) }
  }, [])

  return <>
    {fault && <p role="alert" className="plot-fault">绘图失败。可通过下方数值核对计算结果。</p>}
    <div className={className} ref={graph} role="img" aria-label={label} />
  </>
}
