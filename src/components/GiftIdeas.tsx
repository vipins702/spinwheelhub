import React from 'react'
import { Link } from 'react-router-dom'
import { trackEvent } from '../utils/track'

interface Gift {
    emoji: string
    name: string
    note: string
    // Paste your affiliate link here. The "See options" button and the disclosure appear automatically.
    url?: string
}

const gifts: Gift[] = [
    { emoji: '🕯️', name: 'Mini candle set', note: 'Easy to like, and it gets used up instead of gathering dust.' },
    { emoji: '☕', name: 'Funny coworker mug', note: 'A safe office pick when you only know them from meetings.' },
    { emoji: '🔥', name: 'Mug warmer', note: 'For the person whose coffee always goes cold at their desk.' },
    { emoji: '🧦', name: 'Fuzzy socks', note: 'Cozy, cheap and no need to guess an exact size.' },
    { emoji: '🧶', name: 'Beanie', note: 'Useful all winter. Pick a plain colour if you are unsure.' },
    { emoji: '🍫', name: 'Hot cocoa kit', note: 'Cocoa and marshmallows feel festive and suit most ages.' },
    { emoji: '🎀', name: 'Claw clips or scrunchies', note: 'A small set that goes well with another little treat.' },
    { emoji: '💍', name: 'Travel jewellery case', note: 'Compact and handy for anyone who travels for the holidays.' },
    { emoji: '🧩', name: 'Mini puzzle', note: 'Good for families, kids and quiet desk breaks.' }
]

const GiftIdeas: React.FC = () => (
    <section className="mt-16 max-w-4xl mx-auto" aria-labelledby="gift-ideas">
        <h2 id="gift-ideas" className="display text-4xl md:text-5xl mb-3">Secret Santa gift ideas under $25</h2>
        <p className="text-[#f4f1ea]/75 mb-6">Stuck on what to buy? These usually fit a $25 budget. Prices vary by shop.</p>
        {gifts.some(g => g.url) && (
            <p className="text-sm text-[#d4a017] mb-4">Some links below are affiliate links. If you buy through one, we may earn a commission at no extra cost to you.</p>
        )}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gifts.map(g => (
                <li key={g.name} className="kr-corners p-6">
                    <span className="text-3xl" aria-hidden="true">{g.emoji}</span>
                    <h3 className="text-lg font-bold mt-2">{g.name}</h3>
                    <p className="text-sm text-[#f4f1ea]/75 mt-1">{g.note}</p>
                    {g.url && (
                        <a href={g.url} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackEvent('gift_click', { gift: g.name })} className="mono kr-bracket inline-block mt-2">
                            See options
                        </a>
                    )}
                </li>
            ))}
        </ul>
        <p className="mt-6 text-center">
            <Link to="/blog/secret-santa-gift-ideas" className="mono kr-bracket">More gift ideas for coworkers, women and men</Link>
        </p>
    </section>
)

export default GiftIdeas
