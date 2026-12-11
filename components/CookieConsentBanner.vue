<template>
  <Transition name="ccb-slide">
    <div v-if="consent === null" class="ccb-banner" role="dialog" aria-live="polite" aria-label="Cookie preferences">
      <p class="ccb-text">
        We use essential cookies to run umovingu, and a small number of non-essential ones.
        <NuxtLink to="/legal/cookies" class="ccb-link">Learn more</NuxtLink>
      </p>
      <div class="ccb-actions">
        <button class="ccb-btn ccb-btn--ghost" type="button" @click="rejectNonEssential">
          Necessary only
        </button>
        <button class="ccb-btn ccb-btn--primary" type="button" @click="accept">
          Accept all
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
// Security/launch review finding #10 (2026-11-14): shown once, on every
// page, until a choice is recorded (see composables/useCookieConsent.ts).
const { consent, accept, rejectNonEssential } = useCookieConsent()
</script>

<style scoped>
.ccb-banner {
  position: fixed;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 2000;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  border-radius: 14px;
  background: #231d45;
  color: #ffffff;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
}

.ccb-text {
  flex: 1 1 240px;
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
}

.ccb-link {
  color: #00a19a;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.ccb-actions {
  display: flex;
  gap: 8px;
  flex: 0 0 auto;
}

.ccb-btn {
  border: none;
  border-radius: 9px;
  padding: 9px 14px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.ccb-btn--ghost {
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.35);
}

.ccb-btn--primary {
  background: var(--brand-alt-aqua, #00a19a);
  color: #ffffff;
}

.ccb-slide-enter-active,
.ccb-slide-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.ccb-slide-enter-from,
.ccb-slide-leave-to {
  transform: translateY(16px);
  opacity: 0;
}

/* Phones: text on top, two equal buttons under it. The text's 240px basis is
   a width in the row layout; stacked, it became a 240px height and left a big
   empty gap, so it is reset here. */
@media (max-width: 600px) {
  .ccb-banner {
    flex-direction: column;
    align-items: stretch;
  }

  .ccb-text {
    flex: none;
  }

  .ccb-btn {
    flex: 1;
    min-height: 44px;
  }
}

/* Brand hover: aqua buttons darken to #00857f. */
.ccb-btn--primary:hover:not(:disabled) {
  background: #00857f;
}
</style>

<!-- Not scoped: the banner floats over the bottom of the page, so while it is
     showing the page gets that much extra room to scroll. Otherwise the last
     links ("Create an account" on sign-in) can't be reached until a choice is
     made. -->
<style>
body:has(.ccb-banner)::after {
  content: '';
  display: block;
  height: 104px;
  background: #f3f2ef;
}
@media (max-width: 600px) {
  body:has(.ccb-banner)::after {
    height: 162px;
  }
}
</style>
