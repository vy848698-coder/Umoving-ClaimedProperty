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

      <!-- The client's chat-bubble art, between the words and the email card
           as in their sample; it says nothing the heading doesn't, so it's
           hidden from screen readers. -->
      <div class="ch-art" aria-hidden="true">
        <img src="/contact-us/chat.webp" alt="" width="640" height="523" />
      </div>

      <!-- The client's "email us directly" block: the home page's white card
           with the address on a soft tint, media enquiries on their own row. -->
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
/* Copy, chat art and email card share the row, as in the client's sample. */
.ch-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) 220px minmax(0, 0.95fr);
  align-items: center;
  gap: 40px;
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

/* ── Chat art: floats gently over a soft teal shadow ── */
.ch-art {
  position: relative;
  padding-bottom: 26px;
}
.ch-art img {
  position: relative;
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 14px 18px rgba(35, 29, 69, 0.14));
  animation: ch-float 5s ease-in-out infinite;
}
.ch-art::after {
  content: '';
  position: absolute;
  left: 12%;
  right: 12%;
  bottom: 0;
  height: 18px;
  background: radial-gradient(closest-side, rgba(0, 161, 154, 0.22), transparent);
  border-radius: 50%;
}
@keyframes ch-float {
  50% {
    transform: translateY(-8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .ch-art img {
    animation: none;
  }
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

/* Tablet: words and art share the first row; the card takes the second. */
@media (max-width: 1180px) {
  .ch-inner {
    grid-template-columns: minmax(0, 1fr) 200px;
    gap: 40px 48px;
    padding-top: 40px;
  }
  .ch-copy {
    max-width: 640px;
  }
  .ch-card {
    grid-column: 1 / -1;
  }
}
@media (max-width: 640px) {
  .ch-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding-top: 28px;
    padding-bottom: 8px;
  }
  .ch-title {
    font-size: clamp(34px, 10vw, 44px);
  }
  /* Phones: the art would only push the email card below the fold. */
  .ch-art {
    display: none;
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
