import React, { useState } from 'react'
import { Examples, NumField, Result, Segmented, Select, Tool } from '../../components/calc/ui'
import { Solid, fmt, gcd, gcfOf, lcmOf, line, multiply, parseNumbers, primeFactors, solidVolume } from '../../utils/calcMath'

// ---------- Slope ----------
export const SlopeCalculator: React.FC = () => {
  const [mode, setMode] = useState<'points' | 'rise'>('points')
  const [p, setP] = useState([1, 2, 4, 8])
  const [rise, setRise] = useState(1)
  const [run, setRun] = useState(12)
  const [x1, y1, x2, y2] = mode === 'points' ? p : [0, 0, run, rise]
  const s = line(x1, y1, x2, y2)
  const same = s.rise === 0 && s.run === 0
  const at = (i: number) => (n: number) => setP(list => list.map((v, j) => j === i ? n : v))
  const fraction = Number.isInteger(s.rise) && Number.isInteger(s.run) && s.run !== 0 && s.rise !== 0
    ? (() => { const g = gcd(Math.abs(s.rise), Math.abs(s.run)); const k = s.run < 0 ? -1 : 1; const den = k * s.run / g; return den === 1 ? '' : `${k * s.rise / g}/${den}` })() : ''
  const equation = s.run === 0 ? `x = ${fmt(x1)}` : `y = ${s.m === 0 ? '' : `${s.m === 1 ? '' : s.m === -1 ? '−' : fmt(s.m)}x`}${s.b === 0 && s.m !== 0 ? '' : s.m === 0 ? fmt(s.b) : s.b < 0 ? ` − ${fmt(-s.b)}` : ` + ${fmt(s.b)}`}`

  // Square window that fits both points and the origin side of the graph
  const size = Math.max(Math.abs(s.run), Math.abs(s.rise), 1) * 1.6
  const cx = (x1 + x2) / 2
  const cy = (y1 + y2) / 2
  const X = (v: number) => (v - cx + size / 2) / size * 240
  const Y = (v: number) => 240 - (v - cy + size / 2) / size * 240
  const long = size * 2 / (s.length || 1)

  return (
    <Tool
      inputs={<>
        <Segmented label="Start from" value={mode} onChange={setMode} options={[['points', 'Two points'], ['rise', 'Rise and run']]} />
        {mode === 'points' ? (
          <div className="space-y-4">
            <fieldset><legend className="mb-2 text-sm font-bold text-amber-600">Point 1</legend><div className="grid grid-cols-2 gap-3"><NumField label="x₁" value={p[0]} onChange={at(0)} /><NumField label="y₁" value={p[1]} onChange={at(1)} /></div></fieldset>
            <fieldset><legend className="mb-2 text-sm font-bold text-violet-700">Point 2</legend><div className="grid grid-cols-2 gap-3"><NumField label="x₂" value={p[2]} onChange={at(2)} /><NumField label="y₂" value={p[3]} onChange={at(3)} /></div></fieldset>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3"><NumField label="Rise (up)" value={rise} onChange={setRise} /><NumField label="Run (along)" value={run} onChange={setRun} /></div>
        )}
        <Examples items={[['(1, 2) and (4, 8)', () => { setMode('points'); setP([1, 2, 4, 8]) }], ['Downhill', () => { setMode('points'); setP([-2, 5, 4, -1]) }], ['Ramp 1 in 12', () => { setMode('rise'); setRise(1); setRun(12) }], ['Roof 6 in 12', () => { setMode('rise'); setRise(6); setRun(12) }]]} />
      </>}
      result={
        <Result label="Slope" value={s.run === 0 ? 'Undefined' : fmt(s.m)} error={same ? 'The two points are the same. Move one of them.' : ''}
          note={s.run === 0 ? 'A vertical line has no slope, because the run is zero.' : fraction ? `As a fraction: ${fraction}` : undefined}
          rows={[['Line equation', equation], ['Angle', `${fmt(s.angle, 2)}°`], ['Grade', s.run === 0 ? '-' : `${fmt(s.m * 100, 2)}%`], ['Distance between points', fmt(s.length)]]}>
          <svg viewBox="0 0 240 240" className="mx-auto w-full max-w-[280px] rounded-xl border border-slate-200 bg-slate-50" role="img" aria-label={`Line with slope ${fmt(s.m)}`}>
            {[1, 2, 3, 4, 5, 6, 7].map(i => <path key={i} d={`M${i * 30} 0V240M0 ${i * 30}H240`} stroke="#0f172a" strokeOpacity=".10" />)}
            {X(0) > 0 && X(0) < 240 && <path d={`M${X(0)} 0V240`} stroke="#0f172a" strokeOpacity=".30" />}
            {Y(0) > 0 && Y(0) < 240 && <path d={`M0 ${Y(0)}H240`} stroke="#0f172a" strokeOpacity=".30" />}
            <path d={`M${X(x1 - s.run * long)} ${Y(y1 - s.rise * long)}L${X(x2 + s.run * long)} ${Y(y2 + s.rise * long)}`} stroke="#7c3aed" strokeWidth="3" />
            <path d={`M${X(x1)} ${Y(y1)}H${X(x2)}V${Y(y2)}`} fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx={X(x1)} cy={Y(y1)} r="6" fill="#d97706" /><circle cx={X(x2)} cy={Y(y2)} r="6" fill="#7c3aed" />
          </svg>
        </Result>
      }
      steps={same ? [] : [
        `Rise: ${fmt(y2)} − ${fmt(y1)} = ${fmt(s.rise)}.`,
        `Run: ${fmt(x2)} − ${fmt(x1)} = ${fmt(s.run)}.`,
        s.run === 0 ? 'The run is zero and you cannot divide by zero, so the slope is undefined.' : `Slope = rise ÷ run = ${fmt(s.rise)} ÷ ${fmt(s.run)} = ${fmt(s.m)}.`,
        ...(s.run === 0 ? [] : [`Put point 1 into y = mx + b to find b: ${fmt(y1)} − ${fmt(s.m)} × ${fmt(x1)} = ${fmt(s.b)}.`])
      ]}
    />
  )
}

