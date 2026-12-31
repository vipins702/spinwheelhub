import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Globe, X } from 'lucide-react'
import { DEFAULT_LOCALE, LOCALES, TRANSLATED_LOCALES, getLocaleMeta } from '../i18n/config'
import { pathForLocale, splitLocale } from '../i18n/paths'

const DISMISS_KEY = 'swh_lang_suggestion_dismissed'
const CHOSEN_KEY = 'swh_lang_chosen'

/**
 * Language switcher.
 *
 * Renders only when the current page actually exists in more than one language, so
 * visitors are never sent to an untranslated URL. Google finds the other versions
 * through hreflang (see SEOHead), not through this menu.
 */
export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className = '' }) => {
    const { pathname } = useLocation()
    const { locale: current, enPath } = splitLocale(pathname)

    const available = LOCALES.filter(l => pathForLocale(enPath, l.code) !== null)
    if (available.length < 2) return null

    return (
        <nav aria-label="Language" className={`flex items-center gap-1 ${className}`}>
            <Globe className="h-4 w-4 text-gray-400" aria-hidden="true" />
            {available.map(l => {
                const path = pathForLocale(enPath, l.code)
                if (!path) return null
                const isCurrent = l.code === current
                return (
                    <Link
                        key={l.code}
                        to={path}
                        hrefLang={l.hreflang}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={`px-2 py-1 text-xs font-semibold rounded transition-colors ${
                            isCurrent
                                ? 'bg-purple-50 text-purple-700 ring-1 ring-purple-100'
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                    >
                        {l.nativeName}
                    </Link>
                )
            })}
        </nav>
    )
}

/**
 * A dismissible suggestion, never a redirect.
 *
 * If the browser's preferred languages include one we publish, we offer a link to that
 * version. We do not switch the page underneath the visitor: that breaks shared links,
 * confuses people on VPNs and stops search engines from ever seeing the translation.
 */
export const LocaleSuggestion: React.FC = () => {
    const { pathname } = useLocation()
    const { locale: current, enPath } = splitLocale(pathname)
    const [suggested, setSuggested] = useState<string | null>(null)

    useEffect(() => {
        // Rendered only in the browser, so the prerendered HTML never contains the banner
        if (current !== DEFAULT_LOCALE) return
        try {
            if (localStorage.getItem(DISMISS_KEY) || localStorage.getItem(CHOSEN_KEY)) return
        } catch { /* private mode: show it, dismissal just will not persist */ }

        const preferred = (navigator.languages ?? [navigator.language])
            .filter(Boolean)
            .map(tag => tag.toLowerCase())

        for (const tag of preferred) {
            const match = TRANSLATED_LOCALES.find(l =>
                l.matchPrefixes.some(prefix => tag === prefix || tag.startsWith(`${prefix}-`))
            )
            if (!match) continue
            const path = pathForLocale(enPath, match.code)
            if (path) setSuggested(path)
            return
        }
    }, [current, enPath])

    const dismiss = () => {
        setSuggested(null)
        try { localStorage.setItem(DISMISS_KEY, '1') } catch { /* ignore */ }
    }

    const choose = () => {
        try { localStorage.setItem(CHOSEN_KEY, '1') } catch { /* ignore */ }
    }

    if (!suggested) return null

    const target = TRANSLATED_LOCALES.find(l => pathForLocale(enPath, l.code) === suggested)
    const targetName = target ? getLocaleMeta(target.code).nativeName : ''

    return (
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
                <p className="text-sm">
                    This page is also available in <strong>{targetName}</strong>.
                </p>
                <div className="flex items-center gap-2 shrink-0">
                    <Link
                        to={suggested}
                        hrefLang={target?.hreflang}
                        onClick={choose}
                        className="px-3 py-1 rounded-lg bg-white text-purple-700 text-sm font-bold hover:bg-purple-50"
                    >
                        {targetName}
                    </Link>
                    <button
                        onClick={dismiss}
                        aria-label="Dismiss language suggestion"
                        className="p-1 rounded hover:bg-white/20"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}
