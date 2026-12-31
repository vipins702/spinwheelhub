
import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream, readFileSync } from 'fs';
import { execSync } from 'child_process';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Fix for __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Import data sources
// Note: In a real node script running in TS context we might need ts-node, 
// but for simplicity we will duplicate the data reading or assume build artifacts.
// For now, we'll hardcode the "dynamic" reading by importing the raw data files or mocking 
// since we can't easily import TS files in a raw JS script without compilation.
// STRATEGY: We will read the source files as text or JSON if possible, but since they are TS, 
// we will rely on a shared JSON or just define the static list here for the script to stay simple.
// BETTER APPROACH for avoiding duplication: We will make this script robust.

const BASE_URL = 'https://spinwheelhub.org';

// Which pages exist in which language. Same file the app reads, so the sitemap can
// never advertise a translation the site does not serve.
const TRANSLATIONS = JSON.parse(
    readFileSync(resolve(__dirname, '../src/i18n/translations.json'), 'utf8')
);

const HREFLANG = { en: 'en', es: 'es' };

// Google uses <lastmod> to decide what to re-crawl and ignores changefreq/priority.
// The commit date is an honest answer to "when did this content last change?" and it does not
// stamp every URL as "changed today" on every deploy, which Google learns to distrust.
const lastMod = (() => {
    try {
        return execSync('git log -1 --format=%cI', { encoding: 'utf8' }).trim();
    } catch {
        return new Date().toISOString();
    }
})();

// Static Routes
const links = [
    { url: '/', changefreq: 'daily', priority: 1.0 },
    { url: '/about', changefreq: 'monthly', priority: 0.5 },
    { url: '/contact', changefreq: 'monthly', priority: 0.5 },
    { url: '/blog', changefreq: 'daily', priority: 0.8 },
    { url: '/custom-wheel-of-names', changefreq: 'weekly', priority: 0.9 },
    { url: '/wheel-of-names', changefreq: 'weekly', priority: 0.9 },
    { url: '/calculators', changefreq: 'weekly', priority: 0.9 },
    { url: '/class-spinner', changefreq: 'weekly', priority: 0.9 },
    { url: '/baby-name-wheel', changefreq: 'monthly', priority: 0.6 },
    { url: '/number-wheel', changefreq: 'weekly', priority: 0.9 },
    { url: '/team-generator', changefreq: 'weekly', priority: 0.9 },
    { url: '/secret-santa', changefreq: 'weekly', priority: 0.9 },
    { url: '/secret-santa-questionnaire', changefreq: 'weekly', priority: 0.8 },
    { url: '/rock-paper-scissors', changefreq: 'weekly', priority: 0.8 },
    { url: '/giveaway', changefreq: 'weekly', priority: 0.9 },
    { url: '/random-trivia-generator', changefreq: 'weekly', priority: 0.9 },
    { url: '/random-noun-generator', changefreq: 'weekly', priority: 0.9 },
    { url: '/hub', changefreq: 'daily', priority: 0.9 },
    { url: '/privacy', changefreq: 'yearly', priority: 0.3 },
    { url: '/terms', changefreq: 'yearly', priority: 0.3 },
];

// Read slugs straight from the TS data files so new wheels and posts are never missed.
// Matches lines like `id: 'yes-no',` or `slug: "my-post",` at the start of an object field.
const readSlugs = (relPath, field, prefix = '') => {
    const source = readFileSync(resolve(__dirname, relPath), 'utf8');
    const pattern = new RegExp(`^\\s*(?:\\{\\s*)?${field}:\\s*['"]${prefix}([a-z0-9-]+)['"]`, 'gm');
    const slugs = [...source.matchAll(pattern)].map(m => m[1]);
    if (slugs.length === 0) throw new Error(`No ${field} values found in ${relPath}`);
    return slugs;
};

readSlugs('../src/data/tools.ts', 'path', '/').forEach(slug => {
    links.push({ url: `/${slug}`, changefreq: 'monthly', priority: 0.8 });
});

const wheelCategories = readSlugs('../src/data/wheelTemplates.ts', 'id');

// Wheels with their own top-level URL declare `path:` on the line right after `id:`.
// Their old /wheel/{id} address 301s (vercel.json), so only the new URL goes in the sitemap.
const wheelSource = readFileSync(resolve(__dirname, '../src/data/wheelTemplates.ts'), 'utf8');
const wheelPaths = Object.fromEntries(
    [...wheelSource.matchAll(/^\s*id:\s*['"]([a-z0-9-]+)['"],\s*\n\s*path:\s*['"](\/[a-z0-9-]+)['"]/gm)].map(m => [m[1], m[2]])
);

wheelCategories.forEach(slug => {
    links.push({ url: wheelPaths[slug] || `/wheel/${slug}`, changefreq: 'weekly', priority: 0.8 });
});

const blogPosts = [...readSlugs('../src/data/santaPosts.ts', 'slug'), ...readSlugs('../src/data/blogPosts.ts', 'slug')];

blogPosts.forEach(slug => {
    links.push({ url: `/blog/${slug}`, changefreq: 'monthly', priority: 0.7 });
});

async function generateSitemap() {
    // xhtml is required for the hreflang alternates below; the other namespaces stay off
    const sitemap = new SitemapStream({ hostname: BASE_URL, xmlns: { news: false, xhtml: true, image: false, video: false } });
    const path = resolve(__dirname, '../public/sitemap.xml');
    const writeStream = createWriteStream(path);

    sitemap.pipe(writeStream);

    for (const link of links) {
        const byLocale = TRANSLATIONS[link.url];

        // A translated page is its own canonical URL and carries the full alternate set
        const alternates = byLocale
            ? Object.entries({ en: link.url, ...byLocale })
                .filter(([, path]) => Boolean(path))
                .map(([code, path]) => ({ lang: HREFLANG[code] || code, url: `${BASE_URL}${path}` }))
            : [];

        // x-default tells Google which version to serve when no language matches
        if (alternates.length) alternates.push({ lang: 'x-default', url: `${BASE_URL}${link.url}` });

        sitemap.write({ lastmod: lastMod, ...link, links: alternates.length ? alternates : undefined });

        // One entry per translation, each listing the same alternate set
        for (const path of Object.values(byLocale || {}).filter(Boolean)) {
            sitemap.write({ url: path, changefreq: link.changefreq, priority: link.priority, lastmod: lastMod, links: alternates });
        }
    }
    sitemap.end();

    await streamToPromise(sitemap);
    console.log('✅ Sitemap compiled successfully to public/sitemap.xml');
}

generateSitemap().catch(console.error);
