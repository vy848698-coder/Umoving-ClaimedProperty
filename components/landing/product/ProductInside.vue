<template>
  <!-- The hero's "Explore your Passport" link lands here. -->
  <section id="inside" class="pi" aria-labelledby="pi-title">
    <div class="wn-inner wn-ruled">
      <p class="wn-eyebrow">Take a look inside</p>
      <h2 id="pi-title" class="wn-title">Everything in its place.</h2>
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
                  <span class="pi-item-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path :d="item.icon" /></svg>
                  </span>
                  {{ item.title }}
                  <svg class="pi-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </button>
              </h4>
              <div :id="`pi-a-${i}`" class="pi-answer" role="region" :aria-labelledby="`pi-q-${i}`">
                <div><p class="wn-text">{{ item.text }}</p></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: the Passport screen for the selected tab. -->
        <div class="pi-device">
          <p class="pi-device-top">
            <span>Property Passport</span><span>App preview</span>
          </p>

          <div class="pi-screen" aria-hidden="true">
            <Transition name="pi-swap" mode="out-in">
              <!-- Your Passport: progress at a glance, and what is still to do. -->
              <div v-if="current === 'overview'" key="overview" class="pi-view">
                <div class="pi-home">
                  <span class="pi-home-icon"><svg viewBox="0 0 24 24"><path :d="ICON.home" /></svg></span>
                  <span>
                    <b>Your home</b>
                    <small>Property Passport · Founding Homeowner</small>
                  </span>
                </div>
                <div class="pi-progress">
                  <p><span>Passport progress</span><b>62%</b></p>
                  <span class="pi-bar"><i style="width: 62%" /></span>
                </div>
                <div class="pi-tiles">
                  <div v-for="tile in OVERVIEW" :key="tile.label" class="pi-tile">
                    <svg viewBox="0 0 24 24"><path :d="tile.icon" /></svg>
                    <b>{{ tile.value }}</b>
                    <small>{{ tile.label }}</small>
                  </div>
                </div>
                <div class="pi-todo">
                  <span class="pi-todo-icon"><svg viewBox="0 0 24 24"><path :d="ICON.spark" /></svg></span>
                  <span><b>Next to complete</b><small>Alterations and planning</small></span>
                  <svg class="pi-go" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
                </div>
              </div>

              <!-- Build its record: the sections, each with where it stands. -->
              <div v-else-if="current === 'sections'" key="sections" class="pi-view">
                <p class="pi-view-title">Sections</p>
                <ul class="pi-rows">
                  <li v-for="row in SECTIONS" :key="row.name">
                    <span class="pi-row-icon"><svg viewBox="0 0 24 24"><path :d="row.icon" /></svg></span>
                    <b>{{ row.name }}</b>
                    <span class="pi-status" :class="`is-${row.state}`">{{ STATE[row.state] }}</span>
                  </li>
                </ul>
              </div>

              <!-- Manage & share: collaborators, visibility, and the four areas. -->
              <div v-else key="control" class="pi-view">
                <div class="pi-controls">
                  <div class="pi-control">
                    <svg viewBox="0 0 24 24"><path :d="ICON.people" /></svg>
                    <span><b>0</b><small>Collaborators</small></span>
                  </div>
                  <div class="pi-control is-on">
                    <svg viewBox="0 0 24 24"><path :d="ICON.eye" /></svg>
                    <span><b>Manage</b><small>Visibility</small></span>
                  </div>
                </div>
                <ul class="pi-share">
                  <li v-for="row in SHARING" :key="row.name">
                    <b>{{ row.name }}</b>
                    <span class="pi-switch" :class="{ on: row.shared }"><i /></span>
                    <small>{{ row.shared ? 'Shared' : 'Private' }}</small>
                  </li>
                </ul>
                <nav class="pi-nav">
                  <span v-for="(item, i) in NAV" :key="item.label" :class="{ on: i === 0 }">
                    <svg viewBox="0 0 24 24"><path :d="item.icon" /></svg>
                    {{ item.label }}
                  </span>
                </nav>
              </div>
            </Transition>
          </div>

          <p class="pi-note">
            Illustrative Umovingu app screens. Identifying details removed.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type TabKey = 'overview' | 'sections' | 'control'

