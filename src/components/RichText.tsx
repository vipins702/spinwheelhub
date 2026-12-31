import React from 'react'
import { Link } from 'react-router-dom'

// Page copy uses two bits of shorthand: [link text](/path) and **bold**.
// Kept in one place so every section renders links the same way.

const PATTERN = /(\[[^\]]+\]\(\/[^)]*\)|\*\*[^*]+\*\*)/g

interface RichTextProps {
    text: string
    linkClassName?: string
}

export const RichText: React.FC<RichTextProps> = ({
    text,
    linkClassName = 'text-purple-600 font-semibold hover:underline',
}) => (
    <>
        {text.split(PATTERN).map((part, i) => {
            const link = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/)
            if (link) {
                return (
                    <Link key={i} to={link[2]} className={linkClassName}>
                        {link[1]}
                    </Link>
                )
            }
            const bold = part.match(/^\*\*([^*]+)\*\*$/)
            if (bold) {
                return (
                    <strong key={i} className="font-semibold text-gray-900">
                        {bold[1]}
                    </strong>
                )
            }
            return <React.Fragment key={i}>{part}</React.Fragment>
        })}
    </>
)

export default RichText
