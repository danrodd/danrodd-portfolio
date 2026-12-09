// Smoke test over the static build (`pnpm build` → dist/): both locales exist,
// /en does not leak Spanish strings that come from src/data, each home page
// carries canonical + hreflang alternates, and no Nuxt leftovers remain.
import { readFileSync } from 'node:fs'

const read = (p) => readFileSync(`dist/${p}`, 'utf8')
const es = read('index.html')
const en = read('en/index.html')
const fail = (msg) => {
  console.error(`smoke: ${msg}`)
  process.exitCode = 1
}

if (!es.includes('lang="es')) fail('/ is not Spanish')
if (!en.includes('lang="en')) fail('/en is not English')
for (const leak of ['— Hoy', 'Inglés', 'Ver CV', 'VPN híbrida']) {
  if (en.includes(leak)) fail(`/en contains "${leak}"`)
}

const SITE = 'https://danrodd.dev'
const pages = { '/': [es, SITE], '/en': [en, `${SITE}/en`] }
for (const [route, [html, canonical]] of Object.entries(pages)) {
  if (!html.includes(`<link rel="canonical" href="${canonical}">`)) {
    fail(`${route} lacks canonical ${canonical}`)
  }
  for (const [lang, href] of [
    ['x-default', SITE],
    ['es', SITE],
    ['en', `${SITE}/en`]
  ]) {
    if (!html.includes(`<link rel="alternate" href="${href}" hreflang="${lang}">`)) {
      fail(`${route} lacks hreflang ${lang}`)
    }
  }
  if (html.includes('/_nuxt/')) fail(`${route} references /_nuxt/`)
}
if (!process.exitCode) console.log('smoke: ok')
