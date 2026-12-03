<template>
  <div class="fhp-root">
    <LandingNav />

    <!-- Built from the client's sample (2026-12-03). The footer is AppFooter,
         mounted in app.vue. -->
    <main class="fhp-main">
      <LandingHero />
      <LandingTicker label="Founding Homeowners campaign" :items="campaign" :seconds="26" />
      <LandingTrust />
      <LandingTicker
        label="Industry collaboration and verification"
        :items="credibility"
        :seconds="38"
        slim
      />
      <LandingRelease />
      <LandingJourney />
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
import LandingHero from "~/components/landing/LandingHero.vue";
import LandingJourney from "~/components/landing/LandingJourney.vue";
import LandingNav from "~/components/landing/LandingNav.vue";
import LandingProducts from "~/components/landing/LandingProducts.vue";
import LandingRelease from "~/components/landing/LandingRelease.vue";
import LandingTicker from "~/components/landing/LandingTicker.vue";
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

const campaign = [
  { title: "1,000,000", text: "Founding places", sub: "Once they’re gone, they’re gone" },
  { title: "One home.", text: "One evolving", sub: "property record" },
  { title: "Your control.", text: "Choose what you", sub: "want to share" },
];
const credibility = [
  { text: "Industry collaboration for a more connected property market." },
  { text: "Helping shape the future of home buying and selling." },
  { text: "Registered ownership checked against official records." },
  { text: "Identity and ownership checked separately." },
];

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
}
</style>
