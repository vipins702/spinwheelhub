// Pure maths for the calculator pages. No screens in here, so every function can be tested on its own.

export const fmt = (n: number, digits = 4) =>
  Number.isFinite(n) ? (Object.is(Math.round(n * 1e10), -0) ? 0 : n).toLocaleString('en-US', { maximumFractionDigits: digits }) : '-'

export const usd = (n: number) =>
  Number.isFinite(n) ? n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : '-'

// ---- Everyday calculator: a small expression reader, so nothing typed is ever run as code ----
export const evaluate = (input: string): number => {
  const s = input.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, `(${Math.PI})`)
  let i = 0
  let lastWasPercent = false
  const fail = () => { throw new Error('Check the sum') }

  const expression = (): number => {
    let left = term()
    while (s[i] === '+' || s[i] === '-') {
      const sign = s[i++] === '+' ? 1 : -1
      const right = term()
      // 80 - 25% means "take 25% off 80", as on a phone or desk calculator
      left += sign * (lastWasPercent ? left * right : right)
      lastWasPercent = false
    }
    return left
  }
  const term = (): number => {
    let left = unary()
    for (;;) {
      if (s[i] === '*') { i++; left *= unary(); lastWasPercent = false }
      else if (s[i] === '/') { i++; left /= unary(); lastWasPercent = false }
      else if (s[i] === '(' || s[i] === '√') { left *= unary(); lastWasPercent = false }
      else return left
    }
  }
  const unary = (): number => {
    if (s[i] === '-') { i++; return -unary() }
    if (s[i] === '+') { i++; return unary() }
    return power()
  }
  const power = (): number => {
    const base = postfix()
    if (s[i] === '^') { i++; const p = unary(); lastWasPercent = false; return Math.pow(base, p) }
    return base
  }
  const postfix = (): number => {
    let value = atom()
    lastWasPercent = false
    while (s[i] === '%') { i++; value /= 100; lastWasPercent = true }
    return value
  }
  const atom = (): number => {
    if (s[i] === '√') { i++; return Math.sqrt(atom()) }
    if (s[i] === '(') {
      i++
      const value = expression()
      if (s[i] === ')') i++
      else if (i < s.length) fail()
      return value
    }
    const match = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i))
    if (!match) return fail() as never
    i += match[0].length
    return Number(match[0])
  }

  const result = expression()
  if (i < s.length || !Number.isFinite(result)) fail()
  return Number(result.toPrecision(12))
}

// ---- Money ----
export interface LoanYear { year: number; interest: number; principal: number; balance: number }

export const loan = (amount: number, apr: number, months: number, extra = 0) => {
  const r = apr / 1200
  const n = Math.max(1, Math.round(months))
  const payment = r === 0 ? amount / n : amount * r / (1 - Math.pow(1 + r, -n))
  const run = (more: number) => {
    let balance = amount
    let interest = 0
    let count = 0
    const years: LoanYear[] = []
    while (balance > 0.005 && count < n) {
      const i = balance * r
      const principal = Math.min(balance, payment + more - i)
      balance -= principal
      interest += i
      if (count % 12 === 0) years.push({ year: count / 12 + 1, interest: 0, principal: 0, balance: 0 })
      const y = years[years.length - 1]
      y.interest += i
      y.principal += principal
      y.balance = Math.max(0, balance)
      count++
    }
    return { interest, months: count, years }
  }
  const base = run(0)
  const faster = run(extra)
  return { payment, base, faster }
}

export const cd = (deposit: number, rate: number, months: number, compounding: number | 'apy') => {
  const apy = compounding === 'apy' ? rate / 100 : Math.pow(1 + rate / 100 / compounding, compounding) - 1
  const at = (m: number) => deposit * Math.pow(1 + apy, m / 12)
  return { apy: apy * 100, balance: at(months), interest: at(months) - deposit, at }
}

// ---- Whole numbers ----
export const gcd = (a: number, b: number): number => { while (b) [a, b] = [b, a % b]; return Math.abs(a) }
export const gcfOf = (list: number[]) => list.reduce(gcd)
export const lcmOf = (list: number[]) =>
  list.reduce((acc, n) => { const b = BigInt(n); let x = acc, y = b; while (y) [x, y] = [y, x % y]; return acc / x * b }, 1n)

