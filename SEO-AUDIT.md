# SpinWheelHub — Traffic Audit & Competitor Gap Analysis

**Site:** https://spinwheelhub.org
**Data source:** Google Search Console export (`spinwheelhub.org-Performance-on-Search-2026-12-31`)
**Period:** 2026-10-30 → 2026-12-28 (last 3 months, Web search)
**Audited:** repo at `arena/049ad84f-spinwheelhub`, plus live pages fetched 2026-12-30

---

## 1. What your own numbers actually say

| Metric | Value |
|---|---|
| Clicks (3 months) | **10** |
| Impressions (3 months) | **842** |
| CTR | **1.2%** |
| Average position | **~54 (page 6)** |
| Pages with any impression | 46 of 87 in sitemap |

Split by device — this is the most revealing line in the whole export:

| Device | Impressions | Clicks | CTR | Avg position |
|---|---|---|---|---|
| Desktop | 723 | 4 | **0.55%** | **57.3** |
| Mobile | 107 | 5 | 4.67% | **28.7** |
| Tablet | 12 | 1 | 8.33% | 53.5 |

**You are not invisible. You are ranked on page 6.** 842 impressions means Google is showing your
pages to real people every day. They just see you at position 54, where nobody scrolls.

That reframes the whole question. This is *not* a "the pages are missing sections" problem — it's a
**ranking-authority problem** with a couple of real technical bugs on top.

### The blob of zeros is the first thing to check

Look at the daily chart. These are whole-site zero-impression days:

```
2026-11-18 → 2026-11-28   12 consecutive days, zero impressions, zero clicks
2026-12-18, 12-19          zero
2026-12-21                 zero
2026-12-24, 12-25, 12-26   zero
```

A site that logs 30–90 impressions a day does not organically fall to *exactly zero* for 12 days
and then return. That is Google **failing to fetch or choosing not to serve** the site. Content
cannot cause this. Before anything else, open Search Console and check:

- **Indexing → Pages** — how many are "Discovered – currently not indexed" / "Crawled – currently not indexed"? If most of your 87 URLs sit there, that is your traffic cap.
- **Settings → Crawl stats** — are there error spikes around 17 Nov and 17 Dec? Look at the average response time.
- **Page experience / Core Web Vitals → Mobile** — a failing LCP on mobile suppresses ranking site-wide.
- Your **hosting logs** for Googlebot 5xx / timeouts on those dates.

Three separate all-zero runs in 6 weeks points at hosting or deploy instability, not at Google
changing its mind about your content.

### Your best-converting signal is buried

Sort the page report by **position**, not impressions:

| Page | Impr. | Position |
|---|---|---|
| `/blog` | 6 | **3.8** |
| `/blog/secret-santa-gift-ideas` | 3 | **6.3** |
| `/blog/white-elephant-gift-exchange-rules` | 3 | **7.7** |
| `/calculators` | 1 | **2.0** |
| `/terms` | 5 | **8.2** |
| `/hub` | 9 | **12.9** |
| `/wheel/what-for-dinner` | 11 | **20.6** |
| `/wheel/pictionary-words` | 34 | **22.3** |

Your **article and hub content ranks page 1**. Your **tool pages rank page 6–9**. That is the
signature of a site Google considers *credible on prose but not yet trusted on competitive head
terms*. Content quality is not your bottleneck. Authority is.

Now the head terms:

| Page | Impr. | Clicks | Position | Note |
|---|---|---|---|---|
| `/team-generator` | **268** | **0** | 53.9 | biggest single opportunity on the site |
| `/secret-santa` | 127 | 1 | 53.8 | |
| `/wheel/random-letter` | 89 | 0 | 54.7 | |
| `/wheel/random-pokemon` | 79 | 0 | 66.0 | |
| `/custom-wheel-of-names` | 58 | 0 | 43.0 | |
| `/wheel/yes-no` | 47 | 0 | 53.4 | |
| `/giveaway` | 38 | 0 | 61.8 | |
| **`/wheel-of-names`** | **3** | **0** | **10.7** | your flagship keyword — 3 impressions |

`/wheel-of-names` at 3 impressions is a real bug, not a ranking problem. See §5.1 — the page's
title tag did not contain the phrase "wheel of names" *at all*.

