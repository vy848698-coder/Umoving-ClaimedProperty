<template>
  <!-- Centred on the page background, like the other site pages' closings. -->
  <section class="fz" aria-labelledby="fz-title">
    <div class="wn-inner fz-inner">
      <p class="wn-eyebrow">Project One Million</p>
      <h2 id="fz-title" class="fz-title">One home. <TypedPhrase text="More possibilities" /></h2>
      <p class="wn-text fz-text">
        Discover the Property Passport and our growing family of tools for your property journey.
      </p>
      <div class="fz-actions">
        <ClaimLink class="fd-btn">
          Become a Founding Homeowner <span aria-hidden="true">→</span>
        </ClaimLink>
        <SiteNavLink :to="siteLink('Product')" class="wn-link">
          Get to know Umovingu <span aria-hidden="true">→</span>
        </SiteNavLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import ClaimLink from '~/components/landing/ClaimLink.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { siteLink } from '~/utils/landingSections'
</script>

<style scoped>
.fz-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 8px;
  padding-bottom: 88px;
  text-align: center;
}
.fz-title {
  max-width: 900px;
  margin-top: 12px !important;
  font-size: 54px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  text-wrap: balance;
  color: #231d45;
}
.fz-text {
  max-width: 620px;
  margin-top: 16px !important;
  text-wrap: pretty;
}
.fz-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px 28px;
  margin-top: 28px;
}

@media (max-width: 640px) {
  .fz-inner {
    padding-top: 0;
    padding-bottom: 56px;
  }
  .fz-title {
    font-size: clamp(30px, 9.6vw, 44px);
  }
  .fz-actions {
    width: 100%;
    flex-direction: column;
  }
}
</style>
