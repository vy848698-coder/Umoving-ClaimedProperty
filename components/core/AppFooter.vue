<template>
  <footer v-if="visible && (signedIn || onLanding)" class="af" :class="zoomClass">
    <div class="af-shell">
      <div class="af-top">
        <!-- The website logo's house mark beside the navbar's wordmark, in
             white for the dark band. -->
        <div class="af-brandcol">
          <component
            :is="onLanding ? 'a' : NuxtLink"
            v-bind="onLanding ? { href: '#top' } : { to: FLOW_HOME }"
            class="af-brand"
            :aria-label="onLanding ? 'umovingu, top of page' : 'umovingu home'"
            @click.exact="onLanding ? scrollToSection($event) : topIfHere(FLOW_HOME)"
          >
            <img src="/op-icons/umu-footer-mark.png" alt="" class="af-brand-mark" width="78" height="68" />
            <strong class="af-brand-name">umovingu</strong>
          </component>
          <p class="af-tagline">
            You own the home. Own its story.<br />One home. One record. Your information, your rules.
          </p>
          <NuxtLink :to="cta.to" class="af-join" @click.exact="topIfHere(cta.to)">
            {{ cta.label }} <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>

        <!-- Laid out like the client's sample (2026-12-03) in the app's own
             font and colours. Links either scroll the landing page or stay
             inside the flow allowlist (utils/appFlow.ts), so none can bounce. -->
        <nav v-for="group in groups" :key="group.title" class="af-col" :aria-label="group.title">
          <h2>{{ group.title }}</h2>
          <template v-for="link in group.links" :key="link.label">
            <a
              v-if="link.section"
              :href="`#${link.section}`"
              class="af-link"
              @click.exact="scrollToSection"
            >
              {{ link.label }}
            </a>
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
import {
  FLOW_HOME,
  JOIN_PATH,
  LANDING_PATH,
  MEMBER_HOME,
  PASSPORT_LIST_PATH,
  SIGNIN_PATH,
  stashOnboardingAction,
  type OnboardingAction,
} from '~/utils/appFlow'
import { LANDING_SECTIONS, scrollToSection } from '~/utils/landingSections'
import { NuxtLink } from '#components'
import { useSignedIn } from '~/composables/useSignedIn'

// Site-wide footer, mounted once in app.vue below <NuxtPage />. Shown to
// signed-in users only (client request, 2026-11-30) - signed-out visitors
// (sign-in, sign-up, legal pages, share links) get no footer. The one
// exception is the Founding Homeowners landing page (redesign, 2026-12-03).

const route = useRoute()

const path = computed(() => {
  const p = route.path.replace(/\/+$/, '')
  return p || '/'
})

// Not on the OAuth callback spinners or the /passport redirect stub (both
// are gone in a blink), nor the offline fallback - with no network every
// footer link would fail.
//
// Never on sign-in / sign-up either, whatever the sign-in state says: the
// routing-hint cookie can be gone while the refresh cookie is still valid, so
// guest.ts lets the page open and auth-refresh.client.ts then signs the user
// back in underneath it. It would also pop in between a successful sign-in
// and the redirect.
const HIDDEN: RegExp[] = [
  /^\/auth\//,
  /^\/passport$/,
  /^\/offline$/,
  /^\/onboarding\/(signin|signup|join-the-million|verification)$/,
]
const visible = computed(() => !HIDDEN.some((re) => re.test(path.value)))

const signedIn = useSignedIn()
const onLanding = computed(() => path.value === LANDING_PATH)

type FooterLink = {
  label: string
  // A section of the landing page to scroll to.
  section?: string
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

// Landing page: the navbar's tabs and account links.
const landingGroups = computed<FooterGroup[]>(() => [
  {
    title: 'Explore',
    links: LANDING_SECTIONS.map(({ id, label }) => ({ label, section: id })),
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Sign in', to: SIGNIN_PATH },
      {
        label: 'Create account',
        to: '/onboarding/signup',
        // Same rule as the navbar's link (LandingNav.vue).
        action: route.query.action === 'claim-property' ? 'claim-property' : 'join-umu',
      },
      EMAIL,
    ],
  },
  { title: 'Useful links', links: LEGAL_LINKS },
])

const groups = computed(() => (onLanding.value ? landingGroups.value : MEMBER_GROUPS))

// The button under the logo.
const cta = computed(() =>
  onLanding.value
    ? { label: 'Join the million', to: JOIN_PATH }
    : { label: 'Claim your property', to: FLOW_HOME },
)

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

.af-shell {
  width: min(1180px, calc(100% - 48px));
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
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.af-join:hover {
  background: #006f6a;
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
  color: #6adccc;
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
  color: #6adccc;
}

.af-brand:focus-visible,
.af-join:focus-visible,
.af-link:focus-visible {
  outline: 2px solid #6adccc;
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
