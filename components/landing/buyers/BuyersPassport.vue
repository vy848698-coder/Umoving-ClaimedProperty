<template>
  <!-- The closing: the orange Buyer Passport, coming soon. Copy beside the
       art on the page background, like the hero; no card. -->
  <section class="bp" aria-labelledby="bp-title">
    <div class="wn-inner bp-inner">
      <div class="bp-copy">
        <p class="wn-eyebrow">Coming soon</p>
        <h2 id="bp-title" class="wn-title">Meet your future Buyer Passport</h2>
        <p class="wn-text bp-text">
          The green Property Passport belongs to the home. The orange Buyer Passport is about you.
          We’re building a separate, private way to prepare for buying your next home, bringing
          together relevant personal information when you choose to share it. The Buyer Passport is
          coming soon. You can register for free today.
        </p>
        <FreeAccountLink class="hm-btn bp-btn">
          Register for free <span aria-hidden="true">→</span>
        </FreeAccountLink>
        <p class="hm-micro bp-micro">
          Availability and coverage will vary. Information does not replace independent professional
          advice or checks.
        </p>
      </div>
      <img
        class="bp-art"
        src="/landing/buyer-passport.webp"
        alt="Existing orange Buyer Passport artwork with white pedestal and transparent background"
        width="308"
        height="336"
        loading="lazy"
        decoding="async"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import FreeAccountLink from '~/components/landing/FreeAccountLink.vue'
</script>

<style scoped>
.bp-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  align-items: center;
  gap: 48px;
  padding-top: 8px;
  padding-bottom: 88px;
}
.bp-text {
  max-width: 700px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}
.bp-btn {
  margin-top: 28px;
}
.bp-micro {
  max-width: 560px;
  margin-top: 16px !important;
}
.bp-art {
  justify-self: center;
  width: min(100%, 300px);
  height: auto;
  filter: drop-shadow(0 26px 30px rgba(120, 50, 10, 0.16));
}

@media (max-width: 900px) {
  .bp-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .bp-art {
    grid-row: 1;
    width: min(70%, 240px);
  }
}
@media (max-width: 640px) {
  .bp-inner {
    padding-top: 0;
    padding-bottom: 56px;
  }
  .bp-text {
    font-size: 15.5px;
  }
}
</style>
