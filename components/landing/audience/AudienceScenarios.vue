<template>
  <section class="sq" aria-labelledby="sq-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">{{ eyebrow }}</p>
      <h2 id="sq-title" class="wn-title">{{ title }} <TypedPhrase v-if="typed" :text="typed" flow /></h2>
      <p class="wn-text sq-lead">{{ lead }}</p>

      <div class="sq-grid">
        <article v-for="(item, i) in items" :key="item.tag" class="sq-card" :style="{ '--i': i }">
          <p class="sq-tag">{{ item.tag }}</p>
          <h3>“{{ item.quote }}”</h3>
          <p class="wn-text sq-story">{{ item.story }}</p>
          <!-- The answer sits in a tinted tile instead of under a rule. -->
          <p class="sq-answer">
            <strong>{{ item.label ?? answerLabel }}:</strong> {{ item.answer }}
          </p>
        </article>
      </div>

      <!-- Anything between the cards and the small print (an AudiencePull). -->
      <slot />

      <p v-if="note" class="hm-micro sq-note">{{ note }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
// Four "what if" cards, each with what to do earlier, on a "Who it's for"
// page (Sellers: "Start earlier", Buyers: "Ask earlier").
import { useReveal } from '~/composables/useReveal'

defineProps<{
  eyebrow: string
  title: string
  /** The headline's teal ending, typed in after the title. */
  typed?: string
  lead: string
  /** `label` names the card's answer, in place of answerLabel. */
  items: { tag: string; quote: string; story: string; answer: string; label?: string }[]
  answerLabel?: string
  /** Small print under the cards (Landlords has none). */
  note?: string
}>()

const { el, state } = useReveal(0.15)
</script>

<style scoped>
.sq-lead {
  max-width: 820px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.sq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 40px;
}
.sq-card {
  display: flex;
  flex-direction: column;
  padding: 30px 30px 30px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
}
.sq-tag {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.sq-card h3 {
  margin-top: 12px !important;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: #231d45;
  text-wrap: balance;
}
.sq-story {
  flex: 1;
  margin-top: 10px !important;
  text-wrap: pretty;
}
.sq-answer {
  margin-top: 22px !important;
  padding: 16px 18px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  color: #231d45;
  background: #e3f0ec;
  border-radius: 14px;
  text-wrap: pretty;
}
.sq-answer strong {
  font-weight: 800;
  color: #00a19a;
}

.sq-note {
  max-width: 820px;
  margin-top: 26px !important;
}

/* ── Entrance ── */
.is-armed .sq-card {
  opacity: 0;
}
.is-in .sq-card {
  animation: sq-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.08s);
}
@keyframes sq-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 900px) {
  .sq-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
}
@media (max-width: 640px) {
  .sq-lead {
    font-size: 15.5px;
  }
  .sq-grid {
    margin-top: 28px;
  }
  .sq-card {
    padding: 24px 22px 22px;
    border-radius: 18px;
  }
  .sq-card h3 {
    font-size: 21px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .sq-card {
    animation: none;
  }
}
</style>
