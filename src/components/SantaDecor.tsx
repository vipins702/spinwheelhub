import React from 'react'

// Christmas decorations for the Secret Santa page. Plain SVG and CSS, purely decorative.

const BULBS = ['#ff4d4d', '#ffd166', '#3ee08f', '#5aa9ff']

export const FairyLights: React.FC = () => (
    <div className="kr-lights" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
            <i key={i} style={{ '--bulb': BULBS[i % 4], animationDelay: `${(i % 4) * 0.35}s`, marginTop: [2, 9, 13, 9][i % 4] } as React.CSSProperties} />
        ))}
    </div>
)

const Reindeer: React.FC<{ x: number, y: number, lead?: boolean }> = ({ x, y, lead }) => (
    <g transform={`translate(${x} ${y})`} fill="#c98b52" stroke="#c98b52" strokeLinecap="round">
        <ellipse cx="20" cy="24" rx="15" ry="8" stroke="none" />
        <path d="M31 21l8-12" strokeWidth="6" />
        <ellipse cx="41" cy="9" rx="7" ry="5" stroke="none" />
        <path d="M39 5l-3-9m0 4l-5-2m10 6l4-9m-2 4l6 0" strokeWidth="1.8" fill="none" />
        <path d="M10 28l-7 12m13-10l-3 13m15-13l6 12m-1-15l12 8" strokeWidth="3" fill="none" />
        {lead && <circle cx="48" cy="9" r="3" fill="#ff3b30" stroke="none" />}
    </g>
)

export const Sleigh: React.FC = () => (
    <div className="kr-sleigh" aria-hidden="true">
        <svg viewBox="0 -8 300 70" className="w-full h-auto">
            <path d="M78 36C130 30 190 28 268 28" stroke="#d4a017" strokeWidth="1.5" fill="none" />
            <Reindeer x={110} y={6} />
            <Reindeer x={174} y={2} />
            <Reindeer x={238} y={4} lead />
            {/* sack, Santa, sleigh */}
            <circle cx="22" cy="24" r="13" fill="#8a5a2b" />
            <path d="M34 40c0-16 8-24 18-24s14 10 14 24z" fill="#c92a2a" />
            <circle cx="52" cy="14" r="7" fill="#f2c9a5" />
            <path d="M45 11c1-9 12-11 17-2l-3 3z" fill="#c92a2a" />
            <circle cx="43" cy="8" r="3" fill="#fff" />
            <path d="M46 17c2 10 12 10 13 0z" fill="#fff" />
            <path d="M6 30h20c4 8 14 12 28 12s22-4 24-10c8 2 6 18-8 18H26C12 50 6 42 6 30z" fill="#c92a2a" stroke="#d4a017" strokeWidth="2" />
            <path d="M12 58h62c12 0 14-10 6-12M28 50v8m34-8v8" stroke="#d4a017" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
    </div>
)

const Tree: React.FC<{ x: number, scale: number }> = ({ x, scale }) => (
    <g transform={`translate(${x} 150) scale(${scale})`}>
        <rect x="-6" y="-16" width="12" height="18" fill="#5b3a20" />
        <path d="M0-120L26-80H14L38-50H22L48-14H-48L-22-50H-38L-14-80H-26Z" fill="#12563b" />
        <path d="M0-120L14-98 4-102-4-96-14-98Z" fill="#f4f1ea" />
        <path d="M0-134l4 9h9l-7 6 3 10-9-6-9 6 3-10-7-6h9z" fill="#ffd166" />
        {[[-8, -82], [12, -64], [-18, -42], [20, -32], [-2, -24]].map(([cx, cy], i) => (
            <circle key={i} className="kr-bauble" cx={cx} cy={cy} r="4" fill={BULBS[i % 4]} style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
    </g>
)

const Santa: React.FC = () => (
    <svg viewBox="0 0 140 150" className="w-full h-auto">
        <path d="M20 150c0-40 22-56 50-56s50 16 50 56z" fill="#c92a2a" />
        <rect x="64" y="100" width="12" height="50" fill="#f4f1ea" />
        <g className="kr-wave">
            <path d="M108 118l16-38" stroke="#c92a2a" strokeWidth="17" strokeLinecap="round" />
            <circle cx="126" cy="72" r="10" fill="#14351f" />
        </g>
        <circle cx="70" cy="68" r="30" fill="#f2c9a5" />
        <path d="M40 72c-4 34 14 48 30 48s34-14 30-48c-8 14-18 8-30 8s-22 6-30-8z" fill="#fff" />
        <path d="M70 76c-8-6-20-2-22 6 8 3 18 1 22-3 4 4 14 6 22 3-2-8-14-12-22-6z" fill="#fff" stroke="#dfe6ea" />
        <circle cx="70" cy="72" r="6" fill="#e8877a" />
        <circle cx="59" cy="63" r="3" fill="#222" />
        <circle cx="81" cy="63" r="3" fill="#222" />
        <path d="M40 50C46 14 92 8 112 40l-6 10c-8-10-16-8-20-2z" fill="#c92a2a" />
        <rect x="36" y="44" width="68" height="12" rx="6" fill="#fff" />
        <circle cx="111" cy="47" r="9" fill="#fff" />
    </svg>
)

export const WinterScene: React.FC<{ message: string }> = ({ message }) => (
    <div className="kr-scene">
        <svg viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
            <Tree x={380} scale={0.62} />
            <Tree x={445} scale={0.95} />
            <Tree x={755} scale={1} />
            <Tree x={825} scale={0.6} />
            <Tree x={160} scale={0.8} />
            <Tree x={1050} scale={0.85} />
            <path d="M0 142c120-24 220 6 340 0s210-30 340-8 230 16 340-2 130-8 180 2v36H0z" fill="#f4f1ea" />
        </svg>
        <div className="kr-santa">
            <p className="kr-bubble">{message}</p>
            <div aria-hidden="true"><Santa /></div>
        </div>
    </div>
)

export const SantaHat: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 80 60" className={className} aria-hidden="true">
        <path d="M10 42C16 8 52 2 70 28l-4 8c-8-10-14-6-16 4z" fill="#c92a2a" />
        <rect x="6" y="39" width="54" height="12" rx="6" fill="#fff" />
        <circle cx="70" cy="34" r="8" fill="#fff" />
    </svg>
)
