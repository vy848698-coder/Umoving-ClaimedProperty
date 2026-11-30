import { readonly, ref } from 'vue'

// In-memory access-token store (security review finding #7, 2026-11-15).
// The JWT used to live in localStorage, readable by ANY script running on
// the page — an XSS bug anywhere in the app, or a compromised third-party
// script, could read it and impersonate the user for its full lifetime.
// This keeps it only in a plain module-level variable: gone the instant
// the tab/process ends, invisible to devtools' Application > Storage tab,
// and unreachable via the localStorage/sessionStorage APIs an injected
// <script> would use.
//
// The long-lived refresh token already lives in an httpOnly cookie (12
// Oct 2026 hardening, see backend src/auth/refresh-cookie.ts) and is what
// repopulates this on every fresh load/reload — see
// plugins/auth-refresh.client.ts. Losing this value on reload is the
// deliberate trade-off that makes the rest of it safe.
let accessToken: string | null = null

// Reactive mirror of "is there a token", for UI that has to follow sign-in
// and sign-out live (the site footer's account links). Only a boolean, never
// the token itself. null = not settled yet on this page load: the refresh in
// plugins/auth-refresh.client.ts is fire-and-forget, so right after a reload
// getToken() is briefly null even for a signed-in user.
const tokenPresent = ref<boolean | null>(null)
export const hasAccessToken = readonly(tokenPresent)

export function getToken(): string | null {
  return accessToken
}

export function setToken(token: string | null): void {
  accessToken = token
  tokenPresent.value = !!token
}

export function clearToken(): void {
  accessToken = null
  tokenPresent.value = false
}
