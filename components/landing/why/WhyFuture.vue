<template>
  <!-- Imagine the future: one navy panel, the promise beside what "a single
       click" would mean. The reform roadmap follows on the page background
       (WhyReform.vue), so two identical panels never stack. -->
  <section class="wf" aria-labelledby="wf-title">
    <div class="wn-inner wf-inner">
      <div class="wf-panel">
        <div class="wf-copy">
          <p class="wn-eyebrow">Imagine the future</p>
          <h2 id="wf-title" class="wn-title">What if selling your home started with a single click?</h2>
          <p class="wf-text">
            When you’re ready to move, your home is too. That’s the future we’re building towards.
          </p>
        </div>

        <!-- The three things already done before the click. -->
        <div class="wf-ready" aria-label="Already prepared">
          <ul>
            <li v-for="step in steps" :key="step">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              {{ step }}
            </li>
          </ul>
          <p class="wf-click" aria-hidden="true">
            <span>Ready to sell</span>
            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  'Your identity verified.',
  'Your ownership confirmed.',
  'Your home’s information already prepared.',
]
</script>

<style scoped>
.wf-inner {
  padding-top: 0;
}

.wf-panel {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  gap: 56px;
  padding: 52px 56px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
}
.wf-panel .wn-eyebrow {
  color: #9ddbd8;
}
.wf-panel .wn-title {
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

/* A small light card on the navy: three ticks, then the one click. */
.wf-ready {
  padding: 26px 28px;
  color: #231d45;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 6px 0 #0f0b26;
}
.wf-ready ul {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.wf-ready li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.35;
}
.wf-ready li svg {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  padding: 4px;
  fill: none;
  stroke: #00857f;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  background: #e3f3ef;
  border-radius: 7px;
}
.wf-click {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 50px;
  margin-top: 22px !important;
  padding: 0 18px;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  background: #00857f;
  border-radius: 12px;
}
.wf-click svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (max-width: 1000px) {
  .wf-panel {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    padding: 44px 40px;
  }
  .wf-ready {
    max-width: 520px;
  }
}
@media (max-width: 640px) {
  .wf-inner {
    padding-top: 0;
  }
  .wf-panel {
    gap: 26px;
    padding: 32px 22px;
    border-radius: 20px;
  }
  .wf-text {
    font-size: 15px;
  }
  .wf-ready {
    padding: 20px;
  }
  .wf-ready li {
    font-size: 14.5px;
  }
}
</style>
