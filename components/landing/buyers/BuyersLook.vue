<template>
  <section class="bl" aria-labelledby="bl-title">
    <div class="wn-inner hm-section">
      <p class="wn-eyebrow">Look beyond the listing</p>
      <h2 id="bl-title" class="wn-title">What could you know before making an offer?</h2>
      <p class="wn-text bl-lead">
        A home's story is more than its photographs. Where the owner shares relevant information,
        the Property Passport can help you ask more informed questions about the things that matter
        to you.
      </p>

      <div class="bl-grid">
        <div>
          <!-- One open at a time, the first open to start (the Product
               page's numbered accordion: no rules between rows). -->
          <div class="bl-list">
            <div
              v-for="(item, i) in ITEMS"
              :key="item.title"
              class="bl-item"
              :class="{ 'is-open': open === i }"
            >
              <h3>
                <button
                  :id="`bl-q-${i}`"
                  type="button"
                  :aria-expanded="open === i"
                  :aria-controls="`bl-a-${i}`"
                  @click="open = open === i ? -1 : i"
                >
                  <span class="bl-num" aria-hidden="true">{{
                    String(i + 1).padStart(2, '0')
                  }}</span>
                  <span>{{ item.title }}</span>
                  <svg class="bl-chev" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </h3>
              <div :id="`bl-a-${i}`" class="bl-answer" role="region" :aria-labelledby="`bl-q-${i}`">
                <div>
                  <p class="wn-text">{{ item.text }}</p>
                </div>
              </div>
            </div>
          </div>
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
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { siteLink } from '~/utils/landingSections'

const open = ref(0)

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

/* ── Accordion ── */
.bl-list {
  display: grid;
  gap: 4px;
  margin: 0 -16px;
}
.bl-item {
  border-radius: 14px;
  transition:
    background 0.2s,
    box-shadow 0.2s;
}
.bl-item:hover {
  background: rgba(255, 255, 255, 0.55);
}
.bl-item.is-open {
  background: #fff;
  box-shadow: 0 12px 26px rgba(20, 58, 60, 0.07);
}
.bl-item h3 {
  margin: 0;
}
.bl-item button {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) 20px;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 64px;
  padding: 10px 16px;
  font: inherit;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-align: left;
  color: #231d45;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 14px;
}
.bl-item button:hover,
.is-open button {
  color: #007a74;
}
.bl-num {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #9a97ad;
  transition: color 0.18s;
}
.bl-item button:hover .bl-num,
.is-open .bl-num {
  color: #00857f;
}
.bl-chev {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: #635f7b;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s;
}
.is-open .bl-chev {
  transform: rotate(180deg);
}
.bl-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}
.is-open .bl-answer {
  grid-template-rows: 1fr;
}
.bl-answer > div {
  overflow: hidden;
}
.bl-answer p {
  padding: 0 48px 18px 58px;
  font-size: 15px;
  text-wrap: pretty;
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
    0 22px 34px rgba(20, 58, 60, 0.08);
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
  outline: 2px solid #00857f;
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
  .bl-list {
    margin: 0 -8px;
  }
  .bl-item button {
    grid-template-columns: 24px minmax(0, 1fr) 18px;
    gap: 10px;
    padding: 10px 8px;
    font-size: 15px;
  }
  .bl-answer p {
    padding: 0 12px 16px 42px;
  }
  .bl-scroll {
    max-height: 280px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bl-answer,
  .bl-chev {
    transition: none;
  }
}
</style>
