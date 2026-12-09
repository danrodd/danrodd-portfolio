// URL canónica del sitio. Fuente única para canonical/OG, hreflang y el sitemap
// (astro.config.mjs la importa también).
export const SITE_URL = 'https://danrodd.dev'

export const SITE_NAME = 'Daniel Andrés Rodríguez'

// Prefijo de marca para todo lo que el sitio persista en el navegador
// (localStorage y cookies). Convención: `danrodd-<clave>`.
export const STORAGE_PREFIX = 'danrodd'
export const THEME_STORAGE_KEY = `${STORAGE_PREFIX}-theme` // localStorage
export const LANG_COOKIE = `${STORAGE_PREFIX}-lang` // cookie

export const SITE_DOMAIN = new URL(SITE_URL).hostname
