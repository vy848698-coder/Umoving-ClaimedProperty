<template>
  <section id="faq" class="lq" aria-labelledby="lq-title">
    <div class="lq-inner">
      <div>
        <p class="lq-eyebrow">The details</p>
        <h2 id="lq-title">Good to <TypedPhrase text="know" /></h2>
        <p class="lq-lede">Everything you need to know before claiming your home</p>
      </div>
      <div class="lq-list">
        <details v-for="item in questions" :key="item.question">
          <summary>{{ item.question }}</summary>
          <p>
            {{ item.answer }}
            <template v-if="item.privacy">
              See our <NuxtLink to="/legal/privacy">privacy policy</NuxtLink> for how verification
              and personal information are handled.
            </template>
          </p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

// The client's answers (2026-12-08).
const questions = [
  {
    question: 'What does £19.99 cover?',
    answer:
      '£19.99 covers initial identity and ownership verification. Founding Homeowners have no ongoing core Passport subscription fee. Additional services may cost extra.',
  },
  {
    question: 'Do I have to be selling my home?',
    answer: 'No. Build and maintain your home’s record whether or not you plan to move.',
  },
  {
    question: 'What happens after I claim?',
    answer:
      'Build your record as features become available, adding documents and choosing what to share.',
  },
  {
    question: 'Who can see my information?',
    answer: 'You choose what to share.',
    privacy: true,
  },
  {
    question: 'When can I download the app?',
    answer:
      'The full web, iPhone and Android experiences are coming soon. Release dates will be confirmed.',
  },
  {
    question: 'Can a Property Passport help me sell my home faster?',
    answer:
      'Earlier preparation can help reduce avoidable delays and uncertainty, but sale times and outcomes are not guaranteed.',
  },
]
</script>

<style scoped>
.lq {
  background: #f3f2ef;
  /* Keeps the first line clear of the navbar. */
  scroll-margin-top: 40px;
}
.lq-inner {
  display: grid;
  grid-template-columns: minmax(0, 0.83fr) minmax(0, 1.17fr);
  align-items: start;
  gap: 80px;
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 80px 0;
}
.lq p,
.lq h2 {
  margin: 0;
}

.lq-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.lq h2 {
  margin-top: 12px;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.lq-lede {
  max-width: 320px;
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

/* Each question on its own white tile: space between them, no rules. */
.lq-list {
  display: grid;
  gap: 10px;
}
.lq details {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 10px 24px rgba(35, 29, 69, 0.05);
  transition: box-shadow 0.2s;
}
.lq details:hover,
.lq details[open] {
  box-shadow: 0 14px 30px rgba(35, 29, 69, 0.09);
}
.lq summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 24px;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.015em;
  list-style: none;
  cursor: pointer;
  border-radius: 16px;
  transition: color 0.18s;
}
.lq summary::-webkit-details-marker {
  display: none;
}
.lq summary:hover {
  color: #00857f;
}
/* Plus, which becomes a minus when open. */
.lq summary::after {
  content: '';
  flex: none;
  width: 14px;
  height: 14px;
  margin-right: 4px;
  background:
    linear-gradient(#00a19a, #00a19a) center / 100% 2px no-repeat,
    linear-gradient(#00a19a, #00a19a) center / 2px 100% no-repeat;
}
.lq details[open] summary::after {
  background-size:
    100% 2px,
    0 0;
}
.lq details p {
  max-width: 640px;
  padding: 0 62px 22px 24px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
}
.lq a {
  font-weight: 700;
  color: #00a19a;
  text-decoration: underline;
  text-underline-offset: 3px;
  border-radius: 4px;
}
.lq summary:focus-visible,
.lq a:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .lq-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 900px) {
  .lq-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    padding: 72px 0;
  }
  .lq-lede {
    max-width: none;
  }
}
@media (max-width: 640px) {
  .lq-inner {
    width: calc(100% - 32px);
    padding: 48px 0;
  }
  .lq-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lq h2 {
    font-size: clamp(26px, 8.4vw, 40px);
  }
  .lq summary {
    padding: 17px 18px;
    font-size: 16px;
  }
  .lq details p {
    padding: 0 18px 20px;
  }
}
</style>
