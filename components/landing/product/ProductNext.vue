<template>
  <section class="pn" aria-labelledby="pn-title">
    <div ref="el" class="wn-inner" :class="state">
      <div class="pn-head">
        <div>
          <p class="wn-eyebrow">What comes next</p>
          <h2 id="pn-title" class="wn-title">More than <TypedPhrase text="a Passport" /></h2>
        </div>
        <p class="wn-text">
          We’re building a family of tools to help people understand homes, make better-informed
          decisions and discover homeowner benefits.
        </p>
      </div>

      <div class="pn-grid">
        <article v-for="(tool, i) in TOOLS" :key="tool.title" class="pn-card" :style="{ '--i': i }">
          <div class="pn-art" :class="`pn-art--${tool.key}`">
            <img
              :src="tool.art"
              :alt="tool.artAlt"
              :width="tool.artSize[0]"
              :height="tool.artSize[1]"
              loading="lazy"
              decoding="async"
            />
            <span class="pn-soon">Coming soon</span>
          </div>
          <div class="pn-body">
            <h3>{{ tool.title }}</h3>
            <p class="wn-text">{{ tool.text }}</p>
          </div>
        </article>
      </div>

      <p class="pn-note">
        Future functionality and rewards are subject to release and applicable terms. Independent
        professional checks may still be needed.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

const { el, state } = useReveal(0.2)

// The same artwork as the home page's wallet cards (HeroWallet).
const TOOLS = [
  {
    key: 'explore',
    title: 'Explore',
    text: 'A new way to discover property information',
    art: '/landing/explore.webp',
    artAlt: 'House with a map and magnifying glass',
    artSize: [471, 530],
  },
  {
    key: 'homescore',
    title: 'HomeScore',
    text: 'Understand your home’s energy and running costs.',
    art: '/landing/homescore.webp',
    artAlt: 'House with a garden',
    artSize: [549, 500],
  },
  {
    key: 'rewards',
    title: 'Rewards Wallet',
    text: 'Future homeowner benefits, rewards and savings in one place, with exclusive founding benefits for our first million',
    art: '/landing/founding-rewards.webp',
    artAlt: 'Illustrative Founding Rewards wallet on a phone',
    artSize: [1122, 1402],
  },
]
</script>

<style scoped>
.pn-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  gap: 64px;
}
.pn-head .wn-text {
  max-width: 600px;
}

.pn-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 36px;
}
.pn-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}
.pn-card:hover {
  transform: translateY(-3px);
  box-shadow:
    0 6px 0 #b9d8cf,
    0 28px 40px rgba(35, 29, 69, 0.12);
}

/* The artwork on a soft tint, one height for all three. */
.pn-art {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 236px;
  overflow: hidden;
  background: #edf5f2;
}
.pn-art img {
  position: relative;
  display: block;
  width: auto;
  height: 188px;
  filter: drop-shadow(0 16px 18px rgba(35, 29, 69, 0.14));
  transition: transform 0.35s ease;
}
.pn-card:hover .pn-art img {
  transform: translateY(-4px);
}
.pn-art--homescore img {
  height: 176px;
}
/* The phone rises from the foot of the panel, its wallet screen in view. */
.pn-art--rewards {
  align-items: flex-start;
}
.pn-art--rewards img {
  height: 320px;
  margin-top: 46px;
}
/* The home page's gold, for things still on the way. */
.pn-soon {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 5px 9px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a5d0c;
  background: #fbf0d8;
  border-radius: 6px;
}
.pn-body {
  padding: 4px 28px 30px;
}
.pn-card h3 {
  margin: 22px 0 8px;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.pn-card .wn-text {
  font-size: 15px;
}

.pn-note {
  max-width: 900px;
  margin-top: 28px !important;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #635f7b;
}

.is-armed .pn-card {
  opacity: 0;
  transform: translateY(24px);
}
.is-in .pn-card {
  animation: pn-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
@keyframes pn-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 1000px) {
  .pn-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .pn-head .wn-text {
    max-width: 680px;
  }
}
@media (max-width: 900px) {
  .pn-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    margin-top: 26px;
  }
}
@media (max-width: 640px) {
  .pn-card {
    border-radius: 18px;
  }
  .pn-art {
    height: 210px;
  }
  .pn-body {
    padding: 2px 22px 24px;
  }
  .pn-card h3 {
    margin-top: 16px;
    font-size: 21px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pn-card,
  .pn-art img,
  .is-in .pn-card {
    transition: none;
    animation: none;
  }
}
</style>