The queries confirm it. Out of 60 top queries, the only ones with a clickable position are
`dinner spinner wheel` (pos 3), `pictionary spin the wheel` (pos 9.5), `group spin` (pos 26),
`spin wheel team` (pos 25.7). Everything with real volume — `team generator`, `secret santa
generator`, `random team generator`, `spin the wheel`, `random name picker` — sits at 50–93.

---

## 2. Verdict

You do not have a "missing section" problem. `team-generator` has 268 impressions, 9 H2 sections,
a Fisher–Yates explanation, 9 FAQs and internal links. It is a *better* page than what most
ranking competitors have. It sits at position 54 because **wheelofnames.com, pickerwheel.com,
wheelrandom.com and commentpicker.com own those SERPs with years of links and brand searches**,
and you have almost none.

Three things are actually limiting you, in order:

1. **Crawl reliability** — 15+ zero-impression days including a 12-day outage. Fix or confirm first.
2. **Domain authority / links** — position 54 site-wide with 87 pages and no link-earning surface.
3. **Topical dilution** — the site is two unrelated businesses bolted together (36 wheels + 25
   calculators). See §4.

Everything else in this document is a multiplier on those three. None of it works without them.

---

## 3. Competitor comparison — what they have that you don't

Fetched live 2026-12-30.

### 3.1 Feature / section gaps

| Capability | Wheel of Names | Picker Wheel | **SpinWheelHub** |
|---|---|---|---|
| **Weighted slices** (some outcomes likelier) | ✅ | ✅ | ❌ |
| **Images on slices** (own upload or Unsplash search) | ✅ millions | ✅ | ❌ |
| **Import from Google Sheets** | ✅ | CSV only | ❌ |
| **Save to cloud + short share link** | ✅ | ✅ | ⚠️ `/w/:id` only, no account |
| **Multi-wheel management** (several wheels at once) | ✅ | ✅ | ❌ |
| **Elimination + accumulation modes** | – | ✅ two modes | ⚠️ "exclude after spin" only |
| **Fullscreen / OBS & Streamlabs panel** | ✅ dedicated panel | ✅ | ⚠️ partial |
| **"Prove it's random" — 10,000-spin audit page** | ✅ | – | ❌ |
| **Audio library** (150+ licensed tracks) | ✅ | – | ⚠️ basic spin sound |
| **Custom centre logo / wheel background** | ✅ | ✅ | ❌ |
| **Localisation** | ✅ **65 languages** | ❌ | ❌ English only |
| **Dedicated help centre / FAQ hub** | ✅ | ✅ | ⚠️ inline FAQs only |
| **User reviews & tutorial videos page** | ✅ | – | ❌ |
| **Changelog / version history** | ✅ v456 | – | ❌ |
| **Public usage counters** ("X million spins") | ✅ | – | ❌ |
| **Tool index with per-tool pages** | – | ✅ `/tools/` | ✅ `/hub` |

The pattern: **they are platforms, you are a set of pages.** Every one of those features is a
reason for a visitor to stay, return, link to you, or mention you — which is how they got to
position 1–5.

### 3.2 The single biggest structural gap: languages

Wheel of Names is available in **65 languages** with localised URLs and hreflang. That turns one
tool into hundreds of indexable, low-competition landing pages ("roue de noms", "glücksrad",
"ruleta de nombres"). You have 87 English pages competing against ~110,000,000+ pages in the same
language for the same terms.

You do not need 65. **Even 5 (Spanish, Portuguese, Hindi, Indonesian, German) would give you more
realistic ranking opportunity than any on-page change on your 36 English wheel pages**, because
non-English competition in this niche is far weaker. Note your GSC geography already shows the
demand: Indonesia 39 impressions, Brazil 23, Spain 20, Malaysia 15, Philippines 11 — you rank there
with English pages and no targeting at all.

---

## 4. The dilution problem

87 URLs in the sitemap break down as:

- 36 wheel pages — `/wheel/*`
- 25 calculators — `/percentage-calculator`, `/loan-calculator`, `/molar-mass-calculator`, `/crcl-calculator`, `/cultist-circle-calculator` (Tarkov!), `/nether-portal-calculator` (Minecraft), `/bottleneck-calculator`…
- 12 blog posts
- ~14 hub/brand pages

