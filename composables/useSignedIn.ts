import { computed, onMounted, ref } from 'vue'
import { hasAccessToken } from '~/composables/useAuthToken'

// "Is someone signed in?" for UI that must render the same on the server
// and the client (site footer, legal-page navbar).
//
// The server only sees the non-secret routing-hint cookie (see
// composables/useSessionFlag.ts), so the first render - server and
// hydration alike - uses that. After mount the real token state takes over
// once it has settled: the refresh on page load succeeding, a sign-in, a
// sign-out or a 401. The cookie can be stale, which is why it's only
// trusted until then.
export function useSignedIn() {
  const sessionHint = useCookie('umu_has_session_integration')
  const mounted = ref(false)
  onMounted(() => {
    mounted.value = true
  })
  return computed(() => {
    if (mounted.value && hasAccessToken.value !== null) return hasAccessToken.value
    return !!sessionHint.value
  })
}
