<template>
  <!-- One navy panel: the argument on the left, the three things a homeowner
       does about it as a short path on the right. -->
  <section class="pv" aria-labelledby="pv-title">
    <div ref="el" class="wn-inner pv-inner" :class="state">
      <div class="pv-panel">
        <div class="pv-copy">
          <p class="wn-eyebrow">Every investment tells a story</p>
          <h2 id="pv-title" class="wn-title">Your home is more than its last sale price.</h2>
          <p class="pv-lede">
            Two homes on the same street can have very different stories. The new roof. The
            extension. The energy improvements.
          </p>
          <p class="pv-text">
            Every improvement deserves to be documented. Preserve the evidence of the work, care and
            investment you’ve put into your home, so a valuer can consider its individual condition,
            specification and history alongside comparable sales.
          </p>
          <p class="pv-note">Documenting improvements does not guarantee a higher valuation or sale price.</p>
        </div>

        <ol class="pv-path">
          <li v-for="(step, i) in STEPS" :key="step.title" :style="{ '--i': i }">
            <span class="pv-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path :d="step.icon" /></svg>
            </span>
            <div>
              <p class="pv-step">{{ step.step }}</p>
              <h3>{{ step.title }}</h3>
              <p class="pv-step-text">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.2)

const STEPS = [
  {
    step: '01 / Record',
    title: 'Show the work.',
    text: 'Keep invoices, certificates, approvals and photographs together.',
    // A camera.
    icon: 'M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  },
  {
    step: '02 / Preserve',
    title: 'Keep the evidence.',
    text: 'Build a record of improvements, maintenance and guarantees.',
    // A folder.
    icon: 'M3 6h6l2 2h10v11H3zM3 10h18',
  },
  {
    step: '03 / Demonstrate',
    title: 'Make your investment visible.',
    text: 'Share relevant evidence with an estate agent, surveyor or valuer when you choose. A better-documented home can support a better-informed valuation alongside market evidence and professional judgement.',
    // Shared outward.
    icon: 'M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8',
  },
]
</script>

<style scoped>
.pv-inner {
  padding-top: 0;
}

.pv-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
  padding: 52px 56px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
}
.pv-panel .wn-eyebrow {
  color: #9ddbd8;
}
.pv-panel .wn-title {
  font-size: 44px;
  color: #fff;
}
.pv-lede {
  margin-top: 20px !important;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.55;
  color: #fff;
  text-wrap: pretty;
}
.pv-text {
  margin-top: 12px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #d6d3e6;
  text-wrap: pretty;
}
.pv-note {
  margin-top: 24px !important;
  padding-top: 16px;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #b9b4d1;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

/* Three steps joined by one line down their icons. */
.pv-path {
  position: relative;
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pv-path::before {
  content: '';
  position: absolute;
  top: 40px;
  bottom: 40px;
  left: 43px;
  width: 2px;
  background: rgba(157, 219, 216, 0.3);
}
.pv-path li {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 18px 20px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 16px;
}
.pv-icon {
  position: relative;
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 48px;
  height: 48px;
  background: #00857f;
  border-radius: 12px;
}
.pv-icon svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: #fff;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pv-step {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #edcd83;
}
.pv-path h3 {
  margin: 4px 0 6px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
}
.pv-step-text {
  font-size: 14.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #d6d3e6;
}

.is-armed .pv-path li {
  opacity: 0;
  transform: translateX(20px);
}
.is-in .pv-path li {
  animation: pv-in 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(0.15s + var(--i) * 0.22s);
}
@keyframes pv-in {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
}

@media (max-width: 1100px) {
  .pv-panel {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
    padding: 44px 40px;
  }
  .pv-copy {
    max-width: 680px;
  }
}
@media (max-width: 640px) {
  .pv-panel {
    padding: 30px 20px;
    border-radius: 18px;
  }
  .pv-panel .wn-title {
    font-size: clamp(28px, 8.4vw, 36px);
  }
  .pv-lede {
    font-size: 16px;
  }
  .pv-path li {
    gap: 14px;
    padding: 16px 14px;
  }
  .pv-icon {
    width: 42px;
    height: 42px;
  }
  .pv-path::before {
    left: 34px;
  }
  .pv-path h3 {
    font-size: 18px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pv-path li {
    animation: none !important;
  }
}
</style>
