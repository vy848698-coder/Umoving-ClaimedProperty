<template>
  <!-- Two by two: the heading takes the first cell and the three beliefs fill
       the rest, so the row has no empty space beside a short title. -->
  <section class="sb" aria-labelledby="sb-title">
    <div class="wn-inner sb-inner">
      <div class="sb-head">
        <p class="wn-eyebrow">What we believe</p>
        <h2 id="sb-title" class="wn-title">
          <span>People first.</span>
          <span>Information <TypedPhrase text="in their hands" /></span>
        </h2>
      </div>

      <article v-for="(belief, i) in BELIEFS" :key="belief.title" class="sb-card">
        <p class="sb-num" aria-hidden="true">0{{ i + 1 }}</p>
        <div>
          <h3>{{ belief.title }}</h3>
          <p class="sb-text">{{ belief.text }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
const BELIEFS = [
  {
    title: 'Ownership means control',
    text: 'Homeowners should be able to build their own record and decide what to share.',
  },
  {
    title: 'Knowledge comes first',
    text: 'Important property information should be available earlier, not after people have committed.',
  },
  {
    title: 'Progress is shared',
    text: 'Consumers and property professionals can work towards a more connected, transparent experience.',
  },
]
</script>

<style scoped>
.sb-inner {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding-top: 0;
}

.sb-head {
  align-self: center;
  padding-right: 24px;
}
.sb-head .wn-title > span {
  display: block;
}

.sb-card {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: 8px;
  padding: 30px 32px 32px 28px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.08);
}
.sb-num {
  font-size: 34px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #00a19a;
}
.sb-card h3 {
  margin: 2px 0 8px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #231d45;
}
.sb-text {
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
  text-wrap: pretty;
}

@media (max-width: 900px) {
  .sb-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .sb-head {
    margin-bottom: 8px;
    padding-right: 0;
  }
}
@media (max-width: 640px) {
  /* The number sits above its heading, so the words get the card's width. */
  .sb-card {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
    padding: 22px 20px 24px;
    border-radius: 18px;
  }
  .sb-num {
    font-size: 24px;
  }
  .sb-card h3 {
    font-size: 19px;
  }
  .sb-text {
    font-size: 14.5px;
  }
}
</style>
