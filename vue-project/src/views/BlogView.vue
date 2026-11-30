<script setup lang="ts">
import { posts } from '@/utils/posts'

function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
</script>

<template>
  <section class="page-content">
    <p class="section-label">03 / Blog</p>
    <h1 class="display-title">
      Notes from<br />
      <em>the workbench.</em>
    </h1>
    <p class="lede">
      Occasional writing on craft, code, and making things that help people.
    </p>

    <ul class="post-list">
      <li v-for="(post, i) in posts" :key="post.slug" class="post-row">
        <RouterLink :to="`/blog/${post.slug}`" class="post-link">
          <span class="p-num section-label">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="post-body">
            <h2 class="post-title">{{ post.title }}</h2>
            <p class="post-excerpt">{{ post.excerpt }}</p>
            <p class="post-date section-label">{{ formatDate(post.date) }}</p>
          </div>
          <span class="arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </li>
    </ul>

    <p v-if="posts.length === 0" class="lede">Nothing published yet — writing takes time.</p>
  </section>
</template>

<style scoped>
.post-list {
  list-style: none;
  margin-top: 4rem;
}

.post-row {
  border-bottom: 1px solid var(--line);
}

.post-link {
  display: grid;
  grid-template-columns: 3rem 1fr auto;
  align-items: start;
  gap: 1.5rem;
  padding: 2rem 0;
  text-decoration: none;
  color: var(--ink);
}

.p-num {
  padding-top: 0.35rem;
  color: var(--blue);
}

.post-title {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.post-link:hover .post-title {
  color: var(--blue);
}

.post-excerpt {
  color: var(--ink-soft);
  margin-top: 0.35rem;
  max-width: 34rem;
}

.post-date {
  margin-top: 0.9rem;
  color: var(--ink-soft);
}

.arrow {
  padding-top: 0.35rem;
  font-size: 1.2rem;
}
</style>