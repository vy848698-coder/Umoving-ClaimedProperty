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

<!-- The site pages' shared section styles (.wn-inner, .wn-title, ...). -->
<style src="~/assets/css/site-page.css"></style>
