<template>
  <!-- On the landing page it is also where the navbar's Contact tab lands. -->
  <footer
    v-if="visible && (signedIn || onSite)"
    :id="onLanding ? 'contact' : undefined"
    class="af"
    :class="zoomClass"
  >
    <div class="af-shell">
      <div class="af-top">
        <!-- The website logo's house mark beside the navbar's wordmark, in
             white for the dark band. -->
        <div class="af-brandcol">
          <!-- On the site's other pages it goes to the home page, like the navbar's. -->
          <SiteNavLink
            v-if="onSite && !onLanding"
            to="#top"
            class="af-brand"
            aria-label="umovingu home"
          >
            <img src="/op-icons/umu-footer-mark.png" alt="" class="af-brand-mark" width="78" height="68" />
            <strong class="af-brand-name">umovingu</strong>
          </SiteNavLink>
          <component
            :is="onLanding ? 'a' : NuxtLink"
            v-else
            v-bind="onLanding ? { href: '#top' } : { to: FLOW_HOME }"
            class="af-brand"
            :aria-label="onLanding ? 'umovingu, top of page' : 'umovingu home'"
            @click.exact="onLanding ? scrollToSection($event) : topIfHere(FLOW_HOME)"
          >
            <img src="/op-icons/umu-footer-mark.png" alt="" class="af-brand-mark" width="78" height="68" />
            <strong class="af-brand-name">umovingu</strong>
          </component>
          <p class="af-tagline">
            <template v-if="!onSite">You own the home. Own its story.<br /></template>
            One home. One record. Your information, your rules.
          </p>
          <p v-if="onSite" class="af-powered">
            Powered by
            <a href="https://www.openproperty.io/" target="_blank" rel="noopener">
              OpenProperty<span aria-hidden="true">↗</span>
            </a>
          </p>
          <ClaimLink v-if="onSite" class="af-join">
            Become a founding homeowner <span aria-hidden="true">↗</span>
          </ClaimLink>
          <NuxtLink v-else :to="FLOW_HOME" class="af-join" @click.exact="topIfHere(FLOW_HOME)">
            Claim your property <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>

        <!-- Laid out like the client's sample (2026-12-03) in the app's own
             font and colours. Links either scroll the landing page or stay
             inside the flow allowlist (utils/appFlow.ts), so none can bounce. -->
        <nav v-for="group in groups" :key="group.title" class="af-col" :aria-label="group.title">
          <h2>{{ group.title }}</h2>
          <template v-for="link in group.links" :key="link.label">
            <SiteNavLink v-if="link.section" :to="link.section" class="af-link">
              {{ link.label }}
            </SiteNavLink>
            <ClaimLink v-else-if="link.claim" class="af-link">{{ link.label }}</ClaimLink>
            <!-- ↗ links open beside the page, so a claim in progress isn't lost. -->
            <NuxtLink
              v-else-if="link.to"
              :to="link.to"
              :target="link.arrow ? '_blank' : undefined"
              class="af-link"
              @click="followLink(link)"
            >
              {{ link.label }}<span v-if="link.arrow" class="af-arrow" aria-hidden="true">↗</span>
            </NuxtLink>
            <a v-else :href="link.href" class="af-link">{{ link.label }}</a>
          </template>
        </nav>
      </div>

      <div class="af-bottom">
        <p>© {{ year }} umovingu Limited. All rights reserved.</p>
        <p>Registered in England and Wales · Company No. 13321548 · ICO ZC111880</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import {
  FLOW_HOME,
  JOIN_PATH,
  LANDING_PATH,
  SIGNIN_PATH,
  SIGNUP_PATH,
  MEMBER_HOME,
  PASSPORT_LIST_PATH,
  stashOnboardingAction,
  type OnboardingAction,
} from '~/utils/appFlow'
import { SITE_PAGES, scrollToSection, siteLink } from '~/utils/landingSections'
import { NuxtLink } from '#components'
import { useSignedIn } from '~/composables/useSignedIn'

// Site-wide footer, mounted once in app.vue below <NuxtPage />. Shown to
// signed-in users only (client request, 2026-11-30) - signed-out visitors
// (sign-in, sign-up, legal pages, share links) get no footer. The one
// exception is the public site: the Founding Homeowners landing page
// (redesign, 2026-12-03) and its other pages (SITE_PAGES).

const route = useRoute()

const path = computed(() => {
  const p = route.path.replace(/\/+$/, '')
  return p || '/'
})

