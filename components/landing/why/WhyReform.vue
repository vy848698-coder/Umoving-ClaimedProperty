<template>
  <section class="wr" aria-labelledby="wr-title">
    <div ref="el" class="wn-inner" :class="state">
      <div class="wr-head">
        <div>
          <p class="wn-eyebrow">The direction of travel · Government reform</p>
          <h2 id="wr-title" class="wn-title">
            The future of property is changing. <TypedPhrase text="We’re already building it" flow />
          </h2>
        </div>
        <p class="wn-text">
          We’re collaborating with industry and government on a more connected, transparent property
          market. The government’s reform roadmap sets out plans for earlier access to trusted
          digital property records, including proposed legislation for their use when homes change
          hands. Our ambition goes further: a permanent Property Passport for every home.
        </p>
      </div>

      <!-- Three stages, each a step further: the label and the meter in each
           card carry the order. -->
      <ol class="wr-road">
        <li
          v-for="(phase, i) in phases"
          :key="phase.title"
          class="wr-card"
          :class="{ 'is-goal': i === phases.length - 1 }"
          :style="{ '--i': i }"
        >
          <p class="wr-step">{{ phase.step }}</p>
          <h3>{{ phase.title }}</h3>
          <p class="wr-text">{{ phase.text }}</p>
          <span class="wr-meter" aria-hidden="true">
            <i v-for="n in phases.length" :key="n" :class="{ on: n <= i + 1 }" />
          </span>
        </li>
      </ol>

      <a
        class="wn-link wr-link"
        href="https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap"
        target="_blank"
        rel="noopener"
      >
        Read the government roadmap <span aria-hidden="true">↗</span>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.25)

const phases = [
  {
    step: 'Phase 1',
    title: 'Prepare',
    text: 'Voluntary upfront information and improved data access',
  },
  {
    step: 'Phase 2',
    title: 'Adopt',
    text: 'Support wider use of trusted digital property records',
  },
  {
    step: 'Future',
    title: 'Standardise',
    text: 'Proposed legislation, subject to parliamentary time',
  },
]
</script>

<style scoped>
.wr-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  gap: 64px;
}
.wr-head .wn-title,
.wr-head .wn-text {
  max-width: 600px;
}

.wr-road {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 44px 0 0;
  padding: 0;
  list-style: none;
}

/* The home page's card. */
.wr-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 28px 28px 26px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
}
/* Where it is all heading: the navy card. */
.wr-card.is-goal {
  color: #fff;
  background: #231d45;
  box-shadow:
    0 6px 0 #231d45,
    0 22px 34px rgba(35, 29, 69, 0.2);
}

.wr-step {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.is-goal .wr-step {
  color: #edcd83;
}

.wr-card h3 {
  margin: 10px 0 8px;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.is-goal h3 {
  color: #fff;
}
.wr-text {
  flex: 1;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.is-goal .wr-text {
  color: #d6d3e6;
}

/* How far along the road: one, two, three segments. */
.wr-meter {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: 24px;
}
.wr-meter i {
  height: 5px;
  background: #e8efec;
  border-radius: 3px;
}
.wr-meter i.on {
  background: #00a19a;
}
.is-goal .wr-meter i {
  background: rgba(255, 255, 255, 0.14);
}
.is-goal .wr-meter i.on {
  background: #00a19a;
}

.wr-link {
  margin-top: 36px;
}

/* ── Scroll-in: cards rise in turn, meters fill. ── */
.is-armed .wr-card {
  opacity: 0;
  transform: translateY(28px);
}
.is-armed .wr-meter i.on {
  background: #e8efec;
}
.is-in .wr-card {
  animation: wr-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.28s);
}
.is-in .wr-meter i.on {
  animation: wr-fill 0.5s ease backwards;
  animation-delay: calc(var(--i) * 0.28s + 0.5s);
  transform-origin: left;
}

@keyframes wr-rise {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
}
@keyframes wr-fill {
  from {
    transform: scaleX(0);
  }
}

@media (max-width: 1000px) {
  .wr-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .wr-head .wn-text {
    max-width: 680px;
  }
  .wr-road {
    gap: 20px;
  }
}

/* Tablets and phones: one card under another. */
@media (max-width: 800px) {
  .wr-road {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    margin-top: 32px;
  }
}
@media (max-width: 640px) {
  .wr-card {
    padding: 22px 22px 22px;
    border-radius: 18px;
  }
  .wr-card h3 {
    font-size: 23px;
  }
  .wr-link {
    margin-top: 30px;
    font-size: 14.5px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wr-road * ,
  .wr-road {
    animation: none !important;
  }
}
</style>
