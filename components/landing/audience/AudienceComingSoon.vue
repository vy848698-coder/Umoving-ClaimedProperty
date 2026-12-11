<template>
  <!-- The closing of a "Who it's for" page: a Passport that is coming soon.
       Copy beside the art on the page background, like the hero; no card. -->
  <section class="bp" aria-labelledby="bp-title">
    <div class="wn-inner bp-inner">
      <div class="bp-copy">
        <p class="wn-eyebrow">Coming soon</p>
        <h2 id="bp-title" class="wn-title">{{ title }} <TypedPhrase v-if="typed" :text="typed" flow /></h2>
        <p class="wn-text bp-text">{{ text }}</p>
        <FreeAccountLink class="hm-btn bp-btn">
          Register for free <span aria-hidden="true">→</span>
        </FreeAccountLink>
        <p class="hm-micro bp-micro">
          Availability and coverage will vary. Information does not replace independent professional
          advice or checks.
        </p>
      </div>
      <img
        class="bp-art"
        :class="{ 'is-flat': art.shadow === false }"
        :style="{ '--art-scale': art.scale ?? 1 }"
        :src="art.src"
        :alt="art.alt"
        :width="art.width"
        :height="art.height"
        loading="lazy"
        decoding="async"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import FreeAccountLink from '~/components/landing/FreeAccountLink.vue'

defineProps<{
  title: string
  /** The headline's teal ending, typed in after the title. */
  typed?: string
  text: string
  /**
   * `scale` enlarges art whose file has room around the book (so the books
   * stand at the same height); `shadow: false` for art that carries its own
   * backdrop and shadow.
   */
  art: {
    src: string
    alt: string
    width: number
    height: number
    scale?: number
    shadow?: boolean
  }
}>()
</script>

<style scoped>
.bp-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  align-items: center;
  gap: 48px;
  padding-top: 8px;
  padding-bottom: 88px;
}
.bp-text {
  max-width: 700px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}
.bp-btn {
  margin-top: 28px;
}
.bp-micro {
  max-width: 560px;
  margin-top: 16px !important;
}
/* Sized by height, so a portrait (Buyer) and a landscape (Landlord)
   artwork stand at the same height. */
.bp-art {
  justify-self: center;
  width: auto;
  max-width: 100%;
  height: calc(330px * var(--art-scale, 1));
  object-fit: contain;
  filter: drop-shadow(0 26px 30px rgba(35, 29, 69, 0.14));
}
.bp-art.is-flat {
  filter: none;
}

@media (max-width: 900px) {
  .bp-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .bp-art {
    grid-row: 1;
    height: calc(250px * var(--art-scale, 1));
  }
}
@media (max-width: 640px) {
  .bp-inner {
    padding-top: 0;
    padding-bottom: 56px;
  }
  .bp-text {
    font-size: 15.5px;
  }
}
</style>
