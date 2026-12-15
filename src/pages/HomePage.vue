<template>
  <div class="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-6">
    <h1 class="sr-only">rndx: AI, automation and tech solutions for businesses and individuals</h1>
    <div class="grid grid-cols-1 gap-4 md:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)_20rem]">
      <!-- Left: profile -->
      <aside class="hidden md:block" aria-label="About the author">
        <div class="sticky top-20 space-y-4">
          <AuthorCard />
        </div>
      </aside>

      <!-- Center: feed -->
      <div class="min-w-0">
        <!-- Mobile intro (left column is hidden on small screens) -->
        <div class="md:hidden mb-4 rounded-lg border border-border/60 bg-surface p-4 flex items-center gap-3">
          <img :src="AUTHOR.avatar" alt="" width="44" height="44" class="w-11 h-11 rounded-full bg-border" />
          <p class="flex-1 text-sm text-muted leading-snug"><span class="text-text font-medium">{{ AUTHOR.name }}</span> writes about AI, automation and business solutions.</p>
          <FollowOnX size="sm" label="Follow" />
        </div>
        <ArticleFeed :posts="posts" />
      </div>

      <!-- Right: what I do, tags, pinned post -->
      <aside class="space-y-4 md:col-start-2 lg:col-start-auto" aria-label="More">
        <WhatIDoBox />
        <PopularTagsBox :posts="posts" />
        <PinnedXPost />
      </aside>
    </div>
  </div>
</template>

<script setup>
import ArticleFeed from '../components/feed/ArticleFeed.vue'
import AuthorCard from '../components/sidebar/AuthorCard.vue'
import WhatIDoBox from '../components/sidebar/WhatIDoBox.vue'
import PopularTagsBox from '../components/sidebar/PopularTagsBox.vue'
import PinnedXPost from '../components/sidebar/PinnedXPost.vue'
import FollowOnX from '../components/shared/FollowOnX.vue'
import { usePosts } from '../composables/usePosts.js'
import { useSeo } from '../composables/useSeo.js'
import { AUTHOR } from '../site.config.js'
import { blogNode } from '../lib/schema.js'

const { posts } = usePosts()

useSeo({
  keywords: ['AI automation', 'business automation', 'AI tools', 'tech articles'],
  imageAlt: 'rndx: problem solver using AI and modern tech',
  schema: [blogNode(posts)],
})
</script>
