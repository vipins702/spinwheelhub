import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { toolGroups, tools } from '../data/tools'

// Header item with every calculator in one panel. Opens on hover, or with the arrow button from the keyboard.
const CalculatorMenu: React.FC<{ path: string }> = ({ path }) => {
  const [open, setOpen] = useState(false)
  const active = path === '/calculators' || tools.some(t => t.path === path)
  const close = () => setOpen(false)

  return (
    <div className="static" onMouseEnter={() => setOpen(true)} onMouseLeave={close}
      onKeyDown={e => { if (e.key === 'Escape') close() }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) close() }}>
      <div className={`flex items-center rounded-lg text-sm font-medium transition-all duration-300 ${active ? 'bg-purple-50 text-purple-700 ring-1 ring-purple-100' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>
        <Link to="/calculators" onClick={close} className="py-2 pl-3 xl:pl-4">Calculators</Link>
        <button type="button" aria-label="Show all calculators" aria-expanded={open} onClick={() => setOpen(true)} className="py-2.5 pl-1 pr-3">
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full px-4 pt-1">
          <div className="mx-auto grid max-w-6xl grid-cols-5 gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/10">
            {toolGroups.map(group => (
              <div key={group}>
                <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wide text-slate-500">{group}</p>
                <ul>
                  {tools.filter(t => t.group === group).map(t => (
                    <li key={t.path}>
                      <Link to={t.path} onClick={close} aria-current={path === t.path ? 'page' : undefined}
                        className="block rounded-lg px-2 py-1.5 text-sm text-slate-600 hover:bg-purple-50 hover:text-purple-700 aria-[current=page]:bg-purple-50 aria-[current=page]:font-semibold aria-[current=page]:text-purple-700">
                        {t.name.replace(' Calculator', '')}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CalculatorMenu
