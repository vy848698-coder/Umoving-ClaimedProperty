<template>
  <div class="signin-page">
    <!-- The site navbar, as on the client's account screens (2026-12-09). -->
    <LandingNav />

    <div class="signin-split">
    <button type="button" class="signin-back" @click="goBack">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
      Back
    </button>

    <!-- ── Left brand panel (light) ── -->
    <aside class="signin-aside">
      <div class="signin-aside-top">
        <NuxtLink :to="LANDING_PATH" class="signin-logo">
          <span class="signin-logo-mark"
            ><img src="/op-icons/logo.png" alt="umu"
          /></span>
          <strong>umovingu</strong>
        </NuxtLink>
        <div class="signin-aside-intro">
          <p class="signin-eyebrow">Your umovingu</p>
          <p class="signin-tagline">You own the home. Own its story.</p>
        </div>
      </div>

      <div class="signin-aside-body">
        <h1 class="signin-welcome">
          Make yourself <span class="signin-welcome-accent">at home</span>
        </h1>
        <p class="signin-welcome-sub">
          Your passports, your homes, your property journey. Pick up where you
          left off.
        </p>

        <figure class="signin-passports">
          <img
            src="/signin/passport-all.webp"
            alt="Property, Landlord, Buyer and Tenant Passports"
            width="1381"
            height="689"
          />
          <figcaption>
            One home. Many passports. More possibilities coming soon.
          </figcaption>
        </figure>

        <div class="signin-extras">
          <div class="signin-note">
            <p class="signin-note-title">One account. More possibilities.</p>
            <p class="signin-note-text">
              Access your available property tools and continue where you left
              off.
            </p>
          </div>

          <FounderPromo
            title="Join the million and help change home moving."
            :show-link="false"
            class="signin-founder-promo"
          />
        </div>
      </div>

      <p class="signin-aside-foot">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        End-to-end encrypted. Your data stays yours.
      </p>
    </aside>

    <!-- ── Right form panel (light) ── -->
    <main class="signin-main">
      <div class="signin-main-inner">
        <!-- ── Sign-in / forgot-password (entry) / verify code / new password ── -->
        <template v-if="resetStep !== 'sent' && resetStep !== 'success'">
          <div class="signin-shell">
            <section class="signin-panel-wrap">
              <!-- Logout / session toast -->
              <div
                v-if="bannerMessage && resetStep === 'idle'"
                class="logged-out-toast"
                :class="
                  bannerReason === 'logout'
                    ? 'logged-out-toast--teal'
                    : 'logged-out-toast--yellow'
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {{ bannerMessage }}
              </div>

              <div class="signin-form-head">
                <p class="signin-eyebrow">Your account</p>
                <h2 class="signin-form-title">{{ formTitle }}</h2>
                <p class="signin-form-sub">{{ formSub }}</p>
              </div>

              <form class="auth-form signin-panel" @submit.prevent="onPrimary">
                <!-- ── Sign in ── -->
                <template v-if="resetStep === 'idle'">
                  <div class="form-field">
                    <label class="form-label">Email address</label>
                    <div class="form-input-wrap">
                      <span class="form-input-icon">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path
                            d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                          />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </span>
                      <input
                        v-model="emailInput"
                        type="email"
                        placeholder="you@example.com"
                        class="form-input with-icon"
                        autocomplete="email"
                      />
                    </div>
                  </div>

                  <div class="form-field">
                    <label class="form-label">Password</label>
                    <div class="form-input-wrap">
                      <span class="form-input-icon">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <rect
                            x="3"
                            y="11"
                            width="18"
                            height="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                      <input
                        v-model="passwordInput"
                        :type="showPassword ? 'text' : 'password'"
                        placeholder="Your password"
                        class="form-input with-icon with-action"
                        autocomplete="current-password"
                      />
                      <button
                        type="button"
                        class="form-input-action"
                        @click="showPassword = !showPassword"
                      >
                        <svg
                          v-if="showPassword"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path
                            d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"
                          />
                          <path
                            d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"
                          />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                        <svg
                          v-else
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path
                            d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div class="signin-forgot">
                    <button
                      type="button"
                      class="btn-text"
                      @click="startForgotPassword"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div v-if="loginError" class="error-banner">
                    {{ loginError }}
                  </div>

                  <button
                    type="submit"
                    class="btn-primary btn-primary--futuristic"
                    :disabled="loginLoading"
                  >
                    <span v-if="loginLoading" class="spinner" />
                    {{ loginLoading ? "Signing in…" : "Sign in" }}
                    <svg
                      v-if="!loginLoading"
                      class="btn-arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </template>

                <!-- ── Forgot password: enter email ── -->
                <template v-else-if="resetStep === 'email'">
                  <div class="form-field">
                    <label class="form-label">Email address</label>
                    <div class="form-input-wrap">
                      <span class="form-input-icon">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path
                            d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                          />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </span>
                      <input
                        v-model="resetEmail"
                        type="email"
                        placeholder="you@example.com"
                        class="form-input with-icon"
                        autocomplete="email"
                      />
                    </div>
                  </div>

                  <div v-if="resetError" class="error-banner">
                    {{ resetError }}
                  </div>

                  <button
                    type="submit"
                    class="btn-primary btn-primary--futuristic"
                    :disabled="resetLoading"
                  >
                    <span v-if="resetLoading" class="spinner" />
                    {{ resetLoading ? "Sending…" : "Send reset code" }}
                  </button>

                  <button
                    type="button"
                    class="btn-text"
                    @click="resetStep = 'idle'"
                  >
                    Back to sign in
                  </button>
                </template>

                <!-- ── Forgot password: verify code ── -->
                <template v-else-if="resetStep === 'otp'">
                  <p class="reset-helper-text">
                    We sent a 6-digit code to<br />
                    <strong>{{ resetEmail }}</strong>
                  </p>

                  <div class="otp-boxes">
                    <input
                      v-for="(_, i) in otpDigits"
                      :key="i"
                      :ref="
                        (el) => {
                          if (el) otpRefs[i] = el as HTMLInputElement;
                        }
                      "
                      v-model="otpDigits[i]"
                      type="text"
                      inputmode="numeric"
                      maxlength="1"
                      class="otp-box"
                      @input="onOtpInput(i)"
                      @keydown.backspace="onOtpBackspace(i)"
                      @paste.prevent="onOtpPaste($event)"
                    />
                  </div>

                  <div v-if="resetError" class="error-banner">
                    {{ resetError }}
                  </div>

                  <button
                    type="submit"
                    class="btn-primary btn-primary--futuristic"
                    :disabled="resetLoading || otpValue.length < 6"
                  >
                    <span v-if="resetLoading" class="spinner" />
                    {{ resetLoading ? "Verifying…" : "Verify code" }}
                  </button>

                  <button
                    v-if="resendCountdown > 0"
                    type="button"
                    class="btn-text"
                    disabled
                  >
                    Resend code in {{ resendCountdown }}s
                  </button>
                  <button
                    v-else
                    type="button"
                    class="btn-text"
                    @click="handleForgotPassword"
                  >
                    Resend code
                  </button>
                </template>

                <!-- ── Forgot password: new password ── -->
                <template v-else-if="resetStep === 'newPassword'">
                  <div class="form-field">
                    <label class="form-label">New password</label>
                    <div class="form-input-wrap">
                      <span class="form-input-icon">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <rect
                            x="3"
                            y="11"
                            width="18"
                            height="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                      <input
                        v-model="newPassword"
                        :type="showNewPassword ? 'text' : 'password'"
                        placeholder="New password"
                        class="form-input with-icon with-action"
                      />
                      <button
                        type="button"
                        class="form-input-action"
                        @click="showNewPassword = !showNewPassword"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path
                            d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div class="form-field">
                    <label class="form-label">Confirm new password</label>
                    <div class="form-input-wrap">
                      <span class="form-input-icon">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <rect
                            x="3"
                            y="11"
                            width="18"
                            height="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                      <input
                        v-model="confirmPassword"
                        :type="showConfirmPassword ? 'text' : 'password'"
                        placeholder="Confirm new password"
                        class="form-input with-icon with-action"
                      />
                      <button
                        type="button"
                        class="form-input-action"
                        @click="showConfirmPassword = !showConfirmPassword"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path
                            d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div v-if="newPassword" class="password-strength">
                    <div class="strength-bars">
                      <div
                        v-for="n in 4"
                        :key="n"
                        class="strength-bar"
                        :style="{
                          background:
                            n <= passwordStrength ? strengthBg : '#eef0f6',
                        }"
                      />
                    </div>
                    <p :style="{ color: strengthColor }">{{ strengthLabel }}</p>
                  </div>

                  <div v-if="resetError" class="error-banner">
                    {{ resetError }}
                  </div>

                  <button
                    type="submit"
                    class="btn-primary btn-primary--futuristic"
                    :disabled="resetLoading || !passwordsMatch"
                  >
                    <span v-if="resetLoading" class="spinner" />
                    {{ resetLoading ? "Updating…" : "Update password" }}
                  </button>
                </template>
              </form>

              <div
                v-if="resetStep === 'idle'"
                class="auth-footer signin-footer"
              >
                New to UmovingU?
                <NuxtLink to="/onboarding/signup">Create an account.</NuxtLink>
              </div>
            </section>
          </div>
        </template>

        <!-- ── Reset code sent — confirmation panel (prototype "forgot-sent") ── -->
        <template v-else-if="resetStep === 'sent'">
          <div class="confirm-state confirm-state--futuristic">
            <div class="confirm-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div class="confirm-h">Check your email</div>
            <div class="confirm-sub">
              We've sent a password reset code to<br /><strong>{{
                resetEmail
              }}</strong
              >.<br /><br />
              It should arrive in a minute or two. Check your spam folder if you
              can't see it.
            </div>
            <button class="btn-primary" @click="resetStep = 'otp'">
              Enter the code
            </button>
            <button
              type="button"
              class="btn-text"
              @click="handleForgotPassword"
            >
              Didn't get it? Resend
            </button>
          </div>
        </template>

        <!-- ── Reset success ── -->
        <template v-else-if="resetStep === 'success'">
          <div class="confirm-state confirm-state--futuristic">
            <div class="confirm-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div class="confirm-h">Password updated!</div>
            <div class="confirm-sub">
              Your password has been changed successfully.<br />
              You can now sign in with your new password.
            </div>
            <button class="btn-primary" @click="resetStep = 'idle'">
              Back to sign in
            </button>
          </div>
        </template>
      </div>
    </main>
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import FounderPromo from "~/components/core/FounderPromo.vue";
import LandingNav from "~/components/landing/LandingNav.vue";
import { useAuth, storeTokens } from "~/composables/useAuth";
import { useAuthBack } from "~/composables/useAuthBack";
import { setSessionFlag } from "~/composables/useSessionFlag";
import { resolvePostAuthPath, FLOW_HOME, MEMBER_HOME, PASSPORT_LIST_PATH } from "~/utils/appFlow";
import { getToken } from "~/composables/useAuthToken";

