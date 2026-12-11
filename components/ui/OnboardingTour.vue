<template>
  <Teleport to="body">
    <Transition name="tour-fade">
      <!-- The page holds still while the tour is open; it scrolls itself to
           each step. -->
      <div
        v-if="visible && currentStep"
        class="tour-root"
        @wheel="onWheel"
        @touchmove="onTouchMove"
      >
        <!-- Spotlight rect: dims OUTSIDE via inverted box-shadow, leaving the
             target perfectly visible. -->
        <div class="tour-spotlight" :style="spotlightStyle" />

        <!-- Tip card -->
        <div ref="tipEl" class="tour-tip" :style="tipStyle">
          <div
            v-if="placement !== 'over'"
            class="tour-arrow"
            :class="{ above: placement === 'above' }"
            :style="arrowStyle"
          />
          <div class="tour-content">
            <div class="tour-step-num">
              <span class="step-text">{{ position }} of {{ total }}</span>
              <span class="step-dots">
                <span
                  v-for="i in total"
                  :key="i"
                  class="step-dot"
                  :class="{ active: i === position }"
                />
              </span>
            </div>
            <div class="tour-title">{{ currentStep.title }}</div>
            <div class="tour-body">{{ currentStep.body }}</div>
            <div class="tour-actions">
              <button class="tour-skip" @click="skip">Skip</button>
              <button v-if="position > 1" class="tour-back" @click="back">
                ← Back
              </button>
              <button class="tour-next" @click="next">
                {{ position >= total ? 'Got it ✓' : 'Next →' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'

const props = defineProps({
  /** Array of `{ selector, title, body, padding? }`, in page order. */
  steps: { type: Array, required: true },
  /** localStorage key - when set, the tour auto-runs once per browser. */
  storageKey: { type: String, default: '' },
  /** Start on mount if the tour hasn't been seen yet. */
  autoStart: { type: Boolean, default: true },
  /** Hold the auto-start until the page's content has loaded. */
  ready: { type: Boolean, default: true },
})

const emit = defineEmits(['done', 'skipped'])

const GAP = 18 // between the target and the tip
const EDGE = 10 // between the tip and the screen edge
const NAV = 72 // room kept clear for the sticky navbar
const NAV_GAP = 12 // breathing room between the navbar's bottom line and the highlight
const MOVE_MS = 420

const visible = ref(false)
const index = ref(0)
const tipEl = ref(null)
// Where the highlight and the tip are drawn right now, in screen pixels.
const box = ref({ x: 0, y: 0, w: 0, h: 0, tipX: 0, tipY: 0, tipW: 0, zoom: 1 })
// Tip sits 'below' or 'above' the target, or 'over' it when neither fits.
const placement = ref('below')
// Indexes of the steps whose target is on the page, so "2 of 5" counts only
// what the user will actually see.
const available = ref([])

const currentStep = computed(() => props.steps[index.value] ?? null)
const total = computed(() => available.value.length || props.steps.length)
const position = computed(() => {
  const at = available.value.indexOf(index.value)
  return at >= 0 ? at + 1 : index.value + 1
})

function padOf(step) {
  return step?.padding ?? 8
}

const spotlightStyle = computed(() => {
  const b = box.value
  const pad = padOf(currentStep.value)
  return {
    top: `${b.y - pad}px`,
    left: `${b.x - pad}px`,
    width: `${b.w + pad * 2}px`,
    height: `${b.h + pad * 2}px`,
  }
})

// Some pages scale up with CSS zoom on big screens. The tip lives on <body>,
// outside that, so it takes the same zoom - and its own top/left/width get
// multiplied by it, hence the division.
const tipStyle = computed(() => {
  const b = box.value
  return {
    top: `${b.tipY / b.zoom}px`,
    left: `${b.tipX / b.zoom}px`,
    width: `${b.tipW / b.zoom}px`,
    zoom: b.zoom,
  }
})

const arrowStyle = computed(() => {
  const b = box.value
  const x = b.x + b.w / 2 - b.tipX
  return { left: `${Math.max(24, Math.min(x, b.tipW - 24)) / b.zoom}px` }
})

function targetOf(step) {
  const el = step?.selector ? document.querySelector(step.selector) : null
  // No client rects = hidden (e.g. inside an inactive tab).
  return el && el.getClientRects().length ? el : null
}

function refreshAvailable() {
  const found = props.steps.flatMap((s, i) => (targetOf(s) ? [i] : []))
  if (found.join() !== available.value.join()) available.value = found
}

// --desk-zoom is only the fallback for browsers without currentCSSZoom.
function zoomOf(el) {
  if (el.currentCSSZoom > 0) return el.currentCSSZoom
  const z = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--desk-zoom'),
  )
  return z > 0 ? z : 1
}

function tipHeight(zoom) {
  return tipEl.value?.getBoundingClientRect().height || 200 * zoom
}

function choosePlacement(top, height, tipH) {
  if (top + height + GAP + tipH + EDGE <= window.innerHeight) return 'below'
  if (top - GAP - tipH >= EDGE) return 'above'
  return 'over'
}

// Where everything belongs for the target's position on screen this instant.
function layout(el) {
  const r = el.getBoundingClientRect()
  const zoom = zoomOf(el)
  const vw = document.documentElement.clientWidth
  const tipW = Math.min(340 * zoom, vw - EDGE * 2)
  const tipH = tipHeight(zoom)
  const tipY = placement.value === 'above' ? r.top - GAP - tipH : r.bottom + GAP
  const tipX = r.left + r.width / 2 - tipW / 2
  return {
    x: r.left,
    y: r.top,
    w: r.width,
    h: r.height,
    tipX: Math.max(EDGE, Math.min(tipX, vw - tipW - EDGE)),
    tipY: Math.max(EDGE, Math.min(tipY, window.innerHeight - tipH - EDGE)),
    tipW,
    zoom,
  }
}

// Already on screen inside a sticky/fixed bar: scrolling wouldn't move it.
function isPinned(el, r) {
  if (r.top < 0 || r.bottom > window.innerHeight) return false
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (['fixed', 'sticky'].includes(getComputedStyle(n).position)) return true
  }
  return false
}