export const primeFactors = (n: number): [number, number][] => {
  const out: [number, number][] = []
  for (let p = 2; p * p <= n; p += p === 2 ? 1 : 2) {
    let k = 0
    while (n % p === 0) { n /= p; k++ }
    if (k) out.push([p, k])
  }
  if (n > 1) out.push([n, 1])
  return out
}

export const parseNumbers = (text: string) =>
  [...new Set((text.match(/\d+/g) || []).map(Number).filter(n => n >= 1 && n <= 1e9))].slice(0, 10)

// Turns 1.5 : 2.25 into whole numbers before dividing by the common factor
export const simplifyRatio = (a: number, b: number): [number, number] => {
  const places = (n: number) => { const t = String(n); return t.includes('.') ? t.split('.')[1].length : 0 }
  const scale = Math.pow(10, Math.min(8, Math.max(places(a), places(b))))
  const x = Math.round(a * scale)
  const y = Math.round(b * scale)
  const g = gcd(x, y) || 1
  return [x / g, y / g]
}

// ---- Dates, all in UTC so daylight saving never shifts a day ----
const DAY = 86400000
export const parseDay = (iso: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return null
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))
  d.setUTCFullYear(+m[1])
  return d.getUTCMonth() === +m[2] - 1 ? d : null
}

export const ageBetween = (birth: Date, on: Date) => {
  const days = Math.round((on.getTime() - birth.getTime()) / DAY)
  // Whole months first, then the days left over. Short months use their last day.
  const addMonths = (n: number) => {
    const y = birth.getUTCFullYear()
    const m = birth.getUTCMonth() + n
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
    return new Date(Date.UTC(y, m, Math.min(birth.getUTCDate(), last)))
  }
  let total = (on.getUTCFullYear() - birth.getUTCFullYear()) * 12 + on.getUTCMonth() - birth.getUTCMonth()
  if (addMonths(total) > on) total--
  const years = Math.floor(total / 12)
  const passed = addMonths(years * 12).getTime() === on.getTime()
  const next = passed ? on : addMonths((years + 1) * 12)
  return {
    years,
    months: total % 12,
    days: Math.round((on.getTime() - addMonths(total).getTime()) / DAY),
    totalDays: days,
    totalMonths: total,
    nextBirthday: next,
    daysToBirthday: Math.round((next.getTime() - on.getTime()) / DAY),
    turning: passed ? years : years + 1
  }
}

// ---- Shapes ----
export type Solid = 'box' | 'cylinder' | 'sphere' | 'cone' | 'pyramid'
export const solidVolume = (shape: Solid, a: number, b: number, c: number) => {
  switch (shape) {
    case 'box': return a * b * c
    case 'cylinder': return Math.PI * a * a * c
    case 'sphere': return 4 / 3 * Math.PI * a ** 3
    case 'cone': return Math.PI * a * a * c / 3
    case 'pyramid': return a * b * c / 3
  }
}

export const line = (x1: number, y1: number, x2: number, y2: number) => {
  const run = x2 - x1
  const rise = y2 - y1
  const m = run === 0 ? NaN : rise / run
  return { rise, run, m, b: y1 - m * x1, angle: Math.atan2(Math.abs(rise), Math.abs(run)) * 180 / Math.PI, length: Math.hypot(rise, run) }
}

// ---- Matrices ----
export const multiply = (a: number[][], b: number[][]) =>
  a.map(row => b[0].map((_, j) => Number(row.reduce((sum, v, k) => sum + v * b[k][j], 0).toPrecision(12))))

