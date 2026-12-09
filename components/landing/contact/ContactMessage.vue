<template>
  <section id="message" class="cm" aria-labelledby="cm-title">
    <div class="wn-inner cm-inner">
      <!-- One card, two halves that always share a height: the topics on a
           soft tint, the form on white. The topics are the form's own topic
           field (radios), so the client's separate "What can we help with?"
           dropdown isn't repeated; its "Other" option is the last topic. -->
      <form class="cm-card" @submit.prevent="send">
        <fieldset class="cm-topics">
          <legend class="wn-eyebrow cm-legend">What's on your mind?</legend>
          <div class="cm-topic-list">
            <label v-for="t in TOPICS" :key="t.value" class="cm-topic">
              <input v-model="topic" class="cm-radio" type="radio" name="topic" :value="t.value" />
              <span class="cm-topic-copy">
                <strong>{{ t.title }}</strong>
                <small>{{ t.text }}</small>
              </span>
              <span class="cm-topic-arrow" aria-hidden="true">→</span>
            </label>
          </div>
        </fieldset>

        <div class="cm-form">
          <p class="wn-eyebrow">We're listening</p>
          <h2 id="cm-title" class="cm-title">Tell us what's on your mind.</h2>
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

          <button class="cm-btn" type="submit">
            Continue to email <span aria-hidden="true">↗</span>
          </button>
          <p class="cm-note" aria-live="polite">{{ status }}</p>
          <p class="cm-note cm-privacy">
            Please don't include identity documents or sensitive property records in an email.
          </p>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
// The client's topics, in their order; `value` is the email's subject line.
const TOPICS = [
  {
    value: 'Homeowner support',
    title: "I'm a homeowner",
    text: 'Help with your account, claiming a home or managing your Passport.',
  },
  {
    value: 'Product enquiry',
    title: "I'm exploring Umovingu",
    text: 'Find out what the Property Passport can do for your home.',
  },
  {
    value: 'Founding Homeowners',
    title: "I'm joining the million",
    text: 'Questions about the founding offer, recognition or future rewards.',
  },
  {
    value: 'Partnership enquiry',
    title: "I'd like to work with you",
    text: 'Industry, community and partnership enquiries.',
  },
  {
    value: 'Press & media',
    title: 'Press & media',
    text: 'Interviews, press enquiries and the story behind Umovingu.',
  },
  { value: 'Other', title: 'Something else', text: 'Anything we haven’t listed here.' },
]

const topic = ref(TOPICS[0].value)
const name = ref('')
const email = ref('')
const message = ref('')
const status = ref('Your email app will open with your message ready to send.')

// No backend: as on the client's page, the form opens a ready-to-send email
// (press questions to the press address, everything else to hello@).
function send(): void {
  const to = topic.value === 'Press & media' ? 'press@openproperty.io' : 'hello@umovingu.io'
  const body = `Name: ${name.value}\nEmail: ${email.value}\n\n${message.value}`
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(topic.value)}&body=${encodeURIComponent(body)}`
  status.value = 'Your email draft has been requested. Please send it from your email app.'
}
</script>

<style scoped>
.cm-inner {
  padding-top: 48px;
}

.cm-card {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.25fr);
  gap: 12px;
  padding: 12px;
  background: #fff;
  border-radius: 22px;
  box-shadow:
    0 6px 0 #d3e4de,
    0 22px 34px rgba(20, 58, 60, 0.09);
}

/* ── Topics ── */
.cm-topics {
  min-width: 0;
  margin: 0;
  padding: 30px 26px 26px;
  background: #edf5f2;
  border: 0;
  border-radius: 16px;
}
.cm-legend {
  float: left;
  width: 100%;
  padding: 0;
  margin-bottom: 16px;
}
.cm-topic-list {
  clear: both;
  display: grid;
  gap: 8px;
}
.cm-topic {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 15px 18px;
  color: #231d45;
  background: #fff;
  border: 1.5px solid transparent;
  border-radius: 14px;
  cursor: pointer;
  transition:
    border-color 0.18s,
    background 0.18s,
    transform 0.18s;
}
.cm-topic:hover {
  border-color: #9fd3cf;
  transform: translateX(2px);
}
.cm-topic:has(.cm-radio:checked) {
  background: #f6fbfa;
  border-color: #00a19a;
  box-shadow: inset 4px 0 0 #00a19a;
}
.cm-topic:has(.cm-radio:focus-visible) {
  outline: 2px solid #00857f;
  outline-offset: 3px;
}
/* The real radio stays in the form, out of sight; the card is its face. */
.cm-radio {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}
.cm-topic-copy {
  display: grid;
  gap: 3px;
  flex: 1;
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
.cm-topic-arrow {
  flex: none;
  font-weight: 700;
  color: #9a97a8;
  transition:
    color 0.18s,
    transform 0.18s;
}
.cm-topic:hover .cm-topic-arrow,
.cm-topic:has(.cm-radio:checked) .cm-topic-arrow {
  color: #00857f;
}
.cm-topic:has(.cm-radio:checked) .cm-topic-arrow {
  transform: translateX(3px);
}

/* ── Form ── */
.cm-form {
  min-width: 0;
  padding: 30px 32px 26px;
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
  background: #00857f;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.18s;
}
.cm-btn:hover {
  background: #006f6a;
}
.cm-btn span {
  transition: transform 0.18s;
}
.cm-btn:hover span {
  transform: translate(2px, -2px);
}

.cm-note {
  margin-top: 14px !important;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: #55506e;
}
.cm-privacy {
  margin-top: 6px !important;
}

@media (prefers-reduced-motion: reduce) {
  .cm-topic,
  .cm-topic-arrow,
  .cm-btn span {
    transition: none;
  }
}

/* Tablet: topics above the form, two to a row. */
@media (max-width: 960px) {
  .cm-card {
    grid-template-columns: minmax(0, 1fr);
  }
  .cm-topic-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .cm-topic {
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .cm-inner {
    padding-top: 32px;
  }
  .cm-card {
    gap: 8px;
    padding: 8px;
    border-radius: 18px;
  }
  .cm-topics {
    padding: 22px 12px 12px;
    border-radius: 13px;
  }
  .cm-legend {
    padding-left: 6px;
  }
  .cm-topic-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }
  .cm-topic {
    align-items: center;
    padding: 13px 14px;
  }
  .cm-topic-copy strong {
    font-size: 15px;
  }
  .cm-form {
    padding: 22px 12px 14px;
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
