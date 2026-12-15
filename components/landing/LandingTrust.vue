<template>
  <section id="trust" class="tr" aria-labelledby="tr-title">
    <div class="tr-inner">
      <div class="tr-head">
        <div>
          <p class="tr-eyebrow">Trust. Transparency. Progress</p>
          <h2 id="tr-title">Changing property <TypedPhrase text="for good" /></h2>
        </div>
        <div class="tr-side">
          <p class="tr-lede">Working with industry towards a more connected property market</p>
          <!-- Until Why Now has its own page its tab points at this section. -->
          <SiteNavLink v-if="siteLink('Why Now') !== '#trust'" :to="siteLink('Why Now')" class="tr-why">
            Why now? Explore the reform story <span aria-hidden="true">→</span>
          </SiteNavLink>
        </div>
      </div>

      <div
        ref="carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label="Industry engagement and ownership checks"
        @focusin="onFocus"
        @focusout="focused = false"
        @keydown.left.prevent="show(current - 1)"
        @keydown.right.prevent="show(current + 1)"
      >
        <div class="tr-track" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
          <article
            v-for="(org, i) in orgs"
            :key="org.name"
            class="tr-card"
            :class="{ 'is-front': offset(i) === 0, 'is-away': Math.abs(offset(i)) > 1 }"
            :style="{ '--d': offset(i) }"
            :aria-hidden="offset(i) !== 0"
            @click.capture="onCardClick($event, i)"
          >
            <p class="tr-kind">{{ org.kind }}</p>
            <h3>{{ org.name }}</h3>
            <component
              :is="org.href ? 'a' : 'div'"
              class="tr-logo"
              v-bind="
                org.href
                  ? {
                      href: org.href,
                      target: '_blank',
                      rel: 'noopener',
                      tabindex: offset(i) === 0 ? 0 : -1,
                    }
                  : {}
              "
            >
              <img
                :src="`/founder/${org.logo}`"
                :alt="`${org.name} logo`"
                :style="{ height: `${org.height}px`, transform: `translateX(${org.shift ?? 0}px)` }"
                draggable="false"
              />
            </component>
            <p class="tr-text">{{ org.text }}</p>
          </article>
        </div>

        <div class="tr-controls">
          <button type="button" aria-label="Previous organisation" @click="show(current - 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <div class="tr-dots">
            <button
              v-for="(org, i) in orgs"
              :key="org.name"
              type="button"
              :aria-label="`Show ${org.name}`"
              :aria-current="i === current || undefined"
              @click="show(i)"
            />
          </div>
          <button type="button" aria-label="Next organisation" @click="show(current + 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <p class="tr-notes">
        Our industry engagement also includes CFIT’s Open Property Smart Data initiative.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { siteLink } from '~/utils/landingSections'

// height: display height of each logo, so they look the same size side by side.
const orgs = [
  {
    kind: 'Industry membership',
    name: 'OPDA',
    logo: 'opda.png',
    height: 56,
    href: 'https://openpropdata.org.uk/',
    text: 'Industry membership: OpenProperty (the network behind Umovingu)',
  },
  {
    kind: 'Industry reform',
    name: 'Project 28 Charter',
    logo: 'project28.png',
    height: 58,
    text: 'An industry initiative focused on improving the home moving process',
  },
  {
    kind: 'Industry reform',
    name: 'DPMSG',
    logo: 'DPMSG.png',
    height: 56,
    text: 'Digital Property Market Steering Group',
  },
  {
    kind: 'Government engagement',
    name: 'Department for Business and Trade',
    logo: 'department.png',
    height: 72,
    href: 'https://www.gov.uk/government/organisations/department-for-business-and-trade',
    text: 'Engagement on Smart Data and property reform',
  },
  {
    kind: 'Ownership checks',
    name: 'HM Land Registry',
    logo: 'hmland.png',
    height: 76,
    // The file has blank space on its left.
    shift: -16,
    href: 'https://www.gov.uk/government/organisations/land-registry',
    text: 'Registered ownership checks in England and Wales',
  },
]

const current = ref(0)

/** Places from the front card, the short way round: -2 to 2. */
function offset(i: number) {
  const d = (i - current.value + orgs.length) % orgs.length
  return d > 2 ? d - orgs.length : d
}

function show(i: number) {
  current.value = (i + orgs.length) % orgs.length
  schedule()
}

// A side card comes to the front first; only the front card's link opens.
function onCardClick(event: MouseEvent, i: number) {
  if (i === current.value) return
  event.preventDefault()
  show(i)
}

let touchX = 0
let touchY = 0
function onTouchStart(event: TouchEvent) {
  touchX = event.changedTouches[0]!.clientX
  touchY = event.changedTouches[0]!.clientY
}
function onTouchEnd(event: TouchEvent) {
  const dx = event.changedTouches[0]!.clientX - touchX
  const dy = event.changedTouches[0]!.clientY - touchY
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current.value + (dx < 0 ? 1 : -1))
}

// Rotates by itself while on screen, even under the mouse.
const carousel = ref<HTMLElement | null>(null)
const focused = ref(false)
let onScreen = false
let timer: ReturnType<typeof setInterval> | undefined
let observer: IntersectionObserver | undefined

