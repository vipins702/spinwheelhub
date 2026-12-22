import React, { Suspense, lazy } from 'react'

// All calculators sit in their own file, so visitors who only want a wheel never download them.
// main.tsx and the prerender step call loadCalculators() first, which keeps the prerendered page
// on screen until the code is ready instead of flashing an empty one.
let Ready: React.ComponentType | null = null
export const loadCalculators = () => import('./index').then(m => { Ready = m.default; return m })
const Later = lazy(loadCalculators)

const CalculatorRoute: React.FC = () => Ready
  ? <Ready />
  : <Suspense fallback={<div className="calc-hero min-h-screen" />}><Later /></Suspense>

export default CalculatorRoute
