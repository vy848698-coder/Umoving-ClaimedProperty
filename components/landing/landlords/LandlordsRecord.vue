<template>
  <section class="lr" aria-labelledby="lr-title">
    <div class="wn-inner hm-section lr-inner">
      <div class="lr-head">
        <p class="wn-eyebrow">Look after the home and your investment</p>
        <h2 id="lr-title" class="wn-title">What belongs in your <TypedPhrase text="property's record?" flow /></h2>
        <p class="wn-text lr-lead">
          A Property Passport gives you somewhere to organise the information you hold, see what you
          still need to gather and share relevant evidence with the people who need it.
        </p>
      </div>

      <AudienceAccordion class="lr-list" :items="ITEMS" />

      <p class="hm-micro lr-note">
        Requirements differ by location, property type and circumstances. Keeping documents does not
        establish compliance or replace inspections, required notices or professional advice. Check
        current guidance:
        <a
          href="https://www.gov.uk/renting-out-a-property/landlord-responsibilities"
          target="_blank"
          rel="noopener noreferrer"
          >England</a
        >
        ·
        <a
          href="https://www.gov.wales/renting-homes-landlords"
          target="_blank"
          rel="noopener noreferrer"
          >Wales</a
        >.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import AudienceAccordion from '~/components/landing/audience/AudienceAccordion.vue'

const ITEMS = [
  {
    title: 'Safety certificates and inspection records',
    text: 'Keep available gas safety records, electrical inspection reports and evidence of relevant alarm checks. Know where the latest documents are and check whether further inspections or remedial work are needed.',
  },
  {
    title: 'Energy performance and improvements',
    text: "Keep the EPC, heating and insulation records, and evidence of improvements. Understand the property's energy performance and check the requirements that apply before letting.",
  },
  {
    title: 'Repairs, maintenance and guarantees',
    text: 'Bring together invoices, guarantees, servicing records and evidence of completed repairs. Track the history of the roof, boiler, windows and other important parts of the home.',
  },
  {
    title: 'Licences, permissions and property restrictions',
    text: 'Keep relevant property licences, available lease conditions and permissions to let, where applicable. Check local licensing requirements and any additional obligations for houses in multiple occupation (HMOs).',
  },
  {
    title: 'Condition and handover records',
    text: 'Keep relevant property condition evidence and details of fixtures and appliances. Retain tenancy-specific inventories and confidential tenant information separately and securely.',
  },
  {
    title: 'Ownership, title and long-term investment',
    text: 'Keep relevant ownership records, plans, approvals for alterations and available reports. A better documented property can help you prepare for future professional reviews, refinancing or a sale.',
  },
]
</script>

<style scoped>
/* Heading and small print on the left, the questions on the right; on
   narrow screens the small print follows the questions, as in the client's
   page. */
.lr-inner {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  grid-template-areas:
    'head list'
    'note list';
  grid-template-rows: auto 1fr;
  align-items: start;
  column-gap: 64px;
}
.lr-head {
  grid-area: head;
}
.lr-list {
  grid-area: list;
}
.lr-note {
  grid-area: note;
}
.lr-lead {
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}
.lr-note {
  max-width: 480px;
  margin-top: 24px !important;
  text-wrap: pretty;
}
.lr-note a {
  font-weight: 700;
  color: #00a19a;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.lr-note a:hover {
  color: #00857f;
}

@media (max-width: 1000px) {
  .lr-inner {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'head'
      'list'
      'note';
    grid-template-rows: auto;
    row-gap: 28px;
  }
  .lr-note {
    margin-top: 0 !important;
  }
  .lr-head {
    max-width: 760px;
  }
}
@media (max-width: 640px) {
  .lr-lead {
    font-size: 15.5px;
  }
}
</style>
