<template>
  <section class="pn" aria-labelledby="pn-title">
    <div ref="el" class="wn-inner wn-ruled" :class="state">
      <div class="pn-head">
        <div>
          <p class="wn-eyebrow">What comes next</p>
          <h2 id="pn-title" class="wn-title">More than a Passport.</h2>
        </div>
        <p class="wn-text">
          We’re building a family of tools to help people understand homes, make better-informed
          decisions and discover homeowner benefits.
        </p>
      </div>

      <div class="pn-grid">
        <article v-for="(tool, i) in TOOLS" :key="tool.title" class="pn-card" :style="{ '--i': i }">
          <div class="pn-top">
            <span class="pn-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path :d="tool.icon" /></svg>
            </span>
            <span class="pn-soon">Coming soon</span>
          </div>
          <h3>{{ tool.title }}</h3>
          <p class="wn-text">{{ tool.text }}</p>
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

const { el, state } = useReveal(0.2)

const TOOLS = [
  {
    title: 'Explore',
    text: 'A new way to discover property information.',
    // A map pin over a map.
    icon: 'M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4zM9 4v13M15 6.5v13',
  },
  {
    title: 'HomeScore',
    text: 'Understand your home’s energy and running costs.',
    // A gauge.
    icon: 'M4 17a8 8 0 1 1 16 0M12 17l4-5M3 17h2M19 17h2M12 7V5',
  },
  {
    title: 'Rewards Wallet',
    text: 'Future homeowner benefits, rewards and savings in one place, with exclusive founding benefits for our first million.',
    // A wallet.
    icon: 'M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4zM4 7l11-3v3M15 12h5v4h-5a2 2 0 0 1 0-4z',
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
  padding: 28px 28px 30px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.08);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}
.pn-card:hover {
  transform: translateY(-3px);
  box-shadow:
    0 6px 0 #b9d8cf,
    0 28px 40px rgba(20, 58, 60, 0.12);
}
.pn-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.pn-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  background: #e5f4ef;
  border-radius: 12px;
}
.pn-icon svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: #00857f;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
/* The home page's gold, for things still on the way. */
.pn-soon {
  padding: 5px 9px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a5d0c;
  background: #fbf0d8;
  border-radius: 6px;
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
    padding: 22px 22px 24px;
    border-radius: 18px;
  }
  .pn-icon {
    width: 42px;
    height: 42px;
  }
  .pn-card h3 {
    margin-top: 16px;
    font-size: 21px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pn-card,
  .is-in .pn-card {
    transition: none;
    animation: none;
  }
}
</style>
