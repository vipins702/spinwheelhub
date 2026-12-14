import React, { useState } from 'react'
import { Check, Copy, Shuffle } from 'lucide-react'
import { randomInt } from '../utils/random'

const HexColorBox: React.FC = () => {
    const [hex, setHex] = useState('#1E4FD8')
    const [copied, setCopied] = useState(false)

    const next = () => {
        setHex(`#${randomInt(0x1000000).toString(16).padStart(6, '0').toUpperCase()}`)
        setCopied(false)
    }

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(hex)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
        } catch { /* clipboard blocked */ }
    }

    return (
        <div className="w-full max-w-md mt-4 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden text-center">
            <div className="h-24 transition-colors" style={{ backgroundColor: hex }} aria-hidden="true" />
            <div className="p-4">
                <h2 className="text-sm font-bold text-gray-900">Random hex color</h2>
                <p className="text-3xl font-mono font-bold text-gray-900 my-2" aria-live="polite">{hex}</p>
                <div className="flex justify-center gap-2">
                    <button onClick={next} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700">
                        <Shuffle className="w-4 h-4" /> New color
                    </button>
                    <button onClick={copy} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:border-purple-400">
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />} {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HexColorBox
