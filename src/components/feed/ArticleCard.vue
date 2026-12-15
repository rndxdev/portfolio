<template>
  <article class="rounded-lg border border-border/60 bg-surface hover:border-border transition-colors overflow-hidden">
    <router-link v-if="featured && post.cover" :to="url" tabindex="-1" aria-hidden="true" class="block">
      <img :src="post.cover" alt="" class="w-full aspect-[1000/420] object-cover" loading="lazy" />
    </router-link>

    <div class="p-5 md:p-6">
      <!-- Byline -->
      <div class="flex items-center gap-3">
        <img :src="AUTHOR.avatar" alt="" width="32" height="32" class="w-8 h-8 rounded-full bg-border" loading="lazy" />
        <div class="leading-tight">
          <router-link to="/about" class="text-sm font-medium text-text hover:text-accent transition-colors">{{ AUTHOR.name }}</router-link>
          <time class="block text-xs text-muted mt-0.5" :datetime="isoDate(post.date)">{{ formatDate(post.date) }}</time>
        </div>
      </div>

      <div class="md:pl-11 mt-3">
        <h2 :class="['font-bold leading-snug tracking-tight', featured ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl']">
          <router-link :to="url" class="hover:text-accent transition-colors">{{ post.title }}</router-link>
        </h2>
        <p v-if="post.description" class="mt-2 text-muted line-clamp-2">{{ post.description }}</p>

        <ul v-if="post.tags.length" class="flex flex-wrap gap-1 mt-3 -ml-2" aria-label="Tags">
          <li v-for="tag in post.tags" :key="tag">
            <router-link :to="{ path: '/articles', query: { tag } }"
              class="inline-block text-sm text-muted hover:text-text px-2 py-1 rounded-md border border-transparent hover:border-border hover:bg-text/5 transition-colors">
              <span :class="tagColor(tag)">#</span>{{ tag }}
            </router-link>
          </li>
        </ul>

        <!-- Actions -->
        <div class="flex items-center justify-between mt-4 -ml-2">
          <a :href="xShare" target="_blank" rel="noopener noreferrer"
            :aria-label="`Share ${post.title} on X (opens in new tab)`"
            class="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-md text-sm text-muted hover:text-text hover:bg-text/5 transition-colors">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Share
          </a>
          <div class="flex items-center gap-2">
            <span class="text-xs text-muted">{{ post.readMinutes }} min read</span>
            <SaveButton :slug="post.slug" compact />
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import SaveButton from './SaveButton.vue'
import { AUTHOR, SITE_URL, X_HANDLE } from '../../site.config.js'
import { tagColor, formatDate, isoDate } from '../../lib/articles.js'

const props = defineProps({
  post: { type: Object, required: true },
  featured: { type: Boolean, default: false },
})

const url = computed(() => `/articles/${props.post.slug}`)
const xShare = computed(
  () =>
    `https://x.com/intent/tweet?text=${encodeURIComponent(props.post.title)}&url=${encodeURIComponent(SITE_URL + url.value)}&via=${X_HANDLE}`,
)
</script>
