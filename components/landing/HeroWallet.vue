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
            'hw-card--tall': card.tallArt,
            'hw-card--story': card.id === 'story',
            'is-active': slotOf(card.id) === 0,
            'is-leaving': leaving === card.id,
          },
        ]"
        :style="{ '--slot': slotOf(card.id) }"
        :aria-label="card.label"
        tabindex="-1"
      >
        <!-- Folded: one line in the stack. Its title stays on as the open card's heading. -->
        <button
          type="button"
          class="hw-tab"
          :inert="slotOf(card.id) === 0"
          :aria-label="`Show ${card.label} card`"
          @click="select(card.id, true)"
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
              <strong class="hw-figure">£40</strong>
              <span>Future homeowner benefits for founders<small>As we roll out · subject to terms</small></span>
            </div>
            <div v-else-if="card.id === 'homescore'" class="hw-detail">
              <div class="hw-ring" role="img" aria-label="Example HomeScore 74 out of 100">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle class="hw-ring-track" cx="32" cy="32" r="28" />
                  <circle class="hw-ring-arc" cx="32" cy="32" r="28" pathLength="100" />
                </svg>
                <strong>74</strong>
                <small>/100</small>
              </div>
              <span>
                Example: bills 22% above similar homes<br />
                Potential savings up to £330/year<br />
                Lower your bills and carbon footprint
              </span>
            </div>
            <div v-else-if="card.id === 'story'" class="hw-detail">
              <strong class="hw-figure">14 <small>days</small></strong>
              <span>
                vs UK average <b>179 days</b><br />
                <b>£0</b> in lost survey fees
              </span>
            </div>
            <dl v-else-if="card.id === 'market'" class="hw-stats">
              <div><dt>Avg sale</dt><dd>120 days</dd></div>
              <div><dt>Collapse</dt><dd>1 in 3</dd></div>
              <div><dt>Example cost</dt><dd>£2.7k</dd></div>
            </dl>

            <div class="hw-actions">
              <span v-if="!card.actions" class="hw-soon">Coming soon</span>
              <template v-for="action in card.actions" :key="action.label">
                <ClaimLink v-if="action.claim" class="hw-btn">
                  {{ action.label }}<span aria-hidden="true">→</span>
                </ClaimLink>
                <button
                  v-else-if="action.article"
                  type="button"
                  class="hw-btn"
                  aria-haspopup="dialog"
                  @click="read(action.article)"
                >
                  {{ action.label }}<span aria-hidden="true">→</span>
                </button>
                <a
                  v-else
                  :href="action.href"
                  class="hw-btn"
                  :class="{ 'hw-btn--quiet': action.quiet }"
                  @click.exact="scrollToSection"
                >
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
          @click="select(card.id)"
        >
          <!-- The filling bar is also the clock: when it is full, the next
               card comes up. Pausing it (keyboard focus) pauses the deck. -->
          <span :class="{ 'is-timing': playing && order[0] === card.id }" @animationend="show(order[1])" />
        </button>
      </div>
      <div class="hw-ctrls">
        <button type="button" aria-label="Previous card" @click="select(order.at(-1))">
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
        <button type="button" aria-label="Next card" @click="select(order[1])">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 6 15 12 9 18" /></svg>
        </button>
      </div>
    </div>

    <WalletArticle v-if="article" :id="article" @close="article = null" />
  </div>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import WalletArticle from '~/components/landing/WalletArticle.vue'
import { scrollToSection, siteLink } from '~/utils/landingSections'

// Card wallet in the landing hero: one open card on top of a stack of folded
// ones, changing every few seconds. Copy is the client's sample (2026-12-03).
interface CardAction {
  label: string
  claim?: boolean
  // Opens a popup (WalletArticle.vue).
  article?: 'story' | 'market'
  // A section further down the page.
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
  // The picture runs down the whole right side of the card.
  tallArt?: boolean
  // None = "Coming soon".
  actions?: CardAction[]
}

