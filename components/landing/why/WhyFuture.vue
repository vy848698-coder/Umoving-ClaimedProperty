<template>
  <!-- Imagine the future: one navy panel, the promise beside a small Passport
       screen showing what "a single click" would mean. The reform roadmap
       follows on the page background (WhyReform.vue). -->
  <section class="wf" aria-labelledby="wf-title">
    <div ref="el" class="wn-inner wf-inner" :class="state">
      <div class="wf-panel">
        <div class="wf-copy">
          <p class="wn-eyebrow">Imagine the future</p>
          <h2 id="wf-title" class="wn-title">What if selling your home started with a single click?</h2>
          <p class="wf-text">
            When you’re ready to move, your home is too. That’s the future we’re building towards.
          </p>
          <ClaimLink class="wf-cta">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
        </div>

        <!-- Each check completes in turn, then the click is ready. -->
        <div class="wf-screen">
          <div class="wf-screen-head">
            <img src="/landing/clarity-passport.webp" alt="" width="44" height="48" />
            <div>
              <strong>Your Property Passport</strong>
              <small>Ready when you’re ready to move</small>
            </div>
          </div>

          <ul class="wf-checks">
            <li v-for="(step, i) in steps" :key="step.text" :style="{ '--i': i }">
              <span class="wf-check-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path :d="step.icon" /></svg>
              </span>
              <span class="wf-check-text">{{ step.text }}</span>
              <span class="wf-done">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                Done
              </span>
            </li>
          </ul>

          <div class="wf-progress" aria-hidden="true">
            <span><i /></span>
            <small>Your home is ready</small>
          </div>

          <!-- Goes to sign-up, like the navbar's Create account. -->
          <NuxtLink :to="SIGNUP_PATH" class="wf-click" @click="stashOnboardingAction('join-umu')">
            <span>Sell my home <em>· one click</em></span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { useReveal } from '~/composables/useReveal'
import { SIGNUP_PATH, stashOnboardingAction } from '~/utils/appFlow'

const { el, state } = useReveal(0.3)

const steps = [
  {
    // A person.
    icon: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20c1.5-3.5 4.4-5 8-5s6.5 1.5 8 5',
    text: 'Your identity verified.',
  },
  {
    // A house.
    icon: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5',
    text: 'Your ownership confirmed.',
  },
  {
    // A document.
    icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
    text: 'Your home’s information already prepared.',
  },
]
</script>

<style scoped>
.wf-inner {
  padding-top: 0;
}

.wf-panel {
  /* Copy and screen side by side, the screen only as wide as it needs. */
  display: grid;
  grid-template-columns: minmax(0, 560px) minmax(0, 470px);
  justify-content: center;
  align-items: center;
  gap: 64px;
  padding: 44px 48px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
}
.wf-panel .wn-eyebrow {
  color: #9ddbd8;
}
.wf-panel .wn-title {
  max-width: 560px;
  font-size: 44px;
  color: #fff;
}
.wf-text {
  max-width: 520px;
  margin-top: 16px !important;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.65;
  color: #d6d3e6;
}

/* Brand button on the navy, as in the home page's navy card. */
.wf-cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 50px;
  margin-top: 26px;
  padding: 0 22px;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.wf-cta:hover {
  background: #00a19a;
}
.wf-cta span {
  transition: transform 0.18s;
}
.wf-cta:hover span {
  transform: translateX(3px);
}
.wf-cta:focus-visible {
  outline: 2px solid #9ddbd8;
  outline-offset: 3px;
}

/* ── The Passport screen ── */
.wf-screen {
  color: #231d45;
  background: #fff;
  border-radius: 20px;
  box-shadow:
    0 6px 0 #0f0b26,
    0 26px 44px rgba(0, 0, 0, 0.28);
  overflow: hidden;
}
.wf-screen-head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 20px;
  background: #f4f9f7;
  border-bottom: 1px solid #e3eeea;
}
.wf-screen-head img {
  width: 40px;
  height: auto;
}
.wf-screen-head strong {
  display: block;
  font-size: 19px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
}
.wf-screen-head small {
  display: block;
  margin-top: 3px;
  font-size: 13.5px;
  font-weight: 600;
  color: #00857f;
}

