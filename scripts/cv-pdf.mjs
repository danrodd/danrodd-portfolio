// Prints cv/cv-danrodd.html to public/cv.pdf with the local Chrome/Edge, without the
// browser's header/footer (which used to leak the local file path and print date).
// ponytail: relies on a locally installed browser; set CHROME_PATH if it isn't found.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
]
const browser = candidates.find((path) => path && existsSync(path))
if (!browser) {
  console.error('cv:pdf: no Chrome/Edge found; set CHROME_PATH')
  process.exit(1)
}

const out = resolve('public/cv.pdf')
execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--print-to-pdf=${out}`,
  pathToFileURL(resolve('cv/cv-danrodd.html')).href
])
console.log(`cv:pdf: wrote ${out}`)