definePageMeta({
  title: "Sign In | UmovingU",
  middleware: "guest",
});

const config = useRuntimeConfig();
const { login } = useAuth();
const route = useRoute();

// ── Form copy depending on step
type ResetStep = "idle" | "email" | "sent" | "otp" | "newPassword" | "success";
const resetStep = ref<ResetStep>("idle");

// Part-way through a password reset, Back returns to the sign-in form.
const leavePage = useAuthBack();
const goBack = () => {
  if (resetStep.value !== "idle") resetStep.value = "idle";
  else leavePage();
};

// Heading shown above the form (right panel)
const formTitle = computed(() => {
  if (resetStep.value === "idle") return "Welcome back.";
  if (resetStep.value === "email") return "Reset your password";
  if (resetStep.value === "otp") return "Verify the code";
  if (resetStep.value === "newPassword") return "Set a new password";
  return "";
});
const formSub = computed(() => {
  if (resetStep.value === "idle") return "Sign in to your UmovingU account.";
  if (resetStep.value === "email")
    return "Enter your email and we'll send you a code to set a new password.";
  if (resetStep.value === "otp")
    return "Enter the 6-digit code we just sent you.";
  if (resetStep.value === "newPassword")
    return "At least 8 characters. Mix in a number for extra strength.";
  return "";
});

