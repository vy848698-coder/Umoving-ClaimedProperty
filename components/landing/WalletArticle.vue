<template>
  <!-- A native dialog: it keeps focus inside, closes on Esc and returns focus
       to the button that opened it. -->
  <dialog
    ref="dialog"
    class="wa"
    aria-labelledby="wa-title"
    @click.self="dialog?.close()"
    @close="emit('close')"
  >
    <header class="wa-bar">
      <button type="button" aria-label="Close" @click="dialog?.close()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </header>

    <!-- Copy is the client's sample (updated 2026-12-08). -->
    <div v-if="id === 'story'" class="wa-body" tabindex="0">
      <p class="wa-eyebrow">Illustrative story · Coventry</p>
      <h2 id="wa-title">Imagine Aisha’s <span>two-bed</span> selling in <span class="wa-accent">fourteen days.</span></h2>
      <p>Fictional homeowner scenario · 5 min read</p>

      <div class="wa-stats">
        <p class="wa-teal"><strong>14 days</strong>Offer to completion</p>
        <p class="wa-gold"><strong>£0</strong>Illustrative lost fees</p>
        <p class="wa-navy"><strong>£2.7k</strong>Illustrative cost comparison</p>
      </div>

      <section>
        <p class="wa-eyebrow">01 · Before</p>
        <h3>Why she started early.</h3>
        <p>
          Aisha had watched her parents lose a sale four years ago. The buyer’s solicitor asked for
          FENSA certificates her mother couldn’t find. After two months of searching, the buyer
          pulled out. They lost £3,400 in survey fees.
        </p>
        <p>
          When Aisha decided to sell her two-bed semi in Coventry, she started preparing the
          paperwork three weeks before her first viewing.
        </p>
        <blockquote>
          “I didn’t want my house to fall through because the buyer’s solicitor needed a bit of
          paper I couldn’t find.”
        </blockquote>
      </section>

      <section>
        <p class="wa-eyebrow">02 · During</p>
        <h3>A passport, ready before the first viewing.</h3>
        <p>
          In the supplied scenario, Aisha set up her Property Passport before putting her home on
          the market. Title information, planning results and the FENSA certificate were gathered
          ahead of the sale. By the time the agent put a board up, the Passport was complete:
          fourteen sections, ready to share. She then listed her home.
        </p>
      </section>

      <section>
        <p class="wa-eyebrow">03 · After</p>
        <h3>Fourteen days, start to finish.</h3>
        <p>
          Two viewings on the first weekend. An offer at the asking price by Wednesday. The buyer’s
          solicitor downloaded Aisha’s Passport on Thursday and raised two enquiries about the loft
          conversion. Building regulations sign-off and the original architect’s plan were already
          available. In this example, exchange happened on day 11 and completion on day 14.
        </p>
        <blockquote>
          “We had a Passport ready before our first viewing. The buyer’s solicitor had everything
          they needed in a day. No surveys lost, no fall-through.”
        </blockquote>
      </section>

      <section>
        <p class="wa-eyebrow">Ready when you are</p>
        <h3>Prepare your home before you move.</h3>
        <ClaimLink class="wa-btn">
          Claim my Property Passport <span aria-hidden="true">→</span>
        </ClaimLink>
      </section>
    </div>

    <div v-else class="wa-body" tabindex="0">
      <p class="wa-eyebrow">Why we built it</p>
      <h2 id="wa-title">UK home sales<br />are broken.</h2>
      <p>
        A third of all sales collapse before they reach completion. The Government’s reform roadmap
        puts the average time from an accepted offer to completion at around 120 days, with missing
        paperwork among the factors that can cause delays. Here’s what’s actually going wrong,
        what’s being done about it, and why we built UMU.
      </p>

      <section>
        <p class="wa-eyebrow">The numbers</p>
        <div class="wa-card wa-navy">
          <p class="wa-figure">120 <small>days on average</small></p>
          <p class="wa-eyebrow">Illustrative comparison</p>
          <h3>Unprepared vs. prepared-home scenario</h3>
          <p>
            The Government’s reform roadmap estimates <b>120 days</b> on average from an accepted
            offer to completion. Missing documents can contribute to delays. A Property Passport is
            designed to help prepare information earlier; the 14-day example is illustrative, not a
            proven outcome.
            <a
              href="https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap"
              target="_blank"
              rel="noopener"
            >Read the source.</a>
          </p>
        </div>
        <div class="wa-card wa-teal">
          <p class="wa-figure">1 in 3</p>
          <p class="wa-eyebrow">Sales collapse</p>
          <h3>No safety net before completion</h3>
          <p>
            <b>Roughly 33% of agreed UK property sales fall through</b> before completion. One
            possible cause is a problem revealed in the buyer’s solicitor’s enquiries weeks into the
            transaction that the seller didn’t know about or didn’t think mattered. By that point
            both sides have spent thousands.
          </p>
        </div>
        <div class="wa-card wa-navy">
          <p class="wa-figure">£2,700</p>
          <p class="wa-eyebrow">Illustrative cost</p>
          <h3>What a failed sale could cost</h3>
          <p>
            In an illustrative scenario, a buyer or seller could lose <b>£2,700</b> through survey
            fees, legal fees, mortgage application fees, removal deposits and time off work. Actual
            costs vary considerably. The stress and lost time are harder to quantify.
          </p>
        </div>
      </section>

      <section>
        <p class="wa-eyebrow">Why it happens</p>
        <p>
          The English property system has a quiet design flaw at its heart:
          <b>everything important is revealed at the wrong time.</b> A buyer falls in love with a
          house, makes an offer, gets it accepted, and only then do the questions begin. Where are
          the title deeds? Has the loft conversion got building regs? Is there a covenant on the
          boundary? When was the boiler last serviced?
        </p>
        <p>
          The seller scrambles. Most of these answers exist somewhere, whether in a drawer, an old
          email or a council archive. Finding them takes weeks. While the seller hunts, the buyer waits.
          Their mortgage offer expires. Their patience runs out. Or worse, a survey reveals damp, or
          a search flags a planning issue, or a leasehold condition turns out to be more onerous
          than it looked. The buyer pulls out. The seller starts again.
        </p>
        <p>
          The system assumes <b>discovery should happen during the transaction.</b> That’s the
          design flaw. By the time problems surface, they’re expensive, emotional and binary: fix it
          now or lose the sale. Most sellers had no idea anything was wrong. They just wanted to
          move.
        </p>
        <blockquote>
          “You don’t know what you don’t know until you’re three weeks in and the buyer’s solicitor
          asks for something you can’t find.”
          <small>Industry observation · Illustrative</small>
        </blockquote>
      </section>

      <section>
        <p class="wa-eyebrow">What’s changing</p>
        <div class="wa-card wa-navy">
          <p class="wa-eyebrow">Policy update</p>
          <h3>The future of property is changing.</h3>
          <p>
            The case for upfront information has been understood at a policy level for some time.
            <b>The government intends to legislate</b> to embed digital property records in the home
            moving process, when parliamentary time allows. This is not currently a requirement for
            every homeowner to purchase a Passport. The aim is to surface what buyers’ solicitors
            will inevitably ask for, before the offer stage rather than after it. Estate agents,
            conveyancers, and consumer bodies have been broadly supportive. We’re collaborating with
            industry and government on trusted property information. Our ambition is a permanent
            Property Passport for every home.
          </p>
        </div>
      </section>

      <section>
        <p class="wa-eyebrow">Why I started UMU</p>
        <div class="wa-card wa-plain">
          <p class="wa-eyebrow">From the founder</p>
          <h3>
            I’ve spent over 32 years in this industry. I’ve watched the same thing happen, again and
            again.
          </h3>
          <p>
            I’ve seen heartbreak. I’ve seen tears. I’ve watched people lose homes they’d already
            mentally moved into, lose deposits they couldn’t afford to lose, lose months of their
            lives to a process that promised to deliver and didn’t. I’ve watched buyers and sellers
            alike feel <b>completely out of control</b> because every answer they need only arrives
            after they’ve already committed.
          </p>
          <p>
            Every pitfall you can imagine, I’ve seen play out. The survey that revealed something the
            seller genuinely didn’t know about. The leasehold condition that wasn’t flagged until
            exchange. The chain that broke because the third party in it had paperwork they couldn’t
            find. None of these are dramatic stories on their own. They’re the quiet, ordinary
            failures that happen tens of thousands of times a year in this country.
          </p>
          <p>
            UMU exists because <b>none of it has to be like this.</b> Much of the information the
            buyer’s solicitor will ask for may already exist. It is often discovered too late.
            Bringing available records together earlier, while identifying gaps that still need
            professional investigation, could change the starting point of a transaction. The
            seller stays in control of their own home’s record. The buyer makes informed decisions. The system finally serves
            the people inside it instead of testing them.
          </p>
          <p>That’s why I built this.</p>
          <p class="wa-sign">UMU’s founder<small>Maxine Wilson · Founder &amp; CEO</small></p>
        </div>
      </section>

      <section>
        <p class="wa-eyebrow">Illustrative scenarios: with and without a Passport</p>
        <div class="wa-versus">
          <div v-for="side in TIMELINES" :key="side.title" class="wa-card" :class="side.tone">
            <h3>{{ side.title }}</h3>
            <ol>
              <li v-for="[day, event] in side.steps" :key="day">
                <small>{{ day }}</small>{{ event }}
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section>
        <p class="wa-eyebrow">This is what UMU is for</p>
        <h3>Start with your Property Passport.</h3>
        <p>Join the first million Founding Homeowners.</p>
        <ClaimLink class="wa-btn">
          Claim my Property Passport <span aria-hidden="true">→</span>
        </ClaimLink>
      </section>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'