// The scroll position that shows the target and its tip together.
// The highlight is drawn `pad` px outside the target, so the target has to
// clear the navbar by that much too - otherwise its ring sits across the
// navbar's bottom line.
function scrollGoal(el, r, tipH, zoom) {
  const nav = NAV * zoom + padOf(currentStep.value) + NAV_GAP * zoom
  const from = window.scrollY
  if (isPinned(el, r)) return from
  const needed = r.height + GAP + tipH
  const room = window.innerHeight - nav - EDGE
  if (r.top >= nav && r.top + needed <= window.innerHeight - EDGE) return from
  const top = nav + Math.max(0, (room - needed) / 2)
  const max = document.documentElement.scrollHeight - window.innerHeight
  return Math.max(0, Math.min(from + r.top - top, max))
}

let frame = 0
let move = null

// Page scroll, highlight and tip are all driven from this one loop, so they
// stay locked together, and the highlight keeps hugging its target if the
// page moves or resizes underneath it.
function tick(now) {
  if (!visible.value) return
  frame = requestAnimationFrame(tick)
  const el = targetOf(currentStep.value)
  if (!el) return

  let ease = 1
  if (move) {
    const t = Math.min(1, Math.max(0, (now - move.start) / move.ms))
    ease = 1 - (1 - t) ** 3
    if (move.scrollTo !== move.scrollFrom) {
      window.scrollTo({
        top: move.scrollFrom + (move.scrollTo - move.scrollFrom) * ease,
        behavior: 'instant',
      })
    }
  }

  const goal = layout(el)
  if (move) {
    for (const key of ['x', 'y', 'w', 'h', 'tipX', 'tipY', 'tipW']) {
      goal[key] = move.from[key] + (goal[key] - move.from[key]) * ease
    }
    if (ease === 1) move = null
  } else {
    refreshAvailable()
    // The page shifted (late content, a resize): glide to the side that fits.
    const side = choosePlacement(goal.y, goal.h, tipHeight(goal.zoom))
    if (side !== placement.value) {
      startMove(box.value, window.scrollY)
      placement.value = side
      return
    }
  }
  if (Object.keys(goal).some((k) => goal[k] !== box.value[k])) box.value = goal
}

function startMove(from, scrollTo) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  move = {
    from: { ...from },
    scrollFrom: window.scrollY,
    scrollTo,
    start: performance.now(),
    ms: reduced ? 1 : MOVE_MS,
  }
}

async function showStep(i, opening = false) {
  index.value = i
  refreshAvailable()
  // Let the new text render first, so the tip is measured at its real height.
  await nextTick()
  const el = targetOf(currentStep.value)
  if (!el || !visible.value) return
  const r = el.getBoundingClientRect()
  const zoom = zoomOf(el)
  const tipH = tipHeight(zoom)
  const scrollTo = scrollGoal(el, r, tipH, zoom)
  placement.value = choosePlacement(
    r.top - (scrollTo - window.scrollY),
    r.height,
    tipH,
  )
  // Opening: start on the target rather than flying in from the corner.
  if (opening) box.value = layout(el)
  startMove(box.value, scrollTo)
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(tick)
}

// Steps whose target isn't on the page are skipped, so one tour definition
// can cover role/view variants.
function nextAvailable(from, direction) {
  for (let i = from; i >= 0 && i < props.steps.length; i += direction) {
    if (targetOf(props.steps[i])) return i
  }
  return null
}

