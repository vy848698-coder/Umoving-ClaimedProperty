// Scroll-in animation for a section of the public site. Returns the element
// ref to bind and a state for its class:
//   ''        - server render / no JS: shown as is, nothing hidden
//   'is-armed' - mounted and waiting below the fold: the CSS hides the parts
//   'is-in'    - on screen: the CSS plays the entrance
// With reduced motion it goes straight to 'is-in' (the CSS should also drop
// its transitions there).
export function useReveal(threshold = 0.25) {
  const el = ref<HTMLElement | null>(null)
  const state = ref<'' | 'is-armed' | 'is-in'>('')
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    if (!el.value) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || !('IntersectionObserver' in window)) {
      state.value = 'is-in'
      return
    }
    state.value = 'is-armed'
    observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        // One frame armed first, so the entrance transition has a start.
        requestAnimationFrame(() => (state.value = 'is-in'))
        observer?.disconnect()
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el.value)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return { el, state }
}
