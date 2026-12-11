<template>
  <!-- The hero's "See a sample" and the navbar's Product tab link here. -->
  <section id="core-products" class="lp" aria-labelledby="lp-title">
    <div class="lp-inner">
      <p class="lp-eyebrow">One home. More possibilities.</p>
      <h2 id="lp-title">Get to know <TypedPhrase text="umovingu" /></h2>
      <p class="lp-lede">
        A growing family of products to help you understand your home, look after it and be ready
        for whatever comes next
      </p>

      <div
        ref="carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label="umovingu products"
        @focusin="onFocus"
      >
        <div
          class="lp-track"
          :style="{ '--lp-turn': turn, '--lp-count': products.length }"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <article
            v-for="(product, i) in products"
            :key="product.id"
            class="lp-card"
            :class="[`lp-card--${product.id}`, { 'is-front': i === current }]"
            :style="{ '--i': i }"
            @click="onCardClick($event, i)"
          >
            <p class="lp-top">
              <span>{{ product.label }}</span>
              <span class="lp-badge">{{ product.badge }}</span>
            </p>
            <div class="lp-copy">
              <h3>{{ product.title }}</h3>
              <p>{{ product.text }}</p>
              <!-- The client's sample sends this one to the Product page. -->
              <SiteNavLink
                v-if="product.id === 'passport'"
                :to="siteLink('Product')"
                class="lp-link"
                :tabindex="i === current ? 0 : -1"
              >
                Discover the Property Passport <span aria-hidden="true">→</span>
              </SiteNavLink>
              <SiteNavLink
                v-else-if="product.id === 'buyer-passport'"
                :to="siteLink('Buyers')"
                class="lp-link"
                :tabindex="i === current ? 0 : -1"
              >
                Discover the Buyer Passport <span aria-hidden="true">→</span>
              </SiteNavLink>
            </div>
            <!-- HomeScore shows its example score as a ring instead of a picture. -->
            <div v-if="product.id === 'homescore'" class="lp-art lp-art--score">
              <p class="lp-score" aria-label="Example score 74 out of 100">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle class="lp-score-track" cx="60" cy="60" r="52" />
                  <circle class="lp-score-arc" cx="60" cy="60" r="52" pathLength="100" />
                </svg>
                <strong aria-hidden="true">74</strong>
                <small aria-hidden="true">Example score</small>
              </p>
            </div>
            <div v-else class="lp-art">
              <img
                :src="product.art ?? `/landing/${product.id}.webp`"
                :alt="product.artAlt"
                :width="product.artSize[0]"
                :height="product.artSize[1]"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
          </article>
        </div>

        <div class="lp-controls">
          <button type="button" aria-label="Previous product" @click="select(current - 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <div class="lp-dots">
            <button
              v-for="(product, i) in products"
              :key="product.id"
              type="button"
              :aria-label="`Show ${product.label}`"
              :aria-current="i === current || undefined"
              @click="select(i)"
            />
          </div>
          <button type="button" aria-label="Next product" @click="select(current + 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
          <button
            type="button"
            :aria-label="playing ? 'Pause rotation' : 'Resume rotation'"
            @click="toggle"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path :d="playing ? 'M9 6v12M15 6v12' : 'M9 6l9 6-9 6z'" />
            </svg>
          </button>
        </div>
        <p class="lp-hint">
          Select a card to bring it forward · tap the front card to pause or resume
        </p>
      </div>

      <!-- Who it's for: the navbar's Sellers, Buyers and Landlords link here
           until they have their own pages. -->
      <div id="audiences" class="lp-register">
        <div>
          <p class="lp-eyebrow">Free to join</p>
          <h3>Your next property journey <TypedPhrase text="starts here" /></h3>
          <p class="lp-register-text">
            Buying, renting, selling or letting? Exciting new products are coming to Umovingu.
            Create your free account today and be part of what comes next.
          </p>
        </div>
        <div class="lp-register-action">
          <NuxtLink :to="SIGNUP_PATH" class="lp-btn" @click="startFreeAccount">
            Create my free account <span aria-hidden="true">→</span>
          </NuxtLink>
          <small>No payment required to register.</small>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { SIGNUP_PATH, stashOnboardingAction } from '~/utils/appFlow'
import { siteLink } from '~/utils/landingSections'

// "Create my free account" is the free account (join-umu), unless the
// marketing site sent the visitor here to claim - same rule as the navbar.
const route = useRoute()
function startFreeAccount() {
  stashOnboardingAction(
    route.query.action === 'claim-property' ? 'claim-property' : 'join-umu',
  )
}

