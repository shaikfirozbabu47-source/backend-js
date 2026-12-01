export const THEME_STORAGE_KEY = 'backendjs-theme'

export function getStoredTheme() {
  if (typeof window === 'undefined') {
    return 'system'
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored
    }
  } catch {
    return 'system'
  }

  return 'system'
}

export function saveStoredTheme(theme) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    if (theme === 'system') {
      window.localStorage.removeItem(THEME_STORAGE_KEY)
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function resolveTheme(theme) {
  if (theme === 'light' || theme === 'dark') {
    return theme
  }

  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark'
  }

  return 'light'
}

export function applyTheme(theme) {
  const resolved = resolveTheme(theme)

  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.classList.toggle('dark', resolved === 'dark')
    root.dataset.theme = resolved
    root.style.colorScheme = resolved
  }

  return resolved
}

export function initTheme() {
  return applyTheme(getStoredTheme())
}
