<template>
  <section class="pb" aria-labelledby="pb-title">
    <div ref="el" class="wn-inner wn-ruled" :class="state">
      <div class="pb-head">
        <div>
          <p class="wn-eyebrow">Designed around your life</p>
          <h2 id="pb-title" class="wn-title">A smarter way to own a home.</h2>
        </div>
        <p class="wn-text">
          Four steps, taken at your own pace: know what you own, keep it together, control who
          sees it, and be ready for whatever comes next.
        </p>
      </div>

      <!-- Four numbered steps in order, joined left to right. Each card shows
           what that step looks like in the Passport. -->
      <ol class="pb-steps">
        <li v-for="(step, i) in STEPS" :key="step.key" class="pb-step" :style="{ '--i': i }">
          <div class="pb-marker" aria-hidden="true">
            <span class="pb-num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="pb-verb">{{ step.verb }}</span>
            <span v-if="i < STEPS.length - 1" class="pb-link" />
          </div>

          <article class="pb-card">
            <h3><span class="sr-only">Step {{ i + 1 }}, {{ step.verb }}: </span>{{ step.title }}</h3>
            <p class="pb-text">{{ step.text }}</p>

            <!-- Know: what the record covers. -->
            <ul v-if="step.key === 'know'" class="pb-demo pb-list">
              <li v-for="line in KNOW" :key="line">{{ line }}</li>
            </ul>

            <!-- Keep: papers filed in the Vault. -->
            <ul v-else-if="step.key === 'keep'" class="pb-demo pb-list">
              <li v-for="doc in KEEP" :key="doc">
                {{ doc }}
                <small>In Vault</small>
              </li>
            </ul>

            <!-- Control: what is shared and what stays private. -->
            <ul v-else-if="step.key === 'control'" class="pb-demo pb-list">
              <li v-for="row in CONTROL" :key="row.name">
                {{ row.name }}
                <span class="pb-switch" :class="{ on: row.shared }" aria-hidden="true"><i /></span>
                <small>{{ row.shared ? 'Shared' : 'Private' }}</small>
              </li>
            </ul>

            <!-- Prepare: the record built up a little at a time. -->
            <ol v-else class="pb-demo pb-ready" aria-label="Build gradually">
              <li v-for="(stage, n) in STAGES" :key="stage" :style="{ '--n': n }">
                <span class="pb-ready-bar" aria-hidden="true"><i /></span>
                {{ stage }}
              </li>
            </ol>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'

const { el, state } = useReveal(0.15)

const STEPS = [
  {
    key: 'know',
    verb: 'Know',
    title: 'Know what you own.',
    text: 'Ownership details, boundaries, planning, alterations and the information that makes your home unique.',
  },
  {
    key: 'keep',
    verb: 'Keep',
    title: 'Keep your home’s record together.',
    text: 'Use your Vault for guarantees, records and important paperwork, ready to find whenever you need them.',
  },
  {
    key: 'control',
    verb: 'Control',
    title: 'Your information. Your rules.',
    text: 'Decide what to share, with whom and when. Invite collaborators when you need them.',
  },
  {
    key: 'prepare',
    verb: 'Prepare',
    title: 'Whatever comes next, you’re already one step ahead.',
    text: 'Build your record gradually and keep it ready for whatever comes next. Professional checks may still be required.',
  },
]

const KNOW = ['Property details', 'Boundaries', 'Alterations & planning']

const KEEP = ['Guarantees', 'Certificates', 'Important paperwork']

const CONTROL = [
  { name: 'Property details', shared: true },
  { name: 'Documents', shared: false },
  { name: 'History', shared: true },
]

const STAGES = ['Started', 'Kept current', 'Ready to share']
</script>

<style scoped>
.pb-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  gap: 64px;
}
.pb-head .wn-text {
  max-width: 600px;
}

/* ── The four steps, in one row ── */
.pb-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}
.pb-step {
  display: flex;
  flex-direction: column;
}

/* "01 / Know", as the home page labels its cards, and a line running on to
   the next step. Type only: no tiles, no icons. */
