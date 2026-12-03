// The Founding Homeowners page's tabs, in page order. Shared by its navbar and
// footer. Each id is a <section> in components/landing.
export const LANDING_SECTIONS = [
  { id: 'founding-release', label: 'Founding offer' },
  { id: 'journey', label: 'How it works' },
  { id: 'product', label: 'Products' },
  { id: 'apps', label: 'Apps' },
  { id: 'faq', label: 'FAQs' },
]

// Click handler for an <a href="#id"> on that page: glides there and leaves the
// URL alone, so ?action=... survives and Back still leaves the page. "#top" is
// the top of the page. Without JS the link still jumps by itself.
export function scrollToSection(event: MouseEvent): void {
  const id = (event.currentTarget as HTMLAnchorElement).hash.slice(1)
  const target = id === 'top' ? document.documentElement : document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
  // Keyboard users carry on from the section, not from the link.
  if (id !== 'top') {
    target.tabIndex = -1
    target.style.outline = 'none'
    target.focus({ preventScroll: true })
  }
}
