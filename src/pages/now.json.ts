import type { APIRoute } from 'astro'
import { NOW, NOW_PROFILE } from '../data/now'

/** /now.json (también /now vía rewrite de Netlify): estado actual, machine-readable. */
export const GET: APIRoute = () => {
  const { updated, role, company, location, studying, improving } = NOW_PROFILE
  const value = (labelKey: string) => NOW.find((item) => item.labelKey === labelKey)?.value
  return new Response(
    `${JSON.stringify(
      {
        updated,
        role,
        company,
        location,
        building: value('nowLabels.building'),
        studying,
        exploring: value('nowLabels.exploring'),
        improving
      },
      null,
      2
    )}\n`,
    {
      headers: { 'Content-Type': 'application/json' }
    }
  )
}
