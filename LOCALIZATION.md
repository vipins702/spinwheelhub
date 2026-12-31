# Language strategy

**Short answer to your question: no, do not check the IP and switch the language. That is the one
approach that reliably costs you traffic.**

This document explains why, what is now implemented instead, and how to add the next language.

---

## 1. Why IP-based language switching breaks SEO

You asked: *"u check user ip n show language?"* — serving a different language based on IP. Here is
what that does:

**Googlebot crawls almost entirely from US IP addresses.** If `/` returns English for a US IP and
Spanish for everyone else, Googlebot only ever sees English. `/es/` is never discovered, never
indexed, never ranked. You would have built Spanish pages that literally no search engine can see.

**Google's own guidance** is to avoid automatically redirecting based on perceived language,
precisely because it stops users and crawlers from reaching the other versions.

**It also breaks real people:**

| Situation | What an IP redirect does |
|---|---|
| Spanish speaker in Spain sharing a link with a friend in the US | friend sees English, is confused |
| Anyone on a VPN (very common) | gets the wrong language every time |
| A user travelling to Brazil | suddenly cannot get back to English |
| Bingbot / GPTBot / PerplexityBot / AI crawlers | same problem as Googlebot, often worse |

**IP geolocation is also just wrong often enough to be a UX problem** — a user in India is not
automatically a Hindi speaker, and your own GSC data shows India is one of your better markets with
English pages.

---

## 2. What is implemented instead

Three mechanisms, all standard practice, all live in the repo now.

### 2.1 Separate, crawlable URLs + `hreflang`

Each language gets its own real URL. English stays at the root, translations get a prefix:

```
https://spinwheelhub.org/wheel-of-names       ← English (canonical)
https://spinwheelhub.org/es/wheel-of-names    ← Spanish (canonical)
```

Each page is **prerendered to static HTML** and self-canonicalises. Every page that has a
translation emits the full alternate set:

```html
<html lang="es">
<link rel="alternate" hreflang="en" href="https://spinwheelhub.org/wheel-of-names">
<link rel="alternate" hreflang="es" href="https://spinwheelhub.org/es/wheel-of-names">
<link rel="alternate" hreflang="x-default" href="https://spinwheelhub.org/wheel-of-names">
<meta property="og:locale" content="es_ES">
<meta property="og:locale:alternate" content="en_US">
```

`hreflang` is **reciprocal** — the English page points at the Spanish one and vice versa. This is
what tells Google "these are the same page in different languages, serve the right one per market".
Oddly, this is the step people most often skip, and without it translations compete with each other.

Untranslated pages emit **no** `hreflang` at all rather than a self-referencing set that means
nothing. `/team-generator` has zero hreflang tags, correctly.

The `.xml` sitemap carries the same alternates via `xhtml:link`, so Google discovers the
translations even before it crawls the English page.

### 2.2 A visible language switcher

In the header, rendered **only when the current page actually exists in more than one language**,
so a visitor is never sent to an untranslated URL with English content and a Spanish label.

### 2.3 A dismissible suggestion, not a redirect

If the browser's `navigator.languages` includes a language we publish, we show a thin banner:

> This page is also available in **Español**.  [ Español ] [ × ]

It is a **link**. The page never changes underneath the visitor. Dismissal is remembered so it
appears once. It renders client-side only, so it never appears in the prerendered HTML a crawler
sees — meaning zero indexing impact.

**Why not redirect here either?** Because the first thing a Spanish speaking visitor who searched in
English should not get is a page yanked out from under them. A choice costs one click; a redirect
costs trust, and breaks every shared link.

### 2.4 Language-aware analytics

`RouteAnalytics` sends `page_language` with every GA4 `page_view`, so English and Spanish pages can
be compared in one report. (This component also fixed a separate bug — see §4.)

---

## 3. Why only one page so far

You have 87 English URLs. Machine-translating all of them into Spanish would create 87 pages of thin,
duplicated content — exactly the thing your own brief says not to do, and exactly what Google's
scaled-content policy penalises. Poor translations rank worse than no translations and drag the
quality signal of the whole domain.

So the structure is complete and the content is deliberately incremental. **`/es/wheel-of-names` is
fully translated**, including the tool chrome — buttons, settings panel, victory modal, FAQ heading —
not just the prose. Adding the next page is now a data change, not an engineering one.

### How to add the next translated page

1. Write the content file, e.g. `src/i18n/content/teamGeneratorEs.ts`, following
   `namePickerEs.ts`. Include the `ui` block so the tool chrome is localised too.
2. Add one line to `src/i18n/translations.json`:
   ```json
   "/team-generator": { "es": "/es/team-generator" }
   ```
3. Add the route in `src/App.tsx`.
4. `npm run build`.

Steps 2–4 wire up hreflang, the sitemap alternates, the switcher and prerendering automatically.
**A page appears in hreflang only after step 2**, so you cannot accidentally advertise a translation
that does not exist.

### To add a new language (not just a new page)

1. Add it to `LOCALES` in `src/i18n/config.ts` (code, `htmlLang`, `ogLocale`, `hreflang`, native
   name, `matchPrefixes`).
2. Translate the `WheelLabels` / `NameListLabels` / page content and add the paths to
   `translations.json`.

Everything else — routing prefixes, `<html lang>`, `og:locale`, switcher, banner, sitemap — follows.

---

## 4. Rollout order

Based on your actual GSC geography and competition, not on population size:

| Order | Language | Why | GSC signal (3 months) |
|---|---|---|---|
| 1 | **Spanish** (`es`) | weakest competition in the niche; large existing demand | Spain 20 impr, Mexico 8, plus all of LatAm |
| 2 | **Portuguese (pt-BR)** | Brazil is a huge wheel-tool market with very little localised supply | Brazil 23 impr, no targeting at all |
| 3 | **Indonesian** (`id`) | highest non-English impressions you already have | Indonesia 39 impr, position 38.9 with English |
| 4 | **Hindi** (`hi`) | your best CTR market | India 19 impr, **21% CTR**, position 34 |
| 5 | **German** (`de`) | high-value, high-competition; do last | Germany 11 impr |

Note the India row: **21% CTR at position 34** — by far your best-performing market. That is not a
coincidence; it is a market where English-language wheel tools are under-served. Worth real effort.

Do **not** localise into a language before the English pages are stable. Crawl reliability is still
the open question from the audit — fix that first, or translations just add pages Google will not
fetch.

---

## 5. What is still English on the Spanish page

Being explicit so nothing surprises you:

- The **footer** (About/Privacy/Terms links, calculator list) — still English.
- The **calculator pages**, **blog**, and the other 35 wheels it links to — still English. The
  Spanish page links to them anyway, because the tools work; a follow-up pass should either
  translate them or drop those links from the Spanish copy.
- The **language switcher itself** only lists languages that exist for that page.

Fixing the footer is next, and cheap — say the word.
