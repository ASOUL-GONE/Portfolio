<script setup lang="ts">
import { ref, computed } from 'vue'

const name = ref('')
const email = ref('')
const idea = ref('')

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(`Hello from ${name.value || 'your site'}`)
  const body = encodeURIComponent(
    `Hi,\n\n${idea.value}\n\n— ${name.value}\n${email.value}`
  )
  return `mailto:you@example.com?subject=${subject}&body=${body}`
})
</script>

<template>
  <section class="page-content contact">
    <p class="section-label">05 / Contact</p>
    <h1 class="display-title">
      A good thing<br />
      <em>starts here.</em>
    </h1>

    <p class="contact-lede">
      An idea, a question, a useful problem.<br />
      I'd love to hear what you have in mind.
    </p>

    <form class="contact-form" @submit.prevent>
      <div class="field">
        <label class="section-label" for="name">01 / Your name</label>
        <input
          id="name"
          v-model="name"
          type="text"
          placeholder="What should I call you?"
          autocomplete="name"
        />
      </div>

      <div class="field">
        <label class="section-label" for="email">02 / Email</label>
        <input
          id="email"
          v-model="email"
          type="email"
          placeholder="Where can I reach you?"
          autocomplete="email"
        />
      </div>

      <div class="field">
        <label class="section-label" for="idea">03 / The idea</label>
        <textarea
          id="idea"
          v-model="idea"
          rows="4"
          placeholder="Tell me a little about it..."
        ></textarea>
      </div>

      <a :href="mailtoHref" class="send-btn">
        <span>Send a message</span>
        <span aria-hidden="true">↗</span>
      </a>

      <p class="form-note">No big pitch needed. A hello is a good start.</p>
    </form>

    <p class="signoff">
      Let's make someone's<br />
      day a little lighter.
    </p>
  </section>
</template>

<style scoped>
.contact-lede {
  font-size: 1.15rem;
  line-height: 1.6;
  color: var(--ink-soft);
  margin-top: 2rem;
}

.contact-form {
  margin-top: 3.5rem;
}

.field {
  margin-bottom: 2.5rem;
}

.field label {
  display: block;
  margin-bottom: 0.9rem;
}

input,
textarea {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--line);
  padding: 0.4rem 0 0.9rem;
  font-family: var(--font-sans);
  font-size: 1.35rem;
  color: var(--ink);
  outline: none;
  resize: vertical;
}

input::placeholder,
textarea::placeholder {
  color: var(--ink-soft);
}

input:focus,
textarea:focus {
  border-bottom-color: var(--blue);
}

.send-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--blue);
  color: #fff;
  font-weight: 600;
  font-size: 1.1rem;
  padding: 1.4rem 1.5rem;
  text-decoration: none;
  margin-top: 1rem;
  transition: background 0.2s ease;
}

.send-btn:hover {
  background: var(--blue-deep);
}

.form-note {
  margin-top: 1.25rem;
  color: var(--ink-soft);
  font-size: 1rem;
}

.signoff {
  margin-top: 5rem;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(2rem, 7vw, 3rem);
  line-height: 1.15;
  color: var(--ink);
}
</style>