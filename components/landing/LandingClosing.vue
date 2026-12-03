<template>
  <section class="lc" aria-labelledby="lc-title">
    <div class="lc-inner">
      <p class="lc-eyebrow">Founding Homeowners</p>
      <h2 id="lc-title">Be part of the change</h2>
      <p class="lc-lede">Join the first million. Start with the home you already own.</p>
      <NuxtLink :to="SIGNIN_PATH" class="lc-btn" @click="stashClaimIntent">
        Claim my Property Passport <span aria-hidden="true">→</span>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { SIGNIN_PATH, stashClaimIntent } from '~/utils/appFlow'
</script>

<style scoped>
.lc {
  background: #edf5f1;
}
.lc-inner {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  padding: 72px 0;
  text-align: center;
}
.lc p,
.lc h2 {
  margin: 0;
}

.lc-eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #007a74;
}
.lc-eyebrow::before {
  content: '';
  width: 7px;
  height: 7px;
  background: #d69a2d;
  border-radius: 1px;
  transform: rotate(45deg);
}
.lc h2 {
  margin-top: 12px;
  font-size: 64px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  text-wrap: balance;
}
.lc-lede {
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

.lc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  margin-top: 24px;
  padding: 0 24px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #fff;
  text-decoration: none;
  background: #00857f;
  border-radius: 12px;
  transition: background 0.18s;
}
.lc-btn:hover {
  background: #006f6a;
}
.lc-btn span {
  transition: transform 0.18s;
}
.lc-btn:hover span {
  transform: translateX(3px);
}
.lc-btn:focus-visible {
  outline: 2px solid #00857f;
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
