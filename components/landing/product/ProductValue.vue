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
            <p class="pv-step">{{ step.step }}</p>
            <h3>{{ step.title }}</h3>
            <p class="pv-step-text">{{ step.text }}</p>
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
  margin-top: 22px !important;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #b9b4d1;
}

/* Three steps read top to bottom, each on its own soft tile (no rules
   between them): the label carries the order, the words do the rest. */
.pv-path {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pv-path li {
  padding: 22px 26px 24px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 16px;
}
.pv-step {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #edcd83;
}
.pv-path h3 {
  margin: 8px 0 6px;
  font-size: 22px;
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
    padding: 18px 18px 20px;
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
