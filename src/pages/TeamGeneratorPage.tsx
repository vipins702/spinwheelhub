import SupportButton from '../components/SupportButton'
import React, { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Users, Shuffle, Copy, Check, Crown, Download, Minus, Plus } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import NameListInput from '../components/NameListInput'
import TeamWheel from '../components/TeamWheel'
import { csvCell, downloadFile } from '../utils/names'
import { randomInt, shuffle } from '../utils/random'
import RichText from '../components/RichText'
import DealDiagram from '../components/DealDiagram'
import RelatedTools, { TEAM_RELATED } from '../components/RelatedTools'
import { teamGeneratorSections, teamGeneratorFaqs } from '../data/teamGeneratorContent'

const teamColors = [
    '#FF3B30', '#007AFF', '#34C759', '#FF9500', '#AF52DE', '#FF2D92',
    '#5AC8FA', '#FFCC02', '#30D158', '#BF5AF2', '#FF6482', '#0EA5E9'
]

const sampleNames = ['Alex', 'Jordan', 'Sam', 'Taylor', 'Morgan', 'Riley', 'Casey', 'Jamie', 'Avery', 'Quinn', 'Drew', 'Parker']

const funNames = ['Snack Attack', 'Quiz Wizards', 'Rocket Pandas', 'Mighty Llamas', 'Thunder Ducks', 'Pixel Ninjas', 'Waffle Warriors', 'Cosmic Otters', 'Lucky Penguins', 'Turbo Turtles', 'Disco Sharks', 'Brain Storm', 'Night Owls', 'Code Foxes', 'Jumping Beans', 'Taco Titans', 'Flying Koalas', 'Dynamo Dragons', 'Wild Cards', 'Sneaky Raccoons']

// Deal shuffled names round-robin so team sizes never differ by more than one
const makeTeams = (names: string[], teamCount: number): string[][] => {
    const teams: string[][] = Array.from({ length: teamCount }, () => [])
    shuffle(names).forEach((name, i) => teams[i % teamCount].push(name))
    return teams
}


