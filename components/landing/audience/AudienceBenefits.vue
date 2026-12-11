<template>
  <section class="hr" aria-labelledby="hr-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">{{ eyebrow }}</p>
      <h2 id="hr-title" class="wn-title">{{ title }} <TypedPhrase v-if="typed" :text="typed" flow /></h2>
      <p class="wn-text hr-lead">{{ lead }}</p>

      <div class="hr-cards">
        <article v-for="(item, i) in items" :key="item.title" class="hr-card" :style="{ '--i': i }">
          <p class="hr-num">{{ String(i + 1).padStart(2, '0') }}</p>
          <h3>{{ item.title }}</h3>
          <p class="wn-text">{{ item.text }}</p>
        </article>
      </div>

      <!-- Anything after the cards (Landlords' two actions). -->
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
// Three numbered benefit cards under a heading, on a "Who it's for" page.
import { useReveal } from '~/composables/useReveal'

defineProps<{
  eyebrow: string
  title: string
  /** The headline's teal ending, typed in after the title. */
  typed?: string
  lead: string
  items: { title: string; text: string }[]
}>()

const { el, state } = useReveal(0.2)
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
    0 22px 34px rgba(35, 29, 69, 0.08);
}
.hr-num {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #00a19a;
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
