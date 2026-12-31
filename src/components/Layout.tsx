
import React from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import SupportButton from './SupportButton'
import { Home, Shuffle, Info, Mail, Grid, BookOpen, Calculator } from 'lucide-react'
import CalculatorMenu from './CalculatorMenu'
import { LanguageSwitcher, LocaleSuggestion } from './LanguagePicker'
import { splitLocale } from '../i18n/paths'
import { DEFAULT_LOCALE } from '../i18n/config'
import { tools } from '../data/tools'
import { useEffect, useLayoutEffect, useState } from 'react'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigationType = useNavigationType()

  // A new page starts at the top. Back and forward keep the browser's own scroll position.
  useLayoutEffect(() => {
    if (navigationType !== 'POP' && !location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileMenuOpen(false) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileMenuOpen])

  const { locale } = splitLocale(location.pathname)

  // Nav labels for the languages we publish. Anything missing falls back to English.
  const navCopy: Record<string, Record<string, string>> = {
    es: { Home: 'Inicio', 'All Wheels': 'Todas las ruletas', Calculators: 'Calculadoras', Blog: 'Blog', About: 'Acerca de', Contact: 'Contacto' },
  }
  const label = (name: string) => (locale === DEFAULT_LOCALE ? name : navCopy[locale]?.[name] ?? name)

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'All Wheels', href: '/hub', icon: Grid },
    { name: 'Calculators', href: '/calculators', icon: Calculator },
    { name: 'Blog', href: '/blog', icon: BookOpen },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Contact', href: '/contact', icon: Mail },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <LocaleSuggestion />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        {/* Hairline brand accent: the one place the gradient is allowed to shout */}
        <div className="h-0.5 w-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-blue-600" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="group flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
                <Shuffle className="h-5 w-5 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-xl font-extrabold tracking-tight text-slate-900">
                  Spin<span className="gradient-text">Wheel</span>Hub
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
                  Free spin wheel
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              {navigation.map((item) => {
                const Icon = item.icon
                if (item.href === '/calculators') return <CalculatorMenu key={item.name} path={location.pathname} />
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 xl:px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${location.pathname === item.href
                      ? 'bg-purple-50 text-purple-700 ring-1 ring-purple-100'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                  >
                    <Icon className="hidden xl:block h-4 w-4" />
                    <span>{label(item.name)}</span>
                  </Link>
                )
              })}
              <LanguageSwitcher className="ml-1" />
              <SupportButton place="header" variant="pill" />
            </nav>

            {/* Mobile and tablet menu button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden shrink-0 rounded-lg p-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-700 hover:bg-slate-100"
            >
              [ Menu ]
            </button>
          </div>
        </div>
      </header>

      {/* Outside the header: its backdrop blur would trap a fixed overlay inside it */}
      {mobileMenuOpen && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="lg:hidden fixed inset-0 z-[70] overflow-y-auto bg-white text-slate-900">
          <div className="flex justify-end px-4 sm:px-6 h-16 items-center border-b border-slate-100">
            <button autoFocus onClick={() => setMobileMenuOpen(false)} className="p-2 font-mono text-xs uppercase tracking-[0.14em]">
              [ Close ]
            </button>
          </div>
          <nav className="px-6 pb-10 flex flex-col gap-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={location.pathname === item.href ? 'page' : undefined}
                className="uppercase font-black leading-none text-5xl sm:text-8xl text-slate-900 hover:text-purple-600 aria-[current=page]:text-purple-600"
                style={{ fontFamily: 'Archivo, system-ui, sans-serif', fontStretch: '62%' }}
              >
                {label(item.name)}
              </Link>
            ))}
            <SupportButton place="menu" variant="pill" className="self-start mt-6" />
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600">
                  <Shuffle className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-extrabold tracking-tight text-slate-900">SpinWheelHub</span>
              </div>
              <p className="mb-4 max-w-md text-slate-600">
                Free and easy-to-use spinner for random name picking, classroom activities,
                giveaways and presentations. Customize, save and share wheels!
              </p>
              <p className="text-sm text-slate-500">
                Built and run by <Link to="/about" className="font-medium text-purple-700 hover:underline">Vipin S.</Link>
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-900">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-slate-600 transition-colors hover:text-purple-700">Home</Link></li>
                <li><Link to="/hub" className="text-slate-600 transition-colors hover:text-purple-700">All Wheels</Link></li>
                <li><Link to="/blog" className="text-slate-600 transition-colors hover:text-purple-700">Blog</Link></li>
                <li><Link to="/about" className="text-slate-600 transition-colors hover:text-purple-700">About</Link></li>
                <li><Link to="/contact" className="text-slate-600 transition-colors hover:text-purple-700">Contact</Link></li>
                <li><Link to="/privacy" className="text-slate-600 transition-colors hover:text-purple-700">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-slate-600 transition-colors hover:text-purple-700">Terms of Service</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-900">Calculators</h3>
              <ul className="space-y-2">
                {tools.map(t => (
                  <li key={t.path}><Link to={t.path} className="text-slate-600 transition-colors hover:text-purple-700">{t.name.replace(' Calculator', '')}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-900">Popular Wheels</h3>
              <ul className="space-y-2">
                <li><Link to="/wheel-of-names" className="text-slate-600 transition-colors hover:text-purple-700">Random Name Picker</Link></li>
                <li><Link to="/class-spinner" className="text-slate-600 transition-colors hover:text-purple-700">Class Spinner</Link></li>
                <li><Link to="/wheel/drawing-ideas" className="text-slate-600 transition-colors hover:text-purple-700">What to Draw</Link></li>
                <li><Link to="/custom-wheel-of-names" className="text-slate-600 transition-colors hover:text-purple-700">Custom Wheel</Link></li>
                <li><Link to="/giveaway" className="text-slate-600 transition-colors hover:text-purple-700">Giveaway Picker</Link></li>
                <li><Link to="/number-wheel" className="text-slate-600 transition-colors hover:text-purple-700">Number Wheel</Link></li>
                <li><Link to="/wheel/yes-no" className="text-slate-600 transition-colors hover:text-purple-700">Yes or No</Link></li>
                <li><Link to="/team-generator" className="text-slate-600 transition-colors hover:text-purple-700">Team Generator</Link></li>
                <li><Link to="/secret-santa" className="text-slate-600 transition-colors hover:text-purple-700">Secret Santa</Link></li>
                <li><Link to="/secret-santa-questionnaire" className="text-slate-600 transition-colors hover:text-purple-700">Secret Santa Questionnaire</Link></li>
                <li><Link to="/rock-paper-scissors" className="text-slate-600 transition-colors hover:text-purple-700">Rock Paper Scissors</Link></li>
                <li><Link to="/wheel/random-letter" className="text-slate-600 transition-colors hover:text-purple-700">Random Letter</Link></li>
                <li><Link to="/wheel/pictionary-words" className="text-slate-600 transition-colors hover:text-purple-700">Pictionary Words</Link></li>
                <li><Link to="/wheel/charades" className="text-slate-600 transition-colors hover:text-purple-700">Charades</Link></li>
                <li><Link to="/wheel/what-for-dinner" className="text-slate-600 transition-colors hover:text-purple-700">Dinner Idea</Link></li>
                <li><Link to="/random-trivia-generator" className="text-slate-600 transition-colors hover:text-purple-700">Random Trivia Generator</Link></li>
                <li><Link to="/random-noun-generator" className="text-slate-600 transition-colors hover:text-purple-700">Random Noun Generator</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-8 text-center text-slate-500">
            <div className="mt-8 text-center">
              <p>&copy; {new Date().getFullYear()} SpinWheelHub. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
