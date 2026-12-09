<!-- The whole sign-up screen: brand panel on the left, account form on the
     right. Shared by /onboarding/signup and /onboarding/join-the-million, so
     the form and the account flow are the same code on both. The slots replace
     parts of the left panel; left empty they show the sign-up page's own. -->
<template>
  <div class="signup-page">
    <!-- The site navbar, as on the client's account screens (2026-12-09). -->
    <LandingNav />

    <div class="signup-split">
    <button type="button" class="signup-back" @click="goBack">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
      Back
    </button>

    <!-- ── Left brand panel (light) ── -->
    <aside class="signup-aside">
      <div class="signup-aside-top">
        <NuxtLink :to="LANDING_PATH" class="signup-logo">
          <span class="signup-logo-mark"><img src="/op-icons/logo.png" alt="umu" /></span>
          <strong>umovingu</strong>
        </NuxtLink>
        <div class="signup-aside-intro">
          <p class="signup-eyebrow">{{ eyebrow }}</p>
          <p class="signup-tagline">You own the home. Own its story.</p>
        </div>
      </div>

      <div class="signup-aside-body">
        <h1 class="signup-welcome">
          <slot name="title">
            A new way <span class="signup-welcome-accent">to experience homes</span>
          </slot>
        </h1>
        <p class="signup-welcome-sub">
          <slot name="intro">
            Buying, selling, renting or owning? One account brings you closer to a
            growing family of property products.
          </slot>
        </p>

        <figure class="signup-passports">
          <slot name="art">
            <img
              src="/signin/passport-all.webp"
              alt="Property, Landlord, Buyer and Tenant Passports"
              width="1381"
              height="689"
            />
            <figcaption>
              One home. Many passports. More possibilities coming soon.
            </figcaption>
          </slot>
        </figure>

        <div class="signup-extras">
          <slot name="extras">
            <div class="signup-note">
              <p class="signup-note-title">One account. More possibilities.</p>
              <p class="signup-note-text">
                Access your available property tools and continue where you left
                off.
              </p>
            </div>

            <FounderPromo
              title="Join the million and help change home moving."
              :show-link="false"
              class="signup-founder-promo"
            />
          </slot>
        </div>
      </div>

      <p class="signup-aside-foot">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        End-to-end encrypted. Your data stays yours.
      </p>
    </aside>

    <!-- ── Right form panel (light) ── -->
    <main class="signup-main">
      <div class="signup-main-inner">
        <div class="signup-form-head">
          <h2 class="signup-form-title">Create your account</h2>
          <p class="signup-form-sub">A few details and you're in.</p>
        </div>

        <form class="auth-form signup-panel" @submit.prevent="handleSubmit">

          <div v-if="isCollaboratorInvite" class="invite-banner">
            You've been invited to collaborate on a Property Passport. Create
            your account with this email to get access automatically.
          </div>

          <div v-if="formError" class="error-banner">{{ formError }}</div>

          <!-- Email -->
          <div class="form-field">
            <label class="form-label">Email address</label>
            <div class="form-input-wrap">
              <span class="form-input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <input ref="emailInput" v-model="form.email" type="email" placeholder="you@example.com" class="form-input with-icon" autocomplete="email" />
            </div>
          </div>

          <!-- Password -->
          <div class="form-field">
            <label class="form-label">Password</label>
            <div class="form-input-wrap">
              <span class="form-input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="At least 8 characters" class="form-input with-icon with-action" autocomplete="new-password" />
              <button type="button" class="form-input-action" @click="showPassword = !showPassword">
                <svg v-if="showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Full name -->
          <div class="form-field">
            <label class="form-label">Full name</label>
            <div class="form-input-wrap">
              <span class="form-input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input v-model="form.fullName" type="text" placeholder="Jane Smith" class="form-input with-icon" autocomplete="name" />
            </div>
          </div>

          <!-- Mobile (optional) -->
          <div class="form-field optional">
            <label class="form-label">Mobile number <span class="opt">optional</span></label>
            <PhoneInput v-model="form.mobile" />
            <div class="form-help">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>We only text you about <strong>your Passport</strong>, never marketing.</span>
            </div>
          </div>

          <!-- Postcode (optional) -->
          <div class="form-field optional">
            <label class="form-label">Postcode <span class="opt">optional</span></label>
            <div v-if="selectedAddress" class="address-selected-row">
              <div class="address-selected-body">
                <div class="address-selected-line1">{{ selectedAddress.line1 }}</div>
                <div class="address-selected-line2">{{ selectedAddress.line2 }}</div>
              </div>
              <button type="button" class="address-edit-btn" @click="editAddress">Edit</button>
            </div>
            <PropertySearchInput
              v-else
              placeholder="CV5 6AJ"
              variant="light"
              :postcode-fallback="true"
              @select="onAddressSelect"
            />
            <div class="postcode-prompt">
              <div class="postcode-prompt-h">Ready for when you claim your home</div>
              <div class="postcode-prompt-text">Add your postcode now and it's saved to your account for your Property Passport claim. You can skip this and add it later.</div>
            </div>
          </div>

          <!-- Marketing opt-in -->
          <label class="checkbox-row">
            <span class="checkbox-box" :class="{ checked: form.marketingOptIn }">
              <input v-model="form.marketingOptIn" type="checkbox" hidden />
            </span>
            <span class="checkbox-text">Email me occasional product updates and tips. No spam, and you can unsubscribe in one tap.</span>
          </label>

          <button type="submit" class="btn-primary btn-primary--futuristic" :disabled="isLoading">
            <span v-if="isLoading" class="spinner" />
            {{ isLoading ? 'Creating account…' : 'Create free account' }}
            <svg v-if="!isLoading" class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          <div class="terms-text">
            By continuing you agree to our
            <NuxtLink to="/legal/terms" target="_blank">Terms of Service</NuxtLink>
            and
            <NuxtLink to="/legal/privacy" target="_blank">Privacy Policy</NuxtLink>.
          </div>
        </form>

        <div class="signup-footer">
          Already have an account? <NuxtLink to="/onboarding/signin">Sign in</NuxtLink>
        </div>
      </div>
    </main>

    <TermsModal
      :show="showTermsModal"
      @update:show="showTermsModal = $event"
      @accept="showTermsModal = false"
      @close="showTermsModal = false"
    />
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import { useAuth } from '~/composables/useAuth'
import { useAuthBack } from '~/composables/useAuthBack'
import { useSession } from '~/composables/useSession'
import { toTitleCase } from '~/utils/form-helpres'
import FounderPromo from '~/components/core/FounderPromo.vue'
import LandingNav from '~/components/landing/LandingNav.vue'
import PhoneInput from '~/components/form/PhoneInput.vue'
import PropertySearchInput from '~/components/property/PropertySearchInput.vue'
import TermsModal from '~/components/modals/TermsModal.vue'
import { SIGNUP_DRAFT_KEY } from '~/composables/useVerificationCode'

