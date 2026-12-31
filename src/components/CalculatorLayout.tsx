import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import SpinningWheel from './SpinningWheel'
import { useElementWidth } from '../utils/useElementWidth'
import type { Calculator } from '../data/calculators'
import { tools } from '../data/tools'
import ToolIcon from './calc/ToolIcon'

const wheelColors = ['#FF3B30', '#34C759', '#007AFF', '#FFD60A', '#FF9500', '#AF52DE', '#FF2D92', '#5AC8FA']

export { SliderField } from './calc/ui'

// A wheel filled from a list the visitor can edit
export const ListWheel: React.FC<{ label: string; initial: string[]; onResult?: (text: string) => void }> = ({ label, initial, onResult }) => {
  const [text, setText] = useState(initial.join('\n'))
  const [boxRef, width] = useElementWidth<HTMLDivElement>(300)
  const options = text.split('\n').map(t => t.trim()).filter(Boolean).slice(0, 40)
    .map((t, i) => ({ id: `${i}`, text: t, color: wheelColors[i % wheelColors.length] }))

  return (
    <div ref={boxRef} className="min-w-0 overflow-hidden">
      <label className="block font-semibold text-gray-900 mb-1">
        {label}
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          rows={4}
          className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-normal text-gray-900 bg-white"
        />
      </label>
      {options.length >= 2 ? (
        <div className="flex justify-center">
          <SpinningWheel
            options={options}
            size={Math.max(260, Math.min(420, width - 8))}
            onSpinComplete={result => onResult?.(result.text)}
          />
        </div>
      ) : (
        <p className="text-sm text-gray-500">Add at least two lines to spin.</p>
      )}
    </div>
  )
}

const CalculatorLayout: React.FC<{ page: Calculator; children: React.ReactNode }> = ({ page, children }) => {
  const url = `https://spinwheelhub.org${page.path}`
  const group = tools.find(t => t.path === page.path)?.group
  const others = tools.filter(t => t.path !== page.path)
  const related = [...others.filter(t => t.group === group), ...others.filter(t => t.group !== group)].slice(0, 6)
  const toc: { id: string; text: string }[] = []
  const content = page.content.replace(/<h2>(.*?)<\/h2>/g, (_, text) => {
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    toc.push({ id, text })
    return `<h2 id="${id}">${text}</h2>`
  })

  return (
    <>
      <SEOHead
        title={page.seoTitle}
        description={page.description}
        keywords={page.keywords}
        image={page.image}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: page.name,
            description: page.description,
            url,
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: page.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Calculators', item: 'https://spinwheelhub.org/calculators' },
              { '@type': 'ListItem', position: 2, name: page.name, item: url }
            ]
          }
        ]}
      />

      <div className="calc-hero px-4 pb-28 pt-8 text-slate-900 md:pt-10">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm font-medium text-slate-500">
            <Link to="/calculators" className="hover:text-purple-700">Calculators</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">{page.name}</span>
          </nav>
          <div className="flex items-start gap-4">
            <span className="hidden sm:block"><ToolIcon path={page.path} /></span>
            <div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{page.h1}</h1>
              <p className="mt-2 max-w-2xl text-slate-600 md:text-lg">{page.intro}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="min-h-screen bg-gray-50 px-4 pb-14 pt-px text-gray-900">
        <div className="mx-auto max-w-5xl">
          <div className="-mt-20">{children}</div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px]">
            <article className="min-w-0 rounded-2xl border border-gray-200 bg-white p-6 md:p-10">
              <img src={page.image} alt={page.imageAlt} width={1200} height={800} className="mb-8 h-56 w-full rounded-xl object-cover md:h-80" />
              <details className="mb-6 rounded-xl border border-violet-100 bg-violet-50 p-4 lg:hidden">
                <summary className="cursor-pointer font-bold text-gray-900">On this page</summary>
                <ul className="mt-2 space-y-1.5">
                  {toc.map(h => <li key={h.id}><a href={`#${h.id}`} className="text-violet-700 hover:underline">{h.text}</a></li>)}
                </ul>
              </details>
              <div className="post-body" dangerouslySetInnerHTML={{ __html: content }} />
              <section className="mt-10">
                <h2 id="common-questions" className="mb-4 scroll-mt-24 text-2xl font-bold text-gray-900">Common questions</h2>
                <div className="divide-y divide-gray-200 border-y border-gray-200">
                  {page.faqs.map(f => (
                    <div key={f.q} className="py-4">
                      <h3 className="font-semibold text-gray-900">{f.q}</h3>
                      <p className="mt-1 text-gray-700">{f.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            </article>

            <aside className="hidden lg:block">
              <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
                <p className="mb-3 font-bold text-gray-900">On this page</p>
                <ul className="space-y-1 border-l-2 border-violet-100">
                  {[...toc, { id: 'common-questions', text: 'Common questions' }].map(h => (
                    <li key={h.id}><a href={`#${h.id}`} className="-ml-0.5 block border-l-2 border-transparent py-1 pl-4 text-sm text-gray-600 hover:border-violet-600 hover:text-violet-700">{h.text}</a></li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>

          <section className="mt-12">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-bold text-gray-900">More calculators</h2>
              <Link to="/calculators" className="whitespace-nowrap font-semibold text-violet-700 hover:underline">See all {tools.length}</Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map(t => (
                <Link key={t.path} to={t.path} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-violet-300 hover:shadow-md">
                  <ToolIcon path={t.path} />
                  <span><span className="block font-bold text-gray-900">{t.name}</span><span className="block text-sm text-gray-600">{t.blurb}</span></span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default CalculatorLayout
