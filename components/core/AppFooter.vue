<template>
  <footer v-if="visible && signedIn" class="af" :class="zoomClass">
    <div class="af-shell">
      <div class="af-top">
        <!-- Brand: the website logo's house mark (cropped from its footer
             image) beside the navbar's wordmark - same lowercase "umovingu",
             font and weight as FlowHeader.vue, in white for the dark band
             (2026-12-01). -->
        <div class="af-brandcol">
          <NuxtLink :to="FLOW_HOME" class="af-brand" aria-label="umovingu home">
            <img src="/op-icons/umu-footer-mark.png" alt="" class="af-brand-mark" width="78" height="68" />
            <strong class="af-brand-name">umovingu</strong>
          </NuxtLink>
          <p class="af-tagline">One home. One record. Your information, your rules.</p>
          <NuxtLink :to="FLOW_HOME" class="af-cta">Claim your property</NuxtLink>
        </div>

        <!-- Styled after the website footer (client sample, 2026-12-01).
             Every link stays inside this app and inside the flow allowlist
             (utils/appFlow.ts), so nothing here can bounce; the email link
             is the only one that leaves. -->
        <nav v-for="group in groups" :key="group.title" class="af-col" :aria-label="group.title">
          <h2>{{ group.title }}</h2>
          <template v-for="link in group.links" :key="link.label">
            <NuxtLink v-if="link.to" :to="link.to" class="af-link">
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

type FooterLink = { label: string; to?: string; href?: string; arrow?: boolean }

// The website footer's columns and names. Settings is deliberately absent -
// unlinked everywhere on client feedback, 2026-09-30 (see ProfileMenu.vue).
const groups: { title: string; links: FooterLink[] }[] = [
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
  {
    title: 'Useful links',
    links: [
      { label: 'Privacy policy', to: '/legal/privacy', arrow: true },
      { label: 'Terms of service', to: '/legal/terms', arrow: true },
      { label: 'Cookie policy', to: '/legal/cookies', arrow: true },
      { label: 'hello@umovingu.io', href: 'mailto:hello@umovingu.io' },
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
  grid-template-columns: 1.45fr repeat(3, minmax(0, 1fr));
  gap: 40px;
  padding: 52px 0 40px;
}

/* ── Brand panel ──────────────────────────────────────────────────── */
/* Logo, line and the Claim button grouped in one soft panel (option B,
   picked 2026-12-01) so the left side reads as one piece. */
.af-brandcol {
  display: grid;
  align-content: start;
  justify-items: start;
  margin-right: 24px;
  padding: 26px 26px 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
}

.af-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  text-decoration: none;
  border-radius: 4px;
}

.af-brand-mark {
  display: block;
  width: 50px;
  height: auto;
  flex-shrink: 0;
}

/* The navbar's wordmark (FlowHeader.vue): the app font at 800, scaled up
   to sit with the mark. */
.af-brand-name {
  font-family: 'Plus Jakarta Sans', Inter, Arial, sans-serif;
  font-size: 27px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.3px;
  color: #fff;
}

.af-tagline {
  margin: 0 0 22px;
  font-size: 14px;
  line-height: 1.65;
  color: #a9a4c2;
}

/* Opens the claim form. Brand teal, full width of the panel. */
.af-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  padding: 12px 22px;
  border-radius: 10px;
  background: #00a19a;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.2;
  text-decoration: none;
  transition: background-color 0.15s ease;
}
.af-cta:hover {
  background: #00b5ad;
}

/* ── Link columns ─────────────────────────────────────────────────── */
.af-col {
  display: grid;
  align-content: start;
  justify-items: start;
}

/* Bold white headings, sentence case, a short teal line underneath. */
.af-col h2 {
  position: relative;
  margin: 4px 0 12px;
  padding-bottom: 12px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.1px;
  color: #fff;
  white-space: nowrap;
}
.af-col h2::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 28px;
  height: 2px;
  border-radius: 2px;
  background: #6adccc;
}

/* Links a step smaller and softer than the headings; teal on hover. */
.af-link {
  display: block;
  margin: 9px 0;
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

/* ── Laptop-narrow: brand on its own row, three columns under it ──── */
@media (max-width: 1100px) {
  .af-top {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px 28px;
  }
  .af-brandcol {
    grid-column: 1 / -1;
    width: min(420px, 100%);
    box-sizing: border-box;
    margin-right: 0;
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
