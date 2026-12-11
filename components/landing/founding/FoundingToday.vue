<template>
  <!-- The client's "Want to see what your Passport can do today?" line heads
       its three stages, so the question and its answer read as one section. -->
  <section class="ft" aria-labelledby="ft-title">
    <div ref="el" class="wn-inner fd-section" :class="state">
      <div class="ft-head">
        <div>
          <p class="wn-eyebrow">Your Property Passport</p>
          <h2 id="ft-title" class="wn-title">Want to see what your Passport <TypedPhrase text="can do today?" /></h2>
        </div>
        <SiteNavLink :to="siteLink('Product')" class="wn-link ft-link">
          Explore the Property Passport <span aria-hidden="true">→</span>
        </SiteNavLink>
      </div>

      <ol class="ft-grid">
        <li
          v-for="(item, i) in STAGES"
          :key="item.when"
          class="fd-card ft-card"
          :style="{ '--i': i }"
        >
          <p class="ft-when">
            <span>{{ item.num }}</span> {{ item.when }}
          </p>
          <h3>{{ item.title }}</h3>
          <p class="wn-text">{{ item.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { useReveal } from '~/composables/useReveal'
import { siteLink } from '~/utils/landingSections'

const { el, state } = useReveal(0.2)

const STAGES = [
  {
    num: '01',
    when: 'Today',
    title: 'Know what you own',
    text: 'Keep guarantees, certificates, improvements and important documents together. Choose what you share.',
  },
  {
    num: '02',
    when: 'Tomorrow',
    title: 'Get more from your home',
    text: 'Coming soon: HomeScore to explore running costs and potential savings. More homeowner benefits will be revealed as the platform grows.',
  },
  {
    num: '03',
    when: 'When you move',
    title: 'Be ready before you need to be',
    text: 'Build a record over time, ready to share with your future buyer and property professionals. Checks and updates may still be needed.',
  },
]
</script>

<style scoped>
.ft-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px 48px;
}
.ft-head .wn-title {
  max-width: 760px;
}
.ft-link {
  margin-bottom: 8px;
}

.ft-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 36px 0 0;
  padding: 0;
  list-style: none;
}
.ft-card {
  padding: 28px 28px 30px;
}
/* The stage on a soft teal tile: when, at a glance. */
.ft-when {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px 7px 8px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #00a19a;
  background: #e7f3f0;
  border-radius: 8px;
}
.ft-when span {
  padding: 2px 6px;
  font-size: 12px;
  color: #fff;
  background: #00a19a;
  border-radius: 5px;
}
.ft-card h3 {
  margin-top: 18px !important;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
  text-wrap: balance;
}
.ft-card .wn-text {
  margin-top: 10px !important;
  font-size: 15px;
  text-wrap: pretty;
}

.is-armed .ft-card {
  opacity: 0;
}
.is-in .ft-card {
  animation: ft-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
@keyframes ft-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 760px) {
  .ft-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    margin-top: 26px;
  }
}
@media (max-width: 640px) {
  .ft-head {
    gap: 14px;
  }
  .ft-link {
    margin-bottom: 0;
  }
  .ft-card {
    padding: 24px 22px 26px;
  }
  .ft-card h3 {
    margin-top: 14px !important;
    font-size: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .ft-card {
    animation: none;
  }
}
</style>
