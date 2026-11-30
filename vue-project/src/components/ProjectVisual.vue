<script setup lang="ts">
defineProps<{ visual: string }>()

const workshopCards = [
  { num: '01', label: 'Prep & repair', tone: 'plain' },
  { num: '02', label: 'In the booth', tone: 'accent' },
  { num: '03', label: 'Ready to go', tone: 'plain' },
]
</script>

<template>
  <div class="visual-frame">
    <div class="mockup" v-if="visual === 'workshop'">
      <p class="mockup-logo">workshop</p>
      <p class="mockup-sub">Today's work</p>
      <div class="mockup-grid">
        <div
          v-for="card in workshopCards"
          :key="card.num"
          class="mockup-card"
          :class="card.tone"
        >
          <span class="mc-num">{{ card.num }}</span>
          <span class="mc-label">{{ card.label }}</span>
        </div>
      </div>
    </div>
    <!-- Other visuals can be added here as v-else-if branches -->
  </div>
</template>

<style scoped>
.visual-frame {
  background: var(--blue);
  padding: 1.75rem 1.25rem 2.5rem;
  overflow: hidden;
}

.mockup {
  background: var(--paper);
  border-radius: 10px;
  padding: 1.5rem 1.25rem 2rem;
  transform: rotate(-2.5deg) translateY(0.5rem); /* the tilted-card look */
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.mockup-logo {
  font-weight: 700;
  font-size: 1.3rem;
  letter-spacing: -0.02em;
}

.mockup-sub {
  font-size: 0.9rem;
  color: var(--ink-soft);
  margin: 0.35rem 0 1.1rem;
}

.mockup-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.6rem;
}

.mockup-card {
  border-radius: 6px;
  padding: 0.75rem 0.6rem 1rem;
  min-height: 5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #eceae5;
}

.mockup-card.accent {
  background: #dde3fb;
}

.mc-num {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--ink-soft);
}

.mc-label {
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.25;
}
</style>