withDefaults(defineProps<{ eyebrow?: string }>(), {
  eyebrow: 'Welcome to umovingu',
})

const config = useRuntimeConfig()
const { requestOtp } = useAuth()
const goBack = useAuthBack()
const { email, setPendingSignup } = useSession()

const form = reactive({
  fullName: '',
  email: '',
  mobile: '',
  postcode: '',
  password: '',
  marketingOptIn: false,
})

const showPassword = ref(false)
const formError = ref('')
const isLoading = ref(false)
const showTermsModal = ref(false)

// Collaborator-invite emails link here with ?email=&ref=collaborator-invite
// (see umu-backend PassportService.sendJoinUmovinguInviteEmail) so the
// invitee doesn't have to retype the address the owner invited.
const route = useRoute()
const isCollaboratorInvite = route.query.ref === 'collaborator-invite'
if (typeof route.query.email === 'string') {
  form.email = route.query.email
}
if (typeof route.query.name === 'string') {
  form.fullName = route.query.name
}

const selectedAddress = ref<{ id: number; line1: string; line2: string; postcode?: string } | null>(null)

const onAddressSelect = (property: any) => {
  const pc = property.postcode?.toUpperCase()
  // Postcode-only pick (postcodes.io fallback — no property in our dataset).
  if (property.postcodeOnly || !property.addressLine1) {
    selectedAddress.value = {
      id: 1,
      line1: pc ?? '',
      line2: 'Postcode',
      postcode: pc,
    }
    form.postcode = pc ?? ''
    return
  }
  selectedAddress.value = {
    id: 1,
    line1: toTitleCase(property.addressLine1 ?? ''),
    line2: [property.city ? toTitleCase(property.city) : null, pc]
      .filter(Boolean)
      .join(', '),
    postcode: pc,
  }
  form.postcode = selectedAddress.value.postcode ?? selectedAddress.value.line1
}

const editAddress = () => {
  selectedAddress.value = null
  form.postcode = ''
}

// "Edit email" on the code page brings the customer back here. Keep what they
// already typed for this tab so only the email needs fixing. The password is
// deliberately never stored; it is retyped. Cleared once the account exists
// (useVerificationCode).
const emailInput = ref<HTMLInputElement | null>(null)

