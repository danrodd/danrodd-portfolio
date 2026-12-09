// Smoke test over the static build (`pnpm generate`): both locales exist and
// /en does not leak Spanish strings that come from app/data.
import { readFileSync } from 'node:fs'

const read = (p) => readFileSync(`.output/public/${p}`, 'utf8')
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
if (!process.exitCode) console.log('smoke: ok')