.pb-marker {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 22px;
  margin-bottom: 16px;
}
.pb-num {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #231d45;
}
.pb-num::after {
  content: ' /';
  color: #9a97ad;
}
.pb-verb {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #007a74;
}
.pb-link {
  flex: 1;
  /* Reaches across the gap, stopping short of the next number. */
  margin: 0 -8px 0 8px;
  height: 2px;
  background: #bfdcd5;
  border-radius: 1px;
  transform-origin: left;
}

/* The home page's card: white, one solid edge, no outline. */
.pb-card {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 24px 24px 22px;
  background: #fff;
  border-radius: 20px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.08);
}
.pb-card h3 {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.02em;
  text-wrap: balance;
  color: #231d45;
}
.pb-text {
  font-size: 14.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

/* The small preview at the foot of every card, the same height in each. */
.pb-demo {
  margin: auto 0 0;
  padding: 20px 0 0;
  list-style: none;
}
.pb-list {
  display: grid;
  gap: 6px;
}
.pb-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 0 14px;
  font-size: 13.5px;
  font-weight: 700;
  color: #231d45;
  background: #f5f8f7;
  border-radius: 10px;
}
.pb-list small {
  margin-left: auto;
  font-size: 11.5px;
  font-weight: 700;
  color: #635f7b;
}
/* The app's own switch (AddCollaboratorModal .ac-switch), at row size:
   a teal pill with a round white thumb. */
.pb-switch {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
  width: 40px;
  height: 24px;
  margin-left: auto;
  padding: 0 3px;
  background: #d8d6e3;
  border-radius: 999px;
}
.pb-switch i {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.pb-switch.on {
  background: #00a19a;
}
.pb-switch.on i {
  transform: translateX(16px);
}
.pb-switch + small {
  width: 44px;
  margin-left: 0;
  text-align: right;
}

.pb-ready {
  display: grid;
  gap: 10px;
}
.pb-ready li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 96px;
  align-items: center;
  gap: 12px;
  min-height: 30px;
  font-size: 13px;
  font-weight: 700;
  color: #55506e;
}
.pb-ready li:last-child {
  color: #007a74;
}
.pb-ready-bar {
  display: block;
  height: 8px;
  overflow: hidden;
  background: #e8efec;
  border-radius: 4px;
}
.pb-ready-bar i {
  display: block;
  height: 100%;
  width: calc(34% + var(--n) * 33%);
  background: #00a19a;
  transform-origin: left;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* ── Scroll-in: steps arrive in order, each line drawing on to the next ── */
.is-armed .pb-step {
  opacity: 0;
  transform: translateY(24px);
}
.is-armed .pb-link,
.is-armed .pb-ready-bar i {
  transform: scaleX(0);
}
.is-in .pb-step {
  animation: pb-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.18s);
}
.is-in .pb-link {
  animation: pb-fill 0.45s ease backwards;
  animation-delay: calc(0.35s + var(--i) * 0.18s);
}
.is-in .pb-ready-bar i {
  animation: pb-fill 0.5s ease backwards;
  animation-delay: calc(1s + var(--n) * 0.3s);
}
@keyframes pb-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}
@keyframes pb-fill {
  from {
    transform: scaleX(0);
  }
}

/* Smaller laptops: a little tighter. */
@media (max-width: 1366px) {
  .pb-card {
    padding: 22px 20px 20px;
  }
}

/* Tablets: two steps a row; the joining line only between neighbours. */
@media (max-width: 1100px) {
  .pb-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .pb-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 32px;
  }
  .pb-step:nth-child(2) .pb-link {
    visibility: hidden;
  }
}

/* Phones: one column; the numbers alone carry the order. */
@media (max-width: 640px) {
  .pb-steps {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 24px;
    margin-top: 28px;
  }
  .pb-link {
    display: none;
  }
  .pb-marker {
    margin-bottom: 12px;
  }
  .pb-card {
    padding: 20px 20px 20px;
    border-radius: 18px;
  }
  .pb-card h3 {
    font-size: 19px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pb-step,
  .pb-link,
  .pb-ready-bar i {
    animation: none !important;
  }
}
</style>
