<template>
  <NuxtLink :to="SIGNUP_PATH" @click="stashOnboardingAction('join-umu')"><slot /></NuxtLink>
</template>

<script setup lang="ts">
import { SIGNUP_PATH, stashOnboardingAction } from '~/utils/appFlow'

// "Create my free account" / "Register for free" on the public site: sign-up
// with no claim intent, as the navbar's Create account (LandingNav.vue).
</script>
