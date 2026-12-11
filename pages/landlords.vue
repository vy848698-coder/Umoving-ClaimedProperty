<template>
  <div class="hm-root">
    <LandingNav />

    <!-- Words and section order from the client's Landlords page (2026-12-08
         sample, #landlords under "Who it's for"), laid out in the home page's
         style. The footer is AppFooter, mounted in app.vue (landing columns
         here). -->
    <main class="hm-main">
      <AudienceHero
        eyebrow="For landlords"
        title="Your investment."
        accent="Someone else's home."
        lede="Whether you let one property or several, you are responsible for a home that someone else depends on. Keep its story, important documents and evidence of the care you take together in one permanent Property Passport."
        cta="Claim my Property Passport"
        micro="£19.99 founding verification offer per property."
        caption="Property Passport · For every home you own"
        :art="{
          src: '/landing/landlord-passport.webp',
          alt: 'Landlord Passport artwork',
          width: 704,
          height: 614,
          scale: 1.18,
          shadow: false,
        }"
      />
      <AudienceStages
        eyebrow="The life of a rental property"
        :lines="['Tenants change. Agents change.', 'The property stays.']"
        lead="Certificates, repairs and important records can end up with different people over the years. When a tenancy changes, a letting agent moves on or you decide to sell, why should you have to piece everything together again?"
        :stages="STAGES"
      />
      <LandlordsRecord />
      <AudienceScenarios
        eyebrow="Real life as a landlord"
        title="Small details can become expensive problems."
        lead="An empty property, a missing report or an unexpected repair can affect your rental income as well as the people living in the home."
        :items="SCENARIOS"
      >
        <AudiencePull
          title="A better experience for the people who live there."
          text="A well organised property record is not just about protecting an investment. It can help you respond to questions, give tenants relevant information and demonstrate the care you take. Always provide required documents directly and on time, and protect personal information."
        />
      </AudienceScenarios>
      <AudienceBenefits
        eyebrow="One home. One permanent record."
        title="One property or a portfolio."
        lead="Every home you own can have its own Property Passport. The same green Passport is designed for the property itself, whether you live in it or let it. Keep the information with the home throughout its ownership, and stay organised as your circumstances change."
        :items="BENEFITS"
      >
        <div class="ll-actions">
          <ClaimLink class="hm-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
          <SiteNavLink :to="siteLink('Product')" class="wn-link">
            Explore the Property Passport <span aria-hidden="true">→</span>
          </SiteNavLink>
        </div>
      </AudienceBenefits>
      <AudienceComingSoon
        title="Meet your future Landlord Passport"
        text="Your Property Passport is about the home. Your future Landlord Passport is about you as a landlord. We are developing a separate personal record to help you organise your landlord responsibilities. This is not part of the initial release. Start with the properties you already own, or register for free to be part of what comes next."
        :art="{
          src: '/landing/landlord-passport.webp',
          alt: 'Original Landlord Passport artwork, coming soon',
          width: 704,
          height: 614,
          scale: 1.18,
          shadow: false,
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
import ClaimLink from '~/components/landing/ClaimLink.vue'
import LandingNav from '~/components/landing/LandingNav.vue'
import LandlordsRecord from '~/components/landing/landlords/LandlordsRecord.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { siteLink } from '~/utils/landingSections'

definePageMeta({
  title: 'For Landlords',
})

const STAGES = [
  {
    when: 'Before letting',
    title: 'Know what is ready.',
    text: 'Bring together available safety records, energy information and details of the property. Identify missing evidence and arrange any necessary checks before someone moves in.',
  },
  {
    when: 'During the tenancy',
    title: 'Keep its story up to date.',
    text: 'Record maintenance, improvements and relevant certificates as the property changes. Keep evidence of work completed, rather than relying on old emails and invoices.',
  },
  {
    when: 'When things change',
    title: 'Keep control of the record.',
    text: "Changing agents, preparing for a new tenancy or selling? Keep the property's history with you and share relevant information when appropriate.",
  },
]

const SCENARIOS = [
  {
    tag: 'A new tenancy',
    quote: 'Where is the latest electrical report?',
    story:
      'A new tenant is due to move in, but the report is with a previous agent and you cannot confirm whether the required remedial work was completed.',
    label: 'Be prepared',
    answer:
      'Keep the latest report and evidence of work together. Arrange any necessary inspection or repairs before letting.',
  },
  {
    tag: 'An unexpected repair',
    quote: 'Is the boiler still under warranty?',
    story:
      'The heating stops working. You cannot remember who fitted the boiler, where the warranty is or when it was last serviced.',
    label: 'Be prepared',
    answer:
      'Keep the installation, servicing and guarantee records accessible so you can act promptly.',
  },
  {
    tag: 'Changing letting agents',
    quote: "We haven't received the documents.",
    story:
      "You appoint a new agent and discover that the important property records are scattered across your old agent's files, emails and contractor records.",
    label: 'Stay in control',
    answer: 'Maintain your own permanent record and choose what to share with the new agent.',
  },
  {
    tag: 'Selling an investment',
    quote: 'Can you prove the work was carried out?',
    story:
      'You decide to sell, but records of alterations, permissions, safety work and improvements are difficult to locate. The buyer starts asking questions.',
    label: 'Think ahead',
    answer:
      "Build the property's story during ownership, so relevant evidence is easier to find when it is needed.",
  },
]

const BENEFITS = [
  {
    title: 'Stay organised',
    text: 'Bring together the records for each home, rather than relying on scattered files.',
  },
  {
    title: 'Prepare for changes',
    text: 'Understand what matters as your properties and responsibilities evolve.',
  },
  {
    title: 'Build confidence',
    text: 'Make informed decisions and demonstrate the care you take through better evidence.',
  },
]

useHead({
  meta: [
    {
      name: 'description',
      content:
        "Your investment. Someone else's home. Keep each property's story, documents and evidence of care in one permanent Property Passport.",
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

/* The two actions under the portfolio cards. */
.ll-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 28px;
  margin-top: 40px;
}
@media (max-width: 640px) {
  .ll-actions {
    margin-top: 28px;
  }
}
</style>

<!-- The site pages' shared section styles (.wn-inner, .wn-title, ...). -->
<style src="~/assets/css/site-page.css"></style>

<!-- The "Who it's for" pages' button, small print and section rhythm. -->
<style src="~/assets/css/audience-page.css"></style>
