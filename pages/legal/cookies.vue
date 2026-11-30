<template>
  <LegalPage
    greeting="No tracking nonsense"
    title="Cookie Policy"
    :title-lines="['Cookie', 'Policy']"
    lede="The small set of cookies umovingu uses, what each one is for, how long it lasts, and how to turn the optional ones off."
    :meta="meta"
    :glance="glance"
    :sections="sections"
    contact-title="Questions about a cookie?"
    contact-sub="Email us about any specific cookie and we will explain it."
    fineprint="umovingu Limited · ICO registration ZC111880"
  >
    <section id="what-are-cookies" class="lgp-sec">
      <h2><span class="lgp-num">01</span>What are cookies</h2>
      <p>
        Cookies are small text files placed on your device when you visit a website. umovingu uses
        cookies to make the site function correctly and to understand how it is being used. We do not
        use cookies to serve advertising or to track you across other websites.
      </p>
    </section>

    <section id="cookies-we-use" class="lgp-sec">
      <h2><span class="lgp-num">02</span>Cookies we use</h2>
      <div class="lgp-table" role="table" aria-label="Cookies we use">
        <div class="lgp-table-row lgp-table-head" role="row">
          <div role="columnheader">Cookie</div>
          <div role="columnheader">Category</div>
          <div role="columnheader">Purpose</div>
          <div role="columnheader">Duration</div>
        </div>
        <div v-for="c in cookieRows" :key="c.name" class="lgp-table-row" role="row">
          <div role="cell"><code>{{ c.name }}</code></div>
          <div role="cell"><span class="lgp-tag" :class="{ ana: c.analytics }">{{ c.analytics ? 'Analytics' : 'Essential' }}</span></div>
          <div role="cell">{{ c.purpose }}</div>
          <div role="cell">{{ c.duration }}</div>
        </div>
      </div>
      <p class="lgp-callout">
        <Icon name="i-lucide-info" />
        <span>Essential cookies cannot be disabled. Analytics cookies are only set if you consent.</span>
      </p>
    </section>

    <section id="third-party" class="lgp-sec">
      <h2><span class="lgp-num">03</span>Third-party cookies</h2>
      <p>
        Google Analytics sets cookies on our behalf. Their privacy policy is at
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">policies.google.com/privacy</a>.
        You can opt out of Google Analytics across all websites using the Google Analytics opt-out
        add-on at
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">tools.google.com/dlpage/gaoptout</a>.
        We do not use advertising network cookies.
      </p>
    </section>

    <section id="your-choices" class="lgp-sec">
      <h2><span class="lgp-num">04</span>Your choices</h2>
      <ul class="lgp-list">
        <li>
          <strong>Cookie banner</strong>: accept or decline analytics cookies when you first visit.
          Change your preference at any time by clearing your cookies and revisiting.
        </li>
        <li>
          <strong>Browser settings</strong>: all modern browsers allow you to block or delete cookies.
          Blocking essential cookies will prevent some features from working.
        </li>
        <li>
          <strong>Contact us</strong>: email
          <a href="mailto:hello@umovingu.io">hello@umovingu.io</a> with any questions about specific cookies.
        </li>
      </ul>
    </section>

    <section id="changes" class="lgp-sec">
      <h2><span class="lgp-num">05</span>Changes to this policy</h2>
      <p>
        We will update this policy if we change the cookies we use. The "last updated" date will reflect
        any changes. If we add new cookie categories, we will reset the consent banner so you can make a
        fresh choice.
      </p>
    </section>
  </LegalPage>
</template>

<script setup lang="ts">
import LegalPage from '~/components/legal/LegalPage.vue'

definePageMeta({ title: 'Cookie Policy · UMovingU' })

const meta = [
  { icon: 'i-lucide-calendar', text: 'Last updated March 2025' },
  { icon: 'i-lucide-megaphone-off', text: 'No advertising' },
  { icon: 'i-lucide-badge-check', text: 'ICO ZC111880' },
]

// Each line restates something in the policy below.
const glance = [
  { icon: 'i-lucide-megaphone-off', strong: 'No advertising cookies.', text: 'We never use ad-network cookies.' },
  { icon: 'i-lucide-eye-off', strong: 'No cross-site tracking', text: 'of you on other websites.' },
  { icon: 'i-lucide-toggle-right', strong: 'Analytics only with consent.', text: 'Essential cookies are the only ones set by default.' },
  { icon: 'i-lucide-user-x', strong: 'IP anonymisation enabled', text: 'on Google Analytics, with no individual-level tracking.' },
]

const sections = [
  { id: 'what-are-cookies', num: '01', title: 'What are cookies' },
  { id: 'cookies-we-use', num: '02', title: 'Cookies we use' },
  { id: 'third-party', num: '03', title: 'Third-party cookies' },
  { id: 'your-choices', num: '04', title: 'Your choices' },
  { id: 'changes', num: '05', title: 'Changes to this policy' },
]

const cookieRows = [
  {
    name: 'u_session',
    analytics: false,
    purpose: 'Maintains your session when logged in. Required for the service to function. Cleared on logout.',
    duration: 'Session',
  },
  { name: 'u_csrf', analytics: false, purpose: 'Cross-site request forgery protection. Security requirement.', duration: 'Session' },
  {
    name: 'u_consent',
    analytics: false,
    purpose: 'Records your cookie consent choices so we do not ask again on every visit.',
    duration: '12 months',
  },
  {
    name: '_ga',
    analytics: true,
    purpose: 'Google Analytics 4. Distinguishes unique users. IP anonymisation enabled. No individual-level tracking.',
    duration: '2 years',
  },
  { name: '_ga_[ID]', analytics: true, purpose: 'Google Analytics 4 session state. Used alongside _ga.', duration: '2 years' },
]
</script>
