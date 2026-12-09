<template>
  <!-- The founder's letter on one white card in two parts: the letter
       (heading, then two even columns), and below it a full-width tinted
       band with its answer and the signature. Both parts share one inset,
       so every line of text starts and ends on the same edges. -->
  <section id="founder" class="sl" aria-labelledby="sl-title">
    <div class="wn-inner sl-inner">
      <article class="sl-card">
        <div class="sl-letter">
          <p class="wn-eyebrow">From the founder</p>
          <h2 id="sl-title" class="sl-title">
            You own the home. So why does everyone else seem to have control?
          </h2>
          <div class="sl-body">
            <p v-for="para in LETTER" :key="para" class="wn-text">{{ para }}</p>
          </div>
        </div>

        <footer class="sl-foot">
          <p class="sl-why">
            <strong>That’s why I created Umovingu.</strong>
            A permanent Property Passport that grows with your home, preserves its history and stays
            with it, whoever owns it.
          </p>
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
const LETTER = [
  'For over three decades, I’ve witnessed the same problems, time and time again. The stress. The uncertainty. The expense. The lack of transparency. Information being requested that already exists. Homeowners paying for it again and again.',
  'When something goes wrong, everyone seems to blame someone else. Meanwhile, the person who owns the home is often the one left with the least control. That never sat right with me.',
  'You buy your home. You pay the mortgage and bills. You maintain it. You invest in it. You make it your own. Yet when the time comes to move, you’re expected to start all over again.',
  'What happened to everything you learned when you bought it? The surveys, searches, guarantees, improvements and thousands of pounds you’ve invested along the way? Why isn’t that information still with the property?',
  'I didn’t want to simply improve the way we buy and sell homes. I wanted to give homeowners back control of the asset they’ve worked so hard to own.',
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
  --sl-pad: 64px;
  overflow: hidden;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.09);
}

.sl-letter {
  padding: 56px var(--sl-pad) 48px;
}
.sl-title {
  max-width: 820px;
  margin-top: 12px !important;
  font-size: 40px;
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.035em;
  color: #231d45;
  text-wrap: balance;
}

/* Read down the first column, then the second; the browser evens the two
   out, carrying a paragraph over when at least two lines go each side. */
.sl-body {
  margin-top: 32px;
  columns: 2;
  column-gap: 64px;
}
.sl-body .wn-text {
  margin-bottom: 16px;
  text-wrap: pretty;
}
.sl-body .wn-text:last-child {
  margin-bottom: 0;
}

/* The answer and the signature, on a soft band right across the card's
   foot (no inset tile): the quote's bar on the letter's left edge, the
   signature ending on its right edge. */
.sl-foot {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 48px;
  padding: 30px var(--sl-pad) 32px;
  background: #f1f7f5;
}
.sl-why {
  max-width: 760px;
  padding-left: 18px;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
  color: #231d45;
  border-left: 3px solid #00a19a;
  text-wrap: pretty;
}
.sl-why strong {
  font-weight: 800;
  color: #007a74;
}
.sl-sign {
  display: flex;
  align-items: center;
  gap: 14px;
}
.sl-sign img {
  flex: none;
  display: block;
  width: 52px;
  height: 52px;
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

@media (max-width: 1100px) {
  .sl-card {
    --sl-pad: 44px;
  }
  .sl-letter {
    padding-top: 44px;
    padding-bottom: 40px;
  }
}
@media (max-width: 860px) {
  .sl-body {
    columns: 1;
  }
  .sl-foot {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
}
@media (max-width: 640px) {
  .sl-card {
    --sl-pad: 20px;
    border-radius: 18px;
  }
  .sl-letter {
    padding-top: 30px;
    padding-bottom: 28px;
  }
  .sl-title {
    font-size: clamp(25px, 7.2vw, 32px);
  }
  .sl-body {
    margin-top: 22px;
  }
  .sl-body .wn-text {
    margin-bottom: 14px;
  }
  .sl-foot {
    padding-top: 24px;
    padding-bottom: 26px;
  }
  .sl-why {
    padding-left: 14px;
    font-size: 16px;
  }
  .sl-sign img {
    width: 46px;
    height: 46px;
  }
}
</style>
