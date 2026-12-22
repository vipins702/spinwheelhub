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
      <div className={`flex items-center rounded-lg text-sm font-medium transition-all duration-300 ${active ? 'bg-white/10 text-neon-blue border border-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
        <Link to="/calculators" onClick={close} className="py-2 pl-3 xl:pl-4">Calculators</Link>
        <button type="button" aria-label="Show all calculators" aria-expanded={open} onClick={() => setOpen(true)} className="py-2.5 pl-1 pr-3">
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full px-4 pt-1">
          <div className="mx-auto grid max-w-6xl grid-cols-5 gap-5 rounded-2xl border border-white/10 bg-obsidian-900 p-6 shadow-2xl">
            {toolGroups.map(group => (
              <div key={group}>
                <p className="mb-2 px-2 text-sm font-bold text-white">{group}</p>
                <ul>
                  {tools.filter(t => t.group === group).map(t => (
                    <li key={t.path}>
                      <Link to={t.path} onClick={close} aria-current={path === t.path ? 'page' : undefined}
                        className="block rounded-lg px-2 py-1.5 text-sm text-gray-300 hover:bg-white/10 hover:text-white aria-[current=page]:text-violet-300">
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