// The client's order (2026-12-08): Founding Homeowners first.
const CARDS: WalletCard[] = [
  {
    id: 'founder',
    tone: 'mint',
    label: 'Founding Homeowners',
    summary: 'Be among the first to redefine homeownership',
    badge: 'Limited edition',
    goldBadge: true,
    title: 'You only get to be first once',
    text: 'Claim your Property Passport and receive your Founding Homeowner certificate.',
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
    summary: 'A sample of your future private rewards wallet',
    badge: 'Coming soon',
    goldBadge: true,
    title: 'Your Founding Rewards wallet',
    text: 'A preview of the rewards and savings you could track as a founder',
    art: '/landing/founding-rewards.webp',
    artAlt: 'Illustrative Founding Rewards wallet on a phone',
    artSize: [760, 950],
    tallArt: true,
    actions: [{ label: 'Discover founding rewards', href: '#founding-promise' }],
  },
  {
    id: 'explore',
    tone: 'mint',
    label: 'Explore',
    summary: 'Discover more about homes across England and Wales',
    badge: 'Coming soon',
    title: 'Explore homes across England and Wales',
    text: 'See what we already know: value, history, energy, planning, local area and more.',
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
    summary: 'Build your home’s verified digital record',
    badge: 'Available',
    title: 'Everything about your home. Finally, where it belongs',
    text: 'Every document. Every improvement. Every investment. Store, verify and securely share everything from deeds and planning permissions to guarantees and surveys. One permanent Property Passport that grows with your home.',
    art: '/landing/passport.webp',
    artAlt: 'Property Passport with documents',
    artSize: [412, 368],
    actions: [
      { label: 'Claim my Property Passport', claim: true },
    ],
  },
  {
    id: 'story',
    tone: 'gold',
    label: 'Illustrative story',
    summary: 'Imagine what preparation could make possible',
    badge: '5 min read',
    title: 'Imagine being ready before your first viewing',
    text: 'Aisha built her Property Passport before selling. Documents ready. Information organised. Her home was prepared before her buyer arrived.',
    art: '/landing/story.webp',
    artAlt: 'Keys on a house keyring',
    artSize: [510, 406],
    actions: [{ label: 'Read her story', article: 'story' }],
  },
  {
    id: 'market',
    tone: 'navy',
    label: 'Why it matters',
    summary: 'Understand the challenges behind a move',
    badge: 'Why it matters',
    title: 'The cost of not knowing',
    text: 'Missing documents. Hidden issues. Unexpected costs. Discover why knowing more about your home matters.',
    art: '/landing/market.webp',
    artAlt: 'Property market chart',
    artSize: [551, 440],
    actions: [{ label: 'Read the case', article: 'market' }],
  },
]

// Card ids from the top of the stack down; the first one is open.
const order = ref(CARDS.map((c) => c.id))
const playing = ref(true)
// The card that was open last: it folds up while the others glide.
const leaving = ref<string | null>(null)

const slotOf = (id: string) => order.value.indexOf(id)

const cardEls: Record<string, HTMLElement | null> = {}
function setCardEl(id: string, el: unknown) {
  cardEls[id] = el as HTMLElement | null
}

// Turns the deck until this card is on top, like a wheel.
function show(id?: string) {
  const at = order.value.indexOf(id ?? '')
  if (at < 1) return
  leaving.value = order.value[0] ?? null
  order.value = [...order.value.slice(at), ...order.value.slice(0, at)]
}

// The popup that is open. Opening one stops the deck, like choosing a card.
const article = ref<'story' | 'market' | null>(null)
function read(id: 'story' | 'market') {
  playing.value = false
  article.value = id
}

// Choosing a card stops the deck; the play button starts it again.
function select(id?: string, moveFocus = false) {
  playing.value = false
  show(id)
  // The tab that was pressed is now hidden, so keep focus on its card.
  if (moveFocus && id) nextTick(() => cardEls[id]?.focus({ preventScroll: true }))
}
</script>