const TABS: { key: TabKey; label: string; title: string; text: string }[] = [
  {
    key: 'overview',
    label: 'Your Passport',
    title: 'Know your home.',
    text: 'See progress at a glance. Bring together the information you have and identify what still needs completing.',
  },
  {
    key: 'sections',
    label: 'Build its record',
    title: 'Build its story.',
    text: 'Work through ownership, boundaries, alterations, planning, guarantees and other sections. Add supporting information as you go.',
  },
  {
    key: 'control',
    label: 'Manage & share',
    title: 'Your information. Your choice.',
    text: 'Access your Vault and History from within your Passport. Invite collaborators and use Manage Visibility to choose what you share.',
  },
]

const ITEMS: { title: string; text: string; icon: string; tab?: TabKey }[] = [
  {
    title: 'Build and maintain your home’s record',
    text: 'Keep property questions, documents and certificates together as your home changes.',
    icon: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',
  },
  {
    title: 'Property history, Vault and collaborators',
    text: 'Within your Property Passport, organise records and track its history. Choose what is private and what you share with authorised people.',
    icon: 'M5 10V7a7 7 0 0 1 14 0v3M4 10h16v11H4zM12 14v3',
    tab: 'control',
  },
  {
    title: 'Ready when you need it',
    text: 'Start while you live in the home. When the time comes to sell, relevant information can be shared with the people involved.',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  },
]

const ICON = {
  home: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  people:
    'M9 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18.5 14a6.5 6.5 0 0 1 3 6',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
}

const OVERVIEW = [
  { value: '7 / 12', label: 'Sections', icon: 'M4 5h16M4 12h16M4 19h10' },
  { value: '18', label: 'Documents', icon: 'M6 3h8l4 4v14H6zM14 3v4h4' },
  { value: '5', label: 'Improvements', icon: 'M14.5 4.5a4 4 0 0 0-5 5L4 15l5 5 5.5-5.5a4 4 0 0 0 5-5L17 12l-5-5z' },
]

const STATE = { done: 'Complete', doing: 'In progress', todo: 'To do' } as const
const SECTIONS: { name: string; state: keyof typeof STATE; icon: string }[] = [
  { name: 'Ownership profile', state: 'done', icon: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21a8 8 0 0 1 16 0' },
  { name: 'Boundaries', state: 'done', icon: 'M4 4h16v16H4zM4 12h16M12 4v16' },
  { name: 'Disputes and complaints', state: 'doing', icon: 'M4 5h16v11H9l-5 4z' },
  { name: 'Notices', state: 'doing', icon: 'M6 8a6 6 0 0 1 12 0v5l2 3H4l2-3zM10 20h4' },
  { name: 'Alterations and planning', state: 'todo', icon: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10' },
  { name: 'Guarantees and warranties', state: 'todo', icon: 'M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6zM9 12l2 2 4-4' },
]

const SHARING = [
  { name: 'Property details', shared: true },
  { name: 'Documents and certificates', shared: false },
  { name: 'Improvements and history', shared: true },
]

const NAV = [
  { label: 'Sections', icon: 'M4 5h16M4 12h16M4 19h10' },
  { label: 'Street', icon: 'M4 21V9l5-4 5 4v12M14 21V12h6v9M3 21h18' },
  { label: 'Vault', icon: 'M5 10V7a7 7 0 0 1 14 0v3M4 10h16v11H4z' },
  { label: 'History', icon: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2' },
]

const current = ref<TabKey>('overview')
const open = ref<number | null>(0)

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
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: start;
  gap: 56px;
  margin-top: 36px;
}

/* ── Tabs: one segmented bar, the selected tab in flat brand teal ── */
.pi-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 5px;
  background: #fff;
  border-radius: 14px;
  box-shadow:
    0 4px 0 #d3e4de,
    0 14px 24px rgba(20, 58, 60, 0.06);
}
.pi-tab {
  min-height: 46px;
  padding: 0 10px;
  font: inherit;
  font-size: 14.5px;
  font-weight: 700;
  color: #231d45;
  background: none;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  transition:
    background 0.18s,
    color 0.18s;
}
.pi-tab:hover {
  background: #edf5f1;
}
.pi-tab[aria-selected='true'] {
  color: #fff;
  background: #00857f;
}

.pi-panel {
  margin-top: 28px;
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
  margin-top: 26px;
  border-top: 1px solid #dfe5e2;
}
.pi-item {
  border-bottom: 1px solid #dfe5e2;
}
.pi-item h4 {
  margin: 0;
}
.pi-item button {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 64px;
  padding: 10px 0;
  font: inherit;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-align: left;
  color: #231d45;
  background: none;
  border: 0;
  cursor: pointer;
}
.pi-item button:hover {
  color: #00857f;
}
.pi-item-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 38px;
  height: 38px;
  background: #e5f4ef;
  border-radius: 10px;
}
.pi-item-icon svg,
.pi-chev {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pi-item-icon svg {
  width: 20px;
  height: 20px;
  stroke: #00857f;
  stroke-width: 1.9;
}
.pi-chev {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-left: auto;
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
  padding: 0 0 18px 52px;
  font-size: 15px;
}

/* ── The device: the home page's white card ── */
.pi-device {
  padding: 22px 22px 18px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.08);
}
.pi-device-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #231d45;
}
.pi-device-top span:last-child {
  letter-spacing: 0;
  text-transform: none;
  color: #007a74;
}
.pi-screen {
  display: grid;
  /* Fits the tallest screen (Sections), so switching tabs never moves the page. */
  min-height: 442px;
  margin-top: 16px;
  padding: 20px;
  background: #f7f8f7;
  border: 1px solid #e3e9e6;
  border-radius: 16px;
}
.pi-note {
  margin-top: 12px !important;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  color: #635f7b;
}

