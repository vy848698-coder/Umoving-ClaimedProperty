<template>
  <!-- The hero's "Explore your Passport" link lands here. -->
  <section id="inside" class="pi" aria-labelledby="pi-title">
    <div class="wn-inner">
      <p class="wn-eyebrow">Take a look inside</p>
      <h2 id="pi-title" class="wn-title">Everything in <TypedPhrase text="its place" /></h2>
      <p class="wn-text pi-lede">
        Explore the Passport screens. Select a tab to see how your home record works.
      </p>

      <div class="pi-grid">
        <!-- Left: the tabs, what each screen is for, and what it keeps. -->
        <div class="pi-copy">
          <div class="pi-tabs" role="tablist" aria-label="Property Passport preview" @keydown="onKey">
            <button
              v-for="tab in TABS"
              :id="`pi-tab-${tab.key}`"
              :key="tab.key"
              ref="tabEls"
              type="button"
              role="tab"
              class="pi-tab"
              :aria-selected="tab.key === current"
              :aria-controls="`pi-panel-${tab.key}`"
              :tabindex="tab.key === current ? 0 : -1"
              @click="current = tab.key"
            >
              {{ tab.label }}
            </button>
          </div>

          <div
            v-for="tab in TABS"
            v-show="tab.key === current"
            :id="`pi-panel-${tab.key}`"
            :key="tab.key"
            role="tabpanel"
            class="pi-panel"
            :aria-labelledby="`pi-tab-${tab.key}`"
          >
            <h3>{{ tab.title }}</h3>
            <p class="wn-text">{{ tab.text }}</p>
          </div>

          <!-- One open at a time; the Vault and collaborators item shows the
               Manage & share screen. -->
          <div class="pi-list">
            <div v-for="(item, i) in ITEMS" :key="item.title" class="pi-item" :class="{ 'is-open': open === i }">
              <h4>
                <button
                  :id="`pi-q-${i}`"
                  type="button"
                  :aria-expanded="open === i"
                  :aria-controls="`pi-a-${i}`"
                  @click="toggle(i)"
                >
                  <span class="pi-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
                  <span class="pi-q">{{ item.title }}</span>
                  <svg class="pi-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </button>
              </h4>
              <div :id="`pi-a-${i}`" class="pi-answer" role="region" :aria-labelledby="`pi-q-${i}`">
                <div><p class="wn-text">{{ item.text }}</p></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: the Passport screen for the selected tab under a label
             row. The card takes the copy's height and the screen fills it. -->
        <div class="pi-device">
          <p class="pi-label" aria-hidden="true">Property Passport</p>
          <div class="pi-screen">
            <Transition name="pi-swap" mode="out-in">
              <img
                :key="shown.key"
                :src="shown.shot"
                :alt="shown.alt"
                :class="`pi-shot-${shown.key}`"
                width="1440"
                height="1600"
                decoding="async"
              />
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
type TabKey = 'overview' | 'sections' | 'control'

// Real screens from a signed-in Passport (2026-12-09), captured 720 x 800
// at 2x with the address removed: tall, so the card can show as much as the
// copy beside it is high. public/landing/inside-*.webp
const TABS: { key: TabKey; label: string; title: string; text: string; shot: string; alt: string }[] = [
  {
    key: 'overview',
    label: 'Your Passport',
    title: 'Know your home',
    text: 'See progress at a glance. Bring together the information you have and identify what still needs completing.',
    shot: '/landing/inside-overview.webp',
    alt: 'The Passport card: documents, sections, progress, collaborators and Manage visibility',
  },
  {
    key: 'sections',
    label: 'Build its record',
    title: 'Build its story',
    text: 'Work through ownership, boundaries, alterations, planning, guarantees and other sections. Add supporting information as you go.',
    shot: '/landing/inside-sections.webp',
    alt: 'Passport sections, each with its documents, questions answered and progress',
  },
  {
    key: 'control',
    label: 'Manage & share',
    title: 'Your information. Your choice',
    text: 'Access your Vault and History from within your Passport. Invite collaborators and use Manage Visibility to choose what you share.',
    shot: '/landing/inside-share.webp',
    alt: 'Passport visibility: Private or Public passport',
  },
]

const ITEMS: { title: string; text: string; tab?: TabKey }[] = [
  {
    title: 'Build and maintain your home’s record',
    text: 'Keep property questions, documents and certificates together as your home changes.',
  },
  {
    title: 'Property history, Vault and collaborators',
    text: 'Within your Property Passport, organise records and track its history. Choose what is private and what you share with authorised people.',
    tab: 'control',
  },
  {
    title: 'Ready when you need it',
    text: 'Start while you live in the home. When the time comes to sell, relevant information can be shared with the people involved.',
  },
]

const current = ref<TabKey>('overview')
const shown = computed(() => TABS.find((t) => t.key === current.value)!)
const open = ref<number | null>(null)

// All rows start closed; each opens and closes on its own click.
function toggle(i: number) {
  open.value = open.value === i ? null : i
  const tab = ITEMS[i]?.tab
  if (open.value === i && tab) current.value = tab
}

