<template>
  <!-- The teal end of a homepage headline, typed in like the hero's
       "million today". The full text holds the space (and stays readable to
       screen readers), the typed copy sits on top, so nothing moves. -->
  <span ref="root" class="tp">
    <span class="tp-full"><slot>{{ text }}</slot></span>
    <span class="tp-now" aria-hidden="true">{{ typed }}</span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{ text: string }>()

// The server and a visitor who prefers less motion get the full text.
const typed = ref(props.text)
const root = ref<HTMLElement | null>(null)

// The hero's timing: 145ms a letter after 400ms, again 18s later. Only while
// the headline is on screen.
let timer: ReturnType<typeof setTimeout> | undefined
let observer: IntersectionObserver | undefined
let onScreen = false

function play() {
  typed.value = ''
  let n = 0
  const tick = () => {
    typed.value = props.text.slice(0, ++n)
    timer = n < props.text.length ? setTimeout(tick, 145) : setTimeout(play, 18000)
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
</style>
