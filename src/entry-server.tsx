import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider, HelmetServerState } from 'react-helmet-async'
import App from './App'
import { wheelTemplates } from './data/wheelTemplates'
import { blogPosts } from './data/blogPosts'
import { tools } from './data/tools'
import { loadCalculators } from './pages/calculators/load'
import { TRANSLATIONS } from './i18n/paths'

// Every non-English URL that has real translated content
const translatedRoutes = Object.values(TRANSLATIONS).flatMap(byLocale =>
  Object.values(byLocale).filter((p): p is string => Boolean(p))
)

// Must finish before render(), which cannot wait for lazy pages
export const prepare = () => loadCalculators()

// Every indexable page. Dynamic routes (/w/:id, /giveaway/:id, /embed/:category) are left to the client.
export const routes = [
  '/', '/about', '/contact', '/blog', '/hub', '/privacy', '/terms',
  '/custom-wheel-of-names', '/wheel-of-names', '/baby-name-wheel', '/class-spinner', '/calculators', ...tools.map(t => t.path), '/number-wheel', '/team-generator',
  '/secret-santa', '/secret-santa-questionnaire', '/rock-paper-scissors', '/giveaway',
  '/random-trivia-generator', '/random-noun-generator',
  ...wheelTemplates.map(t => `/wheel/${t.id}`),
  ...blogPosts.map(p => `/blog/${p.slug}`),
  // Translated pages, kept next to their English originals
  ...translatedRoutes
]

export const render = (url: string) => {
  const context: { helmet?: HelmetServerState } = {}
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  )
  const { helmet } = context
  // hrefLang is a React prop name; HTML wants the lowercase attribute. Normalising here
  // keeps the prerendered output clean for hreflang validators.
  const head = helmet
    ? [helmet.title, helmet.meta, helmet.link, helmet.script]
        .map(tag => tag.toString().replace(/hrefLang=/g, 'hreflang='))
        .join('\n')
    : ''
  // <html lang> comes from Helmet's html attributes, which are separate from the head tags
  const htmlAttributes = helmet ? helmet.htmlAttributes.toString() : ''
  return { html, head, htmlAttributes }
}