// Not on the OAuth callback spinners or the /passport redirect stub (both
// are gone in a blink), nor the offline fallback - with no network every
// footer link would fail.
//
// Not on the email verification step either.
const HIDDEN: RegExp[] = [
  /^\/auth\//,
  /^\/passport$/,
  /^\/offline$/,
  /^\/onboarding\/verification$/,
]
const visible = computed(() => !HIDDEN.some((re) => re.test(path.value)))

// Sign-in, sign-up and Join the Million carry the site navbar, so they get the
// site footer too (client request, 2026-12-09). Shown whatever the sign-in
// state says, so it can't pop in or out if auth-refresh.client.ts signs the
// visitor back in underneath the page.
const ACCOUNT_PAGES = [SIGNIN_PATH, SIGNUP_PATH, JOIN_PATH]

const signedIn = useSignedIn()
const onLanding = computed(() => path.value === LANDING_PATH)
// The public site: the home page, its other pages (Why Now, ...) and the
// account pages, which all get the landing footer, signed in or not.
const onSite = computed(
  () =>
    onLanding.value || SITE_PAGES.includes(path.value) || ACCOUNT_PAGES.includes(path.value),
)

type FooterLink = {
  label: string
  // A link of the site navigation (utils/landingSections.ts).
  section?: string
  // Starts a claim, like every "Claim my Property Passport" button.
  claim?: boolean
  to?: string
  href?: string
  arrow?: boolean
  // Which sign-up journey the link starts (signed-out links only).
  action?: OnboardingAction
}
type FooterGroup = { title: string; links: FooterLink[] }

const EMAIL: FooterLink = { label: 'hello@umovingu.io', href: 'mailto:hello@umovingu.io' }
const LEGAL_LINKS: FooterLink[] = [
  { label: 'Privacy policy', to: '/legal/privacy', arrow: true },
  { label: 'Terms of service', to: '/legal/terms', arrow: true },
  { label: 'Cookie policy', to: '/legal/cookies', arrow: true },
]

// Signed in: the landing footer's three columns, filled with this app's own
// pages. Settings is deliberately absent - unlinked everywhere on client
// feedback, 2026-09-30 (see ProfileMenu.vue).
const MEMBER_GROUPS: FooterGroup[] = [
  {
    title: 'Explore',
    links: [
      // The member hub: /founding-homeowners itself bounces signed-in users
      // there (middleware/founding-guest.ts).
      { label: 'Founding Homeowners', to: MEMBER_HOME },
      { label: 'My Passports', to: PASSPORT_LIST_PATH },
      { label: 'How Passports work', to: '/onboarding/passport-story' },
    ],
  },
  {
    title: 'Your account',
    links: [
      { label: 'Personal information', to: '/profile/personal-information' },
      { label: 'Founding certificate', to: '/certificate' },
      EMAIL,
    ],
  },
  { title: 'Useful links', links: LEGAL_LINKS },
]

// Landing page: the client's three columns (2026-12-08).
const LANDING_GROUPS: FooterGroup[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', section: siteLink('Home') },
      { label: 'Why now', section: siteLink('Why Now') },
      { label: 'The product', section: siteLink('Product') },
      { label: 'Our story', section: siteLink('Our Story') },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Founding Homeowners', section: siteLink('Founding Homeowners') },
      { label: 'Claim your property', claim: true },
      // While the Contact tab lands on this footer, "Contact us" is the email.
      siteLink('Contact') === '#contact'
        ? { label: 'Contact us', href: 'mailto:hello@umovingu.io' }
        : { label: 'Contact us', section: siteLink('Contact') },
      { label: 'Product demo', section: siteLink('Product') },
    ],
  },
  { title: 'Useful links', links: [...LEGAL_LINKS, EMAIL] },
]

const groups = computed(() => (onSite.value ? LANDING_GROUPS : MEMBER_GROUPS))

// A link to the page you're already on would do nothing, so it goes to the top.
function topIfHere(to: string): void {
  if (path.value !== to) return
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
}

function followLink(link: FooterLink): void {
  stashOnboardingAction(link.action)
  if (link.to && !link.arrow) topIfHere(link.to)
}

const year = new Date().getFullYear()

