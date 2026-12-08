<template>
  <section id="chaos-clarity" class="wc" aria-labelledby="wc-title">
    <div class="wn-inner wn-ruled">
      <p class="wn-eyebrow">From chaos to clarity</p>
      <h2 id="wc-title" class="wn-title">Everyone has a piece of the puzzle. Why start again?</h2>
      <p class="wn-text wc-lede">See how a prepared property record could change the experience.</p>

      <!-- The client's animation: 32s of a sale's chasing and repeated
           questions ("Today"), then the same people around one Passport. -->
      <div
        ref="stage"
        class="wc-stage"
        :class="{
          'is-run': mode === 'run',
          'is-chaos': mode === 'chaos',
          'is-order': mode === 'order',
          'is-paused': paused,
        }"
        role="img"
        aria-label="An animation comparing fragmented property information and repeated requests with a prepared Property Passport and permissioned sharing."
      >
        <!-- Today -->
        <div class="wc-scene wc-chaos" aria-hidden="true">
          <div class="wc-head">
            <div>
              <strong>The same questions. Over and over.</strong>
              <small>Information scattered across people, paperwork and systems.</small>
            </div>
            <span class="wc-status">Today</span>
          </div>
          <div class="wc-network">
            <svg class="wc-wires" viewBox="0 0 1000 1000" preserveAspectRatio="none">
              <path
                v-for="(wire, i) in CHAOS_WIRES"
                :key="i"
                :d="wire.d"
                :class="{ repeat: wire.repeat, extra: !!wire.delay }"
                :style="wire.delay ? { '--wire-delay': wire.delay } : undefined"
              />
            </svg>
            <div class="wc-storm">
              <div
                v-for="(msg, i) in STORM"
                :key="i"
                class="wc-msg"
                :class="{ urgent: msg.urgent }"
                :style="{
                  '--sx': msg.sx,
                  '--sy': msg.sy,
                  '--mx': msg.mx,
                  '--my': msg.my,
                  '--sr': msg.sr,
                  '--sd': msg.sd,
                  '--dx': msg.dx,
                  '--dy': msg.dy,
                  '--sz': msg.sz,
                }"
              >
                <span class="wc-msg-meta">{{ msg.kind }} <i>●</i></span>
                <b>{{ msg.from }}</b>
                <span class="wc-msg-text">{{ msg.text }}</span>
              </div>
            </div>
            <div
              v-for="(node, i) in CHAOS_NODES"
              :key="node.who"
              class="wc-node"
              :class="{ homeowner: node.homeowner }"
              :style="{
                '--delay': node.delay,
                '--nx': `${NODE_SPOTS[i][0]}%`,
                '--ny': `${NODE_SPOTS[i][1]}%`,
                '--nr': `${NODE_SPOTS[i][2]}deg`,
              }"
            >
              <b>{{ node.who }}</b>
              <small class="wc-dialogue">
                <span
                  v-for="(line, t) in node.lines"
                  :key="t"
                  class="wc-line"
                  :class="{ first: t === 0 }"
                  :style="{ '--turn': `${t * 4}s` }"
                  >“{{ line }}”</span
                >
              </small>
            </div>
          </div>
          <div class="wc-bottom">
            <div>
              <b>Everyone is waiting. Nobody sees the whole picture.</b>
              <small class="wc-dialogue wc-topic">
                <span
                  v-for="(topic, t) in CHAOS_TOPICS"
                  :key="t"
                  class="wc-line"
                  :class="{ first: t === 0 }"
                  :style="{ '--turn': `${t * 4}s` }"
                  >{{ topic }}</span
                >
              </small>
            </div>
          </div>
        </div>

        <!-- With a Passport -->
        <div class="wc-scene wc-order" aria-hidden="true">
          <div class="wc-head">
            <div>
              <strong>One home. One organised record.</strong>
              <small>Prepare information before it becomes a problem.</small>
            </div>
            <span class="wc-status">With umovingu</span>
          </div>
          <div class="wc-network wc-grid">
            <svg class="wc-wires" viewBox="0 0 1000 1000" preserveAspectRatio="none">
              <path d="M167 167 C300 167 345 500 500 500" />
              <path d="M167 500 C300 500 345 500 500 500" />
              <path d="M167 833 C300 833 345 500 500 500" />
              <path d="M500 500 C650 500 690 167 833 167" />
              <path d="M500 500 C650 500 690 500 833 500" />
              <path d="M500 500 C650 500 690 833 833 833" />
            </svg>
            <div
              v-for="(node, i) in ORDER_NODES"
              :key="node.title"
              class="wc-node"
              :style="{ gridColumn: i < 3 ? 1 : 3, gridRow: (i % 3) + 1 }"
            >
              <b>{{ node.title }}</b>
              <small>{{ node.note }}</small>
            </div>
            <div class="wc-record">
              <img src="/landing/clarity-passport.webp" alt="" width="154" height="168" />
              <b>Property<br />Passport</b>
              <small>One permanent place for your home’s story.</small>
              <span>Shared with your permission</span>
            </div>
          </div>
          <div class="wc-bottom">
            <div>
              <b>Know what you have. See what’s missing. Share what you choose.</b>
              <small>Earlier preparation. Greater visibility. Less avoidable uncertainty.</small>
            </div>
          </div>
        </div>

        <div class="wc-progress" aria-hidden="true" @animationend="show(true)" />
      </div>

      <div class="wc-controls" role="group" aria-label="Animation controls">
        <button type="button" @click="run">Replay animation <span aria-hidden="true">↻</span></button>
        <button type="button" :disabled="!pausable" @click="paused = !paused">
          {{ paused ? 'Resume' : 'Pause' }}
        </button>
        <button type="button" :aria-pressed="mode === 'chaos'" @click="show(false)">Today</button>
        <button type="button" :aria-pressed="mode === 'order'" @click="show(true)">
          With a Passport
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CHAOS_NODES, CHAOS_TOPICS, CHAOS_WIRES, STORM } from '~/components/landing/why/clarityData'

