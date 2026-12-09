import type { NowItem } from '../types/site'

/**
 * Estado actual (sección Ahora), como tarjetas de un dashboard.
 * Etiqueta, valor y meta viven en i18n (labelKey/valueKey/metaKey).
 */
export const NOW: NowItem[] = [
  {
    labelKey: 'nowLabels.designing',
    valueKey: 'nowValues.designing',
    metaKey: 'nowLabels.designingMeta'
  },
  {
    labelKey: 'nowLabels.applying',
    valueKey: 'nowValues.applying',
    metaKey: 'nowLabels.applyingMeta'
  },
  {
    labelKey: 'nowLabels.studying',
    valueKey: 'nowValues.studying',
    metaKey: 'nowLabels.studyingMeta'
  },
  {
    labelKey: 'nowLabels.improving',
    valueKey: 'nowValues.improving',
    metaKey: 'nowLabels.improvingMeta'
  }
]

/** Extra fields published only in the machine-readable /now.json endpoint. */
export const NOW_PROFILE = {
  updated: '2026-12',
  role: 'Desarrollador Fullstack',
  company: 'Transportes del Huila (TDH)',
  location: 'Neiva, Huila, Colombia',
  studying: 'Ingeniería de Software — Politécnico Grancolombiano',
  improving: 'Inglés profesional (lectura sólida, conversacional en progreso)'
} as const
