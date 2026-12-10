<template>
  <section class="ho" aria-labelledby="ho-title">
    <div class="wn-inner hm-section">
      <!-- A soft teal tile on the page bg, not a band. -->
      <div class="ho-card">
        <p class="wn-eyebrow">Available now</p>
        <h2 id="ho-title" class="wn-title ho-title">The Founding Homeowners opportunity</h2>
        <p class="wn-text ho-text">
          Join the first million eligible homeowners. Start your home’s Property Passport for the
          one-off founding claim price of £19.99, subject to identity and ownership checks.
        </p>
        <ClaimLink class="hm-btn ho-btn">
          Claim my Property Passport <span aria-hidden="true">→</span>
        </ClaimLink>
      </div>
      <p class="hm-micro ho-micro">
        Your Property Passport supports preparation; it does not guarantee a particular transaction
        outcome.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
</script>

<style scoped>
.ho-card {
  padding: 48px 48px 52px;
  background: #e4f1ed;
  border-radius: 24px;
}
.ho-title {
  font-size: 42px;
}
.ho-text {
  max-width: 760px;
  margin-top: 16px !important;
  font-size: 17px;
  color: #4a4462;
  text-wrap: pretty;
}
.ho-btn {
  margin-top: 30px;
}
.ho-micro {
  max-width: 560px;
  margin-top: 20px !important;
}

@media (max-width: 640px) {
  .ho-card {
    padding: 30px 22px 28px;
    border-radius: 18px;
  }
  .ho-title {
    font-size: clamp(28px, 8.4vw, 36px);
  }
  .ho-text {
    font-size: 15.5px;
  }
  .ho-btn {
    margin-top: 24px;
  }
}
</style>
