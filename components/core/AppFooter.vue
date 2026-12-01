<template>
  <footer v-if="visible && signedIn" class="af" :class="zoomClass">
    <div class="af-shell">
      <div class="af-top">
        <!-- Brand: the website footer's own logo (mark, wordmark and tagline
             in one image), its line underneath and its Claim button. -->
        <div class="af-brandcol">
          <NuxtLink :to="FLOW_HOME" class="af-brand" aria-label="umovingu home">
            <img
              src="/op-icons/umu-footer-logo.png"
              alt="UmovingU — You own the home. Own its story."
              class="af-brand-logo"
              width="440"
              height="127"
            />
          </NuxtLink>
          <p class="af-tagline">One home. One record. Your information, your rules.</p>
          <NuxtLink :to="FLOW_HOME" class="af-cta">Claim your property ↗</NuxtLink>
        </div>

        <!-- One column (client request, 2026-12-01): only the website
             footer's two links that have a page in this app. -->
        <nav class="af-col" aria-label="Explore">
          <h2>Explore</h2>
          <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="af-link">
            {{ link.label }}
          </NuxtLink>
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
import { FLOW_HOME, MEMBER_HOME } from '~/utils/appFlow'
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

// Both open inside this app. The footer is signed-in only, and a signed-in
// visit to /founding-homeowners always redirects to MEMBER_HOME
// (middleware/founding-guest.ts), so link there directly.
const links = [
  { label: 'Founding Homeowners', to: MEMBER_HOME },
  { label: 'Claim your property', to: FLOW_HOME },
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
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 40px;
  padding: 64px 0 36px;
}

/* ── Brand ────────────────────────────────────────────────────────── */
.af-brandcol {
  display: grid;
  align-content: start;
  justify-items: start;
}

.af-brand {
  display: block;
  width: min(240px, 100%);
  margin-bottom: 6px;
  border-radius: 4px;
}

.af-brand-logo {
  display: block;
  width: 100%;
  height: auto;
}

.af-tagline {
  margin: 0 0 16px;
  max-width: 310px;
  font-size: 13px;
  line-height: 1.6;
  color: #cdc9db;
}

.af-cta {
  display: inline-flex;
  align-items: center;
  padding: 9px 16px;
  border-radius: 8px;
  background: #fff;
  color: #231d45;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.15s ease;
}
.af-cta:hover {
  background: #e9fbf8;
}

/* ── Link columns ─────────────────────────────────────────────────── */
.af-col {
  display: grid;
  align-content: start;
  justify-items: start;
}

.af-col h2 {
  margin: 8px 0 8px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  color: #6adccc;
  white-space: nowrap;
}

.af-link {
  display: block;
  margin: 8px 0;
  font-size: 13px;
  line-height: 1.4;
  color: #f3f3f7;
  text-decoration: none;
  white-space: nowrap;
  border-radius: 4px;
  transition: color 0.15s ease;
}

.af-arrow {
  margin-left: 4px;
}

.af-link:hover {
  color: #66e5d7;
}

.af-brand:focus-visible,
.af-cta:focus-visible,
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
  padding: 22px 0 26px;
  border-top: 1px solid rgba(255, 255, 255, 0.19);
}

.af-bottom p {
  margin: 0;
  font-size: 11px;
  color: #c1bfd0;
}

/* ── Tablet and phone: Explore under the brand ────────────────────── */
@media (max-width: 760px) {
  .af-shell {
    width: calc(100% - 32px);
  }
  .af-top {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    padding: 48px 0 28px;
  }
  .af-brand {
    width: min(210px, 100%);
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
</style>
