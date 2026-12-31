# Review of your ChatGPT SEO prompt

**Verdict: the guardrails are good, the priorities are wrong, and it would waste most of its budget.**

It reads like a thorough brief. In practice, given to an agent that cannot see your Search Console,
it optimises the things that are easy to see from a repo and ignores the things that actually decide
whether you get traffic.

---

## What is genuinely good — keep these

- "**Do not migrate to Next.js**", "do not delete pages", "do not change URLs" — correct and rare.
  Most SEO prompts get a full framework rewrite.
- "**Do not make unsupported claims** about randomness, privacy or security" — this is the right
  guardrail for a site whose whole value proposition is fairness.
- "**Actually implement**, do not just generate a report."
- "**Do not claim rankings improved just because code deployed.**" Excellent. Almost nobody writes
  this.
- "Do not add schema merely for SEO decoration."

---

## Problems, in order of how much they cost you

### 1. It never asks the agent to look at the data that answers the question

The prompt says "first inspect the complete repository". But the repo cannot tell you why you have no
traffic. Your Search Console export can — and it took me one read to find that:

- **10 clicks, 842 impressions, average position 54** — you are ranked, just on page 6.
- Your **blog ranks page 1** (position 3.8–7.7) while your **tool pages rank page 6–9** (43–90).
  That single fact rules out "content is too thin" and points at authority.
- **12 consecutive days of exactly zero impressions** (18–28 Nov), plus more zero runs in December.

An agent working from the repo alone will spend its whole budget rewriting title tags. **Any SEO
prompt for this site must start with the GSC numbers, not `index.html`.**

### 2. It hands the agent a fact that is false

Rule 3 says inspect `G-ZKCB7XZZGL` **and `G-LHWG32J7VX`**. I searched the entire repo:

```
G-ZKCB7XZZGL  → index.html (1 occurrence, the only GA4 property)
G-LHWG32J7VX  → does not exist anywhere
```

Only one GA4 ID exists. `G-LHWG32J7VX` is not in this codebase. A prompt that supplies a wrong fact
invites an agent to "find" it anyway and report an imaginary conflict. **Never put unverified
numbers in a prompt** — ask it to inventory them instead.

(The real analytics findings: one GA4 property, plus Vercel Analytics also loaded, which duplicates
pageviews. And the genuine bug — GA4 only recorded the *first* page load because it is an SPA. Fixed.)

### 3. It asks for work that can no longer pay off

Section 2 and section 5 both push "FAQ section" and "correct structured data". Your GSC
**Search appearance** tab is empty and here is why:

- **FAQ rich results were removed from Google Search for every site on 7 May 2026**; the
  documentation was deleted in June 2026.
- **HowTo rich results were deprecated in September 2023.**

So the prompt is asking an agent to invest in `FAQPage` and `HowTo` markup that produces **zero**
SERP effect. It also never mentions the schema that *does* still earn something: `Organization`
(your logo — which was pointing at a 404), `Article`, `BreadcrumbList`, and `aggregateRating`
(you have no ratings anywhere; both competitors surface review signals).

### 4. It misses your biggest lever entirely

The prompt names `wheelofnames.com` as a competitor but never mentions **language**. Wheel of Names'
single largest advantage is **65 localised languages** — that's one tool turned into hundreds of
low-competition landing pages. Your GSC data already shows untapped demand you rank for by accident:
**Indonesia 39 impressions, Brazil 23, Spain 20, India 19 at 21% CTR**.

There is no `hreflang` instruction anywhere in the prompt, and no localisation step. This is the
highest-leverage thing on the list and it is absent.

### 5. It is 3 pages long and lists ~87 pages to audit "individually"

Sections 2–10 contain roughly 60 discrete checks. Long prompts get *partially* executed: the model
does the cheap items (titles, alt text) and quietly skips the expensive ones (competitor gap
analysis, page-by-page intent mapping). Meanwhile "audit every indexable page individually" across 87
URLs guarantees a shallow pass everywhere instead of a deep pass where it matters.

It does say "prioritise pages with existing Search Console impressions" — correct instinct — but
never caps the work, so that instruction loses to the 60 other checks.

**Cap it.** "Fix the top 5 pages by impressions. Ignore the rest this run."

### 6. It demands verification the agent cannot perform

- "Sitemap URLs return HTTP 200" — needs network access to production.
- "Test mobile layouts", "test all major wheel interactions" — needs a browser.
- "Which IDs are actually configured in production" — needs your GA4 account.
- "Lighthouse validation" — needs Chrome.

Left unqualified, an agent either claims success it cannot demonstrate, or burns the turn trying.
Say explicitly: *"if a check needs credentials, a browser or network access you don't have, list it
under 'needs your verification' and move on."*

### 7. "Run build and tests" — there are no tests

`package.json` has `dev`, `build`, `lint`, `preview` and one `prebuild` hook. No test runner. So
"run tests" is unfulfillable, and worse, `npm run build` **does not typecheck** — `tsc` is never
invoked. There are **31 pre-existing TypeScript errors** sitting in the repo right now (unused
imports, mostly). An agent told to "check TypeScript errors" will either panic-fix unrelated files or
ignore them.

Be specific: *"run `npx tsc -p tsconfig.app.json --noEmit` and confirm the error count does not
increase from its current 31."*

### 8. No change-control instruction

Nothing says "one logical change per commit", "do not mass-edit 87 files in one pass", or "stop and
ask if a change is ambiguous". Combined with section 5's "audit every page", the most likely outcome
is an unreviewable 90-file diff you cannot verify.

