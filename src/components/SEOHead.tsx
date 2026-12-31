import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { seoConfig } from '../seoConfig';
import { getLocaleMeta } from '../i18n/config';
import { useLocale } from '../i18n/useLocale';

interface SEOHeadProps {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    type?: 'website' | 'article';
    schema?: object;
    noIndex?: boolean;
}

const SEOHead: React.FC<SEOHeadProps> = ({
    title = seoConfig.defaultTitle,
    description = seoConfig.defaultDescription,
    keywords,
    image = seoConfig.defaultImage,
    type = 'website',
    schema,
    noIndex = false
}) => {
    const location = useLocation();
    const { locale, alternates } = useLocale();
    const meta = getLocaleMeta(locale);
    const canonicalUrl = `${seoConfig.baseUrl}${location.pathname}`;

    return (
        <Helmet>
            {/* Declares the page language to browsers, screen readers and search engines.
                Without this, /es/ pages are announced as English. */}
            <html lang={meta.htmlLang} />

            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={canonicalUrl} />
            {noIndex && <meta name="robots" content="noindex, nofollow" />}

            {/* hreflang: only rendered for pages that genuinely have translations,
                so we never point Google at a language version that does not exist. */}
            {alternates.map(alt => (
                <link key={alt.hreflang} rel="alternate" hrefLang={alt.hreflang} href={alt.href} />
            ))}

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={type} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={image} />
            <meta property="og:site_name" content={seoConfig.siteName} />
            <meta property="og:locale" content={meta.ogLocale} />
            {alternates
                .filter(alt => alt.hreflang !== 'x-default' && alt.hreflang !== meta.hreflang)
                .map(alt => (
                    <meta key={alt.hreflang} property="og:locale:alternate" content={getLocaleMeta(alt.hreflang as typeof locale).ogLocale} />
                ))}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
            {seoConfig.twitterHandle && <meta name="twitter:site" content={seoConfig.twitterHandle} />}

            {/* Structured Data */}
            {schema && (
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}
        </Helmet>
    );
};

export default SEOHead;