.wf-checks {
  margin: 0;
  padding: 2px 20px;
  list-style: none;
}
.wf-checks li {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  min-height: 56px;
}
.wf-checks li + li {
  border-top: 1px solid #eef2f0;
}
.wf-check-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  background: #f1f0f5;
  border-radius: 11px;
  transition: background 0.3s;
}
.wf-check-icon svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: #231d45;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 0.3s;
}
/* Same voice as the headline on the left: heavy, tight, navy. */
.wf-check-text {
  font-size: 16.5px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #231d45;
}
.wf-done {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 800;
  color: #00857f;
}
.wf-done svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
/* Completed rows: icon tile turns teal. */
.wf-checks li .wf-check-icon {
  background: #e5f4ef;
}
.wf-checks li .wf-check-icon svg {
  stroke: #00857f;
}

.wf-progress {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 2px 20px 0;
}
.wf-progress span {
  flex: 1;
  height: 6px;
  overflow: hidden;
  background: #ecf1ef;
  border-radius: 3px;
}
.wf-progress i {
  display: block;
  width: 100%;
  height: 100%;
  background: #00a19a;
  border-radius: inherit;
  transform-origin: left;
}
.wf-progress small {
  font-size: 13px;
  font-weight: 800;
  color: #00857f;
  white-space: nowrap;
}

.wf-click {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 54px;
  margin: 16px 20px 20px !important;
  padding: 0 20px;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
  text-decoration: none;
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.wf-click:hover {
  background: #006f6a;
}
.wf-click:hover svg {
  transform: translateX(3px);
}
.wf-click em {
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0;
  color: #bfe9e6;
}
.wf-click svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.18s;
}

/* ── Scroll-in: the rows complete one by one, the bar fills, the click lands. ── */
.is-armed .wf-screen {
  opacity: 0;
  transform: translateY(24px);
}
.is-armed .wf-done,
.is-armed .wf-click {
  opacity: 0;
}
.is-armed .wf-check-icon {
  background: #f1f0f5;
}
.is-armed .wf-check-icon svg {
  stroke: #231d45;
}
.is-armed .wf-progress i {
  transform: scaleX(0);
}
.is-armed .wf-progress small {
  opacity: 0;
}

.is-in .wf-screen {
  animation: wf-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
}
.is-in .wf-done {
  animation: wf-pop 0.35s ease backwards;
  animation-delay: calc(0.7s + var(--i) * 0.55s);
}
.is-in .wf-check-icon {
  animation: wf-tile 0.35s ease backwards;
  animation-delay: calc(0.7s + var(--i) * 0.55s);
}
.is-in .wf-check-icon svg {
  animation: wf-stroke 0.35s ease backwards;
  animation-delay: calc(0.7s + var(--i) * 0.55s);
}
.is-in .wf-progress i {
  animation: wf-fill 1.65s cubic-bezier(0.4, 0, 0.2, 1) 0.6s backwards;
}
.is-in .wf-progress small {
  animation: wf-fade 0.3s ease 2.2s backwards;
}
.is-in .wf-click {
  animation: wf-pop 0.4s ease 2.4s backwards;
}

@keyframes wf-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}
@keyframes wf-pop {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
}
@keyframes wf-fade {
  from {
    opacity: 0;
  }
}
@keyframes wf-tile {
  from {
    background: #f1f0f5;
  }
}
@keyframes wf-stroke {
  from {
    stroke: #231d45;
  }
}
@keyframes wf-fill {
  from {
    transform: scaleX(0);
  }
}

@media (max-width: 1000px) {
  .wf-panel {
    grid-template-columns: minmax(0, 1fr);
    justify-content: stretch;
    gap: 32px;
    padding: 40px;
  }
  .wf-screen {
    max-width: 520px;
  }
}
@media (max-width: 640px) {
  .wf-inner {
    padding-top: 0;
  }
  .wf-panel {
    gap: 26px;
    padding: 32px 18px 20px;
    border-radius: 20px;
  }
  .wf-copy {
    padding: 0 4px;
  }
  .wf-text {
    font-size: 15px;
  }
  .wf-panel .wn-title {
    font-size: clamp(28px, 8.4vw, 40px);
  }
  .wf-cta {
    justify-content: center;
    width: 100%;
    margin-top: 22px;
  }
  .wf-screen-head,
  .wf-checks,
  .wf-progress {
    padding-left: 16px;
    padding-right: 16px;
  }
  .wf-checks li {
    grid-template-columns: 36px minmax(0, 1fr) auto;
    gap: 10px;
  }
  .wf-check-icon {
    width: 36px;
    height: 36px;
  }
  .wf-check-text {
    font-size: 15px;
  }
  .wf-screen-head strong {
    font-size: 17px;
  }
  .wf-click {
    margin: 16px !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wf-panel *,
  .is-in * {
    animation: none !important;
  }
}
</style>
