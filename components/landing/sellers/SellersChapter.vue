<template>
  <section class="sp" aria-labelledby="sp-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">More than a transaction</p>
      <h2 id="sp-title" class="wn-title">You have already started your <TypedPhrase text="next chapter" flow /></h2>
      <p class="wn-text sp-lead">
        You may have pictured your furniture in the next home, planned school journeys or told your
        family you are moving. You may also have paid for legal work, a survey and mortgage
        arrangements. A sale falling through is not just a line in a spreadsheet. It can mean
        starting your plans all over again.
      </p>

      <!-- Three soft tiles in order (the client's top rules become tiles). -->
      <ol class="sp-stages">
        <li v-for="(stage, i) in STAGES" :key="stage.when" class="sp-stage" :style="{ '--i': i }">
          <p class="sp-when">{{ stage.when }}</p>
          <h3>{{ stage.title }}</h3>
          <p class="wn-text">{{ stage.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.2)

const STAGES = [
  {
    when: 'Before you sell',
    title: 'Get to know your own home',
    text: 'Collect answers, documents and evidence of the work you have done. Give yourself time to seek advice where you need it.',
  },
  {
    when: 'When you market',
    title: 'Let buyers ask better questions',
    text: 'Share relevant information with your estate agent and potential buyers through the access you choose. Help them understand what they are considering before committing.',
  },
  {
    when: 'When a sale is agreed',
    title: 'Do not start from nothing',
    text: 'Invite your chosen professionals to relevant records. Identify what is missing or needs to be updated, rather than searching for everything from scratch.',
  },
]
</script>

<style scoped>
.sp-lead {
  max-width: 860px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.sp-stages {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}
.sp-stage {
  padding: 28px 28px 30px;
  background: #e3f0ec;
  border-radius: 22px;
}
.sp-when {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.sp-stage h3 {
  margin-top: 12px !important;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: #231d45;
  text-wrap: balance;
}
.sp-stage .wn-text {
  margin-top: 10px !important;
  text-wrap: pretty;
}

/* ── Entrance ── */
.is-armed .sp-stage {
  opacity: 0;
}
.is-in .sp-stage {
  animation: sp-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.1s);
}
@keyframes sp-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 900px) {
  .sp-stages {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
}
@media (max-width: 640px) {
  .sp-lead {
    font-size: 15.5px;
  }
  .sp-stages {
    margin-top: 28px;
  }
  .sp-stage {
    padding: 22px 22px 24px;
    border-radius: 18px;
  }
  .sp-stage h3 {
    font-size: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .sp-stage {
    animation: none;
  }
}
</style>
