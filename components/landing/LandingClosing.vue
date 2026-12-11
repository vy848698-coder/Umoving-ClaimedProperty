<template>
  <section class="lc" aria-labelledby="lc-title">
    <div class="lc-inner">
      <p class="lc-eyebrow">Founding Homeowners</p>
      <h2 id="lc-title">There will only ever be <TypedPhrase text="one first million" /></h2>
      <p class="lc-lede">
        <strong>Anyone can follow. Not everyone can be first.</strong>
        Give your home something it’s never had before. A permanent Property Passport that stays
        with it for generations. Exclusive founding offer: £19.99, one payment.
      </p>
      <ClaimLink class="lc-btn">
        Become a Founding Homeowner <span aria-hidden="true">→</span>
      </ClaimLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import ClaimLink from '~/components/landing/ClaimLink.vue'
</script>

<style scoped>
.lc {
  background: #edf5f1;
}
.lc-inner {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0;
  text-align: center;
}
.lc p,
.lc h2 {
  margin: 0;
}

.lc-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.lc h2 {
  margin: 12px auto 0;
  /* One line on laptops and up, as in the client's sample. */
  font-size: 54px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  text-wrap: balance;
}
.lc-lede {
  max-width: 860px;
  margin: 16px auto 0 !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

.lc-lede strong {
  font-weight: 800;
  color: #231d45;
}

.lc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 54px;
  margin-top: 28px;
  padding: 0 30px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #fff;
  text-decoration: none;
  background: #00a19a;
  border-radius: 12px;
  transition: background 0.18s;
}
.lc-btn:hover {
  background: #00857f;
}
.lc-btn span {
  transition: transform 0.18s;
}
.lc-btn:hover span {
  transform: translateX(3px);
}
.lc-btn:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .lc-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 640px) {
  .lc-inner {
    width: calc(100% - 32px);
    padding: 52px 0;
  }
  .lc-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lc h2 {
    font-size: clamp(32px, 11vw, 52px);
  }
  .lc-btn {
    width: 100%;
    gap: 8px;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
}
</style>
