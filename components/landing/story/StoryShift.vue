<template>
  <!-- One navy panel: the shift on the left; on the right the same home
       passing from owner to owner while its record keeps growing. -->
  <section class="ss" aria-labelledby="ss-title">
    <div ref="el" class="wn-inner ss-inner" :class="state">
      <div class="ss-panel">
        <div class="ss-copy">
          <p class="wn-eyebrow">The shift</p>
          <h2 id="ss-title" class="wn-title">From starting again to homeownership.</h2>
          <p class="ss-lede">The owners change. The property doesn’t.</p>
          <p class="ss-text">
            Its story should never have to start again. We believe its record should grow with the
            home, controlled by the people who own it and ready to share when they choose.
          </p>
        </div>

        <ol class="ss-owners" aria-label="One home, three owners, one growing record">
          <li
            v-for="(owner, i) in OWNERS"
            :key="owner.who"
            :style="{ '--i': i, '--fill': owner.fill }"
          >
            <p class="ss-who">{{ owner.who }}</p>
            <h3>{{ owner.adds }}</h3>
            <div class="ss-meter" aria-hidden="true">
              <span><i /></span>
              <small>Home’s record</small>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.25)

// Illustrative: what each owner adds, in the letter's own words.
const OWNERS = [
  {
    who: 'First owner',
    adds: 'Surveys, searches and guarantees.',
    fill: '34%',
  },
  { who: 'Next owner', adds: 'Improvements and investments.', fill: '68%' },
  { who: 'You', adds: 'Every chapter, still with the home.', fill: '100%' },
]
</script>

<style scoped>
.ss-inner {
  padding-top: 0;
}

.ss-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
  padding: 52px 56px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
}
.ss-panel .wn-eyebrow {
  color: #9ddbd8;
}
.ss-panel .wn-title {
  font-size: 44px;
  color: #fff;
}
.ss-lede {
  margin-top: 20px !important;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.55;
  color: #fff;
}
.ss-text {
  margin-top: 10px !important;
  max-width: 540px;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #d6d3e6;
  text-wrap: pretty;
}

/* Each owner on a soft tile; the meter under each fills further, so the
   record is seen to carry on rather than restart. */
.ss-owners {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ss-owners li {
  padding: 20px 26px 22px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 16px;
}
.ss-owners li:last-child {
  background: rgba(0, 161, 154, 0.16);
}
.ss-who {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #edcd83;
}
.ss-owners h3 {
  margin: 6px 0 14px;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
}
.ss-meter {
  display: flex;
  align-items: center;
  gap: 14px;
}
.ss-meter span {
  flex: 1;
  height: 6px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 6px;
}
.ss-meter i {
  display: block;
  width: var(--fill);
  height: 100%;
  background: #00a19a;
  border-radius: 6px;
  transform-origin: left;
}
.ss-meter small {
  flex: none;
  font-size: 12px;
  font-weight: 700;
  color: #b9b4d1;
}

.is-armed .ss-owners li {
  opacity: 0;
  transform: translateX(20px);
}
.is-armed .ss-meter i {
  transform: scaleX(0);
}
.is-in .ss-owners li {
  animation: ss-in 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(0.15s + var(--i) * 0.22s);
}
.is-in .ss-meter i {
  animation: ss-fill 0.9s cubic-bezier(0.3, 0.7, 0.2, 1) backwards;
  animation-delay: calc(0.4s + var(--i) * 0.22s);
}
@keyframes ss-in {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
}
@keyframes ss-fill {
  from {
    transform: scaleX(0);
  }
}

@media (max-width: 1100px) {
  .ss-panel {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
    padding: 44px 40px;
  }
  .ss-copy {
    max-width: 680px;
  }
}
@media (max-width: 640px) {
  .ss-panel {
    padding: 30px 20px;
    border-radius: 18px;
  }
  .ss-panel .wn-title {
    font-size: clamp(28px, 8.4vw, 36px);
  }
  .ss-lede {
    font-size: 16.5px;
  }
  .ss-owners li {
    padding: 16px 18px 18px;
  }
  .ss-owners h3 {
    font-size: 17px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ss-owners li,
  .ss-meter i {
    animation: none !important;
  }
}
</style>
