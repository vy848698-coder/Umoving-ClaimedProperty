<template>
  <!-- A home's paperwork, scattered, then falling into place around the
       Passport - the page's "chaos to clarity" story told small, on a loop. -->
  <div class="hv" role="img" aria-label="Scattered home documents falling into place around one Property Passport.">
    <div class="hv-head" aria-hidden="true">
      <span class="hv-chip hv-chip--chaos">
        <i />Today: scattered everywhere
      </span>
      <span class="hv-chip hv-chip--order">
        <svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>With a Passport: all in one place
      </span>
    </div>

    <div class="hv-stage" aria-hidden="true">
      <svg class="hv-wires" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path v-for="(d, i) in WIRES" :key="i" :d="d" />
      </svg>

      <div class="hv-passport">
        <img src="/landing/clarity-passport.webp" alt="" width="154" height="168" />
        <b>Property Passport</b>
      </div>

      <div
        v-for="(doc, i) in DOCS"
        :key="doc.title"
        class="hv-doc"
        :style="{
          '--sx': doc.from[0] + '%',
          '--sy': doc.from[1] + '%',
          '--sr': doc.from[2] + 'deg',
          '--ox': doc.to[0] + '%',
          '--oy': doc.to[1] + '%',
          '--d': i * 0.18 + 's',
        }"
      >
        <span class="hv-icon"><svg viewBox="0 0 24 24"><path :d="doc.icon" /></svg></span>
        <span class="hv-body">
          <small>{{ doc.kind }}</small>
          <b>{{ doc.title }}</b>
          <span class="hv-status">
            <em class="hv-lost">{{ doc.lost }}</em>
            <em class="hv-saved">
              <svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>Saved
            </em>
          </span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// from: scattered (x %, y %, tilt); to: its place beside the Passport.
const DOCS = [
  {
    kind: 'Invoice',
    title: 'New roof, 2019',
    lost: 'In a drawer somewhere',
    from: [24, 16, -9],
    to: [20, 18],
    icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',
  },
  {
    kind: 'Certificate',
    title: 'Gas safety',
    lost: 'Lost in old emails',
    from: [70, 44, 8],
    to: [20, 50],
    icon: 'M5 4h14v12H5zM9 20l3-2 3 2v-4H9zM9 8h6M9 11h4',
  },
  {
    kind: 'Report',
    title: 'Damp survey',
    lost: 'Previous owner had it',
    from: [30, 80, 6],
    to: [20, 82],
    icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4',
  },
  {
    kind: 'Guarantee',
    title: 'New windows',
    lost: 'Still valid?',
    from: [74, 14, 7],
    to: [80, 18],
    icon: 'M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6zM9 12l2 2 4-4',
  },
  {
    kind: 'Plans',
    title: 'Rear extension',
    lost: 'Approved or not?',
    from: [28, 46, -5],
    to: [80, 50],
    icon: 'M4 4h16v16H4zM4 12h8V4M12 16h8',
  },
  {
    kind: 'Email',
    title: 'Boiler service',
    lost: 'Which inbox?',
    from: [72, 80, -7],
    to: [80, 82],
    icon: 'M3 6h18v12H3zM3 7l9 6 9-6',
  },
]

// From each card's inner edge to the Passport.
const WIRES = [
  'M36 18 C44 18 42 46 50 46',
  'M36 50 C42 50 44 46 50 46',
  'M36 82 C44 82 42 46 50 46',
  'M64 18 C56 18 58 46 50 46',
  'M64 50 C58 50 56 46 50 46',
  'M64 82 C56 82 58 46 50 46',
]
</script>

<style scoped>
/* One loop, 13s: scattered 0-40%, tidy up 40-52%, hold to 90%, fade out. */
.hv {
  --loop: 13s;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 470px;
  overflow: hidden;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.09);
}

/* ── Status chip ── */
.hv-head {
  position: relative;
  height: 58px;
  border-bottom: 1px solid #edf1ef;
}
.hv-chip {
  position: absolute;
  top: 50%;
  left: 22px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  font-size: 12.5px;
  font-weight: 800;
  white-space: nowrap;
  border-radius: 8px;
  transform: translateY(-50%);
}
.hv-chip--chaos {
  color: #913e35;
  background: #fbe9e4;
  animation: hv-chaos-only var(--loop) linear infinite;
}
.hv-chip--chaos i {
  width: 7px;
  height: 7px;
  background: #c4574a;
  border-radius: 2px;
  animation: hv-blink 0.9s steps(2, start) infinite;
}
.hv-chip--order {
  color: #006f6a;
  background: #e3f3ef;
  animation: hv-order-only var(--loop) linear infinite;
}
.hv-chip--order svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ── Stage ── */
.hv-stage {
  position: relative;
  flex: 1;
}

.hv-wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.hv-wires path {
  fill: none;
  stroke: #00a19a;
  stroke-width: 2;
  stroke-linecap: round;
  opacity: 0;
  vector-effect: non-scaling-stroke;
  animation: hv-wire var(--loop) ease-in-out infinite;
}

