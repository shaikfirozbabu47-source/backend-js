import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/navigation/Navbar'

function RootLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }

    const id = hash.slice(1)
    const frameId = window.requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' })
      }
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-page text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
      >
        Skip to main content
      </a>
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <footer className="border-t border-line py-4 text-center text-xs text-muted">
        BackendJS Academy
      </footer>
    </div>
  )
}

export default RootLayout
