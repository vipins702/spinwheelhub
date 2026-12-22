// Short list of every calculator, used by the menu, the hub, the footer and the page list.
// Kept apart from the page content so the main bundle stays small.
export type ToolGroup = 'Everyday' | 'Money' | 'Math' | 'Health and science' | 'Gaming and sports'

export interface Tool {
  path: string
  name: string
  blurb: string
  group: ToolGroup
}

export const tools: Tool[] = [
  { path: '/calculator', name: 'Calculator', blurb: 'Everyday sums with brackets, powers and a history.', group: 'Everyday' },
  { path: '/percentage-calculator', name: 'Percentage Calculator', blurb: 'Percent of a number, percent change and "of what?".', group: 'Everyday' },
  { path: '/age-calculator', name: 'Age Calculator', blurb: 'Your exact age and the countdown to your birthday.', group: 'Everyday' },
  { path: '/square-footage-calculator', name: 'Square Footage Calculator', blurb: 'Add up rooms, waste and material cost.', group: 'Everyday' },
  { path: '/tip-calculator', name: 'Tip Calculator', blurb: 'Split the bill, or spin to see who pays.', group: 'Money' },
  { path: '/loan-calculator', name: 'Loan Calculator', blurb: 'Monthly payment, interest and early payoff.', group: 'Money' },
  { path: '/cd-calculator', name: 'CD Calculator', blurb: 'What a certificate of deposit will earn.', group: 'Money' },
  { path: '/ratio-calculator', name: 'Ratio Calculator', blurb: 'Simplify, scale or share by a ratio.', group: 'Math' },
  { path: '/slope-calculator', name: 'Slope Calculator', blurb: 'Slope, angle and line equation on a live graph.', group: 'Math' },
  { path: '/volume-calculator', name: 'Volume Calculator', blurb: 'Boxes, cylinders, spheres, cones and more.', group: 'Math' },
  { path: '/gcf-calculator', name: 'GCF Calculator', blurb: 'Greatest common factor with the steps.', group: 'Math' },
  { path: '/lcm-calculator', name: 'LCM Calculator', blurb: 'Least common multiple with the steps.', group: 'Math' },
  { path: '/pythagorean-theorem-calculator', name: 'Pythagorean Theorem Calculator', blurb: 'Find any side of a right triangle.', group: 'Math' },
  { path: '/matrix-multiplication-calculator', name: 'Matrix Multiplication Calculator', blurb: 'Multiply matrices and see each cell explained.', group: 'Math' },
  { path: '/final-grade-calculator', name: 'Final Grade Calculator', blurb: 'The score you need on your final exam.', group: 'Math' },
  { path: '/molar-mass-calculator', name: 'Molecular Weight Calculator', blurb: 'Type a formula, get its molar mass.', group: 'Health and science' },
  { path: '/ag-ratio-calculator', name: 'A/G Ratio Calculator', blurb: 'Albumin to globulin ratio from a blood test.', group: 'Health and science' },
  { path: '/crcl-calculator', name: 'CrCl Calculator', blurb: 'Creatinine clearance by Cockcroft-Gault.', group: 'Health and science' },
  { path: '/fantasy-football-calculator', name: 'Fantasy Football Calculator', blurb: 'Compare two players in any scoring format.', group: 'Gaming and sports' },
  { path: '/bottleneck-calculator', name: 'Bottleneck Calculator', blurb: 'Is your CPU or your GPU holding you back?', group: 'Gaming and sports' },
  { path: '/cultist-circle-calculator', name: 'Cultist Circle Calculator', blurb: 'Tarkov sacrifice values with item search.', group: 'Gaming and sports' },
  { path: '/nether-portal-calculator', name: 'Nether Portal Calculator', blurb: 'Minecraft portal coordinates, both ways.', group: 'Gaming and sports' }
]

export const toolGroups: ToolGroup[] = ['Everyday', 'Money', 'Math', 'Health and science', 'Gaming and sports']
