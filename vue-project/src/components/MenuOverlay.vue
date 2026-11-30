<script setup lang="ts">
defineProps<{ open: boolean }>()

const emit = defineEmits<{ close: [] }>()

const links = [
  { n: '01', label: 'Home', to: '/' },
  { n: '02', label: 'About', to: '/about' },
  { n: '03', label: 'Portfolio', to: '/portfolio' },
  { n: '04', label: 'Blog', to: '/blog' },
  { n: '05', label: 'Contact', to: '/contact' },
]
</script>

<template>
  <Transition name="menu">
    <nav v-if="open" class="overlay" aria-label="Main navigation">

      <p class="section-label take-a-look">TAKE A LOOK AROUND</p>

      <ul class="menu-list">
        <li v-for="link in links" :key="link.to">
          <RouterLink :to="link.to" class="menu-link" @click="emit('close')">
            <span class="num">{{ link.n }}</span>
            <em>{{ link.label }}</em>
            <span class="arrow" aria-hidden="true">↗</span>
          </RouterLink>
        </li>
      </ul>

      <div class="overlay-footer">
        <p class="tagline">FULL-STACK DEVELOPER.<br />LIFELONG MAKER.</p>
        <p class="fineprint"><span>AXGD © 2026</span><span>SAME HANDS. NEW MEDIUM.</span></p>
      </div>
    </nav>
  </Transition>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 20; 
  display: flex;
  flex-direction: column;
  padding: calc(var(--header-h)) var(--page-pad) 2rem; /* clear the header */
  background: var(--blue);
  color: #fff;
}

/* delete .overlay-top and .close-btn blocks entirely — no longer used */

.wordmark {
  font-weight: 800;
  font-size: 1.4rem;
}

.close-btn {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.3rem;
  cursor: pointer;
}

.take-a-look {
  margin-top: 2.5rem;
  color: rgba(255, 255, 255, 0.85);
}

.menu-list {
  list-style: none;
  margin-top: 1rem;
}

.menu-link {
  display: flex;
  align-items: baseline;
  gap: 1.25rem;
  padding: 1.4rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
  color: #fff;
  text-decoration: none;
}

.num {
  font-family: ui-monospace, monospace;
  font-size: 0.8rem;
}

.menu-link em {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(2.5rem, 9vw, 4.5rem);
  line-height: 1;
  flex: 1;
}

.arrow {
  font-size: 1.4rem;
}

.overlay-footer {
  margin-top: auto;
}

.tagline {
  font-family: ui-monospace, monospace;
  font-size: 0.8rem;
  letter-spacing: 0.08em;
}

.fineprint {
  display: flex;
  justify-content: space-between;
  font-family: ui-monospace, monospace;
  font-size: 0.7rem;
  margin-top: 2.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.4);
  padding-top: 1rem;
}

/* Slide/fade transition */
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-1rem);
}
</style>