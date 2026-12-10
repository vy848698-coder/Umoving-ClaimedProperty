<template>
  <div class="hm-root">
    <LandingNav />

    <!-- Words and section order from the client's Homeowners page (2026-12-08
         sample, #homeowners under "Who it's for"), laid out in the home
         page's style. The footer is AppFooter, mounted in app.vue (landing
         columns here). -->
    <main class="hm-main">
      <HomeownersHero />
      <HomeownersRecord />
      <HomeownersOpportunity />
    </main>
  </div>
</template>

<script setup lang="ts">
import HomeownersHero from '~/components/landing/homeowners/HomeownersHero.vue'
import HomeownersOpportunity from '~/components/landing/homeowners/HomeownersOpportunity.vue'
import HomeownersRecord from '~/components/landing/homeowners/HomeownersRecord.vue'
import LandingNav from '~/components/landing/LandingNav.vue'

definePageMeta({
  title: 'For Homeowners',
})

useHead({
  meta: [
    {
      name: 'description',
      content:
        'You own your home. Own its story. Give its important information a permanent place, whether or not you ever plan to move.',
    },
  ],
})
</script>

<style scoped>
/* Same shell as the home page (pages/founding-homeowners.vue). */
.hm-root {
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

.hm-main {
  flex: 1;
}
</style>

<!-- The site pages' shared section styles (.wn-inner, .wn-title, ...). -->
<style src="~/assets/css/site-page.css"></style>

<style>
/* This page's sections, one rhythm: the hero, then 88px under each section
   (56px on phones) - as on the Founding Homeowners page. */
.hm-section {
  padding-top: 0 !important;
  padding-bottom: 88px !important;
}

/* The flat teal button of the site pages. */
.hm-btn {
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
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.hm-btn:hover {
  background: #006f6a;
}
.hm-btn span {
  display: inline-block;
  transition: transform 0.18s;
}
.hm-btn:hover span {
  transform: translateX(3px);
}

/* Small print under a call to action. */
.hm-micro {
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.55;
  color: #6b6684;
}

@media (max-width: 640px) {
  .hm-section {
    padding-bottom: 56px !important;
  }
  .hm-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
}
</style>