// id also names the picture in /landing and the card's colours.
const products = [
  {
    id: 'explore',
    label: 'Explore',
    badge: 'Coming soon',
    title: '22 million homes. More to discover',
    text: 'See property in a whole new light. A new experience is coming to umovingu.',
    artAlt: 'House with a map and magnifying glass',
    artSize: [471, 530],
  },
  {
    id: 'homescore',
    label: 'HomeScore',
    badge: 'Coming soon',
    title: 'Know your home inside out',
    text: 'Understand its energy performance, running costs and potential improvements.',
    artAlt: 'House with a garden',
    artSize: [549, 500],
  },
  {
    id: 'passport',
    label: 'Property Passport',
    badge: 'Available',
    title: 'Your home’s permanent record',
    text: 'Bring together its documents, history and improvements. Choose what to share.',
    // The teal Passport on its stand, a pair with the orange Buyer Passport.
    art: '/landing/clarity-passport.webp',
    artAlt: 'Teal Property Passport on a white stand',
    artSize: [308, 336],
  },
  {
    id: 'buyer-passport',
    label: 'Buyer Passport',
    badge: 'Coming soon',
    title: 'Be ready when you find the one',
    text: 'A smarter way to prepare for buying your next home.',
    artAlt: 'Orange Buyer Passport on a white stand',
    artSize: [308, 336],
  },
]

// Counts up or down without wrapping, so the ring always turns the short way.
const turn = ref(0)
const playing = ref(true)
const current = computed(() => wrap(turn.value))

function wrap(n: number) {
  return ((n % products.length) + products.length) % products.length
}

// Choosing a card stops the rotation, as in the client's sample.
function select(i: number) {
  playing.value = false
  schedule()
  const steps = wrap(i - current.value)
  turn.value += steps > products.length / 2 ? steps - products.length : steps
}

function toggle() {
  playing.value = !playing.value
  schedule(FIRST)
}

function onCardClick(event: MouseEvent, i: number) {
  if (i !== current.value) {
    event.preventDefault()
    select(i)
  } else if (!(event.target as HTMLElement).closest('a')) {
    toggle()
  }
}

// Keyboard focus only: a clicked button keeps focus too.
function onFocus(event: FocusEvent) {
  if (!playing.value || !(event.target as HTMLElement).matches(':focus-visible')) return
  playing.value = false
  schedule()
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
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) select(current.value + (dx < 0 ? 1 : -1))
}

// Client's timing: starts almost at once, then a 1.2s turn and a 2.4s rest.
const FIRST = 300
const EVERY = 3600
const carousel = ref<HTMLElement | null>(null)
let onScreen = false
let timer: ReturnType<typeof setTimeout> | undefined
let observer: IntersectionObserver | undefined

function schedule(delay = EVERY) {
  clearTimeout(timer)
  if (!playing.value || !onScreen) return
  timer = setTimeout(() => {
    turn.value++
    schedule()
  }, delay)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) playing.value = false
  observer = new IntersectionObserver(
    (entries) => {
      onScreen = !!entries.at(-1)?.isIntersecting
      schedule(FIRST)
    },
    { threshold: 0.1 },
  )
  observer.observe(carousel.value!)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  observer?.disconnect()
})
</script>

<style>
/* Registered so the browser can animate the number itself (has to be global). */
@property --lp-turn {
  syntax: '<number>';
  inherits: true;
  initial-value: 0;
}
</style>