// ---- Chemistry: standard atomic weights, rounded as printed on most periodic tables ----
const weights = 'H1.008 He4.0026 Li6.94 Be9.0122 B10.81 C12.011 N14.007 O15.999 F18.998 Ne20.180 Na22.990 Mg24.305 Al26.982 Si28.085 P30.974 S32.06 Cl35.45 Ar39.95 K39.098 Ca40.078 Sc44.956 Ti47.867 V50.942 Cr51.996 Mn54.938 Fe55.845 Co58.933 Ni58.693 Cu63.546 Zn65.38 Ga69.723 Ge72.630 As74.922 Se78.971 Br79.904 Kr83.798 Rb85.468 Sr87.62 Y88.906 Zr91.224 Nb92.906 Mo95.95 Tc97 Ru101.07 Rh102.91 Pd106.42 Ag107.87 Cd112.41 In114.82 Sn118.71 Sb121.76 Te127.60 I126.90 Xe131.29 Cs132.91 Ba137.33 La138.91 Ce140.12 Pr140.91 Nd144.24 Pm145 Sm150.36 Eu151.96 Gd157.25 Tb158.93 Dy162.50 Ho164.93 Er167.26 Tm168.93 Yb173.05 Lu174.97 Hf178.49 Ta180.95 W183.84 Re186.21 Os190.23 Ir192.22 Pt195.08 Au196.97 Hg200.59 Tl204.38 Pb207.2 Bi208.98 Po209 At210 Rn222 Fr223 Ra226 Ac227 Th232.04 Pa231.04 U238.03 Np237 Pu244 Am243 Cm247 Bk247 Cf251 Es252 Fm257 Md258 No259 Lr262 Rf267 Db268 Sg269 Bh270 Hs269 Mt277 Ds281 Rg282 Cn285 Nh286 Fl290 Mc290 Lv293 Ts294 Og294'
export const atomicWeight: Record<string, number> = Object.fromEntries(
  weights.split(' ').map(t => { const m = /^([A-Za-z]+)([\d.]+)$/.exec(t)!; return [m[1], Number(m[2])] })
)

export const parseFormula = (text: string): Record<string, number> => {
  const s = text.replace(/[₀-₉]/g, d => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(d))).replace(/[[{]/g, '(').replace(/[\]}]/g, ')').replace(/\s+/g, '')
  const total: Record<string, number> = {}
  // Water of crystallisation: CuSO4·5H2O is CuSO4 plus five H2O
  for (const part of s.split(/[·•*.]/)) {
    const lead = /^\d+/.exec(part)
    const times = lead ? Number(lead[0]) : 1
    const body = lead ? part.slice(lead[0].length) : part
    if (!body) throw new Error('Type a formula such as H2O')
    let i = 0
    const count = () => { const m = /^\d+/.exec(body.slice(i)); if (!m) return 1; i += m[0].length; return Number(m[0]) }
    const group = (depth: number): Record<string, number> => {
      const out: Record<string, number> = {}
      while (i < body.length) {
        if (body[i] === '(') {
          i++
          const inner = group(depth + 1)
          const n = count()
          for (const k in inner) out[k] = (out[k] || 0) + inner[k] * n
        } else if (body[i] === ')') {
          if (!depth) throw new Error('There is an extra closing bracket')
          i++
          return out
        } else {
          const m = /^[A-Z][a-z]?/.exec(body.slice(i))
          if (!m) throw new Error(`"${body[i]}" is not a symbol. Start each element with a capital letter.`)
          if (!atomicWeight[m[0]]) throw new Error(`"${m[0]}" is not an element`)
          i += m[0].length
          out[m[0]] = (out[m[0]] || 0) + count()
        }
      }
      if (depth) throw new Error('A bracket is not closed')
      return out
    }
    const atoms = group(0)
    for (const k in atoms) total[k] = (total[k] || 0) + atoms[k] * times
  }
  return total
}

// ---- Health ----
export const cockcroftGault = (o: { age: number; kg: number; scr: number; female: boolean }) =>
  (140 - o.age) * o.kg / (72 * o.scr) * (o.female ? 0.85 : 1)

export const idealWeight = (heightIn: number, female: boolean) => (female ? 45.5 : 50) + 2.3 * (heightIn - 60)

// ---- Fantasy football ----
export interface StatLine {
  passYds: number; passTD: number; int: number; rushYds: number; rushTD: number
  rec: number; recYds: number; recTD: number; fumbles: number; twoPt: number
}
export const fantasyParts = (s: StatLine, perCatch: number, perPassTD: number): [string, number][] => [
  ['Passing yards', s.passYds / 25],
  ['Passing touchdowns', s.passTD * perPassTD],
  ['Interceptions', s.int * -2],
  ['Rushing yards', s.rushYds / 10],
  ['Rushing touchdowns', s.rushTD * 6],
  ['Catches', s.rec * perCatch],
  ['Receiving yards', s.recYds / 10],
  ['Receiving touchdowns', s.recTD * 6],
  ['Fumbles lost', s.fumbles * -2],
  ['Two point plays', s.twoPt * 2]
]

