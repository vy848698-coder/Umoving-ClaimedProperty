<template>
  <section id="apps" class="la" aria-labelledby="la-title">
    <div class="la-inner">
      <div>
        <p class="la-eyebrow">Coming soon</p>
        <h2 id="la-title">Your home <TypedPhrase text="wherever you are" /></h2>
        <p class="la-lede">
          One umovingu experience across iPhone, Android and the full web application. Claim your
          home now and discover more as the platform rolls out.
        </p>
        <ul class="la-stores" aria-label="Planned platforms">
          <li v-for="store in stores" :key="store.name">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="store.icon" /></svg>
            <span><small>{{ store.when }}</small>{{ store.name }}</span>
          </li>
        </ul>
        <p class="la-note">
          Store availability and release dates will be confirmed. No download links yet.
        </p>
      </div>
      <video
        ref="video"
        class="la-video"
        src="/founder/umoving-video.mp4"
        width="576"
        height="1024"
        muted
        loop
        playsinline
        disablepictureinpicture
        preload="none"
        aria-label="The umovingu logo, then three phones showing the app"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const stores = [
  {
    when: 'Coming soon on the',
    name: 'App Store',
    icon: 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
  },
  {
    when: 'Coming soon on',
    name: 'Google Play',
    icon: 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z',
  },
  {
    when: 'Coming soon',
    name: 'Full web app',
    icon: 'M3 3h18a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-7v2h3v2H7v-2h3v-2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 2v11h18V5z',
  },
]

// Loads and plays only while on screen.
const video = ref<HTMLVideoElement | null>(null)
let observer: IntersectionObserver | undefined

// The finished picture, for when the video can't or shouldn't play.
function showLastFrame(el: HTMLVideoElement) {
  el.preload = 'auto'
  el.currentTime = 4.7
}

onMounted(() => {
  const el = video.value!
  // Vue doesn't write the muted attribute, and browsers only autoplay muted video.
  el.muted = true
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.at(-1)?.isIntersecting) el.pause()
      else if (still) showLastFrame(el)
      else
        el.play().catch((error) => {
          // For example an iPhone in Low Power Mode.
          if (error.name === 'NotAllowedError') showLastFrame(el)
        })
    },
    { threshold: 0.1 },
  )
  observer.observe(el)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.la {
  overflow-x: clip;
  background: #edf5f1;
  /* Keeps the first line clear of the navbar. */
  scroll-margin-top: 40px;
}
.la-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 372px;
  align-items: center;
  gap: 64px;
  width: min(1320px, calc(100% - 48px));
  margin: 0 auto;
  padding: 28px 0 0;
}
.la p,
.la h2 {
  margin: 0;
}

.la-eyebrow {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #007a74;
}
.la h2 {
  margin-top: 12px;
  font-size: 46px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.la-lede {
  max-width: 590px;
  margin-top: 14px !important;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}
.la-stores {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
}
.la-stores li {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 60px;
  padding: 10px 20px 10px 16px;
  font-size: 17px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.015em;
  white-space: nowrap;
  color: #fff;
  background: #231d45;
  border-radius: 12px;
}
.la-stores svg {
  width: 26px;
  height: 26px;
  fill: currentColor;
  fill-rule: evenodd;
}
.la-stores small {
  display: block;
  margin-bottom: 2px;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0;
  color: #d6d2e6;
}
.la-note {
  margin-top: 16px !important;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
}

/* The video's near-white background melts into the section. */
.la-video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 576 / 1024;
  filter: brightness(1.025);
  mix-blend-mode: multiply;
  mask-image: linear-gradient(to right, transparent, #000 3%, #000 97%, transparent);
}

/* Big screens - same proportions as the laptop. */
@media (min-width: 1367px) {
  .la-inner {
    zoom: var(--wide-zoom, 1);
  }
}

@media (max-width: 900px) {
  .la-inner {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 8px;
    padding-top: 72px;
  }
  .la-inner > div {
    width: 100%;
  }
  .la-video {
    width: min(100%, 340px);
  }
}
@media (max-width: 640px) {
  .la-inner {
    width: calc(100% - 32px);
    padding-top: 48px;
  }
  .la-eyebrow {
    font-size: 11px;
    letter-spacing: 0.06em;
  }
  .la h2 {
    font-size: clamp(26px, 8.4vw, 40px);
  }
  .la-stores {
    display: grid;
    gap: 10px;
  }
}
</style>
