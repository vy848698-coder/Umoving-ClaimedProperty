<template>
  <section class="wp" aria-labelledby="wp-title">
    <div class="wn-inner wn-ruled">
      <p class="wn-eyebrow">The problem</p>
      <h2 id="wp-title" class="wn-title">Our homes have been missing something fundamental.</h2>

      <div class="wp-grid">
        <article v-for="(card, i) in cards" :key="card.title" class="wp-card">
          <span class="wp-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ card.title }}</h3>
          <p class="wn-text">{{ card.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const cards = [
  {
    title: 'A lifetime of information. Nowhere permanent to keep it.',
    text: 'Every improvement, guarantee and certificate tells part of your home’s story. Yet that information is often scattered, forgotten or lost.',
  },
  {
    title: 'You don’t know what you don’t know.',
    text: 'From boundaries and planning to energy performance and hidden risks. How much do you really know about your home?',
  },
  {
    title: 'Why should the next owner start from scratch?',
    text: 'The owners change. The property doesn’t. Its history should be preserved, not reconstructed each time it changes hands.',
  },
]
</script>

<style scoped>
.wp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 32px;
}

.wp-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  background: #fff;
  border: 1px solid #e0e8e4;
  border-radius: 20px;
  box-shadow: 0 12px 30px rgba(0, 78, 75, 0.06);
}
.wp-num {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #00857f;
}
.wp-card h3 {
  margin: 14px 0 10px;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: #231d45;
  text-wrap: balance;
}
.wp-card .wn-text {
  font-size: 15px;
}

/* Tablets and phones: one card per row. */
@media (max-width: 900px) {
  .wp-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    margin-top: 24px;
  }
}
@media (max-width: 640px) {
  .wp-card {
    padding: 22px;
    border-radius: 18px;
  }
  .wp-card h3 {
    margin-top: 10px;
    font-size: 19px;
  }
}
</style>
