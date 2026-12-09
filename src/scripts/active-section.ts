import { NAV_SECTIONS } from '../data/nav'

/**
 * Scroll-spy: a single IntersectionObserver over the page <section id>s,
 * shared by every subscriber (SidebarNav diagram and MobileNav pills).
 * Multiple entries in one batch are coalesced into one notification per frame.
 */
type Listener = (id: string) => void

const listeners: Listener[] = []
let observer: IntersectionObserver | undefined
let raf: number | undefined

export function onActiveSection(listener: Listener) {
  listeners.push(listener)
  if (observer) return

  observer = new IntersectionObserver(
    (entries) => {
      if (raf !== undefined) cancelAnimationFrame(raf)
      const intersecting = entries.filter((e) => e.isIntersecting).map((e) => e.target.id)
      const last = intersecting.at(-1)
      if (last === undefined) return
      raf = requestAnimationFrame(() => {
        raf = undefined
        for (const fn of listeners) fn(last)
      })
    },
    { rootMargin: '-40% 0px -50% 0px' }
  )

  for (const { id } of NAV_SECTIONS) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
}
