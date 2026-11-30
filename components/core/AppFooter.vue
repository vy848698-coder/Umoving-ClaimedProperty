<template>
  <footer v-if="visible && signedIn" class="af" :class="zoomClass">
    <div class="af-shell">
      <!-- Brand + copyright: the flow's own lockup (light mark for the dark
           band, as on the preferences side panel). -->
      <div class="af-brandcol">
        <NuxtLink :to="FLOW_HOME" class="af-brand" aria-label="umovingu home">
          <img src="/op-icons/logo.svg" alt="" class="af-brand-logo" width="43" height="33" />
          <strong>umovingu</strong>
        </NuxtLink>
        <p class="af-copy">© {{ year }} umovingu. All rights reserved.</p>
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
            {{ link.label }}
          </NuxtLink>
        </div>
      </nav>

      <!-- Phones: the copyright moves to the bottom, under a rule. -->
      <p class="af-copy af-copy--bottom">© {{ year }} umovingu. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { FLOW_HOME } from '~/utils/appFlow'
import { hasAccessToken } from '~/composables/useAuthToken'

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

// ── Signed in or not ──────────────────────────────────────────────────
// The server only sees the non-secret routing-hint cookie (see
// composables/useSessionFlag.ts), so the first render - server and
// hydration alike - uses that. After mount the real token state takes
// over once it has settled: the refresh on page load succeeding, a sign-in,
// a sign-out or a 401.
const sessionHint = useCookie('umu_has_session_integration')
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const signedIn = computed(() => {
  if (mounted.value && hasAccessToken.value !== null) return hasAccessToken.value
  return !!sessionHint.value
})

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
    links: [
      { label: 'Personal information', to: '/profile/personal-information' },
      { label: 'Founding certificate', to: '/certificate' },
    ],
  },
  {
    key: 'passport',
    title: 'Claim & Passport',
    icon: ICON_HOME,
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
const WIDE_ZOOM: RegExp[] = [/^\/claim(\/[^/]+)?$/, /^\/founding-homeowners$/, /^\/passportview\//]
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
.af {
  --teal-bright: #2fd0c6;
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  background: linear-gradient(180deg, #231d45 0%, #1c1738 100%);
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  /* .app pads itself by the safe-area insets; reach back out so the band
     runs to the screen edges and under the home indicator. */
  margin: 0 calc(-1 * env(safe-area-inset-right)) calc(-1 * env(safe-area-inset-bottom))
    calc(-1 * env(safe-area-inset-left));
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
}

/* Desktop: brand + copyright, then three equal columns - one row, no gap
   in the middle. */
.af-shell {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 64px 0 56px;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) repeat(3, minmax(0, 1fr));
  gap: 40px;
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

/* ── Brand ────────────────────────────────────────────────────────── */
.af-brandcol {
  display: grid;
  align-content: space-between;
  justify-items: start;
  gap: 32px;
}

.af-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  border-radius: 8px;
}

.af-brand-logo {
  width: 42px;
  height: auto;
  display: block;
}

.af-brand strong {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.4px;
  color: #fff;
}

.af-copy {
  margin: 0;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
}

.af-copy--bottom {
  display: none;
}

/* ── Link columns ─────────────────────────────────────────────────── */
.af-col {
  display: grid;
  align-content: start;
  gap: 24px;
}

.af-col h2 {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.92);
}

.af-hicon {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.75);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.af-hicon :deep(svg) {
  width: 11px;
  height: 11px;
}

.af-links {
  display: grid;
  justify-items: start;
  gap: 18px;
}

.af-link {
  position: relative;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  border-radius: 4px;
  transition: color 0.15s ease, padding-left 0.15s ease;
}

.af-link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 0;
  height: 1.5px;
  border-radius: 2px;
  background: var(--teal-bright);
  transition: width 0.15s ease;
}

.af-link:hover {
  color: #fff;
}

/* The page you're on: white, with a short teal dash in front. */
.af-link[aria-current='page'] {
  color: #fff;
  padding-left: 16px;
}
.af-link[aria-current='page']::before {
  width: 10px;
}

.af-brand:focus-visible,
.af-link:focus-visible {
  outline: 2px solid var(--teal-bright);
  outline-offset: 3px;
}

/* ── Tablet and phone ─────────────────────────────────────────────── */
/* Brand on its own row, Profile and Claim & Passport side by side, Legal
   underneath with its links in one line, copyright at the bottom. */
@media (max-width: 860px) {
  .af-shell {
    width: calc(100% - 32px);
    padding: 44px 0 32px;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 36px 20px;
  }
  .af-brandcol {
    grid-column: 1 / -1;
  }
  .af-brandcol .af-copy {
    display: none;
  }
  .af-col--legal {
    grid-column: 1 / -1;
  }
  .af-col--legal .af-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
  }
  .af-copy--bottom {
    display: block;
    grid-column: 1 / -1;
    padding-top: 22px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }
  .af-col {
    gap: 16px;
  }
  /* Keeps "Claim & Passport" on one line in a half-width column. */
  .af-col h2 {
    font-size: 11px;
    letter-spacing: 0.6px;
    white-space: nowrap;
  }
  /* Bigger touch targets. */
  .af-links {
    gap: 8px;
  }
  .af-link {
    padding-top: 6px;
    padding-bottom: 6px;
  }
}

/* Very narrow phones: one column. */
@media (max-width: 340px) {
  .af-shell {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