// The popups behind the hero wallet's "Read her story" and "Read the case".
defineProps<{ id: 'story' | 'market' }>()
const emit = defineEmits<{ close: [] }>()

const TIMELINES = [
  {
    title: 'Without',
    tone: 'wa-plain',
    steps: [
      ['Day 0', 'Offer accepted'],
      ['Day 21', 'Survey reveals issue'],
      ['Day 47', 'Buyer renegotiates'],
      ['Day 74', 'Pulls out, starts again'],
      ['Day 179', 'Eventual completion'],
    ],
  },
  {
    title: 'With UMU',
    tone: 'wa-teal',
    steps: [
      ['Day -30', 'Passport ready'],
      ['Day 0', 'Offer accepted'],
      ['Day 2', 'Solicitor reviews record'],
      ['Day 11', 'Exchange'],
      ['Day 14', 'Completion'],
    ],
  },
]

const dialog = ref<HTMLDialogElement | null>(null)
onMounted(() => dialog.value?.showModal())
</script>

<style scoped>
/* Same look as the app's other popups (claim/FoundingMemberModal.vue). */
.wa {
  flex-direction: column;
  width: min(720px, calc(100% - 48px));
  max-width: none;
  /* The hero around it is zoomed on big screens, which multiplies dvh too. */
  max-height: calc(88dvh / var(--wide-zoom, 1));
  margin: auto;
  padding: 0;
  overflow: hidden;
  color: #231d45;
  background: linear-gradient(180deg, #fff 0%, #f2fbf9 100%);
  border: 0;
  border-radius: 24px;
  box-shadow: 0 30px 80px rgba(14, 40, 64, 0.34);
  animation: wa-pop 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.wa[open] {
  display: flex;
}
.wa::backdrop {
  background: rgba(14, 40, 64, 0.55);
  backdrop-filter: blur(4px);
  animation: wa-fade 0.2s ease;
}
@keyframes wa-fade {
  from {
    opacity: 0;
  }
}
@keyframes wa-pop {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.97);
  }
}
/* The page behind stays put, without jumping sideways. */
:global(html:has(.wa[open])) {
  overflow: hidden;
  scrollbar-gutter: stable;
}

