import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Search, Sun, Terminal, X } from 'lucide-react'
import { MAIN_NAV_LINKS } from '../../data/navigation'
import { useTheme } from '../../hooks/useTheme'
import SearchDialog from './SearchDialog'

function navLinkClass({ isActive }) {
  return `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-accent-subtle text-accent-text'
      : 'text-secondary hover:bg-subtle hover:text-primary'
  }`
}

function getShortcutLabel() {
  if (typeof navigator === 'undefined') {
    return 'Ctrl K'
  }
  return /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent)
    ? '⌘K'
    : 'Ctrl K'
}

function Navbar() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const shortcutLabel = getShortcutLabel()

  const closeMobileMenu = () => setMobileMenuOpen(false)

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-page/95">
        <div className="mx-auto flex h-header max-w-docs items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-2.5 font-semibold tracking-tight text-primary transition-colors hover:text-accent-text"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface text-accent">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="truncate">BackendJS Academy</span>
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 md:flex"
            >
              {MAIN_NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={navLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search documentation"
              className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-surface px-2.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-primary sm:w-44 sm:justify-between lg:w-56"
            >
              <span className="flex items-center gap-2">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Search...</span>
              </span>
              <kbd className="hidden rounded border border-line bg-page px-1.5 py-0.5 text-[10px] font-medium text-muted sm:inline">
                {shortcutLabel}
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={resolvedTheme === 'dark'}
              title={
                resolvedTheme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              aria-label={
                resolvedTheme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-secondary transition-colors hover:bg-subtle hover:text-primary"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-secondary transition-colors hover:bg-subtle hover:text-primary md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-primary-nav"
            aria-label="Mobile navigation"
            className="border-t border-line bg-page px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {MAIN_NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMobileMenu}
                  className={navLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

export default Navbar
