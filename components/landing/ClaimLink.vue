<template>
  <NuxtLink :to="path" @click="stashClaimIntent"><slot /></NuxtLink>
</template>

<script setup lang="ts">
import { SIGNIN_PATH, SIGNUP_PATH, hasKnownAccount, stashClaimIntent } from '~/utils/appFlow'

// Every "Claim my Property Passport" link on the landing page: sign-in for
// someone who already has an account, sign-up for everyone else. Both go on to
// the claim. The server can't tell, so the first render is always sign-up.
const path = ref(SIGNUP_PATH)
onMounted(() => {
  if (hasKnownAccount()) path.value = SIGNIN_PATH
})
</script>
