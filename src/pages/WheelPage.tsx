import React, { useState, useEffect, useRef } from 'react'
import { useParams, Link, Navigate, useLocation } from 'react-router-dom'
// Helmet removed in favor of SEOHead
import { ArrowLeft, Plus, X, Shuffle, Save, Download, Upload, Settings, Sparkles, Trash2, ToggleLeft, ToggleRight, Edit3, Shield, Users, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import SpinningWheel from '../components/SpinningWheel'
import SEOHead from '../components/SEOHead'
import NotFoundPage from './NotFoundPage'
import EmbedCode from '../components/EmbedCode'
import HexColorBox from '../components/HexColorBox'
import RelatedTools, { POPULAR_TOOLS } from '../components/RelatedTools'
import { randomInt } from '../utils/random'

interface WheelOption {
  id: string
  text: string
  color?: string
}

import { getWheelTemplate, getRelatedWheels, wheelPath, WheelTemplate } from '../data/wheelTemplates'

// Turns "[text](/path)" in template copy into internal links; everything else stays plain text
const renderWithLinks = (text: string) =>
  text.split(/(\[[^\]]+\]\(\/[^)]*\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/)
    return match
      ? <Link key={i} to={match[2]} className="text-purple-600 font-semibold hover:underline">{match[1]}</Link>
      : part
  })