// Banner from query
const bannerReason = computed(() => route.query.reason as string | undefined);
const bannerMessage = computed(() => {
  if (bannerReason.value === "logout") return "You've been signed out.";
  if (bannerReason.value === "session")
    return "Your session has expired. Please sign in again.";
  return "";
});

// Sign in
const emailInput = ref("");
const passwordInput = ref("");
const showPassword = ref(false);
const loginError = ref("");
const loginLoading = ref(false);

const redirectAfterAuth = async () => {
  // Existing users go straight to claiming a property (or back to the claim
  // step they were bounced from).
  let redirectPath = resolvePostAuthPath(
    localStorage.getItem("redirectAfterLogin"),
  );
  localStorage.removeItem("redirectAfterLogin");
  // A plain fallback (no in-flow step being resumed) for someone who already
  // has at least one claimed passport should land them on their passport
  // list, not the "which property are you claiming" search screen or the
  // join-umu member hub — see PASSPORT_LIST_PATH.
  if (redirectPath === FLOW_HOME || redirectPath === MEMBER_HOME) {
    try {
      const passports = await $fetch<any[]>(`${config.public.apiBase}/passport/my`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (Array.isArray(passports) && passports.length > 0) {
        redirectPath = PASSPORT_LIST_PATH;
      }
    } catch {
      // Non-fatal — fall back to the existing FLOW_HOME/MEMBER_HOME behaviour.
    }
  }
  // replace: true — sign-in is a detour, not a page the user should ever land
  // back on by pressing back.
  await navigateTo(redirectPath, { replace: true });
};

const handleLogin = async () => {
  loginError.value = "";
  loginLoading.value = true;
  try {
    const response: any = await login(emailInput.value, passwordInput.value);
    storeTokens(response);
    setSessionFlag();
    await redirectAfterAuth();
  } catch {
    loginError.value = "Incorrect email or password. Please try again.";
  } finally {
    loginLoading.value = false;
  }
};

// Forgot password
const resetEmail = ref("");
const resetToken = ref("");
const resetError = ref("");
const resetLoading = ref(false);

const startForgotPassword = () => {
  resetEmail.value = emailInput.value;
  resetError.value = "";
  resetStep.value = "email";
};

// OTP
const otpDigits = ref<string[]>(["", "", "", "", "", ""]);
const otpRefs = ref<HTMLInputElement[]>([]);
const otpValue = computed(() => otpDigits.value.join(""));

const onOtpInput = (index: number) => {
  const val = otpDigits.value[index];
  if (val && index < 5) otpRefs.value[index + 1]?.focus();
};
const onOtpBackspace = (index: number) => {
  if (!otpDigits.value[index] && index > 0) {
    otpDigits.value[index - 1] = "";
    otpRefs.value[index - 1]?.focus();
  }
};
const onOtpPaste = (e: ClipboardEvent) => {
  const text =
    e.clipboardData?.getData("text")?.replace(/\D/g, "").slice(0, 6) ?? "";
  text.split("").forEach((ch, i) => {
    otpDigits.value[i] = ch;
  });
  otpRefs.value[Math.min(text.length, 5)]?.focus();
};

const resendCountdown = ref(0);
let resendTimer: ReturnType<typeof setInterval> | null = null;
const startResendCountdown = () => {
  resendCountdown.value = 60;
  resendTimer = setInterval(() => {
    resendCountdown.value--;
    if (resendCountdown.value <= 0 && resendTimer) {
      clearInterval(resendTimer);
      resendTimer = null;
    }
  }, 1000);
};

const handleForgotPassword = async () => {
  if (!resetEmail.value) return;
  resetError.value = "";
  resetLoading.value = true;
  try {
    await $fetch(`${config.public.apiBase}/auth/forgot-password`, {
      method: "POST",
      body: { email: resetEmail.value },
    });
    otpDigits.value = ["", "", "", "", "", ""];
    resetStep.value = "sent";
    startResendCountdown();
  } catch {
    resetError.value = "Something went wrong. Please try again.";
  } finally {
    resetLoading.value = false;
  }
};

const handleVerifyResetOtp = async () => {
  if (otpValue.value.length < 6) return;
  resetError.value = "";
  resetLoading.value = true;
  try {
    const res: any = await $fetch(
      `${config.public.apiBase}/auth/verify-reset-otp`,
      {
        method: "POST",
        body: { email: resetEmail.value, code: otpValue.value },
      },
    );
    resetToken.value = res.resetToken;
    newPassword.value = "";
    confirmPassword.value = "";
    resetStep.value = "newPassword";
  } catch {
    resetError.value = "Invalid or expired code. Please try again.";
  } finally {
    resetLoading.value = false;
  }
};

// New password
const newPassword = ref("");
const confirmPassword = ref("");
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);

