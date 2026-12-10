// The public site's navigation, in the client's order (sample of 2026-12-08):
// Home · Why Now · Product · Our Story · Founding Homeowners · Contact ·
// Who it's for (Homeowners, Sellers, Buyers, Landlords). Shared by the
// navbar (LandingNav.vue) and the landing footer (AppFooter.vue).
//
// `to` is either "#id", a section of the Founding Homeowners page (the site's
// home), or a route. Each tab will get its own page; until it has one it
// points at the closest section of the home page. To switch a tab over, give
// it its route here and add that route to PUBLIC_ROUTES in utils/appFlow.ts.
export interface SiteLink {
  label: string
  to: string
}

export const SITE_TABS: SiteLink[] = [
  { label: 'Home', to: '#top' },
  { label: 'Why Now', to: '/why-now' },
  { label: 'Product', to: '/product' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Founding Homeowners', to: '/founding' },
  { label: 'Contact', to: '/contact' },
]

export const AUDIENCE_TABS: SiteLink[] = [
  { label: 'Homeowners', to: '/homeowners' },
  { label: 'Sellers', to: '/sellers' },
  { label: 'Buyers', to: '/buyers' },
  { label: 'Landlords', to: '/landlords' },
]

// Pages of the public site besides the home page: each shows the site navbar
// and the landing footer, and is listed in PUBLIC_ROUTES (utils/appFlow.ts).
export const SITE_PAGES: string[] = ['/why-now', '/product', '/our-story', '/founding', '/contact', '/homeowners', '/sellers', '/buyers', '/landlords']

/** One of the links above, by label. */
export function siteLink(label: string): string {
  return [...SITE_TABS, ...AUDIENCE_TABS].find((l) => l.label === label)?.to ?? '#top'
}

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
