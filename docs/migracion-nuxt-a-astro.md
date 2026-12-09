# Migración Nuxt 4 → Astro 7 + Svelte 5

Análisis rápido de la migración del portafolio (rama `feat/astro-svelte-migration`, diciembre 2026).
La decisión se registró como ADR-006; la sección de ADRs se retiró del sitio en diciembre 2026.

**Por qué:** el sitio es contenido estático, pero Nuxt enviaba un framework de aplicación completo
al navegador. Astro entrega HTML y solo hidrata lo que es interactivo (islas).

## Resultados medidos

Todas las cifras salen del build real de cada versión (misma máquina, mismo contenido).
Nuxt se midió sobre la rama `development`; Astro sobre esta rama.

| Métrica | Nuxt 4 | Astro 7 + Svelte 5 | Cambio |
|---|---:|---:|---:|
| JS que carga la home (gzip) | 116,5 KB (5 scripts) | 22,4 KB + 3,4 KB inline | **−78 %** |
| JS referenciado directo por el HTML (gzip) | 116,5 KB | 3,8 KB | −97 % |
| Archivos `.js` en el output | 34 | 9 | −74 % |
| Archivos totales en el output | 107 | 43 | −60 % |
| Peso total del output | 4,7 MB | 1,2 MB | −75 % |
| Tiempo de build | 40–46 s | 5 s | **~8× más rápido** |
| Dependencias directas (prod + dev) | 14 + 5 | 11 + 4 | −4 |
| Paquetes en `pnpm-lock.yaml` | 1.247 | 364 | −71 % |
| `node_modules` | 540 MB | 371 MB | −31 % |
| HTML de la home (gzip) | 11,9 KB | 13,9 KB | +17 % ⚠️ |
| Líneas de código fuente | 1.941 | 2.173 | +12 % ⚠️ |

**Lectura de los ⚠️**
- El HTML pesa un poco más porque el texto de los casos ahora viene en el documento (oculto hasta
  abrirlo) en vez de inyectarse por JS. Es un intercambio deliberado: +2 KB de HTML a cambio de
  −94 KB de JS, y el contenido queda indexable.
- Hay más líneas porque lo que antes resolvían módulos de Nuxt (SEO, i18n, color-mode) ahora es
  código propio y explícito.

## Qué se reemplazó por qué

| Pieza | Antes (Nuxt) | Después (Astro) |
|---|---|---|
| Contenido (about, casos, ADRs) | `@nuxt/content` (SQLite WASM) | Content collections (glob + zod), mismos `.md` |
| i18n `/` y `/en` | `@nuxtjs/i18n` | i18n nativo de Astro + helper `t()` sobre los mismos JSON |
| Redirección por idioma | módulo i18n + cookie | script inline, respeta la cookie `danrodd-lang` |
| SEO (canonical, hreflang, OG, JSON-LD) | `nuxt-seo-utils` | `BaseLayout` escrito a mano |
| Imagen OG | `nuxt-og-image` (satori + resvg) | PNG estático por idioma |
| Sitemap | `@nuxtjs/sitemap` | `@astrojs/sitemap` (+ 301 desde las URLs viejas) |
| Tema claro/oscuro | `@nuxtjs/color-mode` | script inline antes del primer render |
| Fuentes | `@nuxt/fonts` | Fontsource (self-hosted) |
| Paleta ⌘K | componente Vue | **única isla Svelte** |
| HUD, scroll-spy, nav móvil, toggles | componentes Vue | `<script>` plano en `.astro` |
| `now.json` / `adrs.json` | archivos escritos a mano (se desincronizaban) | endpoints generados desde los datos |

## Contras asumidos

- El portafolio deja de demostrar Vue/Nuxt en su propio código.
- SEO e i18n pasan a ser responsabilidad nuestra: el smoke test (`pnpm test`) verifica canonical,
  hreflang y que no se filtre español en `/en`.
- Cambios menores de comportamiento: cerrar un caso ya no anima la salida; el 404 es estático
  (no hay página de error 500).
- Las reglas nuevas de Netlify (301 del sitemap, 404 en inglés) solo se pueden validar en un
  deploy preview.

## Cómo reproducir las cifras

```bash
pnpm build                       # tiempo de build y carpeta dist/
du -sk dist                      # peso total
find dist -name '*.js' | wc -l   # archivos JS
gzip -c dist/index.html | wc -c  # HTML de la home
```

Para Nuxt, lo mismo sobre `development` con `pnpm generate` y la carpeta `.output/public`.
