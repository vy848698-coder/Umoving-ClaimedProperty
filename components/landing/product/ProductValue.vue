<template>
  <!-- One navy panel: the argument on the left, the three things a homeowner
       does about it as a short path on the right. -->
  <section class="pv" aria-labelledby="pv-title">
    <div ref="el" class="wn-inner pv-inner" :class="state">
      <div class="pv-panel">
        <div class="pv-copy">
          <p class="wn-eyebrow">Every investment tells a story</p>
          <h2 id="pv-title" class="wn-title">
            Your home is more than <TypedPhrase text="its last sale price" flow />
          </h2>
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
            <span class="pv-num" aria-hidden="true">{{ step.step.split(' / ')[0] }}</span>
            <div class="pv-body">
              <p class="pv-step">{{ step.step.split(' / ')[1] }}</p>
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
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

const { el, state } = useReveal(0.2)

const STEPS = [
  {
    step: '01 / Record',
    title: 'Show the work',
    text: 'Keep invoices, certificates, approvals and photographs together.',
  },
  {
    step: '02 / Preserve',
    title: 'Keep the evidence',
    text: 'Build a record of improvements, maintenance and guarantees.',
  },
  {
    step: '03 / Demonstrate',
    title: 'Make your investment visible',
    text: 'Share relevant evidence with an estate agent, surveyor or valuer when you choose. A better-documented home can support a better-informed valuation alongside market evidence and professional judgement.',
  },
]
</script>

<style scoped>
.pv-inner {
  padding-top: 0;
}

.pv-panel {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  align-items: center;
  gap: 72px;
  padding: 64px 64px;
  color: #fff;
  background: #231d45;
  border-radius: 24px;
}
.pv-panel .wn-eyebrow {
  color: #9ddbd8;
}
.pv-panel .wn-title {
  max-width: 560px;
  margin-top: 12px !important;
  font-size: 54px;
  line-height: 1.04;
  letter-spacing: -0.04em;
  color: #fff;
  text-wrap: balance;
}
.pv-lede {
  max-width: 520px;
  margin-top: 26px !important;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: #fff;
  text-wrap: pretty;
}
.pv-text {
  max-width: 520px;
  margin-top: 14px !important;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.7;
  color: #cfcbe2;
  text-wrap: pretty;
}
.pv-note {
  max-width: 520px;
  margin-top: 28px !important;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #9d97bd;
}

/* Three steps read top to bottom, each on its own soft tile (no rules
   between them): a large gold numeral sets the order, the words do the rest. */
.pv-path {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pv-path li {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  align-items: start;
  gap: 18px;
  padding: 26px 30px 28px 26px;
  background: rgba(255, 255, 255, 0.055);
  border-radius: 18px;
  transition: background-color 0.25s ease;
}
.pv-path li:hover {
  background: rgba(255, 255, 255, 0.085);
}
.pv-num {
  font-size: 34px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  color: #edcd83;
}
.pv-step {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #9ddbd8;
}
.pv-path h3 {
  margin: 8px 0 8px;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
  color: #fff;
}
.pv-step-text {
  font-size: 14.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #cfcbe2;
  text-wrap: pretty;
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
  .pv-panel .wn-title {
    font-size: 46px;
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
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
    padding: 20px 20px 22px;
  }
  .pv-num {
    font-size: 26px;
  }
  .pv-path h3 {
    font-size: 19px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pv-path li {
    animation: none !important;
  }
}
</style>
