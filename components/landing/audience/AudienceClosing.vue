<template>
  <!-- Centred on the page background, like the other site pages' closings
       (FoundingClosing.vue). -->
  <section class="ho" aria-labelledby="ho-title">
    <div class="wn-inner ho-inner">
      <p class="wn-eyebrow">Available now</p>
      <h2 id="ho-title" class="ho-title">
        {{ title }} <TypedPhrase v-if="typed" :text="typed" flow />
      </h2>
      <p class="wn-text ho-text">{{ text }}</p>
      <ClaimLink class="hm-btn ho-btn">
        Claim my Property Passport <span aria-hidden="true">→</span>
      </ClaimLink>
      <p class="hm-micro ho-micro">
        Your Property Passport supports preparation; it does not guarantee a particular transaction
        outcome.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
// The closing call to claim, on a "Who it's for" page.
import ClaimLink from '~/components/landing/ClaimLink.vue'

defineProps<{
  title: string
  /** The headline's teal ending, typed in after the title. */
  typed?: string
  text: string
}>()
</script>

<style scoped>
.ho-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 8px;
  padding-bottom: 88px;
  text-align: center;
}
/* One line on laptops and up, as the other closings (1200px+: the longest,
   Sellers', needs about 1150px). */
.ho-title {
  margin-top: 12px !important;
  font-size: 54px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  white-space: nowrap;
  color: #231d45;
}
.ho-text {
  max-width: 680px;
  margin-top: 16px !important;
  text-wrap: pretty;
}
.ho-btn {
  margin-top: 28px;
}
.ho-micro {
  max-width: 560px;
  margin-top: 18px !important;
  text-wrap: balance;
}

@media (max-width: 1199px) {
  .ho-title {
    white-space: normal;
    text-wrap: balance;
  }
}
@media (max-width: 640px) {
  .ho-inner {
    padding-top: 0;
    padding-bottom: 56px;
  }
  .ho-title {
    font-size: clamp(30px, 9.6vw, 44px);
  }
}
</style>
