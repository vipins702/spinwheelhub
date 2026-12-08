import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { BlogPost } from '../data/blogPosts'
import { blogPosts } from '../data/blogPosts'
import { FairyLights } from './SantaDecor'
import { AMAZON_DISCLOSURE } from '../data/affiliate'
import { trackEvent } from '../utils/track'
import '../pages/santa.css'

// Dark, editorial layout for the Christmas posts. Matches the Secret Santa page.

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"')
const headings = (html: string) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: decode(m[2]) }))

const SantaArticle: React.FC<{ post: BlogPost }> = ({ post }) => {
    const navigate = useNavigate()
    const barRef = useRef<HTMLDivElement>(null)
    const [copied, setCopied] = useState(false)
    const toc = headings(post.content)
    const url = `https://spinwheelhub.org/blog/${post.slug}`
    const related = blogPosts.filter(p => p.theme === 'santa' && p.slug !== post.slug)

    // Reading progress bar
    useEffect(() => {
        const onScroll = () => {
            const el = document.documentElement
            const max = el.scrollHeight - el.clientHeight
            if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, el.scrollTop / max) : 0})`
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Links inside the article body are plain HTML; route the internal ones without a full reload
    const onBodyClick = (e: React.MouseEvent) => {
        const a = (e.target as HTMLElement).closest('a')
        const href = a?.getAttribute('href')
        if (a?.dataset.gift) trackEvent('gift_click', { gift: a.dataset.gift })
        if (!a || !href || !href.startsWith('/') || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        navigate(href)
        window.scrollTo(0, 0)
    }

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(url)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
        } catch { /* clipboard blocked */ }
    }

    return (
        <div className="kr kr-light kr-article-page">
            <div className="kr-progress" ref={barRef} aria-hidden="true" />
            <FairyLights />

            <header className="max-w-3xl mx-auto px-5 pt-8 sm:pt-12 text-center">
                <nav className="mono opacity-70 mb-6" aria-label="Breadcrumb">
                    <Link to="/" className="hover:text-[#b3201f]">Home</Link> / <Link to="/blog" className="hover:text-[#b3201f]">Blog</Link> / <span>{post.category}</span>
                </nav>
                <h1 className="display text-[clamp(40px,8vw,84px)]">{post.title}</h1>
                <p className="mt-5 text-base sm:text-lg text-gray-900/80 max-w-2xl mx-auto">{post.excerpt}</p>
                <p className="mono mt-6 opacity-70">
                    {post.author} · <time dateTime={new Date(`${post.date} UTC`).toISOString().slice(0, 10)}>{post.date}</time> · {post.readTime}
                </p>
            </header>

            <figure className="kr-hero max-w-5xl mx-auto px-4 mt-8 sm:mt-10">
                <img
                    src={post.image}
                    srcSet={`${post.image.replace('w=1200', 'w=800')} 800w, ${post.image} 1200w, ${post.image.replace('w=1200', 'w=1800')} 1800w`}
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    alt={post.imageAlt || post.title}
                    width={1200}
                    height={700}
                    {...{ fetchpriority: 'high' }}
                    decoding="async"
                />
                <figcaption className="mono">Photo via Pexels</figcaption>
            </figure>

            <div className="max-w-6xl mx-auto px-5 mt-10 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
                {toc.length > 2 && (
                    <aside className="kr-toc mb-8 lg:mb-0">
                        <details open>
                            <summary className="mono">In this guide</summary>
                            <ol>
                                {toc.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
                            </ol>
                        </details>
                    </aside>
                )}

                <article className="min-w-0 max-w-[720px]">
                    {post.content.includes('data-gift=') && <p className="kr-disclosure">{AMAZON_DISCLOSURE}</p>}
                    <div className="kr-prose" onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: post.content }} />

                    {post.cta && (
                        <div className="kr-cta kr-corners">
                            <p className="display text-4xl sm:text-5xl">{post.cta.title}</p>
                            <p className="mt-3 text-gray-900/80">{post.cta.text}</p>
                            <Link to={post.cta.to} className="kr-shine inline-block mt-6">{post.cta.label}</Link>
                        </div>
                    )}

                    {post.faqs && post.faqs.length > 0 && (
                        <section className="mt-16" aria-labelledby="faq">
                            <h2 id="faq" className="display text-4xl sm:text-5xl mb-6">Questions people ask</h2>
                            <div className="space-y-3">
                                {post.faqs.map(f => (
                                    <details key={f.q} className="kr-faq">
                                        <summary>{f.q}</summary>
                                        <p>{f.a}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="mono flex flex-wrap items-center gap-x-5 gap-y-2 mt-12 pt-6 border-t border-gray-200">
                        <span className="opacity-70">Share this guide</span>
                        <button onClick={copyLink} className="kr-bracket">{copied ? 'Link copied' : 'Copy link'}</button>
                        <a className="kr-bracket" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    </div>
                </article>
            </div>

            <section className="max-w-6xl mx-auto px-5 mt-20 pb-20" aria-labelledby="more">
                <h2 id="more" className="display text-4xl sm:text-5xl mb-6">More for your gift exchange</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Link to="/secret-santa" className="kr-tile kr-corners">
                        <span className="mono opacity-70">Tool</span>
                        <span className="text-xl font-extrabold mt-2">Secret Santa generator</span>
                        <span className="text-sm text-gray-900/70 mt-2">Draw names with no email or sign-up.</span>
                    </Link>
                    <Link to="/secret-santa-questionnaire" className="kr-tile kr-corners">
                        <span className="mono opacity-70">Printable</span>
                        <span className="text-xl font-extrabold mt-2">Secret Santa questionnaire</span>
                        <span className="text-sm text-gray-900/70 mt-2">Fill it in on your phone or print blank copies.</span>
                    </Link>
                    {related.map(p => (
                        <Link key={p.slug} to={`/blog/${p.slug}`} className="kr-tile kr-corners">
                            <span className="mono opacity-70">Guide</span>
                            <span className="text-xl font-extrabold mt-2">{p.title}</span>
                            <span className="text-sm text-gray-900/70 mt-2">{p.readTime}</span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default SantaArticle
