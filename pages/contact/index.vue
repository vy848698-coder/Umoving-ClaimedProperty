<template>
  <div class="ct-root">
    <LandingNav />

    <!-- Words from the client's Contact section (2026-12-08 sample,
         #contact), laid out in the home page's style. The footer is
         AppFooter, mounted in app.vue (landing columns here). -->
    <main class="ct-main">
      <ContactHero />
      <ContactMessage />
    </main>
  </div>
</template>

<script setup lang="ts">
import ContactHero from '~/components/landing/contact/ContactHero.vue'
import ContactMessage from '~/components/landing/contact/ContactMessage.vue'
import LandingNav from '~/components/landing/LandingNav.vue'

definePageMeta({
  title: 'Contact',
})

useHead({
  meta: [
    {
      name: 'description',
      content:
        "Questions about Umovingu, help with your Property Passport or want to be part of what's next? We'd love to hear from you.",
    },
  ],
})
</script>

<style scoped>
/* Same shell as the home page (pages/founding-homeowners.vue). */
.ct-root {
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

.ct-main {
  flex: 1;
}
</style>

<!-- The site pages' shared section styles (.wn-inner, .wn-title, ...). -->
<style src="~/assets/css/site-page.css"></style>
