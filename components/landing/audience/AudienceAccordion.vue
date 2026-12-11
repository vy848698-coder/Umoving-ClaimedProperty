<template>
  <!-- One open at a time, the first open to start (the Product page's
       numbered accordion: no rules between rows; the open row lifts onto a
       white tile). -->
  <div class="aa">
    <div
      v-for="(item, i) in items"
      :key="item.title"
      class="aa-item"
      :class="{ 'is-open': open === i }"
    >
      <h3>
        <button
          :id="`${uid}-q-${i}`"
          type="button"
          :aria-expanded="open === i"
          :aria-controls="`${uid}-a-${i}`"
          @click="open = open === i ? -1 : i"
        >
          <span class="aa-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <span>{{ item.title }}</span>
          <svg class="aa-chev" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div :id="`${uid}-a-${i}`" class="aa-answer" role="region" :aria-labelledby="`${uid}-q-${i}`">
        <div>
          <p class="wn-text">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// The numbered accordion of the "Who it's for" pages (Buyers: what could
// you know; Landlords: what belongs in the record).
defineProps<{ items: { title: string; text: string }[] }>()

const uid = useId()
const open = ref(0)
</script>

<style scoped>
.aa {
  display: grid;
  gap: 4px;
  margin: 0 -16px;
}
.aa-item {
  border-radius: 14px;
  transition:
    background 0.2s,
    box-shadow 0.2s;
}
.aa-item:hover {
  background: rgba(255, 255, 255, 0.55);
}
.aa-item.is-open {
  background: #fff;
  box-shadow: 0 12px 26px rgba(35, 29, 69, 0.07);
}
.aa-item h3 {
  margin: 0;
}
.aa-item button {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) 20px;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 64px;
  padding: 10px 16px;
  font: inherit;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-align: left;
  color: #231d45;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 14px;
}
.aa-item button:hover,
.is-open button {
  color: #00857f;
}
.aa-item button:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}
.aa-num {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #9a97ad;
  transition: color 0.18s;
}
.aa-item button:hover .aa-num,
.is-open .aa-num {
  color: #00857f;
}
.aa-chev {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: #635f7b;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s;
}
.is-open .aa-chev {
  transform: rotate(180deg);
}
/* Opens smoothly to its own height. */
.aa-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}
.is-open .aa-answer {
  grid-template-rows: 1fr;
}
.aa-answer > div {
  overflow: hidden;
}
.aa-answer p {
  margin: 0;
  padding: 0 48px 18px 58px;
  font-size: 15px;
  text-wrap: pretty;
}

@media (max-width: 640px) {
  .aa {
    margin: 0 -8px;
  }
  .aa-item button {
    grid-template-columns: 24px minmax(0, 1fr) 18px;
    gap: 10px;
    padding: 10px 8px;
    font-size: 15px;
  }
  .aa-answer p {
    padding: 0 12px 16px 42px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .aa-answer,
  .aa-chev {
    transition: none;
  }
}
</style>
