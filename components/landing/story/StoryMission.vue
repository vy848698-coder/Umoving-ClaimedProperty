<template>
  <!-- The bigger mission closes the page, centred on the page background like
       the Why Now and Product closings. -->
  <section class="sm" aria-labelledby="sm-title">
    <div class="wn-inner sm-inner">
      <p class="wn-eyebrow">A bigger mission</p>
      <h2 id="sm-title" class="sm-title">
        One day, every home will have a <TypedPhrase text="Property Passport" />
      </h2>
      <p class="wn-text sm-text">
        We believe every property deserves a permanent record, every homeowner deserves control over
        their information, and every future owner deserves to inherit its story.
      </p>
      <p class="sm-lede">We’re building that future, one home at a time.</p>
      <ClaimLink class="sm-btn">
        Claim my Property Passport <span aria-hidden="true">↗</span>
      </ClaimLink>
      <SiteNavLink :to="siteLink('Product')" class="wn-link sm-link">
        See the Property Passport <span aria-hidden="true">→</span>
      </SiteNavLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { siteLink } from '~/utils/landingSections'
</script>

<style scoped>
/* Same look as the Why Now closing (WhyClosing.vue). */
.sm-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 32px;
  padding-bottom: 80px;
  text-align: center;
}
/* One line on laptops and up; wraps on smaller screens. */
.sm-title {
  margin-top: 12px !important;
  font-size: 46px;
  white-space: nowrap;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  text-wrap: balance;
  color: #231d45;
}
.sm-text {
  max-width: 720px;
  margin-top: 18px !important;
  text-wrap: pretty;
}
.sm-lede {
  margin-top: 10px !important;
  font-size: 16.5px;
  font-weight: 700;
  color: #231d45;
}

.sm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  margin-top: 28px;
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
.sm-btn:hover {
  background: #00857f;
}
.sm-btn span {
  transition: transform 0.18s;
}
.sm-btn:hover span {
  transform: translate(2px, -2px);
}

.sm-link {
  margin-top: 20px;
}

@media (max-width: 1180px) {
  .sm-title {
    white-space: normal;
  }
}

@media (max-width: 640px) {
  .sm-inner {
    padding-top: 16px;
    padding-bottom: 56px;
  }
  .sm-title {
    font-size: clamp(30px, 9.2vw, 42px);
  }
  .sm-lede {
    font-size: 15.5px;
  }
  .sm-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
  .sm-link {
    font-size: 14.5px;
  }
}
</style>
