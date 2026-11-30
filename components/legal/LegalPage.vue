<template>
  <div class="lgp">
    <FlowHeader wide :home-path="homePath" :back-fallback="backFallback" />

    <main class="lgp-body">
      <!-- Hero: title on the left, the key points on the right. Every line
           in the glance card is stated in the policy below. -->
      <header class="lgp-hero">
        <div class="lgp-hero-main">
          <div class="lgp-greeting">{{ greeting }}</div>
          <!-- Title split over two lines (titleLines) so it can be set large
               beside the glance card; falls back to one line. -->
          <h1 class="lgp-h1" :aria-label="title">
            <template v-if="titleLines?.length">
              <span v-for="(line, i) in titleLines" :key="i" class="lgp-h1-line" aria-hidden="true">
                {{ line }}<span v-if="i === titleLines.length - 1" class="lgp-dot">.</span>
              </span>
            </template>
            <template v-else>{{ title }}<span class="lgp-dot">.</span></template>
          </h1>
          <p class="lgp-lede">{{ lede }}</p>
          <div class="lgp-meta">
            <span v-for="m in meta" :key="m.text"><Icon :name="m.icon" />{{ m.text }}</span>
          </div>
        </div>

        <aside class="lgp-glance" aria-label="At a glance">
          <p class="lgp-glance-title">At a glance</p>
          <ul>
            <li v-for="g in glance" :key="g.strong">
              <span class="lgp-glance-ic"><Icon :name="g.icon" /></span>
              <span><strong>{{ g.strong }}</strong> {{ g.text }}</span>
            </li>
          </ul>
        </aside>
      </header>

      <div class="lgp-layout">
        <!-- Sticky contents + contact + the other policies. -->
        <aside class="lgp-side">
          <nav class="lgp-toc" aria-label="On this page">
            <p class="lgp-toc-title">On this page</p>
            <a
              v-for="s in sections"
              :key="s.id"
              :href="`#${s.id}`"
              class="lgp-toc-link"
              :class="{ active: activeId === s.id }"
              :aria-current="activeId === s.id ? 'true' : undefined"
              @click.prevent="scrollToSection(s.id)"
            >
              <span class="lgp-toc-num">{{ s.num }}</span>
              {{ s.title }}
            </a>
          </nav>

          <div class="lgp-contact">
            <p class="lgp-contact-title">{{ contactTitle }}</p>
            <p class="lgp-contact-sub">{{ contactSub }}</p>
            <a class="lgp-contact-btn" href="mailto:hello@umovingu.io">
              <Icon name="i-lucide-mail" />
              hello@umovingu.io
            </a>
          </div>

          <nav class="lgp-others" aria-label="Other policies">
            <p class="lgp-others-title">Other policies</p>
            <NuxtLink v-for="o in otherPolicies" :key="o.to" :to="o.to">
              {{ o.label }}
              <Icon name="i-lucide-arrow-up-right" />
            </NuxtLink>
          </nav>
        </aside>

        <!-- The policy itself: each page passes its <section class="lgp-sec">
             blocks in here. -->
        <div class="lgp-content">
          <slot />
          <p class="lgp-fineprint">{{ fineprint }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import FlowHeader from '~/components/core/FlowHeader.vue'
import { FLOW_HOME, LANDING_PATH } from '~/utils/appFlow'
import { useSignedIn } from '~/composables/useSignedIn'

// Shared layout for /legal/terms, /legal/privacy and /legal/cookies, after
// the main website's legal pages: the flow's navbar, a hero with an "At a
// glance" card, then a sticky contents list beside the policy (client
// request, 2026-11-30: navbar with Back, and fill the screen instead of a
// narrow centred column).

interface Section { id: string; num: string; title: string }

const props = defineProps<{
  greeting: string
  title: string
  // The title broken into lines for the big hero heading, e.g.
  // ['Terms of', 'Service'].
  titleLines?: string[]
  lede: string
  meta: { icon: string; text: string }[]
  glance: { icon: string; strong: string; text: string }[]
  sections: Section[]
  contactTitle: string
  contactSub: string
  fineprint: string
}>()

const ALL_POLICIES = [
  { to: '/legal/terms', label: 'Terms of Service' },
  { to: '/legal/privacy', label: 'Privacy Policy' },
  { to: '/legal/cookies', label: 'Cookie Policy' },
]
const route = useRoute()
const otherPolicies = computed(() => ALL_POLICIES.filter((p) => p.to !== route.path.replace(/\/+$/, '')))

// These pages are public (linked from the sign-up form), so the navbar's
// logo and Back fallback follow sign-in state: signed out they lead back
// into sign-up / the landing page rather than bouncing off /claim.
const signedIn = useSignedIn()
const homePath = computed(() => (signedIn.value ? FLOW_HOME : LANDING_PATH))
const backFallback = computed(() => (signedIn.value ? FLOW_HOME : '/onboarding/signup'))

// ── Contents highlighting ──
// The section nearest the top of the viewport is the one being read.
const activeId = ref(props.sections[0]?.id ?? '')
let observer: IntersectionObserver | null = null

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  activeId.value = id
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(history.state, '', `#${id}`)
}

