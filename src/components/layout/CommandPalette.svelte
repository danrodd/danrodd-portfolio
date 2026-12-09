<script lang="ts">
/**
 * Command palette (⌘K): modal de búsqueda de acciones (isla Svelte).
 * - Atajo global ⌘/Ctrl+K para abrir/cerrar; el botón del HUD dispara el
 *   evento `cmdk:toggle` sobre window (estado compartido).
 * - Lista filtrable de comandos: ir a sección, cambiar tema/idioma, copiar email, CV.
 * - Navegable con ↑/↓/Enter; Esc cierra. Accesible (role dialog, foco al abrir).
 */
import { tick } from 'svelte'
import { cubicOut } from 'svelte/easing'
import type { TransitionConfig } from 'svelte/transition'
import { CONTACT } from '../../data/contact'
import { scrollToSection } from '../../utils/scroll'
import { toggleTheme } from '../../utils/theme'

interface Labels {
  title: string
  placeholder: string
  empty: string
  navigate: string
  run: string
  close: string
  toggleTheme: string
  switchLang: string
  copyEmail: string
  downloadCv: string
}

interface Props {
  labels: Labels
  sections: { id: string; label: string }[]
  /** Home path of the other locale (language switch). */
  altHref: string
}

const { labels, sections, altHref }: Props = $props()

interface Command {
  id: string
  label: string
  action: () => void
}

const commands: Command[] = $derived([
  ...sections.map((s) => ({
    id: `go-${s.id}`,
    label: s.label,
    action: () => scrollToSection(s.id)
  })),
  { id: 'theme', label: labels.toggleTheme, action: toggleTheme },
  { id: 'lang', label: labels.switchLang, action: () => window.location.assign(altHref) },
  {
    id: 'email',
    label: labels.copyEmail,
    action: () => navigator.clipboard?.writeText(CONTACT.email)
  },
  { id: 'cv', label: labels.downloadCv, action: () => window.open(CONTACT.cv, '_blank') }
])

let isOpen = $state(false)
let query = $state('')
let selected = $state(0)
let inputEl = $state<HTMLInputElement | null>(null)
let panelEl = $state<HTMLDivElement | null>(null)
let triggerEl: HTMLElement | null = null

const filtered = $derived.by(() => {
  const q = query.trim().toLowerCase()
  return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands
})

const listboxId = 'cmdk-listbox'
const optionId = (id: string) => `cmdk-opt-${id}`
const activedescendant = $derived.by(() => {
  const cmd = filtered[selected]
  return cmd ? optionId(cmd.id) : undefined
})

// Al abrir: limpia la búsqueda, resetea selección y enfoca el input.
// Al cerrar: restaura el foco al elemento que lo tenía antes de abrir.
async function open() {
  triggerEl = document.activeElement as HTMLElement | null
  query = ''
  selected = 0
  isOpen = true
  await tick()
  inputEl?.focus()
}

async function close() {
  isOpen = false
  await tick()
  triggerEl?.focus()
  triggerEl = null
}

const toggle = () => (isOpen ? close() : open())

// El botón del HUD (fuera de la isla) abre/cierra vía este evento.
$effect(() => {
  window.addEventListener('cmdk:toggle', toggle)
  return () => window.removeEventListener('cmdk:toggle', toggle)
})

const move = (delta: number) => {
  const n = filtered.length
  if (n) selected = (selected + delta + n) % n
}

const run = (cmd: Command) => {
  cmd.action()
  close()
}

function onInput(e: Event) {
  query = (e.currentTarget as HTMLInputElement).value
  // Reinicia la selección cuando cambia el filtro para no quedar fuera de rango.
  selected = 0
}

function onInputKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    move(1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    move(-1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const cmd = filtered[selected]
    if (cmd) run(cmd)
  } else if (e.key === 'Escape') {
    close()
  }
}

// Atajo global ⌘/Ctrl+K (preventDefault para ganarle al buscador del navegador).
function onWindowKeydown(e: KeyboardEvent) {
  if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    toggle()
  }
}

// Focus trap: Tab / Shift+Tab cycle within focusable panel elements.
function handleFocusTrap(e: KeyboardEvent) {
  if (e.key !== 'Tab' || !panelEl) return
  const els = Array.from(
    panelEl.querySelectorAll<HTMLElement>('input, button, [href], [tabindex]:not([tabindex="-1"])')
  )
  const first = els.at(0)
  const last = els.at(-1)
  if (!first || !last) return
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

// Transiciones: fondo (opacidad + desenfoque) y panel (fade + leve descenso).
// Respetan prefers-reduced-motion.
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function backdropFade(_node: Element): TransitionConfig {
  return {
    duration: reducedMotion() ? 0 : 240,
    css: (t) => `opacity: ${t}; backdrop-filter: blur(${6 * t}px)`
  }
}

function panelIn(_node: Element): TransitionConfig {
  return {
    duration: reducedMotion() ? 0 : 200,
    easing: cubicOut,
    css: (t, u) => `opacity: ${t}; transform: translateY(${-8 * u}px) scale(${0.98 + 0.02 * t})`
  }
}
</script>

<svelte:window onkeydown={onWindowKeydown} />

{#if isOpen}
  <div class="fixed inset-0 z-[200] flex items-start justify-center px-4">
    <!-- Fondo -->
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div class="cmdk-backdrop absolute inset-0" onclick={close} transition:backdropFade></div>

    <!-- Panel -->
    <div
      bind:this={panelEl}
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
    tabindex="-1"
      class="cmdk-panel relative mt-[12vh] w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-paper shadow-2xl"
      onkeydown={handleFocusTrap}
      transition:panelIn
    >
      <!-- Input -->
      <div class="flex items-center gap-3 border-b border-line px-4 py-3">
        <span class="font-mono text-accent" aria-hidden="true">›</span>
        <input
          bind:this={inputEl}
          value={query}
          oninput={onInput}
          type="text"
          role="combobox"
          autocomplete="off"
          spellcheck="false"
          placeholder={labels.placeholder}
          aria-label={labels.placeholder}
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-expanded={filtered.length > 0}
          aria-activedescendant={activedescendant}
          class="w-full bg-transparent text-sm text-ink outline-none placeholder:text-dim"
          onkeydown={onInputKeydown}
        />
        <kbd class="rounded border border-line px-1.5 py-0.5 font-mono text-[0.6rem] text-dim">
          esc
        </kbd>
      </div>

      <!-- Lista -->
      <ul id={listboxId} role="listbox" class="max-h-[50vh] overflow-y-auto p-2">
        {#each filtered as cmd, i (cmd.id)}
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <li
            id={optionId(cmd.id)}
            role="option"
            aria-selected={i === selected}
            class={[
              'flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm transition-colors',
              i === selected ? 'bg-accent-soft text-accent-ink' : 'text-ink-soft'
            ]}
            onclick={() => run(cmd)}
            onmouseenter={() => (selected = i)}
          >
            {cmd.label}
          </li>
        {:else}
          <li class="px-3 py-6 text-center text-sm text-dim">
            {labels.empty}
          </li>
        {/each}
      </ul>

      <!-- Pie -->
      <div
        class="flex items-center gap-4 border-t border-line px-4 py-2 font-mono text-[0.62rem] text-dim"
      >
        <span>↑↓ {labels.navigate}</span>
        <span>↵ {labels.run}</span>
        <span>esc {labels.close}</span>
      </div>
    </div>
  </div>
{/if}

<style>
  .cmdk-backdrop {
    background: rgb(0 0 0 / 0.5);
    backdrop-filter: blur(6px);
  }
</style>
