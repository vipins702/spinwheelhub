// All Amazon affiliate links on the site come from this file. Change a link here and it
// changes on the Secret Santa page and in every blog post.
//
// By default a gift opens an Amazon.com search for `search`. To point it at one product
// instead, paste that product's link into `url` (the tag is added for you).
// Don't write prices next to links: Amazon's rules only allow live prices from Amazon.

export const AMAZON_TAG = 'gorideforgeus-20'
export const AMAZON_DISCLOSURE = 'As an Amazon Associate I earn from qualifying purchases. Gift links go to Amazon.com and cost you nothing extra.'

interface Product {
    search: string
    url?: string
}

export const products = {
    'candle-set': { search: 'mini scented candle gift set' },
    'coworker-mug': { search: 'funny coworker mug' },
    'mug-warmer': { search: 'coffee mug warmer' },
    'fuzzy-socks': { search: 'fuzzy socks gift' },
    'beanie': { search: 'winter beanie' },
    'cocoa-kit': { search: 'hot cocoa gift set' },
    'claw-clips': { search: 'claw clips and scrunchies set' },
    'jewelry-case': { search: 'travel jewelry case' },
    'puzzle': { search: 'mini jigsaw puzzle' },
    'pens-notebook': { search: 'pen and notebook gift set' },
    'desk-plant': { search: 'small desk plant' },
    'coffee-sampler': { search: 'coffee and tea sampler gift set' },
    'snack-box': { search: 'snack box gift' },
    'phone-stand': { search: 'desk phone stand' },
    'hand-cream': { search: 'unscented hand cream gift set' },
    'tumbler': { search: 'insulated tumbler' },
    'candle': { search: 'vanilla scented candle' },
    'throw-blanket': { search: 'cozy throw blanket' },
    'hot-sauce': { search: 'hot sauce gift set' },
    'multi-tool': { search: 'pocket flashlight' },
    'wool-socks': { search: 'merino wool socks' },
    'card-game': { search: 'quick card game' },
    'coffee-beans': { search: 'whole bean coffee gift' },
    'jerky': { search: 'beef jerky gift box' },
    'chocolate': { search: 'chocolate gift box' },
    'heated-blanket': { search: 'heated throw blanket' },
    'party-game': { search: 'party card game for adults' },
    'waffle-maker': { search: 'mini waffle maker' },
    'burrito-blanket': { search: 'burrito tortilla blanket' },
    'toilet-golf': { search: 'toilet golf game gag gift' },
    'singing-fish': { search: 'singing fish wall plaque' },
    'desk-vacuum': { search: 'mini desk vacuum' },
    'sunset-lamp': { search: 'sunset projection lamp' },
    'desk-punching-bag': { search: 'desktop punching bag' },
    'neck-massager': { search: 'neck and shoulder massager with heat' }
} satisfies Record<string, Product>

export type ProductKey = keyof typeof products

export const amazonUrl = (key: ProductKey) => {
    const product: Product = products[key]
    const link = new URL(product.url || `https://www.amazon.com/s?k=${encodeURIComponent(product.search)}`)
    link.searchParams.set('tag', AMAZON_TAG)
    return link.toString()
}

// Gift card grid for blog post HTML
export const giftCards = (items: { key: ProductKey, emoji: string, name: string, note: string }[]) =>
    `<div class="gift-grid">${items.map(g => `<a class="gift-card" data-gift="${g.key}" href="${amazonUrl(g.key).replace(/&/g, '&amp;')}" target="_blank" rel="sponsored nofollow noopener"><span class="gift-emoji" aria-hidden="true">${g.emoji}</span><span class="gift-name">${g.name}</span><span class="gift-note">${g.note}</span><span class="gift-btn">See on Amazon ↗</span></a>`).join('')}</div>`

// For blog post HTML
export const shop = (key: ProductKey) =>
    ` <a class="shop" data-gift="${key}" href="${amazonUrl(key).replace(/&/g, '&amp;')}" target="_blank" rel="sponsored nofollow noopener">See on Amazon</a>`