.pi-view {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  gap: 14px;
}
.pi-view svg {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pi-view b,
.pi-view small {
  display: block;
}
.pi-view b {
  font-size: 14.5px;
  font-weight: 800;
  color: #231d45;
}
.pi-view small {
  font-size: 12.5px;
  font-weight: 600;
  color: #635f7b;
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

/* Overview */
.pi-home,
.pi-todo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #fff;
  border-radius: 12px;
}
.pi-home-icon,
.pi-todo-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
}
.pi-home-icon {
  background: #00857f;
}
.pi-home-icon svg {
  width: 22px;
  height: 22px;
  stroke: #fff;
  stroke-width: 2;
}
.pi-progress {
  padding: 14px;
  background: #fff;
  border-radius: 12px;
}
.pi-progress p {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 700;
  color: #55506e;
}
.pi-progress p b {
  color: #007a74;
}
.pi-bar {
  display: block;
  height: 8px;
  margin-top: 10px;
  overflow: hidden;
  background: #e3ece9;
  border-radius: 4px;
}
.pi-bar i {
  display: block;
  height: 100%;
  background: #00a19a;
  border-radius: 4px;
  animation: pi-grow 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.15s backwards;
  transform-origin: left;
}
@keyframes pi-grow {
  from {
    transform: scaleX(0);
  }
}
.pi-tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.pi-tile {
  padding: 14px;
  background: #fff;
  border-radius: 12px;
}
.pi-tile svg {
  width: 20px;
  height: 20px;
  stroke: #00857f;
  stroke-width: 1.9;
}
.pi-tile b {
  margin-top: 10px;
  font-size: 20px;
  letter-spacing: -0.02em;
}
/* Sits at the foot of the screen. */
.pi-todo {
  margin-top: auto;
}
.pi-todo-icon {
  background: #fbf0d8;
}
.pi-todo-icon svg {
  width: 20px;
  height: 20px;
  stroke: #b98525;
  stroke-width: 2;
}
.pi-go {
  width: 18px;
  height: 18px;
  margin-left: auto;
  stroke: #635f7b;
  stroke-width: 2.2;
}

