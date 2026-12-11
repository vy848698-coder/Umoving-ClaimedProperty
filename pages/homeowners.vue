<template>
  <div class="hm-root">
    <LandingNav />

    <!-- Words and section order from the client's Homeowners page (2026-12-08
         sample, #homeowners under "Who it's for"), laid out in the home
         page's style. The footer is AppFooter, mounted in app.vue (landing
         columns here). -->
    <main class="hm-main">
      <AudienceHero
        eyebrow="For homeowners"
        title="You own your home."
        accent="Own its story"
        lede="Your home is more than an address. It is years of care, improvements and investment. Give its important information a permanent place, whether or not you ever plan to move."
        type-accent
        cta="Become a founding homeowner"
      />
      <AudienceBenefits
        eyebrow="Property, made clearer"
        title="Your home deserves a"
        typed="record of its own"
        lead="Keep the evidence of the work you have done and the documents you may need, so you do not have to start again when circumstances change."
        :items="BENEFITS"
      />
      <AudienceClosing
        title="The Founding"
        typed="Homeowners opportunity"
        text="Join the first million eligible homeowners. Start your home’s Property Passport for the one‑off founding claim price of £19.99, subject to identity and ownership checks."
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import AudienceBenefits from '~/components/landing/audience/AudienceBenefits.vue'
import AudienceClosing from '~/components/landing/audience/AudienceClosing.vue'
import AudienceHero from '~/components/landing/audience/AudienceHero.vue'
import LandingNav from '~/components/landing/LandingNav.vue'

definePageMeta({
  title: 'For Homeowners',
})

const BENEFITS = [
  {
    title: 'Know what you own',
    text: 'Bring together key information about your home and its history.',
  },
  {
    title: 'Keep your records together',
    text: 'Organise guarantees, certificates and details of improvements.',
  },
  {
    title: 'Be ready for what comes next',
    text: 'Find important information when you need it, not just when you sell.',
  },
]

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

<!-- The "Who it's for" pages' button, small print and section rhythm. -->
<style src="~/assets/css/audience-page.css"></style>