<style scoped>
.lp {
  overflow-x: clip;
  background: radial-gradient(ellipse at 50% 66%, #cce8e2 0%, #edf5f1 39%, transparent 71%) #f3f2ef;
  /* Keeps the first line clear of the navbar. */
  scroll-margin-top: 40px;
}
.lp-inner {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0 56px;
}
.lp p,
.lp h2,
.lp h3 {
  margin: 0;
}

.lp-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #007a74;
}
.lp h2 {
  margin-top: 12px;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.lp-lede {
  max-width: 590px;
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

/* ── Ring of cards ── */
.lp-track {
  --card: 444px;
  /* How far out the side cards sit, in card widths: as far as with the
     first three cards (111% x sin 120deg). */
  --reach: 96%;
  display: grid;
  justify-content: center;
  grid-template-columns: var(--card);
  margin-top: 40px;
  perspective: 1400px;
  touch-action: pan-y;
  transition: --lp-turn 1.2s cubic-bezier(0.37, 0, 0.63, 1);
}
/* All in one grid cell, so the tallest sets the height. */
.lp-card {
  --angle: calc((var(--i) - var(--lp-turn)) * 360deg / var(--lp-count));
  --side: sin(var(--angle));
  /* 0 at the front, 1 at the sides, 2 at the very back. */
  --depth: calc(1 - cos(var(--angle)));
  position: relative;
  grid-area: 1 / 1;
  z-index: calc(100 - var(--depth) * 45);
  display: grid;
  grid-template: auto 1fr / minmax(0, 1fr) 178px;
  gap: 12px 16px;
  min-height: 306px;
  padding: 24px 24px 26px;
  color: var(--text);
  background: var(--bg);
  border-radius: 26px;
  /* White rim, solid edge like a thick card, soft shadow - as in the hero. */
  box-shadow:
    inset 0 0 0 1.5px var(--rim),
    0 6px 0 var(--edge),
    0 22px 32px rgba(20, 58, 60, 0.2);
  cursor: pointer;
  transform: translate3d(
      calc(var(--side) * var(--reach)),
      calc(var(--depth) * 19px - 7px),
      calc(var(--depth) * -104px)
    )
    rotateY(calc(var(--side) * -10deg)) rotateZ(calc(var(--side) * 2.2deg))
    scale(calc(1 - var(--depth) * 0.105));
}
/* Mist over the cards further back. Not opacity: they would show through each other. */
.lp-card::after {
  content: '';
  position: absolute;
  inset: 0 0 -6px;
  background: #e3f1ed;
  border-radius: inherit;
  opacity: calc(var(--depth) * 0.12);
  pointer-events: none;
}
.lp-card--explore {
  --rim: rgba(255, 255, 255, 0.9);
  --text: #231d45;
  --soft: #55506e;
  --accent: #00766f;
  --edge: #8fcec2;
  --chip: rgba(0, 133, 127, 0.1);
  --bg: linear-gradient(135deg, #f2faf8 0%, #d9f1ed 55%, #b9e6e0 100%);
}
.lp-card--homescore {
  --rim: rgba(255, 255, 255, 0.45);
  --text: #fff;
  --soft: #e2f5f3;
  --accent: #fff;
  --edge: #004f4c;
  --chip: rgba(255, 255, 255, 0.16);
  --bg: linear-gradient(135deg, #00857f 0%, #00766f 55%, #006560 100%);
}
.lp-card--buyer-passport {
  --rim: rgba(255, 255, 255, 0.7);
  --text: #231d45;
  --soft: #4a4462;
  --accent: #6f4706;
  --edge: #d9a843;
  --chip: rgba(255, 255, 255, 0.55);
  --bg: linear-gradient(160deg, #fff4d9 0%, #fbdd9b 100%);
}
.lp-card--buyer-passport .lp-link {
  color: #00766f;
}
.lp-card--passport {
  --rim: rgba(255, 255, 255, 0.45);
  --text: #fff;
  --soft: #cfcbe0;
  --accent: #fff;
  --edge: #110d28;
  --chip: rgba(255, 255, 255, 0.12);
  --bg: linear-gradient(135deg, #2f2859 0%, #231d45 60%, #1b1637 100%);
}

.lp-top {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
}
.lp-badge {
  padding: 5px 10px;
  font-size: 11px;
  letter-spacing: 0.03em;
  white-space: nowrap;
  color: var(--text);
  background: var(--chip);
  border-radius: 7px;
}
.lp-copy {
  align-self: center;
}
.lp h3 {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.lp-copy p {
  margin-top: 10px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  text-wrap: pretty;
  color: var(--soft);
}
.lp-link {
  display: inline-block;
  margin-top: 14px;
  font-size: 13.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #7be0d5;
  text-decoration: none;
  border-radius: 4px;
}
.lp-link span {
  display: inline-block;
  transition: transform 0.18s;
}
.lp-link:hover span {
  transform: translateX(3px);
}
.lp-art {
  position: relative;
  align-self: center;
  /* The picture grows a little as its card comes forward. */
  transform: scale(calc(1.04 - var(--depth) * 0.08));
}
.lp-art img {
  display: block;
  width: 100%;
  height: auto;
}
/* The score ring: a soft inner disc, a faint track, a mint arc 74% round. */
.lp-art--score {
  display: grid;
  place-items: center;
}
.lp-score {
  position: relative;
  display: grid;
  place-content: center;
  justify-items: center;
  width: 150px;
  height: 150px;
  margin: 0;
  color: #fff;
}
.lp-score::before {
  content: '';
  position: absolute;
  inset: 16px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
}
.lp-score svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}
.lp-score circle {
  fill: none;
  stroke-width: 12;
}
.lp-score-track {
  stroke: rgba(255, 255, 255, 0.22);
}
.lp-score-arc {
  stroke: #b6efe6;
  stroke-dasharray: 74 100;
}
.lp-score strong {
  position: relative;
  font-size: 46px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
}
.lp-score small {
  position: relative;
  margin-top: 5px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* ── Controls ── */
.lp-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 40px;
}
.lp-controls button {
  padding: 0;
  background: none;
  border: 0;
  cursor: pointer;
}
.lp-controls > button {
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
.lp-controls > button:hover {
  color: #fff;
  background: #00857f;
  border-color: #00857f;
}
.lp-controls svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.lp-dots {
  display: flex;
}
/* Thin bar, finger-sized tap area. */
.lp-dots button {
  display: grid;
  place-items: center;
  width: 28px;
  height: 44px;
}
.lp-dots button::before {
  content: '';
  width: 20px;
  height: 4px;
  background: #b3cbc5;
  border-radius: 2px;
  transition: background 0.3s;
}
.lp-dots button[aria-current]::before {
  background: #00857f;
}
.lp-hint {
  margin-top: 14px !important;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.5;
  text-align: center;
  text-wrap: balance;
  color: #55506e;
}
/* ── Free to join ── */
.lp-register {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  /* As wide as the ring of cards above it, edge to edge. */
  max-width: 1150px;
  /* The demo's spacing below the carousel hint. */
  margin: 42px auto 0;
  padding: 32px 36px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #c3dad3,
    0 22px 34px rgba(20, 58, 60, 0.13);
  scroll-margin-top: 100px;
}
.lp-register h3 {
  --tp-color: #00a19a;
  margin-top: 8px;
  font-size: 26px;
}
.lp-register-text {
  max-width: 620px;
  margin-top: 8px !important;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.lp-register-action {
  display: grid;
  flex-shrink: 0;
  justify-items: center;
  gap: 10px;
}
.lp-register-action small {
  font-size: 12.5px;
  font-weight: 500;
  color: #635f7b;
}
.lp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 24px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #fff;
  text-decoration: none;
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.lp-btn:hover {
  background: #006f6a;
}
.lp-btn span {
  transition: transform 0.18s;
}
.lp-btn:hover span {
  transform: translateX(3px);
}
.lp .lp-btn:focus-visible {
  outline-color: #00857f;
}

.lp button:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}
.lp a:focus-visible {
  outline: 2px solid #7be0d5;
  outline-offset: 3px;
}

/* Big screens - same proportions as the laptop, and the card ring at 85%
   like the hero wallet, so the cards don't look oversized on the client's
   24" screen. Laptops keep the full size. */
@media (min-width: 1367px) {
  .lp-inner {
    zoom: var(--wide-zoom, 1);
  }
  .lp-track {
    zoom: 0.85;
  }
  /* The ring is at 85% here, so the card under it narrows to match. */
  .lp-register {
    max-width: 980px;
  }
}

@media (max-width: 900px) {
  .lp-register {
    flex-direction: column;
    align-items: stretch;
    gap: 22px;
  }
}
@media (max-width: 640px) {
  .lp-register {
    padding: 26px 22px;
  }
  .lp-register h3 {
    font-size: 22px;
  }
  .lp-btn {
    width: 100%;
    padding: 0 8px;
  }
  .lp-inner {
    width: calc(100% - 32px);
    padding: 48px 0 40px;
  }
  .lp-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lp h2 {
    font-size: clamp(26px, 8.4vw, 40px);
  }
  .lp-track {
    --card: min(100% - 16px, 400px);
    margin-top: 28px;
  }
  .lp-card {
    grid-template-columns: minmax(0, 1fr) 112px;
    gap: 12px 10px;
    min-height: 264px;
    padding: 18px 18px 20px;
    border-radius: 22px;
  }
  .lp-top {
    font-size: 11.5px;
    letter-spacing: 0.06em;
  }
  .lp h3 {
    font-size: 22px;
  }
  .lp-copy p {
    margin-top: 8px;
    font-size: 13.5px;
  }
  .lp-score {
    width: 112px;
    height: 112px;
  }
  .lp-score::before {
    inset: 12px;
  }
  .lp-score strong {
    font-size: 34px;
  }
  .lp-score small {
    font-size: 8px;
  }
  .lp-controls {
    gap: 10px;
    margin-top: 30px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .lp-track {
    transition: none;
  }
}
</style>
