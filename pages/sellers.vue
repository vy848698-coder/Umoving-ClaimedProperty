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
        title="Your offer is accepted"
        accent="Now the uncertainty begins"
        lede="You have found a buyer. Perhaps you have found your next home, too. You are already imagining life there, spending money and making plans. But your move may now depend on information you have never seen, people you have never met and questions nobody thought to ask before the offer."
        type-accent
        cta="Prepare my property"
      />
      <SellersCost />
      <SellersChain />
      <AudienceScenarios
        eyebrow="The questions that can change everything"
        title="Why find out"
        typed="weeks after the offer?"
        lead="Imagine spending weeks negotiating, paying for professional advice and planning your move, only to discover something that could have been investigated before you put your home on the market."
        :items="SCENARIOS"
        answer-label="Start earlier"
        note="Illustrative scenarios. The right response depends on the property and the advice of the professionals involved."
      />
      <SellersChapter />
      <SellersJourney />
      <AudienceBenefits
        eyebrow="Take back some control"
        title="Prepare before the"
        typed="questions arrive"
        lead="Give your buyer greater confidence before they make an offer. A well-organised Property Passport helps you understand what information is available, what is missing and what needs attention, while there is still time to do something about it."
        :items="BENEFITS"
      />
      <AudienceClosing
        title="Start before you put your home"
        typed="on the market"
        text="Your home’s story is already being written. Keep its documents, improvements and answers together now, so you are better prepared whenever you decide to sell. Share relevant information with the people you choose, when you choose."
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import AudienceBenefits from '~/components/landing/audience/AudienceBenefits.vue'
import AudienceClosing from '~/components/landing/audience/AudienceClosing.vue'
import AudienceHero from '~/components/landing/audience/AudienceHero.vue'
import AudienceScenarios from '~/components/landing/audience/AudienceScenarios.vue'
import LandingNav from '~/components/landing/LandingNav.vue'
import SellersChain from '~/components/landing/sellers/SellersChain.vue'
import SellersChapter from '~/components/landing/sellers/SellersChapter.vue'
import SellersCost from '~/components/landing/sellers/SellersCost.vue'
import SellersJourney from '~/components/landing/sellers/SellersJourney.vue'

definePageMeta({
  title: 'For Sellers',
})

const SCENARIOS = [
  {
    tag: 'Leasehold and managed estates',
    quote: 'Where is the management pack?',
    story:
      'You paid for the pack. The managing agent cannot trace the payment. Your solicitor is chasing, your buyer is waiting, and news of planned major works could change what they can afford.',
    answer:
      'Keep lease details, charges, accounts and correspondence together. Find out what fresh information needs to be requested.',
  },
  {
    tag: 'Improvements and permissions',
    quote: 'Was that extension signed off?',
    story:
      'You remember the work being done years ago, but cannot locate the approvals or completion certificates. More enquiries follow and the buyer starts to question what else is missing.',
    answer:
      'Record improvements, upload the evidence you have and investigate missing records with the appropriate professional.',
  },
  {
    tag: 'Ownership and title',
    quote: 'There is a restriction on the title',
    story:
      'A historic charge, access right or boundary question comes to light after the sale is agreed. Your solicitor may need further documents, consent or advice before you can proceed.',
    answer:
      'Organise ownership records and flag questions about the title for your conveyancer to review.',
  },
  {
    tag: 'Condition, searches and lending',
    quote: 'We need to reconsider our offer',
    story:
      'A survey, search or lender requirement reveals something the buyer was not expecting. The agreed price may be questioned, or the buyer may decide not to proceed.',
    answer:
      'Keep existing reports, repair records and guarantees together. Make relevant information available and identify what still needs a current check.',
  },
]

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
