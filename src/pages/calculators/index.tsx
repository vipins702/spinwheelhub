import React from 'react'
import { useLocation } from 'react-router-dom'
import CalculatorLayout from '../../components/CalculatorLayout'
import { calculators } from '../../data/calculators'
import NotFoundPage from '../NotFoundPage'
import TipCalculatorPage from '../TipCalculatorPage'
import FinalGradeCalculatorPage from '../FinalGradeCalculatorPage'
import NetherPortalCalculatorPage from '../NetherPortalCalculatorPage'
import CalculatorsHubPage from './CalculatorsHubPage'
import { AgeCalculator, BasicCalculator, PercentageCalculator, SquareFootageCalculator } from './EverydayTools'
import { CdCalculator, LoanCalculator, RatioCalculator } from './MoneyTools'
import { GcfCalculator, LcmCalculator, MatrixCalculator, PythagoreanCalculator, SlopeCalculator, VolumeCalculator } from './MathTools'
import { AgRatioCalculator, BottleneckCalculator, CrclCalculator, CultistCircleCalculator, FantasyCalculator, MolarMassCalculator } from './ScienceAndGames'

const wholePages: Record<string, React.FC> = {
  '/calculators': CalculatorsHubPage,
  '/tip-calculator': TipCalculatorPage,
  '/final-grade-calculator': FinalGradeCalculatorPage,
  '/nether-portal-calculator': NetherPortalCalculatorPage
}

const toolFor: Record<string, React.FC> = {
  '/calculator': BasicCalculator,
  '/percentage-calculator': PercentageCalculator,
  '/age-calculator': AgeCalculator,
  '/square-footage-calculator': SquareFootageCalculator,
  '/loan-calculator': LoanCalculator,
  '/cd-calculator': CdCalculator,
  '/ratio-calculator': RatioCalculator,
  '/slope-calculator': SlopeCalculator,
  '/volume-calculator': VolumeCalculator,
  '/gcf-calculator': GcfCalculator,
  '/lcm-calculator': LcmCalculator,
  '/pythagorean-theorem-calculator': PythagoreanCalculator,
  '/matrix-multiplication-calculator': MatrixCalculator,
  '/molar-mass-calculator': MolarMassCalculator,
  '/ag-ratio-calculator': AgRatioCalculator,
  '/crcl-calculator': CrclCalculator,
  '/fantasy-football-calculator': FantasyCalculator,
  '/bottleneck-calculator': BottleneckCalculator,
  '/cultist-circle-calculator': CultistCircleCalculator
}

const CalculatorPages: React.FC = () => {
  const path = useLocation().pathname.replace(/\/+$/, '')
  const Whole = wholePages[path]
  if (Whole) return <Whole />
  const page = calculators.find(c => c.path === path)
  const ToolBody = toolFor[path]
  if (!page || !ToolBody) return <NotFoundPage />
  return <CalculatorLayout key={path} page={page}><ToolBody /></CalculatorLayout>
}

export default CalculatorPages