// `slug` is set for wheels that have their own top-level URL (template.path); others come from /wheel/:category
const WheelPage: React.FC<{ slug?: string }> = ({ slug }) => {
  const params = useParams<{ category: string }>()
  const category = slug ?? params.category
  const location = useLocation()
  const [options, setOptions] = useState<WheelOption[]>([])
  const [manualEntries, setManualEntries] = useState<string[]>([''])
  const [wheelSize, setWheelSize] = useState(() =>
    typeof window !== 'undefined' ? Math.min(550, window.innerWidth - 32) : 550
  )

  // Handle Resize for responsive wheel
  useEffect(() => {
    const handleResize = () => {
      setWheelSize(Math.min(550, window.innerWidth - 32))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // ... (rest of code) ...


  const [lastResult, setLastResult] = useState<WheelOption | null>(null)
  const [spinHistory, setSpinHistory] = useState<WheelOption[]>([])
  const [excludeAfterSpin, setExcludeAfterSpin] = useState(false)
  const [showManualEntry, setShowManualEntry] = useState(false)
  // Which preset subset is on the wheel ('all' = every default option)
  const [activeGroup, setActiveGroup] = useState('all')
  const [quickResult, setQuickResult] = useState<WheelOption | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Enhanced magical colors
  const magicalColors = [
    '#FF3B30', '#34C759', '#007AFF', '#FFD60A', '#FF9500', '#AF52DE',
    '#FF2D92', '#5AC8FA', '#FFCC02', '#30D158', '#BF5AF2', '#FF6482'
  ]

  // Get template from centralized database
  const template = category ? getWheelTemplate(category) : undefined

  const currentCategory = template || {
    title: 'Custom Wheel',
    h1: 'Create Your Own Custom Wheel',
    seoTitle: 'Custom Decision Wheel | SpinWheelHub',
    description: 'Create your own custom spinning wheel for any decision! Add your own options and spin to make choices.',
    definition: 'The Custom Wheel allows you to create a personalized random decision generator by adding your own options and labels.',
    keywords: 'custom wheel, decision maker, choice picker, spinning wheel',
    options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
    colors: magicalColors
  }

  const defaultOptions = () => currentCategory.options.map((option, index) => ({
    id: `${index + 1}`,
    text: option,
    color: template?.colors?.[index] || magicalColors[index % magicalColors.length],
    detail: template?.details?.[index]
  }))

  useEffect(() => {
    // Load initial options for the category
    setOptions(defaultOptions())
    setActiveGroup('all')
    setQuickResult(null)
  }, [category, currentCategory.options])

  // Puts one preset subset on the wheel, e.g. only the AFC or only the NFC North
  const applyGroup = (name: string, items?: string[]) => {
    const list = items ?? currentCategory.options
    setOptions(list.map((text, index) => ({
      id: `${name}-${index + 1}`,
      text,
      color: magicalColors[index % magicalColors.length],
      detail: template?.details?.[currentCategory.options.indexOf(text)]
    })))
    setActiveGroup(name)
    setSpinHistory([])
    setLastResult(null)
    setQuickResult(null)
  }

  // Instant result with no spin, for when you just want the answer
  const quickPick = () => {
    if (options.length === 0) return
    const picked = options[randomInt(options.length)]
    setQuickResult(picked)
    handleSpinComplete(picked)
    if (excludeAfterSpin) handleOptionExcluded(picked.id)
  }

  // Handle manual entry input changes

  const handleManualEntryChange = (index: number, value: string) => {
    const newEntries = [...manualEntries]
    newEntries[index] = value
    setManualEntries(newEntries)
  }

  // Handle Enter key press for manual entries
  const handleManualEntryKeyPress = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const currentValue = manualEntries[index].trim()

      if (currentValue) {
        const newId = (options.length + 1).toString()
        const newColor = magicalColors[options.length % magicalColors.length]

        setOptions(prev => [...prev, {
          id: newId,
          text: currentValue,
          color: newColor
        }])
      }

      if (index === manualEntries.length - 1) {
        setManualEntries(prev => [...prev, ''])
      }

      setTimeout(() => {
        const nextInput = document.querySelector(`input[data-index="${index + 1}"]`) as HTMLInputElement
        if (nextInput) {
          nextInput.focus()
        }
      }, 0)
    }
  }

  // Add all manual entries to wheel
  const addAllManualEntries = () => {
    const validEntries = manualEntries.filter(entry => entry.trim())

    const newOptions = validEntries.map((entry, index) => ({
      id: `${options.length + index + 1}`,
      text: entry.trim(),
      color: magicalColors[(options.length + index) % magicalColors.length]
    }))

    setOptions(prev => [...prev, ...newOptions])
    setManualEntries([''])
  }

  // Clear all manual entries
  const clearManualEntries = () => {
    setManualEntries([''])
  }

  // Remove option from wheel
  const removeOption = (id: string) => {
    if (options.length > 2) {
      setOptions(options.filter(option => option.id !== id))
    }
  }

  // Clear all options
  const clearAllOptions = () => {
    setOptions([])
    setSpinHistory([])
    setLastResult(null)
  }

  // Import options from file
  const importOptions = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const lines = content.split('\n').filter(line => line.trim())

        const importedOptions = lines.map((line, index) => ({
          id: `imported-${index + 1}`,
          text: line.trim(),
          color: magicalColors[index % magicalColors.length]
        }))

        setOptions(importedOptions)
      } catch (error) {
        alert('Error reading file. Please make sure it\'s a valid text file.')
      }
    }
    reader.readAsText(file)
  }

  // Export options to file
  const exportOptions = () => {
    const content = options.map(option => option.text).join('\n')
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url
    a.download = `${currentCategory.title.toLowerCase().replace(/\s+/g, '-')}-options.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const resetToDefaults = () => {
    setOptions(defaultOptions())
    setActiveGroup('all')
    setQuickResult(null)
    setSpinHistory([])
    setLastResult(null)
    setManualEntries([''])
  }

  const faqs = (template?.faqs && template.faqs.length > 0) ? template.faqs : [
    { q: `How do I use the ${currentCategory.title} Wheel?`, a: "Simply enter your options or use our preset list, then click the 'Spin' button. The wheel will spin and randomly select a winner." },
    { q: "Is this spin wheel truly random?", a: "Yes. Every slice is the same size and the wheel stops at a random point picked by your browser's random number generator, so each option has the same chance. That is fine for games, classrooms and everyday decisions, but not for anything that needs certified randomness, such as a regulated lottery." },
    { q: "Can I save my custom wheel?", a: "Yes. Export your options to a text file and import them later, or use the custom wheel page to save your wheel and share it with a link." },
    { q: "Is this tool free?", a: "Yes, SpinWheelHub is 100% free to use for classrooms, stream giveaways, and personal decisions." }
  ]

  const handleSpinComplete = (result: WheelOption) => {
    setLastResult(result)
    setSpinHistory([result, ...spinHistory.slice(0, 9)])
  }

  const handleOptionExcluded = (optionId: string) => {
    setOptions(prev => prev.filter(option => option.id !== optionId))
  }

  // Unknown slugs used to render a generic "Custom Wheel" with a 200, which Google indexed as duplicate pages
  if (category && !template) return <NotFoundPage />

  // A wheel that moved to its own URL: the server 301s the old one, and this covers in-app navigation
  const pageUrl = template ? `https://spinwheelhub.org${wheelPath(template)}` : `https://spinwheelhub.org/wheel/${category}`
  if (template?.path && location.pathname !== template.path) return <Navigate to={template.path} replace />

  return (
    <>
      <SEOHead
        title={currentCategory.seoTitle}
        description={currentCategory.description}
        keywords={currentCategory.keywords}
        image="https://spinwheelhub.org/og-image.png"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": currentCategory.title + " Wheel",
            "description": currentCategory.description,
            "url": pageUrl,
            "applicationCategory": "UtilityApplication",
            "operatingSystem": "Any",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://spinwheelhub.org/" },
              { "@type": "ListItem", "position": 2, "name": "All Wheels", "item": "https://spinwheelhub.org/hub" },
              { "@type": "ListItem", "position": 3, "name": currentCategory.title + " Wheel", "item": pageUrl }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": `How to use the ${currentCategory.title} Wheel`,
            "step": [
              {
                "@type": "HowToStep",
                "name": "Enter Options",
                "text": "Add your list of choices to the wheel or use our preset options."
              },
              {
                "@type": "HowToStep",
                "name": "Spin the Wheel",
                "text": "Click the 'Spin' button to start the random selection process."
              },
              {
                "@type": "HowToStep",
                "name": "View Result",
                "text": "Wait for the wheel to stop and reveal your random winner."
              }
            ]
          }
        ]}
      />

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
        <div className="w-full max-w-none px-2 md:px-4 py-1 md:py-6 overflow-x-auto">
          {/* Optimized Header for 100% zoom */}
          <div className="flex items-center justify-between mb-2 md:mb-6 max-w-7xl mx-auto">
            <Link
              to="/"
              className="inline-flex items-center px-3 md:px-4 py-2 bg-white text-gray-700 hover:text-gray-900 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 font-medium text-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-1 md:mr-2" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sm:hidden">Back</span>
            </Link>

            <div className="flex items-center space-x-2 md:space-x-3">
              {/* Exclude Toggle */}
              <div className="flex items-center space-x-1 md:space-x-2 bg-white px-2 md:px-4 py-2 rounded-lg shadow-md">
                <span className="text-xs font-medium text-gray-700 hidden md:inline">Exclude after spin:</span>
                <span className="text-xs font-medium text-gray-700 md:hidden">Exclude:</span>
                <button
                  onClick={() => setExcludeAfterSpin(!excludeAfterSpin)}
                  className="flex items-center"
                >
                  {excludeAfterSpin ? (
                    <ToggleRight className="w-5 h-5 md:w-6 md:h-6 text-green-500" />
                  ) : (
                    <ToggleLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-400" />
                  )}
                </button>
              </div>

              {/* Wheel Size Control */}
              <div className="flex items-center space-x-1 md:space-x-2 bg-white px-2 md:px-4 py-2 rounded-lg shadow-md">
                <Settings className="w-3 h-3 md:w-4 md:h-4 text-gray-600" />
                <label className="text-xs font-medium text-gray-700 hidden md:inline">Size:</label>
                <input
                  type="range"
                  min="400"
                  max="650"
                  value={wheelSize}
                  onChange={(e) => setWheelSize(Number(e.target.value))}
                  className="w-12 md:w-16 accent-purple-600"
                />
                <span className="text-xs text-gray-600 font-mono hidden md:inline">{wheelSize}px</span>
              </div>
            </div>
          </div>

          {/* Optimized Title for 100% zoom */}
          <div className="text-center mb-2 md:mb-8 max-w-5xl mx-auto px-2">
            <div className="flex flex-col items-center justify-center mb-1 md:mb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
                <h1 className="text-xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
                  {currentCategory.h1 || `${currentCategory.title} Wheel`}
                </h1>
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-pink-600" />
              </div>

              {/* GEO / LLM Definition Snippet */}
              {currentCategory.definition && (
                <div className="mt-2 max-w-2xl mx-auto">
                  <p className={`text-sm md:text-base text-gray-700 font-medium bg-white/60 px-4 border border-purple-100 inline-block shadow-sm ${currentCategory.definition.length > 140 ? 'py-2 rounded-2xl' : 'py-1 rounded-full'}`}>
                    {currentCategory.definition}
                  </p>
                </div>
              )}
            </div>

            {/* Trust Badges - NEW */}
            <div className="flex justify-center items-center space-x-4 mb-2 md:mb-3 text-xs md:text-sm text-gray-500 font-medium mt-2">
              <span className="flex items-center bg-white/50 px-2 py-1 rounded-full border border-purple-100"><Shield className="w-3 h-3 mr-1 text-green-500" /> 100% Free</span>
              <span className="flex items-center bg-white/50 px-2 py-1 rounded-full border border-purple-100"><Users className="w-3 h-3 mr-1 text-blue-500" /> No Login</span>
              <span className="flex items-center bg-white/50 px-2 py-1 rounded-full border border-purple-100"><Zap className="w-3 h-3 mr-1 text-yellow-500" /> Instant Spin</span>
            </div>

            <p className="text-xs md:text-lg text-gray-600 leading-relaxed px-2 hidden md:block mt-2">
              {currentCategory.description}
            </p>
          </div>

          {/* Optimized Main Grid for 100% zoom - Mobile Friendly Reordering */}
          <div className="grid xl:grid-cols-5 lg:grid-cols-3 md:grid-cols-1 gap-4 md:gap-6 max-w-[1500px] mx-auto">

            {/* Left Panel - Manual Entry & Options Management (2nd on Mobile, 1st on Desktop) */}
            <div className="xl:col-span-1 lg:col-span-1 space-y-3 md:space-y-4 min-w-[260px] order-2 lg:order-1">
              {/* Manual Entry Section */}
              <div className="bg-white rounded-xl p-3 md:p-4 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm md:text-base font-bold text-gray-900 flex items-center">
                    <Edit3 className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-purple-600" />
                    Manual Entry
                  </h3>
                  <button
                    onClick={() => setShowManualEntry(!showManualEntry)}
                    className="text-purple-600 hover:text-purple-700 text-xs font-semibold"
                  >
                    {showManualEntry ? 'Hide' : 'Show'}
                  </button>
                </div>

                {showManualEntry && (
                  <div className="space-y-3">
                    <div className="max-h-40 md:max-h-48 overflow-y-auto space-y-2 custom-scrollbar">
                      {manualEntries.map((entry, index) => (
                        <input
                          key={index}
                          type="text"
                          value={entry}
                          onChange={(e) => handleManualEntryChange(index, e.target.value)}
                          onKeyPress={(e) => handleManualEntryKeyPress(index, e)}
                          placeholder={`Enter name ${index + 1}...`}
                          className="w-full px-2 md:px-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-xs md:text-sm text-gray-900 bg-white placeholder-gray-400"
                          maxLength={25}
                          data-index={index}
                        />
                      ))}
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={addAllManualEntries}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 md:px-3 py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 font-medium text-xs"
                      >
                        Add All
                      </button>
                      <button
                        onClick={clearManualEntries}
                        className="px-2 md:px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium text-xs"
                      >
                        Clear
                      </button>
                    </div>

                    <p className="text-xs text-gray-500 text-center">
                      Press Enter after each name
                    </p>
                  </div>
                )}
              </div>

              {/* Import/Export Section */}
              <div className="bg-white rounded-xl p-3 md:p-4 shadow-lg border border-gray-100">
                <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3 flex items-center">
                  <Upload className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-blue-600" />
                  Import/Export
                </h3>
                <div className="space-y-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt"
                    onChange={importOptions}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white px-2 md:px-3 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-1 md:space-x-2 font-medium text-xs shadow-md"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Import File</span>
                  </button>

                  <button
                    onClick={exportOptions}
                    disabled={options.length === 0}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-2 md:px-3 py-2 rounded-lg hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-1 md:space-x-2 font-medium text-xs shadow-md"
                  >
                    <Download className="w-3 h-3" />
                    <span>Export Options</span>
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-3 md:p-4 shadow-lg border border-gray-100">
                <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3 flex items-center">
                  <Shuffle className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-blue-600" />
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={resetToDefaults}
                    className="w-full bg-gradient-to-r from-gray-500 to-gray-600 text-white px-2 md:px-3 py-2 rounded-lg hover:from-gray-600 hover:to-gray-700 transition-all duration-200 flex items-center justify-center space-x-1 md:space-x-2 font-medium text-xs shadow-md"
                  >
                    <Shuffle className="w-3 h-3" />
                    <span>Reset Defaults</span>
                  </button>

                  <button
                    onClick={clearAllOptions}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-2 md:px-3 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 flex items-center justify-center space-x-1 md:space-x-2 font-medium text-xs shadow-md"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear All</span>
                  </button>
                </div>
              </div>

              {/* Current Options */}
              <div className="bg-white rounded-xl p-3 md:p-4 shadow-lg border border-gray-100">
                <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3">
                  Options ({options.length})
                </h3>
                <div className="space-y-2 max-h-48 md:max-h-64 overflow-y-auto custom-scrollbar">
                  {options.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg group hover:from-gray-100 hover:to-gray-200 transition-all duration-200"
                    >
                      <div className="flex items-center space-x-2 flex-1 min-w-0">
                        <div
                          className="w-3 h-3 rounded-full shadow-sm border border-white flex-shrink-0"
                          style={{ backgroundColor: option.color }}
                        />
                        <span className="text-xs font-medium text-gray-900 truncate">
                          {option.text}
                        </span>
                      </div>
                      {options.length > 2 && (
                        <button
                          onClick={() => removeOption(option.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-all duration-200 flex-shrink-0"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Center Panel - Spinning Wheel (1st on Mobile, 2nd on Desktop) */}
            <div className="xl:col-span-3 lg:col-span-1 flex flex-col items-center justify-start space-y-1 md:space-y-2 min-h-[300px] md:min-h-[350px] order-1 lg:order-2">
              <div className="bg-white rounded-xl p-1 md:p-2 shadow-xl border border-gray-100">
                <SpinningWheel
                  options={options}
                  size={Math.min(wheelSize, typeof window !== 'undefined' ? window.innerWidth - 32 : wheelSize)}
                  excludeAfterSpin={excludeAfterSpin}
                  onSpinComplete={handleSpinComplete}
                  onOptionExcluded={handleOptionExcluded}
                />
              </div>

              {category === 'random-color' && <HexColorBox />}

              {/* Quick pick and preset filters (e.g. NFL conference and division) */}
              {(template?.quickPick || template?.filters) && (
                <div className="w-full max-w-2xl bg-white rounded-xl p-3 md:p-4 shadow-lg border border-gray-100 space-y-3">
                  {template?.quickPick && (
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        onClick={quickPick}
                        disabled={options.length === 0}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900 text-white font-bold text-sm shadow-md disabled:opacity-50"
                      >
                        <Zap className="w-4 h-4" /> Quick pick (no spin)
                      </button>
                      <p className="text-sm text-gray-700 min-h-[1.5rem]" aria-live="polite">
                        {quickResult && <>Quick pick: <strong className="text-gray-900">{quickResult.text}</strong></>}
                      </p>
                    </div>
                  )}
                  {template?.filters?.map(set => (
                    <div key={set.label}>
                      <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">{set.label}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {set === template.filters![0] && (
                          <button
                            onClick={() => applyGroup('all')}
                            aria-pressed={activeGroup === 'all'}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${activeGroup === 'all' ? 'border-purple-500 bg-purple-50 text-purple-800' : 'border-gray-200 text-gray-600 hover:border-purple-300'}`}
                          >
                            All {currentCategory.options.length}
                          </button>
                        )}
                        {set.groups.map(group => (
                          <button
                            key={group.name}
                            onClick={() => applyGroup(group.name, group.items)}
                            aria-pressed={activeGroup === group.name}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${activeGroup === group.name ? 'border-purple-500 bg-purple-50 text-purple-800' : 'border-gray-200 text-gray-600 hover:border-purple-300'}`}
                          >
                            {group.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Result now shows in interactive popup instead of here */}
            </div>

            {/* Right Panel - History & Stats (3rd on Mobile & Desktop) */}
            <div className="xl:col-span-1 lg:col-span-1 space-y-3 md:space-y-4 min-w-[260px] order-3">
              {/* Spin History */}
              {spinHistory.length > 0 && (
                <div className="bg-white rounded-xl p-3 md:p-4 shadow-lg border border-gray-100">
                  <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3 flex items-center">
                    <span className="text-sm md:text-base mr-1 md:mr-2">📊</span>
                    Recent Results
                  </h3>
                  <div className="space-y-2 max-h-48 md:max-h-64 overflow-y-auto custom-scrollbar">
                    {spinHistory.map((result, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100"
                      >
                        <div className="w-5 h-5 md:w-6 md:h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm flex-shrink-0">
                          {index + 1}
                        </div>
                        <div
                          className="w-3 h-3 rounded-full shadow-sm border border-white flex-shrink-0"
                          style={{ backgroundColor: result.color }}
                        />
                        <span className="text-xs font-medium text-gray-900 truncate flex-1">
                          {result.text}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setSpinHistory([])}
                    className="w-full mt-3 px-2 md:px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors text-xs font-medium"
                  >
                    Clear History
                  </button>
                </div>
              )}

              {/* Enhanced Tips */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-3 md:p-4 border-2 border-purple-200 shadow-lg">
                <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3 flex items-center">
                  <span className="text-base md:text-lg mr-1 md:mr-2">💡</span>
                  Pro Tips
                </h3>
                <div className="space-y-2 md:space-y-3 text-xs text-gray-700">
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <p className="leading-relaxed">Press Enter after each manual entry</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <p className="leading-relaxed">Import text files with one option per line</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <p className="leading-relaxed">Toggle exclude to remove winners automatically</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <p className="leading-relaxed">Export your options to save for later</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <p className="leading-relaxed">Wheel spins with smooth physics and celebrations!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>



        {/* Page-specific content - unique text per wheel */}
        {template?.about && template.about.length > 0 && (
          <section className="py-12 px-4 bg-white border-t border-purple-100">
            <div className="max-w-3xl mx-auto space-y-10">
              {template.about.map((block, i) => (
                <div key={i}>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{block.heading}</h2>
                  <div className="space-y-4">
                    {block.paragraphs.map((p, j) => (
                      <p key={j} className="text-gray-700 leading-relaxed">{renderWithLinks(p)}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Grouped option lists as real HTML (e.g. all 32 NFL teams by division) */}
        {template?.filters?.filter(set => set.list).map(set => (
          <section key={set.label} className="py-12 px-4 bg-white border-t border-purple-100" aria-labelledby={`list-${set.label}`}>
            <div className="max-w-4xl mx-auto">
              <h2 id={`list-${set.label}`} className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{set.list!.heading}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{set.list!.note}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {set.groups.map(group => (
                  <div key={group.name} className="rounded-xl border border-purple-100 bg-purple-50/50 p-4">
                    <h3 className="font-bold text-gray-900 mb-2">{group.name}</h3>
                    <ul className="space-y-1 text-sm text-gray-700">
                      {group.items.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Full option list as real HTML (e.g. A to Z on the letter wheel), so crawlers
            and readers see every option without running the wheel */}
        {template?.optionGrid && template.options.length > 0 && (
          <section className="py-12 px-4 bg-white border-t border-purple-100" aria-labelledby="option-grid">
            <div className="max-w-3xl mx-auto">
              <h2 id="option-grid" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{template.optionGrid.heading}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{template.optionGrid.note}</p>
              <ul className="grid grid-cols-6 sm:grid-cols-9 md:grid-cols-[repeat(13,minmax(0,1fr))] gap-2" aria-label={`All ${template.options.length} options on the wheel`}>
                {template.options.map(opt => (
                  <li key={opt} className="flex items-center justify-center h-12 rounded-lg border border-purple-200 bg-purple-50 text-lg font-bold text-purple-900">{opt}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* How to Use Section - NEW */}
        <section className="py-12 px-4 bg-gradient-to-br from-white to-purple-50 border-t border-purple-100">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 gradient-text">
              How to Use {currentCategory.title} Wheel
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                  <span className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center mr-2 text-sm">1</span>
                  Customize Your Wheel
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Add your own options using the <strong>Manual Entry</strong> box on the left (or bottom on mobile). You can also <strong>Import</strong> a text file listing your choices.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                  <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center mr-2 text-sm">2</span>
                  Spin & Reveal
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Click the center of the wheel or the <strong>Spin</strong> button. Each spin stops at a random point picked by your browser, and every slice is the same size.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                  <span className="bg-green-100 text-green-600 rounded-full w-8 h-8 flex items-center justify-center mr-2 text-sm">3</span>
                  Equal Chances
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Every option has the same chance on every spin. Use the <strong>Exclude after spin</strong> toggle to remove winners so everyone gets a turn.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                  <span className="bg-orange-100 text-orange-600 rounded-full w-8 h-8 flex items-center justify-center mr-2 text-sm">4</span>
                  About the Creator
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  SpinWheelHub is designed and maintained by <Link to="/about" className="text-purple-600 font-bold hover:underline">Vipin S.</Link>, a technology expert with 10+ years of experience, ensuring a safe and reliable experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {template && <EmbedCode slug={template.id} title={template.title} path={template.path} />}

        {/* Related Wheels - Internal Linking for SEO */}
        <section className="py-8 md:py-12 bg-white mt-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center">
              Explore More Wheels
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
              {getRelatedWheels(category || '').map((wheel) => (
                <Link
                  key={wheel.id}
                  to={wheelPath(wheel)}
                  className="flex flex-col items-center p-3 rounded-xl bg-gray-50 hover:bg-purple-50 hover:shadow-md transition-all duration-200 text-center group"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <span className="text-lg md:text-xl">🎡</span>
                  </div>
                  <span className="text-xs md:text-sm font-medium text-gray-700 group-hover:text-purple-700">
                    {wheel.title}
                  </span>
                </Link>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link to="/" className="text-purple-600 hover:text-purple-700 font-semibold text-sm">
                View All Categories &rarr;
              </Link>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 pb-12">
          <RelatedTools
            tools={POPULAR_TOOLS.filter(tool => tool.to !== (template ? wheelPath(template) : `/wheel/${category}`))}
            heading="More free tools"
          />
        </div>

        {/* FAQ Section with Schema. Light, to match the page it sits on: this used to be a
            dark slab at the bottom of an otherwise light page. */}
        <section className="py-12 px-4 bg-white border-t border-purple-100">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8">Frequently asked questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>

            {/* Set as raw HTML: React would escape the quotes in the prerendered page and break the JSON */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": faqs.map(faq => (
                  { "@type": "Question", "name": faq.q, "acceptedAnswer": { "@type": "Answer", "text": faq.a } }
                ))
              }).replace(/</g, '\\u003c') }} />
          </div>
        </section>

        {/* Custom scrollbar styles */}
        <style dangerouslySetInnerHTML={{
          __html: `
            .custom-scrollbar::-webkit-scrollbar {
              width: 4px;
            }
            .custom-scrollbar::-webkit-scrollbar-track {
              background: #f1f5f9;
              border-radius: 8px;
            }
            .custom-scrollbar::-webkit-scrollbar-thumb {
              background: linear-gradient(to bottom, #a855f7, #ec4899);
              border-radius: 8px;
            }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
              background: linear-gradient(to bottom, #9333ea, #db2777);
            }
          `
        }} />
      </div>
    </>
  )
}

export default WheelPage
