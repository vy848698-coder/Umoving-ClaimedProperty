<template>
  <section id="message" class="cm" aria-labelledby="cm-title">
    <div class="wn-inner cm-inner">
      <!-- Topics sit on the page as a numbered list; only the chosen one gets
           a white card. The form is the one white card beside them. The
           topics are the form's own topic field (radios), so the client's
           separate "What can we help with?" dropdown isn't repeated; its
           "Other" option is the last topic. -->
      <form class="cm-layout" @submit.prevent="send">
        <fieldset class="cm-topics">
          <legend class="wn-eyebrow cm-legend">What's on your mind?</legend>
          <div class="cm-topic-list">
            <label v-for="(t, i) in TOPICS" :key="t.value" class="cm-topic">
              <input v-model="topic" class="cm-radio" type="radio" name="topic" :value="t.value" />
              <span class="cm-topic-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="cm-topic-copy">
                <strong>{{ t.title }}</strong>
                <small>{{ t.text }}</small>
              </span>
            </label>
          </div>
        </fieldset>

        <div class="cm-form">
          <p class="wn-eyebrow">We're listening</p>
          <h2 id="cm-title" class="cm-title">
            Tell us what's on <TypedPhrase text="your mind" />
          </h2>
          <p class="wn-text cm-sub">Choose a topic and tell us a little about how we can help.</p>

          <div class="cm-fields">
            <div class="cm-field">
              <label for="cm-name">Your name</label>
              <input
                id="cm-name"
                v-model.trim="name"
                autocomplete="name"
                required
                placeholder="Full name"
              />
            </div>
            <div class="cm-field">
              <label for="cm-email">Email address</label>
              <input
                id="cm-email"
                v-model.trim="email"
                type="email"
                autocomplete="email"
                required
                placeholder="you@example.com"
              />
            </div>
            <div class="cm-field cm-wide">
              <label for="cm-message">Your message</label>
              <textarea
                id="cm-message"
                v-model="message"
                rows="6"
                required
                placeholder="Tell us how we can help..."
              />
            </div>
          </div>

          <button class="cm-btn" type="submit" :disabled="sending">
            {{ sending ? 'Sending…' : 'Send message' }} <span aria-hidden="true">↗</span>
          </button>
          <div class="cm-notes">
            <p class="cm-note" aria-live="polite">{{ status }}</p>
            <p class="cm-privacy">
              Please don't include identity documents or sensitive property records in your message.
            </p>
          </div>
        </div>
      </form>
    </div>

    <Teleport to="body">
      <Transition name="cm-modal">
        <div v-if="showSent" class="cm-modal-overlay" @click="showSent = false">
          <div class="cm-modal" role="alertdialog" aria-labelledby="cm-sent-title" @click.stop>
            <svg class="cm-check" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
              <circle class="cm-check-circle" cx="32" cy="32" r="29" fill="none" stroke-width="4" />
              <path class="cm-check-mark" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M19 33.5 27.5 42 45 22" />
            </svg>
            <h3 id="cm-sent-title" class="cm-modal-title">Message sent</h3>
            <p class="cm-modal-text">
              Thanks — we've got your message and will be in touch soon.
            </p>
            <button class="cm-modal-btn" type="button" @click="showSent = false">Done</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import TypedPhrase from '~/components/landing/TypedPhrase.vue'
// The client's topics, in their order; `value` is the email's subject line.
const TOPICS = [
  {
    value: 'Homeowner support',
    title: "I'm a homeowner",
    text: 'Help with your account, claiming a home or managing your Passport',
  },
  {
    value: 'Product enquiry',
    title: "I'm exploring Umovingu",
    text: 'Find out what the Property Passport can do for your home',
  },
  {
    value: 'Founding Homeowners',
    title: "I'm joining the million",
    text: 'Questions about the founding offer, recognition or future rewards',
  },
  {
    value: 'Partnership enquiry',
    title: "I'd like to work with you",
    text: 'Industry, community and partnership enquiries',
  },
  {
    value: 'Press & media',
    title: 'Press & media',
    text: 'Interviews, press enquiries and the story behind Umovingu',
  },
  { value: 'Other', title: 'Something else', text: 'Anything we haven’t listed here' },
]

