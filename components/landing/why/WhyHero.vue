<template>
  <section class="wh" aria-labelledby="wh-title">
    <div class="wn-inner wh-inner">
      <!-- Copy left; right, the home's paperwork falling into place around
           the Passport (WhyHeroVisual). -->
      <div class="wh-copy">
        <p class="wn-eyebrow">Why now</p>
        <h1 id="wh-title" class="wh-title">
          <span>We’ve owned homes for generations.</span>
          <em><TypedPhrase text="Why are we still losing their stories?" flow /></em>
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
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import WhyHeroVisual from '~/components/landing/why/WhyHeroVisual.vue'
import { scrollToSection } from '~/utils/landingSections'

const LEDE =
  'Thousands spent on improvements. Years of ownership. Documents scattered across drawers, emails and filing cabinets.'
const TEXT =
  'Yet when we need to know something about our most valuable asset, we’re often left searching for answers. Your home deserves a permanent record every day you own it.'
</script>

<style scoped>
/* Copy and visual split the row in equal halves; the headline is set large
   and tight, as in the client's demo, and wraps within its half. */
.wh-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
  padding: 56px 0 72px;
}

.wh-title {
  margin-top: 14px !important;
  font-size: clamp(40px, 3.9vw, 58px);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.04em;
  color: #231d45;
}
.wh-title span,
.wh-title em {
  display: block;
}
.wh-title em {
  font-style: normal;
  color: #00a19a;
}

.wh-lede,
.wh-text {
  text-wrap: pretty;
}
.wh-lede {
  margin-top: 28px !important;
  font-size: 19px;
  font-weight: 500;
  line-height: 1.5;
  color: #231d45;
}
.wh-text {
  margin-top: 16px !important;
  font-size: 15.5px;
}

.wh-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 32px;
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
  background: #00a19a;
  border-radius: 12px;
  transition: background 0.18s;
}
.wh-btn:hover {
  background: #00857f;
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

/* Smaller laptops (1280px): the halves are narrower, so the gaps and the
   buttons tighten to keep both actions on one line. */
@media (min-width: 1181px) and (max-width: 1366px) {
  .wh-inner {
    gap: 44px;
  }
  .wh-actions {
    column-gap: 18px;
  }
  .wh-btn {
    padding: 0 20px;
    font-size: 15px;
  }
  .wh-more {
    font-size: 14.5px;
  }
}

/* Narrow laptops and tablets: text above, visual below. */
@media (max-width: 1180px) {
  .wh-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 44px;
  }
  .wh-title {
    font-size: clamp(40px, 6vw, 58px);
  }
  .wh-lede,
  .wh-text {
    max-width: 640px;
  }
}

@media (max-width: 640px) {
  .wh-inner {
    gap: 36px;
    padding: 36px 0 52px;
  }
  .wh-title {
    margin-top: 12px !important;
    font-size: clamp(34px, 10vw, 44px);
    line-height: 1.06;
  }
  .wh-title em {
    margin-top: 4px;
  }
  .wh-lede {
    margin-top: 22px !important;
    font-size: 17px;
  }
  .wh-text {
    font-size: 15px;
  }
  .wh-actions {
    width: 100%;
    margin-top: 28px;
  }
  .wh-btn {
    justify-content: center;
    width: 100%;
  }
}
</style>
