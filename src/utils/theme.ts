import { THEME_STORAGE_KEY } from '../data/site'

/**
 * Flips the resolved color mode (`.dark`/`.light` on <html>) and persists the
 * explicit preference. The initial class is set before paint by the inline
 * script in BaseLayout, which reads the same storage key.
 */
export function toggleTheme() {
  const root = document.documentElement
  const next = root.classList.contains('dark') ? 'light' : 'dark'
  root.classList.remove('dark', 'light')
  root.classList.add(next)
  localStorage.setItem(THEME_STORAGE_KEY, next)
}
