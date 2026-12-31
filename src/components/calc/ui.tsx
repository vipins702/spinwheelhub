import React, { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

const box = 'border border-gray-300 rounded-xl bg-white text-gray-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100'

// Lets people clear the box and type "0." freely, while the page always holds a real number
const useNumberText = (value: number, onChange: (n: number) => void, min: number) => {
  const [text, setText] = useState(String(value))
  const sent = useRef(value)
  useEffect(() => {
    if (value !== sent.current) { sent.current = value; setText(String(value)) }
  }, [value])
  return {
    value: text,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setText(e.target.value)
      const n = Number(e.target.value)
      sent.current = Math.max(min, Number.isFinite(n) ? n : 0)
      onChange(sent.current)
    },
    onBlur: () => setText(String(value))
  }
}

export const NumField: React.FC<{
  label: string; value: number; onChange: (n: number) => void; min?: number; prefix?: string; suffix?: string; hideLabel?: boolean
}> = ({ label, value, onChange, min = -Infinity, prefix, suffix, hideLabel }) => {
  const field = useNumberText(value, onChange, min)
  return (
    <label className="block min-w-0">
      <span className={hideLabel ? 'sr-only' : 'block text-sm font-semibold text-gray-700 mb-1.5'}>{label}</span>
      <span className="relative block">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">{prefix}</span>}
        <input type="number" inputMode="decimal" step="any" {...field}
          className={`${box} w-full py-2.5 text-lg tabular-nums ${prefix ? 'pl-7' : 'pl-3'} ${suffix ? 'pr-12' : 'pr-2'}`} />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 pointer-events-none">{suffix}</span>}
      </span>
    </label>
  )
}

export const SliderField: React.FC<{
  id: string; label: string; value: number; min: number; max: number; step?: number; prefix?: string; suffix?: string
  onChange: (value: number) => void
}> = ({ id, label, value, min, max, step = 1, prefix, suffix, onChange }) => {
  const field = useNumberText(value, onChange, min)
  const filled = Math.min(100, Math.max(0, (value - min) / (max - min) * 100))
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-2">
        <label htmlFor={id} className="text-sm font-semibold text-gray-700">{label}</label>
        <span className="flex items-center gap-1.5 text-gray-500">
          {prefix}
          <input id={id} type="number" inputMode="decimal" step="any" {...field} className={`${box} w-28 px-2.5 py-1.5 text-right text-lg tabular-nums`} />
          {suffix}
        </span>
      </div>
      <input type="range" aria-label={`${label} slider`} value={Math.min(value, max)} min={min} max={max} step={step}
        onChange={e => onChange(Number(e.target.value))}
        className="calc-range" style={{ '--filled': `${filled}%` } as React.CSSProperties} />
    </div>
  )
}

export const Select: React.FC<{ label: string; value: string; onChange: (v: string) => void; options: [string, string][]; hideLabel?: boolean }> =
  ({ label, value, onChange, options, hideLabel }) => (
    <label className="block min-w-0">
      <span className={hideLabel ? 'sr-only' : 'block text-sm font-semibold text-gray-700 mb-1.5'}>{label}</span>
      <select value={value} onChange={e => onChange(e.target.value)} className={`${box} w-full px-3 py-2.5 text-base`}>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  )

export const Segmented = <T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-1 rounded-xl bg-gray-100 p-1">
    {options.map(([v, text]) => (
      <button key={v} type="button" onClick={() => onChange(v)} aria-pressed={v === value}
        className={`flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-violet-500 ${v === value ? 'bg-white text-violet-700 shadow' : 'text-gray-600 hover:text-gray-900'}`}>
        {text}
      </button>
    ))}
  </div>
)

export const Examples: React.FC<{ items: [string, () => void][] }> = ({ items }) => (
  <div className="flex flex-wrap items-center gap-2">
    <span className="text-xs font-semibold text-gray-500">Try:</span>
    {items.map(([text, apply]) => (
      <button key={text} type="button" onClick={apply}
        className="rounded-full border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700">
        {text}
      </button>
    ))}
  </div>
)

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [done, setDone] = useState(false)
  return (
    <button type="button" aria-label="Copy the result"
      onClick={() => navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500) }).catch(() => { })}
      className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-800">
      {done ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </button>
  )
}

export const Result: React.FC<{
  label: string; value: string; copy?: string; note?: React.ReactNode; rows?: [string, React.ReactNode][]; error?: string; children?: React.ReactNode
}> = ({ label, value, copy = value, note, rows, error, children }) => (
  <div className="calc-result rounded-2xl p-5 md:p-6 text-slate-900">
    <div className="flex items-start justify-between gap-3">
      <p className="text-xs font-bold uppercase tracking-wide text-violet-700">{label}</p>
      {!error && <CopyButton text={copy} />}
    </div>
    <div aria-live="polite">
      {error
        ? <p className="mt-2 text-lg font-semibold text-amber-700">{error}</p>
        : <p className={`mt-1 font-bold tabular-nums break-words leading-tight ${value.length > 22 ? 'text-2xl' : value.length > 13 ? 'text-3xl' : 'text-4xl md:text-5xl'}`}>{value}</p>}
      {!error && note && <p className="mt-2 text-sm text-slate-600">{note}</p>}
    </div>
    {!error && children && <div className="mt-5">{children}</div>}
    {!error && rows && (
      <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-sm text-slate-600">{k}</dt>
            <dd className="text-right font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    )}
  </div>
)

export const Steps: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <section className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
    <h2 className="mb-3 text-lg font-bold text-gray-900">How we got this</h2>
    <ol className="space-y-2.5">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3 text-gray-700">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">{i + 1}</span>
          <span className="min-w-0 break-words">{s}</span>
        </li>
      ))}
    </ol>
  </section>
)

// Inputs on the left, answer on the right (below on phones), then the worked steps
export const Tool: React.FC<{ inputs: React.ReactNode; result: React.ReactNode; steps?: React.ReactNode[]; below?: React.ReactNode }> = ({ inputs, result, steps, below }) => (
  <div className="space-y-5">
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="min-w-0 space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-900/5 md:p-6">{inputs}</div>
      <div className="min-w-0 lg:sticky lg:top-20 lg:self-start">{result}</div>
    </div>
    {steps && steps.length > 0 && <Steps items={steps} />}
    {below}
  </div>
)

export const Donut: React.FC<{ part: number; label: string; caption: string }> = ({ part, label, caption }) => {
  const c = 2 * Math.PI * 42
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0 -rotate-90" role="img" aria-label={`${label}: ${Math.round(part * 100)}%`}>
        <circle cx="50" cy="50" r="42" fill="none" stroke="#a78bfa" strokeWidth="13" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="#fbbf24" strokeWidth="13" strokeDasharray={`${c * Math.min(1, Math.max(0, part))} ${c}`} />
      </svg>
      <p className="text-sm text-slate-600"><strong className="block text-xl text-amber-600">{Math.round(part * 100)}%</strong>{caption}</p>
    </div>
  )
}

export const Warning: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{children}</p>
)