/* Sections */
.pi-view-title {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #007a74;
}
.pi-rows {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pi-rows li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: #fff;
  border-radius: 12px;
  animation: pi-in 0.35s ease backwards;
}
.pi-rows li:nth-child(2) { animation-delay: 0.05s; }
.pi-rows li:nth-child(3) { animation-delay: 0.1s; }
.pi-rows li:nth-child(4) { animation-delay: 0.15s; }
.pi-rows li:nth-child(5) { animation-delay: 0.2s; }
.pi-rows li:nth-child(6) { animation-delay: 0.25s; }
@keyframes pi-in {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
}
.pi-row-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 34px;
  height: 34px;
  background: #e5f4ef;
  border-radius: 9px;
}
.pi-row-icon svg {
  width: 18px;
  height: 18px;
  stroke: #00857f;
  stroke-width: 1.9;
}
.pi-rows b {
  flex: 1;
  min-width: 0;
}
.pi-status {
  flex-shrink: 0;
  padding: 4px 8px;
  font-size: 11.5px;
  font-weight: 800;
  border-radius: 6px;
}
.pi-status.is-done {
  color: #00665f;
  background: #d9efe9;
}
.pi-status.is-doing {
  color: #8a5d0c;
  background: #fbf0d8;
}
.pi-status.is-todo {
  color: #55506e;
  background: #eceaf1;
}

/* Manage & share */
.pi-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.pi-control {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #fff;
  border: 1px solid #e3e9e6;
  border-radius: 12px;
}
.pi-control svg {
  width: 24px;
  height: 24px;
  stroke: #00857f;
  stroke-width: 1.8;
}
.pi-control.is-on {
  background: #00857f;
  border-color: #00857f;
}
.pi-control.is-on svg {
  stroke: #fff;
}
.pi-control.is-on b,
.pi-control.is-on small {
  color: #fff;
}
.pi-share {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pi-share li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 52px;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: #fff;
  border-radius: 12px;
}
.pi-share small {
  text-align: right;
}
.pi-switch {
  position: relative;
  width: 38px;
  height: 22px;
  background: #d8dde0;
  border-radius: 6px;
  transition: background 0.2s;
}
.pi-switch i {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 16px;
  height: 16px;
  background: #fff;
  border-radius: 4px;
  transition: transform 0.2s;
}
.pi-switch.on {
  background: #00a19a;
}
.pi-switch.on i {
  transform: translateX(16px);
}
.pi-nav {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  margin-top: auto;
  padding: 6px;
  background: #fff;
  border-radius: 12px;
}
.pi-nav span {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 4px;
  font-size: 12.5px;
  font-weight: 700;
  color: #55506e;
  border-radius: 9px;
}
.pi-nav svg {
  width: 20px;
  height: 20px;
  stroke: currentColor;
  stroke-width: 1.9;
}
.pi-nav span.on {
  color: #fff;
  background: #00857f;
}

.pi-tab:focus-visible,
.pi-item button:focus-visible {
  outline: 2px solid #00857f;
  outline-offset: 2px;
}

/* Tablets: the screen under the copy. */
@media (max-width: 1000px) {
  .pi-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .pi-device {
    width: min(100%, 620px);
  }
}
@media (max-width: 640px) {
  .pi-grid {
    margin-top: 26px;
  }
  .pi-tab {
    min-height: 44px;
    padding: 0 4px;
    font-size: 13px;
  }
  .pi-panel h3 {
    font-size: 23px;
  }
  .pi-item button {
    font-size: 15px;
  }
  .pi-answer p {
    padding-left: 0;
  }
  .pi-device {
    padding: 16px 14px 14px;
    border-radius: 18px;
  }
  .pi-screen {
    min-height: 438px;
    padding: 12px;
  }
  .pi-tiles {
    gap: 8px;
  }
  .pi-tile {
    padding: 10px;
  }
  .pi-tile b {
    font-size: 17px;
  }
  .pi-view b {
    font-size: 13.5px;
  }
  .pi-share li {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .pi-share small {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pi-swap-enter-active,
  .pi-swap-leave-active,
  .pi-answer,
  .pi-chev {
    transition: none;
  }
  .pi-bar i,
  .pi-rows li {
    animation: none;
  }
}
</style>
