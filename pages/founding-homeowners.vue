<template>
  <div class="fhp-root">
    <LandingNav />

    <!-- Redesign in progress (client sample, 2026-12-03): navbar and footer
         first, then the hero and the sections below it. The footer is
         AppFooter, mounted in app.vue. -->
    <main class="fhp-main"></main>
  </div>
</template>

<script setup lang="ts">
import LandingNav from "~/components/landing/LandingNav.vue";
import { stashOnboardingAction } from "~/utils/appFlow";

definePageMeta({
  title: "Become a Founding Homeowner",
  // Now the site's landing page for signed-out visitors (client request,
  // 2026-09-28 — see utils/appFlow.ts LANDING_PATH). An already-signed-in
  // visitor lands here too (deep link from the marketing site's "Claim my
  // property" / "Join UMU" links) and goes to their account hub instead of
  // straight into a form (2026-09-29 — see middleware/founding-guest.ts).
  middleware: "founding-guest",
});

// The marketing site links here with ?action=claim-property or
// ?action=join-umu (client request, 2026-09-29) — stashed now so it
// survives the signup/verification page loads that follow.
const route = useRoute();
stashOnboardingAction(route.query.action as string | undefined);
</script>

<style scoped>
/* Fills the space above the footer (.app is a flex column). */
.fhp-root {
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
  color: #231d45;
  background: #f8faf9;
  font-family:
    "Plus Jakarta Sans",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Inter,
    system-ui,
    sans-serif;
  -webkit-font-smoothing: antialiased;
}

.fhp-main {
  flex: 1;
  min-height: 420px;
}
</style>
