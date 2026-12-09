import type { APIRoute } from 'astro'
import { NOW_PROFILE } from '../data/now'
import { t } from '../i18n'

/** /now.json (también /now vía rewrite de Netlify): estado actual, machine-readable. */
export const GET: APIRoute = () => {
  const { updated, role, company, location, studying, improving } = NOW_PROFILE
  const focus = (key: string) =>
    `${t('es', `nowValues.${key}`)} — ${t('es', `nowLabels.${key}Meta`)}`
  return new Response(
    `${JSON.stringify(
      {
        updated,
        role,
        company,
        location,
        designing: focus('designing'),
        applying: focus('applying'),
        studying,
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