onMounted(() => {
  const visible = new Map<string, number>()
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top)
        else visible.delete(e.target.id)
      }
      if (visible.size) {
        activeId.value = [...visible.entries()].sort((a, b) => a[1] - b[1])[0][0]
      }
    },
    { rootMargin: '-90px 0px -55% 0px', threshold: 0 },
  )
  for (const s of props.sections) {
    const el = document.getElementById(s.id)
    if (el) observer.observe(el)
  }
  const hash = location.hash.slice(1)
  if (hash && props.sections.some((s) => s.id === hash)) activeId.value = hash
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<!-- Not scoped: the policy blocks come in through the slot from each page,
     so these rules are namespaced under .lgp instead. -->
<style>
.lgp {
  --ink: #231d45;
  --ink-2: #4a5268;
  --ink-3: #8a90a6;
  --brand: #00a19a;
  --brand-deep: #00756f;
  --brand-wash: #eafaf8;
  --line: rgba(35, 29, 69, 0.08);
  min-height: 100dvh;
  background: #f3f2ef;
  color: #1f2b3f;
  font-family: 'Plus Jakarta Sans', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Same 1180px shell as the navbar and the claim pages, so the page uses the
   full content width; on big screens it scales by width like they do. */
.lgp-body {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 40px 0 80px;
}
@media (min-width: 1367px) {
  .lgp-body { zoom: var(--wide-zoom, 1); }
}

/* ── Hero ───────────────────────────────────────────────── */
/* Centred against the glance card (it was bottom-aligned, which left a big
   empty gap under the navbar). Big two-line title, smaller subtext. */
.lgp-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 48px;
  align-items: center;
  margin-bottom: 44px;
}
.lgp-greeting {
  font-size: 13px;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  color: var(--brand);
  font-weight: 800;
  margin-bottom: 14px;
}
.lgp-h1 {
  font-size: 78px;
  font-weight: 800;
  color: var(--ink);
  letter-spacing: -3px;
  line-height: 0.98;
  margin: 0;
}
.lgp-h1-line { display: block; }
.lgp-dot { color: var(--brand); }
.lgp-lede {
  margin: 20px 0 0;
  max-width: 50ch;
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--ink-2);
}
.lgp-meta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
.lgp-meta > span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border-radius: 10px;
  background: #fff;
  border: 1px solid var(--line);
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-2);
}
.lgp-meta > span > svg,
.lgp-meta > span > .iconify { width: 15px; height: 15px; color: var(--brand); flex-shrink: 0; }