// Where each "Today" card sits (x %, y %, tilt), in CHAOS_NODES order: the
// homeowner in the middle of everyone else.
const NODE_SPOTS: [number, number, number][] = [
  [12, 15, -8],
  [44, 13, 6],
  [84, 17, -5],
  [22, 43, 7],
  [50, 50, -4],
  [81, 49, 9],
  [11, 82, -6],
  [49, 80, 5],
  [83, 85, -7],
]

const ORDER_NODES = [
  { title: 'Title and ownership', note: 'Records in one place' },
  { title: 'Certificates and works', note: 'Evidence retained' },
  { title: 'Lease and estate details', note: 'Gaps identified' },
  { title: 'Homeowner', note: 'Controls access' },
  { title: 'Buyer', note: 'Relevant records' },
  { title: 'Chosen professionals', note: 'Information for review' },
]

// idle: the "Today" scene, still. run: the full story, ending on the Passport.
// chaos / order: one scene, picked with Today / With a Passport.
type Mode = 'idle' | 'run' | 'chaos' | 'order'
const mode = ref<Mode>('idle')
const paused = ref(false)
const stage = ref<HTMLElement | null>(null)
let reduced = false
let observer: IntersectionObserver | null = null

const pausable = computed(() => mode.value === 'run' || mode.value === 'chaos')

// Restarts the CSS animations: leave the mode, reflow, enter it again.
function restart(next: Mode) {
  mode.value = 'idle'
  paused.value = false
  nextTick(() => {
    void stage.value?.offsetWidth
    mode.value = next
  })
}

function run() {
  stopWatching()
  if (reduced) return show(true)
  restart('run')
}

function show(order: boolean) {
  stopWatching()
  if (order || reduced) {
    paused.value = false
    mode.value = order ? 'order' : 'chaos'
    return
  }
  restart('chaos')
}

function stopWatching() {
  observer?.disconnect()
  observer = null
}

// Starts by itself once a good part of it is on screen.
onMounted(() => {
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!stage.value) return
  if (!('IntersectionObserver' in window)) return run()
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) run()
    },
    { threshold: 0.35 },
  )
  observer.observe(stage.value)
})
onBeforeUnmount(stopWatching)
</script>

<style scoped>
.wc {
  /* Lands below the sticky navbar when the hero's link jumps here. */
  scroll-margin-top: 76px;
}
.wc-lede {
  margin-top: 14px !important;
}

/* ── Stage ─────────────────────────────────────────────────────────── */
.wc-stage {
  position: relative;
  isolation: isolate;
  height: 560px;
  margin-top: 32px;
  overflow: hidden;
  color: #231d45;
  background: #fff;
  /* The home page's card: white, solid edge, soft shadow. */
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.09);
}

.wc-scene {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 28px 32px 0;
  background: #fff;
}
.wc-chaos {
  z-index: 2;
}
.wc-order {
  z-index: 1;
  opacity: 0;
}
.is-order .wc-chaos {
  opacity: 0;
}
.is-order .wc-order {
  opacity: 1;
}