// ---------- Volume ----------
const cubicMeters: Record<string, number> = { in: 0.0254 ** 3, ft: 0.3048 ** 3, yd: 0.9144 ** 3, cm: 1e-6, m: 1 }

const shapeArt: Record<Solid, React.ReactNode> = {
  box: <><path d="M30 60L90 60 90 120 30 120Z" /><path d="M30 60L60 34 120 34 90 60M120 34V94L90 120" /></>,
  cylinder: <><ellipse cx="75" cy="38" rx="42" ry="13" /><path d="M33 38V112A42 13 0 0 0 117 112V38" /></>,
  sphere: <><circle cx="75" cy="76" r="48" /><path d="M27 76A48 15 0 0 0 123 76" /><path d="M27 76A48 15 0 0 1 123 76" strokeDasharray="4 4" /></>,
  cone: <><path d="M33 112L75 24 117 112" /><ellipse cx="75" cy="112" rx="42" ry="13" /></>,
  pyramid: <><path d="M25 108L75 26 90 126Z" /><path d="M75 26L128 104 90 126" /></>
}

export const VolumeCalculator: React.FC = () => {
  const [shape, setShape] = useState<Solid>('box')
  const [unit, setUnit] = useState('ft')
  const [a, setA] = useState(4)
  const [b, setB] = useState(3)
  const [c, setC] = useState(2)
  const v = solidVolume(shape, a, b, c)
  const m3 = v * cubicMeters[unit]
  const square = shape === 'box' || shape === 'pyramid'
  const working = {
    box: ['Volume = length × width × height', `${fmt(a)} × ${fmt(b)} × ${fmt(c)}`],
    cylinder: ['Volume = π × radius² × height', `3.1416 × ${fmt(a)}² × ${fmt(c)}`],
    sphere: ['Volume = 4/3 × π × radius³', `4/3 × 3.1416 × ${fmt(a)}³`],
    cone: ['Volume = π × radius² × height ÷ 3', `3.1416 × ${fmt(a)}² × ${fmt(c)} ÷ 3`],
    pyramid: ['Volume = length × width × height ÷ 3', `${fmt(a)} × ${fmt(b)} × ${fmt(c)} ÷ 3`]
  }[shape]
  const go = (s: Solid, u: string, x: number, y: number, z: number) => { setShape(s); setUnit(u); setA(x); setB(y); setC(z) }

  return (
    <Tool
      inputs={<>
        <div role="group" aria-label="Shape" className="grid grid-cols-5 gap-2">
          {(Object.keys(shapeArt) as Solid[]).map(s => (
            <button key={s} type="button" aria-pressed={s === shape} onClick={() => setShape(s)}
              className={`rounded-xl border-2 p-1.5 text-[11px] font-semibold capitalize transition sm:text-xs ${s === shape ? 'border-violet-600 bg-violet-50 text-violet-700' : 'border-gray-200 text-gray-600 hover:border-violet-300'}`}>
              <svg viewBox="0 0 150 150" fill="none" stroke="currentColor" strokeWidth="6" className="mx-auto w-full max-w-[64px]" aria-hidden="true">{shapeArt[s]}</svg>{s}
            </button>
          ))}
        </div>
        <Select label="Unit" value={unit} onChange={setUnit} options={[['in', 'Inches'], ['ft', 'Feet'], ['yd', 'Yards'], ['cm', 'Centimeters'], ['m', 'Meters']]} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <NumField label={square ? 'Length' : 'Radius'} value={a} min={0} onChange={setA} />
          {square && <NumField label="Width" value={b} min={0} onChange={setB} />}
          {shape !== 'sphere' && <NumField label="Height" value={c} min={0} onChange={setC} />}
        </div>
        {!square && <p className="text-sm text-gray-500">The radius is half of the full width. If you measured {fmt(a * 2)} across, the radius is {fmt(a)}.</p>}
        <Examples items={[['Moving box', () => go('box', 'in', 18, 18, 16)], ['Raised bed', () => go('box', 'ft', 8, 4, 1)], ['Water tank', () => go('cylinder', 'ft', 3, 3, 6)], ['Basketball', () => go('sphere', 'in', 4.7, 0, 0)]]} />
      </>}
      result={
        <Result label={`Volume of the ${shape}`} value={`${fmt(v, 3)} ${unit}³`}
          rows={[['Cubic feet', fmt(m3 / cubicMeters.ft, 3)], ['Cubic yards', fmt(m3 / cubicMeters.yd, 3)], ['US gallons', fmt(m3 / 0.003785411784, 2)], ['Liters', fmt(m3 * 1000, 2)]]}>
          <svg viewBox="0 0 150 150" fill="rgba(251,191,36,.12)" stroke="#fbbf24" strokeWidth="2.5" className="mx-auto h-40" aria-hidden="true">{shapeArt[shape]}</svg>
        </Result>
      }
      steps={[working[0] + '.', `Put the numbers in: ${working[1]}.`, `The answer is ${fmt(v, 3)} cubic ${{ in: 'inches', ft: 'feet', yd: 'yards', cm: 'centimeters', m: 'meters' }[unit]}.`]}
    />
  )
}

