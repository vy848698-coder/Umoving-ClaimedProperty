<template>
  <section class="wz" aria-labelledby="wz-title">
    <div class="wn-inner wz-inner">
      <h2 id="wz-title" class="wz-title">You own your home. <TypedPhrase text="Own its story" /></h2>
      <p class="wn-text wz-lede">
        Build your home’s permanent record. Be ready for whatever comes next. Be among the first.
      </p>
      <ClaimLink class="wz-btn">
        Claim my Property Passport <span aria-hidden="true">↗</span>
      </ClaimLink>
      <SiteNavLink :to="siteLink('Product')" class="wn-link wz-link">
        See the Property Passport in action <span aria-hidden="true">→</span>
      </SiteNavLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { siteLink } from '~/utils/landingSections'
</script>

<style scoped>
/* Same look as the home page's closing (LandingClosing.vue), minus its band. */
.wz-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 80px;
  text-align: center;
}
.wz-title {
  font-size: 54px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  text-wrap: balance;
  color: #231d45;
}
.wz-lede {
  max-width: 720px;
  margin-top: 16px !important;
}

.wz-btn {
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
.wz-btn:hover {
  background: #00857f;
}
.wz-btn span {
  transition: transform 0.18s;
}
.wz-btn:hover span {
  transform: translate(2px, -2px);
}

.wz-link {
  margin-top: 20px;
}

@media (max-width: 640px) {
  .wz-inner {
    padding-bottom: 56px;
  }
  .wz-title {
    font-size: clamp(30px, 9.6vw, 44px);
  }
  .wz-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
  .wz-link {
    font-size: 14.5px;
  }
}
</style>
