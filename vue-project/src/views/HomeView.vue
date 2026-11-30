<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { latestProject } from '@/data/projects'
import ProjectVisual from '@/components/ProjectVisual.vue'
</script>

<template>
  <section class="page-content home">
    <!-- Hero -->
    <p class="section-label kicker">Independent mind. Hands-on builder.</p>
    <h1 class="display-title">
      Craft first.<br />
      <em>Code follows.</em>
    </h1>
    <p class="lede">
      I build thoughtful digital tools, shaped by a lifetime of making things by hand.
    </p>
    <RouterLink to="/portfolio" class="btn-dark hero-cta">
      <span>Explore my work</span>
      <span aria-hidden="true">↗</span>
    </RouterLink>

    <!-- On the workbench: most recent project -->
    <div class="workbench">
      <p class="section-label sub-kicker">A little analog. A little digital.</p>

      <div class="rule-row bench-head">
        <span class="section-label">On the workbench</span>
        <RouterLink to="/portfolio" class="bench-link">
          Portfolio <span aria-hidden="true">↗</span>
        </RouterLink>
      </div>

      <article class="bench-card">
        <RouterLink :to="`/portfolio`" class="bench-visual-link">
          <ProjectVisual :visual="latestProject.visual" />
        </RouterLink>

        <div class="rule-row bench-meta">
          <h2 class="bench-title">{{ latestProject.title }}</h2>
          <span class="status-tag">{{ latestProject.status.toUpperCase() }}</span>
        </div>
        <p class="bench-tagline">{{ latestProject.tagline }}</p>

        <a
          v-if="latestProject.liveUrl"
          :href="latestProject.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="live-link"
        >
          View live <span aria-hidden="true">↗</span>
        </a>
      </article>

      <p class="bench-quote"><em>Good tools make someone's day lighter.</em></p>
    </div>
  </section>
</template>

<style scoped>
.kicker {
  color: var(--ink-soft);
  margin-top: 0.5rem;
}

.hero-cta {
  max-width: 22rem;
}

/* Workbench section */
.workbench {
  margin-top: 5rem;
}

.sub-kicker {
  color: var(--ink-soft);
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
}

.bench-head {
  margin-top: 1.5rem;
  border-bottom: 1px solid var(--line);
}

.bench-link {
  font-family: var(--font-sans);
  text-transform: none;
  letter-spacing: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--blue);
  text-decoration: none;
}

.bench-visual-link {
  display: block;
  margin-top: 2rem;
}

.bench-meta {
  margin-top: 1.75rem;
}

.bench-title {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.status-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  color: var(--blue);
}

.bench-tagline {
  color: var(--ink-soft);
  font-size: 1.05rem;
  margin-top: 0.25rem;
}

.live-link {
  display: inline-block;
  margin-top: 1rem;
  font-weight: 600;
  color: var(--blue);
  text-decoration: none;
}

.bench-quote {
  margin-top: 3rem;
  font-family: var(--font-serif);
  font-size: 1.1rem;
  color: var(--ink);
}
</style>