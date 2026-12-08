<template>
  <!-- The client's two navy panels, one after the other with the same gap
       between them as around them (on the client's page the first one sat
       against the animation controls and the second floated much lower). -->
  <section class="wf" aria-label="The future of property">
    <div class="wn-inner wf-inner">
      <article class="wf-card" aria-labelledby="wf-imagine">
        <p class="wn-eyebrow">Imagine the future</p>
        <h2 id="wf-imagine" class="wn-title">What if selling your home started with a single click?</h2>
        <p class="wf-text">
          Your identity verified. Your ownership confirmed. Your home’s information already
          prepared. When you’re ready to move, your home is too. That’s the future we’re building
          towards.
        </p>
      </article>

      <article class="wf-card" aria-labelledby="wf-reform">
        <p class="wn-eyebrow">The direction of travel · Government reform</p>
        <h2 id="wf-reform" class="wn-title">
          The future of property is changing. We’re already building it.
        </h2>
        <p class="wf-text">
          We’re collaborating with industry and government on a more connected, transparent property
          market. The government’s reform roadmap sets out plans for earlier access to trusted
          digital property records, including proposed legislation for their use when homes change
          hands. Our ambition goes further: a permanent Property Passport for every home.
        </p>

        <ol class="wf-phases">
          <li v-for="phase in phases" :key="phase.title">
            <span>{{ phase.step }}</span>
            <h3>{{ phase.title }}</h3>
            <p>{{ phase.text }}</p>
          </li>
        </ol>

        <a
          class="wn-link wf-link"
          href="https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap"
          target="_blank"
          rel="noopener"
        >
          Read the government roadmap <span aria-hidden="true">↗</span>
        </a>
      </article>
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
/* Follows the animation with no rule: the panels mark the change themselves. */
.wf-inner {
  display: grid;
  gap: 24px;
  padding-top: 0;
}

.wf-card {
  padding: 48px 52px;
  color: #fff;
  background: #231d45;
  border-radius: 24px;
}
.wf-card .wn-eyebrow {
  color: #9ddbd8;
}
.wf-card .wn-title {
  max-width: 980px;
  color: #fff;
}
.wf-text {
  max-width: 820px;
  margin-top: 16px !important;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.65;
  color: #d6d3e6;
}

.wf-phases {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}
.wf-phases li {
  padding: 24px 26px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 18px;
}
.wf-phases span {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #edcd83;
}
.wf-phases h3 {
  margin: 12px 0 8px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
}
.wf-phases p {
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  color: #d6d3e6;
}

.wf-link {
  margin-top: 28px;
  color: #9ddbd8;
}
.wf-link:hover {
  color: #fff;
}
.wf-card a:focus-visible {
  outline-color: #9ddbd8;
}

@media (max-width: 900px) {
  .wf-card {
    padding: 40px 36px;
  }
  .wf-phases {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 26px;
  }
}
@media (max-width: 640px) {
  .wf-inner {
    gap: 16px;
    padding-top: 0;
  }
  .wf-card {
    padding: 30px 22px;
    border-radius: 20px;
  }
  .wf-text {
    font-size: 15px;
  }
  .wf-phases li {
    padding: 20px;
  }
  .wf-phases h3 {
    font-size: 20px;
  }
}
</style>
