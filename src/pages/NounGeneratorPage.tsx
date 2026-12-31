import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Type, Copy, Check, Shuffle, Minus, Plus } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import RichText from '../components/RichText'
import SupportButton from '../components/SupportButton'
import RelatedTools, { NOUN_RELATED } from '../components/RelatedTools'
import { shuffle, randomInt } from '../utils/random'
import { nounCategories, adjectiveCategories, nounCount, adjectiveCount, WordKind } from '../data/wordLists'
import { nounIntro, nounHowTo, nounFeatures, nounSections, nounFaqs } from '../data/nounContent'

const URL = 'https://spinwheelhub.org/random-noun-generator'
const TITLE = 'Random Noun Generator - Random Nouns & Adjectives'
const DESCRIPTION = `Free random noun generator with ${nounCount} nouns and ${adjectiveCount} adjectives. Filter by category, concrete or abstract, get 1 to 20 words with no repeats and copy them.`

const WORD_COLORS = ['#7c3aed', '#db2777', '#0284c7', '#059669', '#ea580c', '#4f46e5']
type NounType = 'all' | 'concrete' | 'abstract'

const unique = (lists: string[][]) => Array.from(new Set(lists.flat()))

const NounGeneratorPage: React.FC = () => {
    const reduceMotion = useReducedMotion()
    const [kind, setKind] = useState<WordKind>('noun')
    const [nounCats, setNounCats] = useState<string[]>(nounCategories.map(c => c.id))
    const [adjCats, setAdjCats] = useState<string[]>(adjectiveCategories.map(c => c.id))
    const [nounType, setNounType] = useState<NounType>('all')
    const [count, setCount] = useState(5)
    const [pairs, setPairs] = useState(false)
    // Words already handed out, per mode, so nothing repeats until the list is used up
    const [used, setUsed] = useState<Record<WordKind, string[]>>({ noun: [], adjective: [] })
    const [words, setWords] = useState<string[]>([])
    const [round, setRound] = useState(0)
    const [notice, setNotice] = useState('')
    const [copied, setCopied] = useState(false)

    const categories = kind === 'noun' ? nounCategories : adjectiveCategories
    const selected = kind === 'noun' ? nounCats : adjCats
    const setSelected = kind === 'noun' ? setNounCats : setAdjCats

    const pool = useMemo(() => unique(categories
        .filter(c => selected.includes(c.id))
        .filter(c => kind === 'adjective' || nounType === 'all' || c.type === nounType)
        .map(c => c.words)), [kind, selected, nounType])

    const allAdjectives = useMemo(() => unique(adjectiveCategories.map(c => c.words)), [])

    const generate = () => {
        if (pool.length === 0) return
        const history = used[kind].filter(w => pool.includes(w))
        let fresh = pool.filter(w => !history.includes(w))
        let restarted = false
        if (fresh.length < count) {
            // Hand out what is left, then start the list again for the rest
            const rest = shuffle(fresh)
            const again = shuffle(pool.filter(w => !rest.includes(w))).slice(0, Math.min(count, pool.length) - rest.length)
            fresh = [...rest, ...again]
            restarted = true
        }
        const picked = restarted ? fresh.slice(0, count) : shuffle(fresh).slice(0, count)
        const shown = kind === 'noun' && pairs
            ? picked.map(n => `${allAdjectives[randomInt(allAdjectives.length)]} ${n}`)
            : picked
        setUsed(u => ({ ...u, [kind]: restarted ? picked : [...history, ...picked] }))
        setWords(shown)
        setRound(r => r + 1)
        setCopied(false)
        setNotice(restarted ? 'You have seen every word in this selection, so the list has started again.' : '')
    }

    // Start with a fresh set of words so the tool shows something useful straight away
    useEffect(() => { generate() }, [])

    const toggleCategory = (id: string) => {
        const next = selected.includes(id) ? selected.filter(c => c !== id) : [...selected, id]
        if (next.length) setSelected(next)
    }

    const switchKind = (k: WordKind) => {
        setKind(k)
        setWords([])
        setNotice('')
    }

    const copyAll = async () => {
        try {
            await navigator.clipboard.writeText(words.join('\n'))
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
        }
    }

    const visibleCategories = categories.filter(c => kind === 'adjective' || nounType === 'all' || c.type === nounType)
    const label = kind === 'noun' ? 'nouns' : 'adjectives'

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
            <SEOHead
                title={TITLE}
                description={DESCRIPTION}
                keywords="random noun generator, random adjective generator, random nouns, random word generator nouns, concrete and abstract nouns, noun list, adjective list"
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "Random Noun Generator - SpinWheelHub",
                        "description": `Generates random nouns and adjectives from ${nounCount} nouns and ${adjectiveCount} adjectives, filtered by category.`,
                        "url": URL,
                        "applicationCategory": "EducationalApplication",
                        "operatingSystem": "Any",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://spinwheelhub.org/" },
                            { "@type": "ListItem", "position": 2, "name": "All Wheels", "item": "https://spinwheelhub.org/hub" },
                            { "@type": "ListItem", "position": 3, "name": "Random Noun Generator", "item": URL }
                        ]
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": nounFaqs.map(faq => (
                            { "@type": "Question", "name": faq.q, "acceptedAnswer": { "@type": "Answer", "text": faq.a } }
                        ))
                    }
                ]}
            />

            <div className="max-w-6xl mx-auto px-4 py-6">
                <Link to="/hub" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium mb-4">
                    <ArrowLeft className="w-4 h-4" /> All Wheels
                </Link>

                <div className="text-center mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 flex items-center justify-center gap-2">
                        <Type className="w-8 h-8 text-purple-600" /> Random Noun Generator
                    </h1>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">{nounIntro(nounCount, adjectiveCount)}</p>
                </div>

                <div className="grid lg:grid-cols-[340px_1fr] gap-6 items-start">
                    {/* Controls */}
                    <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 space-y-5">
                        <div>
                            <h2 className="text-sm font-bold text-gray-900 mb-2">1. Word type</h2>
                            <div className="grid grid-cols-2 gap-1 p-1 bg-gray-100 rounded-lg">
                                {([['noun', 'Nouns'], ['adjective', 'Adjectives']] as const).map(([value, text]) => (
                                    <button
                                        key={value}
                                        onClick={() => switchKind(value)}
                                        aria-pressed={kind === value}
                                        className={`px-2 py-2 rounded-md text-sm font-medium transition-all ${kind === value ? 'bg-white text-purple-700 shadow' : 'text-gray-600 hover:text-gray-900'}`}
                                    >
                                        {text}
                                    </button>
                                ))}
                            </div>
                            {kind === 'noun' && (
                                <div className="grid grid-cols-3 gap-1 mt-2">
                                    {([['all', 'All nouns'], ['concrete', 'Concrete'], ['abstract', 'Abstract']] as const).map(([value, text]) => (
                                        <button
                                            key={value}
                                            onClick={() => setNounType(value)}
                                            aria-pressed={nounType === value}
                                            className={`py-1.5 rounded-md text-xs font-medium border transition-all ${nounType === value ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-600 hover:border-purple-300'}`}
                                        >
                                            {text}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-sm font-bold text-gray-900">2. Categories</h2>
                                <button onClick={() => setSelected(categories.map(c => c.id))} className="text-xs font-semibold text-purple-600 hover:underline">Select all</button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {visibleCategories.map(c => {
                                    const on = selected.includes(c.id)
                                    return (
                                        <button
                                            key={c.id}
                                            onClick={() => toggleCategory(c.id)}
                                            aria-pressed={on}
                                            className={`px-2.5 py-1.5 rounded-full text-xs font-medium border transition-all ${on ? 'border-purple-500 bg-purple-50 text-purple-800' : 'border-gray-200 text-gray-500 hover:border-purple-300'}`}
                                        >
                                            {c.name}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold text-gray-900 mb-2">3. How many words?</h2>
                            <div className="flex items-center gap-2">
                                <button onClick={() => setCount(c => Math.max(1, c - 1))} aria-label="One fewer" className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:border-purple-400">
                                    <Minus className="w-4 h-4" />
                                </button>
                                <input
                                    type="number"
                                    min={1}
                                    max={20}
                                    value={count}
                                    aria-label="How many words"
                                    onChange={(e) => setCount(Math.min(20, Math.max(1, Math.floor(Number(e.target.value)) || 1)))}
                                    className="flex-1 min-w-0 h-10 px-3 text-center text-lg font-bold text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                                />
                                <button onClick={() => setCount(c => Math.min(20, c + 1))} aria-label="One more" className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:border-purple-400">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex gap-2 mt-2">
                                {[1, 3, 5, 10, 20].map(n => (
                                    <button
                                        key={n}
                                        onClick={() => setCount(n)}
                                        aria-pressed={count === n}
                                        className={`flex-1 py-1.5 rounded-md text-sm font-medium border transition-all ${count === n ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-600 hover:border-purple-300'}`}
                                    >
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {kind === 'noun' && (
                            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                                <input type="checkbox" checked={pairs} onChange={(e) => setPairs(e.target.checked)} className="w-4 h-4 accent-purple-600" />
                                Put a random adjective in front of each noun
                            </label>
                        )}

                        <p className="text-xs text-gray-500">{pool.length} {label} in your selection.</p>

                        <button
                            onClick={generate}
                            disabled={pool.length === 0}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 transition-all font-bold flex items-center justify-center gap-2 shadow-md"
                        >
                            <Shuffle className="w-4 h-4" /> Generate {count === 1 ? (kind === 'noun' ? 'a noun' : 'an adjective') : `${count} ${label}`}
                        </button>
                    </div>

                    {/* Results */}
                    <div>
                        {words.length === 0 ? (
                            <div className="bg-white/70 rounded-xl border-2 border-dashed border-purple-200 p-10 text-center text-gray-500 min-h-[240px] flex flex-col items-center justify-center">
                                <Type className="w-10 h-10 mx-auto mb-3 text-purple-300" />
                                <p>Your random {label} will appear here. Choose your options and press <strong>Generate</strong>.</p>
                            </div>
                        ) : (
                            <>
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                    <h2 className="text-lg font-bold text-gray-900">{words.length} random {words.length === 1 ? label.slice(0, -1) : label}</h2>
                                    <button onClick={copyAll} className="inline-flex items-center gap-1 px-3 py-2 bg-white rounded-lg shadow-md text-sm font-medium text-gray-700 hover:text-purple-700">
                                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                                        {copied ? 'Copied' : 'Copy all'}
                                    </button>
                                </div>
                                {notice && <p className="text-sm text-amber-700 mb-3">{notice}</p>}
                                <ul className={`grid gap-3 ${words.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4'}`} aria-live="polite">
                                    {words.map((w, i) => (
                                        <motion.li
                                            key={`${round}-${i}`}
                                            initial={reduceMotion ? false : { opacity: 0, rotateX: -90, y: -10 }}
                                            animate={{ opacity: 1, rotateX: 0, y: 0 }}
                                            transition={{ duration: 0.35, delay: reduceMotion ? 0 : Math.min(i, 12) * 0.05 }}
                                            className={`bg-white rounded-xl shadow-lg border-t-4 text-center font-bold text-gray-900 break-words ${words.length === 1 ? 'py-12 text-4xl md:text-5xl' : 'py-5 px-2 text-lg md:text-xl'}`}
                                            style={{ borderTopColor: WORD_COLORS[i % WORD_COLORS.length] }}
                                        >
                                            {w}
                                        </motion.li>
                                    ))}
                                </ul>
                                <div className="mt-5 text-center"><SupportButton place="noun_result" /></div>
                            </>
                        )}
                    </div>
                </div>

                {/* Body copy */}
                <article className="mt-16 max-w-3xl mx-auto">
                    <section className="mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">How to use the random noun generator</h2>
                        <ol className="list-decimal pl-6 space-y-2 text-gray-700 leading-relaxed">
                            {nounHowTo.map(step => <li key={step}>{step}</li>)}
                        </ol>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Random noun generator features</h2>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {nounFeatures.map(([name, text]) => (
                                <div key={name} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                                    <h3 className="font-semibold text-gray-900">{name}</h3>
                                    <p className="text-sm text-gray-600 mt-1">{text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {nounSections.map(section => (
                        <section key={section.heading} className="mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{section.heading}</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                {section.paragraphs.map((para, j) => <p key={j}><RichText text={para} /></p>)}
                            </div>
                        </section>
                    ))}

                    {/* Every word as real HTML, so the full lists are readable without running the tool */}
                    {([['noun', `All ${nounCount} nouns by category`, nounCategories], ['adjective', `All ${adjectiveCount} adjectives by category`, adjectiveCategories]] as const).map(([id, heading, cats]) => (
                        <section key={id} className="mb-10" aria-labelledby={`list-${id}`}>
                            <h2 id={`list-${id}`} className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
                            <div className="space-y-2">
                                {cats.map(c => (
                                    <details key={c.id} className="bg-white rounded-xl border border-gray-100 shadow-sm">
                                        <summary className="cursor-pointer px-4 py-3 font-semibold text-gray-900">
                                            {c.name}{c.type ? ` (${c.type})` : ''}: {c.words.length} words
                                        </summary>
                                        <ul className="flex flex-wrap gap-2 px-4 pb-4">
                                            {c.words.map(w => (
                                                <li key={w} className="px-2 py-1 rounded-md bg-purple-50 text-sm text-purple-900">{w}</li>
                                            ))}
                                        </ul>
                                    </details>
                                ))}
                            </div>
                        </section>
                    ))}
                </article>

                {/* FAQ */}
                <section className="mt-4 max-w-3xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
                    <div className="space-y-4">
                        {nounFaqs.map((faq, i) => (
                            <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="max-w-3xl mx-auto">
                    <RelatedTools tools={NOUN_RELATED} heading="More word and drawing tools" />
                </div>
            </div>
        </div>
    )
}

export default NounGeneratorPage
