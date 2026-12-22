import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Examples, NumField, Result, Segmented, Select, SliderField, Tool, Warning } from '../../components/calc/ui'
import { atomicWeight, bottleneck, circle, cockcroftGault, cpus, fantasyParts, fmt, gpus, idealWeight, parseFormula, resolutions, StatLine } from '../../utils/calcMath'

const textBox = 'w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-lg text-gray-900 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100'

// ---------- Molecular weight ----------
const Formula: React.FC<{ text: string }> = ({ text }) => <>{text.split(/(\d+)/).map((t, i, all) => i % 2 && /[A-Za-z)\]]$/.test(all[i - 1]) ? <sub key={i}>{t}</sub> : t)}</>

export const MolarMassCalculator: React.FC = () => {
  const [text, setText] = useState('C6H12O6')
  const [grams, setGrams] = useState(10)
  let atoms: Record<string, number> = {}
  let error = ''
  try { atoms = parseFormula(text) } catch (e) { error = (e as Error).message }
  const parts = Object.entries(atoms).map(([el, n]) => ({ el, n, mass: n * atomicWeight[el] }))
  const mass = parts.reduce((s, p) => s + p.mass, 0)
  const colors = ['#fbbf24', '#a78bfa', '#34d399', '#60a5fa', '#f472b6', '#fb923c', '#22d3ee', '#a3e635']

  return (
    <Tool
      inputs={<>
        <label className="block text-sm font-semibold text-gray-700">Chemical formula
          <input value={text} onChange={e => setText(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} className={`${textBox} mt-1.5 !text-2xl`} />
        </label>
        <p className="text-sm text-gray-500">Capital letters matter: Co is cobalt, CO is carbon monoxide. Brackets and a dot for water both work.</p>
        <Examples items={[['Water', 'H2O'], ['Table salt', 'NaCl'], ['Glucose', 'C6H12O6'], ['Caffeine', 'C8H10N4O2'], ['Slaked lime', 'Ca(OH)2'], ['Blue vitriol', 'CuSO4·5H2O']].map(([n, f]) => [n, () => setText(f)] as [string, () => void])} />
        <NumField label="Sample weight in grams" suffix="g" value={grams} min={0} onChange={setGrams} />
      </>}
      result={
        <Result label="Molar mass" value={`${fmt(mass, 3)} g/mol`} error={error} note={<Formula text={text} />}
          rows={[[`Moles in ${fmt(grams)} g`, `${fmt(grams / mass, 5)} mol`], ['Atoms in one molecule', fmt(parts.reduce((s, p) => s + p.n, 0))]]}>
          <div className="mb-4 flex h-5 overflow-hidden rounded-full">{parts.map((p, i) => <div key={p.el} style={{ width: `${p.mass / mass * 100}%`, background: colors[i % 8] }} />)}</div>
          <ul className="space-y-1.5 text-sm">
            {parts.map((p, i) => (
              <li key={p.el} className="flex items-center gap-3"><span className="h-3 w-3 rounded-sm" style={{ background: colors[i % 8] }} /><strong className="w-8">{p.el}</strong><span className="flex-1 text-gray-300 tabular-nums">{p.n} × {atomicWeight[p.el]}</span><span className="tabular-nums">{fmt(p.mass / mass * 100, 2)}%</span></li>
            ))}
          </ul>
        </Result>
      }
      steps={error ? [] : [
        `Count the atoms: ${parts.map(p => `${p.n} ${p.el}`).join(', ')}.`,
        `Multiply each count by its atomic weight: ${parts.map(p => `${p.el} ${p.n} × ${atomicWeight[p.el]} = ${fmt(p.mass, 3)}`).join('; ')}.`,
        `Add them up: ${fmt(mass, 3)} g/mol.`,
        `Moles = grams ÷ molar mass = ${fmt(grams)} ÷ ${fmt(mass, 3)} = ${fmt(grams / mass, 5)}.`
      ]}
    />
  )
}

// ---------- A/G ratio ----------
export const AgRatioCalculator: React.FC = () => {
  const [protein, setProtein] = useState(7.2)
  const [albumin, setAlbumin] = useState(4.4)
  const [unit, setUnit] = useState<'g/dL' | 'g/L'>('g/dL')
  const [low, setLow] = useState(1.1)
  const [high, setHigh] = useState(2.5)
  const k = unit === 'g/L' ? 10 : 1
  const globulin = protein - albumin
  const ok = albumin > 0 && globulin > 0
  const ratio = albumin / globulin
  const where = ratio < low ? 'Below' : ratio > high ? 'Above' : 'Inside'
  const top = Math.max(3, high * 1.2)
  const switchUnit = (u: typeof unit) => { if (u === unit) return; const f = u === 'g/L' ? 10 : 0.1; setUnit(u); setProtein(Number((protein * f).toFixed(2))); setAlbumin(Number((albumin * f).toFixed(2))) }

  return (
    <Tool
      inputs={<>
        <Segmented label="Unit" value={unit} onChange={switchUnit} options={[['g/dL', 'g/dL (US)'], ['g/L', 'g/L']]} />
        <SliderField id="tp" label="Total protein" suffix={unit} value={protein} min={3 * k} max={12 * k} step={0.1 * k} onChange={setProtein} />
        <SliderField id="alb" label="Albumin" suffix={unit} value={albumin} min={1 * k} max={7 * k} step={0.1 * k} onChange={setAlbumin} />
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-gray-700">Normal range printed on your lab report</legend>
          <div className="grid grid-cols-2 gap-3"><NumField label="From" value={low} min={0} onChange={setLow} /><NumField label="To" value={high} min={0} onChange={setHigh} /></div>
        </fieldset>
        <Warning>This works out a number. It does not tell you if you are ill. Please go over your results with your doctor.</Warning>
      </>}
      result={
        <Result label="A/G ratio" value={fmt(ratio, 2)} error={ok ? '' : 'Total protein must be higher than albumin.'} note={`${where} the range you entered (${fmt(low)} to ${fmt(high)})`}
          rows={[['Globulin', `${fmt(globulin, 2)} ${unit}`], ['Albumin share of protein', `${fmt(albumin / protein * 100, 1)}%`]]}>
          <div className="relative pt-5">
            <div className="relative h-3 rounded-full bg-white/15"><div className="absolute h-full rounded-full bg-emerald-400" style={{ left: `${low / top * 100}%`, width: `${Math.max(0, high - low) / top * 100}%` }} /></div>
            <div className="absolute top-3 h-7 w-1.5 -translate-x-1/2 rounded bg-amber-300 transition-all" style={{ left: `${Math.min(100, ratio / top * 100)}%` }} />
            <p className="mt-3 text-xs text-gray-300">Green is the range from your report. The gold line is your ratio.</p>
          </div>
        </Result>
      }
      steps={ok ? [`Globulin = total protein − albumin = ${fmt(protein)} − ${fmt(albumin)} = ${fmt(globulin, 2)} ${unit}.`, `A/G ratio = albumin ÷ globulin = ${fmt(albumin)} ÷ ${fmt(globulin, 2)} = ${fmt(ratio, 2)}.`] : []}
    />
  )
}

// ---------- Creatinine clearance ----------
export const CrclCalculator: React.FC = () => {
  const [sex, setSex] = useState<'m' | 'f'>('m')
  const [age, setAge] = useState(60)
  const [weight, setWeight] = useState(176)
  const [wUnit, setWUnit] = useState<'lb' | 'kg'>('lb')
  const [height, setHeight] = useState(70)
  const [hUnit, setHUnit] = useState<'in' | 'cm'>('in')
  const [scr, setScr] = useState(1.1)
  const [sUnit, setSUnit] = useState<'mg/dL' | 'µmol/L'>('mg/dL')

  const kg = wUnit === 'lb' ? weight * 0.45359237 : weight
  const inches = hUnit === 'cm' ? height / 2.54 : height
  const mg = sUnit === 'µmol/L' ? scr / 88.4 : scr
  const female = sex === 'f'
  const hasHeight = inches >= 48
  const ideal = idealWeight(inches, female)
  const bmi = kg / (inches * 0.0254) ** 2
  const adjusted = ideal + 0.4 * (kg - ideal)
  const ok = age >= 18 && age <= 120 && kg > 0 && mg > 0
  const run = (w: number) => cockcroftGault({ age, kg: w, scr: mg, female })
  const answer = run(kg)
  const range = !hasHeight || ideal <= 0 ? null : bmi < 18.5 ? 'Underweight: actual weight is usually used.' : bmi < 25 ? 'Normal BMI: ideal weight is often used.' : 'High BMI: adjusted weight is often used.'

  return (
    <Tool
      inputs={<>
        <Segmented label="Sex" value={sex} onChange={setSex} options={[['m', 'Male'], ['f', 'Female']]} />
        <SliderField id="age" label="Age" suffix="years" value={age} min={18} max={100} onChange={setAge} />
        <div className="grid grid-cols-[1fr_auto] items-end gap-3">
          <NumField label="Weight" value={weight} min={0} onChange={setWeight} />
          <Segmented label="Weight unit" value={wUnit} onChange={u => { if (u !== wUnit) { setWUnit(u); setWeight(Number((u === 'kg' ? weight * 0.45359237 : weight / 0.45359237).toFixed(1))) } }} options={[['lb', 'lb'], ['kg', 'kg']]} />
          <NumField label="Height (optional)" value={height} min={0} onChange={setHeight} />
          <Segmented label="Height unit" value={hUnit} onChange={u => { if (u !== hUnit) { setHUnit(u); setHeight(Number((u === 'cm' ? height * 2.54 : height / 2.54).toFixed(1))) } }} options={[['in', 'in'], ['cm', 'cm']]} />
          <NumField label="Serum creatinine" value={scr} min={0} onChange={setScr} />
          <Segmented label="Creatinine unit" value={sUnit} onChange={u => { if (u !== sUnit) { setSUnit(u); setScr(Number((u === 'mg/dL' ? scr / 88.4 : scr * 88.4).toFixed(2))) } }} options={[['mg/dL', 'mg/dL'], ['µmol/L', 'µmol/L']]} />
        </div>
        <Warning>For learning and double checking only. Never start, stop or change a medicine because of this page. Dosing decisions belong to a doctor or pharmacist.</Warning>
      </>}
      result={
        <Result label="Creatinine clearance, using actual weight" value={`${fmt(answer, 1)} mL/min`} error={ok ? '' : 'Enter an adult age (18 or older), a weight and a creatinine value.'} note={range || undefined}
          rows={hasHeight && ideal > 0 ? [[`Using ideal weight (${fmt(ideal, 1)} kg)`, `${fmt(run(ideal), 1)} mL/min`], [`Using adjusted weight (${fmt(adjusted, 1)} kg)`, `${fmt(run(adjusted), 1)} mL/min`], ['BMI', fmt(bmi, 1)]] : []} />
      }
      steps={ok ? [
        `140 − age = 140 − ${fmt(age)} = ${fmt(140 - age)}.`,
        `Multiply by weight in kg: ${fmt(140 - age)} × ${fmt(kg, 1)} = ${fmt((140 - age) * kg, 1)}.`,
        `Divide by 72 × creatinine: 72 × ${fmt(mg, 2)} = ${fmt(72 * mg, 2)}, which gives ${fmt((140 - age) * kg / (72 * mg), 1)}.`,
        female ? `Multiply by 0.85 for female: ${fmt(answer, 1)} mL/min.` : `No extra step for male: ${fmt(answer, 1)} mL/min.`
      ] : []}
    />
  )
}

// ---------- Fantasy football ----------
const statNames: [keyof StatLine, string][] = [
  ['passYds', 'Passing yards'], ['passTD', 'Passing TDs'], ['int', 'Interceptions'], ['rushYds', 'Rushing yards'], ['rushTD', 'Rushing TDs'],
  ['rec', 'Catches'], ['recYds', 'Receiving yards'], ['recTD', 'Receiving TDs'], ['fumbles', 'Fumbles lost'], ['twoPt', '2 point plays']
]
const blank: StatLine = { passYds: 0, passTD: 0, int: 0, rushYds: 0, rushTD: 0, rec: 0, recYds: 0, recTD: 0, fumbles: 0, twoPt: 0 }

export const FantasyCalculator: React.FC = () => {
  const [names, setNames] = useState(['Player A', 'Player B'])
  const [stats, setStats] = useState<StatLine[]>([{ ...blank, rushYds: 85, rushTD: 1, rec: 2, recYds: 12 }, { ...blank, rec: 9, recYds: 92 }])
  const [format, setFormat] = useState<'0' | '0.5' | '1'>('1')
  const [passTD, setPassTD] = useState<'4' | '6'>('4')
  const parts = stats.map(s => fantasyParts(s, Number(format), Number(passTD)))
  const points = parts.map(p => p.reduce((sum, [, v]) => sum + v, 0))
  const gap = Math.abs(points[0] - points[1])
  const best = points[0] >= points[1] ? 0 : 1
  const top = Math.max(1, ...points)
  const load = (a: Partial<StatLine>, b: Partial<StatLine>, n: [string, string]) => { setStats([{ ...blank, ...a }, { ...blank, ...b }]); setNames(n) }

  return (
    <Tool
      inputs={<>
        <Segmented label="Points per catch" value={format} onChange={setFormat} options={[['0', 'Standard'], ['0.5', 'Half PPR'], ['1', 'Full PPR']]} />
        <Segmented label="Points for a passing touchdown" value={passTD} onChange={setPassTD} options={[['4', '4 point passing TD'], ['6', '6 point passing TD']]} />
        <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-2">
          <span />
          {names.map((n, i) => <input key={i} aria-label={`Name of player ${i + 1}`} value={n} onChange={e => setNames(l => l.map((x, j) => j === i ? e.target.value : x))} className={`w-full rounded-lg border-b-4 px-2 py-2 text-center font-bold text-gray-900 ${i ? 'border-violet-500 bg-violet-50' : 'border-amber-400 bg-amber-50'}`} />)}
          {statNames.map(([key, label]) => (
            <React.Fragment key={key}>
              <span className="text-sm font-medium text-gray-700">{label}</span>
              {stats.map((s, i) => <NumField key={i} hideLabel label={`${label}, ${names[i]}`} value={s[key]} onChange={n => setStats(l => l.map((x, j) => j === i ? { ...x, [key]: n } : x))} />)}
            </React.Fragment>
          ))}
        </div>
        <Examples items={[
          ['Runner or receiver', () => load({ rushYds: 85, rushTD: 1, rec: 2, recYds: 12 }, { rec: 9, recYds: 92 }, ['Runner', 'Receiver'])],
          ['Two quarterbacks', () => load({ passYds: 310, passTD: 2, int: 1, rushYds: 5 }, { passYds: 215, passTD: 1, rushYds: 62, rushTD: 1 }, ['Pocket QB', 'Running QB'])],
          ['Clear all', () => load({}, {}, ['Player A', 'Player B'])]
        ]} />
      </>}
      result={
        <Result label={gap < 0.05 ? 'Dead even' : `${names[best]} wins by`} value={gap < 0.05 ? `${fmt(points[0], 2)} each` : `${fmt(gap, 2)} points`}
          note={gap < 2 ? 'Very close. Look at the matchup, or spin for it.' : undefined}>
          <div className="space-y-4">
            {points.map((p, i) => (
              <div key={i}>
                <div className="mb-1 flex justify-between"><span className="font-semibold">{names[i]}</span><strong className="text-xl tabular-nums">{fmt(p, 2)}</strong></div>
                <div className="h-4 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full transition-all ${i ? 'bg-violet-400' : 'bg-amber-400'}`} style={{ width: `${Math.max(0, p / top * 100)}%` }} /></div>
              </div>
            ))}
          </div>
        </Result>
      }
      steps={parts.map((p, i) => `${names[i]}: ${p.filter(([, v]) => v).map(([n, v]) => `${n.toLowerCase()} ${fmt(v, 2)}`).join(', ') || 'no stats yet'}. Total ${fmt(points[i], 2)}.`)}
    />
  )
}

// ---------- Bottleneck ----------
export const BottleneckCalculator: React.FC = () => {
  const [mode, setMode] = useState<'parts' | 'test'>('parts')
  const [cpu, setCpu] = useState('AMD Ryzen 5 3600')
  const [gpu, setGpu] = useState('NVIDIA RTX 4070')
  const [res, setRes] = useState<keyof typeof resolutions>('1440p')
  const [game, setGame] = useState<'big' | 'light'>('big')
  const [gpuUse, setGpuUse] = useState(70)
  const [coreUse, setCoreUse] = useState(95)
  const [capped, setCapped] = useState(false)
  const r = bottleneck(cpus.find(c => c[0] === cpu)![1], gpus.find(g => g[0] === gpu)![1], res, game === 'light')
  const top = Math.max(r.cpu, r.gpu)
  const verdict = r.gap <= 12 ? 'Well matched' : r.limit === 'gpu' ? 'The GPU sets the pace' : 'The CPU holds it back'
  const advice = r.gap <= 12 ? 'Neither part waits long for the other. Spend on a bigger upgrade later, not on fixing this.'
    : r.limit === 'gpu' ? 'This is the healthy kind. The graphics card is fully used, and turning settings down gives you more frames.'
      : 'The graphics card waits for the processor. A higher resolution or prettier settings cost you little here. A faster CPU would add frames.'
  const tested = capped ? ['A frame cap is on', 'Your PC could run faster but has been told not to. Turn off V-Sync and frame limits, then test again.']
    : gpuUse >= 93 ? ['GPU limited', 'The graphics card is working flat out, which is what you want in most games. Lower the settings for more frames.']
      : coreUse >= 90 ? ['CPU limited', 'One processor core is full and the graphics card is waiting. Try a higher resolution, close background apps, or plan a CPU upgrade.']
        : ['Not clear yet', 'Neither part is full. Look for a frame cap, slow memory, heat, or a game that is just badly made. Test a second game.']

  return (
    <Tool
      inputs={<>
        <Segmented label="Method" value={mode} onChange={setMode} options={[['parts', 'Compare parts'], ['test', 'Test my own PC']]} />
        {mode === 'parts' ? <>
          <Select label="Processor (CPU)" value={cpu} onChange={setCpu} options={cpus.map(c => [c[0], c[0]])} />
          <Select label="Graphics card (GPU)" value={gpu} onChange={setGpu} options={gpus.map(g => [g[0], g[0]])} />
          <div><p className="mb-1.5 text-sm font-semibold text-gray-700">Screen</p><Segmented label="Screen resolution" value={res} onChange={setRes} options={[['1080p', '1080p'], ['1440p', '1440p'], ['4K', '4K']]} /></div>
          <div><p className="mb-1.5 text-sm font-semibold text-gray-700">Games you play</p><Segmented label="Kind of game" value={game} onChange={setGame} options={[['big', 'Big new games, high settings'], ['light', 'Esports, low settings']]} /></div>
          <Warning>The frame rates are our own rounded estimates, not lab results. Use them to compare parts, then confirm with the test on your own PC.</Warning>
        </> : <>
          <p className="text-gray-700">Play a real match for ten minutes with a usage overlay on screen, then enter what you saw.</p>
          <SliderField id="gpuuse" label="GPU usage" suffix="%" value={gpuUse} min={0} max={100} onChange={v => setGpuUse(Math.min(100, v))} />
          <SliderField id="coreuse" label="Busiest CPU core" suffix="%" value={coreUse} min={0} max={100} onChange={v => setCoreUse(Math.min(100, v))} />
          <label className="flex items-center gap-2 text-gray-700"><input type="checkbox" checked={capped} onChange={e => setCapped(e.target.checked)} className="h-5 w-5 accent-violet-600" /> V-Sync or a frame limit was on</label>
        </>}
      </>}
      result={mode === 'parts' ? (
        <Result label={`${res}, about ${r.fps} frames per second`} value={verdict} note={advice} rows={[['Gap between the two parts', `${r.gap}%`]]}>
          <div className="space-y-4">
            {([['CPU can prepare', r.cpu, 'bg-amber-400', cpu], ['GPU can draw', r.gpu, 'bg-violet-400', gpu]] as const).map(([label, v, color, part]) => (
              <div key={label}>
                <div className="mb-1 flex items-baseline justify-between gap-3 text-sm"><span>{label}<span className="block text-xs text-gray-400">{part}</span></span><strong className="whitespace-nowrap text-lg tabular-nums">~{v} fps</strong></div>
                <div className="h-4 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${v / top * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </Result>
      ) : <Result label="What your numbers say" value={tested[0]} note={tested[1]} />}
      steps={mode === 'parts' ? [
        `The CPU gets about ${r.cpu} frames ready each second in this kind of game. Screen size hardly changes that.`,
        `The GPU draws about ${r.gpu} frames each second at ${res}.`,
        `You see the lower number: about ${r.fps}.`,
        `The gap is 1 − ${Math.min(r.cpu, r.gpu)} ÷ ${top} = ${r.gap}%.`
      ] : []}
    />
  )
}

// ---------- Cultist Circle ----------
type Slot = { name: string; value: number }
const rub = (n: number) => `₽${Math.round(n).toLocaleString('en-US')}`

export const CultistCircleCalculator: React.FC = () => {
  const [items, setItems] = useState<[string, number][]>([])
  const [failed, setFailed] = useState(false)
  const [slots, setSlots] = useState<Slot[]>([])
  const [query, setQuery] = useState('')
  const [own, setOwn] = useState(50000)
  const [amulet, setAmulet] = useState(false)

  useEffect(() => {
    let live = true
    fetch('/data/tarkov-items.json').then(r => { if (!r.ok) throw new Error(); return r.json() }).then(d => { if (live) setItems(d) }).catch(() => { if (live) setFailed(true) })
    return () => { live = false }
  }, [])

  const r = circle(slots.map(s => s.value), amulet)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = words.length ? items.filter(([n]) => { const t = n.toLowerCase(); return words.every(w => t.includes(w)) }).slice(0, 8) : []
  const add = (name: string, value: number) => { if (slots.length < 5) { setSlots(s => [...s, { name, value }]); setQuery('') } }
  // Cheapest single items that would still reach the top threshold
  const fillers = r.to400 > 0 && slots.length < 5 ? [...items].filter(i => i[1] >= r.to400).sort((a, b) => a[1] - b[1]).slice(0, 4) : []
  const stage = r.total >= 400000 ? ['Top threshold reached', '25% chance of a 6 hour ritual that gives items for your active quests or hideout. Otherwise 14 hours with a better chance of rare items.']
    : r.total >= 350001 ? ['Rare item threshold', 'A better chance of rare, high value items. The ritual takes 14 hours.']
      : ['Below 350,001', 'Ordinary rewards for this value. Add more to reach a threshold.']

  return (
    <Tool
      inputs={<>
        <div>
          <label className="block text-sm font-semibold text-gray-700">Search an item to sacrifice
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder={failed ? 'Item list did not load. Use your own value below.' : 'LEDX, grenade case, GP coin...'} disabled={slots.length >= 5} className={`${textBox} mt-1.5 disabled:bg-gray-100`} />
          </label>
          {found.length > 0 && (
            <ul className="mt-2 divide-y divide-gray-100 overflow-hidden rounded-xl border border-gray-200">
              {found.map(([n, v]) => <li key={n}><button type="button" onClick={() => add(n, v)} className="flex w-full justify-between gap-3 px-3 py-2.5 text-left text-sm text-gray-800 hover:bg-violet-50"><span>{n}</span><strong className="tabular-nums">{rub(v)}</strong></button></li>)}
            </ul>
          )}
          {words.length > 0 && items.length > 0 && found.length === 0 && <p className="mt-2 text-sm text-gray-500">No item matches. Check the spelling, or add your own value.</p>}
        </div>
        <div className="flex items-end gap-3">
          <div className="flex-1"><NumField label="Or add a base value yourself" prefix="₽" value={own} min={0} onChange={setOwn} /></div>
          <button type="button" disabled={slots.length >= 5 || own <= 0} onClick={() => add('My item', own)} className="rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white hover:bg-violet-500 disabled:opacity-40">Add</button>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-gray-700">In the circle ({slots.length} of 5)</p>
          <ul className="space-y-2">
            {Array.from({ length: 5 }, (_, i) => slots[i] ? (
              <li key={i} className="flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 py-2 pl-3 pr-1 text-sm text-gray-900">
                <span className="min-w-0 flex-1">{slots[i].name}</span><strong className="tabular-nums">{rub(slots[i].value)}</strong>
                <button type="button" aria-label={`Remove ${slots[i].name}`} onClick={() => setSlots(s => s.filter((_, j) => j !== i))} className="p-2 text-gray-500 hover:text-red-600"><X className="h-4 w-4" /></button>
              </li>
            ) : <li key={i} className="rounded-xl border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-400">Empty slot</li>)}
          </ul>
        </div>
        <label className="flex items-center gap-2 text-gray-700"><input type="checkbox" checked={amulet} onChange={e => setAmulet(e.target.checked)} className="h-5 w-5 accent-violet-600" /> Sacred Amulet in its slot (adds 15%)</label>
      </>}
      result={
        <Result label="Sacrifice value" value={rub(r.total)} note={amulet ? `Base ${rub(r.base)} plus 15% from the amulet` : 'Sum of the base values'}
          rows={[['Still needed for ₽350,001', r.to350 ? rub(r.to350) : 'Reached'], ['Still needed for ₽400,000', r.to400 ? rub(r.to400) : 'Reached']]}>
          <div className="relative h-5 overflow-hidden rounded-full bg-white/10">
            <div className={`h-full transition-all ${r.total >= 400000 ? 'bg-emerald-400' : 'bg-amber-400'}`} style={{ width: `${Math.min(100, r.total / 440000 * 100)}%` }} />
            {[350001, 400000].map(t => <span key={t} className="absolute top-0 h-full w-0.5 bg-white" style={{ left: `${t / 440000 * 100}%` }} />)}
          </div>
          <p className="mt-4 text-lg font-bold text-amber-300">{stage[0]}</p>
          <p className="mt-1 text-sm text-gray-300">{stage[1]}</p>
          {fillers.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-gray-300">One more item that reaches ₽400,000 with the least left over:</p>
              <ul className="space-y-1.5">{fillers.map(([n, v]) => <li key={n}><button type="button" onClick={() => add(n, v)} className="flex w-full justify-between gap-3 rounded-lg bg-white/5 px-3 py-2 text-left text-sm hover:bg-white/15"><span>{n}</span><strong className="tabular-nums">{rub(v)}</strong></button></li>)}</ul>
            </div>
          )}
        </Result>
      }
    />
  )
}
