<template>
  <!-- A soft teal tile, no edge rule: an aside pointing to another
       "Who it's for" page. -->
  <div class="ap">
    <h3>{{ title }}</h3>
    <p class="wn-text">{{ text }}</p>
    <SiteNavLink v-if="to" :to="to" class="wn-link ap-link">
      {{ linkLabel }} <span aria-hidden="true">→</span>
    </SiteNavLink>
  </div>
</template>

<script setup lang="ts">
import SiteNavLink from '~/components/landing/SiteNavLink.vue'

defineProps<{ title: string; text: string; linkLabel?: string; to?: string }>()
</script>

<style scoped>
.ap {
  margin-top: 36px;
  padding: 36px 40px 38px;
  background: #e3f0ec;
  border-radius: 22px;
}
.ap h3 {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.ap .wn-text {
  max-width: 900px;
  margin: 10px 0 0;
  text-wrap: pretty;
}
.ap-link {
  margin-top: 22px;
}

@media (max-width: 640px) {
  .ap {
    margin-top: 28px;
    padding: 24px 22px 26px;
    border-radius: 18px;
  }
  .ap h3 {
    font-size: 21px;
  }
}
</style>
