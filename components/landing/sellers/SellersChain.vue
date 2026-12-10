<template>
  <section class="sch" aria-labelledby="sch-title">
    <div ref="el" class="wn-inner hm-section" :class="state">
      <p class="wn-eyebrow">You are not always moving alone</p>
      <h2 id="sch-title" class="wn-title">
        Your move. Someone else’s move.<br />
        One chain.
      </h2>
      <p class="wn-text sch-lead">
        You might be completely prepared, but if you are buying another home, your plans can depend
        on the seller of that home, your buyer and everyone connected to them. Not every move is in
        a chain, but when it is, one missing answer can affect several families.
      </p>

      <!-- You sit in the middle: the navy card. -->
      <div
        class="sch-chain"
        role="group"
        aria-label="Illustrative property chain: your buyer, you, and the seller of your next home"
      >
        <template v-for="(node, i) in CHAIN" :key="node.title">
          <span v-if="i" class="sch-arrow" aria-hidden="true">→</span>
          <article class="sch-node" :class="{ 'is-you': node.you }" :style="{ '--i': i }">
            <p class="sch-tag">{{ node.tag }}</p>
            <h3>{{ node.title }}</h3>
            <p class="sch-text">{{ node.text }}</p>
          </article>
        </template>
      </div>

      <div class="sch-pull">
        <h3>It works both ways.</h3>
        <p class="wn-text">
          Give the people buying your home the information you would want when buying theirs. If the
          owner of your next home has a Property Passport too, you can ask them to share relevant
          information earlier. You cannot control the whole chain, but you can start with the part
          that belongs to you.
        </p>
        <SiteNavLink :to="siteLink('Buyers')" class="wn-link sch-link">
          See how a Property Passport helps buyers <span aria-hidden="true">→</span>
        </SiteNavLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SiteNavLink from '~/components/landing/SiteNavLink.vue'
import { useReveal } from '~/composables/useReveal'
import { siteLink } from '~/utils/landingSections'

const { el, state } = useReveal(0.2)

const CHAIN = [
  {
    tag: 'Your sale',
    title: 'Your buyer',
    text: 'Waiting for answers about your home, and possibly for their own sale.',
  },
  {
    tag: 'In the middle',
    title: 'You',
    text: 'Selling one home, buying another, making plans and carrying the uncertainty.',
    you: true,
  },
  {
    tag: 'Your purchase',
    title: 'Your next home',
    text: 'You may be waiting for its documents, searches or answers from another seller.',
  },
]
</script>

<style scoped>
.sch-lead {
  max-width: 820px;
  margin-top: 16px !important;
  font-size: 17px;
  text-wrap: pretty;
}

.sch-chain {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.12fr) auto minmax(0, 1fr);
  align-items: stretch;
  gap: 16px;
  margin-top: 40px;
}
.sch-arrow {
  align-self: center;
  font-size: 30px;
  font-weight: 700;
  color: #00a19a;
}
.sch-node {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 28px 28px 30px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.08);
}
.sch-node.is-you {
  color: #fff;
  background: #231d45;
  box-shadow:
    0 6px 0 #0f0b26,
    0 22px 34px rgba(35, 29, 69, 0.2);
}
.sch-tag {
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #00857f;
}
.is-you .sch-tag {
  color: #a3e9e5;
}
.sch-node h3 {
  margin-top: 10px !important;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.is-you h3 {
  color: #fff;
}
.sch-text {
  margin-top: 8px !important;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  color: #55506e;
  text-wrap: pretty;
}
.is-you .sch-text {
  color: #e4e1ef;
}

/* A soft teal tile, no edge rule. */
.sch-pull {
  margin-top: 36px;
  padding: 36px 40px 38px;
  background: #e3f0ec;
  border-radius: 22px;
}
.sch-pull h3 {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #231d45;
}
.sch-pull .wn-text {
  max-width: 900px;
  margin-top: 10px !important;
  text-wrap: pretty;
}
.sch-link {
  margin-top: 22px;
}

/* ── Entrance ── */
.is-armed .sch-node {
  opacity: 0;
}
.is-in .sch-node {
  animation: sch-rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i) * 0.12s);
}
@keyframes sch-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 900px) {
  .sch-chain {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .sch-arrow {
    justify-self: center;
    line-height: 1;
    transform: rotate(90deg);
  }
}
@media (max-width: 640px) {
  .sch-lead {
    font-size: 15.5px;
  }
  .sch-chain {
    margin-top: 28px;
  }
  .sch-node {
    padding: 22px 22px 24px;
    border-radius: 18px;
  }
  .sch-node h3,
  .sch-pull h3 {
    font-size: 21px;
  }
  .sch-pull {
    margin-top: 28px;
    padding: 24px 22px 26px;
    border-radius: 18px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-in .sch-node {
    animation: none;
  }
}
</style>
