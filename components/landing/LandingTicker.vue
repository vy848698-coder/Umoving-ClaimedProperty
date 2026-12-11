<template>
  <!-- Hover, or tap/focus, pauses it. -->
  <div class="lt" :class="{ 'lt-slim': slim }" role="region" :aria-label="label" tabindex="0">
    <div class="lt-track" :style="{ animationDuration: `${seconds}s` }">
      <!-- Four copies: one scrolls out while the other three fill the width. -->
      <ul v-for="copy in 4" :key="copy" :aria-hidden="copy > 1 || undefined">
        <li v-for="item in items" :key="item.text">
          <strong v-if="item.title">{{ item.title }}</strong>
          <span>
            {{ item.text }}
            <small v-if="item.sub">{{ item.sub }}</small>
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    items: { title?: string; text: string; sub?: string }[]
    /** Time for one full set of messages to pass. */
    seconds?: number
    slim?: boolean
  }>(),
  { seconds: 30, slim: false },
)
</script>

<style scoped>
.lt {
  overflow: hidden;
  color: #fff;
  background: #231d45;
}
.lt:focus-visible {
  outline: 2px solid #00a19a;
  outline-offset: -4px;
}
.lt-track {
  display: flex;
  width: max-content;
  animation: lt-scroll linear infinite;
}
.lt:hover .lt-track,
.lt:focus .lt-track {
  animation-play-state: paused;
}
@keyframes lt-scroll {
  to {
    transform: translateX(-25%);
  }
}

.lt ul {
  display: flex;
  flex-shrink: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
.lt li {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  white-space: nowrap;
}
/* Diamond between messages. */
.lt li::after {
  content: '';
  width: 6px;
  height: 6px;
  margin: 0 28px 0 20px;
  background: #00a19a;
  border-radius: 1px;
  transform: rotate(45deg);
}
.lt strong {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #00a19a;
}
.lt span {
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.45;
}
.lt small {
  display: block;
  font-size: 11.5px;
  font-weight: 500;
  color: #c9c5de;
}

/* Teal, so it stands apart from the indigo footer. */
.lt-slim {
  background: #00a19a;
}
.lt-slim li {
  gap: 16px;
}
.lt-slim li::after {
  width: 7px;
  height: 7px;
  margin: 0 40px 0 28px;
  background: #00a19a;
}
.lt-slim span {
  font-size: 14.5px;
  font-weight: 600;
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .lt-track {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 640px) {
  /* The indigo band is already at its slim size; only the teal one shrinks. */
  .lt-slim li {
    gap: 12px;
    min-height: 50px;
  }
  .lt li::after,
  .lt-slim li::after {
    margin: 0 24px 0 12px;
  }
  .lt-slim span {
    font-size: 13.5px;
  }
}

/* No movement: one set of messages, wrapped and centred. */
@media (prefers-reduced-motion: reduce) {
  .lt-track {
    width: auto;
    justify-content: center;
    animation: none;
  }
  .lt ul {
    flex-shrink: 1;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 40px;
    padding: 8px 16px;
  }
  .lt ul[aria-hidden],
  .lt li::after {
    display: none;
  }
  .lt li {
    min-height: 48px;
    white-space: normal;
  }
}
</style>
