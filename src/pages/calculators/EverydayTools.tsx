import React, { useRef, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Examples, NumField, Result, Segmented, Select, SliderField, Tool } from '../../components/calc/ui'
import { ageBetween, evaluate, fmt, parseDay, usd } from '../../utils/calcMath'

// ---------- Everyday calculator ----------
const keys = ['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '%', '=']

export const BasicCalculator: React.FC = () => {
  const [sum, setSum] = useState('')
  const [history, setHistory] = useState<[string, string][]>([])
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)

  let live = ''
  try { if (/[\d)%π]$/.test(sum) && /[^\d.]/.test(sum)) live = fmt(evaluate(sum), 10) } catch { /* the sum is not finished yet */ }

  const press = (key: string) => {
    setError('')
    if (key === 'C') setSum('')
    else if (key === '⌫') setSum(s => s.slice(0, -1))
    else if (key === '=') {
      if (!sum) return
      try {
        const answer = String(evaluate(sum))
        setHistory(h => [[sum, answer] as [string, string], ...h].slice(0, 8))
        setSum(answer)
      } catch { setError('Check the sum. Something is missing or it divides by zero.') }
    } else setSum(s => s + key)
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:justify-center">
      <div className="calc-result mx-auto w-full max-w-md rounded-3xl p-4 sm:p-5">
        <div className="mb-4 rounded-2xl border border-violet-200 bg-gradient-to-br from-white to-violet-50 p-4 text-right text-slate-900 shadow-inner">
          <input
            ref={input} value={sum} aria-label="Sum" inputMode="none" placeholder="0" autoComplete="off" spellCheck={false}
            onChange={e => { setError(''); setSum(e.target.value.replace(/\*/g, '×').replace(/\//g, '÷').replace(/[^\d.+\-−×÷()%^√πe]/gi, '')) }}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); press('=') } else if (e.key === 'Escape') press('C') }}
            className="w-full bg-transparent text-right text-3xl font-semibold tabular-nums text-slate-900 outline-none placeholder:text-slate-400"
          />
          <p className="mt-1 h-6 text-violet-700 tabular-nums" aria-live="polite">{error ? <span className="text-sm text-amber-700">{error}</span> : live && `= ${live}`}</p>
        </div>
        <div className="mb-2 grid grid-cols-4 gap-2">
          {['√', '^', 'π', '⌫'].map(k => (
            <button key={k} type="button" onClick={() => press(k)} aria-label={{ '√': 'Square root', '^': 'Power', 'π': 'Pi', '⌫': 'Delete last' }[k]}
              className="rounded-xl border border-violet-100 bg-white py-2.5 text-lg font-medium text-violet-700 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 active:scale-95">{k}</button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {keys.map(k => (
            <button key={k} type="button" onClick={() => press(k)}
              className={`rounded-xl py-4 text-xl font-semibold shadow-sm transition active:scale-95 ${k === '=' ? 'bg-violet-600 text-white hover:bg-violet-700' : '÷×−+'.includes(k) ? 'bg-violet-100 text-violet-800 hover:bg-violet-200' : /\d|\./.test(k) ? 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-900/5 md:p-6">
        <h2 className="mb-3 text-lg font-bold text-gray-900">History</h2>
        {history.length === 0
          ? <p className="text-gray-600">Your last eight answers appear here. Tap one to use it again.</p>
          : (
            <ul className="divide-y divide-gray-100">
              {history.map(([s, a], i) => (
                <li key={i}>
                  <button type="button" onClick={() => { setSum(a); input.current?.focus() }} className="w-full rounded-lg px-2 py-2.5 text-left hover:bg-violet-50">
                    <span className="block break-words text-sm text-gray-500">{s}</span>
                    <span className="block break-words text-lg font-bold tabular-nums text-gray-900">{a}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        <div className="mt-5"><Examples items={[['80 − 25%', () => setSum('80−25%')], ['(12 + 8) × 3', () => setSum('(12+8)×3')], ['√144', () => setSum('√144')], ['2^10', () => setSum('2^10')]]} /></div>
        <p className="mt-4 text-sm text-gray-500">On a computer, click the display and type. Enter works out the answer and Escape clears it.</p>
      </div>
    </div>
  )
}

// ---------- Percentage ----------
type PercentMode = 'of' | 'whole' | 'what' | 'change' | 'adjust'

export const PercentageCalculator: React.FC = () => {
  const [mode, setMode] = useState<PercentMode>('of')
  const [a, setA] = useState(20)
  const [b, setB] = useState(150)

  const m = {
    of: {
      la: 'Percent', sa: '%', lb: 'Of this number', answer: a / 100 * b, unit: '',
      label: `${fmt(a)}% of ${fmt(b)} is`, steps: [`Turn the percent into a decimal: ${fmt(a)} ÷ 100 = ${fmt(a / 100, 6)}.`, `Multiply: ${fmt(a / 100, 6)} × ${fmt(b)} = ${fmt(a / 100 * b)}.`]
    },
    whole: {
      la: 'This number', sa: '', lb: 'Is this percent', answer: a / b * 100, unit: '',
      label: `${fmt(a)} is ${fmt(b)}% of`, steps: [`Turn the percent into a decimal: ${fmt(b)} ÷ 100 = ${fmt(b / 100, 6)}.`, `Divide the part by it: ${fmt(a)} ÷ ${fmt(b / 100, 6)} = ${fmt(a / b * 100)}.`]
    },
    what: {
      la: 'Part', sa: '', lb: 'Whole', answer: a / b * 100, unit: '%',
      label: `${fmt(a)} out of ${fmt(b)} is`, steps: [`Divide the part by the whole: ${fmt(a)} ÷ ${fmt(b)} = ${fmt(a / b, 6)}.`, `Multiply by 100 to get ${fmt(a / b * 100)}%.`]
    },
    change: {
      la: 'Old value', sa: '', lb: 'New value', answer: (b - a) / Math.abs(a) * 100, unit: '%',
      label: b >= a ? 'Increase of' : 'Decrease of', steps: [`Find the difference: ${fmt(b)} − ${fmt(a)} = ${fmt(b - a)}.`, `Divide by the old value: ${fmt(b - a)} ÷ ${fmt(Math.abs(a))} = ${fmt((b - a) / Math.abs(a), 6)}.`, `Multiply by 100 to get ${fmt((b - a) / Math.abs(a) * 100)}%.`]
    },
    adjust: {
      la: 'Percent (use minus for off)', sa: '%', lb: 'Starting number', answer: b * (1 + a / 100), unit: '',
      label: `${fmt(b)} ${a < 0 ? 'minus' : 'plus'} ${fmt(Math.abs(a))}% is`, steps: [`Find ${fmt(Math.abs(a))}% of ${fmt(b)}: ${fmt(Math.abs(b * a / 100))}.`, `${a < 0 ? 'Take it away' : 'Add it'}: ${fmt(b)} ${a < 0 ? '−' : '+'} ${fmt(Math.abs(b * a / 100))} = ${fmt(b * (1 + a / 100))}.`]
    }
  }[mode]
  const show = mode === 'change' ? Math.abs(m.answer) : m.answer
  const share = mode === 'of' ? a : mode === 'whole' ? b : mode === 'what' ? m.answer : NaN

  const go = (next: PercentMode, x: number, y: number) => { setMode(next); setA(x); setB(y) }

  return (
    <Tool
      inputs={<>
        <Select label="What do you want to find?" value={mode}
          onChange={v => { const n = v as PercentMode; const d = { of: [20, 150], whole: [30, 20], what: [45, 60], change: [80, 100], adjust: [-25, 80] }[n]; go(n, d[0], d[1]) }}
          options={[['of', 'What is X% of a number?'], ['whole', 'X is a percent of what number?'], ['what', 'X is what percent of Y?'], ['change', 'Percent change between two numbers'], ['adjust', 'Add or take off a percent']]} />
        <div className="grid grid-cols-2 gap-4 items-end">
          <NumField label={m.la} value={a} onChange={setA} suffix={m.sa} />
          <NumField label={m.lb} value={b} onChange={setB} suffix={mode === 'whole' ? '%' : ''} />
        </div>
        <Examples items={[['25% off $80', () => go('adjust', -25, 80)], ['45 out of 60', () => go('what', 45, 60)], ['30 is 20% of what?', () => go('whole', 30, 20)], ['$50 to $65', () => go('change', 50, 65)]]} />
      </>}
      result={
        <Result label={m.label} value={`${fmt(show)}${m.unit}`} error={Number.isFinite(m.answer) ? '' : 'You cannot divide by zero. Change the numbers.'}>
          {Number.isFinite(share) && share >= 0 && (
            <div>
              <div className="h-4 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all" style={{ width: `${Math.min(100, share)}%` }} /></div>
              <p className="mt-2 text-sm text-gray-300">{share <= 100 ? `The gold part is ${fmt(share, 1)}% of the bar.` : 'More than the whole bar.'}</p>
            </div>
          )}
        </Result>
      }
      steps={Number.isFinite(m.answer) ? m.steps : []}
    />
  )
}

// ---------- Age ----------
const longDate = (d: Date) => d.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

export const AgeCalculator: React.FC = () => {
  const [born, setBorn] = useState('2000-06-15')
  const [on, setOn] = useState(isoToday)
  const birth = parseDay(born)
  const day = parseDay(on)
  const ok = birth && day && birth <= day
  const age = ok ? ageBetween(birth, day) : null
  const dateBox = 'w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-lg text-gray-900 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100'

  return (
    <Tool
      inputs={<>
        <label className="block text-sm font-semibold text-gray-700">Date of birth
          <input type="date" value={born} onChange={e => setBorn(e.target.value)} className={`${dateBox} mt-1.5`} />
        </label>
        <label className="block text-sm font-semibold text-gray-700">Age on this date
          <input type="date" value={on} onChange={e => setOn(e.target.value)} className={`${dateBox} mt-1.5`} />
        </label>
        <Examples items={[['Today', () => setOn(isoToday())], ['Next New Year', () => setOn(`${new Date().getFullYear() + 1}-01-01`)], ['Born on Feb 29, 2004', () => setBorn('2004-02-29')]]} />
      </>}
      result={
        <Result label="Age" error={!birth || !day ? 'Pick both dates.' : !ok ? 'The birth date is after the other date.' : ''}
          value={age ? `${age.years} years` : ''}
          note={age && `${age.months} month${age.months === 1 ? '' : 's'} and ${age.days} day${age.days === 1 ? '' : 's'}`}
          rows={age && birth ? [
            ['Born on', longDate(birth)],
            ['Total months', fmt(age.totalMonths)],
            ['Total weeks', `${fmt(Math.floor(age.totalDays / 7))} and ${age.totalDays % 7} days`],
            ['Total days', fmt(age.totalDays)],
            ['Next birthday', age.daysToBirthday === 0 ? 'That day!' : `${age.daysToBirthday} days away`]
          ] : []}>
          {age && (
            <div>
              <div className="h-4 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" style={{ width: `${100 - Math.min(365, age.daysToBirthday) / 365 * 100}%` }} /></div>
              <p className="mt-2 text-sm text-gray-300">{age.daysToBirthday === 0 ? `Happy birthday number ${age.turning}!` : `On the way to ${age.turning}: ${longDate(age.nextBirthday)}`}</p>
            </div>
          )}
        </Result>
      }
      steps={age ? [
        `Count the full years from the birth date: ${age.years}.`,
        `Count the full months after the last birthday: ${age.months}.`,
        `Count the days left over: ${age.days}.`,
        `Counted another way, that is ${fmt(age.totalDays)} days, with leap years included.`
      ] : []}
    />
  )
}

// ---------- Square footage ----------
type Room = { id: number; name: string; shape: 'rect' | 'circle' | 'triangle'; a: number; b: number }
const toFeet: Record<string, number> = { ft: 1, in: 1 / 12, yd: 3, m: 1 / 0.3048, cm: 1 / 30.48 }

export const SquareFootageCalculator: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>([{ id: 1, name: 'Living room', shape: 'rect', a: 18, b: 14 }, { id: 2, name: 'Bedroom', shape: 'rect', a: 12, b: 11 }])
  const [unit, setUnit] = useState('ft')
  const [waste, setWaste] = useState(10)
  const [price, setPrice] = useState(3.5)
  const nextId = useRef(3)

  const area = (r: Room) => {
    const a = r.a * toFeet[unit]
    const b = r.b * toFeet[unit]
    return r.shape === 'rect' ? a * b : r.shape === 'triangle' ? a * b / 2 : Math.PI * (a / 2) ** 2
  }
  const total = rooms.reduce((s, r) => s + area(r), 0)
  const buy = total * (1 + waste / 100)
  const change = (id: number, patch: Partial<Room>) => setRooms(list => list.map(r => r.id === id ? { ...r, ...patch } : r))
  const biggest = Math.max(1, ...rooms.map(r => Math.max(r.a, r.shape === 'circle' ? r.a : r.b)))

  return (
    <Tool
      inputs={<>
        <Segmented label="Unit" value={unit} onChange={setUnit} options={[['ft', 'Feet'], ['in', 'Inches'], ['yd', 'Yards'], ['m', 'Meters'], ['cm', 'cm']]} />
        <div className="space-y-4">
          {rooms.map(r => (
            <div key={r.id} className="rounded-xl border border-gray-200 p-3">
              <div className="mb-3 flex items-center gap-2">
                <input aria-label="Area name" value={r.name} onChange={e => change(r.id, { name: e.target.value })} className="min-w-0 flex-1 rounded-lg px-2 py-1.5 font-semibold text-gray-900 hover:bg-gray-50" />
                <span className="text-sm font-semibold tabular-nums text-violet-700">{fmt(area(r), 1)} sq ft</span>
                {rooms.length > 1 && <button type="button" aria-label={`Remove ${r.name}`} onClick={() => setRooms(l => l.filter(x => x.id !== r.id))} className="p-2 text-gray-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>}
              </div>
              <div className="grid grid-cols-3 gap-2 items-end">
                <Select label="Shape" value={r.shape} onChange={v => change(r.id, { shape: v as Room['shape'] })} options={[['rect', 'Rectangle'], ['circle', 'Circle'], ['triangle', 'Triangle']]} />
                <NumField label={r.shape === 'rect' ? 'Length' : r.shape === 'circle' ? 'Diameter' : 'Base'} value={r.a} min={0} onChange={a => change(r.id, { a })} />
                {r.shape !== 'circle' && <NumField label={r.shape === 'rect' ? 'Width' : 'Height'} value={r.b} min={0} onChange={b => change(r.id, { b })} />}
              </div>
            </div>
          ))}
        </div>
        <button type="button" disabled={rooms.length >= 12}
          onClick={() => setRooms(l => [...l, { id: nextId.current++, name: `Area ${l.length + 1}`, shape: 'rect', a: 10, b: 10 }])}
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-violet-300 py-3 font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-40">
          <Plus className="h-4 w-4" /> Add another area
        </button>
        <SliderField id="waste" label="Extra for cuts and waste" suffix="%" value={waste} min={0} max={25} onChange={setWaste} />
        <NumField label="Price per square foot (optional)" prefix="$" value={price} min={0} onChange={setPrice} />
      </>}
      result={
        <Result label="Total area" value={`${fmt(total, 2)} sq ft`}
          rows={[['Square meters', fmt(total * 0.09290304, 2)], ['Square yards', fmt(total / 9, 2)], [`Buy, with ${fmt(waste)}% extra`, `${fmt(buy, 1)} sq ft`], ['Material cost', usd(buy * price)]]}>
          <div className="flex flex-wrap items-end gap-3" aria-hidden="true">
            {rooms.map(r => {
              const w = Math.max(10, r.a / biggest * 110)
              const h = r.shape === 'circle' ? w : Math.max(10, r.b / biggest * 110)
              return (
                <div key={r.id}>
                  <div style={{ width: w, height: h, clipPath: r.shape === 'triangle' ? 'polygon(0 100%, 100% 100%, 50% 0)' : undefined }}
                    className={`border-2 border-amber-300 bg-amber-300/20 ${r.shape === 'circle' ? 'rounded-full' : r.shape === 'triangle' ? '!bg-amber-300/60 !border-0' : 'rounded'}`} />
                  <p className="mt-1 max-w-[110px] truncate text-xs text-gray-300">{r.name}</p>
                </div>
              )
            })}
          </div>
        </Result>
      }
      steps={[
        ...rooms.slice(0, 5).map(r => r.shape === 'rect' ? `${r.name}: ${fmt(r.a)} × ${fmt(r.b)} ${unit} = ${fmt(area(r), 2)} sq ft.` : r.shape === 'triangle' ? `${r.name}: ${fmt(r.a)} × ${fmt(r.b)} ÷ 2 ${unit} = ${fmt(area(r), 2)} sq ft.` : `${r.name}: 3.1416 × (${fmt(r.a)} ÷ 2)² ${unit} = ${fmt(area(r), 2)} sq ft.`),
        `Add every area together: ${fmt(total, 2)} sq ft.`,
        `Add ${fmt(waste)}% for cuts: ${fmt(total, 2)} × ${fmt(1 + waste / 100)} = ${fmt(buy, 1)} sq ft to buy.`
      ]}
    />
  )
}
