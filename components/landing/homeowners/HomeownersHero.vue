<template>
  <section class="hh" aria-labelledby="hh-title">
    <div class="wn-inner hh-inner">
      <div class="hh-copy">
        <SiteNavLink :to="siteLink('Home')" class="hh-back">
          <span aria-hidden="true">←</span> Back to Umovingu
        </SiteNavLink>
        <p class="wn-eyebrow hh-eyebrow">For homeowners</p>
        <h1 id="hh-title" class="hh-title">
          <span>You own your home.</span>
          <em>Own its story.</em>
        </h1>
        <p class="hh-lede">
          Your home is more than an address. It is years of care, improvements and investment. Give
          its important information a permanent place, whether or not you ever plan to move.
        </p>
        <ClaimLink class="hm-btn hh-btn">
          Claim your Property Passport <span aria-hidden="true">→</span>
        </ClaimLink>
        <p class="hm-micro hh-micro">Founding eligibility and verification apply.</p>
      </div>

      <!-- The client's Passport artwork, with its caption. -->
      <figure class="hh-art">
        <img
          src="/landing/product-passport.webp"
          alt="Property Passport artwork"
          width="640"
          height="698"
          fetchpriority="high"
          decoding="async"
        />
        <figcaption>Property Passport · Available now</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { siteLink } from '~/utils/landingSections'
</script>

<style scoped>
.hh-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: 48px;
  padding: 40px 0 88px;
}

.hh-back {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 40px;
  font-size: 15px;
  font-weight: 700;
  color: #00857f;
  text-decoration: none;
  border-radius: 6px;
}
.hh-back span {
  transition: transform 0.18s;
}
.hh-back:hover {
  color: #006f6a;
}
.hh-back:hover span {
  transform: translateX(-3px);
}
.hh-back:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}

.hh-eyebrow {
  margin-top: 28px !important;
}
.hh-title {
  margin-top: 14px !important;
  font-size: 68px;
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.045em;
  color: #231d45;
}
.hh-title span,
.hh-title em {
  display: block;
}
.hh-title em {
  font-style: normal;
  color: #007a74;
}

.hh-lede {
  max-width: 580px;
  margin-top: 26px !important;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
  text-wrap: pretty;
}

.hh-btn {
  margin-top: 34px;
}
.hh-micro {
  margin-top: 14px !important;
}

/* The book stands on its own plinth; no card behind it. */
.hh-art {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
}
.hh-art img {
  display: block;
  width: min(100%, 400px);
  height: auto;
  filter: drop-shadow(0 26px 30px rgba(20, 58, 60, 0.16));
}
.hh-art figcaption {
  margin-top: 22px;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}

@media (max-width: 1100px) {
  .hh-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-top: 32px;
  }
  .hh-copy {
    max-width: 660px;
  }
  .hh-art img {
    width: min(100%, 340px);
  }
}
@media (max-width: 640px) {
  .hh-inner {
    gap: 32px;
    padding: 24px 0 56px;
  }
  .hh-eyebrow {
    margin-top: 20px !important;
  }
  .hh-title {
    font-size: clamp(38px, 11.4vw, 52px);
  }
  .hh-lede {
    margin-top: 20px !important;
    font-size: 16px;
  }
  .hh-btn {
    margin-top: 28px;
  }
  .hh-art img {
    width: min(78%, 300px);
  }
  .hh-art figcaption {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
}
</style>
