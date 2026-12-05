import React from 'react'
import { trackEvent } from '../utils/track'
import './support.css'

export const SUPPORT_URL = 'https://buymeacoffee.com/pixsleuth'

interface Props {
    place: string
    // 'card' sits under a result, 'pill' sits in the header and menu
    variant?: 'card' | 'pill'
    className?: string
}

const Cup: React.FC = () => (
    <svg viewBox="0 0 32 32" className="swh-cup" aria-hidden="true">
        <g className="swh-steam" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M10 9c-2-2 2-3 0-6" />
            <path d="M16 9c-2-2 2-3 0-6" />
            <path d="M22 9c-2-2 2-3 0-6" />
        </g>
        <path d="M6 13h18v8a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8z" fill="currentColor" />
        <path d="M24 15h2a4 4 0 0 1 0 8h-3" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
)

const SupportButton: React.FC<Props> = ({ place, variant = 'card', className = '' }) => (
    <a
        href={SUPPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('support_click', { place })}
        className={`swh-support swh-support-${variant} ${className}`}
    >
        <Cup />
        {variant === 'card' ? (
            <span className="swh-support-text">
                <strong>Did this help? Buy me a coffee</strong>
                <small>It keeps SpinWheelHub free</small>
            </span>
        ) : (
            <span>Buy me a coffee</span>
        )}
    </a>
)

export default SupportButton
