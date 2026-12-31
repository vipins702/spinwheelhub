import { useLocation } from 'react-router-dom'
import { DEFAULT_LOCALE, type LocaleCode } from './config'
import { splitLocale, alternatesFor } from './paths'
import { seoConfig } from '../seoConfig'

export interface LocaleState {
    /** Language of the page being viewed */
    locale: LocaleCode
    /** The same page expressed as an English path */
    enPath: string
    /** hreflang alternates, empty when the page has no translations */
    alternates: ReturnType<typeof alternatesFor>
}

/**
 * Derives the active locale from the URL. No provider and no state: this works
 * identically during prerender (StaticRouter) and in the browser (BrowserRouter),
 * so the server-rendered HTML and the hydrated page can never disagree.
 */
export const useLocale = (): LocaleState => {
    const { pathname } = useLocation()
    const { locale, enPath } = splitLocale(pathname)
    return {
        locale: locale ?? DEFAULT_LOCALE,
        enPath,
        alternates: alternatesFor(pathname, seoConfig.baseUrl),
    }
}
