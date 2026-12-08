<template>
  <section class="wp" aria-labelledby="wp-title">
    <div ref="el" class="wn-inner wn-ruled" :class="state">
      <p class="wn-eyebrow">The problem</p>
      <h2 id="wp-title" class="wn-title">Our homes have been missing something fundamental.</h2>

      <div class="wp-grid">
        <article
          v-for="(card, i) in cards"
          :key="card.title"
          class="wp-card"
          :style="{ '--i': i }"
        >
          <div class="wp-top">
            <span class="wp-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path :d="card.icon" /></svg>
            </span>
            <span class="wp-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3>{{ card.title }}</h3>
          <p class="wn-text">{{ card.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.2)

const cards = [
  {
    // A box of papers.
    icon: 'M3 4h18v4H3zM5 8v12h14V8M10 12h4',
    title: 'A lifetime of information. Nowhere permanent to keep it.',
    text: 'Every improvement, guarantee and certificate tells part of your home’s story. Yet that information is often scattered, forgotten or lost.',
  },
  {
    // Searching.
    icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M11 8v3M11 14h.01',
    title: 'You don’t know what you don’t know.',
    text: 'From boundaries and planning to energy performance and hidden risks. How much do you really know about your home?',
  },
  {
    // Round again, owner after owner.
    icon: 'M4 11a8 8 0 0 1 14-4.5L20 8M20 3v5h-5M20 13a8 8 0 0 1-14 4.5L4 16M4 21v-5h5',
    title: 'Why should the next owner start from scratch?',
    text: 'The owners change. The property doesn’t. Its history should be preserved, not reconstructed each time it changes hands.',
  },
]
</script>

<style scoped>
.wp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 36px;
}

/* The home page's card: white, one solid edge, soft shadow - no outline. */
.wp-card {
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
.wp-card:hover {
  transform: translateY(-3px);
  box-shadow:
    0 6px 0 #b9d8cf,
    0 28px 40px rgba(20, 58, 60, 0.12);
}

.wp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.wp-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  background: #e5f4ef;
  border-radius: 12px;
}
.wp-icon svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: #00857f;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.wp-num {
  font-size: 34px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #e6edea;
}

.wp-card h3 {
  margin: 22px 0 10px;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: #231d45;
  text-wrap: balance;
}
.wp-card .wn-text {
  font-size: 15px;
}

/* Scroll-in: the cards rise one after another. */
.is-armed .wp-card {
  opacity: 0;
  transform: translateY(24px);
}
.is-in .wp-card {
  animation: wp-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
@keyframes wp-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* Tablets and phones: one card per row. */
@media (max-width: 900px) {
  .wp-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    margin-top: 26px;
  }
}
@media (max-width: 640px) {
  .wp-card {
    padding: 22px 22px 24px;
    border-radius: 18px;
  }
  .wp-icon {
    width: 42px;
    height: 42px;
  }
  .wp-card h3 {
    margin-top: 16px;
    font-size: 19px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wp-card,
  .is-in .wp-card {
    transition: none;
    animation: none;
  }
}
</style>
