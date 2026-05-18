import { onMounted, onUnmounted } from 'vue'

const SELECTORS = '.reveal, .reveal-scale, .stagger, .bamboo-divider'

let observer: IntersectionObserver | null = null

function createObserver() {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer!.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  )
}

export function useReveal() {
  function init() {
    createObserver()
    document.querySelectorAll(SELECTORS).forEach(el => observer!.observe(el))
  }

  function observeNew(root: Element) {
    if (!observer) return
    root.querySelectorAll(SELECTORS).forEach(el => observer!.observe(el))
  }

  onMounted(init)
  onUnmounted(() => observer?.disconnect())

  return { observeNew }
}

export function useParallax() {
  let ticking = false

  function update() {
    const scrollY = window.scrollY

    // Hero frame: very gentle vertical drift
    const frame = document.querySelector<HTMLElement>('.hero-frame')
    if (frame) frame.style.transform = `translateY(${scrollY * 0.08}px)`

    // Lantern: center-relative offset × 0.04
    const lantern = document.querySelector<HTMLElement>('.lantern-root')
    if (lantern) {
      const rect = lantern.getBoundingClientRect()
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * 0.04
      lantern.style.setProperty('--parallax-y', `${offset}px`)
    }

    ticking = false
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update) }
  }

  onMounted(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      window.addEventListener('scroll', onScroll, { passive: true })
      update()
    }
  })
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
}