A "spin the wheel" site also selling a **creatinine clearance calculator** and an **Escape from
Tarkov sacrifice calculator** gives Google no coherent topical identity. Your `/calculators` page
has 1 impression in 3 months — the calculator cluster is doing essentially nothing for you while
consuming crawl budget and diluting the site's topical signals.

**Recommendation:** pick one. If wheels are the business (they are — every page with meaningful
impressions is a wheel), move the calculator cluster to its own subdomain or separate site, or at
minimum de-prioritise it: drop calculators from the sitemap, unlink them from the main nav, and
put your internal linking budget entirely behind wheels. You will rank faster with 40 focused
pages than 87 split ones.

---

## 5. Technical SEO defects found in the code

These are concrete, verifiable bugs — not opinions. I fixed five of them (marked ✅ FIXED).

### 5.1 `/wheel-of-names` did not target its own keyword ✅ FIXED

The flagship URL `/wheel-of-names` had:

```
title: "Random Name Picker Wheel: Pick a Name from a List"
h1:    "Random Name Picker"
keywords: "random name picker, random name selector, ..."
```

The literal phrase **"wheel of names" appeared nowhere in the title, H1 or keywords**. That is why
the page logs 3 impressions while `/wheel/random-letter` — a far less valuable page — logs 89. The
URL was working against its own content.

Changed to title `Wheel of Names — Free Random Name Picker | SpinWheelHub`, H1 `Wheel of Names`,
and "wheel of names" added as the lead keyword. Keep both phrases; don't drop "random name picker".

### 5.2 Every page shared one hotlinked stock photo as its social image ✅ FIXED

All 87 pages, plus `seoConfig.defaultImage`, pointed at:

```
https://images.pexels.com/photos/1111597/pexels-photo-1111597.jpeg?...&w=1200&h=630
```

A generic Pexels stock photo, hotlinked from someone else's CDN, identical on every page. Effects:
zero brand recognition in social/WhatsApp/Discord shares (which is *the* distribution channel for a
wheel tool), no image differentiation in Google, and a dependency on a third party that can 403 you
at any time.

Fixed: generated a real branded 1280×720 card at `public/og-image.png` and pointed all pages at it.
**Next step:** give at least your 10 highest-impression pages their own card — a screenshot of that
specific wheel (Team Generator, Secret Santa, Yes/No, Random Letter, Pokemon…) beats a generic logo.

### 5.3 Organization schema referenced a logo that does not exist ✅ FIXED

`seoConfig.organizationSchema.logo` was `https://spinwheelhub.org/logo.png` — a 404. `public/` only
contained `wheel-icon.svg`. Google's `Organization` logo feeds brand understanding and the knowledge
panel. It was pointed at nothing.

Fixed: added a real square `public/logo.png` (1024×1024, satisfies the 112×112 minimum).

### 5.4 36 wheel pages had no `BreadcrumbList` ✅ FIXED

`CalculatorLayout.tsx`, `BlogPostPage.tsx` and `SecretSantaQuestionnairePage.tsx` emit
`BreadcrumbList`. `WheelPage.tsx` — which renders 36 of your 87 URLs — did not. So your single
largest page template gave Google no explicit hierarchy signal (Home › All Wheels › *this wheel*).

Fixed: added a `BreadcrumbList` node to the `WheelPage` schema array.

### 5.5 Sitemap had no `<lastmod>` ✅ FIXED

87 URLs, zero `lastmod`, while still carrying `changefreq` and `priority` — which Google has
explicitly ignored for years. `lastmod` is the one field it actually uses to decide recrawl
priority, and it was the only one missing. That matters a lot when you already have 15 days of zero
crawl activity.

Fixed: `scripts/generate-sitemap.js` now emits `lastmod` from the git commit date (falling back to
build time if `.git` is unavailable) — honest freshness rather than stamping every URL "changed
today" on every deploy, which Google learns to discount.

### 5.6 `Organization.sameAs` is empty — and no social presence

```js
"sameAs": []
```

