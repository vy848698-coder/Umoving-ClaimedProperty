<template>
  <div class="os-root">
    <LandingNav />

    <!-- Words and section order from the client's Our Story section
         (2026-12-08 sample), laid out in the home page's style. The footer is
         AppFooter, mounted in app.vue (landing columns here). -->
    <main class="os-main">
      <StoryHero />
      <StoryLetter />
      <StoryShift />
      <StoryBeliefs />
      <StoryMission />
    </main>
  </div>
</template>

<script setup lang="ts">
import LandingNav from '~/components/landing/LandingNav.vue'
import StoryBeliefs from '~/components/landing/story/StoryBeliefs.vue'
import StoryHero from '~/components/landing/story/StoryHero.vue'
import StoryLetter from '~/components/landing/story/StoryLetter.vue'
import StoryMission from '~/components/landing/story/StoryMission.vue'
import StoryShift from '~/components/landing/story/StoryShift.vue'

definePageMeta({
  title: 'Our story',
})

useHead({
  meta: [
    {
      name: 'description',
      content:
        'Three decades of experience. One determination to change things. Why Maxine Wilson founded Umovingu and the Property Passport.',
    },
  ],
})
</script>

<style scoped>
/* Same shell as the home page (pages/founding-homeowners.vue). */
.os-root {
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

.os-main {
  flex: 1;
}
</style>

<!-- The site pages' shared section styles (.wn-inner, .wn-title, ...). -->
<style src="~/assets/css/site-page.css"></style>
