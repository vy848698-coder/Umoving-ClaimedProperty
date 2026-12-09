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

        <!-- The founding offer, word for word from the home page: three
             figures, type only. -->
        <dl class="ph-facts">
          <div>
            <dt>£19.99</dt>
            <dd>
              <b>Exclusive founding offer</b>The one-off cost of verifying your identity and
              property ownership.
            </dd>
          </div>
          <div>
            <dt class="ph-teal">£40</dt>
            <dd><b>Future homeowner benefits for founders</b>As we roll out · subject to terms</dd>
          </div>
          <div>
            <dt>1 million</dt>
            <dd><b>Just 1 million founding places</b>22 million homes available to claim.</dd>
          </div>
        </dl>
        <p class="ph-small">
          No ongoing core Property Passport subscription fee for Founding Homeowners. Additional
          services may carry separate charges. Eligibility and verification apply.
        </p>
      </div>

      <!-- The book with three cards of what it keeps, in the client's words
           (the steps and tabs further down this page). -->
      <div class="ph-art pa" role="img" :aria-label="ART_LABEL">
        <span class="ph-glow" aria-hidden="true" />
        <img class="ph-passport pa-book" v-bind="BOOK" />

        <div class="ph-card pa-card pa-story" aria-hidden="true">
          <p class="ph-label">Build its story</p>
          <ul class="pa-bars">
            <li v-for="row in STORY" :key="row.name">
              {{ row.name }}<span class="ph-bar"><i :style="{ width: row.done }" /></span>
            </li>
          </ul>
        </div>

        <div class="ph-card pa-card pa-vault" aria-hidden="true">
          <p class="ph-label">Your Vault</p>
          <ul class="ph-rows">
            <li v-for="doc in VAULT" :key="doc">{{ doc }}<small>In Vault</small></li>
          </ul>
        </div>

        <div class="ph-card pa-card pa-share" aria-hidden="true">
          <p class="ph-label">Manage visibility</p>
          <ul class="ph-rows">
            <li v-for="row in SHARE" :key="row.name">
              {{ row.name }}
              <span class="ph-switch" :class="{ on: row.on }"><i /></span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { scrollToSection } from '~/utils/landingSections'

const ART_LABEL =
  'The Property Passport, with your Vault, visibility settings and the story of your home'
const BOOK = {
  src: '/landing/product-passport.webp',
  alt: '',
  width: 640,
  height: 698,
  fetchpriority: 'high',
}

// Every word from the client's copy on this page: the record's sections
// ("Build its story"), the Vault ("guarantees, records and important
// paperwork") and Manage Visibility. Bar lengths only illustrate.
const STORY = [
  { name: 'Ownership', done: '100%' },
  { name: 'Boundaries', done: '70%' },
  { name: 'Alterations', done: '40%' },
  { name: 'Planning', done: '15%' },
]
const VAULT = ['Guarantees', 'Records', 'Important paperwork']
const SHARE = [
  { name: 'Ownership details', on: true },
  { name: 'Documents', on: false },
  { name: 'History', on: true },
]
</script>

<style scoped>
.ph-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 56px;
  padding: 48px 0 72px;
}
.ph-teal {
  color: #00857f;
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
  margin-top: 22px !important;
  padding-left: 16px;
  font-size: 17px;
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
  margin-top: 28px;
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

/* ── The founding figures ── */
.ph-facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  max-width: 600px;
  margin: 40px 0 0;
}
.ph-facts dt {
  font-size: 32px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  white-space: nowrap;
  color: #231d45;
}
.ph-facts dt.ph-teal {
  color: #00857f;
}
.ph-facts dd {
  margin: 8px 0 0;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.45;
  color: #635f7b;
}
.ph-facts b {
  display: block;
  font-weight: 700;
  color: #231d45;
}
.ph-small {
  max-width: 560px;
  margin-top: 18px !important;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
  color: #635f7b;
}

/* ── Shared art parts ── */
.ph-art {
  position: relative;
}
.ph-glow {
  position: absolute;
  background: radial-gradient(closest-side, rgba(0, 161, 154, 0.2), rgba(0, 161, 154, 0));
  pointer-events: none;
}
.ph-passport {
  position: relative;
  display: block;
  height: auto;
  filter: drop-shadow(0 26px 30px rgba(20, 58, 60, 0.16));
}
.ph-card {
  background: #fff;
  border-radius: 18px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.1);
}
.ph-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.ph-bar {
  display: block;
  height: 8px;
  margin-top: 12px;
  background: #e7efec;
  border-radius: 4px;
  overflow: hidden;
}
.ph-bar i {
  display: block;
  height: 100%;
  background: #00a19a;
  border-radius: 4px;
}
.ph-rows {
  display: grid;
  gap: 8px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}
.ph-rows li {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 38px;
  padding: 0 12px;
  font-size: 13px;
  font-weight: 700;
  color: #231d45;
  background: #f5f8f7;
  border-radius: 10px;
}
.ph-rows small {
  margin-left: auto;
  font-size: 11.5px;
  font-weight: 600;
  color: #00857f;
}
.ph-switch {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
  width: 36px;
  height: 22px;
  margin-left: auto;
  padding: 0 3px;
  background: #d8d6e3;
  border-radius: 999px;
}
.ph-switch i {
  width: 16px;
  height: 16px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.ph-switch.on {
  background: #00a19a;
}
.ph-switch.on i {
  transform: translateX(14px);
}

@keyframes ph-float {
  50% {
    transform: translateY(-10px);
  }
}

/* ── A: book with three cards around it ── */
.pa {
  height: 560px;
}
.pa .ph-glow {
  inset: 4% 4%;
}
.pa-book {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 360px;
  margin: -196px 0 0 -180px;
  animation: ph-float 6s ease-in-out infinite;
}
.pa-card {
  position: absolute;
  padding: 18px;
  animation: ph-float 7s ease-in-out infinite;
}
.pa-story {
  top: 24px;
  left: 0;
  width: 230px;
}
.pa-bars {
  display: grid;
  gap: 10px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}
.pa-bars li {
  display: grid;
  grid-template-columns: 84px 1fr;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  font-weight: 700;
  color: #231d45;
}
.pa-bars .ph-bar {
  margin: 0;
}
.pa-vault {
  top: 150px;
  right: 0;
  width: 250px;
  animation-delay: -2s;
}
.pa-share {
  bottom: 20px;
  left: 20px;
  width: 240px;
  animation-delay: -4s;
}

/* Smaller laptops. */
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
    gap: 40px;
  }
  .ph-art {
    max-width: 620px;
    width: 100%;
    justify-self: center;
  }
}

@media (max-width: 640px) {
  .ph-inner {
    gap: 32px;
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
  .ph-btn {
    justify-content: center;
    width: 100%;
  }
  .ph-facts {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .ph-facts > div {
    display: grid;
    grid-template-columns: 112px 1fr;
    align-items: center;
    gap: 12px;
  }
  .ph-facts dt {
    font-size: 26px;
  }
  .ph-facts dd {
    margin: 0;
  }

  /* Phones: the book on its own, the three cards listed under it. */
  .pa {
    display: grid;
    gap: 16px;
    height: auto;
  }
  .pa .ph-glow {
    inset: 0 10% auto;
    height: 300px;
  }
  .pa-book {
    position: relative;
    top: auto;
    left: auto;
    width: min(240px, 70%);
    margin: 0 auto 8px;
  }
  .pa-card {
    position: static;
    width: auto;
    animation: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ph-passport,
  .pa-card {
    animation: none;
  }
}
</style>