No verified social profiles, no external entity footprint. Competitors have Wikipedia-grade brand
signals. **I did not invent URLs for this** — add your real ones (X, Facebook, Pinterest, YouTube,
Reddit, Product Hunt, GitHub). Pinterest is especially worth real effort for a wheel site.

### 5.7 Blog `Article` authors are unlinked entities

```js
"author": { "@type": "Person", "name": post.author }
```

No `url`, no `sameAs`, no author page. Every post is bylined "Vipin S." with no page to land on.
For E-E-A-T you want `/author/vipin-s` with real credentials, linked from `Article.author.url` and
from every byline. You already say "10+ years of experience" on wheel pages — put that behind a URL.

### 5.8 Mixed dark/light theme across templates

`src/index.css` sets `body { @apply bg-obsidian-900 min-h-screen text-gray-100 }` — a near-black
body with near-white default text. Then `WheelPage` paints a light lavender gradient over it, and
the FAQ band at the bottom reverts to `bg-obsidian-800/50` + `text-gray-300` + `glass-card`. The
result is a light page with a sudden dark slab at the bottom. Not an SEO bug, but it's a
quality/consistency signal and it makes the FAQ — your most useful text — look like a different
website. Worth unifying.

---

## 6. What "GEO" actually needs (AI search visibility)

GEO = being cited by ChatGPT, Perplexity, Copilot and Google AI Overviews. Different rules from SEO.

**You are already ahead of most competitors here:** `public/llms.txt` exists and is genuinely good
— a clean, structured, one-line-per-tool file. Wheel of Names and Picker Wheel don't have one. Keep
it and keep it in sync when you add wheels.

What you're missing:

1. **Nothing quotable.** AI engines cite specific, attributable facts. Competitors ship numbers:
   Wheel of Names has live "Activity in 2026: N wheel spins / N hours of spinning" counters and a
   10,000-spin randomness audit. You have none. Add a visible spin counter (you already have
   `/api/track` and `VisitTracker`) and a "does it work / is it random" audit page. Numbers get
   cited; adjectives don't.
2. **No extractable definitions.** Add a short, self-contained, quotable answer under each H2 —
   2–3 sentences that stand alone without context. Your team-generator page explains Fisher–Yates
   well but buries it mid-paragraph.
3. **No comparison / alternative content.** "Wheel of Names alternative", "Picker Wheel vs",
   "best free spin wheel 2026", "wheel spinner without ads". These are the queries AI engines
   answer, and they are far easier to rank for than the head terms. You have zero such pages.
4. **No author or organisation entity to attach trust to.** Ties back to §5.6 and §5.7.
5. **Structured data is not the GEO lever.** Google's own AI guidance states structured data isn't
   required for generative AI search. Don't invest here expecting an AI win.

---

## 7. Rich results: an important correction

Your GSC **Search appearance** tab is completely empty — not one impression carried any search
appearance. That is fully explained, and it means the schema work on wheel pages is currently
earning **nothing**:

- **FAQ rich results were fully removed from Google Search on 7 May 2026** — for every site,
  including the government and health sites that kept them after August 2023. The FAQ
  documentation was deleted from Search Central in June 2026.
- **HowTo rich results were deprecated in September 2023** and have not been shown on desktop or
  mobile since.

