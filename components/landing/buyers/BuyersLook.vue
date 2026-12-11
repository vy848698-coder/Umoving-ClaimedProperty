<template>
  <section class="bl" aria-labelledby="bl-title">
    <div class="wn-inner hm-section">
      <p class="wn-eyebrow">Look beyond the listing</p>
      <h2 id="bl-title" class="wn-title">What could you know before <TypedPhrase text="making an offer?" flow /></h2>
      <p class="wn-text bl-lead">
        A home's story is more than its photographs. Where the owner shares relevant information,
        the Property Passport can help you ask more informed questions about the things that matter
        to you.
      </p>

      <div class="bl-grid">
        <div>
          <AudienceAccordion :items="ITEMS" />
          <p class="hm-micro bl-note">
            Information depends on the property, the records available and what the owner chooses to
            share. A missing answer is a reason to ask, not proof that there is a problem.
            Independent searches, legal checks and a suitable survey remain important.
          </p>
          <SiteNavLink :to="siteLink('Product')" class="wn-link bl-link">
            Explore the Property Passport <span aria-hidden="true">→</span>
          </SiteNavLink>
        </div>

        <!-- The real Passport: its overview card, and the sections to scroll. -->
        <figure class="bl-screen">
          <div class="bl-overview">
            <img
              src="/landing/inside-overview.webp"
              alt="Actual Umovingu Property Passport overview, with identifying details removed"
              width="1440"
              height="1600"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div
            class="bl-scroll"
            tabindex="0"
            aria-label="Scroll to explore the actual Property Passport section preview"
          >
            <img
              src="/landing/inside-sections.webp"
              alt="Actual Passport sections including boundaries, disputes, notices, alterations and warranties"
              width="1440"
              height="1600"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            Inside the actual homeowner's Property Passport. Scroll to explore the sections. This is
            the owner's record, not a separate live buyer interface. Buyers can request access to
            relevant information the owner chooses to share.
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import AudienceAccordion from '~/components/landing/audience/AudienceAccordion.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { siteLink } from '~/utils/landingSections'

const ITEMS = [
  {
    title: 'Ownership, tenure and boundaries',
    text: 'Ask whether the property is freehold or leasehold, about shared driveways, access rights, boundary arrangements and any known restrictions. Request the relevant evidence for your conveyancer to review.',
  },
  {
    title: 'Leasehold and managed estates',
    text: 'Ask about the remaining lease term, service charges, ground rent or estate charges, planned major works and managing agent information. Older records may need updating.',
  },
  {
    title: 'Improvements and permissions',
    text: 'Find out about extensions, loft conversions, removed walls and other alterations. Ask to see available approvals, completion certificates, invoices or guarantees.',
  },
  {
    title: 'Condition, maintenance and guarantees',
    text: 'Ask about roof repairs, damp, electrics, heating and past issues. Existing reports, servicing records and warranties can help you identify questions for your surveyor.',
  },
  {
    title: 'Energy and running costs',
    text: 'Ask to see the available EPC, insulation and heating improvements and relevant running cost information. Your actual bills will depend on how you use the home and current prices.',
  },
  {
    title: 'Searches and local risks',
    text: 'Ask whether any existing search reports, drainage information or environmental records are available. Your conveyancer can advise what new searches and checks are required.',
  },
  {
    title: 'Disputes, notices and proposals',
    text: 'Ask about known disputes, notices, shared responsibilities and proposals that may affect your plans. Explore what evidence is available and what needs further investigation.',
  },
]
</script>

<style scoped>
.bl-lead {
  max-width: 800px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.bl-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: start;
  gap: 56px;
  margin-top: 40px;
}

.bl-note {
  max-width: 600px;
  margin-top: 22px !important;
  text-wrap: pretty;
}

/* ── The Passport screens ── */
.bl-screen {
  margin: 0;
  padding: 16px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
}
/* The overview, cropped to its Passport card. */
.bl-overview {
  aspect-ratio: 1440 / 990;
  overflow: hidden;
  border-radius: 12px;
}
.bl-overview img,
.bl-scroll img {
  display: block;
  width: 100%;
  height: auto;
}
.bl-scroll {
  max-height: 340px;
  margin-top: 10px;
  overflow: auto;
  overscroll-behavior: contain;
  background: #f3f2ef;
  border-radius: 12px;
}
.bl-scroll:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}
.bl-screen figcaption {
  margin-top: 12px;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.55;
  color: #6b6684;
}

.bl-link {
  margin-top: 26px;
}

@media (max-width: 1000px) {
  .bl-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }
  .bl-screen {
    width: 100%;
    max-width: 540px;
    margin: 0 auto;
  }
}
@media (max-width: 640px) {
  .bl-lead {
    font-size: 15.5px;
  }
  .bl-grid {
    margin-top: 28px;
  }
  .bl-scroll {
    max-height: 280px;
  }
}
</style>
