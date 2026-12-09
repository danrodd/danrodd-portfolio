import en from './en.json'
import es from './es.json'

export const LOCALES = ['es', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'es'

/** BCP 47 tag per locale, used for <html lang>, hreflang and og:locale. */
export const LANGUAGE_TAGS: Record<Locale, string> = { es: 'es-CO', en: 'en-US' }

const MESSAGES: Record<Locale, unknown> = { es, en }

/**
 * Resolves a dotted key (`nav.about`) for a locale. `{name}` placeholders are
 * replaced from `params`. Missing keys fall back to the key itself.
 */
export function t(locale: Locale, key: string, params?: Record<string, string>): string {
  let node: unknown = MESSAGES[locale]
  for (const part of key.split('.')) {
    node = (node as Record<string, unknown> | undefined)?.[part]
  }
  if (typeof node !== 'string') return key
  return params ? node.replace(/\{(\w+)\}/g, (m, name: string) => params[name] ?? m) : node
}

/** Path of the home page for a locale (`/` for the default, `/en` otherwise). */
export const homePath = (locale: Locale) => (locale === DEFAULT_LOCALE ? '/' : `/${locale}`)

export const otherLocale = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es')
