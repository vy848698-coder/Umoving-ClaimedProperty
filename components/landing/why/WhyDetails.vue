<template>
  <section class="wd" aria-labelledby="wd-title">
    <div class="wn-inner wn-ruled wd-inner">
      <div class="wd-copy">
        <p class="wn-eyebrow">Know what you don’t know</p>
        <h2 id="wd-title" class="wn-title">Small details.<br />Big consequences.</h2>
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
      </div>

      <!-- One open at a time (the shared name), the first open to start. -->
      <div class="wd-list">
        <details v-for="(item, i) in items" :key="item.title" name="wd-risks" :open="i === 0">
          <summary>
            <span>{{ item.title }}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </summary>
          <p class="wn-text">{{ item.text }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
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
.wd-inner {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: 72px;
  align-items: start;
}

.wd-copy .wn-text {
  max-width: 520px;
  margin-top: 18px;
}
.wd-copy .wn-title + .wn-text {
  margin-top: 22px;
}

/* Starts level with the eyebrow, closed by a rule like each row. */
.wd-list {
  border-top: 1px solid #dfe5e2;
}
.wd-list details {
  border-bottom: 1px solid #dfe5e2;
}
.wd-list summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 58px;
  padding: 14px 2px;
  font-size: 16px;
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
.wd-list summary:hover,
.wd-list details[open] summary {
  color: #007a74;
}
.wd-list summary svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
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
.wd-list .wn-text {
  max-width: 640px;
  padding: 0 34px 20px 2px;
  font-size: 15px;
}

/* Tablets and phones: the text, then the list under it. */
@media (max-width: 1000px) {
  .wd-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .wd-copy .wn-text {
    max-width: 640px;
  }
}
@media (max-width: 640px) {
  .wd-list summary {
    min-height: 54px;
    font-size: 15.5px;
  }
  .wd-list .wn-text {
    padding-right: 0;
    font-size: 14.5px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wd-list summary svg {
    transition: none;
  }
}
</style>