const saveDraft = (cleanEmail: string) => {
  try {
    sessionStorage.setItem(SIGNUP_DRAFT_KEY, JSON.stringify({
      fullName: form.fullName,
      email: cleanEmail,
      mobile: form.mobile,
      postcode: form.postcode,
      marketingOptIn: form.marketingOptIn,
      selectedAddress: selectedAddress.value,
      // "Edit email" returns to the page the customer signed up from.
      page: route.path,
    }))
  } catch {
    // Storage blocked (private mode): the form just starts empty, as before.
  }
}

onMounted(async () => {
  let draft: any = null
  try {
    draft = JSON.parse(sessionStorage.getItem(SIGNUP_DRAFT_KEY) || 'null')
  } catch {
    draft = null
  }
  if (!draft || typeof draft !== 'object') return

  // An invite link's name/address wins over a saved one.
  if (typeof route.query.name !== 'string') form.fullName = draft.fullName ?? ''
  if (typeof route.query.email !== 'string') form.email = draft.email ?? ''
  form.mobile = draft.mobile ?? ''
  form.postcode = draft.postcode ?? ''
  form.marketingOptIn = !!draft.marketingOptIn
  selectedAddress.value = draft.selectedAddress ?? null

  if (route.query.edit === 'email') {
    await nextTick()
    emailInput.value?.focus()
    emailInput.value?.select()
  }
})

const parseApiError = (err: any): string => {
  const msg = err?.data?.message
  if (Array.isArray(msg)) return msg.join('. ')
  return msg || 'Something went wrong. Please try again.'
}

const handleSubmit = async () => {
  formError.value = ''

  const cleanEmail = form.email.trim().toLowerCase()

  if (!form.fullName.trim()) {
    formError.value = 'Please enter your full name.'
    return
  }
  if (!cleanEmail) {
    formError.value = 'Please enter your email address.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    formError.value = 'Please enter a valid email address.'
    return
  }
  if (form.password.length < 8) {
    formError.value = 'Password must be at least 8 characters.'
    return
  }

  const parts = form.fullName.trim().split(/\s+/)
  const firstName = parts[0] ?? ''
  const lastName = parts.slice(1).join(' ')

  isLoading.value = true
  try {
    const { exists } = await $fetch<{ exists: boolean }>(
      `${config.public.apiBase}/auth/check-email`,
      { method: 'POST', body: { email: cleanEmail } },
    )

    if (exists) {
      formError.value = 'An account with this email already exists.'
      return
    }

    setPendingSignup({
      firstName,
      lastName,
      phone: form.mobile,
      postcode: form.postcode,
      password: form.password,
    })

    email.value = cleanEmail
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('umu-pending-email', cleanEmail)
      saveDraft(cleanEmail)
    }

    await requestOtp(cleanEmail)
    await navigateTo('/onboarding/verification')
  } catch (err: any) {
    formError.value = parseApiError(err)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* ── Split-screen layout ── */
/* Height of the site navbar above the page (its bar plus 1px border), which
   the split below takes off the window. Mirrors LandingNav.vue's sizes. */
.signup-page {
  --ln-h: 77px;
}
@media (min-width: 1367px) {
  .signup-page {
    --ln-h: calc(76px * var(--wide-zoom, 1) + 1px);
  }
}
@media (max-width: 640px) {
  .signup-page {
    --ln-h: 65px;
  }
}

.signup-split {
  position: relative;
  /* The window below the site navbar (LandingNav: 76px, 64px on phones,
     scaled with the page on big screens). Every "fits one screen" sum on this
     page works from this rather than 100vh. */
  --signup-vh: calc(100vh - var(--ln-h));
  min-height: calc(100dvh - var(--ln-h));
  display: grid;
  grid-template-columns: 1fr 1fr;
  font-family:
    "Plus Jakarta Sans",
    "SF Pro Display",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  color: #231d45;
  /* One colour behind both panels, the same as every other page. */
  background: #f3f2ef;
  /* Scale of the side-by-side layout: 1 on a laptop, window width / 1800 above
     it (set below), so a big monitor shows the laptop page, only larger. */
  --signup-zoom: 1;
  /* Panel padding and the gap under the logo row. The form panel adds up the
     same amounts, so the two titles sit on one line. Taller windows get more of
     both. vh is divided by the zoom because it is used inside zoomed blocks. */
  --signup-pad: clamp(
    18px,
    calc((var(--signup-vh) / var(--signup-zoom) - 607px) * 0.15 + 18px),
    40px
  );
  --signup-lead: clamp(
    18px,
    calc((var(--signup-vh) / var(--signup-zoom) - 607px) * 0.24 + 18px),
    110px
  );
  /* Width of the brand column side by side: half the window, less half a
     scrollbar and the panel padding. Not cqi: Safari scales cqi by the zoom a
     second time, which blew the heading up past its panel on big screens. */
  --signup-col: calc((50vw - 8px) / var(--signup-zoom) - 96px);
}

/* Top right of the page, level with the logo, in every layout. */
.signup-back {
  position: absolute;
  z-index: 1;
  top: var(--signup-pad);
  right: 40px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 42px;
  padding: 0 18px 0 15px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
  background: #00a19a;
  border: 1px solid #00a19a;
  border-radius: 12px;
  box-shadow: 0 4px 14px rgba(35, 29, 69, 0.07);
  transition:
    background 0.18s,
    border-color 0.18s;
}
.signup-back svg {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  transition: transform 0.18s;
}
.signup-back:hover {
  background: #00857f;
  border-color: #00857f;
}
.signup-back:hover svg {
  transform: translateX(-3px);
}
.signup-back:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 2px;
}

