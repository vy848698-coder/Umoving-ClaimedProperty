<template>
  <section class="wr" aria-labelledby="wr-title">
    <div class="wn-inner wn-ruled">
      <div class="wr-head">
        <div>
          <p class="wn-eyebrow">The direction of travel · Government reform</p>
          <h2 id="wr-title" class="wn-title">
            The future of property is changing. We’re already building it.
          </h2>
        </div>
        <p class="wn-text">
          We’re collaborating with industry and government on a more connected, transparent property
          market. The government’s reform roadmap sets out plans for earlier access to trusted
          digital property records, including proposed legislation for their use when homes change
          hands. Our ambition goes further: a permanent Property Passport for every home.
        </p>
      </div>

      <!-- The roadmap as a road: three stops on one line. -->
      <ol class="wr-road">
        <li v-for="(phase, i) in phases" :key="phase.title" :class="{ 'is-next': i === 2 }">
          <span class="wr-stop" aria-hidden="true" />
          <span class="wr-step">{{ phase.step }}</span>
          <h3>{{ phase.title }}</h3>
          <p class="wn-text">{{ phase.text }}</p>
        </li>
      </ol>

      <a
        class="wn-link wr-link"
        href="https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap"
        target="_blank"
        rel="noopener"
      >
        Read the government roadmap <span aria-hidden="true">↗</span>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
const phases = [
  { step: 'Phase 1', title: 'Prepare', text: 'Voluntary upfront information and improved data access.' },
  { step: 'Phase 2', title: 'Adopt', text: 'Support wider use of trusted digital property records.' },
  { step: 'Future', title: 'Standardise', text: 'Proposed legislation, subject to parliamentary time.' },
]
</script>

<style scoped>
.wr-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  gap: 64px;
}
.wr-head .wn-title {
  max-width: 600px;
}
.wr-head .wn-text {
  max-width: 600px;
}

.wr-road {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}
/* The line the three stops sit on: solid to now, fading into the future. */
.wr-road::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #00a19a 0%, #00a19a 62%, #cfe3dd 100%);
}
.wr-road li {
  position: relative;
  padding-top: 38px;
}
.wr-stop {
  position: absolute;
  top: 0;
  left: 0;
  width: 18px;
  height: 18px;
  background: #00a19a;
  border: 4px solid #f3f2ef;
  border-radius: 6px;
  box-shadow: 0 0 0 1px #00a19a;
}
.is-next .wr-stop {
  background: #f3f2ef;
  box-shadow: 0 0 0 2px #9fcfc6;
}
.wr-step {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.is-next .wr-step {
  color: #8a86a0;
}
.wr-road h3 {
  margin: 8px 0 6px;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.wr-road .wn-text {
  max-width: 340px;
  font-size: 15px;
}

.wr-link {
  margin-top: 36px;
}

@media (max-width: 1000px) {
  .wr-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .wr-head .wn-text {
    max-width: 680px;
  }
}

/* Phones: the road runs down the left edge. */
@media (max-width: 700px) {
  .wr-road {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    margin-top: 36px;
  }
  .wr-road::before {
    top: 0;
    bottom: 0;
    left: 8px;
    right: auto;
    width: 2px;
    height: auto;
    background: linear-gradient(180deg, #00a19a 0%, #00a19a 62%, #cfe3dd 100%);
  }
  .wr-road li {
    padding: 0 0 0 38px;
  }
  .wr-road h3 {
    font-size: 21px;
  }
  .wr-link {
    margin-top: 30px;
    font-size: 14.5px;
  }
}
</style>