const passwordsMatch = computed(
  () =>
    newPassword.value.length >= 8 &&
    newPassword.value === confirmPassword.value,
);

const passwordStrength = computed(() => {
  const p = newPassword.value;
  let score = 0;
  if (p.length >= 8) score++;
  if (/[A-Z]/.test(p)) score++;
  if (/[0-9]/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  return score;
});
const strengthBg = computed(() => {
  if (passwordStrength.value <= 1) return "#ef4444";
  if (passwordStrength.value === 2) return "#f59e0b";
  if (passwordStrength.value === 3) return "#3b82f6";
  return "#00a19a";
});
const strengthColor = strengthBg;
const strengthLabel = computed(() => {
  if (passwordStrength.value <= 1) return "Weak";
  if (passwordStrength.value === 2) return "Fair";
  if (passwordStrength.value === 3) return "Good";
  return "Strong";
});

const handleResetPassword = async () => {
  if (!passwordsMatch.value) {
    resetError.value = "Passwords do not match.";
    return;
  }
  resetError.value = "";
  resetLoading.value = true;
  try {
    await $fetch(`${config.public.apiBase}/auth/reset-password`, {
      method: "POST",
      body: { resetToken: resetToken.value, newPassword: newPassword.value },
    });
    resetStep.value = "success";
  } catch {
    resetError.value =
      "Failed to update password. The reset link may have expired.";
  } finally {
    resetLoading.value = false;
  }
};

// Single submit handler — dispatches based on step
const onPrimary = () => {
  if (resetStep.value === "idle") return handleLogin();
  if (resetStep.value === "email") return handleForgotPassword();
  if (resetStep.value === "otp") return handleVerifyResetOtp();
  if (resetStep.value === "newPassword") return handleResetPassword();
};
</script>

<style scoped>
/* ── Split-screen layout ── */
/* Height of the site navbar above the page (its bar plus 1px border), which
   the split below takes off the window. Mirrors LandingNav.vue's sizes. */
.signin-page {
  --ln-h: 77px;
}
@media (min-width: 1367px) {
  .signin-page {
    --ln-h: calc(76px * var(--wide-zoom, 1) + 1px);
  }
}
@media (max-width: 640px) {
  .signin-page {
    --ln-h: 65px;
  }
}

.signin-split {
  position: relative;
  /* The window below the site navbar (LandingNav: 76px, 64px on phones,
     scaled with the page on big screens). Every "fits one screen" sum on this
     page works from this rather than 100vh. */
  --signin-vh: calc(100vh - var(--ln-h));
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
  --signin-zoom: 1;
  /* Panel padding and the gap under the logo row. The form panel adds up the
     same amounts, so the two titles sit on one line. Taller windows get more of
     both. vh is divided by the zoom because it is used inside zoomed blocks. */
  --signin-pad: clamp(
    18px,
    calc((var(--signin-vh) / var(--signin-zoom) - 607px) * 0.15 + 18px),
    40px
  );
  --signin-lead: clamp(
    18px,
    calc((var(--signin-vh) / var(--signin-zoom) - 607px) * 0.24 + 18px),
    110px
  );
  /* Width of the brand column side by side: half the window, less half a
     scrollbar and the panel padding. Not cqi: Safari scales cqi by the zoom a
     second time, which blew the heading up past its panel on big screens. */
  --signin-col: calc((50vw - 8px) / var(--signin-zoom) - 96px);
}

/* Top right of the page, level with the logo, in every layout. */
.signin-back {
  position: absolute;
  z-index: 1;
  top: var(--signin-pad);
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
.signin-back svg {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  transition: transform 0.18s;
}
.signin-back:hover {
  background: #00857f;
  border-color: #00857f;
}
.signin-back:hover svg {
  transform: translateX(-3px);
}
.signin-back:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 2px;
}

/* ── Left brand panel (light) ── */
.signin-aside {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 40px 48px;
  color: #231d45;
  overflow: hidden;
  min-width: 0;
}

.signin-aside-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 16px;
}

/* Same lockup as sign-up and verification: the mark plus the wordmark. */
.signin-logo {
  display: inline-flex;
  align-items: center;
  gap: 13px;
}
.signin-logo-mark {
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.signin-logo-mark img {
  width: 42px;
  height: 42px;
  display: block;
}
.signin-logo strong {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: #231d45;
}
/* Top right, across from the logo: two lines hung on a slim teal rule. */
.signin-aside-intro {
  position: relative;
  display: grid;
  gap: 3px;
  padding-left: 15px;
}
.signin-aside-intro::before {
  content: "";
  position: absolute;
  inset: 2px auto 2px 0;
  width: 3px;
  border-radius: 2px;
  background: #00a19a;
}
.signin-tagline {
  margin: 0;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.35;
  color: #231d45;
  white-space: nowrap;
}

/* Left-aligned column, same as the sign-up panel. */
.signin-aside-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-width: 500px;
  text-align: left;
}

/* Small heading above each panel's title - same style as sign-up. */
.signin-eyebrow {
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  line-height: 1.5;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  color: #00a19a;
}