<style scoped>
.hw {
  --face: 344px;
  --tab: 48px;
  /* How far each folded card tucks under the one above it. */
  --lap: 6px;
  --speed: 1.45s;
  --glide: cubic-bezier(0.32, 0.02, 0.18, 1);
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
  border-radius: 17px;
  /* White rim, solid edge like a thick card, soft shadow. */
  box-shadow:
    inset 0 0 0 1.5px var(--rim),
    0 4px 0 var(--edge),
    0 12px 19px rgba(35, 29, 69, 0.2);
  transform: translateY(calc(var(--face) - var(--lap) + (var(--slot) - 1) * var(--tab)))
    scale(calc(1 - var(--slot) * 0.01));
  transform-origin: top center;
  transition:
    transform var(--speed) var(--glide),
    height var(--speed) var(--glide),
    border-radius var(--speed) var(--glide),
    box-shadow var(--speed) var(--glide);
  will-change: transform;
}
.hw-card:focus {
  outline: none;
}
/* Rises out of the stack and unfolds. */
.hw-card.is-active {
  height: var(--face);
  border-radius: 26px;
  box-shadow:
    inset 0 0 0 1.5px var(--rim),
    0 6px 0 var(--edge),
    0 22px 32px rgba(35, 29, 69, 0.25);
  transform: translateY(0) scale(1);
}
/* Folds as it drops, then sinks behind the others to its new place. */
.hw-card.is-leaving:not(.is-active) {
  transition-duration: var(--speed), 0.667s, 0.667s, 0.667s;
  transition-timing-function: cubic-bezier(0.65, 0, 0.3, 1), cubic-bezier(0.33, 0, 0.67, 1);
  /* The client's two-part drop; the line above is for browsers without linear(). */
  transition-timing-function:
    linear(0.000 0.0%, 0.010 4.6%, 0.036 9.2%, 0.074 13.8%, 0.120 18.4%, 0.170 23.0%, 0.220 27.6%, 0.266 32.2%, 0.304 36.8%, 0.330 41.4%, 0.340 46.0%, 0.429 48.2%, 0.518 50.3%, 0.619 53.0%, 0.716 56.3%, 0.798 60.0%, 0.869 64.9%, 0.924 70.8%, 0.965 78.4%, 0.991 88.1%, 1.000 100.0%),
    cubic-bezier(0.33, 0, 0.67, 1);
  animation: hw-sway var(--speed);
}
@keyframes hw-sway {
  46% {
    translate: -8px 0;
  }
}

/* ── Colours ── */
.hw-card--mint {
  --rim: rgba(255, 255, 255, 0.9);
  --text: #231d45;
  --soft: #55506e;
  --accent: #00a19a;
  --edge: #00a19a;
  --line: rgba(0, 161, 154, 0.2);
  --chip: rgba(0, 161, 154, 0.1);
  --bg: #d9f1ed;
}
.hw-card--navy {
  --rim: rgba(255, 255, 255, 0.45);
  --text: #fff;
  --soft: #cfcbe0;
  --accent: #fff;
  --edge: #231d45;
  --line: rgba(255, 255, 255, 0.14);
  --chip: rgba(255, 255, 255, 0.12);
  --bg: #231d45;
}
.hw-card--teal {
  --rim: rgba(255, 255, 255, 0.45);
  --text: #fff;
  --soft: #e2f5f3;
  --accent: #fff;
  --edge: #231d45;
  --line: rgba(255, 255, 255, 0.24);
  --chip: rgba(255, 255, 255, 0.16);
  --bg: #00a19a;
}
.hw-card--gold {
  --rim: rgba(255, 255, 255, 0.6);
  --text: #231d45;
  --soft: #231d45;
  --accent: #231d45;
  --edge: #b07f2c;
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
  inset: 0 0 auto;
  z-index: 1;
  height: calc(var(--tab) + var(--lap));
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto 18px;
  align-content: center;
  align-items: center;
  column-gap: 12px;
  row-gap: 1px;
  padding: 10px 20px 0 24px;
  text-align: left;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
}
.hw-tab > * {
  transition:
    transform var(--speed) var(--glide),
    opacity 0.5s 0.4s;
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
}
.hw-tab:hover .hw-chevron {
  transform: translateX(3px);
  transition-duration: 0.2s, 0.5s;
}
/* Open: the title drops level with the badge, which moves over the arrow. */
.is-active .hw-tab .hw-label {
  transform: translateY(9px);
}
.is-active .hw-tab .hw-badge {
  transform: translateX(26px);
}
.is-active .hw-tab-desc,
.is-active .hw-chevron {
  opacity: 0;
  transition-duration: var(--speed), 0.24s;
  transition-delay: 0s;
}

