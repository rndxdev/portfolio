<template>
  <div class="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-6">
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] max-w-5xl mx-auto lg:max-w-none">
      <div class="min-w-0">
        <header v-if="!route.query.tag" class="mb-4 rounded-lg border border-border/60 bg-surface p-5 md:p-6">
          <h1 class="text-2xl md:text-3xl font-bold tracking-tight">Articles</h1>
          <p class="text-muted mt-2 max-w-2xl">
            Articles and opinions on all things tech: AI, automation, and solving real business problems with it.
            Worth sharing, worth saving.
          </p>
          <div class="mt-4 flex flex-wrap items-center gap-4">
            <FollowOnX size="sm" />
            <a href="/rss.xml" class="text-sm text-muted hover:text-text transition-colors">Subscribe via RSS</a>
          </div>
        </header>
        <ArticleFeed :posts="posts" />
      </div>
      <aside class="space-y-4" aria-label="More">
        <AuthorCard />
        <PopularTagsBox :posts="posts" :limit="20" />
      </aside>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import FollowOnX from '../components/shared/FollowOnX.vue'
import ArticleFeed from '../components/feed/ArticleFeed.vue'
import AuthorCard from '../components/sidebar/AuthorCard.vue'
import PopularTagsBox from '../components/sidebar/PopularTagsBox.vue'
import { usePosts } from '../composables/usePosts.js'
import { useSeo } from '../composables/useSeo.js'
import { SITE_URL } from '../site.config.js'
import { blogNode, BLOG_ID, WEBSITE_ID } from '../lib/schema.js'

const route = useRoute()
const { posts } = usePosts()

useSeo({
  title: 'Tech Articles & Opinion',
  description:
    'Tech articles and opinion from rndx: honest takes on AI, modern technology, and using tech to solve real problems for businesses and individuals.',
  keywords: ['AI articles', 'automation articles', 'tech opinion', 'AI tools for business'],
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Articles', path: '/articles' },
  ],
  schema: [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/articles#page`,
      url: `${SITE_URL}/articles`,
      name: 'Tech Articles & Opinion',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': BLOG_ID },
    },
    blogNode(posts),
  ],
})
</script>
