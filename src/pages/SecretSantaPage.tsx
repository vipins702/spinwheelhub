import SupportButton from '../components/SupportButton'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Copy, Check, Download, Gift, X } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import GiftIdeas from '../components/GiftIdeas'
import NameListInput from '../components/NameListInput'
import { FairyLights, SantaHat, Sleigh, WinterScene } from '../components/SantaDecor'
import { csvCell, downloadFile } from '../utils/names'
import { shuffle } from '../utils/random'
import './santa.css'

interface Pair {
    giver: string
    receiver: string
}

const sampleNames = ['Alex', 'Jordan', 'Sam', 'Taylor', 'Morgan', 'Riley']

const pairKey = (a: string, b: string) => `${a.toLowerCase()}|${b.toLowerCase()}`

// Shuffle receivers until nobody has themselves or a blocked person.
// Returns null if no valid draw is found (e.g. too many exclusions).
const drawNames = (names: string[], blocked: Set<string>): Pair[] | null => {
    for (let attempt = 0; attempt < 10000; attempt++) {
        const receivers = shuffle(names)
        const ok = names.every((giver, i) =>
            giver !== receivers[i] && !blocked.has(pairKey(giver, receivers[i]))
        )
        if (ok) return names.map((giver, i) => ({ giver, receiver: receivers[i] }))
    }
    return null
}

const faqs = [
    { q: 'Is there a Secret Santa generator with no email?', a: 'Yes, this one. You don\'t need anyone\'s email address, phone number or an account. Type the names, press Draw Names, and pass the screen around so each person sees only their own match.' },
    { q: 'Can we do Secret Santa online if we are not in the same room?', a: 'The private reveal is made for one shared screen. For remote groups, the organizer can press "Show all matches" and send each person their match in a private message. The organizer will see every match, so pick someone who is not taking part or someone everyone trusts.' },
    { q: 'How does the Secret Santa generator work?', a: 'Add everyone\'s name under "Edit players", then press Draw Names. Each person is matched with someone to buy a gift for. Nobody can draw their own name, and everyone gives and receives exactly one gift.' },
    { q: 'Can I stop couples from drawing each other?', a: 'Yes. Open "Edit players", and under "Keep people apart" choose two names and press Add. Those two will never be matched with each other in either direction.' },
    { q: 'How do people see who they got without the organizer seeing?', a: 'After the draw, pass your phone or laptop around. Each person opens their own gift, reads who they are buying for, then presses "Got it, hide immediately" before handing it on. The match fills the screen, away from the player list.' },
    { q: 'Can the organizer see all the matches?', a: 'Yes, but only if they choose to. Press "Show all matches" and confirm. Use this if you are running the exchange for children or need a record of who has who.' },
    { q: 'What is the minimum number of people?', a: 'Three. With only two people, each would always get the other, so there is no secret.' },
    { q: 'Are the names saved or sent anywhere?', a: 'Nothing is uploaded. The draw happens in your browser. Your name list is remembered in this browser for next time, but the matches are not saved. If you close or refresh the page, the matches are gone, so make sure everyone has seen theirs first.' },
    { q: 'Can I import a list of names?', a: 'Yes. Press Import and choose a .txt file with one name per line, or a .csv file exported from a spreadsheet. You can also paste names separated by commas and press Tidy.' }
]

const TINTS = ['#0f6b4a', '#c92a2a', '#d4a017', '#1d4ed8', '#7e22ce', '#c2410c', '#0f766e', '#be185d']
// Neighbours must differ, including the last gift next to the first
const tintFor = (i: number, n: number) => TINTS[i === n - 1 && i % TINTS.length === 0 && n > 1 ? 1 : i % TINTS.length]
const pad = (n: number) => String(n).padStart(2, '0')
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const read = (key: string) => {
    try { return localStorage.getItem(key) } catch { return null }
}
const write = (key: string, value: string) => {
    try { localStorage.setItem(key, value) } catch { /* storage can be blocked */ }
}

// Fixed values, so the server and browser render the same snow
const flakes = Array.from({ length: 36 }, (_, i) => ({
    left: `${(i * 27.7) % 100}%`,
    size: 2 + (i % 3),
    opacity: 0.2 + (i % 4) * 0.12,
    duration: `${9 + (i % 7) * 1.7}s`,
    delay: `${-((i * 1.37) % 17)}s`
}))

