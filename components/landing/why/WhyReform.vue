<template>
  <section class="wr" aria-labelledby="wr-title">
    <div ref="el" class="wn-inner wn-ruled" :class="state">
      <div class="wr-head">
        <div>
          <p class="wn-eyebrow">The direction of travel · Government reform</p>
          <h2 id="wr-title" class="wn-title">
            The future of property is changing. We’re already building it.
          </h2>
        </div>
        <p class="wn-text">
          We’re collaborating with industry and government on a more connected, transparent property
          market. The government’s reform roadmap sets out plans for earlier access to trusted
          digital property records, including proposed legislation for their use when homes change
          hands. Our ambition goes further: a permanent Property Passport for every home.
        </p>
      </div>

      <!-- Three stages, each a step further: arrows between, a meter in each. -->
      <ol class="wr-road">
        <li
          v-for="(phase, i) in phases"
          :key="phase.title"
          class="wr-card"
          :class="{ 'is-goal': i === phases.length - 1 }"
          :style="{ '--i': i }"
        >
          <div class="wr-top">
            <span class="wr-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path :d="phase.icon" /></svg>
            </span>
            <span class="wr-step">{{ phase.step }}</span>
          </div>
          <h3>{{ phase.title }}</h3>
          <p class="wr-text">{{ phase.text }}</p>
          <span class="wr-meter" aria-hidden="true">
            <i v-for="n in phases.length" :key="n" :class="{ on: n <= i + 1 }" />
          </span>
          <span v-if="i < phases.length - 1" class="wr-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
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
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.25)

const phases = [
  {
    step: 'Phase 1',
    title: 'Prepare',
    text: 'Voluntary upfront information and improved data access.',
    // A checklist.
    icon: 'M9 4h6v3H9zM7 5.5H5V21h14V5.5h-2M8.5 12l2 2 4-4M8.5 17.5h7',
  },
  {
    step: 'Phase 2',
    title: 'Adopt',
    text: 'Support wider use of trusted digital property records.',
    // Records shared between people.
    icon: 'M6 6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8.2 9.5l7.6 5.5M8.2 7.5l7.6-2',
  },
  {
    step: 'Future',
    title: 'Standardise',
    text: 'Proposed legislation, subject to parliamentary time.',
    // A public building.
    icon: 'M3 9.5 12 4l9 5.5M4.5 10h15M6 10v8M10 10v8M14 10v8M18 10v8M3.5 20.5h17',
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
  gap: 48px;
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
    0 22px 34px rgba(20, 58, 60, 0.08);
}
/* Where it is all heading: the navy card. */
.wr-card.is-goal {
  color: #fff;
  background: #231d45;
  box-shadow:
    0 6px 0 #0f0b26,
    0 22px 34px rgba(35, 29, 69, 0.2);
}

.wr-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.wr-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  background: #e5f4ef;
  border-radius: 12px;
}
.is-goal .wr-icon {
  background: rgba(255, 255, 255, 0.1);
}
.wr-icon svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: #00857f;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.is-goal .wr-icon svg {
  stroke: #9ddbd8;
}
.wr-step {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.is-goal .wr-step {
  color: #edcd83;
}

.wr-card h3 {
  margin: 20px 0 8px;
  font-size: 24px;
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
  background: #4fc8bf;
}

/* The arrow in the gap to the next card. */
.wr-arrow {
  position: absolute;
  top: 50%;
  right: -36px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  transform: translateY(-50%);
}
.wr-arrow svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: #00a19a;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.wr-link {
  margin-top: 36px;
}

/* ── Scroll-in: cards rise in turn, arrows slide in, meters fill. ── */
.is-armed .wr-card {
  opacity: 0;
  transform: translateY(28px);
}
.is-armed .wr-arrow {
  opacity: 0;
}
.is-armed .wr-meter i.on {
  background: #e8efec;
}
.is-in .wr-card {
  animation: wr-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.28s);
}
.is-in .wr-arrow {
  animation: wr-slide 0.45s ease backwards;
  animation-delay: calc(var(--i) * 0.28s + 0.45s);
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
@keyframes wr-slide {
  from {
    opacity: 0;
    transform: translate(-12px, -50%);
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
    gap: 40px;
  }
  .wr-arrow {
    right: -32px;
  }
}

/* Tablets and phones: one card under another, arrows pointing down. */
@media (max-width: 800px) {
  .wr-road {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    margin-top: 32px;
  }
  .wr-arrow {
    top: auto;
    right: auto;
    bottom: -32px;
    left: 50%;
    transform: translateX(-50%) rotate(90deg);
  }
  @keyframes wr-slide {
    from {
      opacity: 0;
      transform: translate(-50%, -10px) rotate(90deg);
    }
  }
}
@media (max-width: 640px) {
  .wr-card {
    padding: 22px 22px 22px;
    border-radius: 18px;
  }
  .wr-card h3 {
    margin-top: 16px;
    font-size: 21px;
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
