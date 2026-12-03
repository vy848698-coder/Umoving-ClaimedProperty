<template>
  <div class="hw">
    <section class="hw-deck" aria-label="Explore umovingu">
      <article
        v-for="card in CARDS"
        :key="card.id"
        :ref="(el) => setCardEl(card.id, el)"
        class="hw-card"
        :class="[
          `hw-card--${card.tone}`,
          {
            'is-active': slotOf(card.id) === 0,
            'is-leaving': leaving === card.id,
            'is-dropping': dropping === card.id,
          },
        ]"
        :style="{ '--slot': slotOf(card.id) }"
        :aria-label="card.label"
        tabindex="-1"
        @animationend.self="settle(card.id)"
      >
        <!-- Folded: one line in the stack. -->
        <button
          type="button"
          class="hw-tab"
          :inert="slotOf(card.id) === 0"
          :aria-label="`Show ${card.label} card`"
          @click="show(card.id, true)"
        >
          <span class="hw-label">{{ card.label }}</span>
          <span class="hw-tab-desc">{{ card.summary }}</span>
          <span class="hw-badge" :class="{ 'hw-badge--gold': card.goldBadge }">{{ card.badge }}</span>
          <svg class="hw-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <polyline points="9 6 15 12 9 18" />
          </svg>
        </button>

        <!-- Open: the full card. -->
        <div class="hw-face" :inert="slotOf(card.id) !== 0">
          <div class="hw-head">
            <span class="hw-label">{{ card.label }}</span>
            <span class="hw-badge" :class="{ 'hw-badge--gold': card.goldBadge }">{{ card.badge }}</span>
          </div>

          <div class="hw-body" :class="{ 'hw-body--wide': card.wideArt }">
            <div class="hw-copy">
              <h3>{{ card.title }}</h3>
              <p>{{ card.text }}</p>
            </div>
            <img
              :src="card.art"
              :alt="card.artAlt"
              :width="card.artSize[0]"
              :height="card.artSize[1]"
              class="hw-art"
              decoding="async"
            />
          </div>

          <div class="hw-foot">
            <div v-if="card.id === 'rewards'" class="hw-detail">
              <strong class="hw-figure">£60</strong>
              <span>Proposed future rewards target<small>Twice your £29.99 founding price</small></span>
            </div>
            <div v-else-if="card.id === 'homescore'" class="hw-detail">
              <strong class="hw-score">74<small>/100</small></strong>
              <span>
                Example: bills 22% above similar homes<br />
                Potential savings up to £330/year<br />
                Lower your bills and carbon footprint
              </span>
            </div>
            <div v-else-if="card.id === 'story'" class="hw-detail">
              <strong class="hw-figure">14 days</strong>
              <span>
                vs UK average 179 days · £0 in lost survey fees
                <small>Illustrative case · pending evidence review</small>
              </span>
            </div>
            <dl v-else-if="card.id === 'market'" class="hw-stats">
              <div><dt>Avg sale</dt><dd>179 days</dd></div>
              <div><dt>Collapse</dt><dd>1 in 3</dd></div>
              <div><dt>Lost</dt><dd>£2.7k</dd></div>
            </dl>

            <div class="hw-actions">
              <span v-if="!card.actions" class="hw-soon">Coming soon</span>
              <template v-for="action in card.actions" :key="action.label">
                <NuxtLink
                  v-if="action.claim"
                  to="/onboarding/signup"
                  class="hw-btn"
                  @click="stashOnboardingAction('claim-property')"
                >
                  {{ action.label }}<span aria-hidden="true">→</span>
                </NuxtLink>
                <a v-else :href="action.href" class="hw-btn" :class="{ 'hw-btn--quiet': action.quiet }">
                  {{ action.label }}<span v-if="!action.quiet" aria-hidden="true">→</span>
                </a>
              </template>
            </div>
          </div>
        </div>
      </article>
    </section>

    <div class="hw-controls">
      <p>Select any card to explore</p>
      <div class="hw-dots">
        <button
          v-for="card in CARDS"
          :key="card.id"
          type="button"
          class="hw-dot"
          :class="{ 'is-on': order[0] === card.id }"
          :aria-label="`Show ${card.label} card`"
          :aria-current="order[0] === card.id ? 'true' : undefined"
          @click="show(card.id)"
        >
          <!-- The filling bar is also the clock: when it is full, the next
               card comes up. Pausing it (hover, focus) pauses the deck. -->
          <span :class="{ 'is-timing': playing && order[0] === card.id }" @animationend="next" />
        </button>
      </div>
      <div class="hw-ctrls">
        <button type="button" aria-label="Previous card" @click="previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 6 9 12 15 18" /></svg>
        </button>
        <button
          type="button"
          class="hw-pause"
          :aria-label="playing ? 'Pause cards' : 'Play cards'"
          @click="playing = !playing"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path :d="playing ? 'M9 6v12M15 6v12' : 'M9 6l9 6-9 6z'" />
          </svg>
        </button>
        <button type="button" aria-label="Next card" @click="next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 6 15 12 9 18" /></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { stashOnboardingAction } from '~/utils/appFlow'