const Layer: React.FC<{ label: string, className: string, style?: React.CSSProperties, onClose: () => void, children: React.ReactNode }> = ({ label, className, style, onClose, children }) => {
    const ref = useRef<HTMLDivElement>(null)
    const close = useRef(onClose)
    close.current = onClose

    useEffect(() => {
        const before = document.activeElement as HTMLElement | null
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close.current()
            if (e.key !== 'Tab' || !ref.current) return
            // Keep keyboard focus inside the open layer
            const items = [...ref.current.querySelectorAll<HTMLElement>('button, input, textarea, select, a[href]')].filter(el => el.offsetParent !== null && !(el as HTMLButtonElement).disabled)
            if (!items.length) return
            const first = items[0]
            const last = items[items.length - 1]
            const inside = ref.current.contains(document.activeElement) && document.activeElement !== ref.current
            if (e.shiftKey && (!inside || document.activeElement === first)) { e.preventDefault(); last.focus() }
            else if (!e.shiftKey && (!inside || document.activeElement === last)) { e.preventDefault(); first.focus() }
        }
        window.addEventListener('keydown', onKey)
        document.body.style.overflow = 'hidden'
        ref.current?.focus()
        return () => {
            window.removeEventListener('keydown', onKey)
            document.body.style.overflow = ''
            before?.focus?.({ preventScroll: true })
        }
    }, [])

    return createPortal(
        <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={`kr-layer ${className}`} style={style}>{children}</div>,
        document.body
    )
}

