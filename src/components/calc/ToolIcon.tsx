import React from 'react'
import { Atom, Beaker, Box, Cake, Calculator, Cpu, Divide, Droplets, Flame, Gamepad2, GraduationCap, Grid3x3, HandCoins, Landmark, Percent, PiggyBank, Pill, Ratio, Repeat, Ruler, TrendingUp, Triangle, Trophy, type LucideIcon } from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  '/calculator': Calculator, '/percentage-calculator': Percent, '/age-calculator': Cake, '/square-footage-calculator': Ruler, '/tip-calculator': HandCoins,
  '/loan-calculator': Landmark, '/cd-calculator': PiggyBank, '/ratio-calculator': Ratio, '/slope-calculator': TrendingUp, '/volume-calculator': Box,
  '/gcf-calculator': Divide, '/lcm-calculator': Repeat, '/pythagorean-theorem-calculator': Triangle, '/matrix-multiplication-calculator': Grid3x3,
  '/final-grade-calculator': GraduationCap, '/molar-mass-calculator': Atom, '/ag-ratio-calculator': Droplets, '/crcl-calculator': Pill,
  '/fantasy-football-calculator': Trophy, '/bottleneck-calculator': Cpu, '/cultist-circle-calculator': Flame, '/nether-portal-calculator': Gamepad2
}

const ToolIcon: React.FC<{ path: string; dark?: boolean }> = ({ path, dark }) => {
  const Icon = icons[path] || Beaker
  return <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${dark ? 'bg-white/10 text-violet-200' : 'bg-violet-100 text-violet-700'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
}

export default ToolIcon
