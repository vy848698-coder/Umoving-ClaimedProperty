<template>
  <!-- "Meet the Property Passport" preview, ported from the client's
       Founding Rewards sample (#product) and restyled as a centred showcase.
       Picking a tab swaps the heading, copy, highlights and app screenshot. -->
  <section class="pp" aria-labelledby="pp-title">
    <div class="pp-inner">
      <header class="pp-head">
        <p class="pp-eyebrow">Meet the Property Passport</p>
        <h2 id="pp-title">You own your home. <span>Own its story.</span></h2>
        <p class="pp-lede">
          A lasting digital record for your home, built by you, controlled by you and ready whenever you need it.
        </p>
      </header>

      <div class="pp-tabs" role="tablist" aria-label="Property Passport preview">
        <button
          v-for="(t, i) in tabs"
          :id="`pp-tab-${t.key}`"
          :key="t.key"
          :ref="(el) => (tabEls[i] = el as HTMLButtonElement)"
          type="button"
          role="tab"
          :aria-selected="activeIndex === i"
          :aria-controls="`pp-panel`"
          :tabindex="activeIndex === i ? 0 : -1"
          @click="activeIndex = i"
          @keydown="onKey($event, i)"
        >
          {{ t.label }}
        </button>
      </div>

      <div id="pp-panel" class="pp-card" role="tabpanel" :aria-labelledby="`pp-tab-${active.key}`">
        <div class="pp-copy">
          <Transition name="pp-fade" mode="out-in">
            <div :key="active.key">
              <p class="pp-count">{{ String(activeIndex + 1).padStart(2, '0') }} / 0{{ tabs.length }}</p>
              <h3>{{ active.title }}</h3>
              <p class="pp-text">{{ active.text }}</p>
              <ul class="pp-points">
                <li v-for="pt in active.points" :key="pt">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                  {{ pt }}
                </li>
              </ul>
            </div>
          </Transition>

          <NuxtLink to="/claim" class="pp-cta">
            Claim Property
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </NuxtLink>
        </div>

        <div class="pp-shot">
          <Transition name="pp-shot" mode="out-in">
            <img :key="active.key" :src="active.img" :alt="active.alt" />
          </Transition>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const tabs = [
  {
    key: 'overview',
    label: 'Your Passport',
    title: 'One home. One record',
    text: 'See your Passport progress, add documents and work through the information about your property in your own time.',
    points: ['See your Passport progress', 'Add documents as you go', 'Work through it in your own time'],
    img: '/passport-preview/overview.webp',
    alt: 'Sample Property Passport showing its document and section counts and published status',
  },
  {
    key: 'sections',
    label: 'Build its record',
    title: 'Start with what you know',
    text: 'Work through ownership, boundaries, alterations, planning, guarantees and other sections. Add supporting information as you go.',
    points: ['Ownership and boundaries', 'Alterations and planning', 'Guarantees and warranties'],
    img: '/passport-preview/sections.webp',
    alt: 'Sample Passport sections - Ownership Profile, Boundaries, Alterations and Planning, Guarantees and Warranties - each complete',
  },
  {
    key: 'control',
    label: 'Manage & share',
    title: 'Your information. Your control',
    text: 'Access your Vault and History from within your Passport. Invite collaborators and choose what to publish or share.',
    points: ['Vault and History in one place', 'Invite collaborators', 'Choose what to publish or share'],
    img: '/passport-preview/control.webp',
    alt: 'Sample Passport controls: collaborators, and the Sections, Street and Buyers views',
  },
] as const

const activeIndex = ref(0)
const active = computed(() => tabs[activeIndex.value])
const tabEls: HTMLButtonElement[] = []

function onKey(e: KeyboardEvent, i: number) {
  if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return
  e.preventDefault()
  const n = tabs.length
  const j = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n
  activeIndex.value = j
  tabEls[j]?.focus()
}
</script>

<style scoped>
.pp {
  position: relative;
  padding: 24px 0 96px;
  color: #231d45;
  /* No background of its own - the page's #f3f2ef runs straight through,
     as on the homepage. */
}
.pp-inner {
  width: min(1120px, calc(100% - 48px));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}
@media (min-width: 1367px) {
  .pp-inner { zoom: var(--wide-zoom, 1); }
}

/* Heading */
.pp-head {
  text-align: center;
  max-width: 820px;
}
.pp-lede { max-width: 620px; margin-inline: auto !important; }
.pp-eyebrow {
  margin: 0 0 14px;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #00a19a;
}
.pp-head h2 {
  margin: 0 0 14px;
  font-size: clamp(30px, 4vw, 44px);
  font-weight: 900;
  letter-spacing: -0.025em;
  line-height: 1.1;
}
.pp-head h2 span { color: #00a19a; }
.pp-lede {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: #6b6783;
}

/* Segmented tabs */
.pp-tabs {
  margin: 36px 0 28px;
  display: inline-flex;
  gap: 6px;
  padding: 6px;
  background: #fff;
  border: 1px solid #eef0f5;
  border-radius: 16px;
  box-shadow: 0 18px 44px rgba(35, 29, 69, 0.06);
}
.pp-tabs button {
  border: 0;
  border-radius: 11px;
  background: transparent;
  color: #00a19a;
  font-family: inherit;
  font-size: 15px;
  font-weight: 800;
  padding: 12px 26px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}
.pp-tabs button:hover { background: rgba(0, 161, 154, 0.08); }
.pp-tabs button[aria-selected='true'] {
  background: #00a19a;
  color: #fff;
  box-shadow: 0 10px 22px rgba(0, 161, 154, 0.26);
}
.pp-tabs button:focus-visible { outline: 3px solid #00a19a; outline-offset: 2px; }

/* Main card */
.pp-card {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 40px;
  align-items: center;
  padding: 44px;
  background: #fff;
  border: 1px solid #eef0f5;
  border-radius: 22px;
  box-shadow: 0 18px 44px rgba(35, 29, 69, 0.06);
}

.pp-copy { text-align: left; }
.pp-count {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #00a19a;
}
.pp-copy h3 {
  margin: 0 0 12px;
  font-size: 32px;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.15;
}
.pp-text {
  margin: 0;
  font-size: 16.5px;
  line-height: 1.65;
  color: #6b6783;
}
.pp-points {
  margin: 24px 0 32px;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 12px;
}
.pp-points li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15.5px;
  font-weight: 700;
  color: #231d45;
}
.pp-points svg {
  width: 24px;
  height: 24px;
  padding: 5px;
  flex-shrink: 0;
  border-radius: 7px;
  color: #00a19a;
  background: rgba(0, 161, 154, 0.1);
}

.pp-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 52px;
  padding: 0 28px;
  border-radius: 14px;
  background: #00a19a;
  color: #fff;
  text-decoration: none;
  font-size: 15px;
  font-weight: 800;
  box-shadow: 0 10px 22px rgba(0, 161, 154, 0.26);
  transition: transform 0.15s ease, background 0.15s ease;
}
.pp-cta svg { width: 17px; height: 17px; }
.pp-cta:hover { transform: translateY(-1px); background: #00857f; }
.pp-cta:focus-visible { outline: 3px solid #00a19a; outline-offset: 3px; }

/* Screenshot - no box or background of its own; the captures carry
   their own card edges (taken from pages/passport/sample.vue). */
.pp-shot {
  height: 440px;
  display: grid;
  place-items: center;
}
.pp-shot img {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 440px;
  object-fit: contain;
  filter: drop-shadow(0 18px 30px rgba(35, 29, 69, 0.12));
}

/* Transitions */
.pp-fade-enter-active, .pp-fade-leave-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.pp-fade-enter-from { opacity: 0; transform: translateY(8px); }
.pp-fade-leave-to { opacity: 0; transform: translateY(-6px); }
.pp-shot-enter-active, .pp-shot-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.pp-shot-enter-from { opacity: 0; transform: scale(0.97); }
.pp-shot-leave-to { opacity: 0; transform: scale(1.02); }

@media (max-width: 960px) {
  .pp-card { grid-template-columns: 1fr; padding: 32px; gap: 28px; }
  .pp-shot { height: 380px; }
  .pp-shot img { max-height: 380px; }
}
@media (max-width: 600px) {
  .pp { padding: 56px 0 64px; }
  .pp-tabs { display: flex; width: 100%; }
  .pp-tabs button { flex: 1; padding: 11px 8px; font-size: 13px; }
  .pp-card { padding: 22px; border-radius: 22px; }
  .pp-copy h3 { font-size: 25px; }
  .pp-shot { height: 320px; }
  .pp-shot img { max-height: 320px; }
  .pp-cta { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  .pp *, .pp *::before, .pp *::after { transition: none !important; }
}
</style>
