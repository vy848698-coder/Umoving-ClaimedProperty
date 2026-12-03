<template>
  <header class="ln-nav">
    <div class="ln-inner">
      <!-- Same lockup as sign-in and sign-up. -->
      <NuxtLink :to="LANDING_PATH" class="ln-brand" aria-label="umovingu home">
        <img src="/op-icons/logo.png" alt="" width="42" height="42" />
        <span>umovingu</span>
      </NuxtLink>

      <!-- Page tabs (Home, Why Now, Product...) go here, between the brand and
           the actions, once the sections they point to exist. -->

      <div class="ln-actions">
        <NuxtLink to="/onboarding/signin" class="ln-link">Sign in</NuxtLink>
        <NuxtLink to="/onboarding/signup" class="ln-link" @click="startFreeAccount">
          Create account
        </NuxtLink>
        <NuxtLink
          to="/onboarding/signup"
          class="ln-join"
          @click="stashOnboardingAction('claim-property')"
        >
          Join the million
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="8 7 17 7 17 16" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { LANDING_PATH, stashOnboardingAction } from '~/utils/appFlow'

// Navbar for the signed-out Founding Homeowners landing page.
const route = useRoute()

// "Join the million" starts a claim; "Create account" is the free account,
// unless the marketing site sent the visitor here to claim (?action=...).
function startFreeAccount() {
  stashOnboardingAction(
    route.query.action === 'claim-property' ? 'claim-property' : 'join-umu',
  )
}
</script>

<style scoped>
.ln-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e0e8e4;
}

.ln-inner {
  width: min(1180px, calc(100% - 48px));
  min-height: 76px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.ln-brand {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  flex-shrink: 0;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: #231d45;
  text-decoration: none;
}
.ln-brand img {
  width: 42px;
  height: 42px;
  object-fit: contain;
}

.ln-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.ln-link,
.ln-join {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 14.5px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  border-radius: 12px;
  transition:
    color 0.18s,
    background 0.18s;
}
.ln-link {
  padding: 0 12px;
  color: #231d45;
}
.ln-link:hover {
  color: #00857f;
}

.ln-join {
  gap: 9px;
  margin-left: 8px;
  padding: 0 18px;
  color: #fff;
  background: #00857f;
}
.ln-join:hover {
  background: #006f6a;
}
.ln-join svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  transition: transform 0.18s;
}
.ln-join:hover svg {
  transform: translate(2px, -2px);
}

.ln-brand:focus-visible,
.ln-link:focus-visible,
.ln-join:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}

/* Big screens - scales with the page below it. */
@media (min-width: 1367px) {
  .ln-inner {
    zoom: var(--wide-zoom, 1);
  }
}

/* Phones: the brand on its own row, the three actions spread under it. */
@media (max-width: 640px) {
  .ln-inner {
    width: calc(100% - 32px);
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 10px 0;
  }
  .ln-brand {
    align-self: flex-start;
    gap: 10px;
    font-size: 20px;
  }
  .ln-brand img {
    width: 34px;
    height: 34px;
  }
  .ln-actions {
    justify-content: space-between;
    gap: 4px;
  }
  .ln-link,
  .ln-join {
    font-size: 13.5px;
  }
  .ln-link {
    padding: 0 4px;
  }
  .ln-link:first-child {
    padding-left: 0;
  }
  .ln-join {
    gap: 6px;
    margin-left: 0;
    padding: 0 12px;
  }
}

/* Narrowest phones (320px): all three still fit on one row. */
@media (max-width: 350px) {
  .ln-link,
  .ln-join {
    font-size: 12px;
  }
  .ln-join {
    padding: 0 10px;
  }
}
</style>
