import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { randomInt } from '../utils/random'

const C = 250 // centre of the 500 x 500 drawing
const R = 236
const SLICES = ['#3369e8', '#d50f25', '#eeb211', '#009925', '#8e44ad', '#f4681f']
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({ left: (i * 37) % 100, delay: (i % 7) * 0.08, color: SLICES[i % SLICES.length] }))

const point = (deg: number, r: number) => `${C + r * Math.cos(deg * Math.PI / 180)} ${C + r * Math.sin(deg * Math.PI / 180)}`

interface Props {
    names: string[]
    // The team the next drawn name will join
    team: { title: string, color: string }
    onPick: (name: string) => void
    onFillRest: () => void
}

// Draws one name at a time. The pointer is on the right; angles run clockwise from it.
const TeamWheel: React.FC<Props> = ({ names, team, onPick, onFillRest }) => {
    const [spinning, setSpinning] = useState(false)
    const [picked, setPicked] = useState<string | null>(null)
    const [spun, setSpun] = useState(false)
    const [sound, setSound] = useState(true)
    const wheel = useRef<SVGGElement>(null)
    const pointer = useRef<SVGGElement>(null)
    const rotation = useRef(0)
    const frame = useRef(0)
    const timer = useRef(0)
    const audio = useRef<AudioContext | null>(null)
    const soundOn = useRef(true)
    soundOn.current = sound

    const slice = 360 / Math.max(names.length, 1)

    useEffect(() => () => {
        cancelAnimationFrame(frame.current)
        clearTimeout(timer.current)
        audio.current?.close().catch(() => { })
    }, [])

    const turn = (deg: number) => {
        rotation.current = deg
        wheel.current?.setAttribute('transform', `rotate(${deg} ${C} ${C})`)
    }

    const tick = () => {
        pointer.current?.animate?.([{ transform: 'rotate(-14deg)' }, { transform: 'rotate(0deg)' }], { duration: 90 })
        const ctx = audio.current
        if (!ctx || !soundOn.current) return
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.value = 900
        gain.gain.setValueAtTime(0.12, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
        osc.connect(gain).connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.05)
    }

    // A slow turn until the first spin, so the wheel looks ready to go
    useEffect(() => {
        if (spun || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        let id = requestAnimationFrame(function idle() {
            turn(rotation.current + 0.15)
            id = requestAnimationFrame(idle)
        })
        return () => cancelAnimationFrame(id)
    }, [spun])

    const spin = () => {
        if (spinning || picked || names.length === 0) return
        try { audio.current ??= new AudioContext() } catch { /* no sound on this device */ }
        const index = randomInt(names.length)
        // Stop somewhere inside the chosen slice, not always dead centre
        const stopAt = (index + 0.15 + randomInt(70) / 100) * slice
        const from = rotation.current
        const to = from + 360 * 6 + (((-stopAt - from) % 360) + 360) % 360
        const ms = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 400 : 5000
        const start = performance.now()
        let lastSlice = Math.floor(from / slice)
        setSpun(true)
        setSpinning(true)

        const finish = () => {
            cancelAnimationFrame(frame.current)
            clearTimeout(timer.current)
            turn(to)
            setSpinning(false)
            setPicked(names[index])
        }
        const step = (now: number) => {
            const t = Math.min(1, (now - start) / ms)
            const deg = from + (to - from) * (1 - Math.pow(1 - t, 4))
            turn(deg)
            const current = Math.floor(deg / slice)
            if (current !== lastSlice) { lastSlice = current; tick() }
            if (t < 1) frame.current = requestAnimationFrame(step)
            else finish()
        }
        frame.current = requestAnimationFrame(step)
        // Animation frames pause in a background tab, so the result must not depend on them
        timer.current = window.setTimeout(finish, ms + 300)
    }

    const next = () => {
        if (!picked) return
        setPicked(null)
        onPick(picked)
    }

    const labelled = names.length <= 60
    const fontSize = Math.min(34, Math.max(9, (2 * Math.PI * R * 0.66 / Math.max(names.length, 1)) * 0.55))
    const maxChars = Math.max(6, Math.floor((R * 0.66) / (fontSize * 0.56)))

    return (
        <div className="relative text-center">
            <p className="text-sm text-gray-600 mb-1">Next spin joins <span className="inline-block px-2 py-0.5 rounded-full text-white font-bold" style={{ backgroundColor: team.color }}>{team.title}</span></p>

            <button onClick={spin} aria-label="Spin the wheel" className="block w-full max-w-[520px] mx-auto rounded-full select-none">
                <svg viewBox="0 0 500 500" className="w-full h-auto" style={{ filter: 'drop-shadow(0 14px 24px rgb(0 0 0 / 0.25))' }}>
                    <g ref={wheel} transform={`rotate(${rotation.current} ${C} ${C})`}>
                        {names.length === 1 ? <circle cx={C} cy={C} r={R} fill={SLICES[0]} /> : names.map((name, i) => {
                            // The last slice must not share a color with the first
                            const shade = i === names.length - 1 && i % SLICES.length === 0 ? 2 : i % SLICES.length
                            return <path key={`${name}-${i}`} d={`M ${C} ${C} L ${point(i * slice, R)} A ${R} ${R} 0 0 1 ${point((i + 1) * slice, R)} Z`} fill={SLICES[shade]} />
                        })}
                        {labelled && names.map((name, i) => (
                            <text key={`${name}-${i}`} x={C + R - 18} y={C} textAnchor="end" dominantBaseline="central" fill="#fff" stroke="rgb(0 0 0 / 0.35)" strokeWidth={fontSize * 0.12} paintOrder="stroke" fontSize={fontSize} fontWeight={700} transform={`rotate(${(i + 0.5) * slice} ${C} ${C})`}>
                                {name.length > maxChars ? `${name.slice(0, maxChars - 1)}…` : name}
                            </text>
                        ))}
                    </g>
                    <circle cx={C} cy={C} r={R + 4} fill="none" stroke="#fff" strokeWidth={9} />
                    <circle cx={C} cy={C} r={46} fill="#fff" style={{ filter: 'drop-shadow(0 3px 6px rgb(0 0 0 / 0.3))' }} />
                    <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fontSize={22} fontWeight={800} fill="#4c1d95">SPIN</text>
                    <g ref={pointer} style={{ transformOrigin: '492px 250px' }}>
                        <path d="M 456 250 L 498 228 L 498 272 Z" fill="#111827" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
                    </g>
                    {!spun && (
                        <text x={C} y={C + 128} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff" stroke="rgb(0 0 0 / 0.55)" strokeWidth={6} paintOrder="stroke">Click to spin</text>
                    )}
                </svg>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-3">
                <button onClick={spin} disabled={spinning || !!picked} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-3 rounded-full text-lg font-bold shadow-md disabled:opacity-50">
                    {spinning ? 'Spinning…' : `Spin (${names.length} left)`}
                </button>
                <button onClick={onFillRest} disabled={spinning || !!picked} className="text-sm font-semibold text-purple-700 hover:underline disabled:opacity-50">
                    Place everyone else
                </button>
                <button onClick={() => setSound(s => !s)} aria-label={sound ? 'Turn sound off' : 'Turn sound on'} className="p-2 rounded-full text-gray-500 hover:text-purple-700">
                    {sound ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </button>
            </div>

            {picked && (
                <div className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden rounded-xl bg-slate-900/35 backdrop-blur-[2px] p-4" role="alertdialog" aria-label={`${picked} joins ${team.title}`}>
                    {CONFETTI.map((c, i) => (
                        <motion.span key={i} aria-hidden="true" className="absolute top-0 w-2 h-3 rounded-sm" style={{ left: `${c.left}%`, backgroundColor: c.color }} initial={{ y: -20, rotate: 0 }} animate={{ y: 600, rotate: 540 }} transition={{ duration: 2, delay: c.delay, ease: 'easeIn' }} />
                    ))}
                    <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.45 }} className="relative w-full max-w-xs rounded-2xl bg-white shadow-2xl overflow-hidden">
                        <div className="py-2 text-white font-bold" style={{ backgroundColor: team.color }}>{team.title}</div>
                        <div className="p-5">
                            <p className="text-4xl font-extrabold text-gray-900 break-words">{picked}</p>
                            <p className="text-gray-500 mt-1">joins the team 🎉</p>
                            <button autoFocus onClick={next} className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2.5 rounded-lg font-bold">
                                {names.length > 1 ? 'Next' : 'See the teams'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    )
}

export default TeamWheel
