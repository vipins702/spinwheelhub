import { DEFAULT_LOCALE, LOCALES, type LocaleCode } from './config'
import translationsJson from './translations.json'

// Single source of truth for which pages exist in which language.
//
// English path -> the localised path for each language that has a real translation.
// Add a page here only after its content has actually been written: a path with no
// entry gets no hreflang tag and is never linked from the language switcher, so we
// never ship a half-translated page or a broken alternate.
// Kept in JSON so scripts/generate-sitemap.js can read the same data without a TS toolchain.
export const TRANSLATIONS = translationsJson as Record<string, Partial<Record<LocaleCode, string>>>

/** The path shown for `path` in `locale`, or null if that page is not translated. */
export const pathForLocale = (enPath: string, locale: LocaleCode): string | null => {
    if (locale === DEFAULT_LOCALE) return enPath
    return TRANSLATIONS[enPath]?.[locale] ?? null
}

/** Split a pathname into its locale and the equivalent English path. */
export const splitLocale = (pathname: string): { locale: LocaleCode; enPath: string } => {
    for (const locale of LOCALES) {
        if (locale.code === DEFAULT_LOCALE) continue
        const prefix = `/${locale.code}`
        if (pathname === prefix) return { locale: locale.code, enPath: '/' }
        if (pathname.startsWith(`${prefix}/`)) {
            return { locale: locale.code, enPath: pathname.slice(prefix.length) }
        }
    }
    return { locale: DEFAULT_LOCALE, enPath: pathname }
}

export interface Alternate {
    hreflang: string
    href: string
}

/**
 * hreflang alternates for the page currently being viewed.
 * Empty when the page has no translations, which is the signal to skip the tags
 * entirely rather than emit a self-referencing set that means nothing.
 */
export const alternatesFor = (pathname: string, baseUrl: string): Alternate[] => {
    const { enPath } = splitLocale(pathname)
    const translations = TRANSLATIONS[enPath]

    if (!translations || Object.keys(translations).length === 0) return []

    const alternates: Alternate[] = []

    for (const locale of LOCALES) {
        const path = pathForLocale(enPath, locale.code)
        if (!path) continue
        const meta = LOCALES.find(l => l.code === locale.code)
        alternates.push({ hreflang: meta?.hreflang ?? locale.code, href: `${baseUrl}${path}` })
    }

    // x-default tells Google which version to serve when no language matches
    const defaultPath = pathForLocale(enPath, DEFAULT_LOCALE)
    if (defaultPath) alternates.push({ hreflang: 'x-default', href: `${baseUrl}${defaultPath}` })

    return alternates
}