// Card wallet in the landing hero: one open card on top of a stack of folded
// ones, changing every few seconds. Copy is the client's sample (2026-12-03).
interface CardAction {
  label: string
  claim?: boolean
  href?: string
  quiet?: boolean
}
interface WalletCard {
  id: string
  tone: 'mint' | 'navy' | 'teal' | 'gold'
  label: string
  summary: string
  badge: string
  goldBadge?: boolean
  title: string
  text: string
  art: string
  artAlt: string
  artSize: [number, number]
  wideArt?: boolean
  // None = "Coming soon".
  actions?: CardAction[]
}

// The #links point at sections further down the page that are still to be built.
const CARDS: WalletCard[] = [
  {
    id: 'founder',
    tone: 'mint',
    label: 'Founding Homeowners',
    summary: 'Be part of the first 1 million shaping umovingu.',
    badge: 'First 1M',
    goldBadge: true,
    title: 'Join the million and change the face of home buying and selling.',
    text: 'Own your home’s story with a Property Passport and join homeowners helping shape a better way to buy and sell.',
    art: '/landing/certificate.webp',
    artAlt: 'Sample Founding Homeowner certificate',
    artSize: [1000, 698],
    wideArt: true,
    actions: [{ label: 'Claim your Property Passport', claim: true }],
  },
  {
    id: 'rewards',
    tone: 'navy',
    label: 'Founding Rewards',
    summary: 'A sample of your future private rewards wallet.',
    badge: 'Coming soon',
    goldBadge: true,
    title: 'Your Founding Rewards wallet',
    text: 'A preview of the rewards and savings you could track as a founder.',
    art: '/landing/certificate.webp',
    artAlt: 'Sample Founding Homeowner certificate',
    artSize: [1000, 698],
    wideArt: true,
    actions: [{ label: 'Discover founding rewards', href: '#founding-promise' }],
  },
  {
    id: 'explore',
    tone: 'mint',
    label: 'Explore',
    summary: 'See what we already know about any UK home.',
    badge: 'Coming soon',
    title: 'Explore any UK property',
    text: 'See what we already know – value, history, energy, planning, local area and more.',
    art: '/landing/explore.webp',
    artAlt: 'House with a map and magnifying glass',
    artSize: [471, 530],
  },
  {
    id: 'homescore',
    tone: 'teal',
    label: 'HomeScore',
    summary: 'Could your home be costing you more than it should?',
    badge: 'Coming soon',
    title: 'Could your home be costing you more than it should?',
    text: 'Discover hidden savings, compare with similar homes and see what your property is really telling you.',
    art: '/landing/homescore.webp',
    artAlt: 'House with a garden',
    artSize: [549, 500],
  },
  {
    id: 'passport',
    tone: 'navy',
    label: 'Property Passport',
    summary: 'Build your home’s verified digital record.',
    badge: 'Available',
    title: 'Everything your buyer will ask for. Before they ask.',
    text: 'Store, verify and securely share everything from deeds and planning to guarantees and surveys.',
    art: '/landing/passport.webp',
    artAlt: 'Property Passport with documents',
    artSize: [412, 368],
    actions: [
      { label: 'See a sample', href: '#product', quiet: true },
      { label: 'Claim my Property Passport', claim: true },
    ],
  },
  {
    id: 'story',
    tone: 'gold',
    label: 'A real story',
    summary: 'See how UMU is helping homeowners.',
    badge: '5 min read',
    title: 'Aisha sold in 14 days.',
    text: 'A two-bed semi in Coventry. No surveys lost. No fall-throughs. Sold March 2026.',
    art: '/landing/story.webp',
    artAlt: 'Keys on a house keyring',
    artSize: [510, 406],
    actions: [{ label: 'Read her story', href: '#story' }],
  },
  {
    id: 'market',
    tone: 'navy',
    label: 'Why moves fail',
    summary: 'Live property market insights.',
    badge: 'Why it matters',
    title: 'UK home sales are broken.',
    text: 'A third collapse before completion. The average that does complete takes nearly six months.',
    art: '/landing/market.webp',
    artAlt: 'Property market chart',
    artSize: [551, 440],
    actions: [{ label: 'Read the case', href: '#why' }],
  },
]

