import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import SEOHead from '../../components/SEOHead'
import ToolIcon from '../../components/calc/ToolIcon'
import { toolGroups, tools } from '../../data/tools'

const CalculatorsHubPage: React.FC = () => {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = tools.filter(t => `${t.name} ${t.blurb} ${t.group}`.toLowerCase().includes(q))

  return (
    <>
      <SEOHead
        title={`Free Online Calculators: ${tools.length} Easy Tools | SpinWheelHub`}
        description="Free calculators that show their working: percentage, age, loan, square footage, slope, GCF, LCM, molar mass, fantasy football, PC bottleneck and more."
        keywords="online calculators, free calculators, math calculator, loan calculator, percentage calculator"
        schema={{
          '@context': 'https://schema.org', '@type': 'ItemList', name: 'Calculators',
          itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `https://spinwheelhub.org${t.path}` }))
        }}
      />
      <div className="calc-hero px-4 pb-16 pt-12 text-center text-slate-900">
        <h1 className="text-4xl font-bold md:text-5xl">Free online calculators</h1>
        <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">Pick a tool, move the sliders, and see how the answer was made.</p>
        <label className="relative mx-auto mt-7 block max-w-md">
          <span className="sr-only">Search calculators</span>
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search calculators"
            className="w-full rounded-2xl border border-white/15 bg-white py-3.5 pl-12 pr-4 text-lg text-gray-900 outline-none focus:ring-4 focus:ring-violet-400/50" />
        </label>
      </div>
      <div className="min-h-[50vh] bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-6xl space-y-12">
          {shown.length === 0 && <p className="text-center text-lg text-gray-700">Nothing matches "{query}". Try a shorter word.</p>}
          {toolGroups.map(group => {
            const list = shown.filter(t => t.group === group)
            return list.length > 0 && (
              <section key={group}>
                <h2 className="mb-4 text-2xl font-bold text-gray-900">{group}</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map(t => (
                    <Link key={t.path} to={t.path} className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg">
                      <ToolIcon path={t.path} />
                      <span className="min-w-0 flex-1"><span className="block font-bold text-gray-900 group-hover:text-violet-700">{t.name}</span><span className="mt-0.5 block text-sm text-gray-600">{t.blurb}</span></span>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-violet-600" />
                    </Link>
                  ))}
                </div>
              </section>
            )
          })}
          <p className="text-center text-gray-700">Need luck instead of maths? <Link to="/hub" className="font-semibold text-violet-700 hover:underline">See all the spin wheels</Link>.</p>
        </div>
      </div>
    </>
  )
}

export default CalculatorsHubPage
