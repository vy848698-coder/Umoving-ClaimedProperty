<template>
  <section class="wh" aria-labelledby="wh-title">
    <div class="wn-inner wh-inner">
      <p class="wn-eyebrow">Why now</p>
      <!-- One sentence per line, so neither question breaks mid-thought. -->
      <h1 id="wh-title" class="wh-title">
        <span>We’ve owned homes for generations.</span>
        <em>Why are we still losing their stories?</em>
      </h1>

      <!-- Side by side on laptops, so the hero isn't one narrow column with
           half the width left empty (as on the client's page). -->
      <div class="wh-body">
        <p class="wh-lede">
          Thousands spent on improvements. Years of ownership. Documents scattered across drawers,
          emails and filing cabinets.
        </p>
        <div class="wh-more">
          <p class="wn-text">
            Yet when we need to know something about our most valuable asset, we’re often left
            searching for answers. Your home deserves a permanent record every day you own it.
          </p>
          <a href="#chaos-clarity" class="wn-link wh-link" @click.exact="scrollToSection">
            See how preparation changes the journey <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { scrollToSection } from '~/utils/landingSections'
</script>

<style scoped>
.wh-inner {
  padding: 56px 0 72px;
}

.wh-title {
  margin-top: 16px !important;
  font-size: min(60px, 4.4vw);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.045em;
  color: #231d45;
}
.wh-title span,
.wh-title em {
  display: block;
  text-wrap: balance;
}
.wh-title em {
  font-style: normal;
  color: #007a74;
}

.wh-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 56px;
  margin-top: 36px;
}
.wh-lede {
  max-width: 600px;
  font-size: 22px;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: #231d45;
}
.wh-more {
  max-width: 600px;
  /* Lines its first line up with the lede's. */
  padding-top: 5px;
}
.wh-link {
  margin-top: 18px;
}

@media (max-width: 1100px) {
  .wh-title {
    font-size: clamp(40px, 5.6vw, 56px);
  }
}

/* Tablets and phones: one column. */
@media (max-width: 900px) {
  .wh-body {
    grid-template-columns: minmax(0, 640px);
    gap: 18px;
    margin-top: 24px;
  }
  .wh-more {
    padding-top: 0;
  }
}

@media (max-width: 640px) {
  .wh-inner {
    padding: 32px 0 48px;
  }
  .wh-title {
    margin-top: 12px !important;
    font-size: clamp(32px, 9.6vw, 44px);
    line-height: 1.1;
    letter-spacing: -0.04em;
  }
  .wh-lede {
    font-size: 19px;
  }
  .wh-link {
    font-size: 14.5px;
  }
}
</style>
