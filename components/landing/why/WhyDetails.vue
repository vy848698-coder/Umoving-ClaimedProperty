<template>
  <section class="wd" aria-labelledby="wd-title">
    <div class="wn-inner wd-inner">
      <div class="wd-copy">
        <p class="wn-eyebrow">Know what you don’t know</p>
        <h2 id="wd-title" class="wn-title">
          Small details.<br /><TypedPhrase text="Big consequences" />
        </h2>
        <p class="wn-text">
          A missing document. An unexpected charge. A question nobody can answer. What seems like a
          small detail today could delay your move, cost you money or put an entire property chain
          at risk.
        </p>
        <p class="wn-text">
          Why wait until you decide to sell to discover what you need? Your Property Passport helps
          you understand your home, gather the evidence and identify questions that may need
          professional advice, long before a buyer is waiting for answers.
        </p>
        <ClaimLink class="wd-cta">
          Claim my Property Passport <span aria-hidden="true">→</span>
        </ClaimLink>
      </div>

      <!-- One open at a time (the shared name), the first open to start. -->
      <div class="wd-list">
        <details v-for="(item, i) in items" :key="item.title" name="wd-risks" :open="i === 0">
          <summary>
            <span class="wd-num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="wd-q">{{ item.title }}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </summary>
          <p class="wn-text">{{ item.text }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

const items = [
  {
    title: 'Leasehold and managed estates',
    text: 'How long is the lease? What are the service charges, ground rent or estate charges? Are major works planned? Waiting for information from a freeholder, managing agent or estate manager can hold up a sale. Keep the lease, accounts and relevant correspondence together, so you know what you have and what still needs to be requested.',
  },
  {
    title: 'Ownership, boundaries and rights of access',
    text: 'Does the title reflect who owns the home? Is the driveway shared? Are there restrictions, disputes, rights of way or unresolved probate matters? Identifying these questions early gives you time to seek advice before they become obstacles to a sale.',
  },
  {
    title: 'Planning permission and building regulations',
    text: 'That extension, loft conversion or removed wall may need evidence of approvals, building regulations compliance or completion certificates. Missing paperwork can lead to further enquiries and delay. Keep records of work carried out and identify gaps while there is time to investigate.',
  },
  {
    title: 'Missing documents and repeated enquiries',
    text: 'Electrical records, boiler servicing, window certificates, warranties and guarantees can be difficult to find years later. Keeping them together helps you answer questions with evidence, rather than relying on memory or searching through old emails when a sale is already underway.',
  },
  {
    title: 'Searches, access and environmental risks',
    text: 'Flooding, mining, ground conditions, drainage, unadopted roads and local authority records can raise questions that need specialist investigation. Knowing what information is available and what needs updating helps you prepare for the searches and checks a future buyer may need.',
  },
  {
    title: 'Property condition and mortgage requirements',
    text: 'Structural defects, unusual construction, cladding, building safety concerns or lease conditions may affect a buyer’s ability to obtain a mortgage or willingness to proceed. Keeping surveys, maintenance records and evidence of improvements helps build a clearer picture for professional review.',
  },
  {
    title: 'One unresolved issue can affect an entire chain',
    text: 'Even when your own paperwork is ready, you may be relying on the people you are buying from and the people buying from you. An unanswered question elsewhere in the chain can put several moves at risk. Earlier preparation helps reduce avoidable uncertainty, but every transaction still depends on the people and checks involved.',
  },
]
</script>

<style scoped>
/* Copy beside a card of questions; the copy sits level with the card's middle,
   so neither column leaves a hole under it. */
.wd-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
  gap: 64px;
  align-items: center;
}

.wd-copy .wn-text {
  max-width: 520px;
  margin-top: 16px !important;
}
.wd-copy .wn-title + .wn-text {
  margin-top: 20px !important;
}
.wd-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  font-size: 15px;
  font-weight: 700;
  color: #00a19a;
  text-decoration: none;
  border-radius: 6px;
}
.wd-cta:hover {
  color: #00857f;
}
.wd-cta span {
  transition: transform 0.18s;
}
.wd-cta:hover span {
  transform: translateX(3px);
}

/* The home page's card: white, solid edge, soft shadow. */
.wd-list {
  display: grid;
  gap: 4px;
  padding: 12px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.09);
}
/* No rules between rows: each row is its own soft tile, tinted when open. */
.wd-list details {
  border-radius: 14px;
  transition: background 0.18s;
}
.wd-list details:hover {
  background: #f7f9f8;
}
.wd-list details[open] {
  background: #f1f7f5;
}
.wd-list summary {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) 20px;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  padding: 10px 16px;
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.35;
  color: #231d45;
  list-style: none;
  cursor: pointer;
  border-radius: 6px;
  transition: color 0.18s;
}
.wd-list summary::-webkit-details-marker {
  display: none;
}
.wd-num {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #9a97ad;
  transition: color 0.18s;
}
.wd-list summary:hover,
.wd-list details[open] summary {
  color: #00857f;
}
.wd-list summary:hover .wd-num,
.wd-list details[open] .wd-num {
  color: #00857f;
}
.wd-list summary svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.2s;
}
.wd-list details[open] summary svg {
  transform: rotate(180deg);
}
/* The answer lines up with the question, not the number. */
.wd-list .wn-text {
  padding: 0 48px 18px 58px;
  font-size: 15px;
}

/* Tablets and phones: the text, then the card under it. */
@media (max-width: 1000px) {
  .wd-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }
  .wd-copy .wn-text {
    max-width: 680px;
  }
}
@media (max-width: 640px) {
  .wd-list {
    padding: 8px;
    border-radius: 18px;
  }
  .wd-list summary {
    grid-template-columns: 24px minmax(0, 1fr) 18px;
    gap: 10px;
    min-height: 56px;
    padding: 10px 12px;
    font-size: 15px;
  }
  .wd-list .wn-text {
    padding: 0 12px 16px 46px;
    font-size: 14.5px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wd-list summary svg {
    transition: none;
  }
}
</style>
