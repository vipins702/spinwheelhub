import SupportButton from '../components/SupportButton'
import React, { useEffect, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { FairyLights } from '../components/SantaDecor'
import './santa.css'

interface Question { id: string, label: string, hint?: string, long?: boolean }
type SetId = 'coworkers' | 'adults' | 'kids'

const SETS: Record<SetId, { tab: string, sub: string, questions: Question[] }> = {
    coworkers: {
        tab: 'Coworkers',
        sub: 'Office edition',
        questions: [
            { id: 'name', label: 'Name', hint: 'Alex Rivera' },
            { id: 'coffee', label: 'Coffee or tea order', hint: 'Oat latte, no sugar' },
            { id: 'snack', label: 'Favorite snack (sweet or salty?)', hint: 'Salty. Kettle chips, pretzels' },
            { id: 'treat', label: 'Favorite candy or treat', hint: 'Dark chocolate' },
            { id: 'color', label: 'Favorite color', hint: 'Forest green' },
            { id: 'hobbies', label: 'Hobbies outside of work', hint: 'Hiking, baking, video games' },
            { id: 'desk', label: 'Something that would make my desk better', hint: 'A plant, a mug warmer' },
            { id: 'store', label: 'Favorite store or coffee shop', hint: 'Target, Starbucks' },
            { id: 'allergies', label: 'Allergies or foods I avoid', hint: 'Peanuts' },
            { id: 'avoid', label: 'Please don\'t get me...', hint: 'Candles, mugs (I have 30)' },
            { id: 'wish', label: 'Three things I\'d love (within the budget)', hint: '1. ...\n2. ...\n3. ...', long: true }
        ]
    },
    adults: {
        tab: 'Friends & family',
        sub: 'Friends and family edition',
        questions: [
            { id: 'name', label: 'Name', hint: 'Jordan' },
            { id: 'color', label: 'Favorite color', hint: 'Navy blue' },
            { id: 'scent', label: 'Favorite scent (or "no scents")', hint: 'Vanilla, cedar' },
            { id: 'snack', label: 'Favorite snack or treat', hint: 'Sour gummies' },
            { id: 'drink', label: 'Favorite drink', hint: 'Iced coffee, red wine' },
            { id: 'hobbies', label: 'Hobbies and interests', hint: 'Gardening, true crime podcasts' },
            { id: 'show', label: 'A show, movie or book I love', hint: 'The Office' },
            { id: 'sizes', label: 'Shirt and sock size (optional)', hint: 'M / 9-11' },
            { id: 'store', label: 'Favorite store', hint: 'Trader Joe\'s' },
            { id: 'collect', label: 'Do you collect anything?', hint: 'Enamel pins' },
            { id: 'allergies', label: 'Allergies or foods I avoid', hint: 'Gluten' },
            { id: 'avoid', label: 'Please don\'t get me...', hint: 'Anything with glitter' },
            { id: 'wish', label: 'Three things I\'d love (within the budget)', hint: '1. ...\n2. ...\n3. ...', long: true }
        ]
    },
    kids: {
        tab: 'Kids',
        sub: 'Kids edition',
        questions: [
            { id: 'name', label: 'My name', hint: 'Maya' },
            { id: 'age', label: 'My age', hint: '8' },
            { id: 'color', label: 'Favorite color', hint: 'Purple' },
            { id: 'character', label: 'Favorite character or show', hint: 'Bluey' },
            { id: 'toy', label: 'Favorite toy or game', hint: 'LEGO, Uno' },
            { id: 'book', label: 'Favorite book', hint: 'Dog Man' },
            { id: 'activity', label: 'Favorite sport or activity', hint: 'Soccer, drawing' },
            { id: 'animal', label: 'Favorite animal', hint: 'Axolotl' },
            { id: 'candy', label: 'Favorite candy', hint: 'Skittles' },
            { id: 'allergies', label: 'Allergies (grown-up fills in)', hint: 'None' },
            { id: 'wish', label: 'Three things on my wish list', hint: '1. ...\n2. ...\n3. ...', long: true }
        ]
    }
}

type Answers = Record<SetId, Record<string, string>>
const KEY = 'swh_santa_quiz'
const empty: Answers = { coworkers: {}, adults: {}, kids: {} }

const faqs = [
    { q: 'Is this Secret Santa questionnaire free?', a: 'Yes. Fill it in online and print it, or print blank copies for your office or family. There is no sign-up and no email needed.' },
    { q: 'How do I share my answers without email?', a: 'Press "Copy as text" and paste it into a text, Slack or Teams message to your organizer, or press "Send on WhatsApp". Your answers are only saved in this browser.' },
    { q: 'When should we fill out the questionnaire?', a: 'Before or right after the name draw. Collect the sheets, then give each Santa the sheet for the person they drew. Or pin every sheet on a board, so nobody can tell whose sheet you are reading.' },
    { q: 'What questions should I ask coworkers for Secret Santa?', a: 'Keep it practical and work-friendly: coffee or tea order, favorite snack, favorite color, hobbies, something for their desk, allergies, and one thing they do not want.' },
    { q: 'Is there a version for kids?', a: 'Yes. Switch to the Kids tab for simple questions about favorite characters, toys, books and colors, with a line for a grown-up to add allergies.' }
]

const Sheet: React.FC<{ set: SetId, answers: Record<string, string>, blank?: boolean }> = ({ set, answers, blank }) => (
    <div className="sq-sheet">
        <h2>Secret Santa<br />Questionnaire</h2>
        <p className="sq-sub">{SETS[set].sub}</p>
        <dl className="mt-4">
            {SETS[set].questions.map(q => (
                <div key={q.id} className={`sq-row${q.long ? ' long' : ''}`}>
                    <dt>{q.label}</dt>
                    <dd>{blank ? '' : answers[q.id] || ''}</dd>
                </div>
            ))}
        </dl>
        <div className="sq-foot"><span>Exchange date: ________</span><span>spinwheelhub.org/secret-santa</span></div>
    </div>
)

const SecretSantaQuestionnairePage: React.FC = () => {
    const [set, setSet] = useState<SetId>('coworkers')
    const [answers, setAnswers] = useState<Answers>(empty)
    const [printBlank, setPrintBlank] = useState(false)
    const [mounted, setMounted] = useState(false)
    const [toast, setToast] = useState('')

    useEffect(() => {
        setMounted(true)
        try {
            const saved = localStorage.getItem(KEY)
            if (saved) setAnswers({ ...empty, ...JSON.parse(saved) })
        } catch { /* storage blocked or bad data */ }
        const reset = () => setPrintBlank(false)
        window.addEventListener('afterprint', reset)
        return () => window.removeEventListener('afterprint', reset)
    }, [])

    useEffect(() => {
        if (!toast) return
        const t = setTimeout(() => setToast(''), 2000)
        return () => clearTimeout(t)
    }, [toast])

    const current = answers[set]
    const update = (id: string, value: string) => {
        setAnswers(prev => {
            const next = { ...prev, [set]: { ...prev[set], [id]: value } }
            try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ }
            return next
        })
    }

    const asText = () => {
        const lines = SETS[set].questions.filter(q => current[q.id]?.trim()).map(q => `${q.label}: ${current[q.id].trim()}`)
        return `My Secret Santa questionnaire\n\n${lines.join('\n')}`
    }
    const hasAnswers = SETS[set].questions.some(q => current[q.id]?.trim())

    const print = (blank: boolean) => {
        flushSync(() => setPrintBlank(blank))
        window.print()
    }
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(asText())
            setToast('Copied. Paste it in a text or chat.')
        } catch { setToast('Could not copy. Select the text and copy it.') }
    }
    const clear = () => {
        if (!window.confirm('Clear your answers on this tab?')) return
        setAnswers(prev => {
            const next = { ...prev, [set]: {} }
            try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ }
            return next
        })
    }

    return (
        <div className="kr kr-light">
            <SEOHead
                title="Secret Santa Questionnaire: Free Printable and Fillable Form"
                description="Free Secret Santa questionnaire for coworkers, family and kids. Fill it in on your phone and send it, or print blank copies. No email or sign-up."
                keywords="secret santa questionnaire, secret santa questionnaire printable, secret santa questionnaire for coworkers, secret santa questions, secret santa form, secret santa wish list"
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "Secret Santa Questionnaire - SpinWheelHub",
                        "description": "Fillable and printable Secret Santa questionnaire for coworkers, family and kids.",
                        "url": "https://spinwheelhub.org/secret-santa-questionnaire",
                        "applicationCategory": "UtilityApplication",
                        "operatingSystem": "Any",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://spinwheelhub.org/" },
                            { "@type": "ListItem", "position": 2, "name": "Secret Santa", "item": "https://spinwheelhub.org/secret-santa" },
                            { "@type": "ListItem", "position": 3, "name": "Questionnaire", "item": "https://spinwheelhub.org/secret-santa-questionnaire" }
                        ]
                    }
                ]}
            />
            <FairyLights />

            <div className="mono flex flex-wrap justify-between gap-3 px-4 sm:px-8 pt-3">
                <Link to="/secret-santa" className="kr-bracket">Secret Santa generator</Link>
                <Link to="/blog/secret-santa-gift-ideas" className="kr-bracket">Gift ideas</Link>
            </div>

            <header className="text-center px-4 pt-6 sm:pt-10">
                <h1 className="display text-[clamp(44px,10vw,120px)]">Secret Santa<br />Questionnaire</h1>
                <p className="max-w-xl mx-auto mt-4 text-sm sm:text-base text-gray-900/80">
                    Fill it in on your phone and send it as a text, or print blank copies for the office. No email, no sign-up.
                </p>
            </header>

            <div className="kr-pills mt-6" role="group" aria-label="Questionnaire version">
                {(Object.keys(SETS) as SetId[]).map(id => (
                    <button key={id} className="kr-pill mono" aria-pressed={set === id} onClick={() => setSet(id)}>{SETS[id].tab}</button>
                ))}
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6 grid gap-10 lg:grid-cols-2 items-start">
                <form className="grid gap-4" onSubmit={e => e.preventDefault()}>
                    {SETS[set].questions.map(q => (
                        <div key={`${set}-${q.id}`} className="sq-field">
                            <label htmlFor={`sq-${q.id}`}>{q.label}</label>
                            {q.long
                                ? <textarea id={`sq-${q.id}`} rows={3} placeholder={q.hint} value={current[q.id] || ''} onChange={e => update(q.id, e.target.value)} />
                                : <input id={`sq-${q.id}`} type="text" placeholder={q.hint} value={current[q.id] || ''} onChange={e => update(q.id, e.target.value)} />}
                        </div>
                    ))}
                    <p className="text-xs text-gray-900/55">Your answers stay in this browser. Nothing is uploaded.</p>
                </form>

                <div className="lg:sticky lg:top-24">
                    <p className="mono opacity-70 mb-3">Preview</p>
                    <Sheet set={set} answers={current} />
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-6">
                        <button className="kr-shine" onClick={() => print(false)}>{hasAnswers ? 'Print my answers' : 'Print this sheet'}</button>
                        <button className="mono kr-bracket" onClick={() => print(true)}>Print blank copy</button>
                    </div>
                    <div className="mono flex flex-wrap gap-x-4 gap-y-1 mt-2">
                        <button className="kr-bracket" onClick={copy} disabled={!hasAnswers}>Copy as text</button>
                        <a className="kr-bracket" href={`https://wa.me/?text=${encodeURIComponent(asText())}`} target="_blank" rel="noopener noreferrer" aria-disabled={!hasAnswers} onClick={e => { if (!hasAnswers) e.preventDefault() }}>Send on WhatsApp</a>
                        <button className="kr-bracket" onClick={clear} disabled={!hasAnswers}>Clear</button>
                    </div>
                    {hasAnswers && <SupportButton place="questionnaire_result" className="mt-5" />}
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-5 mt-24 pb-20">
                <div className="kr-prose">
                    <h2 id="what">What is a Secret Santa questionnaire?</h2>
                    <p>It's a short list of questions everyone fills in before the gift exchange: favorite snack, coffee order, hobbies, allergies and a few things they'd love. Whoever draws your name reads it and has real clues instead of guessing.</p>
                    <p>It matters most at work. You might draw someone you've only seen on video calls. One sheet tells you they drink oat lattes, hate candles and want a plant for their desk. Shopping goes from an hour to ten minutes.</p>

                    <h2 id="how">How to use it</h2>
                    <ol>
                        <li><strong>Share the link or print blank copies.</strong> Pick the Coworkers, Friends &amp; family or Kids version.</li>
                        <li><strong>Everyone fills in their own.</strong> On a phone it takes about two minutes.</li>
                        <li><strong>Send it to the organizer.</strong> Use "Copy as text" or WhatsApp, or hand over the paper.</li>
                        <li><strong>Draw names.</strong> Use the free <Link to="/secret-santa">Secret Santa generator</Link>. Then each Santa gets the sheet for the person they drew.</li>
                    </ol>
                    <div className="tip"><strong>Keep it secret:</strong> pin every sheet on a board or share them all in one folder. Since everyone reads every sheet, nobody can tell who drew who.</div>

                    <figure>
                        <img src="https://images.pexels.com/photos/6218759/pexels-photo-6218759.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Notebook and pen surrounded by Christmas decorations" loading="lazy" decoding="async" width={1200} height={800} />
                        <figcaption>Photo via Pexels</figcaption>
                    </figure>

                    <h2 id="questions">20 good Secret Santa questions</h2>
                    <p>Want to write your own sheet? Pick 8 to 12 of these. Fewer questions means more people actually finish it.</p>
                    <ol>
                        <li>What's your coffee or tea order?</li>
                        <li>Sweet or salty snacks?</li>
                        <li>What's your favorite candy?</li>
                        <li>What's your favorite color?</li>
                        <li>What do you do on a free weekend?</li>
                        <li>What's a show, movie or book you love?</li>
                        <li>Do you have any allergies?</li>
                        <li>Is there a food you don't eat?</li>
                        <li>What's your favorite scent, or do you prefer none?</li>
                        <li>What would make your desk or workspace better?</li>
                        <li>What's your favorite store?</li>
                        <li>What's your favorite restaurant or coffee shop?</li>
                        <li>Do you collect anything?</li>
                        <li>Do you have a pet? What's its name?</li>
                        <li>Are you a cozy-night-in or a night-out person?</li>
                        <li>What's a small thing you'd never buy for yourself?</li>
                        <li>What's your shirt or sock size? (optional)</li>
                        <li>Any team, band or brand you're a fan of?</li>
                        <li>What's one thing you don't want?</li>
                        <li>Name three things you'd love, within the budget.</li>
                    </ol>

                    <h2 id="coworkers">Questions for coworkers vs. kids</h2>
                    <p>For coworkers, keep questions practical and work-friendly. Skip sizes and anything personal. Coffee order, snacks, hobbies and "something for my desk" give the most useful answers.</p>
                    <p>For kids, keep it short and fun. Favorite character, toy, book, animal and color are plenty. Leave the allergy line for a grown-up.</p>

                    <h2 id="next">Next steps</h2>
                    <ul>
                        <li>Draw names with the <Link to="/secret-santa">Secret Santa generator</Link>. No email needed.</li>
                        <li>Need ideas? Read our <Link to="/blog/secret-santa-gift-ideas">Secret Santa gift ideas</Link>.</li>
                        <li>Organizing at the office? Here's <Link to="/blog/how-to-do-secret-santa-at-work">how to do Secret Santa at work</Link>.</li>
                        <li>Playing a swap game instead? See the <Link to="/blog/white-elephant-gift-exchange-rules">White Elephant rules</Link>.</li>
                    </ul>
                </div>

                <section className="mt-16" aria-labelledby="faq">
                    <h2 id="faq" className="display text-4xl sm:text-5xl mb-6">Questions people ask</h2>
                    <div className="space-y-3">
                        {faqs.map(f => (
                            <details key={f.q} className="kr-faq">
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>
            </div>

            {mounted && createPortal(<div className="sq-print-root"><Sheet set={set} answers={current} blank={printBlank} /></div>, document.body)}
            {toast && createPortal(<div className="kr-toast mono" role="status">{toast}</div>, document.body)}
        </div>
    )
}

export default SecretSantaQuestionnairePage