So the `HowTo` + `FAQPage` schema on your 36 wheel pages (and the recent commit *"Fix broken FAQ
structured data on wheel pages"*) produces no SERP benefit. It does no harm — Google says unused
structured data is inert — but it is not a traffic lever, and no amount of fixing it will bring
back a rich result.

What **does** still earn something: `Organization` (logo, name — hence §5.3), `Article` (blog
headline + large image), `BreadcrumbList` (desktop only since Jan 2025 — hence §5.4), and
`SoftwareApplication` / `WebApplication` with `aggregateRating`. **You have no ratings on any page.**
Wheel of Names and Picker Wheel both surface review signals. A genuine, verifiable rating widget on
your tool pages is worth more than all the FAQ markup combined.

**Keep the FAQ sections as human-readable content** — they help users and AI comprehension. Just
don't expect a rich result from the markup.

---

## 8. Priority action plan

### Now — this week (diagnosis, not content)
1. **Explain the zero-impression days.** Indexing report + crawl stats + host logs. Nothing else matters if Google can't reliably fetch you. A 12-day blackout is either an outage or an indexing loss, and both are emergencies.
2. **Submit the sitemap again** now that it has `lastmod`.
3. **Request indexing** for `/wheel-of-names`, `/team-generator`, `/secret-santa`, `/custom-wheel-of-names` in URL Inspection, so the title and breadcrumb fixes get picked up.
4. **Add real `sameAs` URLs** and create an `/author/vipin-s` page.

### Weeks 2–4 — authority and focus
5. **Resolve the calculator dilution.** Subdomain them or drop them from the sitemap and nav. Concentrate all internal links on wheels.
6. **Land 10–15 real links.** Not directories. A wheel site is naturally linkable — teachers' resource lists, "free classroom tools" roundups, Reddit r/teachers and r/boardgames genuinely, Product Hunt launch, a free embeddable widget page (`/embed/:category` already exists — promote it as a link magnet, embeds *are* backlinks), a genuinely useful "classroom randomisation" guide pitched to education bloggers.
7. **Push the pages already on page 1.** `/blog` (3.8), `/blog/secret-santa-gift-ideas` (6.3), `/hub` (12.9), `/wheel/what-for-dinner` (20.6) are one small push from page 1. Expand those first — it's the cheapest traffic you will ever get.
8. **Per-page OG images** for your top 10 pages.

### Months 2–3 — the things competitors have
9. **Localise into 5 languages.** Biggest single indexable-page multiplier available to you, and weakest competition.
10. **Ship the missing features that earn links and repeat visits:** weighted slices, image upload, Google Sheets import, fullscreen/OBS panel, "prove it's random" audit page with a public spin counter.
11. **Write the comparison cluster:** "Wheel of Names alternatives", "are spin wheels actually random", "how to run a fair giveaway", "spin wheel for classrooms". These rank in weeks, not years.
12. **Kill the HowTo/FAQ schema expectations**; add `aggregateRating` where you can back it with real reviews.

---

## 9. Files changed in this audit

| File | Change |
|---|---|
| `src/pages/NamePickerPage.tsx` | `/wheel-of-names` now targets "wheel of names" in title, H1 and keywords (§5.1) |
| `src/seoConfig.ts` | `defaultImage` → `/og-image.png`; logo comment (§5.2, §5.3) |
| `src/pages/WheelPage.tsx` | Added `BreadcrumbList`; og:image → `/og-image.png` (§5.2, §5.4) |
| `src/pages/CustomWheelOfNames.tsx` | og:image → `/og-image.png` (§5.2) |
| `src/pages/BabyNameGeneratorWheel.tsx` | og:image → `/og-image.png` (§5.2) |
| `scripts/generate-sitemap.js` | Emit `lastmod` from commit date (§5.5) |
| `public/logo.png` | **New** — real 1024×1024 logo, replaces the 404 (§5.3) |
| `public/og-image.png` | **New** — branded 1280×720 social card (§5.2) |
| `public/sitemap.xml` | Regenerated with `lastmod` on all 87 URLs |

Verified with a full `npm run build`: 87 pages prerendered, `/wheel-of-names` renders the new
title/H1/description, `/wheel/*` renders the breadcrumb, sitemap has 87 `lastmod` entries.

---

## 10. Round 2 — localisation, analytics and verification

See **`LOCALIZATION.md`** for the language strategy and **`PROMPT-REVIEW.md`** for the brief review.

### Fixed this round

| File | Change |
|---|---|
| `src/i18n/config.ts` | **New** — locale registry (en, es) with `htmlLang`, `ogLocale`, `hreflang` |
| `src/i18n/paths.ts` | **New** — `hreflang` alternates, locale prefix parsing, `x-default` |
| `src/i18n/translations.json` | **New** — which pages exist in which language (shared with the sitemap script) |
| `src/i18n/labels.ts` | **New** — English copy for shared tool chrome + label interfaces |
| `src/i18n/content/namePickerEs.ts` | **New** — full Spanish `/es/wheel-of-names` |
| `src/i18n/useLocale.ts` | **New** — derives locale from the URL, identical in prerender and browser |
| `src/components/LanguagePicker.tsx` | **New** — language switcher + non-redirecting suggestion banner |
| `src/components/RouteAnalytics.tsx` | **New** — sends a GA4 `page_view` on every SPA route change |
| `src/components/SEOHead.tsx` | `hreflang` alternates, `og:locale` + alternates, `<html lang>` |
| `src/entry-server.tsx` | Prerenders translated routes; emits `<html>` attributes; lowercases `hreflang` |
| `scripts/prerender.js` | Writes each page's `<html lang>` |
| `scripts/generate-sitemap.js` | `xhtml:link` alternates + `x-default` for translated pages |
| `index.html` | GA4 `send_page_view: false` so the SPA tracker owns pageviews (no double counting) |
| `src/components/Layout.tsx` | Language switcher, suggestion banner, localised nav labels |
| `src/components/SpinningWheel.tsx` | Optional `labels` prop (27 strings); options keep English values so sound selection still works |
| `src/components/NameListInput.tsx`, `PageGuide.tsx`, `src/pages/NamePickerPage.tsx` | Optional label props, English defaults unchanged |
| `src/App.tsx` | `/es/wheel-of-names` route |

### Verified

- `npm run build` → **88 pages prerendered** (87 English + 1 Spanish), 404.html intact.
- `/es/wheel-of-names`: `<html lang="es">`, self-canonical, `hreflang` en/es/x-default, `og:locale es_ES`, Spanish content **and** Spanish tool chrome.
- `/wheel-of-names`: reciprocal `hreflang`, unchanged English content.
- `/team-generator`: **zero** hreflang tags (correct — no translation exists).
- Sitemap: 88 `<loc>`, 6 `xhtml:link` alternates including `x-default`.
- `npx tsc -p tsconfig.app.json --noEmit` → **31 errors, byte-identical to the pre-change baseline.** No new type errors. (Those 31 are pre-existing unused-import warnings; `npm run build` does not typecheck.)

### Still needs your verification (I cannot do these from the repo)

1. **The zero-impression days.** GSC → Indexing → Pages, Settings → Crawl stats, host logs. This is still the highest-priority open item.
2. **GA4 double counting.** Vercel Analytics is *also* loaded in `main.tsx` alongside GA4. Two pageview sources. Decide which one you trust and disable the other in the Vercel dashboard or remove the component.
3. **`sameAs`** — add your real social profile URLs; I did not invent any.
4. **Spanish content sign-off.** I wrote the translation; a native speaker should read it before it becomes your Spanish landing page.

---

## 11. Round 3 — `/team-generator` rebuilt, theme unified, internal links

The page with the most untapped demand (268 impressions, 0 clicks, position 53.9) got the deep
treatment instead of a shallow pass across all 87 URLs.

| File | Change |
|---|---|
| `src/data/teamGeneratorContent.ts` | **New** — 1,467 words of body copy in 8 sections + 11 FAQs (1,944 words total) |
| `src/components/RichText.tsx` | **New** — shared `[link](/path)` + `**bold**` renderer for page copy |
| `src/components/DealDiagram.tsx` | **New** — HTML/CSS diagram of the round-robin deal |
| `src/components/RelatedTools.tsx` | **New** — contextual internal-link block; exports `POPULAR_TOOLS` and `TEAM_RELATED` |
| `src/pages/TeamGeneratorPage.tsx` | New copy, diagram, team-size table, BreadcrumbList, per-page OG image |
| `src/pages/WheelPage.tsx` | FAQ slab restyled to light (36 pages); `RelatedTools` added |
| `public/og-team-generator.png` | **New** — per-page social card |

### Content

The old body copy was ~450 words of generic description. The new copy answers what people actually
arrive with, and takes a position where that is more useful than hedging:

- **How the split works** — Fisher–Yates, round-robin dealing, and why sorting first then chunking
  gives you all the A-to-F surnames on one team.
- **How many teams** — 3–5 for discussion, 2–3 for practical work, 4 for icebreakers, sport-specific
  for sport. Plus a reference table.
- **What random cannot do** — skilled sides, seeding, and why you should decide the reroll rule
  *before* the first draw.

That last section is the differentiator. Every competitor claims the draw is perfectly fair; none of
them tells you that fairness of *count* is not fairness of *ability*, or that rerolling in front of
people reads as cheating.

### Internal linking

Every one of the 36 wheel pages now links to the six pages that carry the site — `/wheel-of-names`,
`/team-generator`, `/class-spinner`, `/custom-wheel-of-names`, `/secret-santa`, `/giveaway` — with a
one-line explanation of what each is for. Verified on `/wheel/yes-no`: all six present.

Contextual in-copy links were added too (`/class-spinner` from the classroom section, etc.) rather
than a keyword wall at the bottom.

### Theme

The FAQ block at the bottom of all 36 wheel pages was `bg-obsidian-800/50` + `glass-card` +
`text-neon-blue` — a dark slab interrupting a light page, on the most useful text on those pages.
Now light, matching the page. Header and footer stay dark as brand chrome.

### Verified

- `npm run build` → **88 pages prerendered**, 404 intact.
- `/team-generator`: 10 `<h2>`, 2,524 visible words, `og:image` = per-page card, schema now emits
  `WebApplication` + `BreadcrumbList` + `FAQPage`.
- `/wheel/yes-no`: zero `glass-card` / `text-neon-blue` / `bg-obsidian-800` left; six new internal
  links present.
- `npx tsc --noEmit` → **31 errors, unchanged from baseline**.

### Still open

1. The zero-impression days — still the top item, and still needs your GSC access.
2. The diagram could not be rasterised in this environment (no cairo/rsvg), so it was built in
   HTML/CSS rather than SVG specifically so it cannot overflow. Worth a look on a phone.
3. Other 34 wheel pages still have their original short copy. The new `teamGeneratorContent` +
   `RichText` + `RelatedTools` pattern is the template for fixing them.

---

## 12. Light theme conversion (sitewide)

The site was dark ("obsidian" background, neon-blue/purple accents) from the header, footer, legal pages, 404, the calculator hero band and the calculator dropdown all the way down. That dark chrome sat *around* pages that were already light — the wheel hero blocks, the `.post-body` articles and every calculator body all used white cards — which is why the site read as two different products stitched together.

This pass moves the whole surface to one light system and keeps the saturated brand gradients only where they carry meaning.

### 12.1 Design tokens (`src/index.css`)

| Token | Before | After |
| --- | --- | --- |
| Page background | `#0a0a0f` + purple/blue radials | `#fcfbff` + two very soft brand radials (violet 10 %, blue 9 %) |
| Body text | `gray-100` | `slate-800`; headings `slate-900` |
| `.glass-card` | dark glass, white hairline border | `bg-white/80`, `border-slate-200/90`, backdrop blur, violet-tinted shadow |
| `.gradient-text` | neon blue → purple on black | `purple-700 → fuchsia-600 → blue-700` (passes AA on white) |
| `.btn-primary` | flat neon fill | `#9333ea → #7c3aed → #4f46e5`, 1px lift + violet glow on hover |
| `.btn-secondary` | translucent white on black | white card with `slate-200` border and `slate-700` label |
| `.calc-hero` | `#0a0a0f` with neon glow | `#f6f4ff`, violet/blue radial wash, 32px hairline grid, `#ede9fe` bottom rule |
| `.calc-result` | `#14121f` radial | white → `#faf8ff` gradient, `#ede9fe` border, violet shadow |
| `.wheel-text` | white on dark | **unchanged** — the wheel face keeps saturated segments, so white segment labels are still correct |
| `.text-neon` | glow utility | removed (meaningless on white) |

`::selection` and a global `:focus-visible` ring (`#9333ea`, 2px offset) were added while the base layer was open — the focus ring is visible on every interactive control for the first time.

### 12.2 Chrome

- **Header** — was `bg-obsidian-900/80` with a neon-blue/purple round icon and `text-gray-400` nav. Now `bg-white/85 backdrop-blur-xl`, a 2px `purple → fuchsia → blue` hairline across the very top, a squared gradient tile logo, and an active nav state of `bg-purple-50 text-purple-700` with a violet ring.
- **Mobile overlay** — was `#06140e` near-black with a gold hover. Now white with a `slate-900`/`purple-600` condensed headline treatment, keeping the oversized type.
- **Footer** — was `bg-obsidian-950`, `gradient-text` logo, `text-gray-400` links, neon hovers. Now white on `slate-200`, solid ink logo, `slate-600` links with `purple-700` hover, and the 15 "Popular Wheels" links retitled to uppercase micro-headings.
- **CalculatorMenu** — dropdown panel `bg-obsidian-900 border-white/10` → white panel on `slate-200` with a soft shadow; group labels became uppercase micro-caps; current-route items get a `purple-50` pill.
- **LanguagePicker** — switcher `text-neon-blue bg-white/10` → `purple-50` pill; inactive items `slate-600`.

### 12.3 Pages

- **`/privacy`, `/terms`** — `text-gray-300` bodies on a dark field → `slate-600` on `bg-white` cards with `slate-200` borders; `text-neon-blue` mail link → `purple-700`.
- **404** — the `min-h-screen bg-gray-900` shell was the single darkest full-page surface on the site. Now `#fcfbff`; the "Popular Wheels" tiles moved from `bg-white/5` glass to white cards that lift on hover; the primary button keeps the brand gradient.
- **25 calculator pages (`CalculatorLayout`)** — the hero band carried `text-white` plus `text-gray-300`/`gray-400` on an obsidian field. Flipped to `slate-900`/`slate-600`/`slate-500`, and `ToolIcon` dropped its `dark` prop so the icon sits in a `violet-100` chip instead of `white/10`.
- **`/calculators` hub** — same hero flip.
- **`calc/ui.tsx` result card** — `text-white` on the dark result card, `text-violet-200` label, `divide-white/10` rules and `text-gray-300` rows were all re-tuned to slate; the label became an uppercase micro-cap and errors moved to `amber-700`.
- **`EverydayTools` keypad** — the `bg-black/40` display and `white/5`–`white/20` keys flipped to a white/violet display and a light keypad (digits as white keys, operators `violet-100`, `=` as the single `violet-600` accent).
- **`MathTools` line graph** — `bg-black/30` with white gridlines → `slate-50` with `slate-900` gridlines and darker stroke colours.
- **Wheel widgets** — the fullscreen/settings toolbar buttons were `bg-gray-600`, now light secondary buttons; the 50 %-black dialog scrims became `slate-900/60 + backdrop-blur`; the team-pick overlay became a lighter scrim so its white result card stays legible.
- **`/secret-santa`** — *unchanged by design.* Its gift-opening stage is a purpose-built dark "theatre" with its own `santa.css` system (`.kr-*`), and it already ships a `.kr-light` variant for its articles. Everything around it is now light. Converting the stage itself is a separate job — say the word.

### 12.4 The wheel itself

The wheel was a flat coloured pie with a 2px `#2a1f0a` border, a blue-violet hub and a yellow/orange pointer. On a light page that read as a chart rather than a physical object. Changes, all in `SpinningWheel.tsx`:

- **Brass rim** — a `conic-gradient` band (ivory → gold → bronze → ivory) scaled 1.038 behind the face, with a warm directional shadow. The wheel now has a metal edge that separates it from the page.
- **Face** — 3px white ring instead of the dark hairline, warm `rgba(69,26,3,.30)` depth shadow.
- **Hub** — the blue medallion became brushed brass (`#fff8dc → #f2cb63 → #cf9d24 → #8a5f16`) with inset highlight and shade, and the ✨ glyph is now dark ink so it reads on gold.
- **Pointer** — solid `#a9761b → #f2cb63 → #fff8dc` gold gradient with a tighter warm shadow, so it still reads at the top of a saturated face.
- **Spin button** — `purple → pink → red` is a discount-store gradient; it is now `purple-600 → fuchsia-600 → indigo-600` with a violet glow instead of a pink one.

### 12.5 What did not change

Routes, titles, descriptions, canonicals, hreflang, JSON-LD, the 88-URL sitemap, GA4/AdSense, prerendering and all copy are untouched. This was a presentation-layer change only: `88 pages prerendered`, `sitemap 88 <loc>`, `tsc` still the same 31 pre-existing errors in untouched files. The sweep: `grep -r "obsidian\|text-neon\|bg-neon" src/` now returns nothing.
