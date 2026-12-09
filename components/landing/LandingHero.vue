<template>
  <section class="lh" aria-labelledby="lh-title">
    <div class="lh-inner">
      <div ref="copy" class="lh-copy">
        <p class="lh-eyebrow">Founding Homeowners</p>
        <!-- Typed in, line by line (client's sample). The full text holds
             the space, so nothing below moves while it types. -->
        <h1 id="lh-title">
          <span class="sr-only">{{ TITLE.join(' ') }}</span>
          <span v-for="(line, i) in TITLE" :key="line" class="lh-type" aria-hidden="true">
            <span class="lh-type-full">{{ line }}</span>
            <span class="lh-type-now">{{ typedTitle[i] }}</span>
          </span>
        </h1>

        <h2>The owners change. The property doesn’t. So why do we keep starting again?</h2>
        <p class="lh-lede">
          The same property. The same history. The same documents. The same questions. Every time it
          changes hands.
        </p>

        <!-- The offer: two aligned rows, no card and no rule. -->
        <div class="lh-facts">
          <div>
            <strong>£19.99</strong>
            <p>
              <b class="lh-teal">Exclusive founding offer · you only get to be first once</b>
              The one-off cost of verifying your identity and property ownership.
            </p>
          </div>
          <div>
            <strong class="lh-teal">£40</strong>
            <p>
              <b>Future homeowner benefits for founders</b>
              As we roll out · subject to terms
            </p>
          </div>
        </div>

        <div class="lh-cta">
          <ClaimLink class="lh-btn">
            Claim my Property Passport <span aria-hidden="true">→</span>
          </ClaimLink>
          <a href="#founders" class="lh-link" @click.exact="scrollToSection">See how it works <span aria-hidden="true">↓</span></a>
        </div>

        <p class="lh-small">
          No ongoing core Property Passport subscription fee for Founding Homeowners. Additional
          services may carry separate charges. Eligibility and verification apply.
        </p>
      </div>

      <HeroWallet />
    </div>
  </section>
</template>

<script setup lang="ts">
import ClaimLink from '~/components/landing/ClaimLink.vue'
import HeroWallet from '~/components/landing/HeroWallet.vue'
import { scrollToSection } from '~/utils/landingSections'

const TITLE = ['Join the', 'million today']

// What's typed so far. The server and a visitor who prefers less motion get
// the full text.
const typedTitle = ref([...TITLE])

// The client's timing: the title letter by letter (145ms, 350ms between the
// lines), then again 18s later. Only while the hero is on screen.
const copy = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
let observer: IntersectionObserver | undefined

function showAll() {
  clearTimeout(timer)
  typedTitle.value = [...TITLE]
}

function play() {
  typedTitle.value = TITLE.map(() => '')
  let line = 0
  let n = 0
  const title = () => {
    if (line >= TITLE.length) {
      timer = setTimeout(play, 18000)
      return
    }
    n++
    typedTitle.value[line] = TITLE[line]!.slice(0, n)
    if (n < TITLE[line]!.length) timer = setTimeout(title, 145)
    else {
      line++
      n = 0
      timer = setTimeout(title, 350)
    }
  }
  timer = setTimeout(title, 400)
}

let onScreen = false
function restart() {
  showAll()
  if (onScreen && !document.hidden) play()
}
const onVisibility = restart

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(
    (entries) => {
      // The last entry is the newest; fast scrolling can deliver several.
      const now = !!entries.at(-1)?.isIntersecting
      if (now === onScreen) return
      onScreen = now
      restart()
    },
    { threshold: 0.3 },
  )
  observer.observe(copy.value!)
  document.addEventListener('visibilitychange', onVisibility)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  observer?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<style scoped>
.lh {
  background: #f3f2ef;
}
.lh-inner {
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 30px 0 56px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 580px;
  /* Copy and wallet both start at the top, level with the wallet's front
     card; the side-by-side spacing below makes them end level too. */
  align-items: start;
  gap: 56px;
}
.lh p,
.lh h1,
.lh h2 {
  margin: 0;
}
.lh-teal {
  color: #00857f;
}

.lh-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.lh h1 {
  margin-top: 12px;
  font-size: 66px;
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.04em;
}
.lh h1 .lh-type {
  display: block;
}
.lh h1 .lh-type + .lh-type {
  color: #00857f;
}

/* Typing: the full line keeps the space, the typed one sits on top. */
.lh-type {
  position: relative;
}
.lh-type-full {
  visibility: hidden;
}
.lh-type-now {
  position: absolute;
  inset: 0;
  white-space: nowrap;
}

.lh h2 {
  margin-top: 16px;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.02em;
}
/* Copy kept to a comfortable line length now the column is wider. */
.lh h2,
.lh-lede {
  max-width: 600px;
}
.lh-lede {
  margin-top: 10px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

/* ── Numbers: two aligned rows ── */
.lh-facts {
  display: grid;
  gap: 22px;
  margin-top: 28px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #635f7b;
}
/* Both rows share the same two columns. */
.lh-facts > div {
  display: grid;
  grid-template-columns: 148px 1fr;
  align-items: center;
  gap: 16px;
}
.lh-facts strong {
  display: block;
  font-size: 40px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.lh-facts strong:not(.lh-teal),
.lh-facts b:not(.lh-teal) {
  color: #231d45;
}
.lh-facts b {
  display: block;
  font-weight: 700;
}

/* ── Actions ── */
.lh-cta {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 28px;
}
.lh-btn,
.lh-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  font-size: 15.5px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  border-radius: 12px;
  transition:
    color 0.18s,
    background 0.18s;
}
.lh-btn {
  padding: 0 24px;
  color: #fff;
  background: #00857f;
}
.lh-btn:hover {
  background: #006f6a;
}
.lh-link {
  color: #231d45;
}
.lh-link:hover {
  color: #00857f;
}
.lh-btn span,
.lh-link span {
  transition: transform 0.18s;
}
.lh-btn:hover span {
  transform: translateX(3px);
}
.lh-link:hover span {
  transform: translateY(3px);
}
.lh-btn:focus-visible,
.lh-link:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}
.lh-small {
  margin-top: 14px !important;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
  color: #635f7b;
}

/* Side by side: the copy is spaced to the wallet's card stack, so its first
   line sits level with the stack's top and its fine print with its bottom. */
@media (min-width: 1101px) {
  .lh h2 {
    margin-top: 22px;
  }
  .lh-facts {
    gap: 30px;
    margin-top: 54px;
  }
  .lh-cta {
    margin-top: 53px;
  }
}

/* Small laptops: the headline is smaller (56px), so the gaps make up for it. */
@media (min-width: 1101px) and (max-width: 1240px) {
  .lh-facts {
    margin-top: 64px;
  }
  .lh-cta {
    margin-top: 64px;
  }
}

/* Big screens - the laptop layout, scaled with the page, but the wallet is
   drawn at 85% (see HeroWallet.vue) in a column to match: 494px = 580px x
   0.85. Being shorter, it is centred against the copy. */
@media (min-width: 1367px) {
  .lh-inner {
    zoom: var(--wide-zoom, 1);
    grid-template-columns: minmax(0, 1fr) 494px;
  }
  .lh-inner > .hw {
    align-self: center;
  }
}

@media (max-width: 1240px) {
  .lh-inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 520px);
    gap: 40px;
  }
  .lh h1 {
    font-size: 56px;
  }
}
@media (max-width: 1100px) {
  .lh-inner {
    grid-template-columns: minmax(0, 620px);
    justify-content: center;
    gap: 44px;
  }
  .lh h1 {
    font-size: 66px;
  }
}
@media (max-width: 640px) {
  .lh-inner {
    width: calc(100% - 32px);
    padding: 28px 0 40px;
    gap: 36px;
  }
  .lh-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .lh h1 {
    font-size: clamp(40px, 13.2vw, 60px);
  }
  .lh h2 {
    font-size: 20px;
  }
  .lh-facts > div {
    grid-template-columns: 108px 1fr;
    gap: 12px;
  }
  .lh-facts strong {
    font-size: 30px;
  }
  .lh-cta {
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
  }
  .lh-btn,
  .lh-link {
    justify-content: center;
  }
}
</style>
