<template>
  <footer v-if="visible" class="af" :class="zoomClass">
    <div class="af-shell">
      <div class="af-grid">
        <!-- Brand: the flow's own lockup (light mark for the dark band, as on
             the preferences side panel). -->
        <div class="af-intro">
          <NuxtLink :to="homePath" class="af-brand" aria-label="umovingu home">
            <img src="/op-icons/logo.svg" alt="" class="af-brand-logo" width="43" height="33" />
            <strong>umovingu</strong>
          </NuxtLink>
        </div>

        <!-- Account: only routes inside the flow allowlist (utils/appFlow.ts)
             that the flow already links to itself, so nothing here can
             bounce. Settings is deliberately absent - unlinked everywhere on
             client feedback, 2026-09-30 (see ProfileMenu.vue). -->
        <nav class="af-col" :aria-label="signedIn ? 'Your account' : 'Get started'">
          <h2>
            <span class="af-hicon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg>
            </span>
            {{ signedIn ? 'Your account' : 'Get started' }}
          </h2>
          <NuxtLink v-for="link in accountLinks" :key="link.to" :to="link.to" class="af-link">
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Legal: the same column as the main website's footer. -->
        <nav class="af-col" aria-label="Legal">
          <h2>
            <span class="af-hicon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 9 8 9s8-4 8-9V6z" /></svg>
            </span>
            Legal
          </h2>
          <NuxtLink v-for="link in legalLinks" :key="link.to" :to="link.to" class="af-link">
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>

      <div class="af-bottom">© {{ year }} umovingu. All rights reserved.</div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { FLOW_HOME, LANDING_PATH, SIGNIN_PATH } from '~/utils/appFlow'
import { hasAccessToken } from '~/composables/useAuthToken'

// Site-wide footer, mounted once in app.vue below <NuxtPage />.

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
// a sign-out or a 401. Sign-out leaves the hint cookie behind, which is why
// it is only trusted until then.
const sessionHint = useCookie('umu_has_session_integration')
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const signedIn = computed(() => {
  if (mounted.value && hasAccessToken.value !== null) return hasAccessToken.value
  return !!sessionHint.value
})

const homePath = computed(() => (signedIn.value ? FLOW_HOME : LANDING_PATH))

const accountLinks = computed(() =>
  signedIn.value
    ? [
        { label: 'Claim a property', to: FLOW_HOME },
        { label: 'My Passports', to: '/passport/collections' },
        { label: 'Personal information', to: '/profile/personal-information' },
        { label: 'Founding certificate', to: '/certificate' },
      ]
    : [
        { label: 'Founding Homeowners', to: LANDING_PATH },
        { label: 'Sign in', to: SIGNIN_PATH },
        { label: 'Create account', to: '/onboarding/signup' },
      ],
)

const legalLinks = [
  { label: 'Privacy', to: '/legal/privacy' },
  { label: 'Terms', to: '/legal/terms' },
  { label: 'Cookies', to: '/legal/cookies' },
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

.af-shell {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 48px 0 24px;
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

.af-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 36px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

/* ── Brand ────────────────────────────────────────────────────────── */
.af-intro {
  display: grid;
  align-content: start;
}

.af-brand {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  border-radius: 8px;
}

.af-brand-logo {
  width: 40px;
  height: auto;
  display: block;
}

.af-brand strong {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.4px;
  color: #fff;
}

/* ── Link columns ─────────────────────────────────────────────────── */
.af-col {
  display: grid;
  align-content: start;
  justify-items: start;
}

.af-col h2 {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 2px 0 16px;
  font-size: 11.5px;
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
  color: rgba(255, 255, 255, 0.7);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.af-hicon svg {
  width: 11px;
  height: 11px;
}

.af-link {
  display: inline-flex;
  align-items: center;
  margin-bottom: 12px;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.66);
  text-decoration: none;
  border-radius: 4px;
  transition: color 0.18s ease;
}

.af-link::before {
  content: '';
  width: 0;
  height: 1.5px;
  border-radius: 2px;
  background: var(--teal-bright);
  transition: width 0.18s ease, margin-right 0.18s ease;
}

.af-link:hover,
.af-link[aria-current='page'] {
  color: #fff;
}

.af-link:hover::before,
.af-link[aria-current='page']::before {
  width: 12px;
  margin-right: 7px;
}

.af-brand:focus-visible,
.af-link:focus-visible {
  outline: 2px solid var(--teal-bright);
  outline-offset: 3px;
}

/* ── Bottom bar ───────────────────────────────────────────────────── */
.af-bottom {
  padding-top: 20px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.42);
}

/* ── Responsive ───────────────────────────────────────────────────── */
/* Tablet: brand on its own row, the two link columns side by side. */
@media (max-width: 860px) {
  .af-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 28px 24px;
  }
  .af-intro {
    grid-column: 1 / -1;
  }
}

@media (max-width: 640px) {
  .af-shell {
    width: calc(100% - 32px);
    padding: 36px 0 20px;
  }
  .af-col h2 {
    margin-bottom: 14px;
  }
  /* Bigger touch targets on phones. */
  .af-link {
    margin-bottom: 4px;
    padding: 6px 0;
  }
}

/* Very narrow phones: one column. */
@media (max-width: 340px) {
  .af-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
