<template>
  <footer v-if="visible && signedIn" class="af" :class="zoomClass">
    <div class="af-shell">
      <div class="af-top">
        <!-- Brand: the flow's own lockup (light mark for the dark band, as on
             the preferences side panel) and the line from the sign-in page. -->
        <div class="af-brandcol">
          <NuxtLink :to="FLOW_HOME" class="af-brand" aria-label="umovingu home">
            <img src="/op-icons/logo.svg" alt="" class="af-brand-logo" width="43" height="33" />
            <strong>umovingu</strong>
          </NuxtLink>
          <p class="af-tagline">You own the home. Own its story.</p>
        </div>

        <!-- Profile -> Claim & Passport -> Legal (client's order, 2026-11-30).
             Every link is inside the flow allowlist (utils/appFlow.ts) and
             already linked from the flow itself, so nothing here can bounce.
             Settings is deliberately absent - unlinked everywhere on client
             feedback, 2026-09-30 (see ProfileMenu.vue). -->
        <nav v-for="group in groups" :key="group.title" class="af-col" :class="`af-col--${group.key}`" :aria-label="group.title">
          <h2>
            <span class="af-hicon" aria-hidden="true" v-html="group.icon" />
            {{ group.title }}
          </h2>
          <div class="af-links">
            <NuxtLink v-for="link in group.links" :key="link.to" :to="link.to" class="af-link">
              {{ link.label }}<span v-if="group.arrow" class="af-arrow" aria-hidden="true">↗</span>
            </NuxtLink>
          </div>
        </nav>
      </div>

      <!-- Bottom bar: copyright, and the registered company details from the
           legal pages. -->
      <div class="af-bottom">
        <p>© {{ year }} umovingu Limited. All rights reserved.</p>
        <p>Registered in England and Wales · Company No. 13321548 · ICO ZC111880</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { FLOW_HOME } from '~/utils/appFlow'
import { useSignedIn } from '~/composables/useSignedIn'

// Site-wide footer, mounted once in app.vue below <NuxtPage />. Shown to
// signed-in users only (client request, 2026-11-30) - signed-out visitors
// (landing, sign-in, sign-up, legal pages, share links) get no footer.

const route = useRoute()

const path = computed(() => {
  const p = route.path.replace(/\/+$/, '')
  return p || '/'
})

// Not on the OAuth callback spinners or the /passport redirect stub (both
// are gone in a blink), nor the offline fallback - with no network every
// footer link would fail.
const HIDDEN: RegExp[] = [/^\/auth\//, /^\/passport$/, /^\/offline$/]
const visible = computed(() => !HIDDEN.some((re) => re.test(path.value)))

const signedIn = useSignedIn()

// Headings in small capitals with an icon box (2026-11-30, latest choice);
// links turn the website's teal on hover. Static SVG strings, no user input.
const ICON_PROFILE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg>'
const ICON_HOME =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>'
const ICON_SHIELD =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 9 8 9s8-4 8-9V6z" /></svg>'

const groups = [
  {
    key: 'profile',
    title: 'Profile',
    icon: ICON_PROFILE,
    arrow: false,
    links: [
      { label: 'Personal information', to: '/profile/personal-information' },
      { label: 'Founding certificate', to: '/certificate' },
    ],
  },
  {
    key: 'passport',
    title: 'Claim & Passport',
    icon: ICON_HOME,
    arrow: false,
    links: [
      { label: 'Claim a property', to: FLOW_HOME },
      { label: 'My Passports', to: '/passport/collections' },
    ],
  },
  {
    // Same names as the main website's legal footer.
    key: 'legal',
    title: 'Legal',
    icon: ICON_SHIELD,
    // The website footer's ↗ after each policy link.
    arrow: true,
    links: [
      { label: 'Terms of Service', to: '/legal/terms' },
      { label: 'Privacy Policy', to: '/legal/privacy' },
      { label: 'Cookie preferences', to: '/legal/cookies' },
    ],
  },
]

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
  /^\/onboarding\/(signin|signup|verification|preferences|welcome)$/,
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
/* Font and colours from the marketing website's footer (umovingu.io):
   Inter, flat navy, the website's teal for icons and link hover. Layout:
   small-capital headings with an icon box, 15px links below them. */
.af {
  --af-teal: #6adccc;
  --af-teal-hover: #66e5d7;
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

/* Desktop: brand on the left; the three link columns sit to the right with
   the last one ending on the shell's right edge, so the left and right
   margins match. */
.af-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto auto;
  column-gap: clamp(48px, 7vw, 104px);
  padding: 68px 0 56px;
}

/* ── Brand ────────────────────────────────────────────────────────── */
.af-brandcol {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 16px;
}

.af-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
  border-radius: 8px;
}

.af-brand-logo {
  width: 46px;
  height: auto;
  display: block;
}

/* The wordmark keeps the flow's lockup (same as the navbar). */
.af-brand strong {
  font-family: 'Plus Jakarta Sans', Inter, Arial, sans-serif;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: #fff;
}

.af-tagline {
  margin: 0;
  max-width: 26ch;
  font-size: 16px;
  line-height: 1.55;
  color: #cdc9db;
}

/* ── Link columns ─────────────────────────────────────────────────── */
/* Sizes back to the earlier, fuller footer (client: the website-size 13px
   version read too small); font and colours stay the website's. */
.af-col {
  display: grid;
  align-content: start;
  gap: 22px;
}

/* Small capitals beside an icon box, smaller than the links below. */
.af-col h2 {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 1.1px;
  text-transform: uppercase;
  color: #fff;
  white-space: nowrap;
}

.af-hicon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.07);
  color: var(--af-teal);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.af-hicon :deep(svg) {
  width: 13px;
  height: 13px;
}

