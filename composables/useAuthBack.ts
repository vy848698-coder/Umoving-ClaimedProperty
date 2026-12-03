import { LANDING_PATH } from '~/utils/appFlow'

// Back button on the sign-in and sign-up pages. Returns to the previous page
// only when a signed-out visitor can open it. After a sign-out or an expired
// session the previous page is a protected one, which would bounce straight
// back here, so those (and direct visits) go to the landing page instead.
const OPEN_PAGES = /^\/(founding-homeowners|onboarding\/(signin|signup|join-the-million)|legal\/|shared)/

export function useAuthBack() {
  const router = useRouter()
  const route = useRoute()

  return () => {
    const previous = (router.options.history.state as { back?: unknown }).back
    if (
      typeof previous === 'string' &&
      OPEN_PAGES.test(previous) &&
      previous.split('?')[0] !== route.path
    ) {
      router.back()
    } else {
      navigateTo(LANDING_PATH)
    }
  }
}
