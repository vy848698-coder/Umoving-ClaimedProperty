<template>
  <header ref="nav" class="ln-nav" @keydown.esc="closeAll">
    <div class="ln-inner">
      <!-- Same lockup as sign-in and sign-up. -->
      <SiteNavLink to="#top" class="ln-brand" aria-label="umovingu home">
        <img src="/op-icons/umu-mark.png" alt="" width="42" height="36" />
        <span>umovingu</span>
      </SiteNavLink>

      <!-- The client's tabs, in the client's order. -->
      <nav class="ln-tabs" aria-label="Main navigation">
        <SiteNavLink
          v-for="tab in SITE_TABS"
          :key="tab.label"
          :to="tab.to"
          :aria-current="isCurrent(tab.to) ? 'page' : undefined"
        >
          {{ tab.label }}
        </SiteNavLink>

        <div ref="audience" class="ln-audience">
          <button
            type="button"
            class="ln-audience-btn"
            :aria-expanded="audienceOpen"
            aria-controls="ln-audience-list"
            @click="audienceOpen = !audienceOpen"
          >
            Who it’s for
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          <div v-show="audienceOpen" id="ln-audience-list" class="ln-audience-list">
            <SiteNavLink
              v-for="tab in AUDIENCE_TABS"
              :key="tab.label"
              :to="tab.to"
              @click="audienceOpen = false"
            >
              {{ tab.label }}
            </SiteNavLink>
          </div>
        </div>
      </nav>

      <div class="ln-actions">
        <NuxtLink :to="SIGNIN_PATH" class="ln-link">Sign in</NuxtLink>
        <NuxtLink :to="SIGNUP_PATH" class="ln-link" @click="startFreeAccount">
          Create account
        </NuxtLink>
        <!-- On sign-in / sign-up / Join the Million it is the client's "Join
             the million" (the founding sign-up); everywhere else a claim,
             which starts at sign-up. -->
        <NuxtLink
          v-if="onAccount"
          :to="JOIN_PATH"
          class="ln-join"
          @click="stashClaimIntent"
        >
          Join the million
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="8 7 17 7 17 16" />
          </svg>
        </NuxtLink>
        <ClaimLink v-else class="ln-join">
          Claim passport
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="8 7 17 7 17 16" />
          </svg>
        </ClaimLink>

        <!-- Tablets and phones: the tabs move in here, then the two text links. -->
        <button
          ref="menuButton"
          type="button"
          class="ln-menu-btn"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="menuOpen"
          aria-controls="ln-menu"
          @click="menuOpen = !menuOpen"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path :d="menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'" />
          </svg>
        </button>
      </div>
    </div>

    <nav v-show="menuOpen" id="ln-menu" class="ln-menu" aria-label="Mobile navigation">
      <SiteNavLink
        v-for="tab in SITE_TABS"
        :key="tab.label"
        :to="tab.to"
        :aria-current="isCurrent(tab.to) ? 'page' : undefined"
        @click="menuOpen = false"
      >
        {{ tab.label }}
      </SiteNavLink>
      <p class="ln-menu-label">Who it’s for</p>
      <SiteNavLink
        v-for="tab in AUDIENCE_TABS"
        :key="tab.label"
        :to="tab.to"
        class="ln-menu-sub"
        @click="menuOpen = false"
      >
        {{ tab.label }}
      </SiteNavLink>
      <NuxtLink :to="SIGNIN_PATH" class="ln-menu-account">Sign in</NuxtLink>
      <NuxtLink :to="SIGNUP_PATH" class="ln-menu-account" @click="startFreeAccount">
        Create account
      </NuxtLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import {
  JOIN_PATH,
  LANDING_PATH,
  SIGNIN_PATH,
  SIGNUP_PATH,
  stashClaimIntent,
  stashOnboardingAction,
} from '~/utils/appFlow'
import { AUDIENCE_TABS, SITE_TABS } from '~/utils/landingSections'

// Navbar of the public site (the client's tabs, 2026-12-08), in the app's own
// font and colours. Also on the sign-in, sign-up and Join the Million pages,
// as in the client's site (2026-12-09).
const route = useRoute()

const ACCOUNT_PAGES = [SIGNIN_PATH, SIGNUP_PATH, JOIN_PATH]
const onAccount = computed(() => ACCOUNT_PAGES.includes(route.path.replace(/\/+$/, '')))

// The tab of the page you're on: Home on the home page, otherwise the tab
// whose own page this is (Why Now, ...).
function isCurrent(to: string): boolean {
  const path = route.path.replace(/\/+$/, '') || '/'
  return to === '#top' ? path === LANDING_PATH : to === path
}

const nav = ref<HTMLElement | null>(null)
const audience = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const menuOpen = ref(false)
const audienceOpen = ref(false)

function closeAll() {
  audienceOpen.value = false
  if (!menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}

function closeOnOutsideTap(e: PointerEvent) {
  const target = e.target as Node
  if (!nav.value?.contains(target)) menuOpen.value = false
  if (!audience.value?.contains(target)) audienceOpen.value = false
}
onMounted(() => document.addEventListener('pointerdown', closeOnOutsideTap))
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeOnOutsideTap))

// "Claim passport" starts a claim; "Create account" is the free account,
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