.wa-bar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 14px 14px 4px;
}
.wa-bar button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  color: #231d45;
  background: #eaf4f1;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.18s;
}
.wa-bar button:hover {
  background: #d7ebe6;
}
.wa-bar svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
}

.wa-body {
  min-height: 0;
  padding: 0 36px 36px;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
}

/* ── Text ── */
.wa-body p {
  margin: 10px 0 0;
  font-size: 14.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
}
.wa-body b {
  font-weight: 700;
  color: #231d45;
}
.wa-body .wa-eyebrow {
  margin: 0;
  font-size: 11.5px;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #00766f;
}
.wa h2 {
  margin: 10px 0 0;
  font-size: 38px;
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.wa h2 span {
  white-space: nowrap;
}
.wa h2 .wa-accent {
  color: #00857f;
}
.wa h3 {
  margin: 8px 0 0;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.wa section {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #dfebe8;
}
.wa blockquote {
  margin: 20px 0 0;
  padding: 4px 0 4px 18px;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.5;
  border-left: 3px solid #00857f;
}
.wa blockquote small {
  display: block;
  margin-top: 8px;
  font-size: 12.5px;
  font-weight: 500;
  color: #635f7b;
}

/* ── Colours, as on the wallet cards ── */
.wa-navy {
  background: linear-gradient(135deg, #2f2859 0%, #231d45 60%, #1b1637 100%);
}
.wa-teal {
  background: linear-gradient(135deg, #00857f 0%, #00766f 55%, #006560 100%);
}
.wa-gold {
  background: linear-gradient(135deg, #f8d99a 0%, #f0c169 50%, #e0a43a 100%);
}
.wa-plain {
  background: #fff;
  box-shadow: inset 0 0 0 1px #d5e3df;
}
.wa :is(.wa-navy, .wa-teal),
.wa :is(.wa-navy, .wa-teal) :is(p, b, small, .wa-eyebrow) {
  color: #fff;
}
.wa .wa-navy :is(.wa-figure, .wa-eyebrow) {
  color: #f4c76b;
}
.wa .wa-gold {
  color: #231d45;
}

/* ── Boxes ── */
.wa-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 22px;
}
.wa-stats p {
  margin: 0;
  padding: 18px;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.4;
  border-radius: 14px;
}
.wa-stats strong {
  display: block;
  margin-bottom: 4px;
  font-size: 28px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.wa-card {
  margin-top: 14px;
  padding: 24px;
  border-radius: 16px;
}
.wa .wa-figure {
  margin: 0 0 6px;
  font-size: 40px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.wa .wa-figure small {
  font-size: 18px;
  letter-spacing: -0.01em;
  color: inherit;
}
.wa .wa-sign {
  margin-top: 18px;
  font-weight: 800;
  color: #231d45;
}
.wa .wa-sign small {
  display: block;
  margin-top: 2px;
  font-size: 13px;
  font-weight: 600;
  color: #635f7b;
}
.wa .wa-navy a {
  font-weight: 700;
  color: #f4c76b;
  border-radius: 4px;
}
.wa .wa-navy a:hover {
  color: #fff;
}
.wa .wa-navy a:focus-visible {
  outline: 2px solid #7be0d5;
  outline-offset: 2px;
}
.wa-versus {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.wa-versus h3 {
  margin: 0;
}
.wa-versus ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
.wa-versus li {
  margin-top: 14px;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.4;
}
.wa-versus small {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #635f7b;
}

.wa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  margin-top: 20px;
  padding: 0 24px;
  font-size: 15.5px;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.wa-btn:hover {
  background: #006f6a;
}
.wa-btn span {
  transition: transform 0.18s;
}
.wa-btn:hover span {
  transform: translateX(3px);
}
.wa :is(button, a):focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 2px;
}

/* Phones: a sheet from the bottom, like the other popups. */
@media (max-width: 640px) {
  .wa {
    width: 100%;
    max-height: 92dvh;
    margin: auto 0 0;
    border-radius: 24px 24px 0 0;
    animation-name: wa-up;
  }
  .wa-body {
    padding: 0 20px calc(24px + env(safe-area-inset-bottom));
  }
  .wa h2 {
    font-size: 30px;
  }
  .wa-stats {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .wa-stats p {
    padding: 14px 18px;
  }
  .wa-card {
    padding: 20px;
  }
  .wa-versus {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .wa-btn {
    width: 100%;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
}
@keyframes wa-up {
  from {
    transform: translateY(100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .wa,
  .wa::backdrop {
    animation: none;
  }
}
</style>
