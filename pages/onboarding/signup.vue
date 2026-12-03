<template>
  <SignupScreen />
</template>

<script setup lang="ts">
import SignupScreen from '~/components/auth/SignupScreen.vue'

definePageMeta({
  title: 'Create Account | UmovingU',
  middleware: 'guest',
})
</script>
