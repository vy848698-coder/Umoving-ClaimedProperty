<template>
  <!-- The founder's letter, laid out so it can be taken in at a glance:
       the question and why it matters, then the letter's three beats side
       by side - what she saw, what owners do, what gets lost - each a short
       list that lands on its own line, then the answer and the signature on
       a full-width band. Every word is the letter's own. -->
  <section id="founder" class="sl" aria-labelledby="sl-title">
    <div ref="el" class="wn-inner sl-inner" :class="state">
      <article class="sl-card">
        <div class="sl-letter">
          <header class="sl-head">
            <div>
              <p class="wn-eyebrow">From the founder</p>
              <h2 id="sl-title" class="sl-title">
                You own the home. So why does everyone else
                <TypedPhrase text="seem to have control?" />
              </h2>
            </div>
            <p class="sl-hook">
              When something goes wrong, everyone seems to blame someone else. Meanwhile, the person
              who owns the home is often the one left with the least control.
              <strong>That never sat right with me.</strong>
            </p>
          </header>

          <div class="sl-beats">
            <section
              v-for="(beat, i) in BEATS"
              :key="beat.label"
              class="sl-beat"
              :style="{ '--i': i }"
              :aria-labelledby="`sl-beat-${i}`"
            >
              <p class="sl-label">0{{ i + 1 }} · {{ beat.label }}</p>
              <h3 :id="`sl-beat-${i}`">{{ beat.title }}</h3>
              <ul>
                <li v-for="item in beat.items" :key="item">{{ item }}</li>
              </ul>
              <p class="sl-punch">{{ beat.punch }}</p>
            </section>
          </div>
        </div>

        <footer class="sl-foot">
          <div class="sl-close">
            <p class="sl-wanted">
              I didn’t want to simply improve the way we buy and sell homes. I wanted to give
              homeowners back control of the asset they’ve worked so hard to own.
            </p>
            <p class="sl-why">
              <strong>That’s why I created Umovingu.</strong>
              A permanent Property Passport that grows with your home, preserves its history and
              stays with it, whoever owns it.
            </p>
          </div>
          <div class="sl-sign">
            <img src="/Our-story/profile.png" alt="" width="262" height="262" loading="lazy" />
            <p>
              <strong>Maxine Wilson</strong>
              <span>Founder &amp; CEO, Umovingu</span>
            </p>
          </div>
        </footer>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'
import TypedPhrase from '~/components/landing/TypedPhrase.vue'

// A low threshold: the card is taller than a landscape phone's screen.
const { el, state } = useReveal(0.06)

// The letter's three middle paragraphs, each split into what it lists and
// the line it lands on. Five points each, so the three columns match.
const BEATS = [
  {
    label: 'Three decades',
    title: 'I’ve witnessed the same problems, time and time again',
    items: [
      'The stress',
      'The uncertainty',
      'The expense',
      'The lack of transparency',
      'Information being requested that already exists',
    ],
    punch: 'Homeowners paying for it again and again.',
  },
  {
    label: 'Owning a home',
    title: 'You make it your own',
    items: [
      'You buy your home',
      'You pay the mortgage',
      'You pay the bills',
      'You maintain it',
      'You invest in it',
    ],
    punch: 'Yet when the time comes to move, you’re expected to start all over again.',
  },
  {
    label: 'Moving on',
    title: 'What happened to everything you learned when you bought it?',
    items: [
      'The surveys',
      'The searches',
      'The guarantees',
      'The improvements',
      'The thousands of pounds you’ve invested along the way',
    ],
    punch: 'Why isn’t that information still with the property?',
  },
]
</script>

<style scoped>
.sl-inner {
  padding-top: 0;
}
/* The hero's "Read the founder's letter" lands with the card clear of the
   navbar (as the home page's anchors do). */
.sl {
  scroll-margin-top: 40px;
}

/* One inset for the whole card: the letter and the band below both use it. */
.sl-card {
  --sl-pad: 56px;
  overflow: hidden;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.09);
}
.sl-letter {
  padding: 52px var(--sl-pad) 48px;
}

/* ── Question and hook: title left, hook right, last lines level ── */
.sl-head {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: end;
  gap: 56px;
}
.sl-title {
  margin-top: 12px !important;
  font-size: 38px;
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: -0.035em;
  color: #231d45;
  text-wrap: balance;
}
.sl-hook {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
  text-wrap: pretty;
}
.sl-hook strong {
  font-weight: 800;
  color: #231d45;
}

