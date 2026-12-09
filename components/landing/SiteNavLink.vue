<template>
  <!-- A section of the home page: glides there when already on it. -->
  <a v-if="isSection" :href="onLanding ? to : `${LANDING_PATH}${to}`" @click.exact="glide">
    <slot />
  </a>
  <NuxtLink v-else :to="to" @click.exact="topIfHere"><slot /></NuxtLink>
</template>

<script setup lang="ts">
import { LANDING_PATH } from '~/utils/appFlow'
import { scrollToSection } from '~/utils/landingSections'

// One link of the site navigation (utils/landingSections.ts): "#id" for a
// section of the Founding Homeowners page, anything else is a route.
const props = defineProps<{ to: string }>()

const route = useRoute()
const isSection = computed(() => props.to.startsWith('#'))
const onLanding = computed(() => route.path.replace(/\/+$/, '') === LANDING_PATH)

function glide(event: MouseEvent) {
  if (onLanding.value) scrollToSection(event)
}

// A link to the page you're already on (Why Now on Why Now) would do
// nothing, so it glides back to the top, as Home does on the home page.
function topIfHere() {
  if (route.path.replace(/\/+$/, '') !== props.to.replace(/\/+$/, '')) return
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
}
</script>
