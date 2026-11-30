<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import MenuOverlay from '@/components/MenuOverlay.vue'

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="site-header" :class="{ 'menu-open': menuOpen }">
    <RouterLink to="/" class="wordmark" aria-label="AXGD — home">
      AXGD
    </RouterLink>

    <button
      class="burger"
      :class="{ open: menuOpen }"
      :aria-expanded="menuOpen"
      :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
      @click="toggleMenu"
    >
      <span></span>
      <span></span>
    </button>
  </header>

  <MenuOverlay :open="menuOpen" @close="menuOpen = false" />
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40; 
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem var(--page-pad);
  background: var(--bg);
  border-bottom: 1px solid var(--line);
  transition: background 0.3s ease, border-color 0.3s ease;
}

.wordmark {
  font-weight: 800;
  font-size: 1.4rem;
  letter-spacing: -0.02em;
  color: var(--ink);
  text-decoration: none;
  transition: color 0.3s ease;
}

.burger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 7px;
  width: 44px;
  height: 44px;
  padding: 0 8px;
  background: none;
  border: none;
  cursor: pointer;
}

.burger span {
  display: block;
  height: 2px;
  width: 100%;
  background: var(--ink);
  transition: transform 0.3s ease, background 0.3s ease;
}

.burger.open span:first-child {
  transform: translateY(4.5px) rotate(45deg);
}
.burger.open span:last-child {
  transform: translateY(-4.5px) rotate(-45deg);
}

/* === When the menu is open, the header becomes part of the overlay === */
.site-header.menu-open {
  position: fixed;          /* stop it scrolling away behind the overlay */
  left: 0;
  right: 0;
  background: transparent;  /* let the blue show through */
  border-bottom-color: var(--line-light);
}

.site-header.menu-open .wordmark {
  color: #fff;
}

.site-header.menu-open .burger span {
  background: #fff;
}
</style>