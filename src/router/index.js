export const routes = [
  { path: '/', component: () => import('../pages/HomePage.vue') },
  { path: '/about', component: () => import('../pages/AboutPage.vue') },
  { path: '/projects', redirect: '/' },
  { path: '/certifications', redirect: '/about' },
  { path: '/resume', redirect: '/about' },
  { path: '/articles', component: () => import('../pages/BlogPage.vue') },
  { path: '/articles/:slug', component: () => import('../pages/BlogPostPage.vue') },
  { path: '/blog', redirect: '/articles' },
  { path: '/blog/:slug', redirect: (to) => `/articles/${to.params.slug}` },
  { path: '/contact', component: () => import('../pages/ContactPage.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('../pages/NotFoundPage.vue') },
]
