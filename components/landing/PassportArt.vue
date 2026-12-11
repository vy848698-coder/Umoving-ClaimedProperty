<template>
  <!-- The book with three cards of what it keeps, in the client's words
       (the steps and tabs on the Product page). Shared by the Product hero
       and the "Who it's for" heroes so the Passport looks the same on each. -->
  <div class="ph-art pa" role="img" :aria-label="ART_LABEL">
    <span class="ph-glow" aria-hidden="true" />
    <img class="ph-passport pa-book" v-bind="BOOK" />

    <div class="ph-card pa-card pa-story" aria-hidden="true">
      <p class="ph-label">Build its story</p>
      <ul class="pa-bars">
        <li v-for="row in STORY" :key="row.name">
          {{ row.name }}<span class="ph-bar"><i :style="{ width: row.done }" /></span>
        </li>
      </ul>
    </div>

    <div class="ph-card pa-card pa-vault" aria-hidden="true">
      <p class="ph-label">Your Vault</p>
      <ul class="ph-rows">
        <li v-for="doc in VAULT" :key="doc">{{ doc }}<small>In Vault</small></li>
      </ul>
    </div>

    <div class="ph-card pa-card pa-share" aria-hidden="true">
      <p class="ph-label">Manage visibility</p>
      <ul class="ph-rows">
        <li v-for="row in SHARE" :key="row.name">
          {{ row.name }}
          <span class="ph-switch" :class="{ on: row.on }"><i /></span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
const ART_LABEL =
  'The Property Passport, with your Vault, visibility settings and the story of your home'
const BOOK = {
  src: '/landing/product-passport.webp',
  alt: '',
  width: 640,
  height: 698,
  fetchpriority: 'high',
}

// Every word from the client's copy on the Product page: the record's
// sections ("Build its story"), the Vault ("guarantees, records and important
// paperwork") and Manage Visibility. Bar lengths only illustrate.
const STORY = [
  { name: 'Ownership', done: '100%' },
  { name: 'Boundaries', done: '70%' },
  { name: 'Alterations', done: '40%' },
  { name: 'Planning', done: '15%' },
]
const VAULT = ['Guarantees', 'Records', 'Important paperwork']
const SHARE = [
  { name: 'Ownership details', on: true },
  { name: 'Documents', on: false },
  { name: 'History', on: true },
]
</script>

<style scoped>
/* ── Shared art parts ── */
.ph-art {
  position: relative;
}
.ph-glow {
  position: absolute;
  background: transparent;
  pointer-events: none;
}
.ph-passport {
  position: relative;
  display: block;
  height: auto;
  filter: drop-shadow(0 26px 30px rgba(35, 29, 69, 0.16));
}
.ph-card {
  background: #fff;
  border-radius: 18px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.1);
}
.ph-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.ph-bar {
  display: block;
  height: 8px;
  margin-top: 12px;
  background: #e7efec;
  border-radius: 4px;
  overflow: hidden;
}
.ph-bar i {
  display: block;
  height: 100%;
  background: #00a19a;
  border-radius: 4px;
}
.ph-rows {
  display: grid;
  gap: 8px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}
.ph-rows li {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 38px;
  padding: 0 12px;
  font-size: 13px;
  font-weight: 700;
  color: #231d45;
  background: #f5f8f7;
  border-radius: 10px;
}
.ph-rows small {
  margin-left: auto;
  font-size: 11.5px;
  font-weight: 600;
  color: #00a19a;
}
.ph-switch {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
  width: 36px;
  height: 22px;
  margin-left: auto;
  padding: 0 3px;
  background: #d8d6e3;
  border-radius: 999px;
}
.ph-switch i {
  width: 16px;
  height: 16px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.ph-switch.on {
  background: #00a19a;
}
.ph-switch.on i {
  transform: translateX(14px);
}

@keyframes ph-float {
  50% {
    transform: translateY(-10px);
  }
}

/* ── Book with three cards around it ── */
.pa {
  height: 560px;
}
.pa .ph-glow {
  inset: 4% 4%;
}
.pa-book {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 360px;
  margin: -196px 0 0 -180px;
  animation: ph-float 6s ease-in-out infinite;
}
.pa-card {
  position: absolute;
  padding: 18px;
  animation: ph-float 7s ease-in-out infinite;
}
.pa-story {
  top: 24px;
  left: 0;
  width: 230px;
}
.pa-bars {
  display: grid;
  gap: 10px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}
.pa-bars li {
  display: grid;
  grid-template-columns: 84px 1fr;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  font-weight: 700;
  color: #231d45;
}
.pa-bars .ph-bar {
  margin: 0;
}
.pa-vault {
  top: 206px;
  right: 0;
  width: 250px;
  animation-delay: -2s;
}
.pa-share {
  bottom: 20px;
  left: 20px;
  width: 240px;
  animation-delay: -4s;
}

/* Narrow laptops and tablets: the hero stacks, artwork below the copy. */
@media (max-width: 1180px) {
  .ph-art {
    max-width: 620px;
    width: 100%;
    justify-self: center;
  }
}

/* Phones: the book on its own, the three cards listed under it. */
@media (max-width: 640px) {
  .pa {
    display: grid;
    gap: 16px;
    height: auto;
  }
  .pa .ph-glow {
    inset: 0 10% auto;
    height: 300px;
  }
  .pa-book {
    position: relative;
    top: auto;
    left: auto;
    width: min(240px, 70%);
    margin: 0 auto 8px;
  }
  .pa-card {
    position: static;
    width: auto;
    animation: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ph-passport,
  .pa-card {
    animation: none;
  }
}
</style>
