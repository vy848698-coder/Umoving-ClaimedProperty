<template>
  <section id="promise" class="fp" aria-labelledby="fp-title">
    <div class="wn-inner fd-section">
      <article class="fp-panel">
        <div class="fp-copy">
          <p class="fp-eyebrow">The Founding Homeowner promise</p>
          <h2 id="fp-title" class="fp-title">Being first has its rewards.</h2>
          <p class="fp-text">
            You don’t need to be moving to benefit. Your Umovingu Rewards Wallet will bring
            homeowner benefits, rewards and savings together in one place.
          </p>
          <p class="fp-text">
            As a Founding Homeowner, you’ll receive £40 worth of future homeowner benefits as our
            rewards programme rolls out. That’s more than twice your initial £19.99 verification
            cost.
          </p>

          <div class="fp-target">
            <strong>£40</strong>
            <p>
              Future homeowner benefits for founders
              <small>As we roll out · subject to terms</small>
            </p>
          </div>

          <ClaimLink class="fd-btn fp-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
          <p class="fp-small">Rewards programme terms apply.</p>
        </div>

        <!-- The phone rises from the foot of the panel, its wallet in view,
             so the art fills its column instead of floating in space. -->
        <figure class="fp-art">
          <img
            src="/landing/founding-rewards.webp"
            alt="Illustrative Founding Homeowner Rewards Wallet on a smartphone"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Coming soon · Illustrative wallet, not a live balance</figcaption>
        </figure>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
</script>

<style scoped>
.fp {
  scroll-margin-top: 24px;
}
.fp-panel {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  overflow: hidden;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
}

.fp-copy {
  padding: 52px 8px 52px 52px;
}
.fp-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #f4c76b;
}
.fp-title {
  margin-top: 12px !important;
  font-size: 42px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.fp-text {
  max-width: 560px;
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #e4e1f0;
  text-wrap: pretty;
}

/* The £40 on a soft tile rather than under a rule. */
.fp-target {
  display: flex;
  align-items: center;
  gap: 18px;
  max-width: 560px;
  margin-top: 26px;
  padding: 18px 22px;
  background: rgba(255, 255, 255, 0.07);
  border-radius: 14px;
}
.fp-target strong {
  font-size: 52px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.045em;
  color: #f4c76b;
}
.fp-target p {
  font-size: 15px;
  font-weight: 700;
  line-height: 1.4;
}
.fp-target small {
  display: block;
  margin-top: 3px;
  font-size: 12.5px;
  font-weight: 500;
  color: #c9c5de;
}

.fp-btn {
  margin-top: 28px;
}
.fp-small {
  margin-top: 12px !important;
  font-size: 12.5px;
  font-weight: 500;
  color: #c9c5de;
}
.fp a:focus-visible {
  outline-color: #7be0d5;
}

/* ── Wallet art ── */
.fp-art {
  position: relative;
  min-height: 440px;
  margin: 0;
  background: radial-gradient(circle at 50% 70%, #3a3266 0, #2a2352 45%, #231d45 75%);
}
.fp-art img {
  position: absolute;
  left: 50%;
  bottom: -64px;
  width: auto;
  height: calc(100% - 24px);
  max-height: 560px;
  transform: translateX(-50%);
  filter: drop-shadow(0 24px 36px rgba(0, 0, 0, 0.35));
}
.fp-art figcaption {
  position: absolute;
  top: 22px;
  left: 50%;
  padding: 6px 10px;
  white-space: nowrap;
  transform: translateX(-50%);
  font-size: 11.5px;
  font-weight: 700;
  color: #fbf0d8;
  background: rgba(35, 29, 69, 0.82);
  border-radius: 6px;
}

@media (max-width: 1100px) {
  .fp-panel {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  }
  .fp-copy {
    padding: 44px 8px 44px 40px;
  }
  .fp-title {
    font-size: 36px;
  }
}
@media (max-width: 900px) {
  .fp-panel {
    grid-template-columns: minmax(0, 1fr);
  }
  .fp-copy {
    padding: 40px 36px 8px;
  }
  .fp-art {
    min-height: 0;
    height: 380px;
    background: radial-gradient(circle at 50% 100%, #3a3266 0, #2a2352 45%, #231d45 75%);
  }
  .fp-art img {
    top: 56px;
    bottom: auto;
    height: 440px;
  }
  .fp-art figcaption {
    top: 14px;
  }
}
@media (max-width: 640px) {
  .fp-panel {
    border-radius: 18px;
  }
  .fp-copy {
    padding: 30px 22px 4px;
  }
  .fp-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .fp-title {
    font-size: clamp(28px, 8.4vw, 34px);
  }
  .fp-text {
    font-size: 15px;
  }
  .fp-target {
    gap: 14px;
    padding: 16px;
  }
  .fp-target strong {
    font-size: 42px;
  }
  .fp-target p {
    font-size: 14px;
  }
  .fp-art {
    height: 320px;
  }
  .fp-art img {
    top: 50px;
    height: 380px;
  }
}
</style>
