<template>
  <section id="faq" class="lq" aria-labelledby="lq-title">
    <div class="lq-inner">
      <div>
        <p class="lq-eyebrow">The details</p>
        <h2 id="lq-title">Good to know</h2>
        <p class="lq-lede">Everything you need to know before claiming your home</p>
      </div>
      <div class="lq-list">
        <details v-for="item in questions" :key="item.question">
          <summary>{{ item.question }}</summary>
          <p>
            {{ item.answer }}
            <template v-if="item.privacy">
              Read the <NuxtLink to="/legal/privacy">privacy policy</NuxtLink> for details on how
              data is processed.
            </template>
          </p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const questions = [
  {
    question: 'What does £29.99 cover?',
    answer:
      'It is the one-off founding property claim fee, including identity and ownership verification. Core Passport access has no recurring subscription under the founding offer. Additional services may cost extra. The final price and terms will be shown before payment.',
  },
  {
    question: 'Do I have to be selling my home?',
    answer:
      'No. The idea is to build and maintain your record throughout ownership, so that you are better prepared if you decide to move.',
  },
  {
    question: 'What happens after I claim?',
    answer:
      'Start building your record as Passport features become available. Add relevant documents, keep information up to date and choose what to share. Future milestone opportunities will be announced separately.',
  },
  {
    question: 'Who can see my information?',
    answer:
      'The Passport is designed to give you control over sharing. Identity verification and property checks are required to claim a home.',
    privacy: true,
  },
  {
    question: 'When can I download the app?',
    answer:
      'The iPhone, Android and full web experiences are planned for a coordinated release. For now, start with the Founding Homeowners claim journey.',
  },
  {
    question: 'Does a Passport guarantee a faster sale?',
    answer:
      'No. A Passport is intended to help you prepare and organise information. Transaction times and outcomes depend on many other factors.',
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
  width: min(1180px, calc(100% - 48px));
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
  color: #007a74;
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

.lq-list {
  border-top: 1px solid #d5e3df;
}
.lq details {
  border-bottom: 1px solid #d5e3df;
}
.lq summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.015em;
  list-style: none;
  cursor: pointer;
  border-radius: 4px;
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
    linear-gradient(#00857f, #00857f) center / 100% 2px no-repeat,
    linear-gradient(#00857f, #00857f) center / 2px 100% no-repeat;
}
.lq details[open] summary::after {
  background-size:
    100% 2px,
    0 0;
}
.lq details p {
  max-width: 600px;
  padding: 0 38px 22px 0;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
}
.lq a {
  font-weight: 700;
  color: #007a74;
  text-decoration: underline;
  text-underline-offset: 3px;
  border-radius: 4px;
}
.lq summary:focus-visible,
.lq a:focus-visible {
  outline: 2px solid #00857f;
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
    padding: 17px 0;
    font-size: 16px;
  }
  .lq details p {
    padding-right: 0;
  }
}
</style>