.wc-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  min-height: 43px;
  padding-bottom: 18px;
  border-bottom: 1px solid #edf1ef;
}
.wc-head strong {
  display: block;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.035em;
}
.wc-head small {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  color: #596377;
}
.wc-status {
  flex-shrink: 0;
  padding: 7px 10px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  white-space: nowrap;
  color: #913e35;
  background: #f7ded6;
  border-radius: 8px;
}
.wc-order .wc-status {
  color: #006f6a;
  background: #d9eee7;
}

.wc-network {
  position: relative;
  flex: 1;
  min-height: 0;
}
.wc-wires {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.wc-wires path {
  fill: none;
  stroke: #b76b62;
  stroke-width: 2;
  opacity: 0.6;
  vector-effect: non-scaling-stroke;
}
.wc-wires path.repeat {
  stroke: #ad443d;
  stroke-dasharray: 5 7;
  opacity: 0.8;
}
.wc-wires path.extra {
  stroke-width: 1.7;
  opacity: 0.17;
}
.wc-order .wc-wires path {
  stroke: #00a19a;
  stroke-width: 2;
  stroke-linecap: round;
  opacity: 0.42;
}

/* ── Cards ── */
.wc-node {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: min(100%, 188px);
  min-height: 64px;
  padding: 10px 12px;
  line-height: 1.15;
  text-align: left;
  background: #fff;
  border: 1px solid #ecdcd8;
  border-radius: 12px;
  box-shadow:
    0 3px 0 #ecdcd8,
    0 10px 18px rgba(35, 29, 69, 0.06);
}
.wc-node b {
  font-size: 15px;
  font-weight: 750;
  letter-spacing: -0.015em;
}
.wc-node small {
  display: block;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.25;
  color: #98534c;
}

/* "Today": cards thrown around the stage, each cycling through its questions. */
.wc-chaos .wc-network {
  overflow: hidden;
  isolation: isolate;
}
.wc-chaos .wc-node {
  position: absolute;
  left: var(--nx);
  top: var(--ny);
  width: clamp(110px, 19%, 190px);
  min-height: 54px;
  padding: 8px 10px;
  opacity: 0.86;
  transform: translate(-50%, -50%) rotate(var(--nr));
}
.wc-node.homeowner {
  background: #fff8f5;
  border: 2px solid #ad6258;
  box-shadow:
    0 0 0 5px rgba(198, 111, 91, 0.09),
    0 4px 18px rgba(156, 78, 54, 0.13);
}
.wc-node.homeowner b {
  color: #803b31;
}

.wc-node .wc-dialogue,
.wc-bottom .wc-dialogue {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  min-width: 0;
}
.wc-line {
  grid-area: 1 / 1;
  visibility: hidden;
  opacity: 0;
  overflow-wrap: anywhere;
}
.wc-line.first {
  visibility: visible;
  opacity: 1;
}
.wc-topic {
  font-weight: 650;
  color: #98534c !important;
}

/* The flood of calls, emails and voicemails. */
.wc-storm {
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: hidden;
  pointer-events: none;
}
.wc-msg {
  position: absolute;
  left: clamp(85px, var(--sx), calc(100% - 85px));
  top: clamp(35px, var(--sy), calc(100% - 35px));
  z-index: var(--sz);
  box-sizing: border-box;
  width: clamp(130px, 17%, 196px);
  padding: 8px 10px;
  line-height: 1.2;
  color: #843c36;
  background: #fffdfc;
  border: 1px solid #d8b0aa;
  border-radius: 9px;
  box-shadow:
    0 7px 15px rgba(100, 46, 48, 0.25),
    0 2px 3px rgba(100, 46, 48, 0.12);
  opacity: 0;
  transform: translate(-50%, -50%) rotate(var(--sr));
}
.wc-msg.urgent {
  background: #fff0e9;
  border: 1.5px solid #bd675b;
  box-shadow: 0 9px 20px rgba(127, 64, 54, 0.23);
}
.wc-msg b {
  display: block;
  margin: 3px 0;
  font-size: 13px;
  line-height: 1.2;
  color: #55302f;
}
.wc-msg-text {
  display: block;
  font-size: 13.5px;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.wc-msg-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.035em;
  text-transform: uppercase;
  color: #a65b50;
}
.wc-msg-meta i {
  font-size: 8px;
  font-style: normal;
  color: #b14f45;
}

/* "With a Passport": three records left, three people right, the Passport between. */
.wc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(3, minmax(0, 1fr));
  align-items: center;
  justify-items: center;
  column-gap: 56px;
  row-gap: 15px;
}
.wc-order .wc-node {
  width: min(100%, 210px);
  padding: 12px 14px 12px 16px;
  border-color: #dbe9e5;
  box-shadow:
    0 3px 0 #d3e4de,
    0 10px 18px rgba(20, 58, 60, 0.06);
}
/* A teal bar on each card, like the rest of the record. */
.wc-order .wc-node::before {
  content: '';
  position: absolute;
  top: 12px;
  bottom: 12px;
  left: 0;
  width: 3px;
  background: #00a19a;
  border-radius: 0 3px 3px 0;
}
.wc-order .wc-node small {
  color: #45746d;
}
.wc-record {
  position: relative;
  z-index: 2;
  grid-column: 2;
  grid-row: 1 / 4;
  box-sizing: border-box;
  width: min(100%, 205px);
  padding: 18px 10px;
  text-align: center;
}
.wc-record img {
  display: block;
  width: auto;
  max-width: 100%;
  height: 140px;
  margin: 0 auto 8px;
  object-fit: contain;
}
.wc-record b {
  display: block;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
}
.wc-record small {
  display: block;
  margin: 8px 0;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  color: #596377;
}
.wc-record span {
  display: block;
  padding-top: 4px;
  font-size: 11px;
  font-weight: 700;
  color: #006f6a;
}

