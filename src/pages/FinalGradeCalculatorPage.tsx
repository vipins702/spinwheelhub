import React, { useState } from 'react'
import CalculatorLayout, { SliderField, ListWheel } from '../components/CalculatorLayout'
import { gradeCalculator } from '../data/calculators'
import { neededOnFinal, courseGrade } from '../utils/calc'

const level = (needed: number) => {
  if (needed <= 0) return { name: 'Already secured', color: '#16a34a' }
  if (needed <= 60) return { name: 'Easy', color: '#22c55e' }
  if (needed <= 75) return { name: 'Very doable', color: '#84cc16' }
  if (needed <= 90) return { name: 'Work for it', color: '#f59e0b' }
  if (needed <= 100) return { name: 'Boss level', color: '#ea580c' }
  return { name: 'Out of reach', color: '#dc2626' }
}

const FinalGradeCalculatorPage: React.FC = () => {
  const [current, setCurrent] = useState(82)
  const [target, setTarget] = useState(85)
  const [weight, setWeight] = useState(30)
  const [guess, setGuess] = useState(80)
  const safeWeight = Math.min(100, Math.max(1, weight))
  const needed = neededOnFinal(current, target, safeWeight)
  const { name, color } = level(needed)

  return (
    <CalculatorLayout page={gradeCalculator}>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-5 space-y-5 self-start">
          <SliderField id="current" label="Current grade" suffix="%" value={current} min={0} max={110} onChange={setCurrent} />
          <SliderField id="target" label="Grade you want" suffix="%" value={target} min={0} max={100} onChange={setTarget} />
          <div className="flex flex-wrap gap-2">
            {([['A', 90], ['B', 80], ['C', 70], ['D', 60]] as const).map(([letter, value]) => (
              <button key={letter} onClick={() => setTarget(value)}
                className="px-3 py-1.5 rounded-lg text-sm font-semibold border border-gray-300 text-gray-700 hover:border-purple-400">
                {letter} ({value}%)
              </button>
            ))}
          </div>
          <SliderField id="weight" label="Final exam weight" suffix="%" value={weight} min={1} max={100} onChange={v => setWeight(Math.min(100, v))} />

          <div className="rounded-xl border-2 p-5 text-center" style={{ borderColor: color }} aria-live="polite">
            <p className="text-sm text-gray-600">You need on the final</p>
            <p className="text-5xl font-bold" style={{ color }}>{needed <= 0 ? '0%' : `${needed}%`}</p>
            <p className="font-bold mt-1" style={{ color }}>{name}</p>
            <div className="h-3 bg-gray-200 rounded-full mt-3 overflow-hidden" aria-hidden="true">
              <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(3, needed))}%`, background: color }} />
            </div>
            {needed > 100 && <p className="text-sm text-gray-700 mt-3">The best you can finish with is {courseGrade(current, 100, safeWeight)}%.</p>}
          </div>

          <SliderField id="guess" label="If I score" suffix="%" value={guess} min={0} max={100} onChange={setGuess} />
          <p className="text-gray-700">Your class grade would be <strong>{courseGrade(current, guess, safeWeight)}%</strong>.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Study wheel: what next?</h2>
          <ListWheel label="Topics, one per line" initial={['Chapter 1', 'Chapter 2', 'Old quizzes', 'Vocabulary', 'Practice problems', 'Class notes']} />
        </div>
      </div>
    </CalculatorLayout>
  )
}

export default FinalGradeCalculatorPage
