<template>
  <!-- "Project One Million": the client's founding offer section (2026-12-08),
       in place of LandingRelease. The navbar's Founding Homeowners tab and the
       hero's "See how it works" link here. -->
  <section id="founders" class="lf" aria-labelledby="lf-title">
    <div class="lf-inner">
      <p class="lf-eyebrow lf-eyebrow--section">Project One Million</p>
      <h2 id="lf-title">One day, every home will have a <TypedPhrase text="Property Passport" /></h2>
      <p class="lf-lede">
        Why shouldn’t yours be one of the first? Give your home a permanent record of its own. Join
        the pioneers of a new way to own a home.
      </p>

      <div class="lf-offer">
        <article class="lf-price">
          <img src="/founder/founder-seal.png" alt="" width="354" height="348" loading="lazy" />
          <p class="lf-eyebrow">01 / The founding offer</p>
          <p class="lf-amount">£19.99</p>
          <h3>22 million homes available to claim. Just 1 million founding places</h3>
          <p class="lf-text">
            Claim yours today for just £19.99. This covers the cost of verifying your identity and
            property ownership. No ongoing core Property Passport subscription fee. Additional
            services may cost extra.
          </p>
          <ClaimLink class="lf-btn">
            Become a Founding Homeowner <span aria-hidden="true">→</span>
          </ClaimLink>
          <p class="lf-scope">England and Wales · First million eligible claims only</p>
        </article>
        <div class="lf-benefits">
          <article v-for="item in benefits" :key="item.label">
            <p class="lf-eyebrow">{{ item.label }}</p>
            <h3>{{ item.title }}</h3>
            <p class="lf-text">{{ item.text }}</p>
          </article>
        </div>
      </div>

      <!-- Leads to the Founding Homeowners page once it has its own; until
           then that tab points at this section. -->
      <p v-if="benefitsPage !== '#founders'" class="lf-more">
        <SiteNavLink :to="benefitsPage">
          Discover all your Founding Homeowner benefits <span aria-hidden="true">→</span>
        </SiteNavLink>
      </p>

      <!-- The hero wallet's "Discover founding rewards" links here. -->
      <article id="founding-promise" class="lf-promise">
        <div>
          <p class="lf-eyebrow">The Founding Homeowner promise</p>
          <h3>Being first has <TypedPhrase text="its rewards" /></h3>
          <p class="lf-text">
            You don’t need to be moving to benefit. Your Umovingu Rewards Wallet will bring
            homeowner benefits, rewards and savings together in one place.
          </p>
          <p class="lf-text">
            As a Founding Homeowner, you’ll receive £40 worth of future homeowner benefits as our
            rewards programme rolls out. That’s more than twice your initial £19.99 verification
            cost.
          </p>
          <p class="lf-target">
            <strong>£40</strong>
            <span>
              Future homeowner benefits for founders
              <small>As we roll out · subject to terms</small>
            </span>
          </p>
          <ClaimLink class="lf-btn lf-promise-btn">
            Become a Founding Homeowner <span aria-hidden="true">→</span>
          </ClaimLink>
          <p class="lf-small">Rewards programme terms apply.</p>
        </div>
        <figure>
          <img
            src="/landing/founding-rewards.webp"
            alt="Illustrative Founding Homeowner Rewards Wallet on a smartphone"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Coming soon · Illustrative wallet, not a live balance</figcaption>
        </figure>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { siteLink } from '~/utils/landingSections'

const benefitsPage = siteLink('Founding Homeowners')

const benefits = [
  {
    label: '01 / Recognition',
    title: 'You were here first',
    text: 'Your unique founder number and Founding Homeowner certificate mark your place among the first million. A recognition that can never be earned again once the founding offer closes.',
  },
  {
    label: '02 / Ownership',
    title: 'A home. A history. A legacy',
    text: 'Every improvement, every investment, every chapter of your home’s history. Finally, a permanent record that belongs to the property, not just its current owner.',
  },
  {
    label: '03 / Early access',
    title: 'The future. Before everyone else',
    text: 'Get early access to new innovations as Umovingu transforms what it means to own a home. Discover what’s next before the wider market.',
  },
  {
    label: '04 / Your voice',
    title: 'Don’t just witness change. Drive it',
    text: 'For too long, homeowners have had to adapt to a system that wasn’t designed around them. Now you have an opportunity to influence what comes next.',
  },
]
</script>

<style scoped>
/* Same look as the founding release section it replaced. */
.lf {
  background: #edf5f1;
  /* Keeps the first line clear of the navbar. */
  scroll-margin-top: 40px;
}
.lf-inner {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0 56px;
}
.lf p,
.lf h2,
.lf h3,
.lf figure {
  margin: 0;
}

