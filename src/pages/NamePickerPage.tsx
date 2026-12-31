import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Copy, Check, RotateCcw, Shuffle, Trophy } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import NameListInput from '../components/NameListInput'
import SpinningWheel from '../components/SpinningWheel'
import PageGuide from '../components/PageGuide'
import { randomInt } from '../utils/random'
import { EN_NAME_PICKER, type NamePickerLabels } from '../i18n/labels'

const sampleNames = ['Ava', 'Ben', 'Chloe', 'Diego', 'Emma', 'Finn', 'Grace', 'Hiro', 'Isla', 'Jack']

const sections = [
    {
        heading: 'How to use the random name picker',
        paragraphs: [
            'Type or paste your names, one per line. You can also press Import to load a class list from a .txt or .csv file. Then spin the wheel, or press "Pick without spinning" when you just need a name fast.',
            'Turn on "Remove names after they are picked" and each winner leaves the wheel, so nobody gets picked twice. When everyone has had a turn, press "Put everyone back" and start again.'
        ]
    },
    {
        heading: 'A random name selector for the classroom',
        paragraphs: [
            'Teachers use it to call on students, pick who presents first, or choose a helper for the day. Paste your class list once. It stays saved in this browser, so it is there tomorrow too.',
            'Students tend to trust a wheel more than a teacher picking names. Everyone can see it spin, and every name has the same chance. To split the class into groups instead, use the [random team generator](/team-generator).'
        ]
    },
    {
        heading: 'Giveaways, raffles and party games',
        paragraphs: [
            'Paste the names of everyone who entered and spin on a live stream or a shared screen, so people can watch the winner get picked. For bigger giveaways with a saved record of the draw, try the [giveaway picker](/giveaway).',
            'At a party it settles who goes first, who picks the movie or who does the dishes. For a gift swap, the [Secret Santa generator](/secret-santa) gives everyone a match in one go.'
        ]
    },
    {
        heading: 'Is it really random?',
        paragraphs: [
            'Yes. Every name gets an equal slice of the wheel, and where the wheel stops comes from your browser\'s random number generator. If the same name is on the list twice, it has twice the chance, so remove duplicates first if you want everyone equal.',
            'Want different colors, a title or a link you can share? Build one on the [custom wheel](/custom-wheel-of-names).'
        ]
    }
]

const faqs = [
    { q: 'How do I pick a random name from a list?', a: 'Paste the list into the box, one name per line, then spin the wheel. The name the pointer lands on is your pick. Press "Pick without spinning" for an instant answer.' },
    { q: 'Can I stop the same name from being picked twice?', a: 'Yes. Tick "Remove names after they are picked". Each winner is taken off the wheel until you press "Put everyone back".' },
    { q: 'How many names can I add?', a: 'There is no set limit. Long lists still work, though the names on the wheel get small. Every name has the same chance either way.' },
    { q: 'Are my names saved or uploaded?', a: 'Your list is never uploaded. It is only remembered in this browser so it is there next time. Press Clear to remove it.' },
    { q: 'Can I use it on a projector or smartboard?', a: 'Yes. Press Fullscreen under the wheel to fill the screen, which works well on a classroom projector or a shared screen in a video call.' }
]

export interface NamePickerContent {
    path: string
    seoTitle: string
    description: string
    keywords: string
    h1: string
    intro: string
    storageKey: string
    schemaName: string
    /** Copy for the tool chrome; omitted on English pages, which use the defaults */
    ui?: Partial<NamePickerLabels>
    list?: Partial<NamePickerLabels['list']>
    sections: { heading: string, paragraphs: string[] }[]
    faqs: { q: string, a: string }[]
}

const namePicker: NamePickerContent = {
    path: '/wheel-of-names',
    seoTitle: 'Wheel of Names — Free Random Name Picker | SpinWheelHub',
    description: 'Free wheel of names: paste a list of names and spin the wheel to pick one at random. Remove names after they are picked so nobody goes twice. No sign-up.',
    keywords: 'wheel of names, random name picker, random name selector, name picker, name picker wheel, random name generator wheel, pick a name from a list',
    h1: 'Wheel of Names',
    intro: 'Paste your names, spin the wheel and get a winner. Turn on "remove after picked" so nobody gets picked twice.',
    storageKey: 'swh_picker_names',
    schemaName: 'Random Name Picker - SpinWheelHub',
    sections,
    faqs
}