// ---------- GCF and LCM share one screen ----------
const Power: React.FC<{ list: [number, number][] }> = ({ list }) => (
  <>{list.length === 0 ? '1' : list.map(([p, k], i) => <React.Fragment key={p}>{i > 0 && ' × '}{p}{k > 1 && <sup>{k}</sup>}</React.Fragment>)}</>
)

const FactorTool: React.FC<{ kind: 'gcf' | 'lcm' }> = ({ kind }) => {
  const [text, setText] = useState(kind === 'gcf' ? '48, 180, 60' : '12, 18, 30')
  const list = parseNumbers(text)
  const ok = list.length >= 2
  const gcf = ok ? gcfOf(list) : 1
  const lcm = ok ? lcmOf(list.map(n => n)) : 1n
  const factors = list.map(primeFactors)
  const primes = [...new Set(factors.flat().map(([p]) => p))].sort((x, y) => x - y)
  const power = (i: number, p: number) => factors[i].find(([q]) => q === p)?.[1] || 0
  const pick = primes.map(p => [p, (kind === 'gcf' ? Math.min : Math.max)(...list.map((_, i) => power(i, p)))] as [number, number]).filter(([, k]) => k > 0)
  const answer = kind === 'gcf' ? fmt(gcf) : lcm.toLocaleString('en-US')
  const small = ok && Math.max(...list) <= 2000

  return (
    <Tool
      inputs={<>
        <label className="block text-sm font-semibold text-gray-700">Whole numbers, with commas or spaces between them
          <input value={text} onChange={e => setText(e.target.value)} inputMode="text"
            className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3 py-3 text-xl tabular-nums text-gray-900 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100" />
        </label>
        <p className="text-sm text-gray-500">Two to ten numbers, each up to 1,000,000,000.</p>
        <Examples items={kind === 'gcf'
          ? [['48, 180', () => setText('48, 180')], ['24, 36, 60', () => setText('24, 36, 60')], ['17, 31', () => setText('17, 31')]]
          : [['4, 6', () => setText('4, 6')], ['8, 12, 20', () => setText('8, 12, 20')], ['Hot dogs 10, buns 8', () => setText('10, 8')]]} />
        {ok && (
          <div className="overflow-x-auto">
            <p className="mb-2 text-sm font-semibold text-gray-700">Prime factors. The {kind === 'gcf' ? 'lowest' : 'highest'} power in each column is kept.</p>
            <table className="w-full text-center text-sm tabular-nums text-gray-800">
              <thead><tr className="text-gray-500"><th className="p-2 text-left">Number</th>{primes.map(p => <th key={p} className="p-2">{p}</th>)}</tr></thead>
              <tbody>{list.map((n, i) => (
                <tr key={n} className="border-t border-gray-100"><td className="p-2 text-left font-semibold">{fmt(n)}</td>
                  {primes.map(p => { const k = power(i, p); const kept = pick.some(([q, e]) => q === p && e === k); return <td key={p} className={`p-2 ${kept && k ? 'bg-violet-100 font-bold text-violet-800' : ''}`}>{k ? <>{p}<sup>{k}</sup></> : '·'}</td> })}
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </>}
      result={
        <Result label={kind === 'gcf' ? 'Greatest common factor' : 'Least common multiple'} value={ok ? answer : ''} error={ok ? '' : 'Type at least two different whole numbers.'}
          note={ok && kind === 'gcf' && gcf === 1 ? 'These numbers share no factor except 1.' : undefined}
          rows={[[kind === 'gcf' ? 'Least common multiple' : 'Greatest common factor', kind === 'gcf' ? lcm.toLocaleString('en-US') : fmt(gcf)], ['Built from', <Power list={pick} />]]}>
          <ul className="space-y-1.5 text-sm">
            {list.map(n => <li key={n} className="flex justify-between gap-3 rounded-lg bg-white/5 px-3 py-2 tabular-nums"><span>{kind === 'gcf' ? `${fmt(n)} ÷ ${fmt(gcf)}` : `${answer} ÷ ${fmt(n)}`}</span><strong className="text-amber-300">{kind === 'gcf' ? fmt(n / gcf) : (lcm / BigInt(n)).toLocaleString('en-US')}</strong></li>)}
          </ul>
        </Result>
      }
      steps={!ok ? [] : [
        ...list.slice(0, 4).map((n, i) => <>{fmt(n)} = <Power list={factors[i]} />{list.length > 4 && i === 3 ? ', and so on.' : '.'}</>),
        kind === 'gcf' ? <>Keep only the primes that every number has, with the lowest power: <Power list={pick} />.</> : <>Take every prime you see, with its highest power: <Power list={pick} />.</>,
        `Multiply them: ${answer}.`,
        ...(small && kind === 'gcf' ? [`Check with a list. The factors of ${fmt(Math.min(...list))} are ${Array.from({ length: Math.min(...list) }, (_, i) => i + 1).filter(d => Math.min(...list) % d === 0).join(', ')}. ${fmt(gcf)} is the largest one that divides them all.`] : [])
      ]}
    />
  )
}
export const GcfCalculator: React.FC = () => <FactorTool kind="gcf" />
export const LcmCalculator: React.FC = () => <FactorTool kind="lcm" />

// ---------- Pythagorean theorem ----------
export const PythagoreanCalculator: React.FC = () => {
  const [find, setFind] = useState<'c' | 'a' | 'b'>('c')
  const [side, setSide] = useState({ a: 3, b: 4, c: 5 })
  const known = (['a', 'b', 'c'] as const).filter(k => k !== find)
  const square = find === 'c' ? side.a ** 2 + side.b ** 2 : side.c ** 2 - (find === 'a' ? side.b : side.a) ** 2
  const answer = Math.sqrt(square)
  const ok = known.every(k => side[k] > 0) && square > 0
  const t = { ...side, [find]: answer }
  const names = { a: 'Side a', b: 'Side b', c: 'Hypotenuse c' }
  const triple = ok && [t.a, t.b, t.c].every(n => Math.abs(n - Math.round(n)) < 1e-9)
  const k = ok ? Math.min(190 / t.b, 150 / t.a) : 1
  const w = Math.max(14, t.b * k)
  const h = Math.max(14, t.a * k)

  return (
    <Tool
      inputs={<>
        <Segmented label="Side to find" value={find} onChange={setFind} options={[['c', 'Find c'], ['a', 'Find a'], ['b', 'Find b']]} />
        <div className="grid grid-cols-2 gap-3">
          {known.map(s => <NumField key={s} label={names[s]} value={side[s]} min={0} onChange={n => setSide(o => ({ ...o, [s]: n }))} />)}
        </div>
        <p className="text-sm text-gray-500">a and b are the two short sides that meet at the square corner. c is the long side across from it.</p>
        <Examples items={[['3, 4', () => { setFind('c'); setSide({ a: 3, b: 4, c: 5 }) }], ['20 ft ladder, 5 ft out', () => { setFind('a'); setSide({ a: 1, b: 5, c: 20 }) }], ['Room 12 × 16', () => { setFind('c'); setSide({ a: 12, b: 16, c: 1 }) }]]} />
      </>}
      result={
        <Result label={names[find]} value={ok ? fmt(answer) : ''} error={ok ? '' : find !== 'c' && known.every(s => side[s] > 0) ? 'The hypotenuse must be longer than the other side.' : 'Both sides must be more than zero.'}
          note={triple ? 'All three sides are whole numbers. That is a Pythagorean triple.' : undefined}
          rows={[['Area', fmt(t.a * t.b / 2)], ['Perimeter', fmt(t.a + t.b + t.c)], ['Angle across from a', `${fmt(Math.atan2(t.a, t.b) * 180 / Math.PI, 2)}°`], ['Angle across from b', `${fmt(Math.atan2(t.b, t.a) * 180 / Math.PI, 2)}°`]]}>
          <svg viewBox="0 0 260 200" className="mx-auto w-full max-w-xs" role="img" aria-label="Right triangle drawn to scale">
            <path d={`M35 170H${35 + w}L35 ${170 - h}Z`} fill="rgba(251,191,36,.15)" stroke="#fbbf24" strokeWidth="3" strokeLinejoin="round" />
            <path d="M35 158H47V170" fill="none" stroke="#fff" strokeOpacity=".6" />
            <g fill="#fff" fontSize="15" fontWeight="700"><text x="16" y={175 - h / 2}>a</text><text x={35 + w / 2} y="190">b</text><text x={42 + w / 2} y={162 - h / 2} fill="#c4b5fd">c</text></g>
          </svg>
        </Result>
      }
      steps={!ok ? [] : find === 'c'
        ? [`Start with a² + b² = c².`, `Square both sides: ${fmt(side.a)}² = ${fmt(side.a ** 2)} and ${fmt(side.b)}² = ${fmt(side.b ** 2)}.`, `Add them: ${fmt(square)}.`, `Take the square root: c = ${fmt(answer)}.`]
        : [`Turn the rule around: ${find}² = c² − ${known[0]}².`, `Square both: ${fmt(side.c)}² = ${fmt(side.c ** 2)} and ${fmt(side[known[0]])}² = ${fmt(side[known[0]] ** 2)}.`, `Take away: ${fmt(square)}.`, `Take the square root: ${find} = ${fmt(answer)}.`]}
    />
  )
}

// ---------- Matrix multiplication ----------
const resize = (m: number[][], rows: number, cols: number) => Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => m[i]?.[j] ?? 0))

const Grid: React.FC<{ name: string; m: number[][]; color: string; row?: number; col?: number; onChange: (m: number[][]) => void }> = ({ name, m, color, row, col, onChange }) => (
  <div>
    <p className={`mb-2 text-sm font-bold ${color}`}>Matrix {name} ({m.length} × {m[0].length})</p>
    <div className="inline-grid gap-1.5 border-x-2 border-gray-800 px-2 py-1 rounded" style={{ gridTemplateColumns: `repeat(${m[0].length}, minmax(0, 4rem))` }}>
      {m.map((r, i) => r.map((v, j) => (
        <div key={`${i}-${j}`} className={`matrix-cell rounded-xl ${i === row || j === col ? 'ring-2 ring-amber-400' : ''}`}>
          <NumField hideLabel label={`${name} row ${i + 1} column ${j + 1}`} value={v} onChange={n => onChange(m.map((x, a) => x.map((y, b) => a === i && b === j ? n : y)))} />
        </div>
      )))}
    </div>
  </div>
)

export const MatrixCalculator: React.FC = () => {
  const [a, setA] = useState([[1, 2, 3], [4, 5, 6]])
  const [b, setB] = useState([[7, 8], [9, 10], [11, 12]])
  const [cell, setCell] = useState<[number, number]>([0, 0])
  const rows = a.length
  const inner = b.length
  const cols = b[0].length
  const c = multiply(a, b)
  const [i, j] = [Math.min(cell[0], rows - 1), Math.min(cell[1], cols - 1)]
  const size = (r: number, n: number, k: number) => { setA(m => resize(m, r, n)); setB(m => resize(m, n, k)) }
  const sizePicker = ({ label, value, on }: { label: string; value: number; on: (n: number) => void }) => (
    <Select label={label} value={String(value)} onChange={v => on(Number(v))} options={[1, 2, 3, 4, 5].map(n => [String(n), String(n)])} />
  )

  return (
    <Tool
      inputs={<>
        <div className="grid grid-cols-3 gap-3 items-end">
          {sizePicker({ label: 'Rows in A', value: rows, on: n => size(n, inner, cols) })}
          {sizePicker({ label: 'Columns in A, rows in B', value: inner, on: n => size(rows, n, cols) })}
          {sizePicker({ label: 'Columns in B', value: cols, on: n => size(rows, inner, n) })}
        </div>
        <Grid name="A" m={a} color="text-amber-600" row={i} onChange={setA} />
        <Grid name="B" m={b} color="text-violet-700" col={j} onChange={setB} />
        <Examples items={[
          ['2 × 2', () => { setA([[1, 2], [3, 4]]); setB([[5, 6], [7, 8]]) }],
          ['Identity', () => { setA([[2, 5], [1, 3]]); setB([[1, 0], [0, 1]]) }],
          ['Swap A and B', () => { if (rows === cols) { setA(b); setB(a) } else { setA(b.map(r => [...r])); setB(a.map(r => [...r])) } }]
        ]} />
      </>}
      result={
        <Result label={`A × B is a ${rows} × ${cols} matrix`} value={`${rows} × ${cols}`} copy={c.map(r => r.join('\t')).join('\n')} note="Tap a number below to see where it comes from.">
          <div className="overflow-x-auto">
            <div className="inline-grid gap-1.5 rounded border-x-2 border-white/70 px-2 py-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(3.5rem, auto))` }}>
              {c.map((r, x) => r.map((v, y) => (
                <button key={`${x}-${y}`} type="button" onClick={() => setCell([x, y])} aria-pressed={x === i && y === j}
                  className={`rounded-lg px-2 py-3 text-lg font-bold tabular-nums transition ${x === i && y === j ? 'bg-amber-400 text-gray-900' : 'bg-white/10 hover:bg-white/20'}`}>{fmt(v)}</button>
              )))}
            </div>
          </div>
          <p className="mt-4 rounded-xl bg-white/5 p-3 text-sm leading-relaxed">
            Row {i + 1} of A with column {j + 1} of B:<br />
            {a[i].map((v, k) => `${fmt(v)} × ${fmt(b[k][j])}`).join(' + ')} = <strong className="text-amber-300">{fmt(c[i][j])}</strong>
          </p>
        </Result>
      }
      steps={[
        `Check the sizes. A has ${inner} columns and B has ${inner} rows, so they can be multiplied.`,
        `The answer has ${rows} row${rows > 1 ? 's' : ''} (from A) and ${cols} column${cols > 1 ? 's' : ''} (from B).`,
        `Take row ${i + 1} of A and column ${j + 1} of B, multiply matching numbers and add: ${fmt(c[i][j])}.`,
        'Do the same for every row and column pair.'
      ]}
    />
  )
}
