export interface PageText {
  path: string
  h1: string
  intro: string
  seoTitle: string
  description: string
  keywords: string
  hero: [id: number, alt: string]
  // Small markdown: ## heading, - list, 1. list, **bold**, [link](/path), and !! photoId | alt | caption
  body: string
  faqs: [question: string, answer: string][]
}

export const photo = (id: number, w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

const inline = (t: string) => t
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
  .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '<a href="$2">$1</a>')

export const toHtml = (body: string) => body.trim().split(/\n\s*\n/).map(block => {
  const lines = block.split('\n')
  const out: string[] = []
  while (lines.length) {
    const l = lines[0]
    if (l.startsWith('## ')) out.push(`<h2>${lines.shift()!.slice(3)}</h2>`)
    else if (l.startsWith('!! ')) {
      const [id, alt, caption] = lines.shift()!.slice(3).split('|').map(s => s.trim())
      out.push(`<figure><img src="${photo(Number(id), 900)}" alt="${alt}" loading="lazy" decoding="async" width="900" height="600" /><figcaption>${caption}</figcaption></figure>`)
    } else if (/^(- |\d+\. )/.test(l)) {
      const tag = l.startsWith('- ') ? 'ul' : 'ol'
      const items: string[] = []
      while (lines.length && /^(- |\d+\. )/.test(lines[0])) items.push(`<li>${inline(lines.shift()!.replace(/^(- |\d+\. )/, ''))}</li>`)
      out.push(`<${tag}>${items.join('')}</${tag}>`)
    } else out.push(`<p>${inline(lines.shift()!)}</p>`)
  }
  return out.join('')
}).join('\n')