/* Wider than the page below: the client's seven tabs need the room. */
.ln-inner {
  width: min(1320px, calc(100% - 48px));
  min-height: 76px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.ln-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  flex-shrink: 0;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: #231d45;
  text-decoration: none;
}
.ln-brand img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.ln-tabs {
  display: flex;
  align-items: center;
}
.ln-tabs > a,
.ln-audience-btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 9px;
  /* The client's website nav colours (navy, teal on hover). */
  font-family: inherit;
  /* Same size and weight as before the client's tabs (15px bold). */
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  color: #201b3e;
  text-decoration: none;
  border-radius: 12px;
  transition: color 0.18s;
}
.ln-tabs > a:hover,
.ln-tabs > a[aria-current],
.ln-audience-btn:hover,
.ln-audience-btn[aria-expanded='true'] {
  color: #007c79;
}

/* ── Who it's for ── */
.ln-audience {
  position: relative;
}
.ln-audience-btn {
  gap: 4px;
  background: none;
  border: 0;
  cursor: pointer;
}
.ln-audience-btn svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.18s;
}
.ln-audience-btn[aria-expanded='true'] svg {
  transform: rotate(180deg);
}
.ln-audience-list {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  display: grid;
  min-width: 190px;
  padding: 6px;
  background: #fff;
  border: 1px solid #e0e8e4;
  border-radius: 14px;
  box-shadow: 0 16px 32px rgba(35, 29, 69, 0.12);
}
.ln-audience-list a {
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 0 12px;
  font-size: 14.5px;
  font-weight: 700;
  color: #231d45;
  text-decoration: none;
  border-radius: 9px;
}
.ln-audience-list a:hover {
  color: #007c79;
  background: #f3f2ef;
}

.ln-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.ln-link,
.ln-join {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  border-radius: 12px;
  transition:
    color 0.18s,
    background 0.18s;
}
.ln-link {
  padding: 0 10px;
  color: #201b3e;
}
.ln-link:hover {
  color: #007c79;
}

.ln-join {
  gap: 8px;
  margin-left: 8px;
  padding: 0 18px;
  font-size: 14.5px;
  color: #fff;
  background: #00857f;
}
.ln-join:hover {
  background: #006f6a;
}
.ln-join svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.18s;
}
.ln-join:hover svg {
  transform: translate(2px, -2px);
}

.ln-nav a:focus-visible,
.ln-nav button:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}

/* Narrower laptops (1280px): a touch more compact so all seven tabs fit. */
@media (min-width: 1260px) and (max-width: 1349px) {
  /* Width stays the page's (24px margins), so the logo and button line up
     with every section below; the tabs still fit. */
  .ln-inner {
    gap: 10px;
  }
  .ln-tabs > a,
  .ln-audience-btn {
    padding: 0 7px;
    font-size: 14px;
  }
  .ln-link {
    padding: 0 7px;
    font-size: 14px;
  }
  .ln-join {
    padding: 0 14px;
  }
}

/* Big screens - scales with the page below it. */
@media (min-width: 1367px) {
  .ln-inner {
    zoom: var(--wide-zoom, 1);
  }
}

.ln-menu-btn,
.ln-menu {
  display: none;
}

/* Laptops narrower than 1366px: the tabs fold into the menu. */
@media (max-width: 1259px) {
  .ln-inner {
    width: min(1320px, calc(100% - 48px));
  }
  .ln-tabs {
    display: none;
  }
  .ln-menu-btn {
    display: grid;
    place-items: center;
    width: 40px;
    height: 44px;
    /* Lines the icon, not its tap area, up with the page edge. */
    margin-right: -8px;
    padding: 0;
    color: #231d45;
    background: transparent;
    border: 0;
    border-radius: 10px;
    cursor: pointer;
  }
  .ln-menu-btn svg {
    width: 24px;
    height: 24px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.2;
    stroke-linecap: round;
  }
  .ln-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: grid;
    max-height: calc(100dvh - 76px);
    overflow-y: auto;
    padding: 6px 24px 12px;
    background: #fff;
    border-bottom: 1px solid #e0e8e4;
    box-shadow: 0 12px 24px rgba(35, 29, 69, 0.08);
  }
  .ln-menu a {
    display: flex;
    align-items: center;
    min-height: 48px;
    font-size: 16px;
    font-weight: 700;
    color: #231d45;
    text-decoration: none;
    border-top: 1px solid #e0e8e4;
  }
  .ln-menu a:first-child {
    border-top: 0;
  }
  .ln-menu a:hover,
  .ln-menu a[aria-current] {
    color: #007c79;
  }
  .ln-menu-label {
    margin: 0;
    padding: 16px 0 6px;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #00857f;
    border-top: 1px solid #e0e8e4;
  }
  .ln-menu .ln-menu-sub {
    padding-left: 14px;
  }
  .ln-menu-label + a {
    border-top: 0;
  }
  .ln-menu .ln-menu-account {
    display: none;
  }
}

/* Phones: one row - brand, Claim passport, menu. */
@media (max-width: 640px) {
  .ln-inner {
    width: calc(100% - 32px);
    min-height: 64px;
    gap: 8px;
  }
  .ln-brand {
    gap: 8px;
    font-size: 19px;
  }
  .ln-brand img {
    width: 34px;
    height: 34px;
  }
  .ln-link {
    display: none;
  }
  .ln-join {
    gap: 6px;
    min-height: 40px;
    margin-left: 0;
    padding: 0 11px;
    font-size: 13px;
    border-radius: 10px;
  }
  .ln-join svg {
    width: 14px;
    height: 14px;
  }
  .ln-menu {
    max-height: calc(100dvh - 64px);
    padding: 6px 16px 12px;
  }
  .ln-menu .ln-menu-account {
    display: flex;
  }
}

/* Narrowest phones: the mark alone stands for the brand. */
@media (max-width: 350px) {
  .ln-brand span {
    display: none;
  }
}
</style>
