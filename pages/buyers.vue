<template>
  <div class="hm-root">
    <LandingNav />

    <!-- Words and section order from the client's Buyers page (2026-12-08
         sample, #buyers under "Who it's for"), laid out in the home page's
         style. The footer is AppFooter, mounted in app.vue (landing columns
         here). -->
    <main class="hm-main">
      <AudienceHero
        eyebrow="For buyers"
        title="Buying blind"
        accent="is cancelled"
        type-accent="cancelled"
        lede="You walk through the door and can already imagine living there. But the photographs, floor plan and viewing only tell you so much. Why should you commit to one of the biggest purchases of your life before you understand what you are buying?"
        cta="Create my free account"
        free
        micro="Free to register. Upcoming products are not yet available."
        caption="Property Passport · Discover the benefits"
        :art="{
          src: '/landing/buyer-passport.webp',
          alt: 'Orange Buyer Passport artwork',
          width: 308,
          height: 336,
          scale: 0.85,
        }"
      />
      <AudienceStages
        eyebrow="The moment everything changes"
        :lines="['You have fallen in love.', 'Now you']"
        typed="need the facts"
        lead="You make an offer based on what you know at the time. Then the legal work, searches and survey begin. You may have spent money, imagined your future and even agreed a sale on your own home before the answers arrive."
        :stages="STAGES"
      />
      <BuyersLook />
      <AudienceScenarios
        eyebrow="The questions you wish you had asked"
        title="Imagine finding out before,"
        typed="not after"
        lead="These are the kinds of things that can change whether a home is right for you, or what you are willing and able to pay."
        :items="SCENARIOS"
        answer-label="Ask earlier"
        note="These are illustrative examples, not findings about a specific property. A Passport does not guarantee that every issue will be discovered before an offer."
      >
        <AudiencePull
          title="Buying and selling at the same time?"
          text="You may have a buyer waiting for your home while you wait for answers about the next one. Ask whether the seller has a Property Passport and start preparing your own. Better information on both sides can help reduce avoidable uncertainty, even though no one can control an entire chain."
          link-label="See how it works when you are selling too"
          :to="siteLink('Sellers')"
        />
      </AudienceScenarios>
      <AudienceBenefits
        eyebrow="Property, made clearer"
        title="Know more before you fall in"
        typed="love with a home"
        lead="The seller’s Property Passport brings together the information they hold about their home. Ask to see the relevant records before you make an offer, where the owner has made them available. Understand what is known, what is missing and what deserves a closer look."
        :items="BENEFITS"
      />
      <AudienceComingSoon
        title="Meet your future"
        typed="Buyer Passport"
        text="The green Property Passport belongs to the home. The orange Buyer Passport is about you. We’re building a separate, private way to prepare for buying your next home, bringing together relevant personal information when you choose to share it. The Buyer Passport is coming soon. You can register for free today."
        :art="{
          src: '/landing/buyer-passport.webp',
          alt: 'Existing orange Buyer Passport artwork with white pedestal and transparent background',
          width: 308,
          height: 336,
        }"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import AudienceBenefits from '~/components/landing/audience/AudienceBenefits.vue'
import AudienceComingSoon from '~/components/landing/audience/AudienceComingSoon.vue'
import AudienceHero from '~/components/landing/audience/AudienceHero.vue'
import AudiencePull from '~/components/landing/audience/AudiencePull.vue'
import AudienceScenarios from '~/components/landing/audience/AudienceScenarios.vue'
import AudienceStages from '~/components/landing/audience/AudienceStages.vue'
import BuyersLook from '~/components/landing/buyers/BuyersLook.vue'
import LandingNav from '~/components/landing/LandingNav.vue'
import { siteLink } from '~/utils/landingSections'

definePageMeta({
  title: 'For Buyers',
})

const STAGES = [
  {
    when: 'Before the offer',
    title: 'What you can see',
    text: 'The rooms, the garden, the location and the asking price. You ask questions, but the answers and supporting evidence may not be available yet.',
  },
  {
    when: 'After the offer',
    title: 'What you start to discover',
    text: "Lease conditions, charges, missing approvals, access rights or problems with the property's condition. You may already have paid for a survey, searches or legal work.",
  },
  {
    when: 'The decision',
    title: 'What it could cost you',
    text: 'Can you afford the extra work or charges? Will your lender accept the property? Do you renegotiate or walk away? If you are in a chain, the decision can affect other households too.',
  },
]

const SCENARIOS = [
  {
    tag: 'Leasehold and affordability',
    quote: 'There are major works planned',
    story:
      'You have budgeted for the mortgage and service charge. Weeks later, you discover a large building repair is proposed and you may have to contribute.',
    answer:
      'Request the lease, recent service charge accounts and any available notices about planned works. Understand the potential commitment before deciding.',
  },
  {
    tag: 'Alterations and permissions',
    quote: 'Was that extension approved?',
    story:
      'The open plan kitchen was what sold the house to you. Your conveyancer later asks for evidence of the work and the seller cannot find it.',
    answer:
      'See what approvals and completion records are held, and discuss missing evidence with your conveyancer or surveyor.',
  },
  {
    tag: 'Rights of access and title',
    quote: 'That driveway may be shared',
    story:
      'You thought there was unrestricted parking. A title question arises and the arrangements may not suit the way you planned to use the home.',
    answer:
      'Request available title and access records so you can investigate the arrangements with your conveyancer.',
  },
  {
    tag: 'Condition and running costs',
    quote: 'The work may cost more than we thought',
    story:
      'A survey raises concerns about the roof or damp. The energy costs could also be higher than you expected. Your renovation budget suddenly looks different.',
    answer:
      'Explore available maintenance records, previous reports and the EPC. Commission the appropriate independent checks before committing.',
  },
]

const BENEFITS = [
  {
    title: 'Make better-informed decisions',
    text: 'Look beyond photographs and the asking price. Understand what is known and what you still need to ask.',
  },
  {
    title: 'Ask better questions earlier',
    text: 'Identify potential concerns before you commit, and discuss them with the right professionals.',
  },
  {
    title: 'Reduce uncertainty and wasted effort',
    text: 'Earlier information could help avoid unnecessary spending, delays and stress. Savings are not guaranteed.',
  },
]

useHead({
  meta: [
    {
      name: 'description',
      content:
        'Buying blind is cancelled. Ask more informed questions about a home before you make an offer.',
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
