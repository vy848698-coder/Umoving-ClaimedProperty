// Composable for property passport claim & status check
export const usePassportClaim = () => {
  const config = useRuntimeConfig()
  const base = config.public.apiBase

  const token = () =>
    typeof window !== 'undefined' ? getToken() : null

  const headers = () => ({
    Authorization: `Bearer ${token()}`,
    'Content-Type': 'application/json',
  })

  interface PassportStatus {
    hasPassport: boolean
    passportId: string | null
    passportStatus?: string
    isOwner: boolean
    isCollaborator: boolean
    isBuyer?: boolean
    canAccess?: boolean
    isPublished?: boolean
  }

  const getPassportStatus = async (
    propertyId: string,
  ): Promise<PassportStatus> => {
    try {
      return await $fetch<PassportStatus>(
        `${base}/property/${propertyId}/passport-status`,
        { headers: headers() },
      )
    } catch {
      return {
        hasPassport: false,
        passportId: null,
        isOwner: false,
        isCollaborator: false,
      }
    }
  }

  // Property claims (propertyId set) come back with status:'PENDING_PAYMENT'
  // and no type yet - type is chosen later via setPassportType(), once HM
  // Land Registry has verified ownership. The claim isn't active until
  // createClaimPaymentIntent + setPassportType + activatePassport all
  // complete - same paid flow as the mobile app, matched here so nothing
  // is free and the backend's payment/ownership gates are actually
  // satisfied rather than bypassed. Manual passports / landlord->seller
  // converts (opts.type provided, no propertyId flow involved) come back
  // already 'IN_PROGRESS' (no HMLR involved, free as before).
  const claimPassport = async (
    propertyId: string,
    addressLine1: string,
    postcode: string,
    opts: { type?: 'seller' | 'landlord'; isHmo?: boolean } = {},
  ): Promise<{ passportId: string; status: string }> => {
    return $fetch<{ passportId: string; status: string }>(`${base}/passport/create`, {
      method: 'POST',
      headers: headers(),
      body: {
        propertyId,
        addressLine1,
        postcode,
        ...(opts.type ? { type: opts.type } : {}),
        ...(opts.isHmo ? { isHmo: true } : {}),
      },
    })
  }

  // Owner-claim payment - flat Founding Homeowner Property Passport price
  // (client pricing update, 2026-12-05), covering identity + ownership
  // verification regardless of whether either was already done. Amount is
  // decided server-side; returned here purely for display.
  // kycAlreadyVerified/hmlrAlreadyVerified no longer affect the price but
  // still tell the frontend which checks are already done.
  const createClaimPaymentIntent = async (
    passportId: string,
  ): Promise<{
    clientSecret: string
    paymentId: string
    amount: number
    kycAlreadyVerified: boolean
    hmlrAlreadyVerified: boolean
  }> => {
    return $fetch(`${base}/payment/create-claim-intent`, {
      method: 'POST',
      headers: headers(),
      body: { passportId },
    })
  }

  // Sets the seller/landlord choice on a paid property claim - call once HM
  // Land Registry has verified ownership, right before activatePassport().
  const setPassportType = async (
    passportId: string,
    type: 'seller' | 'landlord',
    isHmo = false,
  ): Promise<{ passportId: string; status: string }> => {
    return $fetch<{ passportId: string; status: string }>(
      `${base}/passport/${passportId}/set-type`,
      {
        method: 'POST',
        headers: headers(),
        body: { type, ...(isHmo ? { isHmo: true } : {}) },
      },
    )
  }

  // Seeds the passport's sections once createClaimPaymentIntent's Stripe
  // charge has succeeded and setPassportType() has set a type. Safe to call
  // again if it somehow gets retried - the backend no-ops once the
  // passport is already active.
  const activatePassport = async (passportId: string): Promise<{ passportId: string }> => {
    return $fetch<{ passportId: string }>(`${base}/passport/${passportId}/activate`, {
      method: 'POST',
      headers: headers(),
    })
  }

  const unlockPassport = async (passportId: string): Promise<{ passportId: string }> => {
    return $fetch<{ passportId: string }>(`${base}/passport/${passportId}/buyer-unlock`, {
      method: 'POST',
      headers: headers(),
    })
  }

  const convertLandlordToSeller = async (
    landlordPassportId: string,
  ): Promise<{ passportId: string; transferredSectionKeys: string[] }> => {
    return $fetch(`${base}/passport/${landlordPassportId}/convert-to-seller`, {
      method: 'POST',
      headers: headers(),
      body: { acknowledged: true },
    })
  }

  return {
    getPassportStatus,
    claimPassport,
    createClaimPaymentIntent,
    setPassportType,
    activatePassport,
    unlockPassport,
    convertLandlordToSeller,
  }
}
