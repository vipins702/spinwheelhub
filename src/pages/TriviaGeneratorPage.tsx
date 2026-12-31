import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Brain, Check, X, SkipForward, RotateCcw, Eye, Shuffle } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import RichText from '../components/RichText'
import SupportButton from '../components/SupportButton'
import RelatedTools, { TRIVIA_RELATED } from '../components/RelatedTools'
import { randomInt } from '../utils/random'
import { triviaCategories, triviaQuestions, triviaCount, TriviaDifficulty, TriviaQuestion } from '../data/triviaQuestions'
import { triviaIntro, triviaHowTo, triviaFeatures, triviaSections, triviaFaqs } from '../data/triviaContent'

const URL = 'https://spinwheelhub.org/random-trivia-generator'
const TITLE = `Random Trivia Generator - ${triviaCount} Free Trivia Questions`
const DESCRIPTION = `Free random trivia generator with ${triviaCount} questions in 10 categories. Pick a difficulty, flip cards to reveal answers, keep score for up to 4 teams. No repeats.`

const TEAM_COLORS = ['#7c3aed', '#db2777', '#0284c7', '#059669']
const TEAM_NAMES = ['Team 1', 'Team 2', 'Team 3', 'Team 4']
const LEVELS: { id: TriviaDifficulty | 'any'; label: string }[] = [
    { id: 'any', label: 'Any' }, { id: 'easy', label: 'Easy' }, { id: 'medium', label: 'Medium' }, { id: 'hard', label: 'Hard' }
]
const categoryName = (id: string) => triviaCategories.find(c => c.id === id)?.name ?? id
const categoryEmoji = (id: string) => triviaCategories.find(c => c.id === id)?.emoji ?? '❓'

const pick = (pool: TriviaQuestion[]) => (pool.length ? pool[randomInt(pool.length)] : null)

