<template>
  <!-- The hero's "See how it works" links here. -->
  <section id="journey" class="lj" :class="{ 'lj--panel': panel }" aria-labelledby="lj-title">
    <div class="lj-inner">
      <div class="lj-box">
      <p class="lj-eyebrow">More than a claim</p>
      <h2 id="lj-title">Every step builds <TypedPhrase text="something" /></h2>
      <p class="lj-lede">
        Your Passport is not a document you put away and forget. Start today, build it over time and
        be better prepared for whatever comes next.
      </p>

      <div
        ref="journey"
        class="lj-journey"
        :class="{ 'is-running': onScreen && !focused }"
        @focusin="onFocus"
        @focusout="focused = false"
      >
        <ol class="lj-steps">
          <li v-for="(step, i) in steps" :key="step.name">
            <button
              type="button"
              class="lj-step"
              :aria-current="i === current ? 'step' : undefined"
              @click="current = i"
            >
              <span class="lj-number" aria-hidden="true">0{{ i + 1 }}</span>
              <span>
                <strong>{{ step.name }}</strong>
                <small>{{ step.summary }}</small>
              </span>
            </button>
          </li>
        </ol>

        <div class="lj-panel" :aria-live="focused ? 'polite' : 'off'">
          <p class="lj-top"><span>Your property journey</span><span>Interactive preview</span></p>
          <div class="lj-stack">
            <div v-for="(step, i) in steps" :key="step.name" :class="{ 'is-on': i === current }">
              <h3>{{ step.title }}</h3>
              <p class="lj-text">{{ step.text }}</p>
            </div>
          </div>
          <div class="lj-progress" aria-hidden="true">
            <span v-for="(step, i) in steps" :key="step.name" :class="{ 'is-done': i < current }">
              <!-- Fills up, then the next step opens by itself. -->
              <i
                v-if="i === current"
                class="lj-timer"
                @animationend="current = (i + 1) % steps.length"
              />
            </span>
          </div>
          <p class="lj-meta">Step {{ current + 1 }} of {{ steps.length }} · {{ steps[current]!.stage }}</p>
          <div class="lj-stack lj-milestone">
            <p v-for="(step, i) in steps" :key="step.name" :class="{ 'is-on': i === current }">
              {{ step.milestone }}
            </p>
          </div>
        </div>
      </div>

      <div v-if="!panel" class="lj-campaigns">
        <article v-for="item in campaigns" :key="item.title">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
          <div>
            <p class="lj-label">{{ item.label }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </article>
      </div>
      <p v-if="!panel" class="lj-note">
        Our Passport rewards experience is designed to recognise progress. More details will be
        announced as features become available. No particular reward or discount is guaranteed.
      </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

// panel: a navy panel inside the page width on the page background (the
// Product page), instead of a full-width navy band, and without the future
// rewards campaigns underneath.
defineProps<{ panel?: boolean }>()

const steps = [
  {
    name: 'Claim your home',
    summary: 'Verify identity and ownership',
    title: 'Your founding place',
    text: 'Create an account and complete the checks to establish your relationship with your home.',
    stage: 'Claim',
    milestone: 'Milestone: verified homeowner',
  },
  {
    name: 'Start your Passport',
    summary: 'Add your first information and documents',
    title: 'Your record begins',
    text: 'Add your first document or key piece of property information. Every useful detail is a step forward.',
    stage: 'Build',
    milestone: 'Milestone idea: first document added',
  },
  {
    name: 'Build a better record',
    summary: 'Keep it current and make progress',
    title: 'A home that keeps its history',
    text: 'Add improvements, guarantees and important records as things change. Review what is still missing.',
    stage: 'Maintain',
    milestone: 'Milestone idea: Passport preparation',
  },
  {
    name: 'Share when you’re ready',
    summary: 'Prepare for a future move, on your terms',
    title: 'Ready when you need it',
    text: 'Choose what to share with the people who need it when you prepare to move.',
    stage: 'Share',
    milestone: 'Milestone idea: first move with a Passport',
  },
]
const campaigns = [
  {
    label: 'Future milestone campaign',
    title: 'Passport Pioneers',
    text: 'Recognising homeowners who prepare their property record',
    // Passport
    icon: 'M6 3h12v18H6zM9 12l3-2.6 3 2.6v3.6H9zM9.5 6h5',
  },
  {
    label: 'Future milestone campaign',
    title: 'First moves',
    text: 'Celebrating early moves using a Property Passport',
    // Key
    icon: 'M2.5 12a4.5 4.5 0 1 0 9 0 4.5 4.5 0 1 0-9 0M11.5 12h10v4M17.5 12v3',
  },
  {
    label: 'Future referral campaign',
    title: 'Grow the movement',
    text: 'Invite others to begin their own property journey.',
    // Two homes
    icon: 'M2.5 19v-7.5L8 7l5.5 4.5V19zM13 7.5 16 5l5.5 4.5V19H17',
  },
]

const current = ref(0)

// The steps only move on while they are on screen, so a visitor starts at step 1.
const journey = ref<HTMLElement | null>(null)
const onScreen = ref(false)
const focused = ref(false)
let observer: IntersectionObserver | undefined

// Keyboard focus only: a clicked step keeps focus and would stop the steps.
function onFocus(event: FocusEvent) {
  focused.value = (event.target as HTMLElement).matches(':focus-visible')
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      onScreen.value = !!entries.at(-1)?.isIntersecting
    },
    { threshold: 0.35 },
  )
  observer.observe(journey.value!)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.lj {
  color: #fff;
  background: #231d45;
  /* Keeps the first line clear of the navbar. */
  scroll-margin-top: 40px;
}
.lj-inner {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0 56px;
}
/* Product page: the same content in a navy panel on the page background. */
.lj--panel {
  background: none;
}
.lj--panel .lj-inner {
  padding: 0 0 72px;
}
.lj--panel .lj-box {
  padding: 52px 56px 56px;
  background: #231d45;
  border-radius: 22px;
}
.lj p,
.lj h2,
.lj h3 {
  margin: 0;
}

