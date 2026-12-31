import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// GA4 records one page_view when gtag('config') runs, and never again: this is a
// single-page app, so every in-app navigation was invisible in GA4 while showing up
// in Search Console. index.html now configures the tag with send_page_view:false and
// this component reports each route, so nothing is counted twice.

const gtagOf = () => (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag

const RouteAnalytics: React.FC = () => {
    const { pathname, search } = useLocation()
    const sent = useRef<string | null>(null)

    useEffect(() => {
        if (window.location.hostname !== 'spinwheelhub.org') return

        const page = `${pathname}${search}`
        if (sent.current === page) return
        sent.current = page

        // Let Helmet finish writing the new <title> and lang before we read them
        const id = window.setTimeout(() => {
            const gtag = gtagOf()
            if (typeof gtag !== 'function') return
            gtag('event', 'page_view', {
                page_location: window.location.href,
                page_path: page,
                page_title: document.title,
                // Lets you compare the English and Spanish pages inside GA4
                page_language: document.documentElement.lang || 'en',
            })
        }, 0)

        return () => window.clearTimeout(id)
    }, [pathname, search])

    return null
}

export default RouteAnalytics
