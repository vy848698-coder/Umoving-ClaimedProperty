<template>
  <section class="pz" aria-labelledby="pz-title">
    <div class="wn-inner pz-inner">
      <p class="wn-eyebrow">Your home. Your record</p>
      <h2 id="pz-title" class="pz-title">
        Everything about your home<br />
        Finally, <TypedPhrase text="where it belongs" />
      </h2>
      <p class="wn-text pz-lede">
        Start building your Property Passport today. One-off founding offer: £19.99.
      </p>
      <ClaimLink class="pz-btn">
        Claim my Property Passport <span aria-hidden="true">→</span>
      </ClaimLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
</script>

<style scoped>
/* Same look as the Why Now closing (WhyClosing.vue). */
.pz-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 80px;
  text-align: center;
}
/* Two lines on laptops and up; each wraps on smaller screens. */
.pz-title {
  margin-top: 12px !important;
  font-size: 46px;
  white-space: nowrap;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: #231d45;
}
.pz-lede {
  max-width: 720px;
  margin-top: 16px !important;
}

.pz-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  margin-top: 26px;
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
.pz-btn:hover {
  background: #00857f;
}
.pz-btn span {
  transition: transform 0.18s;
}
.pz-btn:hover span {
  transform: translateX(3px);
}

@media (max-width: 1180px) {
  .pz-title {
    white-space: normal;
    text-wrap: balance;
  }
}

@media (max-width: 640px) {
  .pz-inner {
    padding-bottom: 56px;
  }
  .pz-title {
    font-size: clamp(30px, 9.6vw, 44px);
  }
  .pz-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
}
</style>
