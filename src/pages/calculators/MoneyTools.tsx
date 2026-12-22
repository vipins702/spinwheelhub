import React, { useState } from 'react'
import { Donut, Examples, NumField, Result, Segmented, Select, SliderField, Tool } from '../../components/calc/ui'
import { cd, fmt, loan, simplifyRatio, usd } from '../../utils/calcMath'

const months = (n: number) => {
  const y = Math.floor(n / 12)
  const m = n % 12
  return [y && `${y} year${y > 1 ? 's' : ''}`, m && `${m} month${m > 1 ? 's' : ''}`].filter(Boolean).join(' ') || '0 months'
}

export const LoanCalculator: React.FC = () => {
  const [amount, setAmount] = useState(20000)
  const [rate, setRate] = useState(7)
  const [years, setYears] = useState(5)
  const [extra, setExtra] = useState(0)
  const n = Math.max(1, Math.round(years * 12))
  const { payment, base, faster } = loan(amount, rate, n, extra)
  const paid = extra > 0 ? faster : base
  const set = (a: number, r: number, y: number) => { setAmount(a); setRate(r); setYears(y); setExtra(0) }

  return (
    <Tool
      inputs={<>
        <SliderField id="amount" label="Loan amount" prefix="$" value={amount} min={0} max={500000} step={500} onChange={setAmount} />
        <SliderField id="rate" label="Interest rate per year" suffix="%" value={rate} min={0} max={36} step={0.05} onChange={v => setRate(Math.min(200, v))} />
        <SliderField id="years" label="Length in years" value={years} min={0.5} max={40} step={0.5} onChange={v => setYears(Math.min(60, v))} />
        <SliderField id="extra" label="Extra payment each month" prefix="$" value={extra} min={0} max={1000} step={10} onChange={setExtra} />
        <Examples items={[['Car: $30,000', () => set(30000, 7, 5)], ['Personal: $10,000', () => set(10000, 12, 3)], ['Home: $350,000', () => set(350000, 6.5, 30)]]} />
      </>}
      result={
        <Result label="Monthly payment" value={usd(payment)} note={`For ${months(n)}${extra > 0 ? `, plus ${usd(extra)} extra` : ''}`}
          rows={[
            ['Total interest', usd(paid.interest)],
            ['Total you repay', usd(amount + paid.interest)],
            ['Paid off in', months(paid.months)],
            ...(extra > 0 ? [['Interest saved', <span className="text-emerald-300">{usd(base.interest - faster.interest)}</span>], ['Finished sooner by', <span className="text-emerald-300">{months(base.months - faster.months)}</span>]] as [string, React.ReactNode][] : [])
          ]}>
          <Donut part={amount + paid.interest > 0 ? paid.interest / (amount + paid.interest) : 0} label="Interest share" caption="of what you repay is interest" />
        </Result>
      }
      steps={[
        `Monthly rate: ${fmt(rate)}% ÷ 12 = ${fmt(rate / 12, 4)}%.`,
        `Number of payments: ${n}.`,
        rate > 0 ? `Payment = amount × r ÷ (1 − (1 + r)^−${n}) = ${usd(payment)}.` : `With no interest, the payment is ${usd(amount)} ÷ ${n} = ${usd(payment)}.`,
        `In the first month, ${usd(amount * rate / 1200)} of that is interest and ${usd(payment - amount * rate / 1200)} pays down the loan.`
      ]}
      below={
        <details className="rounded-2xl border border-gray-200 bg-white p-5 text-gray-800">
          <summary className="cursor-pointer font-bold text-gray-900">See the loan year by year</summary>
          <div className="mt-4 max-h-96 overflow-auto">
            <table className="w-full min-w-[420px] text-right text-sm tabular-nums">
              <thead className="sticky top-0 bg-white text-gray-500"><tr><th className="py-2 text-left">Year</th><th>Interest</th><th>Paid off</th><th>Still owed</th></tr></thead>
              <tbody>{paid.years.map(y => (
                <tr key={y.year} className="border-t border-gray-100"><td className="py-2 text-left">{y.year}</td><td>{usd(y.interest)}</td><td>{usd(y.principal)}</td><td>{usd(y.balance)}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </details>
      }
    />
  )
}

export const CdCalculator: React.FC = () => {
  const [deposit, setDeposit] = useState(10000)
  const [rate, setRate] = useState(4)
  const [term, setTerm] = useState(12)
  const [kind, setKind] = useState<'apy' | '365' | '12' | '4' | '1'>('apy')
  const [penalty, setPenalty] = useState(3)
  const [tax, setTax] = useState(0)
  const n = Math.max(1, Math.round(term))
  const r = cd(deposit, rate, n, kind === 'apy' ? 'apy' : Number(kind))
  const cost = deposit * r.apy / 100 / 12 * penalty
  const bars = Array.from({ length: Math.min(12, n) }, (_, i) => Math.round((i + 1) * n / Math.min(12, n)))

  return (
    <Tool
      inputs={<>
        <SliderField id="deposit" label="Deposit" prefix="$" value={deposit} min={0} max={250000} step={500} onChange={setDeposit} />
        <SliderField id="cdrate" label={kind === 'apy' ? 'APY' : 'Interest rate (APR)'} suffix="%" value={rate} min={0} max={10} step={0.05} onChange={v => setRate(Math.min(50, v))} />
        <SliderField id="term" label="Term in months" value={term} min={1} max={60} onChange={v => setTerm(Math.min(240, v))} />
        <div className="flex flex-wrap gap-2">
          {[3, 6, 12, 18, 24, 60].map(t => (
            <button key={t} type="button" onClick={() => setTerm(t)} aria-pressed={t === term}
              className={`rounded-lg border px-3 py-1.5 text-sm font-semibold ${t === term ? 'border-violet-600 bg-violet-600 text-white' : 'border-gray-300 text-gray-700 hover:border-violet-400'}`}>{t < 24 && t !== 12 ? `${t} mo` : `${t / 12} yr`}</button>
          ))}
        </div>
        <Select label="The bank shows its rate as" value={kind} onChange={v => setKind(v as typeof kind)}
          options={[['apy', 'APY (most common)'], ['365', 'APR, compounded daily'], ['12', 'APR, compounded monthly'], ['4', 'APR, compounded quarterly'], ['1', 'APR, compounded yearly']]} />
        <div className="grid grid-cols-2 gap-4 items-end">
          <NumField label="Tax on interest" suffix="%" value={tax} min={0} onChange={v => setTax(Math.min(100, v))} />
          <NumField label="Early exit cost (months of interest)" value={penalty} min={0} onChange={setPenalty} />
        </div>
      </>}
      result={
        <Result label="Balance at the end" value={usd(r.balance)} note={`You earn ${usd(r.interest)} in ${months(n)}`}
          rows={[
            ['APY', `${fmt(r.apy, 3)}%`],
            ...(tax > 0 ? [['Interest after tax', usd(r.interest * (1 - tax / 100))]] as [string, string][] : []),
            ['If you leave early, about', `−${usd(cost)}`]
          ]}>
          <div className="flex h-28 items-end gap-1.5" role="img" aria-label="Interest growing over the term">
            {bars.map(m => (
              <div key={m} title={`Month ${m}: ${usd(r.at(m))}`} className="flex-1 rounded-t bg-gradient-to-t from-amber-500 to-amber-300"
                style={{ height: `${r.interest > 0 ? Math.max(4, (r.at(m) - deposit) / r.interest * 100) : 4}%` }} />
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-300">Interest earned, from month {bars[0]} to month {n}</p>
        </Result>
      }
      steps={[
        kind === 'apy' ? `APY already includes compounding, so ${fmt(rate)}% is what the money earns in a full year.` : `Turn the rate into APY: (1 + ${fmt(rate)}% ÷ ${kind})^${kind} − 1 = ${fmt(r.apy, 3)}%.`,
        `The term is ${n} ÷ 12 = ${fmt(n / 12, 3)} years.`,
        `Balance = ${usd(deposit)} × (1 + ${fmt(r.apy / 100, 5)})^${fmt(n / 12, 3)} = ${usd(r.balance)}.`,
        `Interest = ${usd(r.balance)} − ${usd(deposit)} = ${usd(r.interest)}.`
      ]}
    />
  )
}

// ---------- Ratio ----------
export const RatioCalculator: React.FC = () => {
  const [mode, setMode] = useState<'simplify' | 'scale' | 'share'>('simplify')
  const [a, setA] = useState(1920)
  const [b, setB] = useState(1080)
  const [c, setC] = useState(1280)
  const [total, setTotal] = useState(120)
  const valid = a > 0 && b > 0
  const [x, y] = valid ? simplifyRatio(a, b) : [0, 0]
  const d = c * b / a
  const partA = total * a / (a + b)
  const go = (m: typeof mode, p: number, q: number, r?: number) => { setMode(m); setA(p); setB(q); if (r !== undefined) { if (m === 'share') setTotal(r); else setC(r) } }

  return (
    <Tool
      inputs={<>
        <Segmented label="What to do" value={mode} onChange={setMode} options={[['simplify', 'Simplify'], ['scale', 'Scale'], ['share', 'Share']]} />
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
          <NumField label="First number" value={a} min={0} onChange={setA} />
          <span className="pb-2 text-2xl font-bold text-gray-400">:</span>
          <NumField label="Second number" value={b} min={0} onChange={setB} />
        </div>
        {mode === 'scale' && <NumField label="New first number" value={c} min={0} onChange={setC} />}
        {mode === 'share' && <NumField label="Total to share" value={total} min={0} onChange={setTotal} />}
        <Examples items={[['Screen 1920 : 1080', () => go('simplify', 1920, 1080)], ['Recipe 2 : 3', () => go('scale', 2, 3, 5)], ['Split $120 at 3 : 2', () => go('share', 3, 2, 120)]]} />
      </>}
      result={
        <Result error={valid ? '' : 'Both numbers must be more than zero.'}
          label={mode === 'simplify' ? 'Simplest form' : mode === 'scale' ? `${fmt(a)} : ${fmt(b)} is the same as` : `${fmt(total)} shared ${fmt(a)} : ${fmt(b)}`}
          value={mode === 'simplify' ? `${fmt(x)} : ${fmt(y)}` : mode === 'scale' ? `${fmt(c)} : ${fmt(d)}` : `${fmt(partA, 2)} and ${fmt(total - partA, 2)}`}
          rows={[['As a decimal', fmt(a / b)], ['As 1 : n', `1 : ${fmt(b / a)}`], ['First part of the whole', `${fmt(a / (a + b) * 100, 2)}%`], ['Second part of the whole', `${fmt(b / (a + b) * 100, 2)}%`]]}>
          <div className="flex h-12 overflow-hidden rounded-xl text-sm font-bold text-gray-900">
            <div className="flex items-center justify-center bg-amber-300 transition-all" style={{ width: `${a / (a + b) * 100}%` }}>{a / (a + b) > 0.1 && fmt(mode === 'share' ? partA : x, 2)}</div>
            <div className="flex flex-1 items-center justify-center bg-violet-300">{b / (a + b) > 0.1 && fmt(mode === 'share' ? total - partA : y, 2)}</div>
          </div>
        </Result>
      }
      steps={!valid ? [] : mode === 'simplify'
        ? [`Find the biggest number that divides both sides: ${fmt(a / x)}.`, `Divide the first side: ${fmt(a)} ÷ ${fmt(a / x)} = ${fmt(x)}.`, `Divide the second side: ${fmt(b)} ÷ ${fmt(a / x)} = ${fmt(y)}.`]
        : mode === 'scale'
          ? [`Find how much the first side grew: ${fmt(c)} ÷ ${fmt(a)} = ${fmt(c / a)}.`, `Multiply the second side by the same amount: ${fmt(b)} × ${fmt(c / a)} = ${fmt(d)}.`]
          : [`Add the parts: ${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.`, `One part is ${fmt(total)} ÷ ${fmt(a + b)} = ${fmt(total / (a + b))}.`, `First share: ${fmt(a)} parts = ${fmt(partA, 2)}. Second share: ${fmt(b)} parts = ${fmt(total - partA, 2)}.`]}
    />
  )
}
