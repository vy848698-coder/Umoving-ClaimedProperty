<template>
  <div class="fd-root">
    <LandingNav />

    <!-- Words and section order from the client's Founding Homeowners page
         (2026-12-08 sample, #standalone-founders), laid out in the home
         page's style. The footer is AppFooter, mounted in app.vue (landing
         columns here). -->
    <main class="fd-main">
      <FoundingHero />
      <FoundingOffer />
      <FoundingPromise />
      <FoundingChapter />
      <FoundingToday />
      <FoundingClosing />
    </main>
  </div>
</template>

<script setup lang="ts">
import FoundingChapter from '~/components/landing/founding/FoundingChapter.vue'
import FoundingClosing from '~/components/landing/founding/FoundingClosing.vue'
import FoundingHero from '~/components/landing/founding/FoundingHero.vue'
import FoundingOffer from '~/components/landing/founding/FoundingOffer.vue'
import FoundingPromise from '~/components/landing/founding/FoundingPromise.vue'
import FoundingToday from '~/components/landing/founding/FoundingToday.vue'
import LandingNav from '~/components/landing/LandingNav.vue'

definePageMeta({
  title: 'Founding Homeowners',
})

useHead({
  meta: [
    {
      name: 'description',
      content:
        'Project One Million: claim your Property Passport for £19.99 and take your place among the first million Founding Homeowners.',
    },
  ],
})
</script>

<style scoped>
/* Same shell as the home page (pages/founding-homeowners.vue). */
.fd-root {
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

.fd-main {
  flex: 1;
}
</style>

<!-- The site pages' shared section styles (.wn-inner, .wn-title, ...). -->
<style src="~/assets/css/site-page.css"></style>

<style>
/* This page's sections, one rhythm: the hero, then 88px under each section
   (56px on phones). */
.fd-section {
  padding-top: 0 !important;
  padding-bottom: 88px !important;
}

/* The flat teal button of the site pages. */
.fd-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 24px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #fff;
  text-decoration: none;
  background: #00a19a;
  border-radius: 12px;
  transition: background 0.18s;
}
.fd-btn:hover {
  background: #00857f;
}
.fd-btn span {
  display: inline-block;
  transition: transform 0.18s;
}
.fd-btn:hover span {
  transform: translateX(3px);
}

/* White card with the home page's solid edge. */
.fd-card {
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
}

@media (max-width: 640px) {
  .fd-section {
    padding-bottom: 56px !important;
  }
  .fd-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
  .fd-card {
    border-radius: 18px;
  }
}
</style>