// Arrow keys move between tabs (WAI-ARIA tabs pattern).
const tabEls = ref<HTMLButtonElement[]>([])
function onKey(event: KeyboardEvent) {
  const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
  if (!keys.includes(event.key)) return
  event.preventDefault()
  const at = TABS.findIndex((t) => t.key === current.value)
  const last = TABS.length - 1
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? last
        : (at + (event.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length
  current.value = TABS[next]!.key
  tabEls.value[next]?.focus()
}
</script>

<style scoped>
.pi {
  scroll-margin-top: 40px;
}
.pi-lede {
  max-width: 620px;
  margin-top: 14px !important;
}

.pi-grid {
  display: grid;
  /* Two columns of one height: the copy sets it, and the card stretches to
     match, so the tab bar sits level with the card's top and the accordion's
     last row with its bottom, open or closed. */
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-items: stretch;
  gap: 72px;
  margin-top: 44px;
}

/* Tabs, copy and the accordion one after another, with no hole between
   the copy and the first row. */
.pi-copy {
  display: flex;
  flex-direction: column;
}
.pi-copy .pi-list {
  margin-top: 26px;
}

/* ── Tabs: a compact white bar, each tab sized to its words (not stretched
   across the column), the selected one in flat brand teal ── */
.pi-tabs {
  display: flex;
  gap: 2px;
  width: fit-content;
  max-width: 100%;
  padding: 5px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 24px rgba(35, 29, 69, 0.06);
}
.pi-tab {
  min-height: 40px;
  padding: 0 18px;
  font: inherit;
  font-size: 14.5px;
  font-weight: 700;
  white-space: nowrap;
  color: #5c5877;
  background: none;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  transition:
    background 0.18s,
    color 0.18s;
}
.pi-tab:hover {
  color: #231d45;
  background: #edf5f1;
}
.pi-tab[aria-selected='true'] {
  color: #fff;
  background: #00a19a;
}

.pi-panel {
  margin-top: 34px;
}
.pi-panel h3 {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: #231d45;
}
.pi-panel .wn-text {
  max-width: 560px;
  margin-top: 10px;
}

/* ── Accordion ── */
.pi-list {
  display: grid;
  gap: 4px;
  margin-right: -16px;
  margin-left: -16px;
}
/* No rules between rows: the open row lifts onto a white tile instead. */
.pi-item {
  border-radius: 14px;
  transition:
    background 0.2s,
    box-shadow 0.2s;
}
.pi-item:hover {
  background: rgba(255, 255, 255, 0.55);
}
.pi-item.is-open {
  background: #fff;
  box-shadow: 0 12px 26px rgba(35, 29, 69, 0.07);
}
.pi-item h4 {
  margin: 0;
}
/* Numbered like the Why Now page's accordion: no icons. */
.pi-item button {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) 20px;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 76px;
  padding: 10px 16px;
  font: inherit;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-align: left;
  color: #231d45;
  background: none;
  border: 0;
  border-radius: 14px;
  cursor: pointer;
}
.pi-item button:hover,
.is-open button {
  color: #00857f;
}
.pi-num {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #9a97ad;
  transition: color 0.18s;
}
.pi-item button:hover .pi-num,
.is-open .pi-num {
  color: #00857f;
}
.pi-chev {
  width: 20px;
  height: 20px;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke: #635f7b;
  stroke-width: 2.2;
  transition: transform 0.25s;
}
.is-open .pi-chev {
  transform: rotate(180deg);
}
/* Opens smoothly to its own height. */
.pi-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}
.is-open .pi-answer {
  grid-template-rows: 1fr;
}
.pi-answer > div {
  overflow: hidden;
}
.pi-answer p {
  padding: 0 48px 18px 58px;
  font-size: 15px;
}

/* ── The device: the home page's white card; the screenshot fills what is
   left under the label, cropped from its foot (the visibility dialog stays
   centred) ── */
.pi-device {
  display: flex;
  flex-direction: column;
  /* Tall enough that the overview screen shows down to its tab bar even
     with every row closed; the copy's list pins to the same bottom line. */
  min-height: 480px;
  padding: 20px;
  background: #fff;
  border-radius: 24px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
}
.pi-label {
  margin: 0;
  padding: 4px 6px 14px;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #231d45;
}
.pi-screen {
  position: relative;
  flex: 1;
  min-height: 280px;
}
.pi-screen img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  border: 1px solid #e3e9e6;
  border-radius: 14px;
}
.pi-screen img.pi-shot-control {
  object-position: center;
}

.pi-swap-enter-active,
.pi-swap-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.pi-swap-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.pi-swap-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.pi-tab:focus-visible,
.pi-item button:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 2px;
}

/* Tablets: the screen under the copy, at a shape of its own. */
@media (max-width: 1000px) {
  .pi-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .pi-device {
    width: min(100%, 680px);
  }
  .pi-device {
    min-height: 0;
  }
  .pi-screen {
    flex: none;
    aspect-ratio: 6 / 5;
  }
}
@media (max-width: 640px) {
  .pi-grid {
    margin-top: 26px;
  }
  /* Phones: the bar spans the width so all three tabs fit. */
  .pi-tabs {
    width: 100%;
  }
  .pi-tab {
    flex: 1;
    min-height: 44px;
    padding: 0 4px;
    font-size: 13px;
  }
  .pi-panel h3 {
    font-size: 23px;
  }
  .pi-list {
    margin-right: -12px;
    margin-left: -12px;
  }
  .pi-copy .pi-list {
    margin-top: 18px;
  }
  .pi-item button {
    padding: 10px 12px;
    font-size: 15px;
  }
  .pi-answer p {
    padding: 0 12px 16px;
  }
  .pi-device {
    padding: 14px;
    border-radius: 18px;
  }
  .pi-label {
    padding: 2px 4px 12px;
    font-size: 10.5px;
  }
  .pi-screen img {
    border-radius: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pi-swap-enter-active,
  .pi-swap-leave-active,
  .pi-answer,
  .pi-chev {
    transition: none;
  }
}
</style>
