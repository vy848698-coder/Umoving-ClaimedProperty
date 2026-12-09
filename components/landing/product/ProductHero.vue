<template>
  <section class="ph" aria-labelledby="ph-title">
    <div class="wn-inner ph-inner">
      <div class="ph-copy">
        <p class="wn-eyebrow">The Property Passport</p>
        <h1 id="ph-title" class="ph-title">
          <span>Your home has a story.</span>
          <em>Now it has a passport.</em>
        </h1>
        <p class="ph-lede">
          Every document. Every improvement. Every investment. One permanent record that grows with
          your home and stays with it, whoever owns it.
        </p>
        <div class="ph-actions">
          <ClaimLink class="ph-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
          <a href="#inside" class="ph-more" @click.exact="scrollToSection">
            Explore your Passport <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <!-- The Passport, with the three things the lede says it keeps settling
           into it one after another. -->
      <div class="ph-art" role="img" aria-label="The Property Passport, keeping every document, improvement and investment.">
        <span class="ph-book">
          <span class="ph-glow" aria-hidden="true" />
          <img
            class="ph-passport"
            src="/landing/product-passport.webp"
            alt=""
            width="640"
            height="698"
            fetchpriority="high"
          />
        </span>
        <span
          v-for="(chip, i) in CHIPS"
          :key="chip.label"
          class="ph-chip"
          :class="`ph-chip--${i + 1}`"
          :style="{ '--i': i }"
          aria-hidden="true"
        >
          <span class="ph-chip-icon"><svg viewBox="0 0 24 24"><path :d="chip.icon" /></svg></span>
          <span>
            <small>{{ chip.kind }}</small>
            <b>{{ chip.label }}</b>
          </span>
          <svg class="ph-tick" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { scrollToSection } from '~/utils/landingSections'

const CHIPS = [
  {
    kind: 'Every document',
    label: 'Gas safety certificate',
    icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4',
  },
  {
    kind: 'Every improvement',
    label: 'New roof, 2019',
    icon: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5',
  },
  {
    kind: 'Every investment',
    label: 'Solar panels added',
    icon: 'M4 19h16M6 15l3-4 3 2.5 5-6.5M14 7h3v3',
  },
]
</script>

<style scoped>
/* Copy and artwork split the row in halves, as in the Why Now hero. */
.ph-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
  padding: 56px 0 72px;
}

.ph-title {
  margin-top: 14px !important;
  font-size: 54px;
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: #231d45;
}
.ph-title span,
.ph-title em {
  display: block;
}
.ph-title em {
  font-style: normal;
  color: #007a74;
}

.ph-lede {
  max-width: 560px;
  margin-top: 24px !important;
  padding-left: 16px;
  font-size: 17.5px;
  font-weight: 600;
  line-height: 1.6;
  color: #231d45;
  border-left: 3px solid #00a19a;
  text-wrap: pretty;
}

.ph-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 32px;
}
.ph-btn {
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
.ph-btn:hover {
  background: #006f6a;
}
.ph-btn span,
.ph-more span {
  transition: transform 0.18s;
}
.ph-btn:hover span {
  transform: translateX(3px);
}
.ph-more {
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
.ph-more:hover {
  color: #00857f;
}
.ph-more:hover span {
  transform: translateY(2px);
}

/* ── Artwork ──
   Each chip keeps clear of the book: Every document sits above it, Every
   improvement beside its cover, Every investment below its stand. The book
   is placed from the right so the improvement chip always fits beside it. */
.ph-art {
  position: relative;
  min-height: 470px;
}
.ph-book {
  position: absolute;
  top: 78px;
  right: 230px;
  width: 270px;
}
.ph-glow {
  position: absolute;
  inset: -10% -30%;
  background: radial-gradient(closest-side, rgba(0, 161, 154, 0.16), rgba(0, 161, 154, 0));
}
.ph-passport {
  position: relative;
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 26px 30px rgba(20, 58, 60, 0.16));
  animation: ph-float 6s ease-in-out infinite;
}
@keyframes ph-float {
  50% {
    transform: translateY(-10px);
  }
}

/* The home page's card, small: white, one solid edge. */
.ph-chip {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px 12px 12px;
  background: #fff;
  border-radius: 14px;
  box-shadow:
    0 4px 0 #d3e4de,
    0 16px 26px rgba(20, 58, 60, 0.1);
  animation: ph-settle 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(0.3s + var(--i) * 0.35s);
}
.ph-chip--1 {
  top: 0;
  left: 0;
}
.ph-chip--2 {
  top: 168px;
  right: 0;
}
.ph-chip--3 {
  bottom: 0;
  left: 48px;
}
.ph-chip-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 38px;
  height: 38px;
  background: #e5f4ef;
  border-radius: 10px;
}
.ph-chip svg {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ph-chip-icon svg {
  width: 20px;
  height: 20px;
  stroke: #00857f;
  stroke-width: 1.9;
}
.ph-chip small,
.ph-chip b {
  display: block;
  white-space: nowrap;
}
.ph-chip small {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #007a74;
}
.ph-chip b {
  margin-top: 2px;
  font-size: 14.5px;
  font-weight: 800;
  color: #231d45;
}
.ph-tick {
  width: 18px;
  height: 18px;
  margin-left: 4px;
  stroke: #00a19a;
  stroke-width: 2.6;
}
@keyframes ph-settle {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
}

/* Smaller laptops: the halves are narrower. */
@media (min-width: 1181px) and (max-width: 1366px) {
  .ph-inner {
    gap: 44px;
  }
  .ph-title {
    font-size: 50px;
  }
}

/* Narrow laptops and tablets: copy above, artwork below. */
@media (max-width: 1180px) {
  .ph-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }
  .ph-art {
    width: min(100%, 560px);
    margin: 0 auto;
  }
}

@media (max-width: 640px) {
  .ph-inner {
    gap: 28px;
    padding: 36px 0 52px;
  }
  .ph-title {
    margin-top: 12px !important;
    font-size: clamp(32px, 10vw, 44px);
    line-height: 1.1;
  }
  .ph-lede {
    margin-top: 20px !important;
    padding-left: 14px;
    font-size: 16.5px;
  }
  .ph-actions {
    margin-top: 28px;
  }
  .ph-btn {
    justify-content: center;
    width: 100%;
  }
  /* Too narrow to place chips beside the book: they line up under it. */
  .ph-art {
    display: flex;
    min-height: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .ph-book {
    position: relative;
    top: auto;
    right: auto;
    width: 210px;
    margin: 0 auto 16px;
  }
  .ph-chip {
    position: relative;
    inset: auto !important;
  }
  .ph-chip--2 {
    margin-left: 24px;
  }
  .ph-chip {
    gap: 10px;
    padding: 9px 11px 9px 9px;
  }
  .ph-chip-icon {
    width: 32px;
    height: 32px;
  }
  .ph-chip b {
    font-size: 13px;
  }
  .ph-chip small {
    font-size: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ph-passport,
  .ph-chip {
    animation: none;
  }
}
</style>