/* ── Text ── */
.lf-eyebrow {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #00a19a;
}
.lf-eyebrow--section {
  font-size: 12.5px;
  letter-spacing: 0.1em;
}
.lf h2 {
  margin-top: 12px;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.lf h3 {
  margin-top: 8px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.lf-lede {
  max-width: 620px;
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.lf-text {
  margin-top: 8px !important;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.lf-amount {
  margin-top: 8px !important;
  font-size: 64px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
}

/* ── Offer and benefits ── */
/* Solid edge like a thick card, soft shadow - as in the hero. */
.lf-price,
.lf-benefits {
  border-radius: 22px;
  box-shadow:
    0 6px 0 var(--edge),
    0 22px 34px rgba(35, 29, 69, 0.13);
}
.lf-offer {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 24px;
  margin-top: 32px;
}
.lf-price {
  --edge: #d9a843;
  position: relative;
  padding: 34px 32px 30px;
  background: linear-gradient(160deg, #fff4d9, #fbdd9b);
}
.lf-price img {
  position: absolute;
  top: 40px;
  right: 24px;
  width: 116px;
  height: auto;
}
/* Narrow two-column cards: higher, so it clears the heading. */
@media (min-width: 1101px) and (max-width: 1300px) {
  .lf-price img {
    top: 20px;
  }
}
.lf-price .lf-eyebrow {
  color: #6f4706;
}
.lf-price h3 {
  max-width: 420px;
  font-size: 20px;
  text-wrap: balance;
}
.lf-price .lf-text {
  max-width: 420px;
  color: #4a4462;
}
.lf-scope {
  margin-top: 14px !important;
  font-size: 12.5px;
  font-weight: 600;
  color: #6f4706;
}
.lf-benefits {
  --edge: #c3dad3;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-content: space-evenly;
  gap: 32px 36px;
  padding: 34px 36px;
  background: #fff;
}
.lf-benefits h3 {
  font-size: 19px;
  text-wrap: balance;
}

.lf-more {
  margin-top: 28px !important;
  text-align: center;
}
.lf-more a {
  font-size: 15px;
  font-weight: 700;
  color: #00a19a;
  text-decoration: none;
}
.lf-more a:hover {
  color: #00857f;
}

/* ── Promise ── */
.lf-promise {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: center;
  gap: 48px;
  margin-top: 40px;
  padding: 44px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
  scroll-margin-top: 100px;
}
.lf-promise .lf-eyebrow {
  font-size: 12.5px;
  color: #f4c76b;
}
.lf-promise h3 {
  --tp-color: #00a19a;
  margin-top: 12px;
  font-size: 42px;
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.lf-promise .lf-text {
  margin-top: 16px !important;
  font-size: 16px;
  text-wrap: pretty;
  color: #e4e1f0;
}
.lf-promise-btn {
  margin-top: 26px;
}
.lf-small {
  margin-top: 12px !important;
  font-size: 12.5px;
  font-weight: 500;
  color: #c9c5de;
}
.lf-target {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 22px !important;
  padding: 16px 20px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 14px;
}
.lf-target strong {
  font-size: 48px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #f4c76b;
}
.lf-target small {
  display: block;
  margin-top: 2px;
  font-size: 12.5px;
  font-weight: 500;
  color: #c9c5de;
}
.lf-promise figure {
  justify-self: center;
  text-align: center;
}
.lf-promise img {
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  /* The client's size; the file is the full 1122x1402 artwork, so it stays
     sharp at this size on 2x screens. */
  max-height: 460px;
  margin: 0 auto;
  border-radius: 18px;
}
.lf-promise figcaption {
  margin-top: 12px;
  font-size: 12.5px;
  font-weight: 500;
  color: #c9c5de;
}

/* ── Button ── */
.lf-btn {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  margin-top: 22px;
  padding: 0 24px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #fff;
  text-decoration: none;
  background: #00a19a;
  border-radius: 12px;
  transition: background 0.18s;
}
.lf-btn:hover {
  background: #00857f;
}
.lf-btn span,
.lf-more span {
  display: inline-block;
  transition: transform 0.18s;
}
.lf-btn:hover span,
.lf-more a:hover span {
  transform: translateX(3px);
}
.lf a:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}
.lf .lf-promise a:focus-visible {
  outline-color: #00a19a;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .lf-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 1100px) {
  .lf-offer {
    grid-template-columns: minmax(0, 1fr);
  }
  .lf-price h3,
  .lf-price .lf-text {
    max-width: 590px;
  }
  .lf-promise {
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: 32px;
  }
}
@media (max-width: 760px) {
  .lf-promise {
    grid-template-columns: minmax(0, 1fr);
  }
  .lf-promise img {
    max-height: 340px;
  }
}
@media (max-width: 640px) {
  .lf-inner {
    width: calc(100% - 32px);
    padding: 48px 0 40px;
  }
  .lf-eyebrow--section {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lf h2 {
    font-size: clamp(26px, 8.4vw, 40px);
  }
  .lf-promise h3 {
    font-size: 30px;
  }
  .lf-promise .lf-text {
    font-size: 15px;
  }
  .lf-offer {
    gap: 22px;
    margin-top: 24px;
  }
  .lf-benefits {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding: 26px 22px;
  }
  .lf-price img {
    top: 22px;
    right: 16px;
    width: 83px;
  }
  .lf-price,
  .lf-promise {
    padding: 26px 22px;
  }
  .lf-price .lf-amount {
    font-size: 56px;
  }
  .lf-target strong {
    font-size: 40px;
  }
  .lf-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
}
</style>
