<template>
  <section class="sj" aria-labelledby="sj-title">
    <div class="wn-inner hm-section">
      <!-- The client's kicker, split into the eyebrow and the small print. -->
      <p class="wn-eyebrow">Explore two illustrative journeys</p>
      <h2 id="sj-title" class="wn-title">Preparation changes the <TypedPhrase text="starting point" flow /></h2>
      <p class="wn-text sj-lead">
        Follow two illustrative routes from accepting an offer to completion. One begins with
        information still to find; the other starts with an organised record.
      </p>
      <p class="hm-micro sj-kicker">
        Actual times depend on the property, chain, lender and professional checks.
      </p>

      <div class="sj-board" aria-label="Illustrative transaction comparison" role="group">
        <div class="sj-banner">
          <div>
            <p class="sj-banner-label">Illustrative journey</p>
            <p class="sj-banner-day">Day {{ day }}</p>
          </div>
          <p class="sj-caption" aria-live="polite">{{ caption }}</p>
        </div>

        <div class="sj-tracks">
          <article
            v-for="track in tracks"
            :key="track.title"
            class="sj-track"
            :class="{ 'is-prepared': track.prepared }"
          >
            <p class="sj-tag">{{ track.tag }}</p>
            <h3>{{ track.title }}</h3>
            <p class="sj-days">
              <strong>{{ track.days }}</strong> days elapsed
            </p>
            <span class="sj-meter" aria-hidden="true">
              <i :style="{ width: `${track.progress}%` }" />
            </span>
            <p class="sj-status">{{ track.steps[track.at] }}</p>
            <ol class="sj-steps">
              <li
                v-for="(step, j) in track.steps"
                :key="step"
                :class="{ 'is-done': j < track.at, 'is-now': j === track.at }"
                :aria-current="j === track.at ? 'step' : undefined"
              >
                <span class="sj-n">{{ String(j + 1).padStart(2, '0') }}</span>
                {{ step }}
              </li>
            </ol>
          </article>
        </div>

        <div class="sj-controls">
          <button type="button" class="hm-btn sj-play" @click="togglePlay">
            {{ playing ? 'Pause journey' : 'Play journey' }}
          </button>
          <button type="button" class="sj-quiet" :disabled="ix === 0" @click="go(ix - 1)">
            Previous
          </button>
          <button
            type="button"
            class="sj-quiet"
            :disabled="ix === DAYS.length - 1"
            @click="go(ix + 1)"
          >
            Next
          </button>
          <button type="button" class="sj-quiet" @click="go(0)">Start again</button>
        </div>

        <div class="sj-jump" role="group" aria-label="Jump to example day">
          <button
            v-for="(d, j) in DAYS"
            :key="d"
            type="button"
            class="sj-day"
            :aria-current="j === ix ? 'true' : 'false'"
            @click="go(j)"
          >
            Day {{ d }}
          </button>
        </div>

        <p class="hm-micro sj-note">
          Illustrative scenarios retained from the existing website, not actual outcomes or a
          guarantee. Completion depends on legal work, lenders, searches, chains and individual
          circumstances. A Passport does not replace conveyancing checks.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
// The client's "Preparation changes the starting point" player: ten example
// days, two routes. Days, steps and captions are the client's own (their
// site's journey script), unchanged.
const DAYS = [0, 1, 3, 7, 14, 30, 60, 90, 140, 180]
const SLOW = [
  'Offer accepted',
  'Find the documents',
  'Identify missing evidence',
  'Searches and waiting',
  'Enquiries and surveys',
  'Illustrative completion',
]
const FAST = [
  'Passport prepared',
  'Share the record',
  'Review known issues',
  'Legal and lending work',
  'Illustrative completion',
]
const SLOW_AT = [0, 1, 1, 1, 1, 2, 3, 4, 4, 5]
const FAST_AT = [0, 1, 2, 3, 4, 4, 4, 4, 4, 4]
// The prepared route completes on day 14 in the example.
const FAST_END = 14

const ix = ref(0)
const playing = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const day = computed(() => DAYS[ix.value])
const caption = computed(() =>
  day.value === 0
    ? 'The offer is accepted.'
    : day.value > FAST_END
      ? 'In this example, the prepared route is already complete.'
      : 'Two routes, one home.',
)

const tracks = computed(() => {
  const d = day.value
  const f = Math.min(d, FAST_END)
  return [
    {
      tag: 'Starting from scratch',
      title: 'The paperwork chase',
      days: d,
      progress: (d / DAYS[DAYS.length - 1]) * 100,
      steps: SLOW,
      at: SLOW_AT[ix.value],
      prepared: false,
    },
    {
      tag: 'Prepared in advance',
      title: 'The prepared-home route',
      days: f,
      progress: (f / FAST_END) * 100,
      steps: FAST,
      at: FAST_AT[ix.value],
      prepared: true,
    },
  ]
})

function stop() {
  clearInterval(timer)
  timer = undefined
  playing.value = false
}

