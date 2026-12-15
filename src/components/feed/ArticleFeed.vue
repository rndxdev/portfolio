<template>
  <section aria-label="Articles">
    <!-- Tag header (when filtering) -->
    <div v-if="activeTag" class="mb-4 rounded-lg border border-border/60 bg-surface p-5 md:p-6 border-t-4" :style="{ borderTopColor: 'var(--color-accent)' }">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h1 class="text-2xl md:text-3xl font-bold">
          <span :class="tagColor(activeTag)">#</span>{{ activeTag }}
        </h1>
        <router-link :to="{ path: route.path }" class="text-sm text-muted hover:text-text">Clear filter ×</router-link>
      </div>
      <p class="text-sm text-muted mt-2">{{ visible.length }} {{ visible.length === 1 ? 'article' : 'articles' }} tagged #{{ activeTag }}</p>
    </div>

    <!-- Tabs -->
    <div class="flex items-center gap-1 mb-3" role="tablist" aria-label="Sort articles">
      <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="tab === t.id" @click="tab = t.id"
        :class="['px-3 py-2 rounded-md text-base font-medium transition-colors', tab === t.id ? 'text-text bg-text/10' : 'text-muted hover:text-text hover:bg-text/5']">
        {{ t.label }}<span v-if="t.id === 'saved' && saved.length" class="ml-1.5 text-xs font-mono text-accent">{{ saved.length }}</span>
      </button>
    </div>

    <div v-if="visible.length" class="space-y-3">
      <ArticleCard v-for="(post, i) in visible" :key="post.slug" :post="post" :featured="i === 0 && tab === 'latest' && !activeTag" />
    </div>

    <div v-else class="rounded-lg border border-dashed border-border p-10 text-center">
      <template v-if="tab === 'saved'">
        <p class="text-text font-medium">Your reading list is empty.</p>
        <p class="text-sm text-muted mt-1">Tap the bookmark on any article to save it here for later. It stays in this browser.</p>
      </template>
      <p v-else class="text-muted">No articles {{ activeTag ? `tagged #${activeTag}` : 'yet' }}. Check back soon.</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import ArticleCard from './ArticleCard.vue'
import { useSaved } from '../../composables/useSaved.js'
import { tagColor } from '../../lib/articles.js'

const props = defineProps({
  posts: { type: Array, required: true },
})

const route = useRoute()
const { saved, load } = useSaved()
onMounted(load)

const tabs = [
  { id: 'latest', label: 'Latest' },
  { id: 'oldest', label: 'Oldest' },
  { id: 'saved', label: 'Saved' },
]
const tab = ref('latest')

const activeTag = computed(() => (typeof route.query.tag === 'string' ? route.query.tag : null))

const visible = computed(() => {
  let list = props.posts
  if (activeTag.value) list = list.filter((p) => p.tags.includes(activeTag.value))
  if (tab.value === 'oldest') list = [...list].reverse()
  if (tab.value === 'saved') list = saved.value.map((s) => list.find((p) => p.slug === s)).filter(Boolean)
  return list
})
</script>
