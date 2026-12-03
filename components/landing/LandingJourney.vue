<template>
  <!-- The hero's "See how it works" links here. -->
  <section id="journey" class="lj" aria-labelledby="lj-title">
    <div class="lj-inner">
      <p class="lj-eyebrow">More than a claim</p>
      <h2 id="lj-title">Every step builds something</h2>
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
              <!-- Fills up, then the next step opens by itself. -->
              <span
                v-if="i === current"
                class="lj-timer"
                aria-hidden="true"
                @animationend="current = (i + 1) % steps.length"
              />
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
            <span v-for="(step, i) in steps" :key="step.name" :class="{ 'is-done': i <= current }" />
          </div>
          <p class="lj-meta">Step {{ current + 1 }} of {{ steps.length }} · {{ steps[current]!.stage }}</p>
          <div class="lj-stack lj-milestone">
            <p v-for="(step, i) in steps" :key="step.name" :class="{ 'is-on': i === current }">
              {{ step.milestone }}
            </p>
          </div>
        </div>
      </div>

      <div class="lj-campaigns">
        <article v-for="item in campaigns" :key="item.title">
          <p class="lj-label">{{ item.label }}</p>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
      <p class="lj-note">
        Our Passport rewards experience is designed to recognise progress. More details will be
        announced as features become available. No particular reward or discount is guaranteed.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const steps = [
  {
    name: 'Claim your home',
    summary: 'Verify identity and ownership.',
    title: 'Your founding place.',
    text: 'Create an account and complete the checks to establish your relationship with your home.',
    stage: 'Claim',
    milestone: 'Milestone: verified homeowner',
  },
  {
    name: 'Start your Passport',
    summary: 'Add your first information and documents.',
    title: 'Your record begins.',
    text: 'Add your first document or key piece of property information. Every useful detail is a step forward.',
    stage: 'Build',
    milestone: 'Milestone idea: first document added',
  },
  {
    name: 'Build a better record',
    summary: 'Keep it current and make progress.',
    title: 'A home that keeps its history.',
    text: 'Add improvements, guarantees and important records as things change. Review what is still missing.',
    stage: 'Maintain',
    milestone: 'Milestone idea: Passport preparation',
  },
  {
    name: 'Share when you’re ready',
    summary: 'Prepare for a future move, on your terms.',
    title: 'Ready when you need it.',
    text: 'Choose what to share with the people who need it when you prepare to move.',
    stage: 'Share',
    milestone: 'Milestone idea: first move with a Passport',
  },
]
const campaigns = [
  {
    label: 'Future milestone campaign',
    title: 'Passport Pioneers',
    text: 'Recognising homeowners who prepare their property record.',
  },
  {
    label: 'Future milestone campaign',
    title: 'First moves',
    text: 'Celebrating early moves using a Property Passport.',
  },
  {
    label: 'Future referral campaign',
    title: 'Grow the movement',
    text: 'Invite others to begin their own property journey.',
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
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0 56px;
}
.lj p,
.lj h2,
.lj h3 {
  margin: 0;
}

.lj-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #7be0d5;
}
.lj-eyebrow::before {
  content: '';
  width: 7px;
  height: 7px;
  background: #d69a2d;
  border-radius: 1px;
  transform: rotate(45deg);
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
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  height: 100%;
  min-height: 88px;
  padding: 16px 20px;
  overflow: hidden;
  font: inherit;
  text-align: left;
  color: #fff;
  background: #2e2850;
  border: 1px solid #4b4662;
  border-radius: 14px;
  cursor: pointer;
  transition:
    background 0.3s,
    border-color 0.3s;
}
.lj-step:hover {
  border-color: #7d779b;
}
.lj-step[aria-current] {
  background: #3b3560;
  border-color: #7be0d5;
}
.lj-number {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  font-size: 14px;
  font-weight: 800;
  color: #7be0d5;
  background: #403a63;
  border-radius: 10px;
  transition:
    color 0.3s,
    background 0.3s;
}
.lj-step[aria-current] .lj-number {
  color: #231d45;
  background: #7be0d5;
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
.lj-timer {
  position: absolute;
  inset: auto 0 0;
  height: 4px;
  background: #7be0d5;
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
  background: #f8faf9;
  border-radius: 18px;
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
  color: #007a74;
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
  transition: opacity 0.45s ease;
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
  background: #d5e3df;
  border-radius: 2px;
  transition: background 0.45s;
}
.lj-progress .is-done {
  background: #00857f;
}
.lj-meta {
  margin-top: 10px !important;
  font-size: 13px;
  font-weight: 700;
  color: #007a74;
}
.lj-milestone {
  margin-top: 18px;
  padding: 15px 18px;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.45;
  background: #fff;
  border: 1px solid #d5e3df;
  border-radius: 12px;
}

/* ── Future campaigns ── */
.lj-campaigns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 20px;
}
.lj-campaigns article {
  padding: 22px 24px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.55;
  color: #d6d2e6;
  background: #2e2850;
  border: 1px solid #4b4662;
  border-radius: 14px;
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
  margin-top: 22px !important;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #c9c5de;
}
.lj-step:focus-visible {
  outline: 2px solid #7be0d5;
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
  .lj-journey {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .lj-steps {
    grid-template-columns: 1fr 1fr;
  }
  .lj-campaigns {
    gap: 14px;
    margin-top: 14px;
  }
  .lj-campaigns article {
    padding: 20px 18px;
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
    gap: 12px;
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
    gap: 12px;
  }
}
/* No timer, so the steps stay put until chosen. */
@media (prefers-reduced-motion: reduce) {
  .lj-timer {
    display: none;
  }
}
</style>
