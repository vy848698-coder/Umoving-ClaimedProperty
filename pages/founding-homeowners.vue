<template>
  <div class="fhp-root">
    <LandingNav />

    <!-- Content from the client's sample (updated 2026-12-08), in the app's
         own fonts and colours. The footer is AppFooter, mounted in app.vue.
         LandingRelease and LandingJourney left this page in that update; the
         journey belongs on the coming Product page. -->
    <main class="fhp-main">
      <LandingHero />
      <LandingTrust />
      <LandingFounders />
      <LandingProducts />
      <LandingApps />
      <LandingFaq />
      <LandingClosing />
    </main>
  </div>
</template>

<script setup lang="ts">
import LandingApps from "~/components/landing/LandingApps.vue";
import LandingClosing from "~/components/landing/LandingClosing.vue";
import LandingFaq from "~/components/landing/LandingFaq.vue";
import LandingFounders from "~/components/landing/LandingFounders.vue";
import LandingHero from "~/components/landing/LandingHero.vue";
import LandingNav from "~/components/landing/LandingNav.vue";
import LandingProducts from "~/components/landing/LandingProducts.vue";
import LandingTrust from "~/components/landing/LandingTrust.vue";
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
  background: #f3f2ef;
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
}
</style>
