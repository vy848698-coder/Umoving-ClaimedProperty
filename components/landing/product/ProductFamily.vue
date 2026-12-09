<template>
  <section class="pf" aria-labelledby="pf-title">
    <div class="wn-inner pf-inner">
      <div class="pf-card">
        <div class="pf-copy">
          <h2 id="pf-title">One home. More possibilities.</h2>
          <p class="wn-text">
            Our growing family of Buyer, Landlord and Tenant Passports will open new ways to manage
            your property journey. Future products are planned, with separate pricing where
            applicable.
          </p>
          <ul class="pf-family" aria-label="Planned Passports">
            <li v-for="item in FAMILY" :key="item.label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
              {{ item.label }}
              <small>Planned</small>
            </li>
          </ul>
        </div>
        <ClaimLink class="pf-btn">
          Claim my Property Passport <span aria-hidden="true">→</span>
        </ClaimLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'

const FAMILY = [
  { label: 'Buyer Passport', icon: 'M4 21V10l8-6 8 6v11M9 21v-6h6v6' },
  { label: 'Landlord Passport', icon: 'M8 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 11l9 9M16 16l2-2M18 18l2-2' },
  { label: 'Tenant Passport', icon: 'M6 3h12v18H6zM9 12l3-2.6 3 2.6v3.6H9zM9.5 6h5' },
]
</script>

<style scoped>
.pf-inner {
  padding-top: 0;
}

/* The home page's card, laid out as one row: words, then the button. */
.pf-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 48px;
  padding: 32px 36px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.08);
}
.pf-copy {
  max-width: 760px;
}
.pf-card h2 {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: #231d45;
}
.pf-card .wn-text {
  margin-top: 8px;
  font-size: 15px;
}

.pf-family {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}
.pf-family li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px 8px 10px;
  font-size: 14px;
  font-weight: 700;
  color: #231d45;
  background: #f3f2ef;
  border-radius: 10px;
}
.pf-family svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: #00857f;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pf-family small {
  font-size: 11px;
  font-weight: 700;
  color: #635f7b;
}

.pf-btn {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 10px;
  min-height: 52px;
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
.pf-btn:hover {
  background: #006f6a;
}
.pf-btn span {
  transition: transform 0.18s;
}
.pf-btn:hover span {
  transform: translateX(3px);
}

@media (max-width: 900px) {
  .pf-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
}
@media (max-width: 640px) {
  .pf-card {
    padding: 24px 22px;
    border-radius: 18px;
  }
  .pf-card h2 {
    font-size: 23px;
  }
  .pf-btn {
    justify-content: center;
    width: 100%;
    font-size: 15px;
  }
}
</style>
