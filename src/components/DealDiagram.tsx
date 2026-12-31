import React from 'react'

/**
 * Explains the round-robin deal in the space of one glance.
 *
 * Built from HTML and CSS rather than an image: boxes size themselves to their content,
 * so nothing can overflow or clip at any screen width, it stays sharp on a projector,
 * adds no network request, and cannot cause layout shift. A stock photo of people in an
 * office would have added weight and explained nothing.
 */
const TEAMS = [
    {
        name: 'Team A',
        members: ['Priya', 'Aisha', 'Chloe', 'Emma'],
        accent: 'red',
        badge: '1',
    },
    {
        name: 'Team B',
        members: ['Tom', 'Ben', 'Diego', 'Sam'],
        accent: 'blue',
        badge: '2',
    },
] as const

// The shuffled order, and which team each name is dealt to
const SHUFFLED = [
    { name: 'Priya', team: '1' },
    { name: 'Tom', team: '2' },
    { name: 'Aisha', team: '1' },
    { name: 'Ben', team: '2' },
    { name: 'Chloe', team: '1' },
    { name: 'Diego', team: '2' },
    { name: 'Emma', team: '1' },
    { name: 'Sam', team: '2' },
] as const

const chip = (team: string) =>
    team === '1'
        ? 'border-red-300 bg-red-50 text-red-700'
        : 'border-blue-300 bg-blue-50 text-blue-700'

const badge = (team: string) =>
    team === '1' ? 'bg-red-500' : 'bg-blue-500'

const card = (accent: string) =>
    accent === 'red'
        ? 'border-red-200 bg-red-50/60'
        : 'border-blue-200 bg-blue-50/60'

const cardHeading = (accent: string) =>
    accent === 'red' ? 'text-red-700' : 'text-blue-700'

const DealDiagram: React.FC = () => (
    <figure className="my-8">
        <div className="rounded-2xl bg-white p-5 sm:p-7 shadow-sm border border-purple-100">
            <div className="grid gap-6 sm:grid-cols-2">
                {/* The shuffled list, in deal order */}
                <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-3">
                        Shuffled list
                    </p>
                    <ol className="grid grid-cols-2 gap-2">
                        {SHUFFLED.map((entry, i) => (
                            <li
                                key={entry.name}
                                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${chip(entry.team)}`}
                            >
                                <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${badge(entry.team)}`}
                                >
                                    {entry.team}
                                </span>
                                <span className="truncate">
                                    <span className="sr-only">Name {i + 1}, dealt to team {entry.team}: </span>
                                    {entry.name}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Where each count lands */}
                <div className="flex flex-col justify-center gap-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                        Dealt one at a time
                    </p>
                    {TEAMS.map(team => (
                        <div key={team.name} className={`rounded-xl border p-3 ${card(team.accent)}`}>
                            <div className="flex items-baseline justify-between gap-2 mb-1">
                                <span className={`font-bold text-sm ${cardHeading(team.accent)}`}>
                                    {team.name}
                                </span>
                                <span className="text-xs font-semibold text-gray-500">
                                    every count {team.badge}
                                </span>
                            </div>
                            <p className="text-sm text-gray-700 leading-snug">
                                {team.members.join(' · ')}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <p className="mt-5 text-sm text-gray-600 border-t border-gray-100 pt-4">
                Names are dealt in order: <strong className="font-semibold text-gray-900">count 1 to Team A,
                count 2 to Team B</strong>, and round again until the list runs out. With nine names, Team A
                gets the extra one — you never end up with a team of five against a team of four with a
                spare person watching.
            </p>
        </div>

        <figcaption className="mt-3 text-sm text-gray-500 text-center">
            Eight names, shuffled, then dealt one at a time. Both teams get four — and nobody is
            picked last, because nobody is picked at all.
        </figcaption>
    </figure>
)

export default DealDiagram
