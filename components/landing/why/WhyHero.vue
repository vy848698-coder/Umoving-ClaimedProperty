<template>
  <section class="wh" aria-labelledby="wh-title">
    <div class="wn-inner wh-inner">
      <!-- Copy left; right, the home's paperwork falling into place around
           the Passport (WhyHeroVisual). -->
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
      <WhyHeroVisual />
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import WhyHeroVisual from '~/components/landing/why/WhyHeroVisual.vue'
import { scrollToSection } from '~/utils/landingSections'

const LEDE =
  'Thousands spent on improvements. Years of ownership. Documents scattered across drawers, emails and filing cabinets.'
const TEXT =
  'Yet when we need to know something about our most valuable asset, we’re often left searching for answers. Your home deserves a permanent record every day you own it.'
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

/* ── Layout ── */
.wh-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: 48px;
  padding: 56px 0 72px;
}
/* ── Smaller screens ── */
@media (max-width: 1000px) {
  .wh-inner {
    grid-template-columns: minmax(0, 1fr);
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
}
</style>
