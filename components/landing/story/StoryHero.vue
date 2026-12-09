<template>
  <section class="sh" aria-labelledby="sh-title">
    <div class="wn-inner sh-inner">
      <div class="sh-copy">
        <p class="wn-eyebrow">Our story</p>
        <h1 id="sh-title" class="sh-title">
          <span>Three decades of experience.</span>
          <em>One determination to change things.</em>
        </h1>
        <p class="sh-lede">
          Umovingu was born out of the housing market itself. Not from observing it from the
          outside, but from working within it, understanding its frustrations and challenging the
          way things have always been done.
        </p>
        <div class="sh-actions">
          <ClaimLink class="sh-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
          <a href="#founder" class="sh-more" @click.exact="scrollToSection">
            Read the founder’s letter <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <!-- The founder, and the 32 years behind the story: the home page's
           white card, the photo on a soft tint, the number on its own tile. -->
      <div class="sh-card">
        <div class="sh-person">
          <img
            class="sh-photo"
            src="/Our-story/profile.png"
            alt="Maxine Wilson"
            width="262"
            height="262"
            fetchpriority="high"
          />
          <div>
            <p class="sh-name">Maxine Wilson</p>
            <p class="sh-role">Founder &amp; CEO, Umovingu</p>
          </div>
        </div>
        <div class="sh-stat">
          <p class="sh-num">32</p>
          <div>
            <p class="sh-stat-title">Years in property.</p>
            <p class="sh-stat-text">
              Experience across estate agency, new homes and business ownership.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import { scrollToSection } from '~/utils/landingSections'
</script>

<style scoped>
/* Copy and founder card split the row, as in the Why Now and Product heroes. */
.sh-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
  padding: 56px 0 72px;
}

.sh-title {
  margin-top: 14px !important;
  font-size: 48px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: #231d45;
  text-wrap: balance;
}
.sh-title span,
.sh-title em {
  display: block;
}
.sh-title em {
  font-style: normal;
  color: #007a74;
}

.sh-lede {
  max-width: 600px;
  margin-top: 24px !important;
  padding-left: 16px;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
  color: #231d45;
  border-left: 3px solid #00a19a;
  text-wrap: pretty;
}

.sh-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 32px;
}
.sh-btn {
  display: inline-flex;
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
.sh-btn:hover {
  background: #006f6a;
}
.sh-btn span,
.sh-more span {
  transition: transform 0.18s;
}
.sh-btn:hover span {
  transform: translateX(3px);
}
.sh-more {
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
.sh-more:hover {
  color: #00857f;
}
.sh-more:hover span {
  transform: translateY(2px);
}

/* ── Founder card ── */
.sh-card {
  padding: 12px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.09);
}
.sh-person {
  display: flex;
  align-items: center;
  gap: 26px;
  padding: 26px 28px;
  background: radial-gradient(circle at 20% 50%, #ffffff 0, #edf5f2 70%);
  border-radius: 16px;
}
.sh-photo {
  flex: none;
  display: block;
  width: 132px;
  height: 132px;
  /* The photo arrives on a dark square; only its round crop is shown. */
  border-radius: 50%;
  box-shadow: 0 14px 22px rgba(20, 58, 60, 0.18);
}
.sh-name {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #231d45;
}
.sh-role {
  margin-top: 4px !important;
  font-size: 14.5px;
  font-weight: 600;
  color: #55506e;
}

.sh-stat {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 26px;
  padding: 26px 28px 24px;
}
.sh-num {
  font-size: 96px;
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.06em;
  color: #007a74;
}
.sh-stat-title {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #231d45;
}
.sh-stat-text {
  margin-top: 6px !important;
  font-size: 14.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
  text-wrap: pretty;
}

@media (max-width: 1100px) {
  .sh-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-top: 40px;
  }
  .sh-copy {
    max-width: 640px;
  }
}
@media (max-width: 640px) {
  .sh-inner {
    gap: 32px;
    padding-top: 28px;
  }
  .sh-title {
    font-size: clamp(30px, 8.8vw, 40px);
  }
  .sh-lede {
    font-size: 16px;
  }
  .sh-btn {
    width: 100%;
    justify-content: center;
    padding: 0 8px;
    font-size: clamp(13.5px, 4.2vw, 15px);
  }
  .sh-card {
    padding: 8px;
    border-radius: 18px;
  }
  .sh-person {
    gap: 18px;
    padding: 18px;
    border-radius: 13px;
  }
  .sh-photo {
    width: 88px;
    height: 88px;
  }
  .sh-name {
    font-size: 20px;
  }
  .sh-role {
    font-size: 13.5px;
  }
  .sh-stat {
    gap: 18px;
    padding: 20px 14px 16px;
  }
  .sh-num {
    font-size: 64px;
  }
  .sh-stat-title {
    font-size: 18px;
  }
  .sh-stat-text {
    font-size: 13.5px;
  }
}
</style>
