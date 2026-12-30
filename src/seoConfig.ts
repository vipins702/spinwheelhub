export const seoConfig = {
    baseUrl: 'https://spinwheelhub.org',
    siteName: 'SpinWheelHub',
    defaultTitle: 'Spin the Wheel — Free Online Wheel Spinner | SpinWheelHub',
    defaultDescription: 'Spin the wheel to make decisions instantly. Free online wheel spinner for picking names, winners and choices — for classrooms, giveaways, games and more.',
    twitterHandle: '@spinwheelhub',
    // Branded card, served from /public. Every page shares it until a page passes its own `image`.
    defaultImage: 'https://spinwheelhub.org/og-image.png',
    organizationSchema: {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "SpinWheelHub",
        "url": "https://spinwheelhub.org",
        // Must be a real file: this pointed at a missing /logo.png, so Google had no valid logo.
        "logo": "https://spinwheelhub.org/logo.png",
        "sameAs": []
    }
};
