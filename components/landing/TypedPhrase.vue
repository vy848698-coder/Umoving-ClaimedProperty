<template>
  <!-- The teal end of a headline, typed in like the home hero's "million
       today". The full text holds the space (and stays readable to screen
       readers), so nothing moves while it types.
       Default: one unbroken block, the typed copy laid over the full text.
       flow: for a phrase too long to keep on one line on a phone, the typed
       letters and the rest (invisible) sit side by side in the text, so it
       wraps like ordinary words. -->
  <span v-if="flow" ref="root" class="tp tp--flow">
    <span class="tp-sr">{{ text }}</span>
    <!-- prettier-ignore -->
    <span aria-hidden="true">{{ typed }}</span><span class="tp-rest" aria-hidden="true">{{ text.slice(typed.length) }}</span>
  </span>
  <span v-else ref="root" class="tp">
    <span class="tp-full"><slot>{{ text }}</slot></span>
    <span class="tp-now" aria-hidden="true">{{ typed }}</span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{ text: string; flow?: boolean }>()

// The server and a visitor who prefers less motion get the full text.
const typed = ref(props.text)
const root = ref<HTMLElement | null>(null)

// The hero's timing: 145ms a letter after 400ms, again 18s later. A long
// phrase types a little faster, so none takes much over 3 seconds. Only while
// the headline is on screen.
const step = Math.min(145, Math.round(3000 / props.text.length))
let timer: ReturnType<typeof setTimeout> | undefined
let observer: IntersectionObserver | undefined
let onScreen = false

function play() {
  typed.value = ''
  let n = 0
  const tick = () => {
    typed.value = props.text.slice(0, ++n)
    timer = n < props.text.length ? setTimeout(tick, step) : setTimeout(play, 18000)
  }
  timer = setTimeout(tick, 400)
}

function restart() {
  clearTimeout(timer)
  typed.value = props.text
  if (onScreen && !document.hidden) play()
}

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
    { threshold: 0.6 },
  )
  observer.observe(root.value!)
  document.addEventListener('visibilitychange', restart)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  observer?.disconnect()
  document.removeEventListener('visibilitychange', restart)
})
</script>

<style scoped>
/* One unbroken block, so the typed copy always lies over the full text;
   on a narrow screen the whole phrase moves to the next line. */
.tp {
  position: relative;
  display: inline-block;
  white-space: nowrap;
  color: var(--tp-color, #00a19a);
}
.tp-full {
  opacity: 0;
}
.tp-now {
  position: absolute;
  inset: 0;
  white-space: nowrap;
}

/* flow: plain inline text that wraps where the full phrase would. */
.tp--flow {
  position: static;
  display: inline;
  /* The headline's own wrapping: normal, nowrap, or pre-line to keep a "\n". */
  white-space: inherit;
}
.tp-rest {
  color: transparent;
}
.tp-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
