import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'home', component: () => import('@/views/HomeView.vue')},
    {path: '/about', name: 'about', component: () => import('@/views/AboutView.vue')},
    {path: '/portfolio', name: 'portfolio', component: () => import('@/views/PortfolioView.vue')},
    {path: '/blog', name: 'blog', component: () => import('@/views/BlogView.vue')},
    {path: '/blog/:slug', name: 'blog-post', component: () => import('@/views/BlogPostView.vue'), props: true,},
    {path: '/contact', name: 'contact', component: () => import('@/views/ContactView.vue')}
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
