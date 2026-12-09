<template>
  <!-- The founder's letter on one white card: the question as its heading,
       the letter in two even columns, and its answer on a soft tile at the
       foot beside the signature - no column left shorter than another. -->
  <section id="founder" class="sl" aria-labelledby="sl-title">
    <div class="wn-inner sl-inner">
      <article class="sl-card">
        <header class="sl-head">
          <p class="wn-eyebrow">From the founder</p>
          <h2 id="sl-title" class="sl-title">
            You own the home. So why does everyone else seem to have control?
          </h2>
        </header>

        <div class="sl-body">
          <p v-for="para in LETTER" :key="para" class="wn-text">{{ para }}</p>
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
              <span>Founder &amp; CEO</span>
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

.sl-card {
  padding: 48px 56px 14px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.09);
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
  margin-top: 30px;
  columns: 2;
  column-gap: 56px;
}
.sl-body .wn-text {
  margin-bottom: 16px;
  text-wrap: pretty;
}
.sl-body .wn-text:last-child {
  margin-bottom: 0;
}

/* The letter's answer, on a soft tile across the card's foot. */
.sl-foot {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 40px;
  margin: 18px -42px 0;
  padding: 26px 32px;
  background: #f1f7f5;
  border-radius: 16px;
}
.sl-why {
  padding-left: 16px;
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

@media (max-width: 1100px) {
  .sl-card {
    padding: 40px 40px 12px;
  }
  .sl-foot {
    margin-inline: -28px;
  }
}
@media (max-width: 860px) {
  .sl-body {
    columns: 1;
  }
  .sl-foot {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
}
@media (max-width: 640px) {
  .sl-card {
    padding: 28px 20px 8px;
    border-radius: 18px;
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
    margin: 10px -12px 0;
    padding: 20px 16px;
    border-radius: 13px;
  }
  .sl-why {
    font-size: 16px;
  }
  .sl-sign img {
    width: 48px;
    height: 48px;
  }
}
</style>
