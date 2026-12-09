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
            <span v-if="i < STEPS.length - 1" class="pb-link">
              <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </span>
          </div>

          <article class="pb-card">
            <span class="pb-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path :d="step.icon" /></svg>
            </span>
            <h3><span class="sr-only">Step {{ i + 1 }}, {{ step.verb }}: </span>{{ step.title }}</h3>
            <p class="pb-text">{{ step.text }}</p>

            <!-- Know: what the record covers. -->
            <ul v-if="step.key === 'know'" class="pb-demo pb-list">
              <li v-for="line in KNOW" :key="line.label">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="line.icon" /></svg>
                {{ line.label }}
              </li>
            </ul>

            <!-- Keep: papers filed in the Vault. -->
            <ul v-else-if="step.key === 'keep'" class="pb-demo pb-list">
              <li v-for="doc in KEEP" :key="doc">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v4h4" /></svg>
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
    icon: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5',
  },
  {
    key: 'keep',
    verb: 'Keep',
    title: 'Keep your home’s record together.',
    text: 'Use your Vault for guarantees, records and important paperwork, ready to find whenever you need them.',
    icon: 'M4 4h16v16H4zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 9V7M15 12h2',
  },
  {
    key: 'control',
    verb: 'Control',
    title: 'Your information. Your rules.',
    text: 'Decide what to share, with whom and when. Invite collaborators when you need them.',
    icon: 'M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6zM9 12l2 2 4-4',
  },
  {
    key: 'prepare',
    verb: 'Prepare',
    title: 'Whatever comes next, you’re already one step ahead.',
    text: 'Build your record gradually and keep it ready for whatever comes next. Professional checks may still be required.',
    icon: 'M4 20 10 8l4 6 2-3 4 9zM14 4h4v4M18 4l-4 4',
  },
]

const KNOW = [
  { label: 'Property details', icon: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10' },
  { label: 'Boundaries', icon: 'M4 4h16v16H4zM4 12h16M12 4v16' },
  { label: 'Alterations & planning', icon: 'M14.5 4.5a4 4 0 0 0-5 5L4 15l5 5 5.5-5.5a4 4 0 0 0 5-5L17 12l-5-5z' },
]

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

/* Number, verb, and a line running on to the next step. */
.pb-marker {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  margin-bottom: 16px;
}
.pb-num {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  font-size: 14px;
  font-weight: 800;
  color: #fff;
  background: #00857f;
  border-radius: 10px;
}
.pb-verb {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #007a74;
}
.pb-link {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: flex-end;
  /* Reaches across the gap, stopping short of the next number. */
  margin-right: -12px;
  height: 2px;
  background: #bfdcd5;
  border-radius: 1px;
  transform-origin: left;
}
.pb-link svg {
  width: 16px;
  height: 16px;
  margin-right: -6px;
  fill: none;
  stroke: #7fbfb3;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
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
.pb-card svg {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pb-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  background: #e5f4ef;
  border-radius: 12px;
}
.pb-icon svg {
  width: 22px;
  height: 22px;
  stroke: #00857f;
  stroke-width: 1.9;
}
.pb-card h3 {
  margin: 18px 0 8px;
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
  padding: 0 12px;
  font-size: 13.5px;
  font-weight: 700;
  color: #231d45;
  background: #f5f8f7;
  border-radius: 10px;
}
.pb-list li svg {
  flex-shrink: 0;
  width: 17px;
  height: 17px;
  stroke: #00857f;
  stroke-width: 1.9;
}
.pb-list small {
  margin-left: auto;
  font-size: 11.5px;
  font-weight: 700;
  color: #635f7b;
}
.pb-switch {
  position: relative;
  flex-shrink: 0;
  width: 30px;
  height: 18px;
  margin-left: auto;
  background: #d8dde0;
  border-radius: 5px;
}
.pb-switch i {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 12px;
  height: 12px;
  background: #fff;
  border-radius: 3px;
}
.pb-switch.on {
  background: #00a19a;
}
.pb-switch.on i {
  transform: translateX(12px);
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