const topic = ref(TOPICS[0].value)
const name = ref('')
const email = ref('')
const message = ref('')
const sending = ref(false)
const showSent = ref(false)
const status = ref("We'll reply to the email address you give us.")

const config = useRuntimeConfig()

async function send(): Promise<void> {
  if (sending.value) return
  sending.value = true
  status.value = 'Sending your message…'
  try {
    await $fetch(`${config.public.apiBase}/support/request`, {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        subject: topic.value,
        message: message.value,
      },
    })
    status.value = "We'll reply to the email address you give us."
    showSent.value = true
    name.value = ''
    email.value = ''
    message.value = ''
  } catch {
    status.value = 'Something went wrong sending your message. Please try again.'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.cm-inner {
  padding-top: 48px;
}

.cm-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: stretch;
  gap: 56px;
}

/* ── Topics: a numbered list on the page itself. It runs the full
   height of the form card, starting level with its eyebrow and ending
   level with its foot, the six rows sharing the height evenly. ── */
.cm-topics {
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  padding: 36px 0 0;
  border: 0;
}
.cm-legend {
  float: left;
  width: 100%;
  padding: 0 0 0 18px;
}
.cm-topic-list {
  clear: both;
  flex: 1;
  display: grid;
  grid-auto-rows: 1fr;
  gap: 4px;
  padding-top: 18px;
}
.cm-topic {
  position: relative;
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  align-content: center;
  gap: 6px;
  padding: 16px 18px;
  color: #231d45;
  border-radius: 14px;
  cursor: pointer;
  transition:
    background 0.18s,
    box-shadow 0.18s;
}
.cm-topic:hover {
  background: rgba(255, 255, 255, 0.55);
}
.cm-topic:has(.cm-radio:checked) {
  background: #fff;
  box-shadow: 0 10px 24px rgba(35, 29, 69, 0.06);
}
.cm-topic:has(.cm-radio:focus-visible) {
  outline: 2px solid #00a19a;
  outline-offset: 3px;
}
/* The real radio stays in the form, out of sight; the row is its face. */
.cm-radio {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}
.cm-topic-num {
  padding-top: 1px;
  font-size: 15px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: #9a97a8;
  transition: color 0.18s;
}
.cm-topic:hover .cm-topic-num,
.cm-topic:has(.cm-radio:checked) .cm-topic-num {
  color: #00857f;
}
.cm-topic-copy {
  display: grid;
  align-content: start;
  gap: 3px;
  min-width: 0;
}
.cm-topic-copy strong {
  font-size: 15.5px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.cm-topic-copy small {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.45;
  color: #55506e;
}

/* ── Form: the one white card ── */
.cm-form {
  min-width: 0;
  padding: 36px 40px 30px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(35, 29, 69, 0.09);
}
.cm-title {
  margin-top: 12px !important;
  font-size: 38px;
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.035em;
  text-wrap: balance;
  color: #231d45;
}
.cm-sub {
  margin-top: 10px !important;
}

.cm-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 16px;
  margin-top: 26px;
}
.cm-wide {
  grid-column: 1 / -1;
}
.cm-field {
  display: grid;
  gap: 7px;
  min-width: 0;
}
.cm-field label {
  font-size: 14px;
  font-weight: 700;
  color: #231d45;
}
.cm-field input,
.cm-field textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 15px;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  color: #231d45;
  background: #f8faf9;
  border: 1.5px solid #d5e1de;
  border-radius: 12px;
  transition:
    border-color 0.18s,
    background 0.18s;
}
.cm-field textarea {
  min-height: 150px;
  resize: vertical;
}
.cm-field input::placeholder,
.cm-field textarea::placeholder {
  color: #8f8ba0;
}
.cm-field input:focus,
.cm-field textarea:focus {
  outline: none;
  background: #fff;
  border-color: #00a19a;
  box-shadow: 0 0 0 3px rgba(0, 161, 154, 0.16);
}

