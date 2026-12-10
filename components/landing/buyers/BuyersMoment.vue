<template>
  <!-- The client's dark band, as three navy cards on the page background
       (one page background, no section bands), as on the Sellers page. -->
  <section class="bm" aria-labelledby="bm-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">The moment everything changes</p>
      <h2 id="bm-title" class="wn-title">
        You have fallen in love.<br />
        Now you need the facts.
      </h2>
      <p class="wn-text bm-lead">
        You make an offer based on what you know at the time. Then the legal work, searches and
        survey begin. You may have spent money, imagined your future and even agreed a sale on your
        own home before the answers arrive.
      </p>

      <ol class="bm-stages">
        <li v-for="(stage, i) in STAGES" :key="stage.when" class="bm-card" :style="{ '--i': i }">
          <p class="bm-when">
            <span>{{ String(i + 1).padStart(2, '0') }}</span> {{ stage.when }}
          </p>
          <h3>{{ stage.title }}</h3>
          <p class="bm-text">{{ stage.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.2)

const STAGES = [
  {
    when: 'Before the offer',
    title: 'What you can see.',
    text: 'The rooms, the garden, the location and the asking price. You ask questions, but the answers and supporting evidence may not be available yet.',
  },
  {
    when: 'After the offer',
    title: 'What you start to discover.',
    text: "Lease conditions, charges, missing approvals, access rights or problems with the property's condition. You may already have paid for a survey, searches or legal work.",
  },
  {
    when: 'The decision',
    title: 'What it could cost you.',
    text: 'Can you afford the extra work or charges? Will your lender accept the property? Do you renegotiate or walk away? If you are in a chain, the decision can affect other households too.',
  },
]
</script>

<style scoped>
.bm-lead {
  max-width: 800px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.bm-stages {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}
/* The navy card of the site pages. */
.bm-card {
  padding: 30px 30px 32px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #0f0b26,
    0 22px 34px rgba(35, 29, 69, 0.2);
}
.bm-when {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #a3e9e5;
}
.bm-when span {
  margin-right: 6px;
  color: #4fc8bf;
}
.bm-card h3 {
  margin-top: 14px !important;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: #fff;
}
.bm-text {
  margin-top: 10px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #e4e1ef;
  text-wrap: pretty;
}

/* ── Entrance ── */
.is-armed .bm-card {
  opacity: 0;
}
.is-in .bm-card {
  animation: bm-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.1s);
}
@keyframes bm-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 900px) {
  .bm-stages {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
}
@media (max-width: 640px) {
  .bm-lead {
    font-size: 15.5px;
  }
  .bm-stages {
    margin-top: 28px;
  }
  .bm-card {
    padding: 24px 22px 24px;
    border-radius: 18px;
  }
  .bm-card h3 {
    font-size: 21px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .bm-card {
    animation: none;
  }
}
</style>