---

## Look and feel — you asked about this, and the prompt says nothing

The prompt has zero design instruction, yet "good look and feel" affects dwell time, which affects
rankings. Real inconsistencies I found:

**The site has two design languages fighting each other.**

| Layer | Theme |
|---|---|
| `<body>` default (`index.css`) | near-black `#0a0a0f` with near-white text |
| Header / footer (`Layout.tsx`) | near-black "obsidian" + neon gradients |
| Wheel content pages | **light** lavender/pink gradients |
| Hub, Blog, Calculators | **light** grey `bg-gray-50` |
| FAQ block on all 36 wheel pages | **sudden dark slab** (`bg-obsidian-800/50`, `text-gray-300`, `glass-card`) |

So a visitor gets: dark header → light page → dark FAQ slab → dark footer. The `glass-card` +
`text-neon-blue` FAQ band at the bottom of an otherwise light page looks like a completely different
website pasted on. That is your most-read section (the FAQs are the best text on the page) rendered
in the least trustworthy styling.

**Fix:** pick one theme and apply it. For a classroom/giveaway tool I would go **light-first**
(teachers project these onto whiteboards; light is expected there), keep the dark header/footer as
brand chrome, and restyle that FAQ block to match the page it sits on. That is a ~20-line CSS change,
not a redesign.

**Also worth doing:**
- **Trust signals near the fold** — competitors show user counts and "100% free, no sign-up". You have
  neither above the fold. Add your real spin count (you already log to `/api/track`) — real numbers
  are both a trust signal *and* the thing AI engines quote.
- **Screenshots of the actual wheel** as per-page OG images for your top 10 pages, instead of one
  generic logo card.
- The mobile menu (`text-5xl sm:text-8xl` Archivo condensed) is genuinely distinctive — that
  typographic confidence is your best design asset and it appears nowhere else on the site.

---

## Rewritten prompt

Tighter, correctly ordered, and it tells the agent where the answer actually lives. Copy this:

```
You are a senior technical SEO + localisation engineer working on my repo:
github.com/vipins702/spinwheelhub (React 18 + Vite + TypeScript + React Router, prerendered
at build time). Production: https://spinwheelhub.org

FIRST, read these before touching code:
  - SEO-AUDIT.md and LOCALIZATION.md in the repo root (my current diagnosis)
  - public/sitemap.xml, src/seoConfig.ts, src/components/SEOHead.tsx, src/i18n/, src/entry-server.tsx

CONTEXT — the actual problem, from Search Console (3 months):
  - 10 clicks, 842 impressions, avg position 54. Pages are indexed but ranked on page 6.
  - Blog ranks page 1 (pos 3.8-7.7). Tool pages rank page 6-9. So content is not the bottleneck;
    authority and crawl reliability are.
  - There were 12 consecutive days of exactly zero impressions (18-28 Nov) plus more zero runs in Dec.

DO NOT:
  - Migrate frameworks, delete pages, or change existing URLs.
  - Invent statistics, reviews, authors or social profiles. If you need a value you don't have, ask.
  - Touch GA4/Vercel Analytics/monetisation config beyond reporting what you find.
  - Mass-edit many files in one pass. One logical change per commit.
  - Claim rankings or indexing improved. Deployment is not ranking.
  - Re-invest in FAQPage or HowTo markup: Google removed FAQ rich results for all sites in May 2026
    and deprecated HowTo in Sep 2023. Leave existing markup alone; do not add more.

DO, in this order, stopping when the budget is spent:
  1. Anything that could explain zero-impression days. Check prerender completeness, robots.txt,
     canonicals, the 404 path, and whether every sitemap URL has a matching prerendered file.
     Report; do not guess at hosting problems you cannot see.
  2. Fix real defects in the page head: canonical, hreflang, og/twitter, lang attribute, sitemap
     lastmod and alternates. Verify each in the built output, not in source.
  3. Localisation. Add hreflang + locale-prefixed prerendered URLs for the pages I list. Order:
     es, pt-BR, id, hi. Never redirect by IP or Accept-Language. Never translate a page you cannot
     write properly. A page appears in hreflang only once it is really translated.
  4. Deep work on the top 5 pages by impressions only: /team-generator, /secret-santa,
     /wheel/random-letter, /wheel/random-pokemon, /custom-wheel-of-names. Improve search-intent
     coverage and internal linking. Ignore the other 82 pages this run.
  5. Trust and citability: real spin counters, a "is it actually random" page with a public
     verification method, per-page OG images for the top 10 pages.

VERIFY: npm run build must prerender every route. Run
  npx tsc -p tsconfig.app.json --noEmit
and confirm the error count does not rise above its current 31 (all pre-existing).
Check generated HTML in dist/ for the tags you changed.

WITHHOLD: anything needing GA4/GSC access, a real browser, or network access to production.
List those separately as "needs Vipin to verify".

DELIVER: a table of File | Issue | Change | Expected benefit | Verified how.
No prose padding. Mark anything you could not verify as UNVERIFIED.
```

---

## The one-line version

Your prompt is a good *SEO checklist* and a poor *diagnosis brief*. It tells an agent what SEO work
exists, not what is wrong with **this** site. Send the data and the diagnosis with the instructions —
or the agent will confidently polish a site that is already well-built while the real problems (crawl
reliability, authority, one language against sixty-five) go untouched.