function start() {
  const i = nextAvailable(0, 1)
  if (i === null) return
  visible.value = true
  showStep(i, true)
}

function next() {
  const i = nextAvailable(index.value + 1, 1)
  if (i === null) finish()
  else showStep(i)
}

function back() {
  const i = nextAvailable(index.value - 1, -1)
  if (i !== null) showStep(i)
}

function skip() {
  visible.value = false
  markSeen()
  emit('skipped')
}

function finish() {
  visible.value = false
  markSeen()
  emit('done')
}

function markSeen() {
  if (!props.storageKey) return
  try {
    localStorage.setItem(props.storageKey, String(Date.now()))
  } catch {
    /* ignore */
  }
}

function hasSeen() {
  if (!props.storageKey) return false
  try {
    return !!localStorage.getItem(props.storageKey)
  } catch {
    return false
  }
}

// Ctrl+wheel and two-finger pinch still zoom the page.
function onWheel(e) {
  if (!e.ctrlKey) e.preventDefault()
}
function onTouchMove(e) {
  if (e.touches.length < 2 && e.cancelable) e.preventDefault()
}

const SCROLL_KEYS = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']
function onKey(e) {
  if (!visible.value) return
  if (e.key === 'Escape') skip()
  else if (SCROLL_KEYS.includes(e.key)) e.preventDefault()
  // Space still presses the tour's own buttons.
  else if (e.key === ' ' && !tipEl.value?.contains(e.target)) e.preventDefault()
}

watch(visible, (on) => {
  if (!on) cancelAnimationFrame(frame)
})

let autoStartTimer
onMounted(() => {
  window.addEventListener('keydown', onKey)
  if (props.autoStart && !hasSeen()) {
    const stop = watch(
      () => props.ready,
      (ready) => {
        clearTimeout(autoStartTimer)
        if (!ready) return
        // Give target nodes a moment to render.
        autoStartTimer = setTimeout(() => {
          stop()
          if (!visible.value && !hasSeen()) start()
        }, 350)
      },
      { immediate: true },
    )
  }
})
onBeforeUnmount(() => {
  clearTimeout(autoStartTimer)
  cancelAnimationFrame(frame)
  window.removeEventListener('keydown', onKey)
})

defineExpose({ start, finish, skip, hasSeen })
</script>

<style scoped>
.tour-root {
  position: fixed;
  inset: 0;
  z-index: 9997;
  touch-action: pinch-zoom;
}

/* The 9999px shadow softly dims everything outside the target; the thin ring
   frames it. Deliberately calm: no glow, no pulse. */
.tour-spotlight {
  position: fixed;
  border-radius: 14px;
  pointer-events: none;
  box-shadow:
    0 0 0 2px #fff,
    0 0 0 9999px rgba(35, 29, 69, 0.32);
}

.tour-tip {
  position: fixed;
  background: #fff;
  border-radius: 16px;
  padding: 16px 18px 14px;
  box-shadow: 0 12px 32px rgba(35, 29, 69, 0.18);
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.tour-arrow {
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 14px;
  height: 14px;
  background: #fff;
  border-radius: 3px;
}
.tour-arrow.above {
  top: auto;
  bottom: -8px;
}

.tour-content {
  flex: 1;
  min-width: 0;
}
.tour-step-num {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.step-text {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #94a3b8;
}
.step-dots {
  display: inline-flex;
  gap: 4px;
}
.step-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #e2e8f0;
}
.step-dot.active {
  background: #00a19a;
  width: 14px;
  border-radius: 999px;
}
.tour-title {
  font-size: 15px;
  font-weight: 800;
  color: #231d45;
  letter-spacing: -0.01em;
  margin-bottom: 4px;
}
.tour-body {
  font-size: 12.5px;
  color: #4a5568;
  line-height: 1.5;
  margin-bottom: 12px;
}
.tour-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tour-skip {
  background: transparent;
  border: none;
  font-size: 12px;
  font-weight: 700;
  color: #94a3b8;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 8px;
}
.tour-skip:hover {
  background: #f1f5f9;
  color: #4a5568;
}
.tour-back {
  background: transparent;
  border: none;
  font-size: 12px;
  font-weight: 700;
  color: #4a5568;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 8px;
}
.tour-back:hover {
  background: #f1f5f9;
}
.tour-next {
  background: #00a19a;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 8px 14px;
  font-size: 12.5px;
  font-weight: 800;
  cursor: pointer;
  margin-left: auto;
  box-shadow: 0 4px 12px rgba(0, 161, 154, 0.28);
  transition: transform 0.12s, box-shadow 0.15s;
}
.tour-next:hover {
  background: #00857f;
  transform: translateY(-1px);
}

.tour-fade-enter-active,
.tour-fade-leave-active {
  transition: opacity 0.2s ease;
}
.tour-fade-enter-from,
.tour-fade-leave-to {
  opacity: 0;
}

</style>