const NamePickerPage: React.FC<{ content?: NamePickerContent }> = ({ content = namePicker }) => {
    const ui = content.ui
    const t = {
        ...EN_NAME_PICKER,
        ...ui,
        list: { ...EN_NAME_PICKER.list, ...ui?.list },
        wheel: { ...EN_NAME_PICKER.wheel, ...ui?.wheel },
    }
    const [input, setInput] = useState(sampleNames.join('\n'))
    const [removeAfter, setRemoveAfter] = useState(true)
    const [removed, setRemoved] = useState<string[]>([])
    const [winners, setWinners] = useState<string[]>([])
    const [quickPick, setQuickPick] = useState('')
    const [copied, setCopied] = useState(false)
    const [width, setWidth] = useState(300)
    const box = useRef<HTMLDivElement>(null)

    const names = useMemo(() => input.split('\n').map(n => n.trim()).filter(Boolean), [input])
    // The id is the line number, so two people with the same name stay separate
    const options = useMemo(
        () => names.map((text, i) => ({ id: String(i), text })).filter(o => !removed.includes(o.id)),
        [names, removed]
    )

    // A new list starts a new round
    useEffect(() => setRemoved([]), [input])

    useEffect(() => {
        const measure = () => box.current && setWidth(Math.max(260, Math.min(560, box.current.clientWidth - 24)))
        measure()
        window.addEventListener('resize', measure)
        return () => window.removeEventListener('resize', measure)
    }, [])

    const addWinner = (name: string) => setWinners(w => [name, ...w].slice(0, 50))

    const pickNow = () => {
        if (options.length === 0) return
        const option = options[randomInt(options.length)]
        setQuickPick(option.text)
        addWinner(option.text)
        if (removeAfter) setRemoved(r => [...r, option.id])
    }

    const copyWinners = async () => {
        try {
            await navigator.clipboard.writeText([...winners].reverse().map((w, i) => `${i + 1}. ${w}`).join('\n'))
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { /* clipboard blocked */ }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
            <SEOHead
                title={content.seoTitle}
                description={content.description}
                keywords={content.keywords}
                schema={{
                    "@context": "https://schema.org",
                    "@type": "WebApplication",
                    "name": content.schemaName,
                    "description": content.description,
                    "url": `https://spinwheelhub.org${content.path}`,
                    "applicationCategory": "UtilityApplication",
                    "operatingSystem": "Any",
                    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
                }}
            />

            <div className="max-w-6xl mx-auto px-4 py-6">
                <Link to="/hub" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium mb-4">
                    <ArrowLeft className="w-4 h-4" /> {t.allWheels}
                </Link>

                <div className="text-center mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{content.h1}</h1>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                        {content.intro}
                    </p>
                </div>

                <div className="grid lg:grid-cols-[320px_1fr] gap-6 items-start">
                    <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 space-y-4 order-2 lg:order-1">
                        <NameListInput
                            id="names"
                            label={t.namesLabel}
                            labels={t.list}
                            value={input}
                            onChange={setInput}
                            storageKey={content.storageKey}
                            exportName="names.txt"
                        />

                        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                            <input type="checkbox" checked={removeAfter} onChange={e => setRemoveAfter(e.target.checked)} className="w-4 h-4 accent-purple-600" />
                            {t.removeAfter}
                        </label>

                        {removed.length > 0 && (
                            <button onClick={() => setRemoved([])} className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-purple-200 text-purple-700 text-sm font-semibold hover:border-purple-500">
                                <RotateCcw className="w-4 h-4" /> {t.putBack} ({removed.length})
                            </button>
                        )}

                        <button onClick={pickNow} disabled={options.length === 0} className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-purple-200 bg-purple-50 px-3 py-2.5 text-sm font-bold text-purple-700 transition hover:border-purple-300 hover:bg-purple-100 disabled:opacity-50">
                            <Shuffle className="w-4 h-4" /> {t.pick}
                        </button>
                        {quickPick && <p className="text-center text-lg font-bold text-purple-700" aria-live="polite">{quickPick}</p>}

                        {winners.length > 0 && (
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1"><Trophy className="w-4 h-4 text-yellow-500" /> {t.pickedSoFar}</h2>
                                    <div className="flex gap-3 text-xs font-semibold">
                                        <button onClick={copyWinners} className="inline-flex items-center gap-1 text-purple-700 hover:underline">
                                            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} {copied ? t.copied : t.copy}
                                        </button>
                                        <button onClick={() => { setWinners([]); setQuickPick('') }} className="text-gray-500 hover:underline">{t.clear}</button>
                                    </div>
                                </div>
                                <ol className="space-y-1 max-h-48 overflow-y-auto">
                                    {winners.map((w, i) => (
                                        <li key={`${w}-${winners.length - i}`} className="flex gap-2 text-sm px-2 py-1 rounded bg-gray-50">
                                            <span className="text-gray-400 w-5 text-right">{winners.length - i}.</span>
                                            <span className="truncate text-gray-900">{w}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        )}
                    </div>

                    <div ref={box} className="min-w-0 bg-white rounded-xl p-2 sm:p-4 shadow-xl border border-gray-100 order-1 lg:order-2 flex flex-col items-center overflow-hidden">
                        {options.length > 0 ? (
                            <SpinningWheel
                                options={options}
                                size={width}
                                excludeAfterSpin={removeAfter}
                                onSpinComplete={o => addWinner(o.text)}
                                onOptionExcluded={id => setRemoved(r => r.includes(id) ? r : [...r, id])}
                                labels={t.wheel}
                            />
                        ) : (
                            <div className="py-20 text-center text-gray-600">
                                <p className="font-semibold">{names.length ? t.allPicked : t.addNames}</p>
                                {names.length > 0 && (
                                    <button onClick={() => setRemoved([])} className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-purple-600 text-white font-bold">
                                        <RotateCcw className="w-4 h-4" /> {t.putBack}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-16 max-w-3xl mx-auto">
                    <PageGuide sections={content.sections} faqs={content.faqs} faqHeading={t.faqHeading} />
                    <p className="mt-8 text-sm text-gray-600 text-center">
                        {t.babyPrompt} <Link to="/baby-name-wheel" className="text-purple-600 font-semibold hover:underline">{t.babyLink}</Link>.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default NamePickerPage
