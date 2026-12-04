<template>
  <section id="founding-release" class="lr" aria-labelledby="lr-title">
    <div class="lr-inner">
      <p class="lr-eyebrow lr-eyebrow--section">The founding release</p>
      <h2 id="lr-title">Own a home? Start its story today</h2>
      <p class="lr-lede">
        Your car has a logbook. Why should your most valuable asset be any different? Build your
        home’s record as you live in it, not just when you decide to sell.
      </p>

      <!-- Price and what comes with it -->
      <div class="lr-offer">
        <article class="lr-price">
          <img src="/founder/founder-seal.png" alt="" width="340" height="334" loading="lazy" />
          <p class="lr-eyebrow">The founding million</p>
          <p class="lr-amount">£29.99</p>
          <h3>First million. One founding price</h3>
          <p class="lr-text">
            Claim your Property Passport for £29.99 and receive lifetime core access with no
            recurring subscription. Includes initial identity and ownership checks. Additional
            services may cost extra. Once the first million eligible claims are reached, the
            founding offer closes.
          </p>
          <NuxtLink :to="JOIN_PATH" class="lr-btn">
            Become a Founding Homeowner <span aria-hidden="true">→</span>
          </NuxtLink>
        </article>
        <div class="lr-benefits">
          <article v-for="item in benefits" :key="item.label">
            <p class="lr-eyebrow">{{ item.label }}</p>
            <h3>{{ item.title }}</h3>
            <p class="lr-text">{{ item.text }}</p>
          </article>
        </div>
      </div>

      <!-- The hero's "Discover founding rewards" links here. -->
      <article id="founding-promise" class="lr-panel lr-navy lr-promise">
        <div>
          <p class="lr-eyebrow">The Founding Homeowner promise</p>
          <h3>Your home should give you more</h3>
          <p class="lr-text">
            You don’t need to be moving to benefit. Claim your home, build its digital record and
            discover a growing world of homeowner savings and benefits. Your personal Founding
            Rewards wallet will track the value you actually receive and the additional rewards you
            unlock as you prepare your Passport.
          </p>
          <p class="lr-small">
            Proposed offer: £60 of qualifying future benefits, not cash or an investment return.
            Delivery partner, eligibility, funding and expiry still to be agreed before launch.
          </p>
          <ClaimLink class="lr-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
        </div>
        <div class="lr-figures">
          <p class="lr-label">One-off founding price</p>
          <p class="lr-amount">£29.99</p>
          <p class="lr-label">Proposed additional rewards</p>
          <p class="lr-amount">£60</p>
          <p class="lr-note">At least twice your founding price (proposed)</p>
        </div>
      </article>

      <article class="lr-panel lr-wallet">
        <div>
          <p class="lr-eyebrow">Your future wallet · Sample</p>
          <h3>Being first pays off</h3>
          <p class="lr-text">
            See your savings grow, track your benefits and unlock additional rewards as you build
            your home’s record. Your actual rewards and redemption history will be private to your
            signed-in account.
          </p>
          <NuxtLink :to="JOIN_PATH" class="lr-btn">
            Join the million today <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
        <div class="lr-navy lr-sample">
          <p class="lr-label">Founding Rewards · Illustration</p>
          <div class="lr-balances">
            <p>Example savings unlocked<strong>£24.50</strong></p>
            <p>Proposed rewards target<strong>£60</strong></p>
          </div>
          <div class="lr-bar" aria-hidden="true"><span /></div>
          <p class="lr-small">41% of illustrative target · Not a live balance</p>
          <p class="lr-status">
            <strong>Founding Homeowner</strong>Personal founder status · Certificate linked
          </p>
        </div>
      </article>

      <div class="lr-future">
        <article class="lr-navy lr-reform">
          <div>
            <p class="lr-eyebrow">The future is taking shape</p>
            <h3>Don’t wait until you’re moving</h3>
            <p class="lr-text">
              The Government has announced its intention to legislate for digital property logbooks and
              sales packs to become standard in property transactions, when parliamentary time allows.
              Start building your home’s record now, rather than gathering everything under pressure
              later.
            </p>
            <a
              href="https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap"
              target="_blank"
              rel="noopener"
            >
              Read the Government’s reform roadmap <span aria-hidden="true">↗</span>
            </a>
            <p class="lr-small">
              Proposed legislation, not a current requirement to buy an umovingu Passport.
            </p>
          </div>
          <img src="/welcome-house.png" alt="" width="480" height="471" loading="lazy" />
        </article>
        <ol class="lr-steps">
          <li v-for="item in steps" :key="item.when">
            <img :src="`/landing/${item.art}.webp`" alt="" loading="lazy" decoding="async" />
            <div>
              <p class="lr-eyebrow">{{ item.when }}</p>
              <h3>{{ item.title }}</h3>
              <p class="lr-text">{{ item.text }}</p>
            </div>
          </li>
        </ol>
      </div>

      <div class="lr-end">
        <div>
          <h3>One home. More possibilities</h3>
          <p class="lr-text">
            Our growing family of Buyer, Landlord and Tenant Passports will open new ways to manage
            your property journey. Future products are planned, with separate pricing where
            applicable.
          </p>
        </div>
        <ClaimLink class="lr-btn">
          Claim my Property Passport <span aria-hidden="true">→</span>
        </ClaimLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { JOIN_PATH } from '~/utils/appFlow'