const TriviaGeneratorPage: React.FC = () => {
    const reduceMotion = useReducedMotion()
    const [categories, setCategories] = useState<string[]>(triviaCategories.map(c => c.id))
    const [level, setLevel] = useState<TriviaDifficulty | 'any'>('any')
    const [teamCount, setTeamCount] = useState(1)
    const [scores, setScores] = useState<number[]>([0, 0, 0, 0])
    const [asked, setAsked] = useState(0)
    const [turn, setTurn] = useState(0)
    const [current, setCurrent] = useState<TriviaQuestion | null>(() => pick(triviaQuestions))
    const [used, setUsed] = useState<string[]>(() => [])
    const [revealed, setRevealed] = useState(false)
    const [scored, setScored] = useState(false)

    const matches = (q: TriviaQuestion, cats = categories, lv = level) =>
        cats.includes(q.category) && (lv === 'any' || q.difficulty === lv)

    const selection = useMemo(() => triviaQuestions.filter(q => matches(q)), [categories, level])
    const seen = new Set(current ? [...used, current.id] : used)
    const left = selection.filter(q => !seen.has(q.id)).length

    // Draws a question nobody has seen this session, from the given filters
    const draw = (cats = categories, lv = level) => {
        const history = current ? [...used, current.id] : used
        setUsed(history)
        setCurrent(pick(triviaQuestions.filter(q => matches(q, cats, lv) && !history.includes(q.id))))
        setRevealed(false)
        setScored(false)
    }

    const toggleCategory = (id: string) => {
        const next = categories.includes(id) ? categories.filter(c => c !== id) : [...categories, id]
        if (next.length === 0) return
        setCategories(next)
        draw(next, level)
    }
    const allCategories = () => {
        const next = triviaCategories.map(c => c.id)
        setCategories(next)
        draw(next, level)
    }
    const changeLevel = (lv: TriviaDifficulty | 'any') => {
        setLevel(lv)
        draw(categories, lv)
    }

    const score = (right: boolean) => {
        if (!current || scored) return
        setRevealed(true)
        setScored(true)
        setAsked(a => a + 1)
        if (right) setScores(s => s.map((v, i) => (i === turn ? v + 1 : v)))
        setTurn(t => (t + 1) % teamCount)
    }

    const changeTeams = (n: number) => {
        setTeamCount(n)
        setTurn(t => t % n)
    }

    const restart = () => {
        setUsed([])
        setScores([0, 0, 0, 0])
        setAsked(0)
        setTurn(0)
        setRevealed(false)
        setScored(false)
        setCurrent(pick(selection))
    }

    const levelBadge = (d: TriviaDifficulty) =>
        d === 'easy' ? 'bg-green-100 text-green-800' : d === 'medium' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
            <SEOHead
                title={TITLE}
                description={DESCRIPTION}
                keywords="random trivia generator, random trivia questions, trivia question generator, trivia questions and answers, quiz generator, general knowledge quiz"
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "Random Trivia Generator - SpinWheelHub",
                        "description": `Draws random trivia questions from ${triviaCount} questions in 10 categories, with flip-card answers and team scoring.`,
                        "url": URL,
                        "applicationCategory": "GameApplication",
                        "operatingSystem": "Any",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://spinwheelhub.org/" },
                            { "@type": "ListItem", "position": 2, "name": "All Wheels", "item": "https://spinwheelhub.org/hub" },
                            { "@type": "ListItem", "position": 3, "name": "Random Trivia Generator", "item": URL }
                        ]
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": triviaFaqs.map(faq => (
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
                        <Brain className="w-8 h-8 text-purple-600" /> Random Trivia Generator
                    </h1>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">{triviaIntro}</p>
                </div>

                <div className="grid lg:grid-cols-[320px_1fr] gap-6 items-start">
                    {/* Controls */}
                    <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 space-y-5 order-2 lg:order-1">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-sm font-bold text-gray-900">1. Categories</h2>
                                <button onClick={allCategories} className="text-xs font-semibold text-purple-600 hover:underline">Select all</button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {triviaCategories.map(c => {
                                    const on = categories.includes(c.id)
                                    return (
                                        <button
                                            key={c.id}
                                            onClick={() => toggleCategory(c.id)}
                                            aria-pressed={on}
                                            className={`px-2.5 py-1.5 rounded-full text-xs font-medium border transition-all ${on ? 'border-purple-500 bg-purple-50 text-purple-800' : 'border-gray-200 text-gray-500 hover:border-purple-300'}`}
                                        >
                                            <span aria-hidden="true">{c.emoji}</span> {c.name}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold text-gray-900 mb-2">2. Difficulty</h2>
                            <div className="grid grid-cols-4 gap-1 p-1 bg-gray-100 rounded-lg">
                                {LEVELS.map(l => (
                                    <button
                                        key={l.id}
                                        onClick={() => changeLevel(l.id)}
                                        aria-pressed={level === l.id}
                                        className={`px-1 py-2 rounded-md text-xs font-medium transition-all ${level === l.id ? 'bg-white text-purple-700 shadow' : 'text-gray-600 hover:text-gray-900'}`}
                                    >
                                        {l.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold text-gray-900 mb-2">3. Teams</h2>
                            <div className="grid grid-cols-4 gap-2">
                                {[1, 2, 3, 4].map(n => (
                                    <button
                                        key={n}
                                        onClick={() => changeTeams(n)}
                                        aria-pressed={teamCount === n}
                                        className={`py-1.5 rounded-md text-sm font-medium border transition-all ${teamCount === n ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-600 hover:border-purple-300'}`}
                                    >
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <p className="text-xs text-gray-500">
                            {selection.length} questions match. {left} not drawn yet this session.
                        </p>

                        <button
                            onClick={restart}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border-2 border-gray-200 text-gray-700 font-semibold text-sm hover:border-purple-400"
                        >
                            <RotateCcw className="w-4 h-4" /> New game (reset scores)
                        </button>
                    </div>

                    {/* Card and scores */}
                    <div className="order-1 lg:order-2">
                        {/* Scoreboard */}
                        <div className="grid gap-2 mb-4" style={{ gridTemplateColumns: `repeat(${teamCount}, minmax(0, 1fr))` }}>
                            {TEAM_NAMES.slice(0, teamCount).map((name, i) => (
                                <div
                                    key={name}
                                    className={`rounded-xl bg-white shadow border-2 px-3 py-2 text-center transition-all ${i === turn ? 'scale-[1.02]' : 'opacity-80'}`}
                                    style={{ borderColor: i === turn ? TEAM_COLORS[i] : 'transparent' }}
                                >
                                    <div className="text-xs font-semibold" style={{ color: TEAM_COLORS[i] }}>
                                        {teamCount === 1 ? 'Your score' : name}{teamCount > 1 && i === turn ? ' · your turn' : ''}
                                    </div>
                                    <div className="text-2xl font-extrabold text-gray-900" aria-live="polite">
                                        {scores[i]}{teamCount === 1 && <span className="text-base font-semibold text-gray-500"> / {asked}</span>}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {current ? (
                            <div style={{ perspective: 1200 }}>
                                <motion.div
                                    key={current.id}
                                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <motion.div
                                        className="relative min-h-[260px] md:min-h-[300px]"
                                        style={{ transformStyle: 'preserve-3d' }}
                                        animate={{ rotateY: revealed && !reduceMotion ? 180 : 0 }}
                                        transition={{ duration: reduceMotion ? 0 : 0.5 }}
                                    >
                                        {/* Front: the question */}
                                        <div
                                            className={`absolute inset-0 rounded-2xl bg-white shadow-xl border border-purple-100 p-6 flex flex-col ${reduceMotion && revealed ? 'hidden' : ''}`}
                                            style={{ backfaceVisibility: 'hidden' }}
                                        >
                                            <div className="flex items-center justify-between text-xs font-semibold">
                                                <span className="text-purple-700">{categoryEmoji(current.category)} {categoryName(current.category)}</span>
                                                <span className={`px-2 py-0.5 rounded-full capitalize ${levelBadge(current.difficulty)}`}>{current.difficulty}</span>
                                            </div>
                                            <p className="flex-1 flex items-center justify-center text-center text-xl md:text-2xl font-bold text-gray-900 leading-snug my-6">
                                                {current.q}
                                            </p>
                                            <button
                                                onClick={() => setRevealed(true)}
                                                className="mx-auto inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-full font-bold shadow-md"
                                            >
                                                <Eye className="w-4 h-4" /> Reveal answer
                                            </button>
                                        </div>

                                        {/* Back: the answer */}
                                        <div
                                            className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-xl p-6 flex flex-col ${reduceMotion && !revealed ? 'hidden' : ''}`}
                                            style={{ backfaceVisibility: 'hidden', transform: reduceMotion ? undefined : 'rotateY(180deg)' }}
                                            aria-hidden={!revealed}
                                        >
                                            <p className="text-sm text-white/80 text-center">{current.q}</p>
                                            <p className="flex-1 flex items-center justify-center text-center text-2xl md:text-3xl font-extrabold my-4" aria-live="polite">
                                                {revealed ? current.a : ''}
                                            </p>
                                            {scored ? (
                                                <p className="text-center text-sm font-semibold text-white/90">Scored. Press Next question.</p>
                                            ) : (
                                                <div className="flex justify-center gap-3">
                                                    <button onClick={() => score(true)} className="inline-flex items-center gap-1 bg-white text-green-700 px-5 py-2 rounded-full font-bold shadow">
                                                        <Check className="w-4 h-4" /> Got it
                                                    </button>
                                                    <button onClick={() => score(false)} className="inline-flex items-center gap-1 bg-white/20 text-white px-5 py-2 rounded-full font-bold border border-white/60">
                                                        <X className="w-4 h-4" /> Missed it
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                </motion.div>
                            </div>
                        ) : (
                            <div className="rounded-2xl bg-white shadow-xl border border-purple-100 p-8 text-center min-h-[260px] flex flex-col items-center justify-center">
                                <p className="text-xl font-bold text-gray-900 mb-2">You have seen every question in this selection.</p>
                                <p className="text-gray-600 mb-4">Add more categories or change the difficulty, or start again with the full bank.</p>
                                <button onClick={restart} className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-full font-bold shadow-md">
                                    <RotateCcw className="w-4 h-4" /> Start again
                                </button>
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                            <button
                                onClick={() => draw()}
                                disabled={!current && left === 0}
                                className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-full text-lg font-bold shadow-md disabled:opacity-50"
                            >
                                <Shuffle className="w-5 h-5" /> Next question
                            </button>
                            {current && !revealed && (
                                <button onClick={() => draw()} className="inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:underline">
                                    <SkipForward className="w-4 h-4" /> Skip
                                </button>
                            )}
                        </div>
                        <div className="mt-5 text-center"><SupportButton place="trivia_result" /></div>
                    </div>
                </div>

                {/* Body copy */}
                <article className="mt-16 max-w-3xl mx-auto">
                    <section className="mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">How to use the random trivia generator</h2>
                        <ol className="list-decimal pl-6 space-y-2 text-gray-700 leading-relaxed">
                            {triviaHowTo.map(step => <li key={step}>{step}</li>)}
                        </ol>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Trivia generator features</h2>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {triviaFeatures.map(([name, text]) => (
                                <div key={name} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                                    <h3 className="font-semibold text-gray-900">{name}</h3>
                                    <p className="text-sm text-gray-600 mt-1">{text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {triviaSections.map(section => (
                        <section key={section.heading} className="mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{section.heading}</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                {section.paragraphs.map((para, j) => <p key={j}><RichText text={para} /></p>)}
                            </div>
                        </section>
                    ))}

                    {/* The whole bank as real HTML, so readers and crawlers can see what is in it */}
                    <section className="mb-10" aria-labelledby="question-bank">
                        <h2 id="question-bank" className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">All {triviaCount} random trivia questions and answers</h2>
                        <p className="text-gray-700 mb-4">Want to run a quiz from paper, or check a question? Open a category to see every question with its answer.</p>
                        <div className="space-y-2">
                            {triviaCategories.map(c => {
                                const list = triviaQuestions.filter(q => q.category === c.id)
                                return (
                                    <details key={c.id} className="bg-white rounded-xl border border-gray-100 shadow-sm">
                                        <summary className="cursor-pointer px-4 py-3 font-semibold text-gray-900">
                                            <span aria-hidden="true">{c.emoji}</span> {c.name} trivia questions ({list.length})
                                        </summary>
                                        <ol className="list-decimal pl-10 pr-4 pb-4 space-y-1.5 text-sm text-gray-700">
                                            {list.map(q => (
                                                <li key={q.id}>{q.q} <span className="font-semibold text-gray-900">Answer: {q.a}</span> <span className="text-gray-500">({q.difficulty})</span></li>
                                            ))}
                                        </ol>
                                    </details>
                                )
                            })}
                        </div>
                    </section>
                </article>

                {/* FAQ */}
                <section className="mt-4 max-w-3xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
                    <div className="space-y-4">
                        {triviaFaqs.map((faq, i) => (
                            <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="max-w-3xl mx-auto">
                    <RelatedTools tools={TRIVIA_RELATED} heading="More party and quiz tools" />
                </div>
            </div>
        </div>
    )
}

export default TriviaGeneratorPage