.wc-bottom {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 72px;
  margin: 0 -32px;
  padding: 12px 24px;
  text-align: center;
  background: #fbf6f4;
  border-top: 1px solid #f0e2de;
}
.wc-bottom b {
  display: block;
  font-size: 16px;
  font-weight: 800;
  line-height: 1.25;
  color: #8e4037;
}
.wc-bottom small {
  display: block;
  margin-top: 3px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.25;
  color: #6b6267;
}
.wc-order .wc-bottom {
  background: #f4f9f7;
  border-color: #dfece8;
}
.wc-order .wc-bottom b {
  color: #006f6a;
}

.wc-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 4;
  width: 0;
  height: 3px;
  background: #00a19a;
}

/* ── Animation ─────────────────────────────────────────────────────── */
/* Full story: 32s of chaos, then the Passport for the last 8s. */
.is-run .wc-chaos {
  animation: wc-chaos 40s linear both;
}
.is-run .wc-order {
  animation: wc-order 40s linear both;
}
.is-run .wc-progress {
  animation: wc-progress 40s linear both;
}
.is-run .wc-chaos .repeat,
.is-chaos .wc-chaos .repeat {
  animation: wc-dash 0.85s linear infinite;
}
.is-run .wc-chaos .extra,
.is-chaos .wc-chaos .extra {
  animation: wc-tangle 2.1s ease-in-out infinite;
  animation-delay: var(--wire-delay);
}
.is-run .wc-chaos .extra.repeat,
.is-chaos .wc-chaos .extra.repeat {
  animation:
    wc-tangle 2.1s ease-in-out infinite,
    wc-dash 0.85s linear infinite;
  animation-delay: var(--wire-delay), 0s;
}
.is-run .wc-chaos .wc-node {
  animation: wc-arrive 0.7s both;
  animation-delay: var(--delay, 0s);
}
.is-run .wc-line,
.is-chaos .wc-line {
  animation: wc-turn 32s steps(1, end) infinite;
  animation-delay: var(--turn);
}
.is-run .wc-msg,
.is-chaos .wc-msg {
  animation: wc-storm 32s linear infinite;
  animation-delay: var(--sd);
}
.is-paused *,
.is-paused {
  animation-play-state: paused !important;
}

@keyframes wc-chaos {
  0%,
  79% {
    opacity: 1;
  }
  80%,
  100% {
    opacity: 0;
  }
}
@keyframes wc-order {
  0%,
  79% {
    opacity: 0;
  }
  80%,
  100% {
    opacity: 1;
  }
}
@keyframes wc-progress {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}
@keyframes wc-dash {
  to {
    stroke-dashoffset: -24;
  }
}
@keyframes wc-arrive {
  0% {
    opacity: 0;
    scale: 0.94;
  }
  100% {
    opacity: 0.86;
    scale: 1;
  }
}
@keyframes wc-turn {
  0% {
    visibility: visible;
    opacity: 1;
  }
  12.5%,
  100% {
    visibility: hidden;
    opacity: 0;
  }
}
@keyframes wc-tangle {
  0%,
  100% {
    opacity: 0.12;
  }
  45% {
    opacity: 0.62;
  }
  70% {
    opacity: 0.35;
  }
}
@keyframes wc-storm {
  0% {
    opacity: 0;
    transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) rotate(calc(var(--sr) + 8deg))
      scale(0.88);
  }
  1.1% {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(var(--sr)) scale(1);
  }
  3% {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(calc(var(--sr) - 1deg)) scale(1.025);
  }
  5%,
  32% {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(var(--sr)) scale(1);
  }
  35% {
    opacity: 0;
    transform: translate(calc(-50% - 8px), calc(-50% + 8px)) rotate(var(--sr)) scale(0.97);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) rotate(var(--sr)) scale(0.97);
  }
}

