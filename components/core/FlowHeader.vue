<template>
  <header class="fh-nav" :class="{ 'fh-nav--wide': wide }">
    <div class="fh-inner">
      <button class="fh-brand" type="button" @click="navigateTo(homePath ?? FLOW_HOME)">
        <img src="/op-icons/umu-mark.png" alt="" class="fh-brand-logo" />
        <span>umovingu</span>
      </button>
      <div class="fh-actions">
        <button class="fh-back" type="button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span class="fh-back-label">Back</span>
        </button>
        <PassportNavButton />
        <ProfileMenu />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import ProfileMenu from '~/components/core/ProfileMenu.vue'
import PassportNavButton from '~/components/core/PassportNavButton.vue'
import { FLOW_HOME } from '~/utils/appFlow'

// Header for the profile and legal pages: brand, Back, and the account menu
// — no app navigation, since the rest of the app is hidden (see
// utils/appFlow.ts). Passport and Profile hide themselves when signed out.
const props = defineProps<{
  // Where the brand goes (default FLOW_HOME).
  homePath?: string
  // Where Back goes when there's no in-app page to return to (default
  // FLOW_HOME).
  backFallback?: string
  // Scale with --wide-zoom (width / 1800, never below 1) like the claim and
  // legal pages, instead of the height-limited --desk-zoom.
  wide?: boolean
}>()

const goBack = useGoBack(() => props.backFallback ?? FLOW_HOME)
</script>

<style scoped>
.fh-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(243, 242, 239, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(35, 29, 69, 0.07);
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.fh-inner {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  min-height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.fh-brand {
  border: 0;
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 13px;
  color: #231d45;
  cursor: pointer;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  flex-shrink: 0;
  font-family: inherit;
}
.fh-brand-logo {
  width: 42px;
  height: 42px;
  object-fit: contain;
}
@media (max-width: 640px) {
  .fh-brand {
    gap: 10px;
    font-size: 20px;
  }
  .fh-brand-logo {
    width: 34px;
    height: 34px;
  }
}
.fh-brand-beta {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #00857f;
  background: rgba(0, 161, 154, 0.1);
  border: 1px solid rgba(0, 161, 154, 0.3);
  border-radius: 6px;
  padding: 2px 7px;
  margin-left: 2px;
}

.fh-actions {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.fh-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #d8e3ee;
  background: #fff;
  color: #0c2342;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.18s, background 0.18s;
}
.fh-back:hover {
  border-color: #bfd1e4;
  background: #f8fbff;
}
.fh-back svg {
  width: 15px;
  height: 15px;
}

/* Big screens - the bar's row scales with the page below it. */
@media (min-width: 1536px) {
  .fh-nav:not(.fh-nav--wide) .fh-inner { zoom: var(--desk-zoom); }
}
@media (min-width: 1367px) {
  .fh-nav--wide .fh-inner { zoom: var(--wide-zoom, 1); }
}

@media (max-width: 640px) {
  .fh-inner {
    width: calc(100% - 32px);
    min-height: 58px;
  }
  .fh-brand-beta {
    display: none;
  }
}

/* At phone widths, Back + Passport + Profile no longer fit alongside the
   full wordmark - the "umovingu" text and the "Back" label were overflowing
   the header and getting clipped off the right edge (Profile unreachable).
   Icon-only brand + icon-only Back recovers the ~90px needed. */
@media (max-width: 480px) {
  /* Hidden visually but kept in the accessibility tree — the wordmark is the
     only name this button has, so display:none would leave it unlabelled. */
  .fh-brand span:not(.fh-brand-beta) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  /* Down to the bare mark both of these shrink below a comfortable tap, so
     they get an explicit box matching the buttons beside them. */
  .fh-brand {
    gap: 0;
    min-width: 42px;
    min-height: 42px;
    justify-content: center;
    margin-left: -8px;
  }
  .fh-back {
    width: 42px;
    padding: 0;
    gap: 0;
    justify-content: center;
  }
  .fh-back-label {
    display: none;
  }
  .fh-actions {
    gap: 8px;
  }
}

/* Narrowest screens (~260-340px, or a narrowed desktop window with its
   scrollbar): brand + Back + Passport + Profile ran past the right edge
   and cut Profile off. Tighter margins and gaps, smaller square buttons. */
@media (max-width: 340px) {
  .fh-inner {
    width: calc(100% - 24px);
    gap: 8px;
  }
  .fh-actions {
    gap: 6px;
  }
  .fh-brand {
    min-width: 36px;
    min-height: 38px;
    margin-left: -4px;
  }
  .fh-back {
    width: 38px;
    height: 38px;
  }
}
</style>
