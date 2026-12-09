<template>
  <NuxtLink :to="SIGNUP_PATH" @click="stashClaimIntent"><slot /></NuxtLink>
</template>

<script setup lang="ts">
import { SIGNUP_PATH, stashClaimIntent } from '~/utils/appFlow'

// Every "Claim my Property Passport" link on the public site goes to
// registration, as in the client's site (2026-12-09: "claim -> registration"),
// then on to the claim. Someone who already has an account signs in from
// there; the claim intent carries over either way.
</script>