.lj-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.lj h2 {
  margin-top: 12px;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.lj-lede {
  max-width: 590px;
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #d6d2e6;
}

/* ── Steps, with the open step's details beside them at the same height ── */
.lj-journey {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 20px;
  margin-top: 32px;
}
.lj-steps {
  display: grid;
  grid-auto-rows: 1fr;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.lj-step {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  height: 100%;
  min-height: 88px;
  padding: 16px 20px;
  font: inherit;
  text-align: left;
  color: #fff;
  background: none;
  border: 0;
  border-radius: 18px;
  cursor: pointer;
}
.lj-step:hover {
  background: #231d45;
}
/* Only the step that opens fades in; the one before it closes at once. */
.lj-step[aria-current] {
  background: #00a19a;
  box-shadow: 0 5px 0 #231d45;
  transition:
    background 0.25s,
    box-shadow 0.25s;
}
.lj-number {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  font-size: 14px;
  font-weight: 800;
  color: #00a19a;
  background: #403a63;
  border-radius: 10px;
}
.lj-step[aria-current] .lj-number {
  color: #00a19a;
  background: #fff;
}
.lj-step strong,
.lj-step small {
  display: block;
}
.lj-step strong {
  font-size: 16.5px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.015em;
}
.lj-step small {
  margin-top: 3px;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.45;
  color: #d6d2e6;
}
.lj-step[aria-current] small {
  color: #fff;
}
.lj-timer {
  display: block;
  height: 100%;
  background: #00a19a;
  transform: scaleX(0);
  transform-origin: left;
  animation: lj-fill 5s linear paused forwards;
}
.is-running .lj-timer {
  animation-play-state: running;
}
@keyframes lj-fill {
  to {
    transform: scaleX(1);
  }
}

.lj-panel {
  display: flex;
  flex-direction: column;
  padding: 30px 32px 32px;
  color: #231d45;
  background: #fff;
  border-radius: 22px;
}
.lj-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 16px;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #00a19a;
}
.lj-top span:last-child {
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
  color: #635f7b;
}
/* All four in one grid cell: the longest sets the height, so nothing jumps. */
.lj-stack {
  display: grid;
}
.lj-stack > * {
  grid-area: 1 / 1;
  visibility: hidden;
  opacity: 0;
}
.lj-stack > .is-on {
  visibility: visible;
  opacity: 1;
  transition: opacity 0.25s ease;
}
.lj-panel > .lj-stack:not(.lj-milestone) {
  flex: 1;
  align-items: center;
  padding: 20px 0;
}
.lj-panel h3 {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.lj-text {
  margin-top: 12px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.lj-progress {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.lj-progress span {
  height: 6px;
  overflow: hidden;
  background: #d5e3df;
  border-radius: 2px;
}
.lj-progress .is-done {
  background: #00a19a;
}
.lj-meta {
  margin-top: 10px !important;
  font-size: 13px;
  font-weight: 700;
  color: #00a19a;
}
.lj-milestone {
  margin-top: 18px;
  padding: 16px 18px;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.45;
  background: #d9efe9;
  border-radius: 12px;
}

/* ── Future campaigns ── */
.lj-campaigns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  margin-top: 48px;
}
.lj-campaigns article {
  display: flex;
  gap: 18px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.55;
  color: #d6d2e6;
}
.lj-campaigns svg {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  padding: 11px;
  fill: none;
  stroke: #231d45;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
  background: #f4c76b;
  border-radius: 14px;
  box-shadow: 0 4px 0 #b98525;
}
.lj-label {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #f4c76b;
}
.lj-campaigns h3 {
  margin: 8px 0 6px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #fff;
}
.lj-note {
  margin-top: 36px !important;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #c9c5de;
}
.lj-step:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .lj-inner {
    zoom: var(--wide-zoom, 1);
  }
}

/* Steps two by two, details underneath. */
@media (max-width: 900px) {
  .lj--panel .lj-box {
    padding: 40px 32px 36px;
  }
  .lj-journey {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
  .lj-steps {
    grid-template-columns: 1fr 1fr;
  }
  .lj-campaigns {
    gap: 24px;
    margin-top: 36px;
  }
  .lj-campaigns article {
    flex-direction: column;
  }
}
@media (max-width: 640px) {
  .lj-inner {
    width: calc(100% - 32px);
    padding: 48px 0 40px;
  }
  .lj-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lj h2 {
    font-size: clamp(26px, 8.4vw, 40px);
  }
  .lj-journey {
    gap: 22px;
    margin-top: 24px;
  }
  /* Compact, so the steps and their details fit on one phone screen. */
  .lj-steps {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
  .lj-step {
    gap: 12px;
    min-height: 64px;
    padding: 9px 14px;
  }
  .lj-number {
    width: 36px;
    height: 36px;
  }
  .lj-step strong {
    font-size: 15.5px;
  }
  .lj-step small {
    margin-top: 1px;
    font-size: 13px;
  }
  .lj-panel {
    padding: 20px 18px 18px;
  }
  .lj-panel > .lj-stack:not(.lj-milestone) {
    align-items: start;
    padding: 12px 0 16px;
  }
  .lj-panel h3 {
    font-size: 23px;
  }
  .lj-text {
    margin-top: 8px !important;
    font-size: 14.5px;
    line-height: 1.5;
  }
  .lj-milestone {
    margin-top: 12px;
    padding: 12px 14px;
    font-size: 13.5px;
  }
  .lj-campaigns {
    grid-template-columns: minmax(0, 1fr);
  }
  .lj-campaigns article {
    flex-direction: row;
  }  .lj--panel .lj-inner {
    padding-bottom: 48px;
  }
  .lj--panel .lj-box {
    padding: 30px 18px 22px;
    border-radius: 18px;
  }
}
/* No timer, so the steps stay put until chosen. */
@media (prefers-reduced-motion: reduce) {
  .lj-timer {
    animation: none;
    transform: none;
  }
}
</style>
