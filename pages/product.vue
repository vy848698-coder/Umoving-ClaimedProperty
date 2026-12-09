<template>
  <div class="pp-root">
    <LandingNav />

    <!-- Words and section order from the client's Product page (2026-12-08),
         laid out in the home page's style (fonts, colours, cards, 1320px
         width, one spacing rhythm). The footer is AppFooter, mounted in
         app.vue (landing columns here). -->
    <main class="pp-main">
      <ProductHero />
      <ProductInside />
      <ProductBento />
      <ProductNext />
      <ProductValue />
      <ProductFamily />
      <LandingJourney panel />
      <ProductClosing />
    </main>
  </div>
</template>

<script setup lang="ts">
import LandingJourney from '~/components/landing/LandingJourney.vue'
import LandingNav from '~/components/landing/LandingNav.vue'
import ProductBento from '~/components/landing/product/ProductBento.vue'
import ProductClosing from '~/components/landing/product/ProductClosing.vue'
import ProductFamily from '~/components/landing/product/ProductFamily.vue'
import ProductHero from '~/components/landing/product/ProductHero.vue'
import ProductInside from '~/components/landing/product/ProductInside.vue'
import ProductNext from '~/components/landing/product/ProductNext.vue'
import ProductValue from '~/components/landing/product/ProductValue.vue'

definePageMeta({
  title: 'The Property Passport',
})

useHead({
  meta: [
    {
      name: 'description',
      content:
        'Every document. Every improvement. Every investment. One permanent record that grows with your home and stays with it, whoever owns it.',
    },
  ],
})
</script>

<style scoped>
/* Same shell as the home page (pages/founding-homeowners.vue). */
.pp-root {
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

.pp-main {
  flex: 1;
}
</style>

<!-- The site pages' shared section styles (.wn-inner, .wn-title, ...). -->
<style src="~/assets/css/site-page.css"></style>
