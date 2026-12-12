export interface NumericParameter {
  kind: 'number'
  id: string
  label: string
  initial: number
  min: number
  max: number
  step: number
  disabled?: (values: ParameterValues) => boolean
}

export interface ChoiceParameter {
  kind: 'choice'
  id: string
  label: string
  initial: string
  choices: { value: string; label: string }[]
}

export type Parameter = NumericParameter | ChoiceParameter
export type ParameterValues = Record<string, number | string>
export interface Point { x: number; y: number }
export interface Vector { id: string; name: string; end: Point; from?: Point }
interface ExperimentFeedback {
  message: string
  error?: string
}

export interface VectorOutput extends ExperimentFeedback {
  kind: 'vectors'
  vectors: Vector[]
  metrics: { id: string; name: string; point: Point; modulus: number; angle: number | null }[]
}

export interface GridLine { family: 'horizontal' | 'vertical'; coordinate: number; points: Point[] }
export interface GridOutput extends ExperimentFeedback {
  kind: 'grid'
  input: GridLine[]
  image: GridLine[]
  probe: { input: Point; image: Point }
}

export interface Curve {
  name: string
  points: (Point | null)[]
  style?: 'line' | 'dashed' | 'markers'
  fillToZero?: boolean
}

export interface CurvePanel {
  title: string
  xLabel: string
  yLabel: string
  equalAxes?: boolean
  yRange?: [number, number]
  curves: Curve[]
}

export interface CurveOutput extends ExperimentFeedback {
  kind: 'curves'
  panels: CurvePanel[]
  modeMap?: {
    geometry: 'sphere' | 'disk'
    profile: Point[]
    nodes: number[]
    probe: Point
  }
  readings: { label: string; value: string }[]
}

export type ExperimentOutput = VectorOutput | GridOutput | CurveOutput

export interface ExperimentDefinition {
  id: string
  title: string
  description: string
  observation: string
  offline: boolean
  parameters: Parameter[]
  compute: (values: ParameterValues) => ExperimentOutput
}
