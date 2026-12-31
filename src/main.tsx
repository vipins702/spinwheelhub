
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import { Analytics } from '@vercel/analytics/react'
import App from './App.tsx'
import { tools } from './data/tools'
import { loadCalculators } from './pages/calculators/load'
import VisitTracker from './components/VisitTracker'
import RouteAnalytics from './components/RouteAnalytics'
import InstallPrompt from './components/InstallPrompt'
import './index.css'

// Wheels embedded on other sites skip the install prompt, analytics, visit tracking and service worker
const isEmbed = window.location.pathname.startsWith('/embed/')

// Register the service worker (enables install / add-to-home-screen)
if (!isEmbed && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => { })
  })
}

const start = () => ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        {!isEmbed && <VisitTracker />}
        {!isEmbed && <RouteAnalytics />}
        <App />
        {!isEmbed && <InstallPrompt />}
        {!isEmbed && <Analytics />}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)

// On a calculator page, wait for its code so the prerendered page stays visible until it can be used
const path = window.location.pathname.replace(/\/+$/, '')
if (path === '/calculators' || tools.some(t => t.path === path)) loadCalculators().then(start, start)
else start()
