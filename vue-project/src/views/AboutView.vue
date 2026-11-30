<script setup lang="ts">
const principles = [
  { n: '01', title: 'Find the rhythm.', detail: 'Guitar taught me to listen before I play.' },
  { n: '02', title: 'Sweat the details.', detail: 'The shop taught me to care about the finish.' },
  { n: '03', title: 'Make it useful.', detail: 'Now I bring that same care to the web.' },
]
</script>

<template>
  <section class="page-content about">
    <!-- Header row + title -->
    <p class="section-label">01 / About</p>
    <h1 class="display-title">
      Same hands.<br />
      <em>New medium.</em>
    </h1>

    <!-- Intro paragraph -->
    <p class="about-lede">
      I'm 24, but I've been making things most of my life — 18 years of guitar,
      a childhood in my dad's auto body shop, and now full-stack code.
      Same hands, new medium. I build tools that make someone's day lighter.
    </p>

    <!-- Blue stat card -->
    <div class="stat-card">
      <div class="stat">
        <span class="stat-num"><em>18</em></span>
        <span class="stat-label">YEARS OF GUITAR</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat">
        <span class="stat-num"><em>24</em></span>
        <span class="stat-label">YEARS OF CURIOSITY</span>
      </div>
    </div>

    <!-- Principles list -->
    <p class="section-label principles-kicker">DIFFERENT TOOLS. SAME INSTINCT.</p>
    <ul class="principles">
      <li v-for="p in principles" :key="p.n" class="principle">
        <span class="p-num">{{ p.n }}</span>
        <div class="p-body">
          <h3 class="p-title">{{ p.title }}</h3>
          <p class="p-detail">{{ p.detail }}</p>
        </div>
      </li>
    </ul>

    <!-- Closing serif line -->
    <p class="closing-line"><em>A different kind of full-stack.</em></p>
  </section>
</template>

<style scoped>
.about-lede {
  font-size: 1.3rem;
  line-height: 1.6;
  margin-top: 2.5rem;
  max-width: 36rem;
}

/* Stat card */
.stat-card {
  background: var(--blue);
  color: #fff;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: stretch;
  padding: 2.25rem 2rem 2rem;
  margin-top: 4rem;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat:first-child {
  padding-right: 2rem;
}

.stat:last-child {
  padding-left: 2rem;   /* ← the missing breathing room */
}

.stat-divider {
  width: 1px;
  background: rgba(255, 255, 255, 0.35);
}

.stat-num em {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(4rem, 14vw, 6rem);
  line-height: 1;
}

.stat-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.85);
}

/* Principles*/
.principles {
  list-style: none;
}

.principle {
  display: grid;
  grid-template-columns: 3rem 1fr;   /* fixed number gutter, text starts identically every row */
  align-items: start;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--line);
}

.principle:first-child {
  border-top: none;
}

.p-num {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--blue);
  padding-top: 0.35rem;   /* optically aligns the mono digits with the DM Sans title's cap height */
}

.p-body {
  grid-column: 2;
}

.p-title {
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.p-detail {
  color: var(--ink-soft);
  margin-top: 0.35rem;
}

/* Closing serif line */
.closing-line {
  margin-top: 3rem;
  font-family: var(--font-serif);
  font-size: 1.8rem;
  font-size: clamp(1.8rem, 6vw, 2.6rem);
  color: var(--blue);
}
</style>