.signin-welcome {
  margin: 8px 0 0;
  font-size: clamp(46px, 4.4vw, 60px);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: #231d45;
}
.signin-welcome-accent {
  display: block;
  color: #00a19a;
}
.signin-welcome-sub {
  margin: 14px 0 0;
  font-size: 17px;
  line-height: 1.5;
  color: #635f7b;
  max-width: 40ch;
  text-wrap: balance;
}

.signin-passports {
  width: 100%;
  max-width: 460px;
  margin: 18px 0 0;
}
.signin-passports img {
  display: block;
  width: 100%;
  height: auto;
}
.signin-passports figcaption {
  margin-top: 8px;
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
  text-wrap: balance;
  color: #6b6783;
}

.signin-extras {
  width: 100%;
}
.signin-note {
  width: 100%;
  max-width: 460px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid rgba(0, 161, 154, 0.32);
}
.signin-note-title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: #00857f;
}
.signin-note-text {
  margin: 3px 0 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.5;
  text-wrap: balance;
  color: #635f7b;
}

.signin-aside .signin-founder-promo {
  align-self: stretch;
  margin: 16px 0 0;
  text-align: left;
}
.signin-founder-promo :deep(.fp-compact-title) {
  text-wrap: balance;
}

/* Side by side: the brand copy fills its panel from the logo's edge to the
   tagline's edge. Every section keeps a clear gap from the next, so on a short
   window the page scrolls instead of squeezing them together. Sizes follow the
   column's own width (--signin-col). */
