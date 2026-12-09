// @ts-check
import { satteri } from '@astrojs/markdown-satteri'
import sitemap from '@astrojs/sitemap'
import svelte from '@astrojs/svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import { SITE_URL } from './src/data/site.ts'

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: SITE_URL,
  // Canonical URLs without trailing slash (`https://danrodd.dev/en`), as before.
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    // ES en "/", EN en "/en" (ADR-003)
    routing: { prefixDefaultLocale: false }
  },
  integrations: [
    svelte(),
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      i18n: { defaultLocale: 'es', locales: { es: 'es-CO', en: 'en-US' } }
    })
  ],
  // Markdown se renderiza tal cual (sin comillas/guiones "tipográficos").
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  vite: {
    plugins: [tailwindcss()]
  }
})