// Keyboard focus only: a clicked arrow keeps focus and would stop the rotation.
function onFocus(event: FocusEvent) {
  focused.value = (event.target as HTMLElement).matches(':focus-visible')
}

function schedule() {
  clearInterval(timer)
  if (!observer) return
  timer = setInterval(() => {
    if (onScreen && !focused.value) show(current.value + 1)
  }, 3000)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver((entries) => {
    // The last entry is the newest; fast scrolling can deliver several.
    onScreen = !!entries.at(-1)?.isIntersecting
    schedule()
  })
  observer.observe(carousel.value!)
})
// A full 3 seconds again once keyboard focus has left.
watch(focused, schedule)
onBeforeUnmount(() => {
  clearInterval(timer)
  observer?.disconnect()
})
</script>

<style scoped>
.tr {
  overflow-x: clip;
  background: #f3f2ef;
}
.tr-inner {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  /* Same background as the hero above, so the two paddings read as one gap. */
  padding: 16px 0 56px;
}
.tr p,
.tr h2,
.tr h3 {
  margin: 0;
}

.tr-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  align-items: end;
  gap: 56px;
}
.tr-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.tr h2 {
  margin-top: 12px;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.tr-side {
  padding-bottom: 6px;
}
.tr-why {
  display: inline-flex;
  gap: 8px;
  margin-top: 12px;
  font-size: 15px;
  font-weight: 700;
  color: #00a19a;
  text-decoration: none;
}
.tr-why:hover {
  color: #00857f;
}
.tr-why:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}
.tr-lede {
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

/* ── Cards ── */
.tr-track {
  --card: min(372px, 32%);
  --step: 104%;
  display: grid;
  justify-content: center;
  grid-template-columns: var(--card);
  margin-top: 44px;
  touch-action: pan-y;
}
/* All in one grid cell, so the tallest sets the height. */
.tr-card {
  grid-area: 1 / 1;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 248px;
  padding: 26px 28px;
  background: #fff;
  border-radius: 22px;
  /* Solid edge like a thick card, soft shadow - as in the hero. */
  box-shadow:
    0 5px 0 #cbdcd7,
    0 14px 26px rgba(35, 29, 69, 0.1);
  cursor: pointer;
  transform: translateX(calc(var(--d) * var(--step))) scale(0.92);
  transition:
    transform 1s cubic-bezier(0.45, 0, 0.15, 1),
    opacity 0.8s ease,
    box-shadow 0.8s ease;
}
.tr-card.is-front {
  z-index: 2;
  box-shadow:
    0 6px 0 #00a19a,
    0 24px 38px rgba(35, 29, 69, 0.18);
  cursor: default;
  /* Lifts above its neighbours as it comes to the front. */
  transform: translateY(-14px);
}
.tr-card.is-away {
  opacity: 0;
  pointer-events: none;
}
.tr-kind {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #00a19a;
}
.tr h3 {
  margin-top: 8px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #231d45;
}
.tr-logo {
  display: flex;
  align-items: center;
  align-self: flex-start;
  height: 80px;
  margin: 12px 0;
  border-radius: 6px;
}
.tr-logo img {
  display: block;
  width: auto;
  max-width: 100%;
  object-fit: contain;
  /* Trims the grey hairline baked into the HM Land Registry file. */
  clip-path: inset(2px);
}
.tr-text {
  margin-top: auto !important;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  color: #55506e;
}

/* ── Controls ── */
.tr-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 38px;
}
.tr-controls button {
  padding: 0;
  background: none;
  border: 0;
  cursor: pointer;
}
.tr-controls > button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: #231d45;
  background: #fff;
  border: 1px solid #d5e3df;
  border-radius: 10px;
  transition:
    color 0.18s,
    background 0.18s,
    border-color 0.18s;
}
.tr-controls > button:hover {
  color: #fff;
  background: #00857f;
  border-color: #00857f;
}
.tr-controls svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.tr-dots {
  display: flex;
}
/* Thin bar, finger-sized tap area. */
.tr-dots button {
  display: grid;
  place-items: center;
  width: 28px;
  height: 44px;
}
.tr-dots button::before {
  content: '';
  width: 20px;
  height: 4px;
  background: #c3d6d1;
  border-radius: 2px;
  transition: background 0.3s;
}
.tr-dots button[aria-current]::before {
  background: #00a19a;
}
.tr a:focus-visible,
.tr button:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}

.tr .tr-notes {
  margin-top: 32px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.6;
  color: #231d45;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .tr-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 1100px) {
  .tr-head {
    grid-template-columns: minmax(0, 620px);
    gap: 16px;
  }
}
/* One card in full, its neighbours peeking in from the screen edges. */
@media (max-width: 900px) {
  .tr-track {
    --card: 372px;
  }
  .tr-card:not(.is-front, .is-away) {
    opacity: 0.55;
  }
}
@media (max-width: 640px) {
  .tr-inner {
    width: calc(100% - 32px);
    padding: 8px 0 40px;
  }
  .tr-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .tr h2 {
    font-size: clamp(26px, 8.4vw, 40px);
  }
  .tr-track {
    --card: min(100% - 24px, 372px);
    --step: 98%;
    margin-top: 28px;
  }
  .tr-card {
    padding: 22px;
  }
  .tr-controls {
    margin-top: 30px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tr-card {
    transition: none;
  }
}
</style>