@media (min-width: 881px) and (orientation: landscape) {
  .signin-aside {
    padding: calc(var(--signin-pad) * var(--signin-zoom))
      calc(48px * var(--signin-zoom));
  }
  .signin-aside-top {
    height: 42px;
    margin-bottom: calc(var(--signin-lead) + 14px);
  }
  .signin-aside-body {
    max-width: none;
    container-type: inline-size;
  }
  .signin-welcome {
    margin-top: 0;
    font-size: calc(var(--signin-col) * 0.095);
    white-space: nowrap;
  }
  .signin-welcome-accent {
    display: inline;
  }
  .signin-welcome-sub {
    margin-top: 14px;
    max-width: none;
    font-size: clamp(14.5px, calc(var(--signin-col) * 0.026), 17px);
  }
  /* Takes any spare height on a tall window, split above and below. */
  .signin-passports {
    max-width: min(
      max(72%, min(100%, var(--signin-vh) / var(--signin-zoom) - 437px)),
      max(300px, calc((var(--signin-vh) / var(--signin-zoom) - 420px) * 2))
    );
    margin: auto;
    padding: 28px 0;
  }
  .signin-passports figcaption {
    margin-top: 14px;
  }
  .signin-split .signin-extras {
    margin-top: 0;
    padding-top: 24px;
  }
  .signin-split .signin-aside-foot {
    margin: 26px 0 8px;
  }
  .signin-split .signin-main {
    padding: calc(
        (var(--signin-pad) + 42px + var(--signin-lead)) * var(--signin-zoom)
      )
      calc(40px * var(--signin-zoom)) calc(18px * var(--signin-zoom));
  }
}
/* The two notes share a row wherever there is width for it. */
@media (min-width: 701px) {
  .signin-extras {
    display: grid;
    grid-template-columns: 244px 1fr;
    align-items: center;
    gap: 30px;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid rgba(0, 161, 154, 0.32);
  }
  .signin-extras .signin-note {
    margin: 0;
    padding: 0;
    border: 0;
  }
  .signin-aside .signin-extras .signin-founder-promo {
    margin: 0;
  }
}
/* Narrow panels (tablet landscape): no room for two notes in a row. */
@container (max-width: 539px) {
  .signin-extras {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.signin-aside-foot {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 28px 0 0;
  font-size: 12.5px;
  font-weight: 600;
  color: #9490a3;
}
.signin-aside-foot svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* ── Right form panel ── */
.signin-main {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 40px;
  /* Grid items default to min-width:auto, so a wide child (the 6-box OTP row)
     stretched this track past the viewport. The app shell clips overflow-x, so
     that showed up as cut-off content rather than a scrollbar. */
  min-width: 0;
}
.signin-main-inner {
  width: 100%;
  max-width: 420px;
  /* As a flex item this defaults to min-width:auto, so any wide child (the
     6-box OTP row) would push the column past the screen instead of letting
     the child shrink. */
  min-width: 0;
}

.signin-shell {
  width: 100%;
}
.signin-panel-wrap {
  width: 100%;
}

/* Reuse the plain panel/form look — strip the card chrome. Needs to outrank
   the later `.auth-form` rule, whose 24px side padding was indenting every
   field relative to the panel heading above it. */
.signin-panel-wrap .signin-panel {
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
  backdrop-filter: none;
}

.signin-form-head {
  margin-bottom: 24px;
}
.signin-form-title {
  margin: 8px 0 0;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: #231d45;
}
.signin-form-sub {
  margin: 8px 0 0;
  font-size: 15px;
  line-height: 1.5;
  color: #6b6783;
}

/* Logout / session toast */
.logged-out-toast {
  margin: 0 0 24px;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
}
.signin-panel-wrap .logged-out-toast--teal {
  background: #e9f7f5;
  border: 1px solid #c3e7e2;
  color: #00857f;
}

/* Inputs */
.signin-panel-wrap .form-input {
  background: #fcfcfb;
  border: 1.5px solid #e3e1ea;
  border-radius: 12px;
  padding: 15px 14px;
  font-size: 14.5px;
  color: #231d45;
}
.signin-panel-wrap .form-input.with-icon {
  padding-left: 42px;
}
.signin-panel-wrap .form-input::placeholder {
  color: #a39fb2;
  font-weight: 500;
}
.signin-panel-wrap .form-input:focus {
  background: #fff;
  border-color: #00a19a;
  box-shadow: 0 0 0 4px rgba(0, 161, 154, 0.12);
}
.signin-panel-wrap .form-input-icon,
.signin-panel-wrap .form-input-action {
  color: #a39fb2;
}
.signin-panel-wrap .form-label {
  color: #231d45;
  font-size: 13px;
  font-weight: 800;
  margin-bottom: 8px;
}
.signin-panel-wrap .form-field {
  margin-bottom: 18px;
}

/* Solid teal primary button */
.signin-panel .btn-primary--futuristic {
  position: relative;
  overflow: hidden;
  background: #00a19a;
  border-radius: 14px;
  padding: 17px 18px;
  font-size: 15.5px;
  box-shadow: 0 10px 22px rgba(0, 161, 154, 0.22);
  margin-top: 4px;
}
.signin-panel .btn-primary--futuristic::before {
  display: none;
}
.signin-panel .btn-primary--futuristic:hover {
  background: #00857f;
}

/* Forgot password link */
.signin-panel .btn-text {
  font-size: 14px;
  font-weight: 800;
  color: #231d45;
}
.signin-panel .btn-text:hover {
  color: #00857f;
}

/* Sits under the password field, right-aligned with it. */
.signin-forgot {
  display: flex;
  justify-content: flex-end;
  margin: -8px 0 14px;
}
.signin-forgot .btn-text {
  margin: 0;
  padding: 8px 0;
  font-size: 13.5px;
  color: #00857f;
}
.signin-forgot .btn-text:hover {
  color: #231d45;
}
.btn-arrow {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
}

.signin-footer {
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #6b6783;
  margin-top: 26px;
  padding: 22px 0 0;
  border-top: 1px solid #dddbe4;
}
.signin-footer a {
  color: #00a19a;
  font-weight: 800;
  text-decoration: none;
}
.signin-footer a:hover {
  color: #00857f;
}

/* Confirm states reuse the right panel look */
.confirm-state--futuristic {
  min-height: auto;
  background: transparent;
}
.confirm-state--futuristic .confirm-icon {
  background: #e9f7f5;
  border-color: #bfe6e1;
  color: #00a19a;
}
.confirm-state--futuristic .confirm-h,
.confirm-state--futuristic .confirm-sub strong {
  color: #231d45;
}
.confirm-state--futuristic .confirm-sub {
  color: #6b6783;
}

/* Logged-out / session toast */
.logged-out-toast {
  margin: 0 0 20px;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}
.logged-out-toast svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
.logged-out-toast--teal {
  background: #f2faf8;
  border: 1px solid #e5f4f2;
  color: #007e78;
}
.logged-out-toast--yellow {
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.3);
  color: #92400e;
}

/* Form */
.auth-form {
  padding: 22px 24px 18px;
}
.form-field {
  margin-bottom: 18px;
}
.form-label {
  display: block;
  font-size: 13px;
  font-weight: 800;
  color: #231d45;
  letter-spacing: -0.1px;
  margin-bottom: 8px;
}
.form-input-wrap {
  position: relative;
}
.form-input {
  width: 100%;
  background: #fff;
  border: 1.5px solid #ececef;
  border-radius: 12px;
  padding: 15px 14px;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 600;
  color: #231d45;
  letter-spacing: -0.1px;
  transition: all 0.15s;
  box-sizing: border-box;
}
.form-input:focus {
  outline: none;
  border-color: #00a19a;
  box-shadow: 0 0 0 4px rgba(0, 161, 154, 0.1);
}
.form-input::placeholder {
  color: #9c98ad;
  font-weight: 500;
}
.form-input.with-icon {
  padding-left: 40px;
}
.form-input.with-action {
  padding-right: 48px;
}
.form-input-icon {
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  color: #9c98ad;
  pointer-events: none;
}
.form-input-icon svg {
  width: 16px;
  height: 16px;
  display: block;
}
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
  color: #9c98ad;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.form-input-action svg {
  width: 16px;
  height: 16px;
}

/* Reset helper text above OTP */
.reset-helper-text {
  font-size: 13px;
  font-weight: 500;
  color: #6b6783;
  margin: 0 0 18px;
  line-height: 1.55;
  text-align: center;
}
.reset-helper-text strong {
  color: #231d45;
  font-weight: 800;
}

/* OTP */
.otp-boxes {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 18px;
}
/* Six fixed 46px boxes plus gaps came to 326px, wider than a 320px screen's
   content box. They flex down instead and cap at their design size. */
.otp-box {
  flex: 1 1 0;
  min-width: 0;
  max-width: 46px;
  height: 54px;
  border: 1.5px solid #ececef;
  border-radius: 12px;
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  color: #231d45;
  background: #fff;
  outline: none;
  font-family: inherit;
}
.otp-box:focus {
  border-color: #00a19a;
  box-shadow: 0 0 0 4px rgba(0, 161, 154, 0.1);
}

/* Password strength */
.password-strength {
  margin-bottom: 14px;
}
.strength-bars {
  display: flex;
  gap: 4px;
  margin-bottom: 4px;
}
.strength-bar {
  height: 4px;
  flex: 1;
  border-radius: 999px;
  transition: background 0.2s;
}
.password-strength p {
  font-size: 12px;
  margin: 0;
  font-weight: 700;
}

