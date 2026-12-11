<template>
  <section class="ph" aria-labelledby="ph-title">
    <div class="wn-inner ph-inner">
      <div class="ph-copy">
        <p class="wn-eyebrow">The Property Passport</p>
        <h1 id="ph-title" class="ph-title">
          <span>Your home has a story.</span>
          <!-- Three lines, to stand as tall as the artwork beside it. -->
          <em><TypedPhrase :text="TYPED" flow /></em>
        </h1>
        <p class="ph-lede">
          Every document. Every improvement. Every investment. One permanent record that grows with
          your home and stays with it, whoever owns it.
        </p>
        <div class="ph-actions">
          <a href="#inside" class="ph-more" @click.exact="scrollToSection">
            Explore your Passport <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <PassportArt />
    </div>
  </section>
</template>

<script setup lang="ts">
import PassportArt from '~/components/landing/PassportArt.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { scrollToSection } from '~/utils/landingSections'

// The line break splits the teal half over two lines (TypedPhrase flow
// keeps it).
const TYPED = 'Now it has\na passport'
</script>

<style scoped>
.ph-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 56px;
  padding: 48px 0 72px;
}

.ph-title {
  margin-top: 14px !important;
  font-size: 62px;
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: #231d45;
}
.ph-title span,
.ph-title em {
  display: block;
}
.ph-title em {
  font-style: normal;
  white-space: pre-line;
  color: #00a19a;
}

.ph-lede {
  max-width: 560px;
  margin-top: 22px !important;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
  color: #231d45;
  text-wrap: pretty;
}

.ph-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 28px;
}
.ph-more span {
  transition: transform 0.18s;
}
.ph-more {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 48px;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #00a19a;
  text-decoration: none;
  border-radius: 6px;
  transition: color 0.18s;
}
.ph-more:hover {
  color: #00857f;
}
.ph-more:hover span {
  transform: translateY(2px);
}

/* Smaller laptops. */
@media (min-width: 1181px) and (max-width: 1366px) {
  .ph-inner {
    gap: 44px;
  }
  .ph-title {
    font-size: 58px;
  }
}

/* Narrow laptops and tablets: copy above, artwork below. */
@media (max-width: 1180px) {
  .ph-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
}

@media (max-width: 640px) {
  .ph-inner {
    gap: 32px;
    padding: 36px 0 52px;
  }
  .ph-title {
    margin-top: 12px !important;
    font-size: clamp(32px, 10vw, 44px);
    line-height: 1.1;
  }
  .ph-lede {
    margin-top: 20px !important;
    font-size: 16.5px;
  }
}
</style>
