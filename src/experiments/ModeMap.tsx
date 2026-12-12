import { useId } from 'react'
import type { CurveOutput } from '../engines/experiment/types'

type MapData = NonNullable<CurveOutput['modeMap']>

// 两幅图使用同一个色标，零值为米白色。
function color(value: number) {
  const fraction = Math.min(1, Math.abs(value))
  const zero = [250, 250, 242]
  const end = value > 0 ? [0, 110, 88] : [185, 63, 23]
  const channels = end.map((limit, i) => Math.round(zero[i] + (limit - zero[i]) * fraction))
  return 'rgb(' + channels.join(',') + ')'
}

export default function ModeMap({ geometry, profile, nodes, probe }: MapData) {
  const id = useId()
  const sphere = geometry === 'sphere'
  const title = sphere ? '球面正视图' : '圆膜俯视图'
  const stops = profile.map(({ x, y }) =>
    <stop key={x} offset={sphere ? (x + 1) / 2 : x} stopColor={color(y)} />)
  const contour = (at: number) => {
    const half = 100 * Math.sqrt(1 - at * at)
    return sphere
      ? <line x1={-half} x2={half} y1={-100 * at} y2={-100 * at} />
      : <circle r={100 * at} />
  }
  return <figure className="plot-frame grid-plane mode-map">
    <figcaption>{title}</figcaption>
    <svg viewBox="-124 -126 248 252" role="img"
      aria-label={title + '，' + nodes.length + (sphere ? ' 条零值纬圈' : ' 条内部节点圆') + '，探针坐标 ' + probe.x}>
      <defs>
        {sphere ? <linearGradient id={id} x1="0%" x2="0%" y1="100%" y2="0%">{stops}</linearGradient>
          : <radialGradient id={id}>{stops}</radialGradient>}
      </defs>
      <circle r="100" fill={'url(#' + id + ')'} stroke="#334c43" strokeWidth="1.2" />
      <g fontSize="11" textAnchor="middle" fill="#344e45">
        {sphere ? <>
          <text y="-108">北极 · 1</text><text y="117">南极 · −1</text>
          <g stroke="#173a32" opacity=".3" fill="none" strokeWidth=".85">
            <ellipse rx="51" ry="100" /><path d="M0 -100V100 M-100 0H100" />
          </g>
        </> : <>
          <text y="-108">外缘 · 1</text>
          <path d="M0 0H100" stroke="#26352e" strokeWidth="1" />
          <circle r="2" fill="white" />
        </>}
      </g>
      <g stroke="#3858be" strokeWidth="1.6" fill="none" strokeDasharray="4 3">
        {nodes.map(x => <g key={x}>{contour(x)}</g>)}
      </g>
      <g stroke="#192d25" fill="none" strokeWidth="1.3">{contour(probe.x)}</g>
      <circle cx={sphere ? 0 : 100 * probe.x} cy={sphere ? -100 * probe.x : 0}
        r="4" stroke="white" strokeWidth="1.5" fill="#ad4c28" />
    </svg>
    <div className="plot-legend">
      <span><i style={{ background: color(-1) }} />负</span>
      <span><i style={{ background: color(1) }} />正</span>
      <span><i className="curve-dashed" style={{ color: '#3858be' }} />零点</span>
      <span><i style={{ background: '#192d25' }} />探针</span>
    </div>
  </figure>
}
