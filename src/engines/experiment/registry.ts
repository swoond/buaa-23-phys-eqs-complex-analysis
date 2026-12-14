import { complexPlane } from '../../experiments/complex-plane'
import { complexGrid } from '../../experiments/complex-grid'
import { complexDerivative } from '../../experiments/complex-derivative'
import { complexPaths, residueContour } from '../../experiments/complex-integrals'
import { taylorSeries } from '../../experiments/taylor-series'
import { deltaPulse, fourierPulse, fourierSeries, laplacePoles } from '../../experiments/transforms'
import { heatRod, sturmOrthogonality, waveString } from '../../experiments/normal-modes'
import { besselZeros, legendrePolynomials } from '../../experiments/special-functions'
import { sphereLatitudes, membraneRings } from '../../experiments/axisymmetric-modes'
import { boundaryEigenmodes, steadyBoundaryTypes } from '../../experiments/boundary-problems'
import { characteristicLines } from '../../experiments/characteristics'
import { halfLineReflection } from '../../experiments/wave-reflection'
import { boundaryLifting, forcedModeResponse, modeResponseTypes, poissonRectangle } from '../../experiments/separation'
import { rootBranches } from '../../experiments/root-branches'
import { laurentAnnulus } from '../../experiments/laurent-annulus'
import { imageSource } from '../../experiments/image-source'
import { intervalGreen } from '../../experiments/interval-green'
import { heatFourier } from '../../experiments/heat-fourier'
import type { ExperimentDefinition, ParameterValues } from './types'

export const experiments = new Map<string, ExperimentDefinition>(
  [complexPlane, complexGrid, complexDerivative, complexPaths, taylorSeries, residueContour,
    fourierSeries, fourierPulse, deltaPulse, laplacePoles, heatRod, sturmOrthogonality, waveString,
    legendrePolynomials, besselZeros, steadyBoundaryTypes, boundaryEigenmodes, characteristicLines,
    halfLineReflection, forcedModeResponse, boundaryLifting, poissonRectangle, modeResponseTypes,
    rootBranches, laurentAnnulus, intervalGreen, imageSource, heatFourier, sphereLatitudes, membraneRings]
    .map(definition => [definition.id, definition]),
)

export function defaultValues(definition: ExperimentDefinition): ParameterValues {
  return Object.fromEntries(definition.parameters.map(parameter => [parameter.id, parameter.initial]))
}
