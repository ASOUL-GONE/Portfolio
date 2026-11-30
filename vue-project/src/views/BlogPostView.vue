<script setup lang="ts">
import { computed } from 'vue'
import { getPost } from '@/utils/posts'

const props = defineProps<{ slug: string }>()

const post = computed(() => getPost(props.slug))
</script>

<template>
  <section class="page-content post">
    <p class="section-label">
      <RouterLink to="/blog" class="back-link">← Back to blog</RouterLink>
    </p>

    <article v-if="post">
      <h1 class="post-heading">{{ post.title }}</h1>
      <!-- eslint-disable-next-line vue/no-v-html — content is ours, authored locally -->
      <div class="post-content" v-html="post.html"></div>
    </article>

    <p v-else class="lede">That post doesn't exist. It may have been renamed.</p>
  </section>
</template>

<style scoped>
.post-heading {
  font-size: clamp(2.2rem, 7vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin: 2.5rem 0 3rem;
  max-width: 40rem;
}

/* Typography for rendered markdown */
.post-content {
  max-width: 38rem;
}

.post-content :deep(p) {
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 1.4rem;
}

.post-content :deep(h2) {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 2.5rem 0 1rem;
}

.post-content :deep(code) {
  font-family: var(--font-mono);
  background: rgba(20, 20, 20, 0.06);
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  font-size: 0.9em;
}

.post-content :deep(pre) {
  background: var(--ink);
  color: var(--bg);
  padding: 1.25rem;
  overflow-x: auto;
  margin-bottom: 1.5rem;
}

.post-content :deep(pre code) {
  background: none;
  padding: 0;
}

.back-link {
  color: var(--blue);
  text-decoration: none;
}
</style>