/* ── Left brand panel (light) ── */
.signup-aside {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 40px 48px;
  color: #231d45;
  overflow: hidden;
  min-width: 0;
}

.signup-aside-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 16px;
}

/* Same lockup as sign-in and verification: the mark plus the wordmark. */
.signup-logo {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 13px;
}
.signup-logo-mark {
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.signup-logo-mark img {
  width: 42px;
  height: 42px;
  display: block;
}
.signup-logo strong {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: #231d45;
}
/* Top right, across from the logo: two lines hung on a slim teal rule. */
.signup-aside-intro {
  position: relative;
  display: grid;
  gap: 3px;
  padding-left: 15px;
}
.signup-aside-intro::before {
  content: "";
  position: absolute;
  inset: 2px auto 2px 0;
  width: 3px;
  border-radius: 2px;
  background: #00a19a;
}
.signup-tagline {
  margin: 0;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.35;
  color: #231d45;
  white-space: nowrap;
}

/* Left-aligned column, same as the sign-in panel. */
.signup-aside-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-width: 500px;
  text-align: left;
}

/* Small heading beside the logo - same style as sign-in. */
.signup-eyebrow {
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  line-height: 1.5;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  color: #00a19a;
}

.signup-welcome {
  margin: 8px 0 0;
  font-size: clamp(46px, 4.4vw, 60px);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: #231d45;
}
.signup-welcome-accent {
  display: block;
  color: #00a19a;
}
.signup-welcome-sub {
  margin: 14px 0 0;
  font-size: 17px;
  line-height: 1.5;
  color: #635f7b;
  max-width: 40ch;
  text-wrap: balance;
}

.signup-passports {
  width: 100%;
  max-width: 460px;
  margin: 18px 0 0;
}
.signup-passports img {
  display: block;
  width: 100%;
  height: auto;
}
.signup-passports figcaption {
  margin-top: 8px;
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
  text-wrap: balance;
  color: #6b6783;
}

/* Same two notes as the sign-in panel. */
.signup-note-title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: #00857f;
}
.signup-note-text {
  margin: 3px 0 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.5;
  text-wrap: balance;
  color: #635f7b;
}

.signup-extras {
  width: 100%;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid rgba(0, 161, 154, 0.32);
}
.signup-aside .signup-founder-promo {
  margin: 18px 0 0;
  text-align: left;
}
.signup-founder-promo :deep(.fp-compact-title) {
  text-wrap: balance;
}
/* The two notes share a row wherever there is width for it. */
@media (min-width: 701px) {
  .signup-extras {
    display: grid;
    grid-template-columns: 244px 1fr;
    align-items: center;
    gap: 30px;
  }
  .signup-aside .signup-extras .signup-founder-promo {
    margin: 0;
  }
}

/* Side by side. The form is about 950px tall, so the brand column is sized to
   run the same length: full-width passports right under the text, then larger
   notes, one per row, with the spare height split above and below them. Sizes
   follow the column's own width (--signup-col); the heading is the same size as
   on sign-in. */