// ---- PC bottleneck. Rounded estimates of average frame rates in big modern games, not lab results. ----
export const cpus: [string, number][] = [
  ['AMD Ryzen 7 9800X3D', 235], ['AMD Ryzen 9 9950X3D', 235], ['AMD Ryzen 7 7800X3D', 220], ['AMD Ryzen 7 9700X', 190], ['AMD Ryzen 5 9600X', 185],
  ['AMD Ryzen 7 7700X', 180], ['AMD Ryzen 5 7600X', 175], ['AMD Ryzen 5 7600', 170], ['AMD Ryzen 5 7500F', 165], ['AMD Ryzen 7 5800X3D', 180],
  ['AMD Ryzen 9 5900X', 155], ['AMD Ryzen 7 5700X', 148], ['AMD Ryzen 5 5600X', 145], ['AMD Ryzen 5 5600', 140], ['AMD Ryzen 5 5500', 118],
  ['AMD Ryzen 7 3700X', 112], ['AMD Ryzen 5 3600', 108], ['AMD Ryzen 5 2600', 82],
  ['Intel Core Ultra 9 285K', 200], ['Intel Core Ultra 7 265K', 195], ['Intel Core Ultra 5 245K', 180],
  ['Intel Core i9-14900K', 210], ['Intel Core i7-14700K', 205], ['Intel Core i5-14600K', 192], ['Intel Core i5-14400F', 155],
  ['Intel Core i5-13600K', 188], ['Intel Core i5-13400F', 152], ['Intel Core i7-12700K', 175], ['Intel Core i5-12600K', 162], ['Intel Core i5-12400F', 142],
  ['Intel Core i7-10700K', 128], ['Intel Core i5-10400F', 108], ['Intel Core i7-9700K', 118], ['Intel Core i5-9400F', 92], ['Intel Core i7-7700K', 92]
]
export const gpus: [string, number][] = [
  ['NVIDIA RTX 5090', 195], ['NVIDIA RTX 5080', 142], ['NVIDIA RTX 5070 Ti', 124], ['NVIDIA RTX 5070', 98], ['NVIDIA RTX 5060 Ti', 72], ['NVIDIA RTX 5060', 60],
  ['NVIDIA RTX 4090', 162], ['NVIDIA RTX 4080 Super', 130], ['NVIDIA RTX 4070 Ti Super', 112], ['NVIDIA RTX 4070 Super', 97], ['NVIDIA RTX 4070', 83],
  ['NVIDIA RTX 4060 Ti', 62], ['NVIDIA RTX 4060', 49], ['NVIDIA RTX 3090', 84], ['NVIDIA RTX 3080', 77], ['NVIDIA RTX 3070', 60], ['NVIDIA RTX 3060 Ti', 53],
  ['NVIDIA RTX 3060', 40], ['NVIDIA RTX 2060', 32], ['NVIDIA GTX 1660 Super', 26], ['NVIDIA GTX 1650', 16],
  ['AMD RX 9070 XT', 118], ['AMD RX 9070', 105], ['AMD RX 9060 XT', 70], ['AMD RX 7900 XTX', 130], ['AMD RX 7900 XT', 113], ['AMD RX 7800 XT', 84],
  ['AMD RX 7700 XT', 70], ['AMD RX 7600', 46], ['AMD RX 6800 XT', 78], ['AMD RX 6700 XT', 55], ['AMD RX 6600', 36], ['Intel Arc B580', 50]
]
export const resolutions = { '1080p': 1.38, '1440p': 1, '4K': 0.56 } as const
export const bottleneck = (cpuFps: number, gpuFps: number, res: keyof typeof resolutions, light: boolean) => {
  const boost = light ? 1.8 : 1
  const cpu = Math.round(cpuFps * boost)
  const gpu = Math.round(gpuFps * resolutions[res] * (light ? 2.4 : 1))
  const low = Math.min(cpu, gpu)
  return { cpu, gpu, fps: low, limit: cpu < gpu ? 'cpu' as const : 'gpu' as const, gap: Math.round((1 - low / Math.max(cpu, gpu)) * 100) }
}

// ---- Tarkov Cultist Circle. Thresholds from the Escape from Tarkov wiki. ----
export const circle = (values: number[], amulet: boolean) => {
  const base = values.reduce((a, b) => a + b, 0)
  const total = Math.round(base * (amulet ? 1.15 : 1))
  // Base value still to add, after the amulet bonus is counted
  const missing = (goal: number) => Math.max(0, Math.ceil(goal / (amulet ? 1.15 : 1)) - base)
  return { base, total, to350: missing(350001), to400: missing(400000) }
}
