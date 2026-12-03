<template>
  <footer v-if="visible && (signedIn || onLanding)" class="af" :class="zoomClass">
    <div class="af-shell">
      <div class="af-top">
        <!-- Brand: the website logo's house mark (cropped from its footer
             image) beside the navbar's wordmark - same lowercase "umovingu",
             font and weight as FlowHeader.vue, in white for the dark band
             (2026-12-01). -->
        <div class="af-brandcol">
          <NuxtLink :to="onLanding ? LANDING_PATH : FLOW_HOME" class="af-brand" aria-label="umovingu home">
            <img src="/op-icons/umu-footer-mark.png" alt="" class="af-brand-mark" width="78" height="68" />
            <span class="af-brand-lock">
              <strong class="af-brand-name">umovingu</strong>
              <span class="af-tagline">You own the home. Own its story.</span>
            </span>
          </NuxtLink>
        </div>

        <!-- Styled after the website footer (client sample, 2026-12-01).
             Every link stays inside this app and inside the flow allowlist
             (utils/appFlow.ts), so nothing here can bounce; the email link
             is the only one that leaves. -->
        <nav v-for="group in groups" :key="group.title" class="af-col" :aria-label="group.title">
          <h2>{{ group.title }}</h2>
          <template v-for="link in group.links" :key="link.label">
            <NuxtLink
              v-if="link.to"
              :to="link.to"
              class="af-link"
              @click="stashOnboardingAction(link.action)"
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
  LANDING_PATH,
  MEMBER_HOME,
  stashOnboardingAction,
  type OnboardingAction,
} from '~/utils/appFlow'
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
  /^\/onboarding\/(signin|signup|verification)$/,
]
const visible = computed(() => !HIDDEN.some((re) => re.test(path.value)))

const signedIn = useSignedIn()
const onLanding = computed(() => path.value === LANDING_PATH)

type FooterLink = {
  label: string
  to?: string
  href?: string
  arrow?: boolean
  // Which sign-up journey the link starts (signed-out links only).
  action?: OnboardingAction
}
type FooterGroup = { title: string; links: FooterLink[] }

const USEFUL_LINKS: FooterGroup = {
  title: 'Useful links',
  links: [
    { label: 'Privacy policy', to: '/legal/privacy', arrow: true },
    { label: 'Terms of service', to: '/legal/terms', arrow: true },
    { label: 'Cookie policy', to: '/legal/cookies', arrow: true },
    { label: 'hello@umovingu.io', href: 'mailto:hello@umovingu.io' },
  ],
}

// The website footer's columns and names. Settings is deliberately absent -
// unlinked everywhere on client feedback, 2026-09-30 (see ProfileMenu.vue).
const MEMBER_GROUPS: FooterGroup[] = [
  {
    // Both stay inside this app (client request, 2026-12-01). Founding
    // Homeowners goes straight to the member hub: /founding-homeowners
    // itself bounces signed-in users there (middleware/founding-guest.ts),
    // and this footer is only ever shown signed in.
    title: 'Explore',
    links: [
      { label: 'Founding Homeowners', to: MEMBER_HOME },
      { label: 'Claim your property', to: FLOW_HOME },
    ],
  },
  {
    // This app's own pages - not on the website, kept from the earlier
    // Profile / Claim & Passport columns.
    title: 'Your account',
    links: [
      { label: 'My Passports', to: '/passport/collections' },
      { label: 'Personal information', to: '/profile/personal-information' },
      { label: 'Founding certificate', to: '/certificate' },
    ],
  },
  USEFUL_LINKS,
]

// Landing page: the same columns, with account links a signed-out visitor
// can open.
const LANDING_GROUPS: FooterGroup[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Founding Homeowners', to: LANDING_PATH },
      { label: 'Claim your property', to: '/onboarding/signup', action: 'claim-property' },
    ],
  },
  {
    title: 'Your account',
    links: [
      { label: 'Sign in', to: '/onboarding/signin' },
      { label: 'Create account', to: '/onboarding/signup', action: 'join-umu' },
    ],
  },
  USEFUL_LINKS,
]

const groups = computed(() => (onLanding.value ? LANDING_GROUPS : MEMBER_GROUPS))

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
/* Copied from the website footer's CSS (umovingu.io, 2026-12-01): Inter,
   flat navy, teal headings, 13px links in #f3f3f7 turning teal on hover.
   One change on client request: headings in sentence case, not capitals. */
.af {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  background: #231d45;
  color: #fff;
  font-family: Inter, Arial, sans-serif;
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
  grid-template-columns: 1.3fr repeat(3, minmax(0, 1fr));
  gap: 40px;
  padding: 48px 0 36px;
}

/* ── Brand ────────────────────────────────────────────────────────── */
/* Logo lockup open on the navy: the website logo's line tucked under the
   wordmark, beside the mark (option A, 2026-12-01). No panel, no button -
   "Claim your property" is already under Explore. */
.af-brandcol {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 14px;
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
  width: 46px;
  height: auto;
  flex-shrink: 0;
}

/* The navbar's wordmark (FlowHeader.vue): the app font at 800, scaled up
   to sit with the mark. */
.af-brand-name {
  font-family: 'Plus Jakarta Sans', Inter, Arial, sans-serif;
  font-size: 23px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.3px;
  color: #fff;
}

.af-brand-lock {
  display: grid;
  gap: 5px;
}

.af-tagline {
  font-size: 13px;
  line-height: 1.3;
  color: #bdb8d3;
  white-space: nowrap;
}

/* ── Link columns ─────────────────────────────────────────────────── */
.af-col {
  display: grid;
  align-content: start;
  justify-items: start;
}

/* Bold white headings, sentence case. */
.af-col h2 {
  margin: 2px 0 8px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.1px;
  color: #fff;
  white-space: nowrap;
}

/* Links a step smaller and softer than the headings; teal on hover. */
.af-link {
  display: block;
  margin: 7px 0;
  font-size: 14px;
  line-height: 1.4;
  color: #bdb8d3;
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
    padding: 48px 0 28px;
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
