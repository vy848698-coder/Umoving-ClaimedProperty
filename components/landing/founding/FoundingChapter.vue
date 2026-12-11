<template>
  <section class="fc" aria-labelledby="fc-title">
    <div ref="el" class="wn-inner fd-section" :class="state">
      <div class="fc-head">
        <div>
          <p class="wn-eyebrow">The next chapter</p>
          <h2 id="fc-title" class="wn-title">Every change starts with someone <TypedPhrase text="going first" /></h2>
        </div>
        <p class="wn-text">
          Our first million are more than the first people to claim a Passport. They are the
          homeowners starting a new chapter for their homes. We plan to celebrate the milestones
          that follow.
        </p>
      </div>

      <div class="fc-grid">
        <article
          v-for="(item, i) in CAMPAIGNS"
          :key="item.title"
          class="fd-card fc-card"
          :style="{ '--i': i }"
        >
          <p class="fc-tag">Planned campaign</p>
          <h3>{{ item.title }}</h3>
          <p class="wn-text">{{ item.text }}</p>
        </article>
      </div>

      <p class="fc-note">
        These future campaigns will recognise progress. Details of any additional milestone or
        referral incentives will be announced separately.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.2)

const CAMPAIGNS = [
  {
    title: 'Passport Pioneers',
    text: 'Celebrate the homeowners building their home’s permanent record, one document, one improvement and one chapter at a time.',
  },
  {
    title: 'First Moves',
    text: 'Share the stories of the first homeowners who use their Property Passport when they move, and what being prepared meant for them.',
  },
  {
    title: 'Grow the Movement',
    text: 'Help more homeowners discover a new way to own their homes. A movement built by people, one home at a time.',
  },
]
</script>

<style scoped>
/* Title and intro share the row, as in the Product page's section heads. */
.fc-head {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  align-items: end;
  gap: 64px;
}
.fc-head .wn-text {
  max-width: 560px;
  text-wrap: pretty;
}

.fc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 36px;
}
.fc-card {
  padding: 28px 28px 30px;
}
/* The home page's gold, for things still on the way. */
.fc-tag {
  display: inline-block;
  padding: 5px 9px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a5d0c;
  background: #fbf0d8;
  border-radius: 6px;
}
.fc-card h3 {
  margin-top: 18px !important;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.fc-card .wn-text {
  margin-top: 10px !important;
  font-size: 15px;
  text-wrap: pretty;
}

.fc-note {
  max-width: 900px;
  margin-top: 26px !important;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.6;
  color: #635f7b;
}

.is-armed .fc-card {
  opacity: 0;
}
.is-in .fc-card {
  animation: fc-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
@keyframes fc-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 1000px) {
  .fc-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .fc-head .wn-text {
    max-width: 680px;
  }
}
@media (max-width: 760px) {
  .fc-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    margin-top: 26px;
  }
}
@media (max-width: 640px) {
  .fc-card {
    padding: 24px 22px 26px;
  }
  .fc-card h3 {
    margin-top: 14px !important;
    font-size: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .fc-card {
    animation: none;
  }
}
</style>