.af-links {
  display: grid;
  justify-items: start;
  gap: 16px;
}

.af-link {
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  white-space: nowrap;
  border-radius: 4px;
  transition: color 0.15s ease;
}

.af-arrow {
  margin-left: 6px;
  font-size: 12px;
}

/* The page you're on: bright white. Hover: the website's teal (the ↗
   follows the text colour). */
.af-link[aria-current='page'] {
  color: #fff;
}
.af-link:hover {
  color: var(--af-teal-hover);
}

.af-brand:focus-visible,
.af-link:focus-visible {
  outline: 2px solid var(--af-teal);
  outline-offset: 3px;
}

/* ── Bottom bar ───────────────────────────────────────────────────── */
.af-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding: 24px 0 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.19);
}

.af-bottom p {
  margin: 0;
  font-size: 13.5px;
  color: #c1bfd0;
}

/* ── Laptop-narrow: columns get closer before anything wraps ──────── */
@media (max-width: 1100px) {
  .af-top {
    column-gap: 48px;
  }
}

/* ── Tablet and phone ─────────────────────────────────────────────── */
/* Brand on its own row, Profile and Claim & Passport side by side, Legal
   underneath with its links in one line, then the bottom bar stacked. */
@media (max-width: 860px) {
  .af-shell {
    width: calc(100% - 32px);
  }
  .af-top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 36px 20px;
    padding: 48px 0 36px;
  }
  .af-brandcol {
    grid-column: 1 / -1;
    gap: 12px;
  }
  .af-tagline {
    font-size: 15px;
  }
  .af-col--legal {
    grid-column: 1 / -1;
  }
  .af-col--legal .af-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 26px;
  }
  .af-col {
    gap: 16px;
  }
  /* Keeps "CLAIM & PASSPORT" on one line in a half-width column. */
  .af-col h2 {
    font-size: 12px;
    letter-spacing: 0.7px;
  }
  /* Bigger touch targets. */
  .af-links {
    gap: 8px;
  }
  .af-link {
    padding-top: 6px;
    padding-bottom: 6px;
  }
  .af-bottom {
    flex-direction: column;
    align-items: flex-start;
    padding: 20px 0 28px;
  }
  .af-bottom p {
    font-size: 13px;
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
