<template>
  <!-- Imagine the future: one navy panel, the promise beside a small Passport
       screen showing what "a single click" would mean. The reform roadmap
       follows on the page background (WhyReform.vue). -->
  <section class="wf" aria-labelledby="wf-title">
    <div ref="el" class="wn-inner wf-inner" :class="state">
      <div class="wf-panel">
        <div class="wf-copy">
          <p class="wn-eyebrow">Imagine the future</p>
          <h2 id="wf-title" class="wn-title">
            What if selling your home started with <TypedPhrase text="a single click?" />
          </h2>
          <p class="wf-text">
            When you’re ready to move, your home is too. That’s the future we’re building towards.
          </p>
          <ClaimLink class="wf-cta">
            Become a founding homeowner <span aria-hidden="true">→</span>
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
              <span class="wf-check-text">{{ step.text }}</span>
              <span class="wf-done">Done</span>
            </li>
          </ul>

          <div class="wf-progress" aria-hidden="true">
            <span><i /></span>
            <small>Your home is ready</small>
          </div>

          <!-- Goes to sign-up, like the navbar's Create account. -->
          <NuxtLink :to="SIGNUP_PATH" class="wf-click" @click="stashOnboardingAction('join-umu')">
            <span>Sell my home <em>· one click</em></span>
            <span class="wf-click-arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { useReveal } from '~/composables/useReveal'
import { SIGNUP_PATH, stashOnboardingAction } from '~/utils/appFlow'

const { el, state } = useReveal(0.3)

const steps = [
  { text: 'Your identity verified' },
  { text: 'Your ownership confirmed' },
  { text: 'Your home’s information already prepared' },
]
</script>

<style scoped>
.wf-inner {
  padding-top: 0;
}

.wf-panel {
  /* Copy and screen side by side, the screen only as wide as it needs. */
  display: grid;
  grid-template-columns: minmax(0, 620px) minmax(0, 440px);
  justify-content: center;
  align-items: center;
  gap: 56px;
  padding: 40px 48px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
}
.wf-panel .wn-eyebrow {
  color: #9ddbd8;
}
.wf-panel .wn-title {
  max-width: 620px;
  margin-top: 10px !important;
  text-wrap: pretty;
  font-size: 52px;
  line-height: 1.06;
  letter-spacing: -0.04em;
  color: #fff;
}
.wf-text {
  max-width: 500px;
  margin-top: 14px !important;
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
  margin-top: 24px;
  padding: 0 22px;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  background: #00a19a;
  border-radius: 12px;
  transition: background 0.18s;
}
.wf-cta:hover {
  background: #00857f;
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
  border-radius: 18px;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.6) inset,
    0 24px 48px -12px rgba(0, 0, 0, 0.45);
  overflow: hidden;
}
.wf-screen-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px 4px;
}
.wf-screen-head img {
  width: 34px;
  height: auto;
}
.wf-screen-head strong {
  display: block;
  font-size: 17px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
}
.wf-screen-head small {
  display: block;
  margin-top: 2px;
  font-size: 12.5px;
  font-weight: 600;
  color: #00a19a;
}

/* Each check on its own soft tile (as in the Product page's step cards):
   no rules between rows. */
.wf-checks {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 12px 18px 14px;
  list-style: none;
}
.wf-checks li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  min-height: 42px;
  padding: 9px 14px;
  background: #f5f8f7;
  border-radius: 10px;
}
/* Same voice as the headline on the left: heavy, tight, navy. */
.wf-check-text {
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: #231d45;
}
.wf-done {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}

.wf-progress {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
}
.wf-progress span {
  flex: 1;
  height: 4px;
  overflow: hidden;
  background: #ecf1ef;
  border-radius: 2px;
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
  font-size: 12px;
  font-weight: 800;
  color: #00a19a;
  white-space: nowrap;
}

.wf-click {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  margin: 14px 18px 18px !important;
  padding: 0 18px;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
  text-decoration: none;
  background: #00a19a;
  border-radius: 10px;
  transition: background 0.18s;
}
.wf-click:hover {
  background: #00857f;
}
.wf-click:hover .wf-click-arrow {
  transform: translateX(3px);
}
.wf-click em {
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0;
  color: #bfe9e6;
}
.wf-click-arrow {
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
    gap: 12px;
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