// ── Big screens ───────────────────────────────────────────────────────
// Each page scales its content on large monitors with one of two shared
// variables (see nuxt.config.ts, key 'desk-zoom'); the footer follows the
// page it sits under so the two read as one piece. Pages not listed don't
// scale, and neither does the footer under them.
const WIDE_ZOOM: RegExp[] = [
  /^\/claim(\/[^/]+)?$/,
  /^\/founding-homeowners$/,
  /^\/why-now$/,
  /^\/product$/,
  /^\/our-story$/,
  /^\/founding$/,
  /^\/contact$/,
  /^\/homeowners$/,
  /^\/sellers$/,
  /^\/buyers$/,
  /^\/landlords$/,
  // Sign-in and sign-up scale by window width too (--signin-zoom/--signup-zoom).
  /^\/onboarding\/(signin|signup|join-the-million)$/,
  /^\/passportview\//,
  /^\/legal\//,
  // The document vault: overview, category, add and single-document pages.
  /^\/vault\//,
  // The join-umu pages scale their body with --wide-zoom too.
  /^\/onboarding\/(member|next-steps|interests|passport-story)$/,
]
const DESK_ZOOM: RegExp[] = [
  /^\/onboarding\/(preferences|welcome)$/,
  /^\/certificate$/,
  /^\/passport\/collections$/,
  /^\/profile\//,
]
const zoomClass = computed(() => {
  if (WIDE_ZOOM.some((re) => re.test(path.value))) return 'af--wide'
  if (DESK_ZOOM.some((re) => re.test(path.value))) return 'af--desk'
  return ''
})
</script>

<style scoped>
.af {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  background: #231d45;
  color: #fff;
  font-family: 'Plus Jakarta Sans', Inter, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  /* .app pads itself by the safe-area insets; reach back out so the band
     runs to the screen edges and under the home indicator. */
  margin: 0 calc(-1 * env(safe-area-inset-right)) calc(-1 * env(safe-area-inset-bottom))
    calc(-1 * env(safe-area-inset-left));
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
}

/* Same width as the navbar and the site's sections, so the logo and the
   last column line up with the page above. */
.af-shell {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
}

@media (min-width: 1367px) {
  .af--wide .af-shell {
    zoom: var(--wide-zoom, 1);
  }
}
@media (min-width: 1536px) {
  .af--desk .af-shell {
    zoom: var(--desk-zoom, 1);
  }
}

.af-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) repeat(3, auto);
  gap: 72px;
  padding: 64px 0 52px;
}

/* ── Brand ────────────────────────────────────────────────────────── */
.af-brandcol {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 20px;
}

.af-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  border-radius: 4px;
}

.af-brand-mark {
  display: block;
  width: 52px;
  height: auto;
  flex-shrink: 0;
}

.af-brand-name {
  font-size: 28px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.6px;
  color: #fff;
}

.af-tagline {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: #d0cce0;
}

.af-powered {
  margin: 0;
  font-size: 13.5px;
  font-weight: 500;
  color: #a9a4c4;
}
.af-powered a {
  margin-left: 4px;
  font-weight: 800;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
}
.af-powered a span {
  margin-left: 3px;
  color: #00a19a;
}
.af-powered a:hover {
  color: #00857f;
}
.af-powered a:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}

/* The navbar's button. */
.af-join {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 46px;
  padding: 0 20px;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  background: #00a19a;
  border-radius: 12px;
  transition: background 0.18s;
}
.af-join:hover {
  background: #00857f;
}

/* ── Link columns ─────────────────────────────────────────────────── */
.af-col {
  display: grid;
  align-content: start;
  justify-items: start;
}

.af-col h2 {
  margin: 8px 0 12px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.1px;
  color: #00a19a;
  white-space: nowrap;
}

.af-link {
  display: block;
  margin: 7px 0;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  color: #e3e1ec;
  text-decoration: none;
  white-space: nowrap;
  border-radius: 4px;
  transition: color 0.15s ease;
}

.af-arrow {
  margin-left: 4px;
}

.af-link:hover {
  color: #00857f;
}

.af-brand:focus-visible,
.af-join:focus-visible,
.af-link:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}

/* ── Bottom bar ───────────────────────────────────────────────────── */
.af-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 24px;
  padding: 20px 0 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.19);
}

.af-bottom p {
  margin: 0;
  font-size: 13px;
  color: #c1bfd0;
}

/* ── Laptop-narrow: brand on its own row, three columns under it ──── */
@media (max-width: 1100px) {
  .af-top {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px 28px;
  }
  .af-brandcol {
    grid-column: 1 / -1;
  }
}

/* ── Tablet and phone: two columns ────────────────────────────────── */
@media (max-width: 760px) {
  .af-shell {
    width: calc(100% - 32px);
  }
  .af-top {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 20px;
    padding: 48px 0 32px;
  }
  /* Bigger touch targets. */
  .af-link {
    margin: 2px 0;
    padding: 6px 0;
  }
  .af-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}

/* Very narrow phones: one column. */
@media (max-width: 360px) {
  .af-top {
    grid-template-columns: minmax(0, 1fr);
  }
  .af-link {
    white-space: normal;
  }
}
</style>