.lgp-glance {
  padding: 26px;
  border-radius: 22px;
  background: linear-gradient(145deg, #241e4c, #14102f 75%);
  color: #fff;
  box-shadow: 0 22px 48px rgba(20, 16, 47, 0.24);
}
.lgp-glance-title {
  margin: 0 0 16px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #5eead4;
}
.lgp-glance ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; }
.lgp-glance li { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: #c9c5e6; }
.lgp-glance strong { color: #fff; font-weight: 800; }
.lgp-glance-ic {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: rgba(94, 234, 212, 0.14);
  color: #5eead4;
}
.lgp-glance-ic svg,
.lgp-glance-ic .iconify { width: 16px; height: 16px; }

/* ── Two-column layout ──────────────────────────────────── */
.lgp-layout {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}
.lgp-side {
  position: sticky;
  top: 88px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.lgp-toc,
.lgp-contact,
.lgp-others {
  border-radius: 18px;
  background: #fff;
  border: 1px solid var(--line);
}
.lgp-toc { padding: 16px 12px; }
.lgp-toc-title,
.lgp-others-title {
  margin: 0 8px 10px;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.lgp-toc-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-2);
  text-decoration: none;
  transition: background 0.15s ease, color 0.15s ease;
}
.lgp-toc-link:hover { background: #f7f6f2; color: var(--ink); }
.lgp-toc-num {
  flex-shrink: 0;
  width: 24px;
  font-size: 12px;
  font-weight: 800;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}
.lgp-toc-link.active { background: var(--brand-wash); color: var(--brand-deep); font-weight: 800; }
.lgp-toc-link.active .lgp-toc-num { color: var(--brand); }

.lgp-contact { padding: 18px; }
.lgp-contact-title { margin: 0 0 4px; font-size: 15px; font-weight: 800; color: var(--ink); }
.lgp-contact-sub { margin: 0 0 14px; font-size: 13px; line-height: 1.5; color: var(--ink-3); }
.lgp-contact-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 12px;
  border-radius: 10px;
  background: var(--brand);
  color: #fff;
  font-size: 13.5px;
  font-weight: 800;
  text-decoration: none;
  transition: background 0.15s ease;
}
.lgp-contact-btn:hover { background: #018e88; }
.lgp-contact-btn svg,
.lgp-contact-btn .iconify { width: 16px; height: 16px; }

.lgp-others { padding: 14px 12px; }
.lgp-others a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 10px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  color: var(--ink);
  text-decoration: none;
  transition: background 0.15s ease;
}
.lgp-others a:hover { background: #f7f6f2; }
.lgp-others a svg,
.lgp-others a .iconify { width: 15px; height: 15px; color: var(--ink-3); }

/* ── Policy sections (passed in by each page) ───────────── */
.lgp-content { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.lgp-sec {
  padding: 30px 34px;
  border-radius: 20px;
  background: #fff;
  border: 1px solid var(--line);
  box-shadow: 0 1px 2px rgba(26, 21, 53, 0.03), 0 8px 22px rgba(26, 21, 53, 0.04);
  scroll-margin-top: 90px;
}
.lgp-sec h2 {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 16px;
  font-size: 21px;
  font-weight: 800;
  color: var(--ink);
  letter-spacing: -0.4px;
  line-height: 1.3;
}
.lgp-num {
  flex-shrink: 0;
  padding: 4px 9px;
  border-radius: 8px;
  background: var(--brand-wash);
  color: var(--brand-deep);
  font-size: 12.5px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
}
.lgp-sec p {
  font-size: 15.5px;
  font-weight: 500;
  color: var(--ink-2);
  line-height: 1.75;
  margin: 0 0 12px;
}
.lgp-sec > :last-child { margin-bottom: 0; }
.lgp-sec a {
  color: var(--brand-deep);
  font-weight: 700;
  text-decoration: none;
  border-bottom: 1px solid rgba(0, 117, 111, 0.35);
}
.lgp-sec a:hover { border-bottom-color: var(--brand-deep); }
.lgp-sec strong { color: var(--ink); font-weight: 800; }
.lgp-sec code {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 13px;
  background: #f3f2ef;
  padding: 2px 6px;
  border-radius: 6px;
  color: var(--ink);
}

/* Ticked list. */
.lgp-list { list-style: none; margin: 0 0 14px; padding: 0; display: grid; gap: 10px; }
.lgp-list li {
  position: relative;
  padding-left: 30px;
  font-size: 15.5px;
  font-weight: 500;
  color: var(--ink-2);
  line-height: 1.6;
}
.lgp-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 4px;
  width: 19px;
  height: 19px;
  border-radius: 6px;
  background: var(--brand-wash)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2300a19a' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E")
    center / 11px no-repeat;
}

.lgp-callout {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px 16px;
  border-radius: 14px;
  background: #f5fbfa;
  border: 1px solid #d4efeb;
}
.lgp-sec p.lgp-callout { margin: 0 0 12px; }
.lgp-callout svg,
.lgp-callout .iconify { flex-shrink: 0; width: 18px; height: 18px; margin-top: 5px; color: var(--brand); }

/* Two-column rows: a label and its detail. */
.lgp-rows { border: 1px solid var(--line); border-radius: 14px; overflow: hidden; margin: 0 0 14px; }
.lgp-row {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  gap: 20px;
  align-items: center;
  padding: 13px 18px;
  font-size: 15px;
  line-height: 1.55;
  color: var(--ink-2);
}
.lgp-row + .lgp-row { border-top: 1px solid var(--line); }
.lgp-row:nth-child(odd) { background: #fbfaf8; }
.lgp-row strong { font-size: 15px; }
.lgp-tag {
  justify-self: start;
  padding: 4px 10px;
  border-radius: 7px;
  background: var(--brand-wash);
  color: var(--brand-deep);
  font-size: 13px;
  font-weight: 800;
}

/* Privacy: your-rights cards. */
.lgp-rights {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
  margin: 4px 0 16px;
}
.lgp-right {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border-radius: 14px;
  background: #fbfaf8;
  border: 1px solid var(--line);
  font-size: 14px;
  line-height: 1.5;
  color: var(--ink-2);
}
.lgp-right strong { font-size: 15px; }
.lgp-right-ic {
  width: 32px;
  height: 32px;
  margin-bottom: 6px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: var(--brand-wash);
  color: var(--brand);
}
.lgp-right-ic svg,
.lgp-right-ic .iconify { width: 16px; height: 16px; }

/* Privacy: contact details grid. */
.lgp-contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.lgp-contact-grid > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 14px;
  background: #fbfaf8;
  border: 1px solid var(--line);
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
}
.lgp-contact-grid small {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.lgp-contact-grid a { align-self: flex-start; }

/* Cookies: the cookie table. */
.lgp-table { border: 1px solid var(--line); border-radius: 14px; overflow: hidden; margin: 0 0 14px; }
.lgp-table-row {
  display: grid;
  grid-template-columns: 130px 120px minmax(0, 1fr) 110px;
  gap: 16px;
  align-items: center;
  padding: 13px 18px;
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--ink-2);
}
.lgp-table-row + .lgp-table-row { border-top: 1px solid var(--line); }
.lgp-table-row:nth-child(even) { background: #fbfaf8; }
.lgp-table-head {
  background: #f3f2ef !important;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.lgp-tag.ana { background: #eef0ff; color: #4446b8; }

.lgp-fineprint {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--ink-3);
  font-weight: 600;
  text-align: center;
}

/* ── Responsive ─────────────────────────────────────────── */
@media (max-width: 1080px) {
  .lgp-hero { grid-template-columns: 1fr; gap: 26px; }
  .lgp-h1 { font-size: 66px; letter-spacing: -2.4px; }
  .lgp-glance ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
/* Tablet / phone: one column; the contents list becomes a sideways-scrolling
   row above the policy, contact and other policies drop away (the policy's
   own contact section and the footer cover them). */
@media (max-width: 900px) {
  /* minmax(0, ...) + min-width: 0: without them the sideways-scrolling
     contents row stretched the column to its full ~900px length and every
     card ran off the right edge (clipped by .app's overflow-x: clip). */
  .lgp-layout { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .lgp-side { position: static; min-width: 0; }
  .lgp-toc {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
    padding: 8px;
  }
  .lgp-toc::-webkit-scrollbar { display: none; }
  .lgp-toc-title { display: none; }
  .lgp-toc-link { flex-shrink: 0; white-space: nowrap; }
  .lgp-contact,
  .lgp-others { display: none; }
  .lgp-table-row { grid-template-columns: 120px 110px minmax(0, 1fr) 90px; }
}
@media (max-width: 640px) {
  .lgp-body { width: calc(100% - 32px); padding: 24px 0 56px; }
  .lgp-h1 { font-size: 46px; letter-spacing: -1.6px; }
  .lgp-lede { font-size: 14.5px; }
  .lgp-glance { padding: 22px 20px; }
  .lgp-glance ul { grid-template-columns: 1fr; }
  .lgp-sec { padding: 22px 18px; }
  .lgp-sec h2 { font-size: 18.5px; }
  .lgp-sec p,
  .lgp-list li { font-size: 15px; }
  .lgp-row { grid-template-columns: 1fr; gap: 4px; }
  .lgp-contact-grid { grid-template-columns: 1fr; }
  /* Cookie table: each cookie as a stacked block. */
  .lgp-table-head { display: none; }
  .lgp-table-row { grid-template-columns: 1fr auto; gap: 6px 12px; }
  .lgp-table-row > div:nth-child(3) { grid-column: 1 / -1; }
  .lgp-table-row > div:nth-child(4) { grid-column: 1 / -1; font-size: 13px; color: var(--ink-3); font-weight: 700; }
  .lgp-table-row > div:nth-child(4)::before { content: 'Duration: '; }
}
</style>
