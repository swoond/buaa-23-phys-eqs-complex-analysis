import { lazy, Suspense, useId, useMemo, useState } from 'react'
import { defaultValues, experiments } from './registry'
import type { ExperimentDefinition, ExperimentOutput, ParameterValues, VectorOutput } from './types'
import { Icon } from '../../components/Icon'

const VectorPlot = lazy(() => import('../../experiments/VectorPlot'))
const GridPlot = lazy(() => import('../../experiments/GridPlot'))
const CurvePlot = lazy(() => import('../../experiments/CurvePlot'))
const decimal = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 4, useGrouping: false })
const format = (value: number) => decimal.format(Object.is(value, -0) ? 0 : value)

function ExperimentPanel({ definition }: { definition: ExperimentDefinition }) {
  const [values, setValues] = useState(() => defaultValues(definition))
  const inputGroup = useId()
  const result = useMemo((): { output?: ExperimentOutput; error?: string } => {
    try {
      return { output: definition.compute(values) }
    } catch (error) {
      return { error: error instanceof Error ? error.message : '计算失败。' }
    }
  }, [definition, values])
  const output = result.output
  const error = result.error ?? output?.error
  const update = (id: string, value: ParameterValues[string]) => setValues(current => ({ ...current, [id]: value }))
  const controls = <div className={'experiment-controls' + (output?.kind !== 'vectors' ? ' grid-controls' : '')}>
    {definition.parameters.map(parameter => {
      const controlId = inputGroup + parameter.id
      const value = values[parameter.id]
      if (parameter.kind === 'choice') return <label key={parameter.id} htmlFor={controlId}>
        <span>{parameter.label}</span>
        <select id={controlId} value={value} onChange={event => update(parameter.id, event.target.value)}>
          {parameter.choices.map(choice => <option key={choice.value} value={choice.value}>{choice.label}</option>)}
        </select>
      </label>
      const inactive = parameter.disabled?.(values)
      return <label key={parameter.id} htmlFor={controlId} className={inactive ? 'inactive-control' : undefined}>
        <span>{parameter.label}<output htmlFor={controlId}>{value}</output></span>
        <input id={controlId} type="range" min={parameter.min} max={parameter.max} step={parameter.step}
          disabled={inactive} value={value} onChange={event => update(parameter.id, event.target.valueAsNumber)} />
      </label>
    })}
  </div>

  return <section className="experiment" aria-label={definition.title}>
    <header className="experiment-header">
      <div className="experiment-mark"><Icon name="flask" /></div>
      <div><h3>{definition.title}</h3><p>{definition.description}</p></div>
      <button className="small-button" type="button" onClick={() => setValues(defaultValues(definition))}>
        <Icon name="reset" /> 重置
      </button>
    </header>
    {output?.kind === 'vectors' ? <div className="experiment-workbench">
      <div className="plot-frame">
        <Suspense fallback={<p className="plot-loading" role="status">正在加载复平面图…</p>}>
          <VectorPlot vectors={output.vectors} />
        </Suspense>
      </div>
      {controls}
    </div> : controls}
    {error && <p className="experiment-error" role="alert">{error}</p>}
    {output?.kind === 'vectors' && <VectorMetrics output={output} />}
    {output?.kind === 'grid' && <>
      <Suspense fallback={<p className="plot-loading" role="status">正在加载映射网格…</p>}>
        <GridPlot output={output} />
      </Suspense>
      <table className="metrics" aria-label="探针坐标">
        <thead><tr><th scope="col">探针</th><th scope="col">实部</th><th scope="col">虚部</th></tr></thead>
        <tbody>
          <tr><th scope="row">输入 z</th><td>{format(output.probe.input.x)}</td><td>{format(output.probe.input.y)}</td></tr>
          <tr className="result-row"><th scope="row">像点 w</th><td>{format(output.probe.image.x)}</td><td>{format(output.probe.image.y)}</td></tr>
        </tbody>
      </table>
    </>}
    {output?.kind === 'curves' && <>
      <Suspense fallback={<p className="plot-loading" role="status">正在加载实验图形…</p>}>
        <CurvePlot panels={output.panels} modeMap={output.modeMap} />
      </Suspense>
      <dl className="curve-readings">{output.readings.map(({ label, value }) => <div key={label}>
        <dt>{label}</dt><dd>{value}</dd>
      </div>)}</dl>
    </>}
    <p className="experiment-observation"><Icon name="spark" /><span>{output?.message || definition.observation}</span></p>
  </section>
}

function VectorMetrics({ output }: { output: VectorOutput }) {
  return <div className="metrics-scroll">
      <table className="metrics" aria-label="复数计算结果">
        <thead><tr><th scope="col">向量</th><th scope="col">实部</th><th scope="col">虚部</th><th scope="col">模</th><th scope="col">主幅角</th></tr></thead>
        <tbody>{output.metrics.map(metric => <tr key={metric.id} className={metric.id === 'result' ? 'result-row' : undefined}>
          <th scope="row">{metric.name}</th><td>{format(metric.point.x)}</td><td>{format(metric.point.y)}</td>
          <td>{format(metric.modulus)}</td><td>{metric.angle === null ? '无定义' : format(metric.angle) + ' rad'}</td>
        </tr>)}</tbody>
      </table>
    </div>
}

export function Experiment({ id }: { id: string }) {
  const definition = experiments.get(id)
  if (!definition) return <p role="alert">实验配置缺失。</p>
  return <ExperimentPanel definition={definition} key={id} />
}
