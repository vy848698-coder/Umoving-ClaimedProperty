<template>
  <!-- One navy panel: the shift as its heading, then the same home passing
       from owner to owner in one row. Each owner's bar starts where the last
       one stopped, so the record is seen to carry on rather than restart. -->
  <section class="ss" aria-labelledby="ss-title">
    <div ref="el" class="wn-inner ss-inner" :class="state">
      <div class="ss-panel">
        <div class="ss-head">
          <div>
            <p class="wn-eyebrow">The shift</p>
            <h2 id="ss-title" class="wn-title">From starting again to <TypedPhrase text="homeownership" /></h2>
          </div>
          <div>
            <p class="ss-lede">The owners change. The property doesn’t.</p>
            <p class="ss-text">
              Its story should never have to start again. We believe its record should grow with the
              home, controlled by the people who own it and ready to share when they choose.
            </p>
          </div>
        </div>

        <ol class="ss-owners" aria-label="One home, three owners, one record that keeps growing">
          <li
            v-for="(owner, i) in OWNERS"
            :key="owner.who"
            :class="{ 'is-you': i === OWNERS.length - 1 }"
            :style="{ '--i': i, '--from': owner.from, '--add': owner.add }"
          >
            <p class="ss-who">{{ owner.who }}</p>
            <h3>{{ owner.adds }}</h3>
            <span class="ss-meter" aria-hidden="true">
              <i class="ss-kept" />
              <i class="ss-added" />
            </span>
          </li>
        </ol>

        <p class="ss-key" aria-hidden="true">
          <span><i class="ss-key-kept" />Carried over</span>
          <span><i class="ss-key-added" />Added by each owner</span>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

const { el, state } = useReveal(0.3)

// Illustrative: what each owner adds, in the letter's own words. `from` is
// the record they're handed, `add` what they put in.
const OWNERS = [
  { who: 'First owner', adds: 'Surveys, searches and guarantees', from: '0%', add: '34%' },
  { who: 'Next owner', adds: 'Improvements and investments', from: '34%', add: '33%' },
  { who: 'You', adds: 'Every chapter, still with the home', from: '67%', add: '33%' },
]
</script>

<style scoped>
.ss-inner {
  padding-top: 0;
}

.ss-panel {
  padding: 52px 56px 44px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
}

/* Title left, words right, their last lines level. */
.ss-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  gap: 64px;
}
.ss-panel .wn-eyebrow {
  color: #9ddbd8;
}
.ss-panel .wn-title {
  font-size: 44px;
  color: #fff;
}
.ss-lede {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.5;
  color: #fff;
}
.ss-text {
  margin-top: 8px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #d6d3e6;
  text-wrap: pretty;
}

/* ── Owners ── */
.ss-owners {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}
.ss-owners li {
  display: flex;
  flex-direction: column;
  padding: 24px 26px 26px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 16px;
}
.ss-who {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #edcd83;
}
.ss-owners h3 {
  flex: 1;
  margin: 8px 0 22px;
  font-size: 19px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #fff;
}

/* You: the home page's white card on navy, with the panel's solid edge. */
.ss-owners li.is-you {
  background: #fff;
  box-shadow: 0 6px 0 #231d45;
}
.is-you .ss-who {
  color: #00a19a;
}
.is-you h3 {
  color: #231d45;
}

/* The record: what the owner was handed, then what they add. */
.ss-meter {
  position: relative;
  display: block;
  height: 8px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 8px;
}
.ss-meter i {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 8px;
}
.ss-kept {
  left: 0;
  width: var(--from);
  background: rgba(0, 161, 154, 0.42);
}
.ss-added {
  left: var(--from);
  width: var(--add);
  background: #00a19a;
  transform-origin: left;
}
.is-you .ss-meter {
  background: #e7efec;
}
.is-you .ss-kept {
  background: #9fd6d2;
}
/* Once full, a soft light runs along your record now and then. */
.is-you .ss-meter::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0,
    rgba(255, 255, 255, 0.75) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-100%);
}

.ss-key {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin-top: 26px !important;
  font-size: 12.5px;
  font-weight: 700;
  color: #b9b4d1;
}
.ss-key span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.ss-key i {
  display: block;
  width: 18px;
  height: 8px;
  border-radius: 8px;
}
.ss-key-kept {
  background: rgba(0, 161, 154, 0.42);
}
.ss-key-added {
  background: #00a19a;
}

/* ── Entrance ──
   The tiles come in left to right, then each owner's part of the bar
   fills in turn, picking up exactly where the one before stopped. */
.is-armed .ss-owners li {
  opacity: 0;
  transform: translateY(16px);
}
.is-armed .ss-kept,
.is-armed .ss-added {
  transform: scaleX(0);
}
.is-in .ss-owners li {
  animation: ss-rise 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
.ss-kept {
  transform-origin: left;
}
.is-in .ss-kept {
  animation: ss-fill 0.01s linear backwards;
  animation-delay: calc(0.5s + var(--i) * 0.85s);
}
.is-in .ss-added {
  animation: ss-fill 0.85s cubic-bezier(0.45, 0, 0.25, 1) backwards;
  animation-delay: calc(0.5s + var(--i) * 0.85s);
}
.is-in .is-you .ss-meter::after {
  animation: ss-sheen 2.4s ease-in-out 3.4s infinite;
}
@keyframes ss-rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}
@keyframes ss-fill {
  from {
    transform: scaleX(0);
  }
}
@keyframes ss-sheen {
  0% {
    transform: translateX(-100%);
  }
  55%,
  100% {
    transform: translateX(100%);
  }
}

@media (max-width: 1100px) {
  .ss-panel {
    padding: 44px 40px 36px;
  }
  .ss-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .ss-head > div {
    max-width: 680px;
  }
}
@media (max-width: 760px) {
  .ss-owners {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 32px;
  }
  .ss-owners h3 {
    margin-bottom: 18px;
  }
}
@media (max-width: 640px) {
  .ss-panel {
    padding: 30px 20px 26px;
    border-radius: 18px;
  }
  .ss-panel .wn-title {
    font-size: clamp(28px, 8.4vw, 36px);
  }
  .ss-lede {
    font-size: 16.5px;
  }
  .ss-owners li {
    padding: 18px 18px 20px;
  }
  .ss-owners h3 {
    font-size: 17px;
  }
  .ss-key {
    margin-top: 20px !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ss-owners li,
  .ss-meter i,
  .is-you .ss-meter::after {
    animation: none !important;
  }
}
</style>
