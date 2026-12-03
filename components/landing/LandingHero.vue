<template>
  <section class="lh" aria-labelledby="lh-title">
    <div class="lh-inner">
      <div class="lh-copy">
        <p class="lh-eyebrow">The first 1 million · Founding Homeowners</p>
        <h1 id="lh-title">Join the <span>million today</span></h1>
        <h2>Change the face of home buying and selling</h2>
        <p class="lh-lede">
          You own your home. Own its story. Be part of a new generation of homeowners building a
          Property Passport that stays with the home, not just the transaction.
        </p>

        <div class="lh-facts">
          <div class="lh-scale">
            <p><strong>30 million+</strong>Homes across the UK</p>
            <p><strong class="lh-teal">1 million</strong>Exclusive founding places</p>
          </div>
          <div class="lh-price">
            <strong>£29.99</strong>
            <p>
              <b class="lh-teal">Only for the first million eligible claims</b>
              One payment. Core Property Passport access for life*
              <b class="lh-teal">You only get to be first once</b>
            </p>
          </div>
          <div class="lh-price lh-reward">
            <strong class="lh-teal">£60</strong>
            <p><b>Proposed future rewards target</b>Twice your founding price in future benefits</p>
          </div>
        </div>

        <div class="lh-cta">
          <NuxtLink
            to="/onboarding/signup"
            class="lh-btn"
            @click="stashOnboardingAction('claim-property')"
          >
            Claim my Property Passport <span aria-hidden="true">→</span>
          </NuxtLink>
          <a href="#journey" class="lh-link" @click.exact="scrollToSection">See how it works <span aria-hidden="true">↓</span></a>
        </div>

        <p class="lh-small">
          Free to create an account. Identity and ownership checks required. *Additional services may
          carry separate charges. UK housing stock is the national scale of the campaign; claim
          availability and ownership checks apply.
        </p>
      </div>

      <HeroWallet />
    </div>
  </section>
</template>

<script setup lang="ts">
import HeroWallet from '~/components/landing/HeroWallet.vue'
import { stashOnboardingAction } from '~/utils/appFlow'
import { scrollToSection } from '~/utils/landingSections'
</script>

<style scoped>
.lh {
  background: linear-gradient(180deg, #f8faf9 0%, #eef7f5 100%);
}
.lh-inner {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 40px 0 56px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 580px;
  align-items: center;
  gap: 56px;
}
.lh p,
.lh h1,
.lh h2 {
  margin: 0;
}
.lh-teal {
  color: #00857f;
}

.lh-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.lh h1 {
  margin-top: 12px;
  font-size: 66px;
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.04em;
}
.lh h1 span {
  display: block;
  color: #00857f;
}
.lh h2 {
  margin-top: 16px;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.02em;
}
.lh-lede {
  margin-top: 10px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

/* ── Numbers ── */
.lh-facts {
  margin-top: 20px;
  border-top: 1px solid #d5e3df;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #635f7b;
}
.lh-facts > div {
  padding: 13px 0;
  border-bottom: 1px solid #d5e3df;
}
.lh-facts strong {
  display: block;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.lh-facts strong:not(.lh-teal),
.lh-facts b:not(.lh-teal) {
  color: #231d45;
}
.lh-facts b {
  display: block;
  font-weight: 700;
}
.lh-scale {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.lh-scale strong {
  font-size: 28px;
}
.lh-scale p + p {
  padding-left: 24px;
  border-left: 1px solid #d5e3df;
}
.lh-price {
  display: grid;
  grid-template-columns: 148px 1fr;
  align-items: center;
  gap: 16px;
}
.lh-price strong {
  font-size: 40px;
}
.lh-reward strong {
  font-size: 28px;
}

/* ── Actions ── */
.lh-cta {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 20px;
}
.lh-btn,
.lh-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  border-radius: 12px;
  transition:
    color 0.18s,
    background 0.18s;
}
.lh-btn {
  padding: 0 24px;
  color: #fff;
  background: #00857f;
}
.lh-btn:hover {
  background: #006f6a;
}
.lh-link {
  color: #231d45;
}
.lh-link:hover {
  color: #00857f;
}
.lh-btn span,
.lh-link span {
  transition: transform 0.18s;
}
.lh-btn:hover span {
  transform: translateX(3px);
}
.lh-link:hover span {
  transform: translateY(3px);
}
.lh-btn:focus-visible,
.lh-link:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}
.lh-small {
  margin-top: 14px !important;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
  color: #635f7b;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .lh-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 1240px) {
  .lh-inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 520px);
    gap: 40px;
  }
  .lh h1 {
    font-size: 56px;
  }
}
@media (max-width: 1100px) {
  .lh-inner {
    grid-template-columns: minmax(0, 620px);
    justify-content: center;
    gap: 44px;
  }
  .lh h1 {
    font-size: 66px;
  }
}
@media (max-width: 640px) {
  .lh-inner {
    width: calc(100% - 32px);
    padding: 28px 0 40px;
    gap: 36px;
  }
  .lh-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lh h1 {
    font-size: clamp(40px, 13.2vw, 60px);
  }
  .lh h2 {
    font-size: 20px;
  }
  .lh-scale strong {
    font-size: 23px;
  }
  .lh-scale p + p {
    padding-left: 16px;
  }
  .lh-price {
    grid-template-columns: 108px 1fr;
    gap: 12px;
  }
  .lh-price strong {
    font-size: 30px;
  }
  .lh-cta {
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
  }
  .lh-btn,
  .lh-link {
    justify-content: center;
  }
}
</style>
