import { getCollection } from 'astro:content'
import type { APIRoute } from 'astro'

/** /adrs.json (también /adrs vía rewrite de Netlify): ADRs del sitio, desde content/adrs/es. */
export const GET: APIRoute = async () => {
  const adrs = (await getCollection('adrs', (entry) => entry.data.locale === 'es'))
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ data }) => ({
      id: data.code,
      title: data.title,
      status: data.status,
      // "2026 · 05" → "2026-05"
      date: data.date.replace(/\s*·\s*/, '-')
    }))
  return new Response(`${JSON.stringify({ adrs }, null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json' }
  })
}
