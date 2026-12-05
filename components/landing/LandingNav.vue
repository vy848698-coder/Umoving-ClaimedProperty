<template>
  <header ref="nav" class="ln-nav" @keydown.esc="closeMenu">
    <div class="ln-inner">
      <!-- Same lockup as sign-in and sign-up. -->
      <a href="#top" class="ln-brand" aria-label="umovingu, top of page" @click.exact="scrollToSection">
        <img src="/op-icons/logo.png" alt="" width="42" height="42" />
        <span>umovingu</span>
      </a>

      <nav class="ln-tabs" aria-label="On this page">
        <a
          v-for="section in LANDING_SECTIONS"
          :key="section.id"
          :href="`#${section.id}`"
          :aria-current="section.id === current ? 'location' : undefined"
          @click.exact="scrollToSection"
        >
          {{ section.label }}
        </a>
      </nav>

      <div class="ln-actions">
        <NuxtLink to="/onboarding/signin" class="ln-link">Sign in</NuxtLink>
        <NuxtLink to="/onboarding/signup" class="ln-link" @click="startFreeAccount">
          Create account
        </NuxtLink>
        <NuxtLink :to="JOIN_PATH" class="ln-join">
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
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path :d="menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'" />
          </svg>
        </button>
      </div>
    </div>

    <nav v-show="menuOpen" id="ln-menu" class="ln-menu" aria-label="Menu">
      <a
        v-for="section in LANDING_SECTIONS"
        :key="section.id"
        :href="`#${section.id}`"
        @click.exact="openFromMenu"
      >
        {{ section.label }}
      </a>
      <NuxtLink to="/onboarding/signin" class="ln-menu-account">Sign in</NuxtLink>
      <NuxtLink to="/onboarding/signup" class="ln-menu-account" @click="startFreeAccount">
        Create account
      </NuxtLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { JOIN_PATH, stashOnboardingAction } from '~/utils/appFlow'
import { LANDING_SECTIONS, scrollToSection } from '~/utils/landingSections'

// Navbar for the signed-out Founding Homeowners landing page.
const route = useRoute()

const nav = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const menuOpen = ref(false)

function closeMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}

function closeOnOutsideTap(e: PointerEvent) {
  if (!nav.value?.contains(e.target as Node)) menuOpen.value = false
}
onMounted(() => document.addEventListener('pointerdown', closeOnOutsideTap))
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeOnOutsideTap))

function openFromMenu(event: MouseEvent) {
  menuOpen.value = false
  scrollToSection(event)
}

// The tab of the section crossing the middle of the window.
const current = ref('')
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) current.value = target.id
        else if (current.value === target.id) current.value = ''
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  )
  for (const { id } of LANDING_SECTIONS) {
    const section = document.getElementById(id)
    if (section) observer.observe(section)
  }
})
onBeforeUnmount(() => observer?.disconnect())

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

.ln-tabs {
  display: flex;
  gap: 4px;
}
.ln-tabs a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 11px;
  /* The client's website nav colours (navy, teal on hover), a touch larger. */
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  color: #201b3e;
  text-decoration: none;
  border-radius: 12px;
  transition: color 0.18s;
}
.ln-tabs a:hover,
.ln-tabs a[aria-current] {
  color: #007c79;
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
  /* Same size and weight as the tabs. */
  font-size: 15px;
  font-weight: 700;
  color: #201b3e;
}
.ln-link:hover {
  color: #007c79;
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
.ln-tabs a:focus-visible,
.ln-link:focus-visible,
.ln-join:focus-visible,
.ln-menu-btn:focus-visible,
.ln-menu a:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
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

/* Tablets: the tabs fold into the menu. */
@media (max-width: 1160px) {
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
  }
  .ln-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: grid;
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
  }
  .ln-menu a + a {
    border-top: 1px solid #e0e8e4;
  }
  .ln-menu .ln-menu-account {
    display: none;
  }
}

/* Phones: one row - brand, Join the million, menu. */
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
  .ln-actions {
    gap: 4px;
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