@media (min-width: 881px) and (orientation: landscape) {
  .signup-aside {
    padding: calc(var(--signup-pad) * var(--signup-zoom))
      calc(48px * var(--signup-zoom));
  }
  .signup-aside-top {
    height: 42px;
    margin-bottom: calc(var(--signup-lead) + 14px);
  }
  .signup-aside-body {
    max-width: none;
  }
  .signup-welcome {
    margin-top: 0;
    font-size: calc(var(--signup-col) * 0.095);
  }
  .signup-welcome-sub {
    margin-top: 20px;
    max-width: none;
    font-size: clamp(15px, calc(var(--signup-col) * 0.03), 18px);
  }
  .signup-passports {
    max-width: none;
    margin: 34px 0 0;
  }
  .signup-passports figcaption {
    margin-top: 14px;
    font-size: 13px;
  }
  .signup-split .signup-extras {
    grid-template-columns: 1fr;
    gap: 26px;
    margin: auto 0;
    padding-top: 30px;
  }
  .signup-note-title {
    font-size: 18px;
  }
  .signup-note-text {
    font-size: 15px;
  }
  .signup-aside .signup-founder-promo {
    gap: 24px;
  }
  .signup-founder-promo :deep(.fp-compact-art) {
    width: 200px;
  }
  .signup-founder-promo :deep(.fp-compact-title) {
    font-size: 19px;
  }
  .signup-split .signup-aside-foot {
    margin: 26px 0 8px;
  }
  .signup-split .signup-main {
    padding: calc(
        (var(--signup-pad) + 68px + var(--signup-lead)) * var(--signup-zoom)
      )
      calc(40px * var(--signup-zoom)) calc(40px * var(--signup-zoom));
  }
}

.signup-aside-foot {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 28px 0 0;
  font-size: 12.5px;
  font-weight: 600;
  color: #9490a3;
}
.signup-aside-foot svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* ── Right form panel ── */
.signup-main {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 40px;
  /* Grid items default to min-width:auto, so a wide child
     stretched this track past the viewport. The app shell clips overflow-x, so
     that showed up as cut-off content rather than a scrollbar. */
  min-width: 0;
}
.signup-main-inner {
  width: 100%;
  max-width: 420px;
  /* As a flex item this defaults to min-width:auto, so a wide child would push
     the column past the screen instead of shrinking. */
  min-width: 0;
}

.signup-form-head {
  margin-bottom: 24px;
}
.signup-form-title {
  margin: 0;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: #231d45;
}
.signup-form-sub {
  margin: 8px 0 0;
  font-size: 15px;
  line-height: 1.5;
  color: #6b6783;
}

/* Plain form (strip the futuristic card chrome) */
.signup-panel {
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
  backdrop-filter: none;
}

