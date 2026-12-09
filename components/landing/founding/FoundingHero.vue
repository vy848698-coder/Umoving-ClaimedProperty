<template>
  <section class="fh" aria-labelledby="fh-title">
    <div class="wn-inner fh-inner">
      <div class="fh-copy">
        <p class="wn-eyebrow">Project One Million</p>
        <h1 id="fh-title" class="fh-title">One day, every home will have a Property Passport.</h1>
        <p class="fh-lede">
          Why shouldn’t yours be one of the first? Cars have logbooks. People have passports. How
          did we overlook our most valuable asset?
        </p>
        <p class="wn-text fh-text">
          For generations, our homes have been missing a permanent record that belongs to the
          property, not just its current owner.
        </p>
        <p class="wn-text fh-text">
          Be one of the pioneers of a new way to own a home. Your place among the first million is
          yours to keep. Start with the home you already own.
        </p>
        <div class="fh-actions">
          <ClaimLink class="fd-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
          <a href="#offer" class="fh-more" @click.exact="scrollToSection">
            See the founding offer <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <!-- The certificate every founder receives (Recognition, below). Its
           background is the page's own #f3f2ef, so it needs no frame. -->
      <figure class="fh-art">
        <img
          src="/landing/founder-certificate.webp"
          alt="Sample Founding Homeowner certificate with a founder number and gold seal"
          width="1535"
          height="1025"
          fetchpriority="high"
          decoding="async"
        />
        <figcaption>Sample certificate</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { scrollToSection } from '~/utils/landingSections'
</script>

<style scoped>
.fh-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  align-items: center;
  gap: 40px;
  padding: 48px 0 56px;
}

.fh-title {
  margin-top: 14px !important;
  font-size: 50px;
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: #231d45;
  text-wrap: balance;
}
.fh-lede {
  max-width: 580px;
  margin-top: 24px !important;
  padding-left: 16px;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
  color: #231d45;
  border-left: 3px solid #00a19a;
  text-wrap: pretty;
}
.fh-text {
  max-width: 580px;
  margin-top: 14px !important;
  text-wrap: pretty;
}

.fh-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 30px;
}
.fh-more {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  font-size: 15px;
  font-weight: 700;
  color: #231d45;
  text-decoration: none;
  border-radius: 6px;
}
.fh-more:hover {
  color: #00857f;
}
.fh-more span {
  transition: transform 0.18s;
}
.fh-more:hover span {
  transform: translateY(2px);
}

/* The artwork's soft edges run to the column edge; it's pulled out a little
   so the certificate itself, not its glow, lines up with the copy. */
.fh-art {
  margin: 0 -24px 0 0;
  text-align: center;
}
.fh-art img {
  display: block;
  width: 100%;
  height: auto;
}
.fh-art figcaption {
  margin-top: -6px;
  font-size: 12.5px;
  font-weight: 600;
  color: #635f7b;
}

@media (max-width: 1100px) {
  .fh-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding-top: 36px;
  }
  .fh-copy {
    max-width: 660px;
  }
  .fh-art {
    width: min(640px, 100%);
    margin: 0 auto;
  }
}
@media (max-width: 640px) {
  .fh-inner {
    padding: 28px 0 48px;
  }
  .fh-title {
    font-size: clamp(30px, 8.8vw, 40px);
  }
  .fh-lede {
    font-size: 16px;
  }
  .fh-actions {
    margin-top: 24px;
  }
  .fh-more {
    width: 100%;
    justify-content: center;
  }
  .fh-art {
    width: calc(100% + 32px);
    margin: 0 -16px;
  }
}
</style>