.hv-passport {
  position: absolute;
  top: 46%;
  left: 50%;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 8px;
  width: 140px;
  text-align: center;
  transform: translate(-50%, -50%);
  animation: hv-passport var(--loop) cubic-bezier(0.2, 0.7, 0.2, 1) infinite;
}
.hv-passport img {
  width: 108px;
  height: auto;
  filter: drop-shadow(0 16px 20px rgba(0, 100, 95, 0.22));
}
.hv-passport b {
  /* Sits over the wires, so it gets the card's white behind it. */
  padding: 2px 8px;
  background: #fff;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #231d45;
}

/* ── Documents ── */
.hv-doc {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 172px;
  padding: 10px 12px;
  background: #fff;
  border: 1px solid #ecd6d1;
  border-radius: 12px;
  box-shadow:
    0 3px 0 #ecd6d1,
    0 12px 22px rgba(100, 46, 48, 0.12);
  animation:
    hv-move var(--loop) cubic-bezier(0.6, 0, 0.25, 1) infinite,
    hv-tidy var(--loop) linear infinite;
  animation-delay: var(--d), var(--d);
}
.hv-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 32px;
  height: 32px;
  background: #e5f4ef;
  border-radius: 9px;
}
.hv-icon svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: #00857f;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.hv-body {
  min-width: 0;
}
.hv-body small {
  display: block;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #00857f;
}
.hv-body b {
  display: block;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.25;
  color: #231d45;
}
.hv-status {
  position: relative;
  display: block;
  height: 16px;
  margin-top: 3px;
}
.hv-status em {
  position: absolute;
  left: 0;
  top: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  font-style: normal;
  font-weight: 700;
  white-space: nowrap;
}
.hv-lost {
  color: #b14f45;
  animation: hv-chaos-only var(--loop) linear infinite;
  animation-delay: var(--d);
}
.hv-saved {
  color: #00857f;
  animation: hv-order-only var(--loop) linear infinite;
  animation-delay: var(--d);
}
.hv-saved svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 3.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ── Timeline ── */
@keyframes hv-move {
  0% {
    opacity: 0;
    left: var(--sx);
    top: var(--sy);
    transform: translate(-50%, -50%) rotate(var(--sr)) scale(0.9);
  }
  5%,
  38% {
    opacity: 1;
    left: var(--sx);
    top: var(--sy);
    transform: translate(-50%, -50%) rotate(var(--sr)) scale(1);
  }
  52%,
  88% {
    opacity: 1;
    left: var(--ox);
    top: var(--oy);
    transform: translate(-50%, -50%) rotate(0deg) scale(1);
  }
  96%,
  100% {
    opacity: 0;
    left: var(--ox);
    top: var(--oy);
    transform: translate(-50%, -50%) rotate(0deg) scale(0.96);
  }
}
/* Warm, untidy card while scattered; the home page's teal-edged card once placed. */
@keyframes hv-tidy {
  0%,
  42% {
    border-color: #ecd6d1;
    box-shadow:
      0 3px 0 #ecd6d1,
      0 12px 22px rgba(100, 46, 48, 0.12);
  }
  50%,
  100% {
    border-color: #d8e9e4;
    box-shadow:
      0 3px 0 #d3e4de,
      0 10px 18px rgba(20, 58, 60, 0.08);
  }
}
@keyframes hv-passport {
  0%,
  38% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.7);
  }
  48%,
  90% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  97%,
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.96);
  }
}
@keyframes hv-wire {
  0%,
  50% {
    opacity: 0;
  }
  58%,
  90% {
    opacity: 0.5;
  }
  97%,
  100% {
    opacity: 0;
  }
}
@keyframes hv-chaos-only {
  0%,
  42% {
    opacity: 1;
  }
  46%,
  100% {
    opacity: 0;
  }
}
@keyframes hv-order-only {
  0%,
  46% {
    opacity: 0;
  }
  50%,
  92% {
    opacity: 1;
  }
  98%,
  100% {
    opacity: 0;
  }
}
@keyframes hv-blink {
  to {
    visibility: hidden;
  }
}

/* ── Smaller screens ── */
@media (max-width: 1180px) {
  .hv {
    max-width: 600px;
    width: 100%;
    margin: 0 auto;
  }
}
@media (max-width: 640px) {
  .hv {
    height: 400px;
    border-radius: 18px;
  }
  .hv-head {
    height: 50px;
  }
  .hv-chip {
    left: 14px;
    font-size: 11.5px;
  }
  .hv-doc {
    gap: 7px;
    width: 128px;
    padding: 7px 8px;
  }
  .hv-icon {
    display: none;
  }
  .hv-body b {
    font-size: 11.5px;
  }
  .hv-body small {
    font-size: 8.5px;
  }
  .hv-status em {
    font-size: 9.5px;
  }
  .hv-passport {
    width: 90px;
  }
  .hv-passport img {
    width: 66px;
  }
  .hv-passport b {
    font-size: 11px;
  }
  /* The cards reach the Passport on a phone; no room for wires. */
  .hv-wires {
    display: none;
  }
}

/* Reduced motion: the tidy, finished picture, still. */
@media (prefers-reduced-motion: reduce) {
  .hv *,
  .hv-chip {
    animation: none !important;
  }
  .hv-doc {
    left: var(--ox);
    top: var(--oy);
    transform: translate(-50%, -50%);
    border-color: #d8e9e4;
  }
  .hv-lost,
  .hv-chip--chaos {
    opacity: 0;
  }
  .hv-wires path {
    opacity: 0.5;
  }
}
</style>