/* Form fields */
.auth-form { padding: 0; }
.form-field { margin-bottom: 18px; }
.form-field.optional .form-label { color: #231d45; }
.form-label {
  display: block;
  font-size: 13px;
  font-weight: 800;
  color: #231d45;
  margin-bottom: 8px;
}
.form-label .opt {
  font-size: 12px;
  font-weight: 600;
  color: #a39fb2;
  margin-left: 6px;
}
.form-input-wrap { position: relative; }
.form-input {
  width: 100%;
  background: #fcfcfb;
  border: 1.5px solid #e3e1ea;
  border-radius: 12px;
  padding: 15px 14px;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 600;
  color: #231d45;
  transition: all 0.15s;
  box-sizing: border-box;
}
.form-input:focus {
  outline: none;
  background: #fff;
  border-color: #00a19a;
  box-shadow: 0 0 0 4px rgba(0, 161, 154, 0.12);
}
.form-input::placeholder { color: #a39fb2; font-weight: 500; }
.form-input.with-icon { padding-left: 42px; }
.form-input.with-action { padding-right: 48px; }
.form-input-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #a39fb2;
  pointer-events: none;
}
.form-input-icon svg { width: 16px; height: 16px; display: block; }
.form-input-action {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: transparent;
  border: none;
  color: #a39fb2;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.form-input-action:hover { color: #00857f; }
.form-input-action svg { width: 16px; height: 16px; }

.form-help {
  font-size: 12px;
  font-weight: 600;
  color: #6b6783;
  margin-top: 7px;
  line-height: 1.45;
  display: flex;
  align-items: flex-start;
  gap: 6px;
}
.form-help svg { width: 13px; height: 13px; color: #00a19a; flex-shrink: 0; margin-top: 2px; }
.form-help strong { color: #231d45; font-weight: 800; }

/* PhoneInput */
:deep(.phone-field) {
  background: #fcfcfb;
  border: 1.5px solid #e3e1ea;
  border-radius: 12px;
  height: 52px;
}
:deep(.phone-field--focused) {
  background: #fff;
  border-color: #00a19a;
  box-shadow: 0 0 0 4px rgba(0, 161, 154, 0.12);
}
:deep(.number-input) { font-size: 14.5px; color: #231d45; font-weight: 600; }
:deep(.number-input::placeholder) { color: #a39fb2; }
/* Postcode search, matched to the other fields. */
.signup-panel :deep(.psi-wrap .psi-input) {
  height: 52px;
  padding-left: 42px;
  background: #fcfcfb;
  border-color: #e3e1ea;
  font-size: 14.5px;
  font-weight: 600;
  color: #231d45;
}
.signup-panel :deep(.psi-wrap .psi-input:focus) {
  background: #fff;
  border-color: #00a19a;
  box-shadow: 0 0 0 4px rgba(0, 161, 154, 0.12);
}
.signup-panel :deep(.psi-wrap .psi-input::placeholder) { color: #a39fb2; font-weight: 500; }
:deep(.country-dial) { color: #231d45; }

/* Postcode prompt callout — teal box */
.postcode-prompt {
  background: #e9f7f5;
  border: 1px solid #c3e7e2;
  border-radius: 14px;
  padding: 14px 16px;
  margin-top: 10px;
}
.postcode-prompt-h {
  font-size: 14px;
  font-weight: 800;
  color: #00857f;
  margin-bottom: 5px;
}
.postcode-prompt-text {
  font-size: 13px;
  font-weight: 500;
  color: #5a7470;
  line-height: 1.5;
}

/* Selected address pill */
.address-selected-row {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #e9f7f5;
  border: 1.5px solid #c3e7e2;
  border-radius: 12px;
  padding: 13px 14px;
}
.address-selected-body { flex: 1; min-width: 0; }
.address-selected-line1 {
  font-size: 14px;
  font-weight: 700;
  color: #231d45;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.address-selected-line2 { font-size: 12px; color: #5a7470; margin-top: 2px; }
.address-edit-btn {
  background: transparent;
  border: none;
  font-size: 12.5px;
  font-weight: 800;
  color: #00857f;
  cursor: pointer;
  padding: 4px 8px;
  flex-shrink: 0;
}

/* Marketing checkbox */
.checkbox-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 18px;
  cursor: pointer;
}
.checkbox-box {
  width: 18px;
  height: 18px;
  border: 1.5px solid #cfccd8;
  border-radius: 5px;
  flex-shrink: 0;
  margin-top: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  transition: all 0.15s;
}
.checkbox-box.checked { background: #00a19a; border-color: #00a19a; }
.checkbox-box.checked::after {
  content: '';
  width: 9px;
  height: 5px;
  border-left: 2px solid #fff;
  border-bottom: 2px solid #fff;
  transform: rotate(-45deg) translate(1px, -1px);
}
.checkbox-text {
  font-size: 13px;
  font-weight: 500;
  color: #6b6783;
  line-height: 1.5;
}

/* Primary button — solid teal */
.btn-primary {
  width: 100%;
  background: #00a19a;
  color: #fff;
  border: none;
  font-family: inherit;
  font-size: 15.5px;
  font-weight: 800;
  padding: 17px 18px;
  border-radius: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.18s;
  margin-top: 22px;
}
.btn-primary--futuristic {
  background: #00a19a;
  box-shadow: 0 10px 22px rgba(0, 161, 154, 0.22);
}
.btn-primary:hover,
.btn-primary--futuristic:hover { background: #00857f; }
.btn-arrow { width: 17px; height: 17px; flex-shrink: 0; }
.btn-primary:disabled { opacity: 0.65; cursor: not-allowed; }

.terms-text {
  font-size: 12.5px;
  font-weight: 500;
  color: #a39fb2;
  text-align: center;
  line-height: 1.55;
  margin-top: 16px;
}
.terms-text a { color: #6b6783; font-weight: 800; cursor: pointer; }
.terms-text a:hover { color: #231d45; }

/* Account link under the form, as on sign-in. */
.signup-footer {
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid #dddbe4;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #6b6783;
}
.signup-footer a {
  color: #00a19a;
  font-weight: 800;
  text-decoration: none;
}
.signup-footer a:hover { color: #00857f; }

.error-banner {
  margin-bottom: 16px;
  padding: 12px 14px;
  background: #fff1f2;
  border: 1px solid #fecdd3;
  border-radius: 12px;
  color: #be123c;
  font-size: 13px;
  line-height: 1.5;
}

.invite-banner {
  margin-bottom: 16px;
  padding: 12px 14px;
  background: #f2fbfa;
  border: 1px solid rgba(0, 161, 154, 0.3);
  border-radius: 12px;
  color: #00625d;
  font-size: 13px;
  line-height: 1.5;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  display: inline-block;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Split layout on a narrow window (tablet landscape): each panel is ~450-550px
   wide and the tagline had no room beside the logo, so it ran into it. */
@media (min-width: 881px) and (max-width: 1099px) and (orientation: landscape) {
  .signup-tagline {
    font-size: 12.5px;
  }
  .signup-aside .signup-founder-promo {
    gap: 18px;
  }
  .signup-founder-promo :deep(.fp-compact-art) {
    width: 160px;
  }
  .signup-founder-promo :deep(.fp-compact-title) {
    font-size: 16px;
  }
}
@media (min-width: 881px) and (max-width: 989px) and (orientation: landscape) {
  .signup-tagline {
    display: none;
  }
}

/* ── Big screens ──
   The laptop page scaled by window width, like the claim pages, so the empty
   space beside the content keeps its laptop share on every monitor. */
@media (min-width: 1367px) and (orientation: landscape) {
  .signup-split {
    --signup-zoom: var(--wide-zoom, 1);
    /* Both panels sit in a centred frame, so the logo lines up with the
       landing page's logo instead of jumping to the window edge: the landing
       nav's 1180px row plus this panel's 48px padding each side, scaled like
       it. Never narrower than the laptop window, so 1367-1800px still shows
       the laptop page. */
    --signup-frame: max(calc(1276px * var(--signup-zoom)), 1366px);
    --signup-col: calc(
      min(50vw - 8px, var(--signup-frame) / 2) / var(--signup-zoom) - 96px
    );
    width: 100%;
    max-width: var(--signup-frame);
    margin-inline: auto;
    /* The page background still runs to the window edges. */
    box-shadow: 0 0 0 100vmax #f3f2ef;
    clip-path: inset(0 -100vmax);
  }
  /* Offsets are scaled by the zoom itself here. */
  .signup-back {
    zoom: var(--signup-zoom);
  }
  .signup-aside-top,
  .signup-aside-body,
  .signup-aside-foot,
  .signup-main-inner {
    zoom: var(--signup-zoom);
  }
}

/* ── Responsive: stack to single column ──
   Stacked, the brand panel is a header band above the form, not a second
   half-screen. Its content is trimmed step by step so the form's heading and
   first field stay on the fold — on a 640px-tall phone the full-size panel
   pushed them clean off the screen. */
@media (max-width: 880px), (orientation: portrait) {
  /* Touch screens: 16px is the floor that stops iOS Safari zooming the page
     in when a field is tapped (tablets included, not just phones). */
  .form-input,
  :deep(.number-input),
  .signup-panel :deep(.psi-wrap .psi-input) {
    font-size: 16px;
  }
  /* The account link is the page's only way to sign-in - give it a
     thumb-sized hit area without changing how it looks. */
  .signup-footer a {
    display: inline-block;
    padding: 12px 4px;
    margin: -12px -4px;
  }
  .signup-split {
    grid-template-columns: 1fr;
    /* Brand band sized to its content, form panel takes the rest of the
       viewport so short states still paint to the bottom edge. */
    grid-template-rows: auto 1fr;
  }
  /* Across from the logo, on the same right edge as the content column. */
  .signup-back {
    top: 18px;
    right: max(20px, calc((100% - 460px) / 2));
    gap: 6px;
    min-height: 38px;
    padding: 0 13px 0 10px;
    font-size: 13.5px;
    border-radius: 10px;
    box-shadow: none;
  }
  .signup-back svg {
    width: 15px;
    height: 15px;
  }
  /* Thumb-sized hit area without changing how it looks. */
  .signup-back::after {
    content: "";
    position: absolute;
    inset: -6px;
  }
  .signup-aside {
    padding: 28px 28px 32px;
  }
  /* Stacked, the hero and the form share one centred column so they line up on
     the same left edge instead of drifting apart on tablet widths. */
  .signup-aside-top,
  .signup-aside-body,
  .signup-aside-foot {
    width: 100%;
    max-width: 460px;
    margin-inline: auto;
  }
  .signup-aside-top {
    margin-bottom: 20px;
  }
  .signup-aside-foot {
    display: flex;
    margin-top: 20px;
  }
  .signup-welcome {
    font-size: clamp(34px, 8vw, 46px);
    letter-spacing: -0.03em;
  }
  .signup-welcome-sub {
    margin-top: 14px;
    max-width: none;
    font-size: 16.5px;
  }
  .signup-passports {
    max-width: none;
  }
  .signup-main {
    padding: 32px 24px 48px;
  }
  .signup-main-inner {
    max-width: 460px;
  }
}

/* ── Tablets ──
   Upright tablets of any size, plus narrow windows. Two half-width columns
   left a tall empty strip in both, so the brand band goes on top - heading
   beside the passports - and the form under it, both the full width of the
   screen. Bigger tablets get the same page scaled up. */
@media (min-width: 601px) and (max-width: 880px),
  (min-width: 601px) and (orientation: portrait) {
  .signup-split {
    --signup-tab: 1;
  }
  .signup-back {
    top: 30px;
    right: 48px;
    zoom: var(--signup-tab);
  }
  .signup-aside {
    padding: calc(28px * var(--signup-tab)) calc(48px * var(--signup-tab))
      calc(22px * var(--signup-tab));
  }
  .signup-aside-top,
  .signup-aside-body,
  .signup-aside-foot,
  .signup-main-inner {
    max-width: none;
    zoom: var(--signup-tab);
  }
  /* Leaves room for the Back button; the tagline drops under the logo when
     the row runs out of width. */
  .signup-aside-top {
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 14px 32px;
    margin-bottom: 28px;
    padding-right: 110px;
  }
  .signup-aside-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    grid-template-rows: auto auto 1fr;
    column-gap: 28px;
  }
  .signup-welcome {
    font-size: min(46px, calc((100vw - 124px) / 13.6));
  }
  .signup-welcome-sub {
    margin-top: 10px;
    font-size: 15.5px;
  }
  .signup-passports {
    grid-area: 1 / 2 / 4 / 3;
    align-self: center;
    margin: 0;
  }
  .signup-passports figcaption {
    font-size: 12px;
  }
  .signup-extras {
    grid-column: 1 / -1;
    margin-top: 20px;
    padding-top: 18px;
  }
  .signup-aside-foot {
    margin-top: 14px;
  }
  .signup-main {
    align-items: center;
    padding: calc(24px * var(--signup-tab)) calc(48px * var(--signup-tab));
  }
  .signup-form-head {
    margin-bottom: 20px;
  }
}
@media (min-width: 820px) and (orientation: portrait) {
  .signup-split {
    --signup-tab: 1.07;
  }
}
@media (min-width: 900px) and (orientation: portrait) {
  .signup-split {
    --signup-tab: 1.17;
  }
}
@media (min-width: 960px) and (orientation: portrait) {
  .signup-split {
    --signup-tab: 1.25;
  }
}
@media (min-width: 1020px) and (orientation: portrait) {
  .signup-split {
    --signup-tab: 1.33;
  }
}
@media (min-width: 1200px) and (orientation: portrait) {
  .signup-split {
    --signup-tab: 1.56;
  }
}
@media (min-width: 1440px) and (orientation: portrait) {
  .signup-split {
    --signup-tab: 1.87;
  }
}

/* Phones — the brand panel collapses to a compact header. */
@media (max-width: 600px) {
  .signup-aside {
    padding: 20px 20px 22px;
  }
  /* Tagline on its own line under the logo. */
  .signup-aside-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 20px;
  }
  .signup-logo {
    gap: 10px;
  }
  .signup-logo-mark img {
    width: 34px;
    height: 34px;
  }
  .signup-logo strong {
    font-size: 20px;
  }
  .signup-tagline {
    font-size: 14px;
  }

  .signup-eyebrow {
    font-size: 11px;
  }
  .signup-welcome {
    margin-top: 6px;
    font-size: clamp(25px, 7.6vw, 33px);
    line-height: 1.08;
  }
  .signup-welcome-sub {
    margin-top: 8px;
    font-size: 14px;
  }

  .signup-passports {
    max-width: 290px;
    margin: 14px auto 0;
  }
  .signup-passports figcaption {
    margin-inline: -30px;
    font-size: 11.5px;
  }
  /* Hidden on phones, as on sign-in, so the form starts higher. */
  .signup-note {
    display: none;
  }
  .signup-aside .signup-founder-promo {
    margin-top: 0;
  }
  /* Art beside the copy rather than above it - half the height. */
  .signup-aside .signup-founder-promo {
    flex-direction: row;
    align-items: center;
  }
  .signup-aside-foot {
    margin-top: 16px;
    font-size: 12px;
    gap: 7px;
  }

  .signup-main {
    padding: 26px 20px 40px;
  }
  .signup-form-head {
    margin-bottom: 18px;
  }
  .signup-form-title {
    font-size: 28px;
  }
  .signup-form-sub {
    font-size: 14px;
  }
  .form-field {
    margin-bottom: 15px;
  }
  /* 16px is the floor that stops iOS Safari zooming the page in on focus. */
  .form-input {
    padding: 14px 13px;
    font-size: 16px;
  }
  .form-input.with-icon,
  .signup-panel :deep(.psi-wrap .psi-input) {
    padding-left: 40px;
  }
  .btn-primary {
    padding: 16px 18px;
    font-size: 15px;
  }
}

/* Smallest phones (320px class). */
@media (max-width: 380px) {
  .signup-aside {
    padding: 16px 16px 18px;
  }
  .signup-main {
    padding: 22px 16px 36px;
  }
  .signup-back {
    top: 14px;
    right: 16px;
  }
  .signup-welcome {
    font-size: 24px;
  }
  .signup-welcome-sub {
    font-size: 13px;
  }
  .signup-passports {
    max-width: 240px;
  }
  .signup-form-title {
    font-size: 25px;
  }
}
</style>
