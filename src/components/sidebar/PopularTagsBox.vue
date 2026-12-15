<template>
  <SidebarBox v-if="tags.length" title="Popular tags">
    <ul class="py-2">
      <li v-for="t in tags" :key="t.tag">
        <router-link :to="{ path: '/articles', query: { tag: t.tag } }"
          class="flex items-center justify-between px-4 py-1.5 text-sm text-muted hover:text-text hover:bg-text/5 transition-colors">
          <span><span :class="tagColor(t.tag)">#</span>{{ t.tag }}</span>
          <span class="text-xs font-mono">{{ t.count }}</span>
        </router-link>
      </li>
    </ul>
  </SidebarBox>
</template>

<script setup>
import { computed } from 'vue'
import SidebarBox from './SidebarBox.vue'
import { popularTags, tagColor } from '../../lib/articles.js'

const props = defineProps({
  posts: { type: Array, required: true },
  limit: { type: Number, default: 8 },
})
const tags = computed(() => popularTags(props.posts).slice(0, props.limit))
</script>