const SecretSantaPage: React.FC = () => {
    const [namesInput, setNamesInput] = useState(sampleNames.join('\n'))
    const [exclusions, setExclusions] = useState<[string, string][]>([])
    const [pairA, setPairA] = useState('')
    const [pairB, setPairB] = useState('')
    const [budget, setBudget] = useState('')
    const [exchangeDate, setExchangeDate] = useState('')
    const [pairs, setPairs] = useState<Pair[]>([])
    const [drawError, setDrawError] = useState('')
    const [drawing, setDrawing] = useState(false)
    const [front, setFront] = useState(0)
    const [viewing, setViewing] = useState<string | null>(null)
    const [lidOpen, setLidOpen] = useState(false)
    const [torch, setTorch] = useState(false)
    const [seen, setSeen] = useState<Set<string>>(new Set())
    const [showAll, setShowAll] = useState(false)
    const [copied, setCopied] = useState(false)
    const [sound, setSound] = useState(true)
    const [modal, setModal] = useState<'players' | 'help' | null>(null)
    const [toast, setToast] = useState('')

    const names = useMemo(
        () => namesInput.split('\n').map(n => n.trim()).filter(Boolean),
        [namesInput]
    )
    const count = names.length
    const step = 360 / Math.max(count, 1)

    const rootRef = useRef<HTMLDivElement>(null)
    const stageRef = useRef<HTMLDivElement>(null)
    const ringRef = useRef<HTMLDivElement>(null)
    const glowRef = useRef<HTMLDivElement>(null)
    const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
    const pillRefs = useRef<(HTMLButtonElement | null)[]>([])
    const angle = useRef(0)
    const target = useRef(0)
    const spin = useRef<{ from: number, to: number, start: number, ms: number } | null>(null)
    const layout = useRef(() => {})
    const wake = useRef(() => {})
    const drag = useRef<{ x: number, from: number, moved: boolean } | null>(null)
    const dragged = useRef(false)
    const audio = useRef<AudioContext | null>(null)
    const timers = useRef<number[]>([])

    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

    useEffect(() => {
        const saved = read('swh_santa_names')
        if (saved !== null && saved.trim()) setNamesInput(saved)
        setSound(read('swh_santa_sound') !== 'off')
        const pending = timers.current
        return () => {
            pending.forEach(window.clearTimeout)
            audio.current?.close()
        }
    }, [])

    // The ring is animated straight on the DOM so React doesn't re-render every frame
    useEffect(() => {
        let frame = 0
        let last = 0
        let radius = 0
        let shown = -1

        const paint = () => {
            const ring = ringRef.current
            if (!ring || !count) return
            ring.style.transform = `translateZ(${-radius}px) rotateX(-6deg) rotateY(${angle.current}deg)`
            cardRefs.current.slice(0, count).forEach((card, i) => {
                if (!card) return
                const rad = ((i * step + angle.current) * Math.PI) / 180
                const facing = Math.cos(rad)
                card.dataset.back = String(facing < -0.05)
                card.style.setProperty('--sheen', `${50 + Math.sin(rad) * 90}%`)
                const shade = card.querySelector<HTMLElement>('.kr-shade')
                if (shade) shade.style.opacity = String(((1 - facing) / 2) * 0.78)
            })
            const index = ((Math.round(-angle.current / step) % count) + count) % count
            if (index !== shown) {
                shown = index
                setFront(index)
            }
        }

        const tick = (now: number) => {
            const dt = Math.max(0, Math.min(0.05, (now - last) / 1000))
            last = now
            const s = spin.current
            if (s) {
                const t = Math.max(0, Math.min(1, (now - s.start) / s.ms))
                angle.current = s.from + (s.to - s.from) * (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))
                if (t === 1) spin.current = null
            } else {
                angle.current += (target.current - angle.current) * (1 - Math.exp(-dt * 16))
                if (Math.abs(target.current - angle.current) < 0.02) angle.current = target.current
            }
            paint()
            frame = spin.current || angle.current !== target.current ? requestAnimationFrame(tick) : 0
        }

        wake.current = () => {
            if (frame) return
            last = performance.now()
            frame = requestAnimationFrame(tick)
        }

        layout.current = () => {
            const w = ringRef.current?.offsetWidth
            if (!w || !count) return
            radius = w / 2 / Math.tan(Math.PI / Math.max(count, 3)) + w * 0.16
            cardRefs.current.slice(0, count).forEach((card, i) => {
                if (card) card.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`
            })
            paint()
        }

        const observer = new ResizeObserver(() => layout.current())
        if (stageRef.current) observer.observe(stageRef.current)
        layout.current()
        wake.current()
        return () => {
            cancelAnimationFrame(frame)
            frame = 0
            observer.disconnect()
        }
    }, [namesInput, count, step])

    const rotateTo = useCallback((index: number) => {
        if (!count || spin.current?.ms === 2600) return
        spin.current = null
        const wanted = -(((index % count) + count) % count) * step
        const delta = ((((wanted - target.current) % 360) + 540) % 360) - 180
        target.current += delta
        wake.current()
    }, [count, step])

    const turn = useCallback((by: number) => {
        if (spin.current?.ms === 2600) return
        spin.current = null
        target.current = (Math.round(target.current / step) - by) * step
        wake.current()
    }, [step])

    // A click throws the ring a full turn and one gift further; clicking again adds more
    const flick = useCallback((by: number) => {
        if (spin.current?.ms === 2600) return
        if (reduced()) {
            turn(by)
            return
        }
        const to = (Math.round(target.current / step) - by) * step - by * 360
        target.current = to
        spin.current = { from: angle.current, to, start: performance.now(), ms: 1400 }
        wake.current()
    }, [step, turn])

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (modal || viewing || (e.target as HTMLElement).closest?.('input, textarea, select')) return
            if (e.key === 'ArrowLeft') turn(-1)
            if (e.key === 'ArrowRight') turn(1)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [turn, modal, viewing])

    useEffect(() => {
        const pill = pillRefs.current[front]
        const row = pill?.parentElement
        if (pill && row) row.scrollTo({ left: pill.offsetLeft - row.offsetLeft - row.clientWidth / 2 + pill.clientWidth / 2, behavior: 'smooth' })
    }, [front])

    const lowerNames = names.map(n => n.toLowerCase())
    const duplicate = names.find((n, i) => lowerNames.indexOf(n.toLowerCase()) !== i)

    // Pairs whose names were later removed from the list no longer apply
    const activeExclusions = exclusions.filter(([a, b]) => names.includes(a) && names.includes(b))
    const blocked = new Set(activeExclusions.flatMap(([a, b]) => [pairKey(a, b), pairKey(b, a)]))

    let inputError = ''
    if (names.length < 3) inputError = 'Add at least 3 names, one per line.'
    else if (duplicate) inputError = `"${duplicate}" is on the list twice. Add a last initial so every name is different.`

    const clearDraw = () => {
        setPairs([])
        setSeen(new Set())
        setShowAll(false)
        setCopied(false)
        setDrawError('')
    }

    // Any change to who is playing makes the old matches wrong
    const changeNames = (value: string) => {
        const next = value.split('\n').map(n => n.trim()).filter(Boolean)
        if (next.join('\n') !== names.join('\n')) clearDraw()
        setNamesInput(value)
    }

    const removePlayer = (index: number) => {
        const value = names.filter((_, i) => i !== index).join('\n')
        write('swh_santa_names', value)
        changeNames(value)
    }

    const addExclusion = () => {
        if (!pairA || !pairB || pairA === pairB || blocked.has(pairKey(pairA, pairB))) return
        setExclusions(prev => [...prev, [pairA, pairB]])
        clearDraw()
        setPairA('')
        setPairB('')
    }

    const draw = () => {
        if (drawing) return
        if (inputError) {
            setModal('players')
            return
        }
        if (pairs.length && !window.confirm('Draw again? The current matches will be lost.')) return
        const result = drawNames(names, blocked)
        clearDraw()
        if (!result) {
            setDrawError('No draw works with these rules. Remove some of the "keep apart" pairs and try again.')
            return
        }
        const still = reduced()
        const from = angle.current
        const to = Math.round(from / step) * step + (still ? 0 : 720)
        target.current = to
        spin.current = still ? null : { from, to, start: performance.now(), ms: 2600 }
        wake.current()
        setDrawing(true)
        chime([1568, 2093, 1568, 2093, 1568, 2093])
        later(() => {
            setDrawing(false)
            setPairs(result)
        }, still ? 0 : 2600)
    }

    const chime = (notes: number[]) => {
        if (!sound) return
        try {
            const ctx = audio.current ?? (audio.current = new AudioContext())
            ctx.resume()
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator()
                const gain = ctx.createGain()
                const at = ctx.currentTime + i * 0.11
                osc.type = 'triangle'
                osc.frequency.value = freq
                gain.gain.setValueAtTime(0.0001, at)
                gain.gain.exponentialRampToValueAtTime(0.13, at + 0.02)
                gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.7)
                osc.connect(gain).connect(ctx.destination)
                osc.start(at)
                osc.stop(at + 0.75)
            })
        } catch { /* no Web Audio: stay silent */ }
    }

    const openGift = (name: string) => {
        setTorch(false)
        setLidOpen(false)
        setToast('')
        setViewing(name)
        later(() => {
            setLidOpen(true)
            chime([523.25, 659.25, 783.99, 1046.5])
            import('canvas-confetti').then(({ default: confetti }) => {
                confetti({ particleCount: 130, spread: 85, startVelocity: 42, origin: { y: 0.45 }, zIndex: 100, disableForReducedMotion: true })
            }).catch(() => {})
        }, 450)
    }

    const hideMatch = () => {
        const name = viewing
        // Stop a pending lid opening, then remove the match from the page at once
        timers.current.forEach(window.clearTimeout)
        timers.current.length = 0
        setViewing(null)
        setLidOpen(false)
        import('canvas-confetti').then(({ default: confetti }) => confetti.reset()).catch(() => {})
        if (!name || !lidOpen) return
        setSeen(prev => new Set(prev).add(name))
        setToast('Hidden! Safe to pass the screen.')
        later(() => setToast(''), 2600)
    }

    const toggleSound = () => {
        write('swh_santa_sound', sound ? 'off' : 'on')
        setSound(!sound)
    }

    const revealAll = () => {
        if (window.confirm('Show every match? Anyone looking at the screen will see who has who.')) setShowAll(true)
    }

    const copyAll = async () => {
        const lines = pairs.map(p => `${p.giver} → ${p.receiver}`)
        if (budget) lines.push('', `Budget: ${budget}`)
        if (exchangeDate) lines.push(`Gift exchange: ${exchangeDate}`)
        try {
            await navigator.clipboard.writeText(lines.join('\n'))
            setCopied(true)
            later(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
        }
    }

    const downloadCsv = () => {
        const rows = [['Giver', 'Buys for'].map(csvCell).join(',')]
        pairs.forEach(p => rows.push([p.giver, p.receiver].map(csvCell).join(',')))
        downloadFile('secret-santa.csv', rows.join('\n'), 'text/csv')
    }

    const frontName = names[front] ?? ''
    const frontSealed = pairs.length > 0 && !seen.has(frontName)
    const match = pairs.find(p => p.giver === viewing)?.receiver ?? ''
    const viewingTint = tintFor(Math.max(names.indexOf(viewing ?? ''), 0), count)
    const nameSize = (text: string) => `clamp(40px, ${Math.min(22, 130 / Math.max(text.length, 1))}vw, 132px)`

    const onPointerDown = (e: React.PointerEvent) => {
        dragged.current = false
        if (drawing || (e.target as HTMLElement).closest('.kr-arrow')) return
        drag.current = { x: e.clientX, from: angle.current, moved: false }
    }
    const onPointerMove = (e: React.PointerEvent) => {
        const d = drag.current
        if (!d) return
        const dx = e.clientX - d.x
        if (!d.moved) {
            if (Math.abs(dx) < 6) return
            d.moved = dragged.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
        }
        spin.current = null
        target.current = d.from + dx * 0.6
        wake.current()
    }
    const onPointerEnd = () => {
        if (drag.current?.moved) {
            target.current = Math.round(target.current / step) * step
            wake.current()
        }
        drag.current = null
    }

    const onCard = (i: number) => {
        if (dragged.current || drawing) return
        if (i !== front) rotateTo(i)
        else if (pairs.length) openGift(names[i])
        else flick(1)
    }

    // A click on the empty space around the gifts spins the ring toward that side
    const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (dragged.current || drawing || (e.target as HTMLElement).closest('button')) return
        const box = e.currentTarget.getBoundingClientRect()
        flick(e.clientX < box.left + box.width / 2 ? -1 : 1)
    }

    const trackCursor = (e: React.PointerEvent) => {
        const box = rootRef.current?.getBoundingClientRect()
        if (box && glowRef.current) glowRef.current.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px)`
    }

    const aim = (e: React.PointerEvent<HTMLDivElement>) => {
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
    }

    return (
        <div ref={rootRef} className="kr" onPointerMove={trackCursor} style={{ '--tint': tintFor(front, count) } as React.CSSProperties}>
            <SEOHead
                title="Free Online Secret Santa Generator, No Email | SpinWheelHub"
                description="Free online Secret Santa generator with no email and no sign-up. Add names, keep couples apart, then pass the phone so each person sees only their match."
                keywords="secret santa generator, secret santa generator no email, secret santa generator without email, online secret santa generator, draw names for secret santa, secret santa name picker"
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "Secret Santa Generator - SpinWheelHub",
                        "description": "Draw names for a Secret Santa gift exchange, with exclusions and private reveals.",
                        "url": "https://spinwheelhub.org/secret-santa",
                        "applicationCategory": "UtilityApplication",
                        "operatingSystem": "Any",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": faqs.map(faq => (
                            { "@type": "Question", "name": faq.q, "acceptedAnswer": { "@type": "Answer", "text": faq.a } }
                        ))
                    }
                ]}
            />

            <div className="kr-glow" aria-hidden="true" />
            <div ref={glowRef} className="kr-cursor" aria-hidden="true" />
            <div className="kr-watermark display" aria-hidden="true">Santa</div>
            <div className="kr-snow" aria-hidden="true">
                {flakes.map((f, i) => <i key={i} style={{ left: f.left, width: f.size, height: f.size, opacity: f.opacity, animationDuration: f.duration, animationDelay: f.delay }} />)}
            </div>
            <div className="kr-grain" aria-hidden="true" />
            <Sleigh />
            <FairyLights />

            <div className="mono flex flex-wrap items-center justify-between gap-x-5 gap-y-1 px-4 sm:px-8 pt-3">
                <span><span className="kr-live" />Opened <span key={seen.size} className="kr-bounce">{seen.size}/{count}</span></span>
                <span className="flex flex-wrap gap-x-4">
                    <Link to="/hub" className="kr-bracket hidden sm:inline">All wheels</Link>
                    <button className="mono kr-bracket" onClick={() => setModal('players')} disabled={drawing}>Edit players</button>
                    <button className="mono kr-bracket" onClick={() => setModal('help')}>How it works</button>
                    <button className="mono kr-bracket" onClick={toggleSound}>Sound: {sound ? 'On' : 'Off'}</button>
                </span>
            </div>

            <div className="text-center px-4 pt-3 sm:pt-6">
                <h1 className="display text-[clamp(46px,11vw,132px)]">Secret Santa<br />Generator</h1>
                <p className="max-w-md mx-auto mt-2 sm:mt-3 text-xs sm:text-sm opacity-80">
                    Draw names for your gift exchange with no email and no sign-up. Nobody gets themselves, couples can be kept apart, and everyone sees only their own match.
                </p>
            </div>

            <div ref={stageRef} className="kr-stage" onClick={onStageClick} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}>
                <div ref={ringRef} className="kr-ring">
                    {names.map((name, i) => {
                        const status = seen.has(name) ? 'Opened ✓' : pairs.length && i === front ? 'Tap to open' : 'Sealed'
                        return (
                            <button
                                key={`${i}-${name}`}
                                ref={el => { cardRefs.current[i] = el }}
                                className="kr-card"
                                style={{ '--tint-card': tintFor(i, count) } as React.CSSProperties}
                                onClick={() => onCard(i)}
                                tabIndex={i === front ? 0 : -1}
                                aria-label={`${name}'s gift, ${status}`}
                            >
                                <span className="kr-face absolute inset-0 block">
                                    <span className="kr-ribbon-v" /><span className="kr-ribbon-h" />
                                    <SantaHat className="kr-hat" />
                                    <span className="mono absolute top-4 left-4">{pad(i + 1)} / {pad(count)}</span>
                                    <span className={`kr-emblem ${i === front && frontSealed ? 'kr-wiggle' : ''}`}><Gift className="w-9 h-9" /></span>
                                    <span className="display absolute left-4 right-4 bottom-11 text-4xl truncate pt-1">{name}</span>
                                    <span className="mono absolute left-4 bottom-4">{status}</span>
                                </span>
                                <span className="kr-sheen" /><span className="kr-shade" />
                            </button>
                        )
                    })}
                </div>
                <button className="kr-arrow absolute left-2 sm:left-8 top-1/2 p-3 rounded-full border border-white/25 bg-black/30" onClick={() => turn(-1)} aria-label="Previous gift"><ChevronLeft className="w-5 h-5" /></button>
                <button className="kr-arrow absolute right-2 sm:right-8 top-1/2 p-3 rounded-full border border-white/25 bg-black/30" onClick={() => turn(1)} aria-label="Next gift"><ChevronRight className="w-5 h-5" /></button>
            </div>

            <div className="flex flex-col items-center gap-3 px-4 min-h-[104px]" aria-live="polite">
                {drawing ? (
                    <p className="mono py-5">Shuffling the names...</p>
                ) : !pairs.length ? (
                    <button className="kr-shine" onClick={draw}>Draw Names →</button>
                ) : frontSealed ? (
                    <button className="kr-shine max-w-full truncate" onClick={() => openGift(frontName)}>Tap to Open {frontName}'s Gift →</button>
                ) : seen.size === pairs.length ? (
                    <p className="mono py-5">Everyone has their match!</p>
                ) : (
                    <button className="kr-shine" onClick={() => rotateTo(names.findIndex(n => !seen.has(n)))}>Next sealed gift →</button>
                )}
                {(inputError || drawError) && <p className="text-sm text-amber-300 text-center">{drawError || inputError}</p>}
                {pairs.length > 0 && (
                    <div className="flex gap-4">
                        <button className="mono kr-bracket" onClick={draw}>Draw again</button>
                        {!showAll && <button className="mono kr-bracket" onClick={revealAll}>Show all matches</button>}
                    </div>
                )}
            </div>

            <div className="kr-pills" role="group" aria-label="Players">
                {names.map((name, i) => (
                    <button key={`${i}-${name}`} ref={el => { pillRefs.current[i] = el }} className="kr-pill mono" aria-pressed={i === front} onClick={() => rotateTo(i)}>
                        {name}{seen.has(name) ? ' ✓' : ''}
                    </button>
                ))}
            </div>

            <div className="text-center mt-2 px-4">
                <button className="kr-gift-teaser" onClick={() => document.getElementById('gift-ideas')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })}>
                    <span aria-hidden="true">🎁</span> {pairs.length ? 'Got your match? Find a gift' : 'Gift ideas under $25'} <span aria-hidden="true">↓</span>
                </button>
            </div>

            <WinterScene message={
                drawing ? 'Ho ho ho! Mixing the names!'
                    : !pairs.length ? 'Ho ho ho! Press Draw Names.'
                        : seen.size === pairs.length ? 'Merry Christmas, everyone!'
                            : seen.size ? 'Pass it on. No peeking!' : 'Open your own gift!'
            } />

            {pairs.length > 0 && (
                <div className="text-center my-4 px-4"><SupportButton place="santa_result" /></div>
            )}

            {showAll && (
                <div className="kr-corners max-w-md mx-auto my-4 px-8 py-6">
                    <ul className="divide-y divide-white/15">
                        {pairs.map(p => <li key={p.giver} className="flex justify-between gap-4 py-2 text-sm"><span>{p.giver}</span><span>buys for <strong>{p.receiver}</strong></span></li>)}
                    </ul>
                    <div className="flex flex-wrap gap-5 mt-3">
                        <button className="mono kr-bracket inline-flex items-center gap-1" onClick={copyAll}>{copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}{copied ? 'Copied' : 'Copy list'}</button>
                        <button className="mono kr-bracket inline-flex items-center gap-1" onClick={downloadCsv}><Download className="w-3 h-3" />Download CSV</button>
                        <button className="mono kr-bracket" onClick={() => setShowAll(false)}>Hide list</button>
                    </div>
                </div>
            )}

            {viewing && (
                <Layer label={`${viewing}'s gift`} className="kr-room" style={{ '--tint': viewingTint } as React.CSSProperties} onClose={hideMatch}>
                    <p className="mono">Only {viewing} should be looking now</p>
                    <svg viewBox="0 0 200 220" className={`mt-14 w-36 sm:w-52 overflow-visible ${lidOpen ? 'kr-open' : ''}`} aria-hidden="true">
                        <rect x="36" y="108" width="128" height="100" rx="6" fill={viewingTint} stroke="#ffffff88" />
                        <rect x="89" y="108" width="22" height="100" fill="#f4f1ea" />
                        <g className="kr-lid">
                            <rect x="26" y="82" width="148" height="30" rx="6" fill={viewingTint} stroke="#ffffffaa" />
                            <rect x="89" y="82" width="22" height="30" fill="#f4f1ea" />
                            <path d="M100 82C70 40 40 62 62 78c8 6 26 5 38 4zm0 0c30-42 60-20 38-4-8 6-26 5-38 4z" fill="none" stroke="#f4f1ea" strokeWidth="9" strokeLinejoin="round" />
                        </g>
                    </svg>
                    <p className="text-base min-h-6">{lidOpen ? `${viewing}, you are the Secret Santa for` : 'Opening...'}</p>
                    <div className="w-full min-h-[180px] grid place-items-center">
                        {lidOpen && (torch ? (
                            <div className="kr-torch kr-corners" onPointerMove={aim} onPointerDown={aim}>
                                <span className="mono opacity-60 absolute inset-x-0 bottom-3">Move your finger or mouse here</span>
                                <span className="kr-torch-name display bg-[#010503]" style={{ fontSize: nameSize(match) }}>{match}</span>
                                <span className="kr-reticle" />
                            </div>
                        ) : (
                            <p className="display max-w-full break-words" style={{ fontSize: nameSize(match) }}>
                                <span className="sr-only">{match}</span>
                                {[...match].map((letter, i) => (
                                    <span key={i} className="kr-clip" aria-hidden="true"><span className="kr-letter" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>{letter}</span></span>
                                ))}
                            </p>
                        ))}
                    </div>
                    {lidOpen && (budget || exchangeDate) && (
                        <p className="text-sm opacity-85 mb-3">{budget && <>Budget or theme: <strong>{budget}</strong>. </>}{exchangeDate && <>Exchange date: <strong>{exchangeDate}</strong>.</>}</p>
                    )}
                    <button className="mono kr-bracket" onClick={() => setTorch(!torch)}>Mode: {torch ? 'Torch' : 'Kinetic'}</button>
                    <button className="kr-shine mt-3" onClick={hideMatch}>Got it, hide immediately</button>
                </Layer>
            )}

            {modal === 'players' && (
                <Layer label="Edit players" className="kr-scrim" onClose={() => setModal(null)}>
                    <div className="kr-modal kr-corners space-y-5">
                        <div className="flex items-start justify-between gap-4">
                            <h2 className="display text-5xl">Edit players</h2>
                            <button className="mono kr-bracket" onClick={() => setModal(null)}>Done</button>
                        </div>
                        <ul className="flex flex-wrap gap-2">
                            {names.map((name, i) => (
                                <li key={`${i}-${name}`} className="inline-flex items-center gap-1 pl-3 pr-1 py-1 rounded-full border border-black/20 text-sm">
                                    {name}
                                    <button className="p-1 disabled:opacity-25" onClick={() => removePlayer(i)} disabled={count <= 3} aria-label={`Remove ${name}`}><X className="w-3.5 h-3.5" /></button>
                                </li>
                            ))}
                        </ul>
                        <NameListInput id="santa-names" label="Who is taking part? (one name per line)" value={namesInput} onChange={changeNames} storageKey="swh_santa_names" exportName="secret-santa-names.txt" rows={6} />
                        {inputError && <p className="text-sm text-red-700">{inputError}</p>}
                        <div>
                            <h3 className="text-sm font-bold mb-1">Keep people apart (optional)</h3>
                            <p className="text-xs opacity-70 mb-2">Good for couples and people who live together. They won't draw each other.</p>
                            <div className="flex flex-col sm:flex-row gap-2">
                                {([[pairA, setPairA, pairB, 'First person'], [pairB, setPairB, pairA, 'Second person']] as const).map(([value, setValue, other, label]) => (
                                    <select key={label} value={value} aria-label={label} onChange={e => setValue(e.target.value)} className="flex-1 min-w-0 px-3 py-2 border border-black/20 bg-white text-sm">
                                        <option value="">{label}</option>
                                        {names.filter(n => n !== other).map((n, i) => <option key={`${i}-${n}`} value={n}>{n}</option>)}
                                    </select>
                                ))}
                                <button onClick={addExclusion} disabled={!pairA || !pairB} className="px-5 py-2 bg-[#06140e] text-[#f4f1ea] text-sm font-bold disabled:opacity-40">Add</button>
                            </div>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                {activeExclusions.map(([a, b]) => (
                                    <li key={`${a}|${b}`} className="inline-flex items-center gap-1 pl-3 pr-1 py-1 rounded-full bg-red-100 text-red-900 text-xs">
                                        {a} and {b}
                                        <button className="p-1" aria-label={`Remove ${a} and ${b}`} onClick={() => { setExclusions(prev => prev.filter(([x, y]) => !(x === a && y === b))); clearDraw() }}><X className="w-3 h-3" /></button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                            <label className="block text-sm font-bold">Budget or theme (optional)
                                <input value={budget} onChange={e => setBudget(e.target.value)} placeholder="$25, something handmade" className="mt-1 w-full px-3 py-2 border border-black/20 bg-white font-normal" />
                            </label>
                            <label className="block text-sm font-bold">Exchange date (optional)
                                <input value={exchangeDate} onChange={e => setExchangeDate(e.target.value)} placeholder="Dec 20" className="mt-1 w-full px-3 py-2 border border-black/20 bg-white font-normal" />
                            </label>
                        </div>
                        <p className="text-xs opacity-70">Changing the players or the rules clears the current draw.</p>
                    </div>
                </Layer>
            )}

            {modal === 'help' && (
                <Layer label="How it works" className="kr-scrim" onClose={() => setModal(null)}>
                    <div className="kr-modal kr-corners">
                        <h2 className="display text-5xl mb-5">How it works</h2>
                        <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed mb-6">
                            <li>Add everyone under "Edit players". You need at least 3 names.</li>
                            <li>Press "Draw Names". Nobody can draw themselves.</li>
                            <li>Pass the screen around. Each person turns the ring to their own gift and opens it.</li>
                            <li>Press "Got it, hide immediately" before handing it on.</li>
                        </ol>
                        <button className="mono kr-bracket" onClick={() => setModal(null)}>Close</button>
                    </div>
                </Layer>
            )}

            {toast && createPortal(<div className="kr-toast mono" role="status">{toast}</div>, document.body)}

            <div className="relative px-4 pb-16">
                <GiftIdeas />

                {/* SEO content */}
                <div className="mt-16 max-w-3xl mx-auto space-y-10">
                    <section>
                        <h2 className="display text-4xl md:text-5xl text-[#f4f1ea] mb-4">How to draw names for Secret Santa</h2>
                        <div className="space-y-4 text-[#f4f1ea]/75 leading-relaxed">
                            <p>1. Open "Edit players" and type the name of everyone joining, one per line, or press Import to load a list. 2. If two people shouldn't get each other, like a married couple, add them under "Keep people apart". 3. Set a budget and date if you want them shown with each match. 4. Press Draw Names.</p>
                            <p>Then pass your phone or laptop around the room. Each person opens their own gift, sees who they are buying for, and presses "Got it, hide immediately" before handing it on. Opened gifts are marked, so you know who is still left.</p>
                        </div>
                    </section>
                    <section>
                        <h2 className="display text-4xl md:text-5xl text-[#f4f1ea] mb-4">A Secret Santa generator without email</h2>
                        <div className="space-y-4 text-[#f4f1ea]/75 leading-relaxed">
                            <p>Most online Secret Santa sites want every player's email address, then send invites, reminders and sign-up links. That's a lot to ask when you just want to draw names for the office or the family.</p>
                            <p>This one works on a single screen. No emails, no phone numbers, no accounts. The names stay in your browser and the matches are never uploaded, so it's quick to set up and nobody ends up on a mailing list.</p>
                        </div>
                    </section>
                    <section>
                        <h2 className="display text-4xl md:text-5xl text-[#f4f1ea] mb-4">Why use a Secret Santa name generator?</h2>
                        <div className="space-y-4 text-[#f4f1ea]/75 leading-relaxed">
                            <p>Drawing names out of a hat works, until someone pulls their own name and you have to start again. Or the only name left at the end is the person holding the hat. This generator checks every draw for you, so nobody ever gets themselves.</p>
                            <p>It also handles the awkward cases. Keep partners and roommates apart, run a draw for a big office party, or set up a family exchange where the kids shouldn't get their own parents.</p>
                        </div>
                    </section>
                    <section>
                        <h2 className="display text-4xl md:text-5xl text-[#f4f1ea] mb-4">Tips for a good gift exchange</h2>
                        <div className="space-y-4 text-[#f4f1ea]/75 leading-relaxed">
                            <p>Agree on a budget everyone is comfortable with. Somewhere between $15 and $50 is common for offices and friend groups.</p>
                            <p>Pick the exchange date before you draw names so people know how long they have to shop. Ask everyone to fill in a short <Link to="/secret-santa-questionnaire" className="text-[#d4a017] font-semibold hover:underline">Secret Santa questionnaire</Link> so their Santa has real clues.</p>
                            <p>Running it at the office? Read <Link to="/blog/how-to-do-secret-santa-at-work" className="text-[#d4a017] font-semibold hover:underline">how to do Secret Santa at work</Link>, with rules you can copy. Need more ideas? See our full list of <Link to="/blog/secret-santa-gift-ideas" className="text-[#d4a017] font-semibold hover:underline">Secret Santa gift ideas</Link>.</p>
                            <p>Doing a White Elephant instead? Here are the <Link to="/blog/white-elephant-gift-exchange-rules" className="text-[#d4a017] font-semibold hover:underline">White Elephant gift exchange rules</Link>. Try our <Link to="/team-generator" className="text-[#d4a017] font-semibold hover:underline">random team generator</Link> to split the group, or the <Link to="/custom-wheel-of-names" className="text-[#d4a017] font-semibold hover:underline">wheel of names</Link> to decide who opens a gift first.</p>
                        </div>
                    </section>
                </div>

                {/* FAQ */}
                <section className="mt-16 max-w-3xl mx-auto">
                    <h2 className="display text-4xl md:text-5xl text-[#f4f1ea] mb-6 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="kr-corners p-6">
                                <h3 className="text-lg font-semibold text-[#f4f1ea] mb-2">{faq.q}</h3>
                                <p className="text-[#f4f1ea]/75">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

export default SecretSantaPage