// Card ids from the top of the stack down; the first one is open.
const order = ref(CARDS.map((c) => c.id))
const playing = ref(true)
// The card being covered on its way to the bottom / dropping back in on top.
const leaving = ref<string | null>(null)
const dropping = ref<string | null>(null)

const slotOf = (id: string) => order.value.indexOf(id)

const cardEls: Record<string, HTMLElement | null> = {}
function setCardEl(id: string, el: unknown) {
  cardEls[id] = el as HTMLElement | null
}

// Brings a card to the top; the open one goes to the bottom of the stack.
function show(id: string, moveFocus = false) {
  const [open, ...rest] = order.value
  if (!open || id === open) return
  dropping.value = null
  leaving.value = open
  order.value = [id, ...rest.filter((c) => c !== id), open]
  // The tab that was pressed is now hidden, so keep focus on its card.
  if (moveFocus) nextTick(() => cardEls[id]?.focus({ preventScroll: true }))
}

function next() {
  const id = order.value[1]
  if (id) show(id)
}

function previous() {
  const id = order.value.at(-1)
  if (!id) return
  leaving.value = null
  dropping.value = id
  order.value = [id, ...order.value.slice(0, -1)]
}

function settle(id: string) {
  if (leaving.value === id) leaving.value = null
  if (dropping.value === id) dropping.value = null
}
</script>

<style scoped>
.hw {
  --face: 344px;
  --tab: 48px;
  /* How far each folded card tucks under the one above it. */
  --lap: 24px;
  --speed: 0.9s;
  --glide: cubic-bezier(0.22, 1, 0.36, 1);
  min-width: 0;
}

.hw-deck {
  position: relative;
  height: calc(var(--face) + var(--tab) * 6);
}

/* ── Stack ── */
.hw-card {
  position: absolute;
  inset: 0 0 auto;
  z-index: calc(10 - var(--slot));
  height: calc(var(--tab) + var(--lap));
  overflow: hidden;
  color: var(--text);
  background: var(--bg);
  border-radius: 20px;
  box-shadow:
    inset 0 0 0 1px var(--edge),
    0 6px 16px -8px rgba(35, 29, 69, 0.35);
  transform: translateY(calc(var(--face) - var(--lap) + (var(--slot) - 1) * var(--tab)))
    scale(calc(1 - var(--slot) * 0.007));
  transform-origin: top center;
  transition:
    transform var(--speed) var(--glide),
    height var(--speed) var(--glide);
}
.hw-card:focus {
  outline: none;
}
.hw-card.is-active {
  height: var(--face);
  transform: translateY(0) scale(1);
}

