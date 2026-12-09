<template>
  <section class="ch" aria-labelledby="ch-title">
    <div class="wn-inner ch-inner">
      <div class="ch-copy">
        <p class="wn-eyebrow">Contact</p>
        <h1 id="ch-title" class="ch-title">
          <span>Let's start a</span>
          <em>conversation.</em>
        </h1>
        <p class="ch-lede">
          Whether you're curious about Umovingu, need a little help with your Property Passport or
          want to be part of what's next, we'd love to hear from you.
        </p>
        <a href="#message" class="ch-more" @click.exact="scrollToSection">
          Tell us what's on your mind <span aria-hidden="true">↓</span>
        </a>
      </div>

      <!-- The client's "email us directly" block, given the hero's other half
           in place of their chat-bubble art: the home page's white card with
           the address on a soft tint, media enquiries on their own row. -->
      <div class="ch-card">
        <div class="ch-main">
          <p class="ch-label">Prefer to email us directly?</p>
          <a class="ch-email" href="mailto:hello@umovingu.io">hello@umovingu.io</a>
        </div>
        <div class="ch-press">
          <p class="ch-label">Media enquiries</p>
          <a class="ch-press-email" href="mailto:press@openproperty.io">press@openproperty.io</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { scrollToSection } from '~/utils/landingSections'
</script>

<style scoped>
/* Copy and email card split the row, as in the other site pages' heroes. */
.ch-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
  padding: 56px 0 24px;
}

.ch-title {
  margin-top: 14px !important;
  font-size: 56px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.045em;
  color: #231d45;
}
.ch-title span,
.ch-title em {
  display: block;
}
.ch-title em {
  font-style: normal;
  color: #007a74;
}

.ch-lede {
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

.ch-more {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  margin-top: 22px;
  font-size: 15px;
  font-weight: 700;
  color: #231d45;
  text-decoration: none;
  border-radius: 6px;
}
.ch-more span {
  transition: transform 0.18s;
}
.ch-more:hover {
  color: #00857f;
}
.ch-more:hover span {
  transform: translateY(2px);
}

/* ── Email card ── */
.ch-card {
  padding: 12px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.09);
}
.ch-main {
  padding: 30px 30px 32px;
  background: radial-gradient(circle at 20% 50%, #ffffff 0, #edf5f2 70%);
  border-radius: 16px;
}
.ch-label {
  font-size: 14.5px;
  font-weight: 700;
  color: #55506e;
}
.ch-email,
.ch-press-email {
  display: inline-block;
  font-weight: 800;
  color: #007a74;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  overflow-wrap: anywhere;
  border-radius: 6px;
  transition: color 0.18s;
}
.ch-email {
  margin-top: 10px;
  font-size: 32px;
  letter-spacing: -0.03em;
}
.ch-email:hover,
.ch-press-email:hover {
  color: #005d58;
}
.ch-press {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 16px;
  padding: 22px 30px 18px;
}
.ch-press-email {
  font-size: 16px;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
}

@media (max-width: 1100px) {
  .ch-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-top: 40px;
  }
  .ch-copy {
    max-width: 640px;
  }
}
@media (max-width: 640px) {
  .ch-inner {
    gap: 32px;
    padding-top: 28px;
    padding-bottom: 8px;
  }
  .ch-title {
    font-size: clamp(34px, 10vw, 44px);
  }
  .ch-lede {
    font-size: 16px;
  }
  .ch-card {
    padding: 8px;
    border-radius: 18px;
  }
  .ch-main {
    padding: 22px 18px 24px;
    border-radius: 13px;
  }
  .ch-label {
    font-size: 13.5px;
  }
  .ch-email {
    font-size: clamp(21px, 6.6vw, 28px);
  }
  .ch-press {
    flex-direction: column;
    padding: 18px 18px 14px;
  }
  .ch-press-email {
    font-size: 15px;
  }
}
</style>
