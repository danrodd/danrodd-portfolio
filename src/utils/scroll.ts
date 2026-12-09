/** Scrolls to a section by id, respecting prefers-reduced-motion. Client-only. */
export function scrollToSection(id: string) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start'
  })
}
