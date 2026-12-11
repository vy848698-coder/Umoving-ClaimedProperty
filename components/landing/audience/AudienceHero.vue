<template>
  <section class="hh" aria-labelledby="hh-title">
    <div class="wn-inner hh-inner" :class="{ 'has-passport': !art }">
      <div class="hh-copy">
        <p class="wn-eyebrow">{{ eyebrow }}</p>
        <h1 id="hh-title" class="hh-title">
          <span>{{ title }}</span>
          <em v-if="typeof typeAccent === 'string'">{{ accent.slice(0, -typeAccent.length) }}<TypedPhrase :text="typeAccent" flow /></em>
          <em v-else-if="typeAccent"><TypedPhrase :text="accent" flow /></em>
          <em v-else>{{ accent }}</em>
        </h1>
        <p class="hh-lede">{{ lede }}</p>
        <component :is="free ? FreeAccountLink : ClaimLink" class="hm-btn hh-btn">
          {{ cta }} <span aria-hidden="true">→</span>
        </component>
        <p class="hm-micro hh-micro">{{ micro }}</p>
      </div>

      <!-- No artwork given: the Product page's Passport with its three cards,
           so the book looks the same on every page. -->
      <PassportArt v-if="!art" />

      <!-- The page's own artwork (buyers, landlords), with its caption. -->
      <figure
        v-else
        class="hh-art"
        :class="{ 'is-flat': art.shadow === false }"
        :style="{ '--art-scale': art.scale ?? 1 }"
      >
        <img
          :src="art.src"
          :alt="art.alt"
          :width="art.width"
          :height="art.height"
          fetchpriority="high"
          decoding="async"
        />
        <figcaption>{{ caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
// The hero of a "Who it's for" page (pages/homeowners.vue, pages/sellers.vue):
// the client's words for that audience beside the Passport artwork.
import ClaimLink from '~/components/landing/ClaimLink.vue'
import FreeAccountLink from '~/components/landing/FreeAccountLink.vue'
import PassportArt from '~/components/landing/PassportArt.vue'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

withDefaults(
  defineProps<{
    eyebrow: string
    /** The headline's first line, in navy. */
    title: string
    /** Its second line, in teal. */
    accent: string
    /** Type the teal line in, like the other site headlines; a string types
     *  only that ending of it. */
    typeAccent?: boolean | string
    lede: string
    cta: string
    /** The button opens a free account instead of a claim. */
    free?: boolean
    micro?: string
    caption?: string
    /**
     * Artwork of the page's own beside the copy; without it, the Product
     * page's Property Passport (PassportArt).
     * `scale` enlarges art whose file has room around the book; `shadow: false`
     * for art that carries its own shadow.
     */
    art?: {
      src: string
      alt: string
      width: number
      height: number
      scale?: number
      shadow?: boolean
    }
  }>(),
  {
    free: false,
    typeAccent: false,
    micro: 'Founding eligibility and verification apply.',
    caption: 'Property Passport · Available now',
    art: undefined,
  },
)
</script>

<style scoped>
.hh-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: 48px;
  padding: 56px 0 88px;
}
/* The Passport with its cards takes the Product hero's equal columns. */
.hh-inner.has-passport {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 56px;
}
@media (min-width: 1181px) and (max-width: 1366px) {
  .hh-inner.has-passport {
    gap: 44px;
  }
}
@media (max-width: 1180px) {
  .hh-inner.has-passport {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
}

.hh-title {
  margin-top: 14px !important;
  font-size: 68px;
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.045em;
  color: #231d45;
}
/* Only the two lines: the typed phrase inside the teal line stays inline. */
.hh-title > span,
.hh-title > em {
  display: block;
}
.hh-title em {
  font-style: normal;
  color: #00a19a;
}

.hh-lede {
  max-width: 580px;
  margin-top: 26px !important;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
  text-wrap: pretty;
}

.hh-btn {
  margin-top: 34px;
}
.hh-micro {
  margin-top: 14px !important;
}

/* The book stands on its own plinth; no card behind it. */
.hh-art {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
}
.hh-art img {
  display: block;
  width: min(100%, calc(400px * var(--art-scale, 1)));
  height: auto;
  filter: drop-shadow(0 26px 30px rgba(35, 29, 69, 0.16));
}
.hh-art.is-flat img {
  filter: none;
}
.hh-art figcaption {
  margin-top: 22px;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}

@media (max-width: 1100px) {
  .hh-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-top: 32px;
  }
  .hh-copy {
    max-width: 660px;
  }
  .hh-art img {
    width: min(100%, calc(340px * var(--art-scale, 1)));
  }
}
@media (max-width: 640px) {
  .hh-inner {
    gap: 32px;
    padding: 24px 0 56px;
  }
  .hh-title {
    font-size: clamp(38px, 11.4vw, 52px);
  }
  .hh-lede {
    margin-top: 20px !important;
    font-size: 16px;
  }
  .hh-btn {
    margin-top: 28px;
  }
  .hh-art img {
    width: min(78%, calc(300px * var(--art-scale, 1)));
  }
  .hh-art figcaption {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
}
</style>