function step(n: number) {
  ix.value = Math.max(0, Math.min(DAYS.length - 1, n))
  if (ix.value === DAYS.length - 1) stop()
}

/** A button press: stops the player, then moves. */
function go(n: number) {
  stop()
  step(n)
}

function togglePlay() {
  if (playing.value) return stop()
  if (ix.value === DAYS.length - 1) step(0)
  playing.value = true
  timer = setInterval(() => step(ix.value + 1), 3000)
}

onBeforeUnmount(stop)
</script>

<style scoped>
.sj-lead {
  max-width: 760px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}
.sj-kicker {
  margin-top: 12px !important;
}

/* One white board holds the player. */
.sj-board {
  margin-top: 40px;
  padding: 28px;
  background: #fff;
  border-radius: 26px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
}

.sj-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 22px 28px;
  color: #fff;
  background: #231d45;
  border-radius: 18px;
}
.sj-banner-label {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #a3e9e5;
}
.sj-banner-day {
  margin-top: 4px !important;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.sj-caption {
  font-size: 16px;
  font-weight: 600;
  text-align: right;
  color: #e4e1ef;
}

.sj-tracks {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 20px;
}
.sj-track {
  padding: 26px 26px 24px;
  background: #f3f2ef;
  border-radius: 18px;
}
.sj-track.is-prepared {
  background: #e3f0ec;
}
.sj-tag {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6b6684;
}
.is-prepared .sj-tag {
  color: #00a19a;
}
.sj-track h3 {
  margin-top: 8px !important;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.sj-days {
  margin-top: 16px !important;
  font-size: 14px;
  font-weight: 600;
  color: #6b6684;
}
.sj-days strong {
  margin-right: 4px;
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  color: #231d45;
}
.is-prepared .sj-days strong {
  color: #00a19a;
}

.sj-meter {
  display: block;
  height: 6px;
  margin-top: 16px;
  overflow: hidden;
  background: rgba(35, 29, 69, 0.08);
  border-radius: 3px;
}
.sj-meter i {
  display: block;
  height: 100%;
  background: #8a86a3;
  border-radius: 3px;
  transition: width 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.is-prepared .sj-meter i {
  background: #00a19a;
}

.sj-status {
  margin-top: 16px !important;
  font-size: 15px;
  font-weight: 800;
  color: #231d45;
}

.sj-steps {
  display: grid;
  gap: 4px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}
.sj-steps li {
  display: flex;
  gap: 12px;
  padding: 8px 12px;
  font-size: 14.5px;
  font-weight: 500;
  color: #8a86a3;
  border-radius: 10px;
  transition:
    background 0.3s,
    color 0.3s;
}
.sj-n {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
.sj-steps li.is-done {
  color: #55506e;
}
.sj-steps li.is-now {
  font-weight: 700;
  color: #231d45;
  background: #fff;
}
.is-prepared .sj-steps li.is-done .sj-n,
.is-prepared .sj-steps li.is-now .sj-n {
  color: #00a19a;
}

.sj-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
}
.sj-play {
  min-height: 46px;
  min-width: 156px;
  border: 0;
  font-family: inherit;
  cursor: pointer;
}
.sj-quiet {
  min-height: 46px;
  padding: 0 18px;
  font: inherit;
  font-size: 15px;
  font-weight: 700;
  color: #00a19a;
  cursor: pointer;
  background: #e3f0ec;
  border: 0;
  border-radius: 12px;
  transition: background 0.18s;
}
.sj-quiet:hover:not(:disabled) {
  background: #d2e8e1;
}
.sj-quiet:disabled {
  color: #a9a6bb;
  cursor: default;
  background: #f0efec;
}

.sj-jump {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.sj-day {
  min-height: 36px;
  padding: 0 12px;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #55506e;
  cursor: pointer;
  background: #f3f2ef;
  border: 0;
  border-radius: 8px;
  transition:
    background 0.18s,
    color 0.18s;
}
.sj-day:hover {
  color: #231d45;
  background: #e9e7e2;
}
.sj-day[aria-current='true'] {
  color: #fff;
  background: #231d45;
}

.sj-note {
  max-width: 820px;
  margin-top: 22px !important;
  text-wrap: pretty;
}

@media (max-width: 900px) {
  .sj-tracks {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
}
@media (max-width: 640px) {
  .sj-lead {
    font-size: 15.5px;
  }
  .sj-board {
    margin-top: 28px;
    padding: 14px;
    border-radius: 20px;
  }
  .sj-banner {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 18px 20px;
  }
  .sj-banner-day {
    font-size: 28px;
  }
  .sj-caption {
    font-size: 15px;
    text-align: left;
  }
  .sj-track {
    padding: 20px 18px;
  }
  .sj-days strong {
    font-size: 36px;
  }
  .sj-controls .sj-play {
    width: 100%;
  }
  .sj-quiet {
    flex: 1 1 auto;
    padding: 0 10px;
    font-size: 14px;
    white-space: nowrap;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sj-meter i,
  .sj-steps li {
    transition: none;
  }
}
</style>
