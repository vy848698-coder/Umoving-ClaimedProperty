<template>
  <section class="pb" aria-labelledby="pb-title">
    <div ref="el" class="wn-inner wn-ruled" :class="state">
      <p class="wn-eyebrow">Designed around your life</p>
      <h2 id="pb-title" class="wn-title">A smarter way to own a home.</h2>

      <!-- Know (navy, tall) beside Keep and Control; Prepare runs underneath. -->
      <div class="pb-grid">
        <article class="pb-card pb-know" style="--i: 0">
          <p class="pb-step">01 / Know</p>
          <h3>Know what you own.</h3>
          <p class="pb-text">
            Ownership details, boundaries, planning, alterations and the information that makes your
            home unique.
          </p>
          <ul class="pb-lines">
            <li v-for="line in LINES" :key="line.label">
              <span class="pb-line-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path :d="line.icon" /></svg>
              </span>
              {{ line.label }}
              <svg class="pb-line-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
            </li>
          </ul>
        </article>

        <article v-for="(card, i) in CARDS" :key="card.title" class="pb-card" :style="{ '--i': i + 1 }">
          <div class="pb-top">
            <span class="pb-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path :d="card.icon" /></svg>
            </span>
            <p class="pb-step">{{ card.step }}</p>
          </div>
          <h3>{{ card.title }}</h3>
          <p class="pb-text">{{ card.text }}</p>
        </article>

        <article class="pb-card pb-wide" style="--i: 3">
          <div>
            <div class="pb-top">
              <span class="pb-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 20 10 8l4 6 2-3 4 9zM14 4h4v4M18 4l-4 4" /></svg>
              </span>
              <p class="pb-step">04 / Prepare</p>
            </div>
            <h3>Whatever comes next, you’re already one step ahead.</h3>
            <p class="pb-text">
              Build your record gradually and keep it ready for whatever comes next. Professional
              checks may still be required.
            </p>
          </div>
          <!-- The record built up a little at a time. -->
          <ol class="pb-ready" aria-label="Build gradually">
            <li v-for="(stage, n) in STAGES" :key="stage" :style="{ '--n': n }">
              <span class="pb-ready-bar" aria-hidden="true"><i /></span>
              {{ stage }}
            </li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.15)

const LINES = [
  { label: 'Property details', icon: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5' },
  { label: 'Documents & certificates', icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4' },
  { label: 'Improvements & history', icon: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2' },
]

const CARDS = [
  {
    step: '02 / Keep',
    title: 'Keep your home’s record together.',
    text: 'Use your Vault for guarantees, records and important paperwork, ready to find whenever you need them.',
    // A vault.
    icon: 'M4 4h16v16H4zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 9V7M15 12h2M4 20v1.5M20 20v1.5',
  },
  {
    step: '03 / Control',
    title: 'Your information. Your rules.',
    text: 'Decide what to share, with whom and when. Invite collaborators when you need them.',
    // A shield with a check.
    icon: 'M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6zM9 12l2 2 4-4',
  },
]

const STAGES = ['Started', 'Kept current', 'Ready to share']
</script>

<style scoped>
.pb-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  grid-template-rows: auto auto;
  gap: 24px;
  margin-top: 36px;
}

/* The home page's card: white, one solid edge, no outline. */
.pb-card {
  display: flex;
  flex-direction: column;
  padding: 28px 30px 30px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.08);
}
.pb-card h3 {
  margin: 18px 0 8px;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
  text-wrap: balance;
  color: #231d45;
}
.pb-text {
  max-width: 560px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.pb-step {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.pb-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pb-icon,
.pb-line-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  background: #e5f4ef;
}
.pb-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
}
.pb-card svg {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pb-icon svg {
  width: 24px;
  height: 24px;
  stroke: #00857f;
  stroke-width: 1.9;
}

/* Know: the one navy card, as tall as Keep and Control together. */
.pb-know {
  grid-row: span 2;
  color: #fff;
  background: #231d45;
  box-shadow:
    0 6px 0 #0f0b26,
    0 22px 34px rgba(35, 29, 69, 0.2);
}
.pb-know .pb-step {
  color: #9ddbd8;
}
.pb-know h3 {
  margin-top: 14px;
  font-size: 34px;
  letter-spacing: -0.03em;
  color: #fff;
}
.pb-know .pb-text {
  font-size: 15.5px;
  color: #d6d3e6;
}
.pb-lines {
  display: grid;
  gap: 10px;
  margin: auto 0 0;
  padding: 28px 0 0;
  list-style: none;
}
.pb-lines li {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px 12px 12px;
  font-size: 15px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.07);
  border-radius: 12px;
}
.pb-line-icon {
  width: 38px;
  height: 38px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
.pb-line-icon svg {
  width: 20px;
  height: 20px;
  stroke: #9ddbd8;
  stroke-width: 1.9;
}
.pb-line-tick {
  width: 18px;
  height: 18px;
  margin-left: auto;
  stroke: #4fc8bf;
  stroke-width: 2.6;
}

/* Prepare: across the full width, the build-up meter beside the words. */
.pb-wide {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 440px);
  align-items: center;
  gap: 56px;
}
.pb-wide h3 {
  font-size: 28px;
}
/* Its label beside the icon, not out in the middle of the card. */
.pb-wide .pb-top {
  justify-content: flex-start;
  gap: 16px;
}
.pb-ready {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pb-ready li {
  font-size: 13px;
  font-weight: 700;
  color: #55506e;
}
.pb-ready li:last-child {
  color: #007a74;
}
.pb-ready-bar {
  display: block;
  height: 8px;
  margin-bottom: 10px;
  overflow: hidden;
  background: #e8efec;
  border-radius: 4px;
}
.pb-ready-bar i {
  display: block;
  height: 100%;
  background: #00a19a;
  transform-origin: left;
}

/* ── Scroll-in: cards rise in turn, the meter fills stage by stage ── */
.is-armed .pb-card {
  opacity: 0;
  transform: translateY(24px);
}
.is-armed .pb-ready-bar i {
  transform: scaleX(0);
}
.is-in .pb-card {
  animation: pb-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
.is-in .pb-ready-bar i {
  animation: pb-fill 0.5s ease backwards;
  animation-delay: calc(0.8s + var(--n) * 0.4s);
}
@keyframes pb-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}
@keyframes pb-fill {
  from {
    transform: scaleX(0);
  }
}

/* Tablets: Know across the top, Keep and Control side by side. */
@media (max-width: 1000px) {
  .pb-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .pb-know {
    grid-row: auto;
    grid-column: 1 / -1;
  }
  .pb-wide {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
}
@media (max-width: 700px) {
  .pb-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    margin-top: 26px;
  }
}
@media (max-width: 640px) {
  .pb-card {
    padding: 22px 22px 24px;
    border-radius: 18px;
  }
  .pb-icon {
    width: 42px;
    height: 42px;
  }
  .pb-card h3 {
    margin-top: 16px;
    font-size: 21px;
  }
  .pb-know h3 {
    font-size: 26px;
  }
  .pb-wide h3 {
    font-size: 21px;
  }
  .pb-lines li {
    font-size: 14.5px;
  }
  .pb-ready li {
    font-size: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pb-card,
  .pb-ready-bar i {
    animation: none !important;
  }
}
</style>
