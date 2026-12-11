<template>
  <!-- The client's dark band, as three navy cards on the page background
       (one page background, no section bands). -->
  <section class="bm" aria-labelledby="bm-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">{{ eyebrow }}</p>
      <h2 id="bm-title" class="wn-title">
        <template v-for="(line, i) in lines" :key="line"><br v-if="i" />{{ line }}</template><template v-if="typed">{{ ' ' }}<TypedPhrase :text="typed" flow /></template>
      </h2>
      <p class="wn-text bm-lead">{{ lead }}</p>

      <ol class="bm-stages">
        <li v-for="(stage, i) in stages" :key="stage.when" class="bm-card" :style="{ '--i': i }">
          <p class="bm-when">
            <span>{{ String(i + 1).padStart(2, '0') }}</span> {{ stage.when }}
          </p>
          <h3>{{ stage.title }}</h3>
          <p class="bm-text">{{ stage.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
// Three numbered navy stage cards under a heading, on a "Who it's for" page
// (the client's dark bands: Buyers' moment, Landlords' rental life).
import { useReveal } from '~/composables/useReveal'

defineProps<{
  eyebrow: string
  /** The heading, one line each. */
  lines: string[]
  /** The headline's teal ending, typed in after the last line. */
  typed?: string
  lead: string
  stages: { when: string; title: string; text: string }[]
}>()

const { el, state } = useReveal(0.2)
</script>

<style scoped>
.bm-lead {
  max-width: 800px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.bm-stages {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}
/* The navy card of the site pages. */
.bm-card {
  padding: 30px 30px 32px;
  color: #fff;
  background: #231d45;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #231d45,
    0 22px 34px rgba(35, 29, 69, 0.2);
}
.bm-when {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #a3e9e5;
}
.bm-when span {
  margin-right: 6px;
  color: #00a19a;
}
.bm-card h3 {
  margin-top: 14px !important;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: #fff;
}
.bm-text {
  margin-top: 10px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #e4e1ef;
  text-wrap: pretty;
}

/* ── Entrance ── */
.is-armed .bm-card {
  opacity: 0;
}
.is-in .bm-card {
  animation: bm-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.1s);
}
@keyframes bm-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 900px) {
  .bm-stages {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
}
@media (max-width: 640px) {
  .bm-lead {
    font-size: 15.5px;
  }
  .bm-stages {
    margin-top: 28px;
  }
  .bm-card {
    padding: 24px 22px 24px;
    border-radius: 18px;
  }
  .bm-card h3 {
    font-size: 21px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .bm-card {
    animation: none;
  }
}
</style>
