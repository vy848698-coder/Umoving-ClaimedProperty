<template>
  <SignupScreen eyebrow="Founding Homeowners" class="join">
    <template #title>
      Your home. <span class="join-accent">Your founding place</span>
    </template>

    <template #intro>
      Give your home a lasting digital record. Join the first million eligible
      homeowners and make your place in property history.
    </template>

    <template #art>
      <div class="join-art">
        <img
          src="/landing/certificate.webp"
          alt="Sample Founding Homeowner Certificate"
          class="join-cert"
          width="1000"
          height="698"
        />
        <img
          src="/signin/passport.webp"
          alt="Property Passport"
          width="490"
          height="759"
        />
      </div>
    </template>

    <template #extras>
      <div class="join-offer">
        <div class="join-price">
          <strong>£29.99</strong>
          <div>
            <p class="join-price-title">One-off founding price</p>
            <p class="join-price-text">
              Only paid when you claim your Property Passport. Eligibility and
              verification apply.
            </p>
          </div>
        </div>
        <div class="join-more">
          <ul class="join-benefits">
            <li v-for="benefit in benefits" :key="benefit">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {{ benefit }}
            </li>
          </ul>
          <div class="join-pitch">
            <p class="join-pitch-kicker">Own a home?</p>
            <p class="join-pitch-title">
              Join the million and help change home moving.
            </p>
          </div>
        </div>
      </div>
    </template>
  </SignupScreen>
</template>

<script setup lang="ts">
import SignupScreen from '~/components/auth/SignupScreen.vue'
import { stashOnboardingAction } from '~/utils/appFlow'

// Sign-up page for Founding Homeowners: the same form and account flow as
// /onboarding/signup, with the founding offer beside it.
definePageMeta({
  title: 'Join the Million | UmovingU',
  middleware: 'guest',
})

const benefits = [
  'Property Passport',
  'Permanent Founder Number',
  'Founding certificate',
]

// Goes on to the property claim, like every "Join the million" button, even
// when the page is opened from a shared link.
onMounted(() => stashOnboardingAction('claim-property'))
</script>

<style scoped>
.join-accent {
  display: block;
  color: #00a19a;
}

/* Column widths follow the two pictures' proportions, so they come out about
   the same height at any size. */
.join-art {
  display: grid;
  grid-template-columns: minmax(0, 2.05fr) minmax(0, 1fr);
  align-items: center;
  gap: 7%;
}
.join-art img {
  display: block;
  width: 100%;
  height: auto;
}
.join-art .join-cert {
  border-radius: 6px;
  box-shadow: 0 8px 22px rgba(20, 30, 60, 0.18);
}

.join-offer {
  grid-column: 1 / -1;
  min-width: 0;
}
.join-price {
  display: flex;
  align-items: center;
  gap: 20px;
}
.join-price strong {
  flex-shrink: 0;
  font-size: 36px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #231d45;
}
.join-price-title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: #00857f;
}
.join-price-text {
  margin: 3px 0 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.5;
  text-wrap: balance;
  color: #635f7b;
}
/* The benefits, with the pitch in the space to their right. */
.join-more {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 18px;
}
.join-pitch {
  flex: 1;
  min-width: 0;
}
.join-pitch-kicker {
  margin: 0;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #e07a1f;
}
.join-pitch-title {
  max-width: 10em;
  margin: 3px 0 0;
  font-size: 15px;
  font-weight: 800;
  line-height: 1.35;
  text-wrap: balance;
  color: #231d45;
}
.join-benefits {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 13.5px;
  font-weight: 700;
  color: #231d45;
}
.join-benefits li {
  display: flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}
.join-benefits svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: #00857f;
}

/* Beside the form: larger, with one benefit per row, so the offer fills the
   column down to the end of the form. */
@media (min-width: 881px) and (orientation: landscape) {
  .join-price strong {
    font-size: 44px;
  }
  .join-price-title {
    font-size: 17px;
  }
  .join-price-text {
    font-size: 14.5px;
  }
  .join-benefits {
    gap: 14px;
    font-size: 16px;
  }
  .join-more {
    gap: 52px;
    margin-top: 24px;
  }
  .join-pitch-title {
    font-size: 19px;
  }
}
@media (min-width: 881px) and (max-width: 1099px) and (orientation: landscape) {
  .join-price {
    gap: 16px;
  }
  .join-price strong {
    font-size: 34px;
  }
  .join-price-title {
    font-size: 15px;
  }
  .join-benefits {
    font-size: 14px;
  }
  .join-more {
    gap: 24px;
  }
  .join-pitch-title {
    font-size: 15px;
  }
}

@media (max-width: 600px) {
  /* Full width, so the pictures start on the same left edge as the text. */
  .join :deep(.signup-passports) {
    max-width: none;
  }
  .join-price {
    gap: 14px;
  }
  .join-price strong {
    font-size: 34px;
  }
  .join-price-text,
  .join-benefits {
    font-size: 13px;
  }
  .join-more {
    gap: 18px;
    margin-top: 14px;
  }
  .join-pitch-title {
    font-size: 14px;
  }
}
@media (max-width: 380px) {
  /* The pitch drops under the benefits when it has no room beside them. */
  .join-more {
    flex-wrap: wrap;
    gap: 14px;
  }
  .join-pitch {
    flex-basis: 112px;
  }
  .join-pitch-title {
    max-width: none;
  }
  .join-price {
    gap: 12px;
  }
  .join-price strong {
    font-size: 30px;
  }
  .join-price-title {
    font-size: 14px;
  }
}
</style>