/* Buttons */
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
  letter-spacing: -0.2px;
  transition: all 0.18s;
  margin-top: 8px;
}
.btn-primary:hover {
  background: #00b6ae;
}
.btn-primary:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
.btn-text {
  background: transparent;
  border: none;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  color: #6b6783;
  cursor: pointer;
  padding: 10px;
  margin: 8px auto 0;
  display: block;
  letter-spacing: -0.05px;
}
.btn-text:hover {
  color: #231d45;
}
.btn-text:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* Confirm state — used for "sent" and "success" */
.confirm-state {
  padding: 28px 24px;
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.confirm-icon {
  width: 64px;
  height: 64px;
  background: #f2faf8;
  border: 1px solid #e5f4f2;
  border-radius: 50%;
  margin: 8px auto 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #00a19a;
}
.confirm-icon svg {
  width: 28px;
  height: 28px;
}
.confirm-h {
  font-size: 22px;
  font-weight: 800;
  color: #231d45;
  letter-spacing: -0.5px;
  margin-bottom: 8px;
}
.confirm-sub {
  font-size: 13px;
  font-weight: 500;
  color: #6b6783;
  line-height: 1.55;
  margin-bottom: 22px;
  letter-spacing: -0.05px;
}
/* The address is echoed back here, so a long one has to wrap rather than
   push the panel wider than the screen. */
.confirm-sub strong {
  color: #231d45;
  font-weight: 800;
  overflow-wrap: anywhere;
}
.confirm-state .btn-primary {
  width: 100%;
  max-width: 280px;
}

/* Footer */
.auth-footer {
  font-size: 13px;
  font-weight: 600;
  color: #6b6783;
  text-align: center;
  padding: 16px 24px 24px;
  letter-spacing: -0.05px;
}
.auth-footer a {
  color: #00a19a;
  font-weight: 800;
  cursor: pointer;
  text-decoration: none;
}
.auth-footer a:hover {
  color: #0d928b;
}

.error-banner {
  margin-bottom: 14px;
  padding: 12px 14px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.25);
  border-radius: 12px;
  color: #dc2626;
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
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Split layout on a narrow window (tablet landscape): each panel is ~450-550px
   wide and the tagline had no room beside the logo, so it ran into it. */
@media (min-width: 881px) and (max-width: 1099px) and (orientation: landscape) {
  .signin-tagline {
    font-size: 12.5px;
  }
}
@media (min-width: 881px) and (max-width: 989px) and (orientation: landscape) {
  .signin-tagline {
    display: none;
  }
}

/* ── Big screens ──
   The laptop page scaled by window width, like the claim pages, so the empty
   space beside the content keeps its laptop share on every monitor. */
@media (min-width: 1367px) and (orientation: landscape) {
  .signin-split {
    --signin-zoom: var(--wide-zoom, 1);
    /* Both panels sit in a centred frame, so the logo lines up with the
       landing page's logo instead of jumping to the window edge: the landing
       nav's 1180px row plus this panel's 48px padding each side, scaled like
       it. Never narrower than the laptop window, so 1367-1800px still shows
       the laptop page. */
    --signin-frame: max(calc(1276px * var(--signin-zoom)), 1366px);
    --signin-col: calc(
      min(50vw - 8px, var(--signin-frame) / 2) / var(--signin-zoom) - 96px
    );
    width: 100%;
    max-width: var(--signin-frame);
    margin-inline: auto;
    /* The page background still runs to the window edges. */
    box-shadow: 0 0 0 100vmax #f3f2ef;
    clip-path: inset(0 -100vmax);
  }
  /* Offsets are scaled by the zoom itself here. */
  .signin-back {
    zoom: var(--signin-zoom);
  }
  .signin-aside-top,
  .signin-aside-body,
  .signin-aside-foot,
  .signin-main-inner {
    zoom: var(--signin-zoom);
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
  .signin-panel-wrap .form-input {
    font-size: 16px;
  }
  /* The account link is the page's only way to sign-up - give it a
     thumb-sized hit area without changing how it looks. */
  .signin-footer a {
    display: inline-block;
    padding: 12px 4px;
    margin: -12px -4px;
  }
  .signin-split {
    grid-template-columns: 1fr;
    /* Brand band sized to its content, form panel takes the rest of the
       viewport so short states still paint to the bottom edge. */
    grid-template-rows: auto 1fr;
  }
  /* Across from the logo, on the same right edge as the content column. */
  .signin-back {
    top: 18px;
    right: max(20px, calc((100% - 460px) / 2));
    gap: 6px;
    min-height: 38px;
    padding: 0 13px 0 10px;
    font-size: 13.5px;
    border-radius: 10px;
    box-shadow: none;
  }
  .signin-back svg {
    width: 15px;
    height: 15px;
  }
  /* Thumb-sized hit area without changing how it looks. */
  .signin-back::after {
    content: "";
    position: absolute;
    inset: -6px;
  }
  .signin-aside {
    padding: 28px 28px 32px;
  }
  /* Stacked, the hero and the form share one centred column so they line up on
     the same left edge instead of drifting apart on tablet widths. */
  .signin-aside-top,
  .signin-aside-body,
  .signin-aside-foot {
    width: 100%;
    max-width: 460px;
    margin-inline: auto;
  }
  .signin-aside-top {
    margin-bottom: 20px;
  }
  .signin-aside-foot {
    display: flex;
    margin-top: 20px;
  }
  .signin-welcome {
    font-size: clamp(34px, 8vw, 46px);
    letter-spacing: -0.03em;
  }
  .signin-welcome-sub {
    margin-top: 14px;
    max-width: none;
    font-size: 16.5px;
  }
  .signin-passports,
  .signin-note {
    max-width: none;
  }
  .signin-main {
    padding: 32px 24px 48px;
  }
  .signin-main-inner {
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
  .signin-split {
    --signin-tab: 1;
  }
  .signin-back {
    top: 30px;
    right: 48px;
    zoom: var(--signin-tab);
  }
  .signin-aside {
    padding: calc(28px * var(--signin-tab)) calc(48px * var(--signin-tab))
      calc(22px * var(--signin-tab));
  }
  .signin-aside-top,
  .signin-aside-body,
  .signin-aside-foot,
  .signin-main-inner {
    max-width: none;
    zoom: var(--signin-tab);
  }
  /* Leaves room for the Back button; the tagline drops under the logo when
     the row runs out of width. */
  .signin-aside-top {
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 14px 32px;
    margin-bottom: 28px;
    padding-right: 110px;
  }
  .signin-aside-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    grid-template-rows: auto auto 1fr;
    column-gap: 28px;
  }
  .signin-welcome {
    font-size: min(46px, calc((100vw - 124px) / 13.6));
  }
  .signin-welcome-sub {
    margin-top: 10px;
    font-size: 15.5px;
  }
  .signin-passports {
    grid-area: 1 / 2 / 4 / 3;
    align-self: center;
    margin: 0;
  }
  .signin-passports figcaption {
    font-size: 12px;
  }
  .signin-extras {
    grid-column: 1 / -1;
    margin-top: 20px;
    padding-top: 18px;
  }
  .signin-aside-foot {
    margin-top: 14px;
  }
  .signin-main {
    align-items: center;
    padding: calc(24px * var(--signin-tab)) calc(48px * var(--signin-tab));
  }
  .signin-form-head {
    margin-bottom: 20px;
  }
}
@media (min-width: 820px) and (orientation: portrait) {
  .signin-split {
    --signin-tab: 1.07;
  }
}
@media (min-width: 900px) and (orientation: portrait) {
  .signin-split {
    --signin-tab: 1.17;
  }
}
@media (min-width: 960px) and (orientation: portrait) {
  .signin-split {
    --signin-tab: 1.25;
  }
}
@media (min-width: 1020px) and (orientation: portrait) {
  .signin-split {
    --signin-tab: 1.33;
  }
}
@media (min-width: 1200px) and (orientation: portrait) {
  .signin-split {
    --signin-tab: 1.56;
  }
}
@media (min-width: 1440px) and (orientation: portrait) {
  .signin-split {
    --signin-tab: 1.87;
  }
}

/* Phones — the brand panel collapses to a compact header. */
@media (max-width: 600px) {
  .signin-aside {
    padding: 20px 20px 22px;
  }
  /* Tagline on its own line under the logo. */
  .signin-aside-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 20px;
  }
  .signin-logo {
    gap: 10px;
  }
  .signin-logo-mark img {
    width: 34px;
    height: 34px;
  }
  .signin-logo strong {
    font-size: 20px;
  }
  .signin-tagline {
    font-size: 14px;
  }

  .signin-eyebrow {
    font-size: 11px;
  }
  /* One line on a phone, so the form stays close to the fold. */
  .signin-welcome {
    margin-top: 6px;
    font-size: clamp(25px, 7.6vw, 33px);
    line-height: 1.08;
  }
  .signin-welcome-accent {
    display: inline;
  }
  .signin-welcome-sub {
    margin-top: 8px;
    font-size: 14px;
  }

  .signin-passports {
    max-width: 290px;
    margin: 14px auto 0;
  }
  .signin-passports figcaption {
    margin-inline: -30px;
    font-size: 11.5px;
  }
  /* Says much the same as the line under the heading; without it the form
     starts about a tenth of a screen higher. */
  .signin-note {
    display: none;
  }
  /* Art beside the copy rather than above it - half the height. */
  .signin-aside .signin-founder-promo {
    flex-direction: row;
    align-items: center;
  }
  .signin-aside-foot {
    margin-top: 16px;
    font-size: 12px;
    gap: 7px;
  }

  .signin-main {
    padding: 26px 20px 40px;
  }
  .signin-form-head {
    margin-bottom: 18px;
  }
  .signin-form-title {
    font-size: 28px;
  }
  .signin-form-sub {
    font-size: 14px;
  }
  .signin-panel-wrap .form-field {
    margin-bottom: 14px;
  }
  /* 16px is the floor that stops iOS Safari zooming the page in on focus. */
  .signin-panel-wrap .form-input {
    padding: 14px 13px;
    font-size: 16px;
  }
  .signin-panel-wrap .form-input.with-icon {
    padding-left: 40px;
  }
  .signin-panel .btn-primary--futuristic {
    padding: 16px 18px;
    font-size: 15px;
  }
  .logged-out-toast {
    margin-bottom: 18px;
    padding: 11px 14px;
  }
}

/* Smallest phones (320px class). */
@media (max-width: 380px) {
  .signin-aside {
    padding: 16px 16px 18px;
  }
  .signin-main {
    padding: 22px 16px 36px;
  }
  .signin-back {
    top: 14px;
    right: 16px;
  }
  .signin-welcome {
    font-size: 24px;
  }
  .signin-welcome-sub {
    font-size: 13px;
  }
  .signin-passports {
    max-width: 240px;
  }
  .signin-form-title {
    font-size: 25px;
  }
  .otp-boxes {
    gap: 6px;
  }
  .otp-box {
    height: 50px;
    font-size: 20px;
  }
}
</style>