/* ── Three beats ──
   Equal columns on a soft tint; each lists its points on white tiles and
   ends on its own line. The columns share their rows (subgrid), so labels,
   headings, lists and closing lines start level across all three. */
.sl-beats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(4, auto);
  gap: 0 16px;
  margin-top: 40px;
}
.sl-beat {
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
  align-content: start;
  padding: 26px 24px 24px;
  background: #f1f7f5;
  border-radius: 16px;
}
.sl-beat ul {
  align-self: start;
}
.sl-label {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00a19a;
}
.sl-beat h3 {
  margin: 10px 0 18px;
  font-size: 19px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #231d45;
  text-wrap: balance;
}
.sl-beat ul {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.sl-beat li {
  padding: 10px 14px;
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.45;
  color: #231d45;
  background: #fff;
  border-radius: 10px;
}
.sl-punch {
  padding-top: 18px;
  font-size: 16px;
  font-weight: 800;
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: #00a19a;
  text-wrap: balance;
}

/* ── The answer and the signature ──
   A soft band right across the card's foot, on the letter's own inset. */
.sl-foot {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 56px;
  padding: 32px var(--sl-pad) 34px;
  background: #f1f7f5;
}
.sl-close {
  display: grid;
  gap: 14px;
  max-width: 820px;
}
.sl-wanted {
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.65;
  color: #55506e;
  text-wrap: pretty;
}
.sl-why {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
  color: #231d45;
  text-wrap: pretty;
}
.sl-why strong {
  font-weight: 800;
  color: #00a19a;
}
.sl-sign {
  display: flex;
  align-items: center;
  gap: 14px;
}
.sl-sign img {
  flex: none;
  display: block;
  width: 56px;
  height: 56px;
  border-radius: 50%;
}
.sl-sign p {
  display: flex;
  flex-direction: column;
  gap: 2px;
  white-space: nowrap;
}
.sl-sign strong {
  font-size: 16px;
  font-weight: 800;
  color: #231d45;
}
.sl-sign span {
  font-size: 13.5px;
  font-weight: 600;
  color: #55506e;
}

/* ── Entrance: the three beats rise in turn ── */
.is-armed .sl-beat {
  opacity: 0;
  transform: translateY(16px);
}
.is-in .sl-beat {
  animation: sl-rise 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(0.1s + var(--i) * 0.15s);
}
@keyframes sl-rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

@media (max-width: 1100px) {
  .sl-card {
    --sl-pad: 40px;
  }
  .sl-letter {
    padding-top: 44px;
    padding-bottom: 40px;
  }
  .sl-head {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .sl-head > * {
    max-width: 720px;
  }
}
/* Below three columns' width the beats stack, each listing its points two
   to a row so a beat stays short. */
@media (max-width: 960px) {
  .sl-beats {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
    gap: 12px;
    margin-top: 32px;
  }
  .sl-beat {
    grid-row: auto;
    grid-template-rows: none;
  }
  .sl-beat ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  /* An odd last point takes the whole row rather than leave a hole. */
  .sl-beat li:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  .sl-foot {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}
@media (max-width: 640px) {
  .sl-card {
    --sl-pad: 20px;
    border-radius: 18px;
  }
  .sl-letter {
    padding-top: 30px;
    padding-bottom: 24px;
  }
  .sl-title {
    font-size: clamp(25px, 7.2vw, 32px);
  }
  .sl-hook {
    font-size: 15px;
  }
  .sl-beats {
    margin-top: 24px;
  }
  .sl-beat {
    padding: 20px 14px 18px;
    border-radius: 14px;
  }
  .sl-beat h3 {
    font-size: 17.5px;
    margin-bottom: 14px;
  }
  .sl-beat ul {
    grid-template-columns: minmax(0, 1fr);
  }
  .sl-beat li {
    font-size: 14px;
  }
  .sl-punch {
    padding-top: 14px;
    font-size: 15px;
  }
  .sl-foot {
    padding-top: 24px;
    padding-bottom: 26px;
  }
  .sl-why {
    font-size: 16px;
  }
  .sl-sign img {
    width: 48px;
    height: 48px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sl-beat {
    animation: none !important;
  }
}
</style>
