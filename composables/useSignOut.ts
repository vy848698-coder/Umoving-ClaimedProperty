import { useAuth } from '~/composables/useAuth'
import { clearSessionFlag } from '~/composables/useSessionFlag'
import { SIGNIN_PATH, rememberAccount } from '~/utils/appFlow'

// Same sign-out as the (now hidden) profile page: tell the backend (via
// useAuth().logout(), which revokes the httpOnly refresh-token cookie),
// then clear account-scoped caches, whatever the network does.
export function useSignOut() {
  const { logout } = useAuth()
  const signingOut = ref(false)

  const signOut = async () => {
    if (signingOut.value) return
    signingOut.value = true
    try {
      await logout()
    } finally {
      localStorage.removeItem('redirectAfterLogin')
      localStorage.removeItem('umu_role')
      // Drop the "probably signed in" routing hint too, or the next page
      // load still guesses signed-in (sign-in page bouncing to /claim, the
      // signed-in-only footer flashing) until the refresh fails.
      clearSessionFlag()
      rememberAccount()
      signingOut.value = false
      await navigateTo(`${SIGNIN_PATH}?reason=logout`, { replace: true })
    }
  }

  return { signOut, signingOut }
}
