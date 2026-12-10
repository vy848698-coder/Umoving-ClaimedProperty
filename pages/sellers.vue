<template>
  <div class="hm-root">
    <LandingNav />

    <!-- Words and section order from the client's Sellers page (2026-12-08
         sample, #sellers under "Who it's for"), laid out in the home page's
         style. The footer is AppFooter, mounted in app.vue (landing columns
         here). -->
    <main class="hm-main">
      <AudienceHero
        eyebrow="For sellers"
        title="Your offer is accepted."
        accent="Now the uncertainty begins."
        lede="You have found a buyer. Perhaps you have found your next home, too. You are already imagining life there, spending money and making plans. But your move may now depend on information you have never seen, people you have never met and questions nobody thought to ask before the offer."
        cta="Prepare my property"
      />
      <SellersCost />
      <SellersChain />
      <SellersQuestions />
      <SellersChapter />
      <SellersJourney />
      <AudienceBenefits
        eyebrow="Take back some control"
        title="Prepare before the questions arrive."
        lead="Give your buyer greater confidence before they make an offer. A well-organised Property Passport helps you understand what information is available, what is missing and what needs attention, while there is still time to do something about it."
        :items="BENEFITS"
      />
      <AudienceClosing
        title="Start before you put your home on the market"
        text="Your home’s story is already being written. Keep its documents, improvements and answers together now, so you are better prepared whenever you decide to sell. Share relevant information with the people you choose, when you choose."
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import AudienceBenefits from '~/components/landing/audience/AudienceBenefits.vue'
import AudienceClosing from '~/components/landing/audience/AudienceClosing.vue'
import AudienceHero from '~/components/landing/audience/AudienceHero.vue'
import LandingNav from '~/components/landing/LandingNav.vue'
import SellersChain from '~/components/landing/sellers/SellersChain.vue'
import SellersChapter from '~/components/landing/sellers/SellersChapter.vue'
import SellersCost from '~/components/landing/sellers/SellersCost.vue'
import SellersJourney from '~/components/landing/sellers/SellersJourney.vue'
import SellersQuestions from '~/components/landing/sellers/SellersQuestions.vue'

definePageMeta({
  title: 'For Sellers',
})

const BENEFITS = [
  {
    title: 'Reduce avoidable delays',
    text: 'Gather documents and answers earlier in the journey.',
  },
  {
    title: 'Demonstrate the care you have taken',
    text: 'Keep a record of improvements, certificates and guarantees.',
  },
  {
    title: 'Reduce uncertainty',
    text: 'Identify potential questions before they become last-minute surprises.',
  },
]

useHead({
  meta: [
    {
      name: 'description',
      content:
        'Your offer is accepted. Now the uncertainty begins. Prepare your home’s information before the questions arrive.',
    },
  ],
})
</script>

<style scoped>
/* Same shell as the home page and pages/homeowners.vue. */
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