/* ── Open card ── */
.hw-face {
  position: absolute;
  inset: 0 0 auto;
  height: var(--face);
  display: flex;
  flex-direction: column;
  padding: 45px 24px 20px;
  opacity: 0;
  transform: translateY(9px);
  transition:
    opacity 0.24s ease-out,
    transform 0.24s ease-out;
}
.is-active .hw-face {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.70s 0.22s cubic-bezier(0.2, 0.3, 0.6, 1),
    transform 0.70s 0.22s cubic-bezier(0.2, 0.3, 0.6, 1);
}
.is-leaving:not(.is-active) .hw-face {
  transform: translateY(-8px);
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
  transform: scale(0.8);
  transition: transform 0.24s ease-out;
}
/* The picture grows in as the card opens. */
.is-active .hw-art {
  transform: none;
  transition: transform 1.1s 0.22s cubic-bezier(0.22, 1, 0.36, 1);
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
  min-height: 48px;
  padding-top: 8px;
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
/* HomeScore: the score inside a ring filled to 74%. */
.hw-ring {
  position: relative;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  margin: -6px 0;
}
.hw-ring svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}
.hw .hw-ring circle {
  fill: none;
  stroke-width: 5;
}
.hw .hw-ring-track {
  stroke: rgba(255, 255, 255, 0.22);
}
.hw .hw-ring-arc {
  stroke: #fff;
  stroke-dasharray: 74 100;
  stroke-dashoffset: 74;
  transition: stroke-dashoffset 0.3s;
}
/* The arc fills as the card opens. */
.is-active .hw-ring-arc {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1.2s 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.hw-ring strong {
  position: relative;
  font-size: 20px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
}
.hw-ring small {
  position: relative;
  margin-top: 1px;
  font-size: 9.5px;
  font-weight: 700;
  line-height: 1;
  color: var(--soft);
}
.hw-stats {
  display: flex;
  margin: 0;
}
.hw-stats div {
  display: flex;
  flex-direction: column-reverse;
  padding: 0 18px;
}
.hw-stats div:first-child {
  padding-left: 0;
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
  font-family: inherit;
  color: #fff;
  text-decoration: none;
  background: #00a19a;
  border: 0;
  cursor: pointer;
  transition: background 0.18s;
}
.hw-btn:hover {
  background: #00857f;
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
  background: #231d45;
}
.hw-soon {
  background: var(--chip);
}

/* ── Picture down the side: rewards ── */
/* The picture runs down the whole right side; copy, figure and button
   stack on the left. */
.hw-card--tall .hw-face {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 216px;
  grid-template-rows: minmax(0, 1fr) auto;
  column-gap: 18px;
}
.hw-card--tall .hw-body {
  display: contents;
}
.hw-card--tall .hw-copy {
  align-self: center;
}
.hw-card--tall .hw-art {
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: center;
  width: 100%;
  max-height: 286px;
  margin-top: -14px;
}
.hw-card--tall .hw-foot {
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

/* ── Story: the figure is as tall as the two lines beside it ── */
.hw-card--story .hw-detail {
  gap: 16px;
  font-size: 13px;
  line-height: 1.45;
  white-space: nowrap;
}
.hw-card--story .hw-detail b {
  font-weight: 800;
}
.hw-card--story .hw-figure {
  font-size: 36px;
}
.hw-card--story .hw-figure small {
  margin-left: -3px;
  font-size: 18px;
  letter-spacing: -0.02em;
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
  background: #00a19a;
  transform: scaleX(0);
  transform-origin: left;
}
.hw-dot.is-on span::after {
  transform: none;
}
.hw-dot.is-on .is-timing::after {
  animation: hw-fill 5.9s linear both;
}
@keyframes hw-fill {
  from {
    transform: scaleX(0);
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
  outline: 2px solid #00a19a;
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

/* Big screens: the whole wallet at 85%, in the narrower column set by
   LandingHero.vue, so it doesn't outweigh the copy (the client's 24"
   screen). Laptops keep the full size. */
@media (min-width: 1367px) {
  .hw {
    zoom: 0.85;
  }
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
  }
  .hw-face {
    padding: 45px 18px 18px;
  }
  .hw-tab {
    grid-template-columns: 1fr auto;
    padding: 10px 18px 0;
  }
  .is-active .hw-tab :is(.hw-label, .hw-badge) {
    transform: translateY(5px);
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
  .hw-card--tall .hw-face {
    display: flex;
  }
  .hw-card--tall .hw-body {
    display: grid;
  }
  .hw-card--tall .hw-art {
    grid-column: auto;
    grid-row: auto;
    max-height: 196px;
    margin-top: 0;
  }
  .hw-card--tall .hw-foot {
    align-items: stretch;
    gap: 12px;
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
    padding-top: 0;
  }
  /* Small enough that the three lines beside it don't wrap. */
  .hw-ring {
    width: 56px;
    height: 56px;
    margin: 0;
  }
  .hw-ring strong {
    font-size: 18px;
  }
  .hw-ring small {
    font-size: 8.5px;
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

@media (max-width: 374px) {
  .hw-detail {
    gap: 7px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hw-card,
  .hw-card * {
    transition: none !important;
  }
  .hw-card,
  .hw-dot.is-on .is-timing::after {
    animation: none !important;
  }
  .hw-pause {
    display: none !important;
  }
}
</style>