const benefits = [
  {
    label: '01 / Recognition',
    title: 'Your permanent founder number',
    text: 'A place among the first million, recognised with your Founding Homeowner certificate.',
  },
  {
    label: '02 / Ownership',
    title: 'Your home’s living record',
    text: 'Keep documents, improvements and important information together as your home evolves.',
  },
  {
    label: '03 / Early access',
    title: 'Discover what comes next',
    text: 'Be among the first to explore new umovingu features as they become available.',
  },
  {
    label: '04 / Your voice',
    title: 'Help shape the future',
    text: 'Tell us what matters to you and help improve how people look after and move home.',
  },
]
const steps = [
  {
    when: 'Today',
    art: 'passport',
    title: 'Know what you own',
    text: 'Keep guarantees, certificates, improvements and important documents together. Choose what you share.',
  },
  {
    when: 'Tomorrow',
    art: 'homescore',
    title: 'Get more from your home',
    text: 'Coming soon: HomeScore to explore running costs and potential savings. More homeowner benefits will be revealed as the platform grows.',
  },
  {
    when: 'When you move',
    art: 'story',
    title: 'Be ready before you need to be',
    text: 'Build a record over time, ready to share with your future buyer and property professionals. Checks and updates may still be needed.',
  },
]
</script>

<style scoped>
.lr {
  background: #edf5f1;
  /* Keeps the first line clear of the navbar. */
  scroll-margin-top: 40px;
}
.lr-inner {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0 56px;
}
.lr p,
.lr h2,
.lr h3 {
  margin: 0;
}

