<template>
  <section class="sq" aria-labelledby="sq-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">The questions that can change everything</p>
      <h2 id="sq-title" class="wn-title">Why find out weeks after the offer?</h2>
      <p class="wn-text sq-lead">
        Imagine spending weeks negotiating, paying for professional advice and planning your move,
        only to discover something that could have been investigated before you put your home on the
        market.
      </p>

      <div class="sq-grid">
        <article
          v-for="(item, i) in SCENARIOS"
          :key="item.tag"
          class="sq-card"
          :style="{ '--i': i }"
        >
          <p class="sq-tag">{{ item.tag }}</p>
          <h3>“{{ item.quote }}”</h3>
          <p class="wn-text sq-story">{{ item.story }}</p>
          <!-- The answer sits in a tinted tile instead of under a rule. -->
          <p class="sq-answer"><strong>Start earlier:</strong> {{ item.answer }}</p>
        </article>
      </div>

      <p class="hm-micro sq-note">
        Illustrative scenarios. The right response depends on the property and the advice of the
        professionals involved.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.15)

const SCENARIOS = [
  {
    tag: 'Leasehold and managed estates',
    quote: 'Where is the management pack?',
    story:
      'You paid for the pack. The managing agent cannot trace the payment. Your solicitor is chasing, your buyer is waiting, and news of planned major works could change what they can afford.',
    answer:
      'Keep lease details, charges, accounts and correspondence together. Find out what fresh information needs to be requested.',
  },
  {
    tag: 'Improvements and permissions',
    quote: 'Was that extension signed off?',
    story:
      'You remember the work being done years ago, but cannot locate the approvals or completion certificates. More enquiries follow and the buyer starts to question what else is missing.',
    answer:
      'Record improvements, upload the evidence you have and investigate missing records with the appropriate professional.',
  },
  {
    tag: 'Ownership and title',
    quote: 'There is a restriction on the title.',
    story:
      'A historic charge, access right or boundary question comes to light after the sale is agreed. Your solicitor may need further documents, consent or advice before you can proceed.',
    answer:
      'Organise ownership records and flag questions about the title for your conveyancer to review.',
  },
  {
    tag: 'Condition, searches and lending',
    quote: 'We need to reconsider our offer.',
    story:
      'A survey, search or lender requirement reveals something the buyer was not expecting. The agreed price may be questioned, or the buyer may decide not to proceed.',
    answer:
      'Keep existing reports, repair records and guarantees together. Make relevant information available and identify what still needs a current check.',
  },
]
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
    0 22px 34px rgba(20, 58, 60, 0.08);
}
.sq-tag {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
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
  color: #006f6a;
}

.sq-note {
  max-width: 720px;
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