/* ── Controls ── */
.wc-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}
.wc-controls button {
  min-height: 40px;
  padding: 0 14px;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  color: #231d45;
  background: #fff;
  border: 1px solid #d3dcdc;
  border-radius: 10px;
  cursor: pointer;
  transition:
    color 0.18s,
    border-color 0.18s,
    background 0.18s;
}
.wc-controls button:hover:not(:disabled) {
  color: #006f6a;
  border-color: #00a19a;
}
.wc-controls button[aria-pressed='true'] {
  color: #006f6a;
  background: #e5f4ee;
  border-color: #73ccc8;
}
.wc-controls button:disabled {
  cursor: default;
  opacity: 0.5;
}

/* ── Smaller screens ───────────────────────────────────────────────── */
@media (max-width: 1100px) {
  .wc-stage {
    height: 500px;
  }
  .wc-grid {
    column-gap: 32px;
  }
  .wc-head strong {
    font-size: 21px;
  }
}

@media (max-width: 760px) {
  .wc-stage {
    height: 480px;
  }
  .wc-scene {
    padding: 18px 16px 0;
  }
  .wc-bottom {
    margin: 0 -16px;
  }
  .wc-grid {
    column-gap: 12px;
  }
  .wc-node b {
    font-size: 13px;
  }
  .wc-node small {
    font-size: 11px;
  }
  .wc-record b {
    font-size: 16px;
  }
  .wc-record img {
    height: 100px;
  }
  .wc-bottom b {
    font-size: 14px;
  }
}

/* Phones: the client's compact layout. */
@media (max-width: 600px) {
  .wc-stage {
    height: 475px;
    margin-top: 22px;
    border-radius: 16px;
  }
  .wc-scene {
    gap: 12px;
    padding: 14px 10px 0;
  }
  .wc-head {
    min-height: 58px;
    gap: 5px;
    padding: 0 3px 12px;
  }
  .wc-head strong {
    font-size: 17px;
  }
  .wc-head small {
    font-size: 11px;
  }
  .wc-status {
    padding: 6px;
    font-size: 8px;
  }
  .wc-grid {
    column-gap: 7px;
    row-gap: 10px;
  }
  .wc-node,
  .wc-order .wc-node {
    min-height: 70px;
    padding: 8px 6px 8px 9px;
    border-radius: 9px;
    overflow-wrap: break-word;
  }
  .wc-node b {
    font-size: 11.5px;
  }
  .wc-node small {
    font-size: 10px;
  }
  .wc-chaos .wc-node {
    left: clamp(16%, var(--nx), 84%);
    width: 30%;
    min-height: 48px;
    padding: 5px;
  }
  .wc-chaos .wc-dialogue {
    font-size: 10px;
    line-height: 1.22;
  }
  .wc-msg {
    left: var(--mx);
    top: var(--my);
    width: clamp(108px, 37%, 140px);
    padding: 6px 7px;
  }
  .wc-msg-meta {
    font-size: 8px;
  }
  .wc-msg b,
  .wc-msg-text {
    font-size: 10px;
  }
  .wc-record {
    padding: 12px 5px;
  }
  .wc-record img {
    height: 88px;
    margin-bottom: 6px;
  }
  .wc-record b {
    font-size: 14px;
  }
  .wc-record small {
    font-size: 10px;
  }
  .wc-record span {
    font-size: 9px;
  }
  .wc-bottom {
    min-height: 64px;
    margin: 0 -10px;
    padding: 8px 10px;
  }
  .wc-bottom b {
    font-size: 12.5px;
  }
  .wc-bottom small {
    font-size: 10px;
  }
  /* Two even rows of two, not three and a straggler. */
  .wc-controls {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .wc-controls button {
    min-height: 42px;
    padding: 0 8px;
    font-size: 12.5px;
  }
}

/* Reduced motion: no flood, no animation; Today and With a Passport still switch. */
@media (prefers-reduced-motion: reduce) {
  .wc-stage * {
    animation: none !important;
  }
  .wc-msg {
    display: none;
  }
}
</style>
