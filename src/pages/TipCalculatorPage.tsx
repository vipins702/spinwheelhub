import React, { useState } from 'react'
import CalculatorLayout, { SliderField, ListWheel } from '../components/CalculatorLayout'
import { tipCalculator } from '../data/calculators'
import { splitBill } from '../utils/calc'

const money = (n: number) => `$${n.toFixed(2)}`

const TipCalculatorPage: React.FC = () => {
  const [bill, setBill] = useState(60)
  const [tip, setTip] = useState(18)
  const [people, setPeople] = useState(2)
  const [roundUp, setRoundUp] = useState(false)
  const [mode, setMode] = useState<'payer' | 'tip'>('payer')
  const result = splitBill(bill, tip, people, roundUp)

  return (
    <CalculatorLayout page={tipCalculator}>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-5 space-y-5 self-start">
          <SliderField id="bill" label="Bill amount" prefix="$" value={bill} min={0} max={500} step={1} onChange={setBill} />
          <SliderField id="tip" label="Tip" suffix="%" value={tip} min={0} max={40} onChange={setTip} />
          <div className="flex flex-wrap gap-2">
            {[10, 15, 18, 20, 25].map(p => (
              <button key={p} onClick={() => setTip(p)} aria-pressed={tip === p}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${tip === p ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 text-gray-700 hover:border-purple-400'}`}>
                {p}%
              </button>
            ))}
          </div>
          <SliderField id="people" label="People" value={people} min={1} max={20} onChange={v => setPeople(Math.max(1, Math.floor(v)))} />
          <label className="flex items-center gap-2 text-gray-700">
            <input type="checkbox" checked={roundUp} onChange={e => setRoundUp(e.target.checked)} className="accent-purple-600" />
            Round up each share to a whole dollar
          </label>

          <div className="rounded-xl bg-purple-600 text-white p-5 text-center" aria-live="polite">
            <p className="text-sm opacity-90">Each person pays</p>
            <p className="text-4xl font-bold">{money(result.perPerson)}</p>
            <div className="flex justify-around mt-3 text-sm">
              <p>Tip<br /><strong className="text-lg">{money(result.tip)}</strong></p>
              <p>Total<br /><strong className="text-lg">{money(result.total)}</strong></p>
            </div>
            {result.extra >= 0.005 && <p className="text-xs mt-2 opacity-90">Rounding adds {money(result.extra)} to the total.</p>}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Or let the wheel decide</h2>
          <div className="flex gap-2 mb-3">
            {([['payer', 'Who pays?'], ['tip', 'Pick the tip']] as const).map(([value, label]) => (
              <button key={value} onClick={() => setMode(value)} aria-pressed={mode === value}
                className={`px-4 py-2 rounded-lg font-semibold text-sm ${mode === value ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                {label}
              </button>
            ))}
          </div>
          {mode === 'payer' ? (
            <ListWheel key="payer" label="Names, one per line" initial={['Alex', 'Sam', 'Jordan', 'Taylor']} />
          ) : (
            <ListWheel key="tip" label="Tip choices" initial={['15%', '18%', '20%', '22%', '25%']}
              onResult={text => { const n = parseFloat(text); if (n >= 0) setTip(n) }} />
          )}
        </div>
      </div>
    </CalculatorLayout>
  )
}

export default TipCalculatorPage
