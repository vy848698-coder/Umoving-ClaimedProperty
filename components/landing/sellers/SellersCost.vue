<template>
  <!-- The client's dark band, as three navy cards on the page background
       (one page background, no section bands). -->
  <section class="sc" aria-labelledby="sc-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">The real cost of uncertainty</p>
      <h2 id="sc-title" class="wn-title">An accepted offer is <TypedPhrase text="only the beginning" flow /></h2>
      <p class="wn-text sc-lead">
        The longer you wait for answers, the more time there is for plans to change, costs to build
        and a move to unravel.
      </p>

      <div class="sc-grid">
        <article
          v-for="(stat, i) in STATS"
          :key="stat.figure"
          class="sc-card"
          :style="{ '--i': i }"
        >
          <p class="sc-figure">{{ stat.figure }}</p>
          <p class="sc-text">{{ stat.text }}</p>
          <a class="sc-source" :href="stat.href" target="_blank" rel="noopener noreferrer">
            {{ stat.source }} <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>

      <p class="hm-micro sc-note">
        These figures describe the wider property market, not measured Umovingu outcomes. The 8%
        estimate is from earlier research and is not a share of the one in three figure.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.2)

const ROADMAP =
  'https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap'

const STATS = [
  {
    figure: '1 in 3',
    text: 'Around one in three property transactions fall through.',
    source: 'Source: Government reform roadmap',
    href: ROADMAP,
  },
  {
    figure: '120 days',
    text: 'Average time from an accepted offer to completion, according to the Government',
    source: 'Source: Government reform roadmap',
    href: ROADMAP,
  },
  {
    figure: 'Up to 8%',
    text: 'Of property transactions can fall through because information is not available upfront, according to an earlier HM Land Registry estimate.',
    source: 'Source: HM Land Registry',
    href: 'https://www.gov.uk/government/news/new-vision-for-a-world-leading-digital-property-market',
  },
]
</script>

<style scoped>
.sc-lead {
  max-width: 760px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.sc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 40px;
}
/* The navy card of the site pages (WhyReform.vue's goal card). */
.sc-card {
  display: flex;
  flex-direction: column;
  padding: 32px 30px 28px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #231d45,
    0 22px 34px rgba(35, 29, 69, 0.2);
}
.sc-figure {
  font-size: 60px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.05em;
  color: #00a19a;
}
.sc-text {
  flex: 1;
  margin-top: 18px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #e4e1ef;
  text-wrap: pretty;
}
.sc-source {
  align-self: flex-start;
  margin-top: 22px;
  font-size: 12.5px;
  font-weight: 700;
  color: #a3e9e5;
  text-decoration: underline;
  text-underline-offset: 4px;
  border-radius: 4px;
}
.sc-source:hover {
  color: #fff;
}

.sc-note {
  max-width: 900px;
  margin-top: 26px !important;
  text-wrap: pretty;
}

/* ── Entrance ── */
.is-armed .sc-card {
  opacity: 0;
}
.is-in .sc-card {
  animation: sc-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.08s);
}
@keyframes sc-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 900px) {
  .sc-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
}
@media (max-width: 640px) {
  .sc-lead {
    font-size: 15.5px;
  }
  .sc-grid {
    margin-top: 28px;
  }
  .sc-card {
    padding: 24px 22px 22px;
    border-radius: 18px;
  }
  .sc-figure {
    font-size: 46px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .sc-card {
    animation: none;
  }
}
</style>
