<template>
  <div class="wn-root">
    <LandingNav />

    <!-- Content from the client's Why Now page (2026-12-08), in the home
         page's fonts, colours and widths, with one spacing rhythm throughout.
         The footer is AppFooter, mounted in app.vue (landing columns here). -->
    <main class="wn-main">
      <WhyHero />
      <WhyProblem />
      <WhyDetails />
      <WhyClarity />
      <WhyFuture />
      <WhyReform />
      <WhyClosing />
    </main>
  </div>
</template>

<script setup lang="ts">
import LandingNav from '~/components/landing/LandingNav.vue'
import WhyClarity from '~/components/landing/why/WhyClarity.vue'
import WhyClosing from '~/components/landing/why/WhyClosing.vue'
import WhyDetails from '~/components/landing/why/WhyDetails.vue'
import WhyFuture from '~/components/landing/why/WhyFuture.vue'
import WhyHero from '~/components/landing/why/WhyHero.vue'
import WhyProblem from '~/components/landing/why/WhyProblem.vue'
import WhyReform from '~/components/landing/why/WhyReform.vue'

definePageMeta({
  title: 'Why now',
})

useHead({
  meta: [
    {
      name: 'description',
      content:
        'Our homes have been missing something fundamental: a permanent record. Why the Property Passport matters now.',
    },
  ],
})
</script>

<style scoped>
/* Same shell as the home page (pages/founding-homeowners.vue). */
.wn-root {
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
  color: #231d45;
  background: #f3f2ef;
  font-family:
    'Plus Jakarta Sans',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Inter,
    system-ui,
    sans-serif;
  -webkit-font-smoothing: antialiased;
}

.wn-main {
  flex: 1;
}
</style>

<style>
/* ── Shared by the Why Now sections (components/landing/why) ───────────
   One width, one heading scale and one vertical rhythm for every section,
   matching the home page: 1320px wide, 72px between sections (48px on
   phones), a hairline between neighbouring sections. */
.wn-inner {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0;
}
.wn-ruled {
  border-top: 1px solid #dfe5e2;
}
.wn-inner p,
.wn-inner h1,
.wn-inner h2,
.wn-inner h3 {
  margin: 0;
}

.wn-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.wn-title {
  margin-top: 12px !important;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
  color: #231d45;
}
.wn-text {
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
}

/* Underlined teal text link, as in the client's pages. */
.wn-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 700;
  color: #00857f;
  text-decoration: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 5px;
  border-radius: 4px;
  transition: color 0.18s;
}
.wn-link:hover {
  color: #006f6a;
}

.wn-inner a:focus-visible,
.wn-inner button:focus-visible,
.wn-inner summary:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}

/* Big screens - the laptop page, scaled by width (like the home page). */
@media (min-width: 1367px) {
  .wn-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 640px) {
  .wn-inner {
    width: calc(100% - 32px);
    padding: 48px 0;
  }
  .wn-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .wn-title {
    font-size: clamp(28px, 8.4vw, 40px);
  }
  .wn-text {
    font-size: 15px;
  }
}
</style>
