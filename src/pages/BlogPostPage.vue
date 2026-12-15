<template>
  <div class="max-w-7xl mx-auto md:px-4 py-0 md:py-6 pb-20 md:pb-6">
    <div v-if="post" class="grid grid-cols-1 gap-4 md:grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[4rem_minmax(0,1fr)_20rem]">
      <!-- Left: actions -->
      <aside class="md:pt-16" aria-label="Article actions">
        <div class="md:sticky md:top-24">
          <ArticleActionRail :slug="post.slug" :title="post.title" :url="shareUrl" />
        </div>
      </aside>

      <!-- Center: article -->
      <div class="min-w-0">
        <article class="md:rounded-lg md:border border-border/60 bg-surface overflow-hidden">
          <img v-if="post.cover" :src="post.cover" alt="" class="w-full aspect-[1000/420] object-cover" />
          <div class="px-5 py-8 md:px-12 md:py-10">
            <header class="mb-8">
              <div class="flex items-center gap-3">
                <img :src="AUTHOR.avatar" alt="" width="40" height="40" class="w-10 h-10 rounded-full bg-border" />
                <div class="leading-tight">
                  <router-link to="/about" class="font-bold text-text hover:text-accent transition-colors">{{ AUTHOR.name }}</router-link>
                  <p class="text-xs text-muted mt-0.5">
                    Posted on <time :datetime="isoDate(post.date)">{{ formatDate(post.date) }}</time> · {{ post.readMinutes }} min read
                  </p>
                </div>
              </div>
              <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight mt-6">{{ post.title }}</h1>
              <ul v-if="post.tags.length" class="flex flex-wrap gap-1 mt-4 -ml-2" aria-label="Tags">
                <li v-for="tag in post.tags" :key="tag">
                  <router-link :to="{ path: '/articles', query: { tag } }"
                    class="inline-block text-sm text-muted hover:text-text px-2 py-1 rounded-md border border-transparent hover:border-border hover:bg-text/5 transition-colors">
                    <span :class="tagColor(tag)">#</span>{{ tag }}
                  </router-link>
                </li>
              </ul>
              <p v-if="post.description" class="mt-5 text-lg text-muted leading-relaxed">{{ post.description }}</p>
            </header>

            <QuoteShare :title="post.title" :url="shareUrl">
              <PostContent :html="post.content" />
            </QuoteShare>

            <ShareButtons :title="post.title" :url="shareUrl" :description="post.description" :takeaways="post.takeaways" />
          </div>
        </article>

        <aside class="mt-4 mx-3 md:mx-0 rounded-lg border border-border/60 bg-surface p-6 flex flex-col sm:flex-row sm:items-center gap-5 justify-between" aria-label="Follow on X">
          <div>
            <p class="text-lg font-semibold text-text">Enjoyed this?</p>
            <p class="text-sm text-muted mt-1">New articles and the takes behind them land on X first. Follow so you don't miss the next one.</p>
          </div>
          <FollowOnX class="shrink-0" />
        </aside>
      </div>

      <!-- Right: author + more -->
      <aside class="space-y-4 mx-3 md:mx-0 md:col-start-2 lg:col-start-auto" aria-label="About the author">
        <div class="lg:sticky lg:top-20 space-y-4">
          <AuthorCard />
          <MoreFromAuthor :posts="posts" :current="post.slug" />
        </div>
      </aside>
    </div>

    <div v-else class="text-center py-24">
      <p class="text-muted">Article not found.</p>
      <router-link to="/articles" class="text-sm text-accent hover:underline mt-4 inline-block">All articles</router-link>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import PostContent from '../components/blog/PostContent.vue'
import ShareButtons from '../components/blog/ShareButtons.vue'
import ArticleActionRail from '../components/blog/ArticleActionRail.vue'
import AuthorCard from '../components/sidebar/AuthorCard.vue'
import MoreFromAuthor from '../components/sidebar/MoreFromAuthor.vue'
import { tagColor, formatDate, isoDate } from '../lib/articles.js'
import QuoteShare from '../components/blog/QuoteShare.vue'
import FollowOnX from '../components/shared/FollowOnX.vue'
import { usePosts } from '../composables/usePosts.js'
import { useSeo } from '../composables/useSeo.js'
import { SITE_URL, X_URL, AUTHOR } from '../site.config.js'
import { articleNode } from '../lib/schema.js'

const route = useRoute()
const { posts, getPost } = usePosts()
const post = getPost(route.params.slug)
const shareUrl = SITE_URL + route.path

useSeo({
  title: post ? post.title : 'Article not found',
  description: post ? post.description : undefined,
  type: 'article',
  image: post ? post.cover || `/og/${post.slug}.png` : undefined,
  imageAlt: post ? post.title : undefined,
  keywords: post ? post.tags : [],
  noindex: !post,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Articles', path: '/articles' },
    ...(post ? [{ name: post.title, path: route.path }] : []),
  ],
  schema: post ? [articleNode(post)] : [],
})

// Article-specific Open Graph tags (the BlogPosting schema comes from useSeo).
if (post) {
  useHead({
    meta: [
      { property: 'article:published_time', content: isoDate(post.date) },
      { property: 'article:modified_time', content: isoDate(post.updated || post.date) },
      { property: 'article:author', content: X_URL },
      { property: 'article:section', content: post.tags[0] || 'Tech' },
      ...post.tags.map((t) => ({ property: 'article:tag', content: t })),
    ],
  })
}

</script>
