import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Shuffle, School, Gift, Trophy, Hash, Grid, ArrowRight } from 'lucide-react'

export interface RelatedTool {
    to: string
    name: string
    blurb: string
    icon: React.ComponentType<{ className?: string }>
}

// The pages that carry the site: linked from every wheel page so equity actually flows
export const POPULAR_TOOLS: RelatedTool[] = [
    { to: '/wheel-of-names', name: 'Wheel of names', blurb: 'Paste a list and spin to pick one name, with no repeats.', icon: Users },
    { to: '/team-generator', name: 'Random team generator', blurb: 'Split a group into balanced teams, with captains and fun names.', icon: Shuffle },
    { to: '/class-spinner', name: 'Class spinner', blurb: 'Call on students fairly. Saves your class list in the browser.', icon: School },
    { to: '/custom-wheel-of-names', name: 'Custom wheel', blurb: 'Build your own wheel with your own options and colours.', icon: Grid },
    { to: '/secret-santa', name: 'Secret Santa', blurb: 'Draw gift-exchange names for a whole group in one go.', icon: Gift },
    { to: '/giveaway', name: 'Giveaway picker', blurb: 'Pick a winner from entries and keep a record of the draw.', icon: Trophy },
]

export const TEAM_RELATED: RelatedTool[] = [
    { to: '/wheel-of-names', name: 'Random name picker', blurb: 'Need one winner instead of teams? Spin for a single name.', icon: Users },
    { to: '/class-spinner', name: 'Class spinner', blurb: 'Call on students one at a time, without repeating anyone.', icon: School },
    { to: '/secret-santa', name: 'Secret Santa', blurb: 'Draw gift-exchange names for the whole group in one go.', icon: Gift },
    { to: '/giveaway', name: 'Giveaway picker', blurb: 'Pick a winner from a list of entries, with a record of the draw.', icon: Trophy },
    { to: '/number-wheel', name: 'Number wheel', blurb: 'Random numbers for raffles, bingo and scorekeeping.', icon: Hash },
    { to: '/wheel/yes-no', name: 'Yes or no wheel', blurb: 'Settle a two-way decision in one spin.', icon: Shuffle },
]

/**
 * Contextual links out of a tool page.
 *
 * These are the internal links that actually get followed: they sit right under the
 * content, each one says what the destination is *for*, and they all point at pages
 * that exist. A wall of keyword links at the bottom of a page gets ignored by readers
 * and discounted by search engines.
 */
const RelatedTools: React.FC<{ tools: RelatedTool[]; heading?: string }> = ({
    tools,
    heading = 'Other tools for picking people',
}) => (
    <section className="mt-16 border-t border-purple-100 pt-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{heading}</h2>
        <p className="text-gray-600 mb-6">
            Every one of these is free, needs no sign-up, and keeps your names in your own browser.
        </p>

        <div className="grid sm:grid-cols-2 gap-3">
            {tools.map(tool => {
                const Icon = tool.icon
                return (
                    <Link
                        key={tool.to}
                        to={tool.to}
                        className="group flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:border-purple-300 hover:shadow-md transition-all"
                    >
                        <span className="shrink-0 mt-0.5 p-2 rounded-lg bg-purple-50 text-purple-600 group-hover:bg-purple-100">
                            <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                            <span className="flex items-center gap-1 font-semibold text-gray-900 group-hover:text-purple-700">
                                {tool.name}
                                <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </span>
                            <span className="block text-sm text-gray-600 leading-snug mt-0.5">{tool.blurb}</span>
                        </span>
                    </Link>
                )
            })}
        </div>

        <div className="mt-6 text-center">
            <Link to="/hub" className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:underline">
                <Grid className="w-4 h-4" /> Browse all wheels
            </Link>
        </div>
    </section>
)

export default RelatedTools