/* ── Text ── */
.lr-eyebrow {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #007a74;
}
.lr-eyebrow--section {
  font-size: 12.5px;
  letter-spacing: 0.1em;
}
.lr h2 {
  margin-top: 12px;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.lr h3 {
  margin-top: 8px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.lr-panel h3 {
  margin-top: 10px;
  font-size: 34px;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.lr-lede {
  max-width: 590px;
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.lr-text {
  margin-top: 8px !important;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.lr-panel .lr-text {
  margin-top: 14px !important;
  font-size: 15px;
}
.lr-small,
.lr-label {
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.55;
}
.lr-label {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.lr-amount {
  font-size: 64px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
}

/* ── Cards ── */
/* Solid edge like a thick card, soft shadow - as in the hero. */
.lr-price,
.lr-benefits,
.lr-sample,
.lr-reform,
.lr-steps li {
  border-radius: 22px;
  box-shadow:
    0 6px 0 var(--edge),
    0 22px 34px rgba(20, 58, 60, 0.13);
}
.lr-panel {
  margin-top: 40px;
  border-radius: 22px;
  scroll-margin-top: 100px;
}
.lr-navy {
  color: #fff;
  background: #231d45;
}
.lr-navy .lr-eyebrow,
.lr-navy .lr-amount {
  color: #f4c76b;
}
.lr-navy .lr-text {
  color: #e4e1f0;
}
.lr-navy .lr-small,
.lr-navy .lr-label {
  color: #c9c5de;
}

.lr-offer {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 24px;
  margin-top: 32px;
}
.lr-price {
  --edge: #d9a843;
  position: relative;
  padding: 34px 32px 36px;
  background: linear-gradient(160deg, #fff4d9, #fbdd9b);
}
/* The file is cut off at the top, so it hangs from the card's edge. */
.lr-price img {
  position: absolute;
  top: 0;
  right: 28px;
  width: 112px;
  height: auto;
}
.lr-price .lr-eyebrow {
  color: #6f4706;
}
.lr-price .lr-amount {
  margin-top: 8px;
}
.lr-price h3 {
  font-size: 20px;
}
.lr-price .lr-text {
  max-width: 420px;
  color: #4a4462;
}
.lr-benefits {
  --edge: #c3dad3;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-content: space-evenly;
  gap: 32px 36px;
  padding: 34px 36px;
  background: #fff;
}

.lr-promise {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  align-items: center;
  gap: 48px;
  padding: 44px;
}
.lr-promise .lr-small {
  margin-top: 12px;
}
.lr-figures {
  padding-left: 32px;
  border-left: 1px solid #5a5477;
}
.lr-figures .lr-amount {
  margin: 4px 0 18px;
  font-size: 56px;
}
.lr-figures .lr-amount:nth-of-type(4) {
  margin-bottom: 6px;
}
.lr-note {
  font-size: 13.5px;
  font-weight: 700;
}

.lr-wallet {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 580px;
  align-items: center;
  gap: 56px;
  margin-top: 56px;
}
.lr-sample {
  --edge: #0f0b26;
  padding: 30px 32px;
}
.lr-balances {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 12px 0 14px;
  font-size: 13px;
  font-weight: 500;
  color: #c9c5de;
}
.lr-balances strong {
  display: block;
  margin-top: 4px;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: #f4c76b;
}
.lr-bar {
  height: 6px;
  margin-bottom: 10px;
  background: #4b4662;
  border-radius: 2px;
}
.lr-bar span {
  display: block;
  width: 41%;
  height: 100%;
  background: #55d6c8;
  border-radius: inherit;
}
.lr-status {
  margin-top: 18px !important;
  padding-top: 18px;
  font-size: 12.5px;
  font-weight: 500;
  color: #c9c5de;
  border-top: 1px solid #4b4662;
}
.lr-status strong {
  display: block;
  margin-bottom: 4px;
  font-size: 15px;
  font-weight: 800;
  color: #fff;
}

/* The reform card, then what the record gives you over time */
.lr-future {
  margin-top: 62px;
}
.lr-reform {
  --edge: #0f0b26;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: center;
  gap: 48px;
  padding: 0 44px;
  overflow: hidden;
}
.lr-reform > div {
  padding: 44px 0;
}
/* Stands on the card's bottom edge, which hides where its lawn is cut off. */
.lr-reform img {
  align-self: end;
  width: 100%;
  height: auto;
  margin: 20px 0 -24px;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}
.lr-reform h3 {
  margin-top: 10px;
  font-size: 34px;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.lr-reform .lr-text {
  margin-top: 14px !important;
  font-size: 15px;
}
.lr-reform a {
  display: inline-block;
  margin: 14px 0 12px;
  font-size: 14.5px;
  font-weight: 700;
  color: #f4c76b;
  text-decoration: none;
  border-radius: 4px;
}
.lr-reform a:hover {
  color: #fff;
}

.lr-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin: 30px 0 0;
  padding: 0;
  list-style: none;
}
.lr-steps li {
  --edge: #c3dad3;
  display: grid;
  grid-template: auto auto 1fr / minmax(0, 1fr) 146px;
  column-gap: 10px;
  padding: 24px 24px 28px 26px;
  background: #fff;
}
/* Title beside the picture, text across the full width below. */
.lr-steps div {
  display: contents;
}
.lr-steps img {
  grid-area: 1 / 2 / span 2;
  width: 146px;
  height: 132px;
  object-fit: contain;
}
.lr-steps .lr-eyebrow {
  align-self: end;
  font-size: 12.5px;
}
.lr-steps h3 {
  font-size: 22px;
  line-height: 1.2;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.lr-steps .lr-text {
  grid-column: 1 / -1;
  margin-top: 16px !important;
  font-size: 15.5px;
}
/* The house's and the keys' shadows are cut off at the file's right edge. */
.lr-steps li + li img {
  -webkit-mask-image: linear-gradient(90deg, #000 93%, transparent);
  mask-image: linear-gradient(90deg, #000 93%, transparent);
}
.lr-end {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 40px 0 0;
}
.lr-end h3 {
  margin-top: 0;
  font-size: 20px;
}
.lr-end .lr-text {
  max-width: 560px;
}
.lr-end .lr-btn {
  margin-top: 0;
}

/* ── Button ── */
.lr-btn {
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
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.lr-btn:hover {
  background: #006f6a;
}
.lr-btn span {
  transition: transform 0.18s;
}
.lr-btn:hover span {
  transform: translateX(3px);
}
.lr a:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}
.lr .lr-navy a:focus-visible {
  outline-color: #7be0d5;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .lr-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 1100px) {
  .lr-offer {
    grid-template-columns: minmax(0, 1fr);
  }
  .lr-price .lr-text {
    max-width: 590px;
  }
  .lr-promise,
  .lr-wallet {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .lr-figures {
    padding: 28px 0 0;
    border-top: 1px solid #5a5477;
    border-left: 0;
  }
  .lr-reform {
    grid-template-columns: minmax(0, 1fr) 260px;
    gap: 28px;
    padding: 0 32px;
  }
  .lr-steps {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
  .lr-steps li {
    display: flex;
    align-items: center;
    gap: 24px;
    padding: 20px 24px;
  }
  .lr-steps div {
    display: block;
  }
  .lr-steps img {
    flex-shrink: 0;
    width: 132px;
    height: 120px;
  }
  .lr-steps .lr-text {
    margin-top: 8px !important;
  }
}
@media (max-width: 640px) {
  .lr-inner {
    width: calc(100% - 32px);
    padding: 48px 0 40px;
  }
  .lr-eyebrow--section {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lr h2 {
    font-size: clamp(26px, 8.4vw, 40px);
  }
  .lr-panel h3,
  .lr-reform h3 {
    font-size: 27px;
  }
  .lr-offer {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
    margin-top: 24px;
  }
  .lr-benefits {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding: 26px 22px;
  }
  .lr-price img {
    right: 18px;
    width: 80px;
  }
  .lr-price,
  .lr-promise {
    padding: 26px 22px;
  }
  .lr-reform {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding: 0 22px;
  }
  .lr-reform > div {
    padding: 26px 0 0;
  }
  .lr-reform img {
    justify-self: center;
    width: 250px;
  }
  .lr-wallet,
  .lr-future {
    margin-top: 44px;
  }
  .lr-sample {
    padding: 24px 20px;
  }
  .lr-steps li {
    gap: 16px;
    padding: 20px 18px 20px 16px;
  }
  .lr-steps img {
    width: 88px;
    height: 80px;
  }
  .lr-steps h3 {
    font-size: 19px;
  }
  .lr-steps .lr-text {
    font-size: 14.5px;
  }
  .lr-price .lr-amount {
    font-size: 56px;
  }
  .lr-figures .lr-amount {
    font-size: 46px;
  }
  .lr-end {
    flex-direction: column;
    align-items: stretch;
    gap: 22px;
    padding: 28px 0 0;
  }
  .lr-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
}
</style>
