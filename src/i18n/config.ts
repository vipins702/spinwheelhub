// Locale registry for the site.
//
// HOW LOCALISATION WORKS HERE
// ---------------------------
// English is the source language and lives at the root ("/wheel-of-names").
// Every other language lives under a prefix ("/es/wheel-of-names").
//
// There is deliberately no IP-based redirect and no Accept-Language redirect.
// Reasons:
//   1. Googlebot crawls from US IPs. An IP redirect would serve it only the English
//      site, so translated pages would never be discovered or indexed.
//   2. Google's own guidance is to avoid automatically redirecting users based on
//      perceived language, because it stops people and crawlers seeing other versions.
//   3. Users behind a VPN, on a corporate proxy or travelling get the wrong language
//      with no way back.
// Instead: a dismissible suggestion banner (see LocaleSuggestion) that LINKS to the
// translation, plus hreflang tags so Google serves the right version in each market.

export type LocaleCode = 'en' | 'es'

export interface LocaleMeta {
    /** Internal code, also the URL prefix for non-default locales */
    code: LocaleCode
    /** Value for <html lang> */
    htmlLang: string
    /** Value for og:locale */
    ogLocale: string
    /** Value for <link rel="alternate" hreflang> */
    hreflang: string
    /** Native name, shown in the language switcher */
    nativeName: string
    /** BCP-47 prefixes used to match navigator.languages for the suggestion banner */
    matchPrefixes: string[]
}

export const DEFAULT_LOCALE: LocaleCode = 'en'

export const LOCALES: LocaleMeta[] = [
    {
        code: 'en',
        htmlLang: 'en',
        ogLocale: 'en_US',
        hreflang: 'en',
        nativeName: 'English',
        matchPrefixes: ['en'],
    },
    {
        code: 'es',
        htmlLang: 'es',
        ogLocale: 'es_ES',
        hreflang: 'es',
        nativeName: 'Español',
        matchPrefixes: ['es'],
    },
]

export const getLocaleMeta = (code: LocaleCode): LocaleMeta =>
    LOCALES.find(l => l.code === code) ?? LOCALES[0]

/** Locales other than English that we actually publish translated pages for. */
export const TRANSLATED_LOCALES = LOCALES.filter(l => l.code !== DEFAULT_LOCALE)
