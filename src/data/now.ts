import type { NowItem } from '../types/site'

/**
 * Estado actual (sección Ahora), como tarjetas de un dashboard.
 * La etiqueta (construyendo/estudiando/…) vive en i18n (labelKey); el valor es plano.
 */
export const NOW: NowItem[] = [
  {
    labelKey: 'nowLabels.building',
    value: 'turnos.tdh.com.co',
    metaKey: 'nowLabels.buildingMeta'
  },
  {
    labelKey: 'nowLabels.studying',
    valueKey: 'nowValues.studying',
    metaKey: 'nowLabels.studyingMeta'
  },
  {
    labelKey: 'nowLabels.exploring',
    value: 'Go · SvelteKit',
    metaKey: 'nowLabels.exploringMeta'
  },
  {
    labelKey: 'nowLabels.improving',
    valueKey: 'nowValues.improving',
    metaKey: 'nowLabels.improvingMeta'
  }
]

/**
 * Extra fields published only in the machine-readable /now.json endpoint
 * (src/pages/now.json.ts). `building` and `exploring` come from NOW above.
 */
export const NOW_PROFILE = {
  updated: '2026-06',
  role: 'Desarrollador Fullstack',
  company: 'Transportes del Huila (TDH)',
  location: 'Neiva, Huila, Colombia',
  studying: 'Ingeniería de Software (5.º semestre) — Politécnico Grancolombiano',
  improving: 'Inglés profesional (lectura sólida, conversacional en progreso)'
} as const