.cm-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 52px;
  margin-top: 22px;
  padding: 0 24px;
  font: inherit;
  font-size: 15.5px;
  font-weight: 700;
  color: #fff;
  background: #00a19a;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.18s;
}
.cm-btn:hover {
  background: #00857f;
}
.cm-btn span {
  transition: transform 0.18s;
}
.cm-btn:hover span {
  transform: translate(2px, -2px);
}

/* The two notes, centred under the button: what happens next in the
   ink colour, the privacy ask quieter beneath it. */
.cm-notes {
  display: grid;
  justify-items: center;
  gap: 4px;
  max-width: 440px;
  margin: 18px auto 0;
  text-align: center;
  text-wrap: balance;
}
.cm-note {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.5;
  color: #231d45;
}
.cm-privacy {
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.55;
  color: #6f6a86;
}

@media (prefers-reduced-motion: reduce) {
  .cm-topic,
  .cm-topic-num,
  .cm-btn span {
    transition: none;
  }
}

/* ── Success modal ── */
.cm-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(20, 30, 29, 0.45);
  backdrop-filter: blur(2px);
}
.cm-modal {
  width: 100%;
  max-width: 380px;
  padding: 40px 32px 32px;
  text-align: center;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 24px 48px rgba(35, 29, 69, 0.18);
}
.cm-check {
  display: block;
  margin: 0 auto;
}
.cm-check-circle {
  stroke: #00a19a;
  stroke-dasharray: 182;
  stroke-dashoffset: 182;
  animation: cm-draw-circle 0.5s ease-out forwards;
}
.cm-check-mark {
  stroke: #00a19a;
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: cm-draw-check 0.35s 0.45s ease-out forwards;
}
@keyframes cm-draw-circle {
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes cm-draw-check {
  to {
    stroke-dashoffset: 0;
  }
}
.cm-modal-title {
  margin: 20px 0 0;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #231d45;
}
.cm-modal-text {
  margin: 10px 0 0;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
  color: #55506e;
}
.cm-modal-btn {
  width: 100%;
  min-height: 48px;
  margin-top: 26px;
  padding: 0 24px;
  font: inherit;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  background: #00a19a;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.18s;
}
.cm-modal-btn:hover {
  background: #00857f;
}
.cm-modal-enter-active,
.cm-modal-leave-active {
  transition: opacity 0.2s ease;
}
.cm-modal-enter-from,
.cm-modal-leave-to {
  opacity: 0;
}
.cm-modal-enter-active .cm-modal,
.cm-modal-leave-active .cm-modal {
  transition: transform 0.2s ease;
}
.cm-modal-enter-from .cm-modal,
.cm-modal-leave-to .cm-modal {
  transform: scale(0.94);
}

@media (prefers-reduced-motion: reduce) {
  .cm-check-circle,
  .cm-check-mark {
    animation: none;
    stroke-dashoffset: 0;
  }
}

/* Tablet: topics above the form, two to a row. */
@media (max-width: 960px) {
  .cm-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  .cm-topics {
    padding-top: 0;
  }
  .cm-topic-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: auto;
  }
  .cm-topic {
    align-content: start;
  }
}

@media (max-width: 640px) {
  .cm-inner {
    padding-top: 32px;
  }
  .cm-legend {
    padding-left: 14px;
  }
  .cm-topic-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 2px;
    padding-top: 14px;
  }
  .cm-topic {
    grid-template-columns: 34px minmax(0, 1fr);
    padding: 13px 14px;
  }
  .cm-topic-num {
    font-size: 14px;
  }
  .cm-topic-copy strong {
    font-size: 15px;
  }
  .cm-form {
    padding: 24px 18px 20px;
    border-radius: 18px;
  }
  .cm-title {
    font-size: clamp(26px, 7.6vw, 34px);
  }
  .cm-fields {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: 22px;
  }
  .cm-field input,
  .cm-field textarea {
    /* 16px keeps iOS from zooming into the field. */
    font-size: 16px;
  }
}
</style>