const TeamGeneratorPage: React.FC = () => {
    const [input, setInput] = useState(sampleNames.join('\n'))
    const [mode, setMode] = useState<'teams' | 'size'>('teams')
    const [count, setCount] = useState(3)
    const [pickCaptains, setPickCaptains] = useState(false)
    const [useNames, setUseNames] = useState(false)
    const [teamNames, setTeamNames] = useState<string[]>([])
    // Names still waiting on the wheel; null when the wheel is not in use
    const [remaining, setRemaining] = useState<string[] | null>(null)
    const [teams, setTeams] = useState<string[][]>([])
    const [captains, setCaptains] = useState<number[]>([])
    const [copied, setCopied] = useState(false)
    const resultsRef = useRef<HTMLDivElement>(null)

    const names = useMemo(
        () => input.split('\n').map(n => n.trim()).filter(Boolean),
        [input]
    )

    // In "people per team" mode, leftover people join existing teams rather than forming a short team
    const teamCount = mode === 'teams' ? count : Math.max(1, Math.floor(names.length / Math.max(count, 1)))

    let error = ''
    if (names.length < 2) error = 'Add at least 2 names, one per line.'
    else if (count < 1) error = 'Enter a number of 1 or more.'
    else if (mode === 'teams' && count > names.length) error = `You have ${names.length} names, so you can make at most ${names.length} teams.`
    else if (teamCount < 2) error = `With ${names.length} names and ${count} per team, everyone would be on one team. Choose a smaller team size.`

    const teamTitle = (i: number) => (useNames && teamNames[i]) || `Team ${i + 1}`
    const drawing = remaining !== null && remaining.length > 0

    // On phones the results are below the form, so bring them into view
    const showResults = () => setTimeout(() => {
        if (window.innerWidth < 1024) resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)

    const generate = () => {
        if (error) return
        const result = makeTeams(names, teamCount)
        setRemaining(null)
        setTeams(result)
        setTeamNames(shuffle(funNames))
        setCaptains(result.map(t => randomInt(t.length)))
        setCopied(false)
        showResults()
    }

    const startWheel = () => {
        if (error) return
        setRemaining(names)
        setTeams(Array.from({ length: teamCount }, () => []))
        setTeamNames(shuffle(funNames))
        setCaptains([])
        setCopied(false)
        showResults()
    }

    const addPick = (name: string) => {
        if (!remaining) return
        const placed = teams.reduce((sum, t) => sum + t.length, 0)
        const next = teams.map((t, i) => (i === placed % teams.length ? [...t, name] : t))
        const index = remaining.indexOf(name)
        const left = remaining.filter((_, i) => i !== index)
        setTeams(next)
        setRemaining(left)
        if (left.length === 0) setCaptains(next.map(t => randomInt(t.length)))
    }

    // Deals everyone still waiting, continuing the same order as the wheel
    const fillRest = () => {
        if (!remaining) return
        const placed = teams.reduce((sum, t) => sum + t.length, 0)
        const next = teams.map(t => [...t])
        shuffle(remaining).forEach((name, i) => next[(placed + i) % next.length].push(name))
        setTeams(next)
        setRemaining([])
        setCaptains(next.map(t => randomInt(t.length)))
    }

    // The team that receives the next wheel pick
    const nextTeam = teams.length ? teams.reduce((sum, t) => sum + t.length, 0) % teams.length : 0

    const downloadCsv = () => {
        const rows = [['Team', 'Name', 'Captain'].map(csvCell).join(',')]
        teams.forEach((team, i) => team.forEach((name, j) => {
            rows.push([teamTitle(i), name, pickCaptains && j === captains[i] ? 'Yes' : ''].map(csvCell).join(','))
        }))
        downloadFile('teams.csv', rows.join('\n'), 'text/csv')
    }

    const copyResults = async () => {
        const text = teams
            .map((team, i) => `${teamTitle(i)}:\n` + team.map((n, j) => (pickCaptains && j === captains[i] ? `${n} (captain)` : n)).join('\n'))
            .join('\n\n')
        try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
            <SEOHead
                title="Random Team Generator — Split Into Fair Random Teams | SpinWheelHub"
                description="Free random team generator: paste your names and split them into balanced teams or groups instantly. Pick captains, add fun team names, or spin a wheel to draw them. No sign-up."
                keywords="random team generator, team generator, team randomizer, random group generator, spin wheel team generator, random team name generator, split into teams, team shuffle"
                image="https://spinwheelhub.org/og-team-generator.png"
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "Random Team Generator - SpinWheelHub",
                        "description": "Split a list of names into random, balanced teams or groups.",
                        "url": "https://spinwheelhub.org/team-generator",
                        "applicationCategory": "UtilityApplication",
                        "operatingSystem": "Any",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://spinwheelhub.org/" },
                            { "@type": "ListItem", "position": 2, "name": "All Wheels", "item": "https://spinwheelhub.org/hub" },
                            { "@type": "ListItem", "position": 3, "name": "Random Team Generator", "item": "https://spinwheelhub.org/team-generator" }
                        ]
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": teamGeneratorFaqs.map(faq => (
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
                        <Users className="w-8 h-8 text-purple-600" /> Random Team Generator
                    </h1>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                        Split any list of names into random, balanced teams or groups in one click.
                        Use it for classrooms, sports, games and work.
                    </p>
                </div>

                <div className="grid lg:grid-cols-[340px_1fr] gap-6 items-start">
                    {/* Controls */}
                    <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 space-y-4">
                        <NameListInput
                            id="names"
                            label="1. Who's playing? (one name per line)"
                            value={input}
                            onChange={setInput}
                            storageKey="swh_team_names"
                            exportName="team-names.txt"
                        />

                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-2">2. How do you want to split them?</h3>
                            <div className="grid grid-cols-2 gap-1 p-1 bg-gray-100 rounded-lg">
                                {([['teams', 'Number of teams'], ['size', 'People per team']] as const).map(([value, label]) => (
                                    <button
                                        key={value}
                                        onClick={() => setMode(value)}
                                        aria-pressed={mode === value}
                                        className={`px-2 py-2 rounded-md text-sm font-medium transition-all ${mode === value ? 'bg-white text-purple-700 shadow' : 'text-gray-600 hover:text-gray-900'}`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                                <button onClick={() => setCount(c => Math.max(1, c - 1))} aria-label="One fewer" className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:border-purple-400">
                                    <Minus className="w-4 h-4" />
                                </button>
                                <input
                                    type="number"
                                    min={1}
                                    value={count}
                                    aria-label={mode === 'teams' ? 'How many teams' : 'How many people in each team'}
                                    onChange={(e) => setCount(Math.max(0, Math.floor(Number(e.target.value))))}
                                    className="flex-1 min-w-0 h-10 px-3 text-center text-lg font-bold text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                                />
                                <button onClick={() => setCount(c => c + 1)} aria-label="One more" className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:border-purple-400">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex gap-2 mt-2">
                                {[2, 3, 4, 5, 6].map(n => (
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
                            <p className="text-[11px] text-gray-500 mt-2">
                                {!error && (mode === 'teams'
                                    ? `About ${Math.floor(names.length / teamCount)} people in each team.`
                                    : `Makes ${teamCount} teams. Leftover people join existing teams, so nobody is left alone.`)}
                            </p>
                        </div>

                        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={pickCaptains}
                                onChange={(e) => setPickCaptains(e.target.checked)}
                                className="w-4 h-4 accent-purple-600"
                            />
                            Pick a random captain for each team
                        </label>

                        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={useNames}
                                onChange={(e) => setUseNames(e.target.checked)}
                                className="w-4 h-4 accent-purple-600"
                            />
                            Give teams fun names
                        </label>

                        {error && <p className="text-xs text-amber-600">{error}</p>}

                        <button
                            onClick={generate}
                            disabled={!!error}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold flex items-center justify-center gap-2 shadow-md"
                        >
                            <Shuffle className="w-4 h-4" />
                            {teams.length > 0 ? 'Shuffle Again' : 'Generate Teams'}
                        </button>
                        <button
                            onClick={startWheel}
                            disabled={!!error}
                            className="w-full px-4 py-2.5 rounded-lg border-2 border-purple-200 text-purple-700 font-bold hover:border-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            🎡 Spin the wheel instead
                        </button>
                    </div>

                    {/* Results */}
                    <div ref={resultsRef} className="scroll-mt-20">
                        {teams.length === 0 ? (
                            <div className="bg-white/70 rounded-xl border-2 border-dashed border-purple-200 p-10 text-center text-gray-500">
                                <Users className="w-10 h-10 mx-auto mb-3 text-purple-300" />
                                Your teams will appear here. Add names and click <strong>Generate Teams</strong>.
                            </div>
                        ) : (
                            <>
                                {drawing && (
                                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 sm:p-5 mb-4">
                                        <TeamWheel names={remaining!} team={{ title: teamTitle(nextTeam), color: teamColors[nextTeam % teamColors.length] }} onPick={addPick} onFillRest={fillRest} />
                                    </div>
                                )}
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                    <h2 className="text-lg font-bold text-gray-900">
                                        {teams.length} teams · {teams.reduce((sum, t) => sum + t.length, 0)} people
                                    </h2>
                                    <div className={drawing ? 'hidden' : 'flex gap-2'}>
                                        <button
                                            onClick={copyResults}
                                            className="inline-flex items-center gap-1 px-3 py-2 bg-white rounded-lg shadow-md text-sm font-medium text-gray-700 hover:text-purple-700"
                                        >
                                            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                                            {copied ? 'Copied' : 'Copy'}
                                        </button>
                                        <button
                                            onClick={downloadCsv}
                                            className="inline-flex items-center gap-1 px-3 py-2 bg-white rounded-lg shadow-md text-sm font-medium text-gray-700 hover:text-purple-700"
                                        >
                                            <Download className="w-4 h-4" /> Download CSV
                                        </button>
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                                    {teams.map((team, i) => (
                                        <motion.div
                                            key={`${i}-${team.join()}`}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.25, delay: Math.min(i, 8) * 0.04 }}
                                            className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
                                        >
                                            <div className="px-4 py-2 text-white font-bold flex items-center justify-between" style={{ backgroundColor: teamColors[i % teamColors.length] }}>
                                                <span>{teamTitle(i)}</span>
                                                <span className="text-xs font-medium opacity-90">{team.length} {team.length === 1 ? 'person' : 'people'}</span>
                                            </div>
                                            <ul className="p-3 space-y-1">
                                                {team.map((name, j) => (
                                                    <li key={j} className="flex items-center gap-2 text-sm text-gray-900 px-2 py-1 rounded bg-gray-50">
                                                        {pickCaptains && j === captains[i] && <Crown className="w-4 h-4 text-yellow-500 flex-shrink-0" aria-label="Captain" />}
                                                        <span className="truncate">{name}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    ))}
                                </div>
                                {!drawing && <div className="mt-5 text-center"><SupportButton place="team_result" /></div>}
                            </>
                        )}
                    </div>
                </div>

                {/* Body copy. Written for someone splitting a group right now. */}
                <article className="mt-16 max-w-3xl mx-auto">
                    {teamGeneratorSections.map((section, i) => (
                        <section key={section.heading} className="mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{section.heading}</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                {section.paragraphs.map((para, j) => (
                                    <p key={j}><RichText text={para} /></p>
                                ))}
                            </div>

                            {/* The deal, drawn once, directly under the explanation it belongs to */}
                            {i === 0 && <DealDiagram />}

                            {/* Cheat sheet: the one question the tool cannot answer for you */}
                            {i === 1 && (
                                <div className="mt-6 overflow-x-auto">
                                    <table className="w-full text-sm border-collapse">
                                        <caption className="sr-only">Recommended number of people per team for common situations</caption>
                                        <thead>
                                            <tr className="bg-purple-50 text-left text-gray-900">
                                                <th scope="col" className="p-3 font-semibold rounded-tl-lg">Situation</th>
                                                <th scope="col" className="p-3 font-semibold">People per group</th>
                                                <th scope="col" className="p-3 font-semibold rounded-tr-lg">Real example</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-gray-700">
                                            {[
                                                ['Class discussion', '3–5', '30 students → 6 tables of 5'],
                                                ['Pairs work', '2', '24 students → 12 pairs'],
                                                ['Lab or practical', '2–3', 'limited equipment, one job each'],
                                                ['Icebreaker or workshop', '4', '16 people → 4 tables'],
                                                ['Five-a-side football', '5', '17 players → 3 teams + 2 subs'],
                                                                                            ].map(([situation, size, example], row) => (
                                                <tr key={situation} className={row % 2 ? 'bg-gray-50' : 'bg-white'}>
                                                    <td className="p-3 border-t border-gray-100 font-medium text-gray-900">{situation}</td>
                                                    <td className="p-3 border-t border-gray-100">{size}</td>
                                                    <td className="p-3 border-t border-gray-100">{example}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </section>
                    ))}
                </article>

                {/* FAQ */}
                <section className="mt-4 max-w-3xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
                    <div className="space-y-4">
                        {teamGeneratorFaqs.map((faq, i) => (
                            <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="max-w-3xl mx-auto">
                    <RelatedTools tools={TEAM_RELATED} />
                </div>
            </div>
        </div>
    )
}

export default TeamGeneratorPage
