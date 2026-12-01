import { useCallback, useEffect, useState } from 'react'
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
  resolveTheme,
  saveStoredTheme,
} from '../utils/theme'

const THEME_SYNC_EVENT = 'backendjs-theme-change'

export function useTheme() {
  const [theme, setThemeState] = useState(() => getStoredTheme())
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  )

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleMediaChange = (event) => {
      setSystemDark(event.matches)
      if (theme === 'system') {
        applyTheme('system')
      }
    }

    const handleStorage = (event) => {
      if (event.key === THEME_STORAGE_KEY) {
        const next = getStoredTheme()
        setThemeState(next)
        applyTheme(next)
      }
    }

    const handleSync = (event) => {
      const next = event.detail || getStoredTheme()
      setThemeState(next)
    }

    mediaQuery.addEventListener('change', handleMediaChange)
    window.addEventListener('storage', handleStorage)
    window.addEventListener(THEME_SYNC_EVENT, handleSync)

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener(THEME_SYNC_EVENT, handleSync)
    }
  }, [theme])

  const resolvedTheme =
    theme === 'system' ? (systemDark ? 'dark' : 'light') : resolveTheme(theme)

  const setTheme = useCallback((nextTheme) => {
    saveStoredTheme(nextTheme)
    applyTheme(nextTheme)
    setThemeState(nextTheme)
    window.dispatchEvent(new CustomEvent(THEME_SYNC_EVENT, { detail: nextTheme }))
  }, [])

  const toggleTheme = useCallback(() => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark'
    setTheme(next)
  }, [resolvedTheme, setTheme])

  return {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
  }
}
