<template>
  <section class="hr" aria-labelledby="hr-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">Property, made clearer</p>
      <h2 id="hr-title" class="wn-title">Your home deserves a record of its own.</h2>
      <p class="wn-text hr-lead">
        Keep the evidence of the work you have done and the documents you may need, so you do not
        have to start again when circumstances change.
      </p>

      <div class="hr-cards">
        <article
          v-for="(item, i) in BENEFITS"
          :key="item.num"
          class="hr-card"
          :style="{ '--i': i }"
        >
          <p class="hr-num">{{ item.num }}</p>
          <h3>{{ item.title }}</h3>
          <p class="wn-text">{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.2)

const BENEFITS = [
  {
    num: '01',
    title: 'Know what you own',
    text: 'Bring together key information about your home and its history.',
  },
  {
    num: '02',
    title: 'Keep your records together',
    text: 'Organise guarantees, certificates and details of improvements.',
  },
  {
    num: '03',
    title: 'Be ready for what comes next',
    text: 'Find important information when you need it, not just when you sell.',
  },
]
</script>

<style scoped>
.hr-lead {
  max-width: 760px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.hr-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 40px;
}
/* White card with the home page's solid edge. */
.hr-card {
  padding: 30px 30px 34px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.08);
}
.hr-num {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #00857f;
}
.hr-card h3 {
  margin-top: 14px !important;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: #231d45;
  text-wrap: balance;
}
.hr-card .wn-text {
  margin-top: 10px !important;
  text-wrap: pretty;
}

/* ── Entrance ── */
.is-armed .hr-card {
  opacity: 0;
}
.is-in .hr-card {
  animation: hr-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.08s);
}
@keyframes hr-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 900px) {
  .hr-cards {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
}
@media (max-width: 640px) {
  .hr-lead {
    font-size: 15.5px;
  }
  .hr-cards {
    margin-top: 28px;
  }
  .hr-card {
    padding: 24px 22px 26px;
    border-radius: 18px;
  }
  .hr-card h3 {
    font-size: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .hr-card {
    animation: none;
  }
}
</style>
