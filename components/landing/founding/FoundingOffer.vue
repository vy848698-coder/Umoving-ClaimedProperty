<template>
  <!-- The founding offer beside what founders receive: the price card and the
       four benefits share one row height, so neither side leaves a gap. -->
  <section id="offer" class="fo" aria-labelledby="fo-title">
    <div ref="el" class="wn-inner fd-section fo-inner" :class="state">
      <article class="fo-price">
        <img src="/founder/founder-seal.png" alt="" width="354" height="348" loading="lazy" />
        <p class="fo-label">The founding offer</p>
        <p class="fo-amount">£19.99</p>
        <h2 id="fo-title" class="fo-title">
          22 million homes available to claim. Just 1 million founding places
        </h2>
        <p class="wn-text fo-text">
          Claim yours today for just £19.99. This covers the cost of verifying your identity and
          property ownership. No ongoing core Property Passport subscription fee. Additional
          services may cost extra.
        </p>
        <ClaimLink class="fd-btn fo-btn">
          Become a Founding Homeowner <span aria-hidden="true">→</span>
        </ClaimLink>
        <p class="fo-scope">England and Wales · First million eligible claims only</p>
      </article>

      <div class="fo-benefits">
        <article
          v-for="(item, i) in BENEFITS"
          :key="item.label"
          class="fd-card fo-benefit"
          :style="{ '--i': i }"
        >
          <p class="fo-num">{{ item.num }} / {{ item.label }}</p>
          <h3>{{ item.title }}</h3>
          <p class="wn-text">{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.15)

const BENEFITS = [
  {
    num: '01',
    label: 'Recognition',
    title: 'You were here first',
    text: 'Your unique founder number and Founding Homeowner certificate mark your place among the first million. A recognition that can never be earned again once the founding offer closes.',
  },
  {
    num: '02',
    label: 'Ownership',
    title: 'A home. A history. A legacy',
    text: 'Every improvement, every investment, every chapter of your home’s history. Finally, a permanent record that belongs to the property, not just its current owner.',
  },
  {
    num: '03',
    label: 'Early access',
    title: 'The future. Before everyone else',
    text: 'Get early access to new innovations as Umovingu transforms what it means to own a home. Discover what’s next before the wider market.',
  },
  {
    num: '04',
    label: 'Your voice',
    title: 'Don’t just witness change. Drive it',
    text: 'For too long, homeowners have had to adapt to a system that wasn’t designed around them. Now you have an opportunity to influence what comes next.',
  },
]
</script>

<style scoped>
.fo {
  /* Clear of the navbar when the hero's link glides here. */
  scroll-margin-top: 24px;
}
.fo-inner {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.25fr);
  gap: 24px;
}

/* ── Price card: the home page's gold ── */
.fo-price {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 36px 34px 32px;
  background: linear-gradient(160deg, #fff4d9, #fbdd9b);
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d9a843,
    0 22px 34px rgba(35, 29, 69, 0.12);
}
.fo-price img {
  position: absolute;
  top: 40px;
  right: 24px;
  width: 116px;
  height: auto;
}
/* Narrow two-column cards: higher, so it clears the heading. */
@media (min-width: 1101px) and (max-width: 1300px) {
  .fo-price img {
    top: 20px;
  }
}
.fo-label {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6f4706;
}
.fo-amount {
  margin-top: 6px !important;
  font-size: 72px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.045em;
  color: #231d45;
}
.fo-title {
  max-width: 440px;
  margin-top: 10px !important;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #231d45;
  text-wrap: balance;
}
.fo-text {
  max-width: 460px;
  margin: 12px 0 24px !important;
  font-size: 15px;
  color: #4a4462;
}
/* The button and its note sit at the foot of the card, level with the
   bottom row of benefits. */
.fo-btn {
  margin-top: auto;
}
.fo-scope {
  margin-top: 14px !important;
  font-size: 12.5px;
  font-weight: 600;
  color: #6f4706;
}

/* ── Benefits ── */
.fo-benefits {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}
.fo-benefit {
  padding: 28px 28px 30px;
}
.fo-num {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.fo-benefit h3 {
  margin-top: 10px !important;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: #231d45;
  text-wrap: balance;
}
.fo-benefit .wn-text {
  margin-top: 10px !important;
  font-size: 14.5px;
  text-wrap: pretty;
}

/* ── Entrance ── */
.is-armed .fo-price,
.is-armed .fo-benefit {
  opacity: 0;
}
.is-in .fo-price {
  animation: fo-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
}
.is-in .fo-benefit {
  animation: fo-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(0.1s + var(--i) * 0.08s);
}
@keyframes fo-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 1100px) {
  .fo-inner {
    grid-template-columns: minmax(0, 1fr);
  }
  .fo-title,
  .fo-text {
    max-width: 600px;
  }
}
@media (max-width: 700px) {
  .fo-benefits {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
}
@media (max-width: 640px) {
  .fo-inner {
    gap: 22px;
  }
  .fo-price {
    padding: 28px 22px 24px;
    border-radius: 18px;
  }
  .fo-price img {
    top: 22px;
    right: 16px;
    width: 83px;
  }
  .fo-amount {
    font-size: 58px;
  }
  .fo-title {
    font-size: 20px;
  }
  .fo-benefit {
    padding: 24px 22px 26px;
  }
  .fo-benefit h3 {
    font-size: 19px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .fo-price,
  .is-in .fo-benefit {
    animation: none;
  }
}
</style>
