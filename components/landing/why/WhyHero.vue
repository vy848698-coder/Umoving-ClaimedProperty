<template>
  <section class="wh" aria-labelledby="wh-title">
    <div class="wn-inner wh-inner">
      <!-- Copy left; right, the paperwork a home collects drifting around
           the one Passport that keeps it. -->
      <div class="wh-copy">
        <p class="wn-eyebrow">Why now</p>
        <h1 id="wh-title" class="wh-title">
          <span>We’ve owned homes for generations.</span>
          <em>Why are we still losing their stories?</em>
        </h1>
        <p class="wh-lede">{{ LEDE }}</p>
        <p class="wn-text wh-text">{{ TEXT }}</p>
        <div class="wh-actions">
          <ClaimLink class="wh-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
          <a href="#chaos-clarity" class="wh-more" @click.exact="scrollToSection">
            See how preparation changes the journey <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div class="wh-scene" aria-hidden="true">
        <div class="wh-passport">
          <img src="/landing/clarity-passport.webp" alt="" width="154" height="168" />
          <span>One permanent record</span>
        </div>
        <div
          v-for="(doc, i) in DOCS"
          :key="doc.title"
          class="wh-doc"
          :style="{ '--x': doc.x, '--y': doc.y, '--r': doc.r, '--d': `${i * 0.6}s` }"
        >
          <span class="wh-doc-icon"><svg viewBox="0 0 24 24"><path :d="doc.icon" /></svg></span>
          <span>
            <small>{{ doc.kind }}</small>
            <b>{{ doc.title }}</b>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { scrollToSection } from '~/utils/landingSections'

const LEDE =
  'Thousands spent on improvements. Years of ownership. Documents scattered across drawers, emails and filing cabinets.'
const TEXT =
  'Yet when we need to know something about our most valuable asset, we’re often left searching for answers. Your home deserves a permanent record every day you own it.'

// The paperwork a home collects (illustration only).
const DOCS = [
  { kind: 'Invoice', title: 'New roof, 2019', x: '0%', y: '6%', r: '-6deg', icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3' },
  { kind: 'Guarantee', title: 'Windows, 10 years', x: '63%', y: '0%', r: '5deg', icon: 'M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6zM9 12l2 2 4-4' },
  { kind: 'Certificate', title: 'Gas safety, 2024', x: '2%', y: '76%', r: '4deg', icon: 'M5 4h14v12H5zM9 20l3-2 3 2v-4H9zM9 8h6M9 11h4' },
  { kind: 'Email', title: 'Boiler service', x: '64%', y: '40%', r: '-4deg', icon: 'M3 6h18v12H3zM3 7l9 6 9-6' },
  { kind: 'Plans', title: 'Rear extension', x: '61%', y: '80%', r: '6deg', icon: 'M4 4h16v16H4zM4 12h8V4M12 16h8' },
  { kind: 'Report', title: 'Damp survey', x: '4%', y: '41%', r: '-3deg', icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4' },
]

</script>

<style scoped>
.wh-title {
  margin-top: 16px !important;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: -0.04em;
  color: #231d45;
}
.wh-title span,
.wh-title em {
  display: block;
  text-wrap: balance;
}
.wh-title em {
  font-style: normal;
  color: #007a74;
}
.wh-lede {
  max-width: 600px;
  margin-top: 22px !important;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: -0.01em;
  color: #231d45;
}
.wh-text {
  max-width: 580px;
  margin-top: 12px !important;
}
.wh-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 30px;
}
.wh-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 24px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #fff;
  text-decoration: none;
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.wh-btn:hover {
  background: #006f6a;
}
.wh-btn span,
.wh-more span {
  transition: transform 0.18s;
}
.wh-btn:hover span {
  transform: translateX(3px);
}
.wh-more {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  font-size: 15px;
  font-weight: 700;
  color: #231d45;
  text-decoration: none;
  border-radius: 6px;
}
.wh-more:hover {
  color: #00857f;
}
.wh-more:hover span {
  transform: translateY(2px);
}

/* A piece of the home's paperwork. */
.wh-doc {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 210px;
  padding: 12px 14px;
  background: #fff;
  border-radius: 14px;
  box-shadow:
    0 4px 0 #dfe7e3,
    0 16px 28px rgba(20, 58, 60, 0.1);
  animation: wh-float 6s ease-in-out infinite;
  animation-delay: var(--d);
}
.wh-doc small {
  display: block;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #00857f;
}
.wh-doc b {
  display: block;
  margin-top: 2px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.25;
  color: #231d45;
}
.wh-doc-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 38px;
  height: 38px;
  background: #e5f4ef;
  border-radius: 10px;
}
.wh-doc-icon svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: #00857f;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@keyframes wh-float {
  0%,
  100% {
    transform: translateY(0) rotate(var(--r));
  }
  50% {
    transform: translateY(-10px) rotate(var(--r));
  }
}

/* ── Layout ── */
.wh-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: 48px;
  padding: 56px 0 72px;
}
.wh-scene {
  position: relative;
  height: 470px;
}
.wh-scene .wh-doc {
  position: absolute;
  left: var(--x);
  top: var(--y);
}
.wh-passport {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  display: grid;
  justify-items: center;
  gap: 10px;
  transform: translate(-50%, -50%);
}
.wh-passport img {
  width: 150px;
  height: auto;
  filter: drop-shadow(0 18px 24px rgba(0, 100, 95, 0.22));
}
.wh-passport span {
  padding: 7px 12px;
  font-size: 12.5px;
  font-weight: 800;
  color: #fff;
  background: #231d45;
  border-radius: 8px;
}

/* ── Smaller screens ── */
@media (max-width: 1000px) {
  .wh-inner {
    grid-template-columns: minmax(0, 1fr);
  }
  .wh-scene {
    height: 420px;
    max-width: 560px;
    width: 100%;
    margin: 0 auto;
  }
}
@media (max-width: 640px) {
  .wh-inner {
    padding: 36px 0 52px;
  }
  .wh-title {
    margin-top: 12px !important;
    font-size: clamp(30px, 8.6vw, 38px);
    line-height: 1.12;
  }
  .wh-title em {
    margin-top: 6px;
  }
  .wh-lede {
    font-size: 17px;
  }
  .wh-actions {
    width: 100%;
  }
  .wh-btn {
    justify-content: center;
    width: 100%;
  }
  .wh-scene {
    height: 360px;
  }
  .wh-scene .wh-doc {
    /* Keeps the right-hand cards inside narrow screens. */
    left: clamp(0px, var(--x), calc(100% - 170px));
    width: 170px;
    padding: 9px 10px;
  }
  .wh-scene .wh-doc b {
    font-size: 12.5px;
  }
  .wh-scene .wh-doc-icon {
    width: 30px;
    height: 30px;
  }
  .wh-passport img {
    width: 110px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wh-doc {
    animation: none;
    transform: rotate(var(--r, 0deg));
  }
}
</style>
