import React, { useState } from 'react'
import CalculatorLayout, { ListWheel } from '../components/CalculatorLayout'
import { netherCalculator } from '../data/calculators'
import { convertPortal, portalSearchRadius } from '../utils/calc'

type Dimension = 'overworld' | 'nether'

const Coord: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <label className="block text-sm font-semibold text-gray-900">
    {label}
    <input
      type="number"
      value={value}
      onChange={e => onChange(e.target.value)}
      className="mt-1 w-full border border-gray-300 rounded-lg px-2 py-2 font-normal text-gray-900 bg-white"
    />
  </label>
)

const Toggle = <T extends string>({ options, value, onChange }: { options: [T, string][]; value: T; onChange: (v: T) => void }) => (
  <div className="flex gap-2">
    {options.map(([option, label]) => (
      <button key={option} onClick={() => onChange(option)} aria-pressed={value === option}
        className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm ${value === option ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
        {label}
      </button>
    ))}
  </div>
)

const NetherPortalCalculatorPage: React.FC = () => {
  const [from, setFrom] = useState<Dimension>('overworld')
  const [edition, setEdition] = useState<'java' | 'bedrock'>('java')
  const [x, setX] = useState('800')
  const [y, setY] = useState('64')
  const [z, setZ] = useState('-400')
  const [builtX, setBuiltX] = useState('')
  const [builtZ, setBuiltZ] = useState('')

  const to: Dimension = from === 'overworld' ? 'nether' : 'overworld'
  const target = convertPortal(Number(x) || 0, Number(z) || 0, from)
  const radius = portalSearchRadius(edition, to)
  const checking = builtX !== '' && builtZ !== ''
  const dx = Math.abs(Number(builtX) - target.x)
  const dz = Math.abs(Number(builtZ) - target.z)
  const links = dx <= radius && dz <= radius
  const toName = to === 'nether' ? 'Nether' : 'Overworld'

  return (
    <CalculatorLayout page={netherCalculator}>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-5 space-y-4 self-start">
          <Toggle options={[['overworld', 'I am in the Overworld'], ['nether', 'I am in the Nether']]} value={from} onChange={setFrom} />
          <Toggle options={[['java', 'Java'], ['bedrock', 'Bedrock']]} value={edition} onChange={setEdition} />
          <div className="grid grid-cols-3 gap-3">
            <Coord label="X" value={x} onChange={setX} />
            <Coord label="Y" value={y} onChange={setY} />
            <Coord label="Z" value={z} onChange={setZ} />
          </div>

          <div className="rounded-xl bg-purple-600 text-white p-5 text-center" aria-live="polite">
            <p className="text-sm opacity-90">Build your {toName} portal at</p>
            <p className="text-lg md:text-2xl font-bold font-mono mt-1">X {target.x} · Y {y || 0} · Z {target.z}</p>
            <p className="text-xs mt-2 opacity-90">The game looks for a portal up to {radius} blocks from this point.</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-900 mb-2">Already built it? Check the link</h2>
            <div className="grid grid-cols-2 gap-3">
              <Coord label={`${toName} portal X`} value={builtX} onChange={setBuiltX} />
              <Coord label={`${toName} portal Z`} value={builtZ} onChange={setBuiltZ} />
            </div>
            {checking && (
              <p className={`mt-3 rounded-lg p-3 text-sm font-semibold ${links ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`} role="status">
                {links
                  ? 'Inside the search area. It should link, unless another portal is closer.'
                  : `Outside the search area (${dx} blocks on X, ${dz} on Z). Move it closer or the game may make a new portal.`}
              </p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Spin your next Nether project</h2>
          <ListWheel label="Projects, one per line" initial={['Nether highway', 'Gold farm', 'Safe portal room', 'Find a fortress', 'Trade with piglins', 'Find a bastion', 'Blackstone base', 'Glowstone run']} />
        </div>
      </div>
    </CalculatorLayout>
  )
}

export default NetherPortalCalculatorPage