/* Stays put until the new card has covered it, then slides out from under the
   bottom of the stack - so the deck never shows a hole. */
.hw-card.is-leaving {
  transition: none;
  animation: hw-leave 1.15s both;
}
@keyframes hw-leave {
  0%,
  58% {
    height: var(--face);
    transform: translateY(0) scale(1);
  }
  58.01% {
    height: calc(var(--tab) + var(--lap));
    transform: translateY(calc(var(--face) - var(--lap) + var(--tab) * 4)) scale(0.958);
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }
}

/* Going back: unrolls from the top as the open card folds down below it. */
.hw-card.is-dropping {
  transition: none;
  animation: hw-drop var(--speed) var(--glide);
}
.is-dropping .hw-face,
.is-dropping .hw-tab {
  transition: none !important;
}
@keyframes hw-drop {
  from {
    clip-path: inset(0 0 100% 0 round 20px);
  }
  to {
    clip-path: inset(0 0 0 0 round 20px);
  }
}

/* ── Colours ── */
.hw-card--mint {
  --text: #231d45;
  --soft: #55506e;
  --accent: #00766f;
  --edge: rgba(0, 133, 127, 0.16);
  --line: rgba(0, 133, 127, 0.2);
  --chip: rgba(0, 133, 127, 0.1);
  --bg: linear-gradient(135deg, #f2faf8 0%, #d9f1ed 55%, #b9e6e0 100%);
}
.hw-card--navy {
  --text: #fff;
  --soft: #cfcbe0;
  --accent: #fff;
  --edge: rgba(255, 255, 255, 0.12);
  --line: rgba(255, 255, 255, 0.14);
  --chip: rgba(255, 255, 255, 0.12);
  --bg: linear-gradient(135deg, #2f2859 0%, #231d45 60%, #1b1637 100%);
}
.hw-card--teal {
  --text: #fff;
  --soft: #e2f5f3;
  --accent: #fff;
  --edge: rgba(255, 255, 255, 0.16);
  --line: rgba(255, 255, 255, 0.24);
  --chip: rgba(255, 255, 255, 0.16);
  --bg: linear-gradient(135deg, #00857f 0%, #00766f 55%, #006560 100%);
}
.hw-card--gold {
  --text: #231d45;
  --soft: #40375c;
  --accent: #231d45;
  --edge: rgba(255, 255, 255, 0.35);
  --line: rgba(35, 29, 69, 0.18);
  --chip: rgba(255, 255, 255, 0.35);
  --bg: linear-gradient(135deg, #f8d99a 0%, #f0c169 50%, #e0a43a 100%);
}

/* ── Shared bits ── */
.hw-label {
  display: inline-flex;
  align-items: center;
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--accent);
}
.hw-badge {
  padding: 5px 10px;
  font-size: 11px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--text);
  background: var(--chip);
  border-radius: 7px;
}
.hw-badge--gold {
  color: #231d45;
  background: #f4c76b;
}

/* ── Folded card ── */
.hw-tab {
  position: absolute;
  inset: var(--lap) 0 auto;
  height: var(--tab);
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto 18px;
  align-content: center;
  align-items: center;
  column-gap: 12px;
  row-gap: 1px;
  padding: 0 20px 0 24px;
  text-align: left;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  transition: opacity 0.25s 0.15s;
}
.hw-tab .hw-badge,
.hw-chevron {
  grid-row: 1 / 3;
}
.hw-tab .hw-badge {
  grid-column: 2;
}
.hw-tab .hw-label {
  font-size: 12px;
}
.hw-tab-desc {
  grid-column: 1;
  overflow: hidden;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.35;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--soft);
}
.hw-chevron {
  grid-column: 3;
  width: 18px;
  height: 18px;
  transition: transform 0.2s;
}
.hw-tab:hover .hw-chevron {
  transform: translateX(3px);
}
.is-active .hw-tab {
  opacity: 0;
  transition: opacity 0.12s;
}

/* ── Open card ── */
.hw-face {
  position: absolute;
  inset: 0 0 auto;
  height: var(--face);
  display: flex;
  flex-direction: column;
  padding: 20px 24px;
  opacity: 0;
  transition: opacity 0.12s;
}
.is-active .hw-face {
  opacity: 1;
  transition: opacity 0.4s 0.14s;
}
/* Swap open for folded only once it is out of sight. */
.is-leaving .hw-face,
.is-leaving .hw-tab {
  transition: opacity 0s 0.66s;
}

.hw-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.hw-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 216px;
  align-items: center;
  gap: 20px;
}
.hw-body--wide {
  grid-template-columns: minmax(0, 1fr) 248px;
}
.hw-copy h3 {
  margin: 0;
  font-size: 25px;
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.hw-body--wide h3 {
  font-size: 22px;
}
.hw-copy p {
  margin: 8px 0 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.5;
  text-wrap: pretty;
  color: var(--soft);
}
.hw-art {
  justify-self: end;
  width: 100%;
  height: auto;
  max-height: 190px;
  object-fit: contain;
}
/* This picture's shadow runs off its edge - fade it out. */
.hw-card--gold .hw-art {
  mask-image: linear-gradient(to right, #000 94%, transparent), linear-gradient(#000 93%, transparent);
  mask-composite: intersect;
}
.hw-body--wide .hw-art {
  border-radius: 8px;
  box-shadow: 0 12px 24px -10px rgba(35, 29, 69, 0.45);
}

.hw-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 60px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.hw-detail {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
}
.hw-detail span small {
  display: block;
  font-size: 11px;
  font-weight: 500;
  color: var(--soft);
}
.hw-figure {
  font-size: 26px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.hw-card--navy .hw-figure {
  color: #f4c76b;
}
.hw-score {
  flex-shrink: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  width: 48px;
  height: 48px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
  border: 2px solid currentColor;
  border-radius: 12px;
}
.hw-score small {
  margin-top: 2px;
  font-size: 10px;
  font-weight: 700;
}
.hw-stats {
  display: flex;
  margin: 0;
}
.hw-stats div {
  display: flex;
  flex-direction: column-reverse;
  padding: 0 18px;
  border-left: 1px solid var(--line);
}
.hw-stats div:first-child {
  padding-left: 0;
  border-left: 0;
}
.hw-stats dd {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.hw-stats dt {
  font-size: 11px;
  font-weight: 600;
  color: var(--soft);
}

.hw-actions {
  display: flex;
  flex-shrink: 0;
  gap: 10px;
}
.hw-btn,
.hw-soon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  padding: 0 16px;
  font-size: 13.5px;
  font-weight: 700;
  white-space: nowrap;
  border-radius: 12px;
}
.hw-btn {
  color: #fff;
  text-decoration: none;
  background: #00857f;
  transition: background 0.18s;
}
.hw-btn:hover {
  background: #006f6a;
}
.hw-btn span {
  transition: transform 0.18s;
}
.hw-btn:hover span {
  transform: translateX(3px);
}
.hw-btn--quiet {
  color: var(--text);
  background: var(--chip);
}
.hw-btn--quiet:hover {
  background: var(--line);
}
.hw-card--gold .hw-btn {
  background: #231d45;
}
.hw-card--gold .hw-btn:hover {
  background: #352d63;
}
.hw-soon {
  box-shadow: inset 0 0 0 1px var(--line);
}

/* ── Controls ── */
.hw-controls {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  margin-top: 14px;
}
.hw-controls p {
  margin: 0;
  font-size: 12.5px;
  font-weight: 500;
  color: #635f7b;
}
.hw-dots {
  display: flex;
}
.hw-dot {
  padding: 14px 3px;
  background: none;
  border: 0;
  cursor: pointer;
}
.hw-dot span {
  position: relative;
  display: block;
  width: 12px;
  height: 4px;
  overflow: hidden;
  background: #c3d8d4;
  border-radius: 2px;
  transition: width 0.4s var(--glide);
}
.hw-dot.is-on span {
  width: 34px;
}
.hw-dot span::after {
  content: '';
  position: absolute;
  inset: 0;
  background: #00857f;
  transform: scaleX(0);
  transform-origin: left;
}
.hw-dot.is-on span::after {
  transform: none;
}
.hw-dot.is-on .is-timing::after {
  animation: hw-fill 3s linear both;
}
@keyframes hw-fill {
  from {
    transform: scaleX(0);
  }
}
/* Hold the card while it is being read. */
@media (hover: hover) {
  .hw:has(.hw-deck:hover) .is-timing::after {
    animation-play-state: paused;
  }
}
.hw:has(:focus-visible) .is-timing::after {
  animation-play-state: paused;
}

.hw-ctrls {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}
.hw-ctrls button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  color: #231d45;
  background: #fff;
  border: 1px solid #d5e3df;
  border-radius: 10px;
  cursor: pointer;
  transition:
    color 0.18s,
    border-color 0.18s;
}
.hw-ctrls button:hover {
  color: #00857f;
  border-color: #00857f;
}
.hw-ctrls svg {
  width: 18px;
  height: 18px;
}
.hw svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hw button:focus-visible,
.hw-btn:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 2px;
}
.hw-tab:focus-visible,
.hw-card .hw-btn:focus-visible {
  outline-color: currentColor;
}
.hw-tab:focus-visible {
  outline-offset: -5px;
  border-radius: 14px;
}

/* Small laptops: narrower card beside the copy. */
@media (min-width: 1101px) and (max-width: 1240px) {
  .hw-body {
    grid-template-columns: minmax(0, 1fr) 168px;
  }
  .hw-body--wide {
    grid-template-columns: minmax(0, 1fr) 220px;
  }
  .hw-copy h3 {
    font-size: 21px;
  }
  .hw-btn,
  .hw-soon {
    padding: 0 13px;
    font-size: 13px;
  }
}

/* ── Phones ── */
@media (max-width: 640px) {
  .hw {
    --face: 464px;
    --tab: 52px;
    --lap: 20px;
  }
  .hw-face {
    padding: 18px;
  }
  .hw-tab {
    grid-template-columns: 1fr auto;
    padding: 0 18px;
  }
  /* Badge beside the title; the line below gets the full width. */
  .hw-tab .hw-badge {
    grid-row: 1;
    padding: 3px 7px;
    font-size: 10px;
  }
  .hw-tab-desc {
    grid-column: 1 / 3;
    font-size: 12px;
  }
  .hw-chevron {
    display: none;
  }
  .hw-label,
  .hw-tab .hw-label {
    font-size: 11.5px;
    letter-spacing: 0.07em;
  }
  .hw-body,
  .hw-body--wide {
    grid-template-columns: 1fr;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 14px;
    padding: 12px 0 16px;
  }
  .hw-art {
    order: -1;
    justify-self: center;
    width: auto;
    max-width: 100%;
    height: 100%;
    max-height: 196px;
  }
  .hw-copy h3,
  .hw-body--wide h3 {
    font-size: 20px;
  }
  .hw-foot {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  .hw-stats div {
    padding: 0 12px;
  }
  /* Two buttons stack, main one first. */
  .hw-actions {
    flex-wrap: wrap-reverse;
    gap: 8px;
  }
  .hw-actions > * {
    flex: 1 1 auto;
    padding: 0 10px;
  }
  .hw-controls {
    grid-template-columns: 1fr auto;
  }
  .hw-controls p {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hw-card,
  .hw-card.is-leaving,
  .hw-card.is-dropping,
  .hw-dot.is-on .is-timing::after {
    animation: none;
    transition: none;
  }
  .hw-pause {
    display: none !important;
  }
}
</style>
