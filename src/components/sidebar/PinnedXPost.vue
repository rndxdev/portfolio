<template>
  <SidebarBox v-if="X_FEATURED_POSTS.length" title="Pinned on X">
    <template #action>
      <a :href="X_URL" target="_blank" rel="noopener noreferrer" class="text-xs text-muted hover:text-text"
        :aria-label="`More from @${X_HANDLE} on X (opens in new tab)`">@{{ X_HANDLE }}</a>
    </template>
    <div class="px-2 pb-2 [&_.twitter-tweet]:!my-2">
      <blockquote v-for="url in X_FEATURED_POSTS" :key="url" class="twitter-tweet" data-theme="dark" data-dnt="true" data-conversation="none">
        <a :href="url" class="block p-3 text-sm text-accent hover:underline">View this post on X &rarr;</a>
      </blockquote>
    </div>
  </SidebarBox>
</template>

<script setup>
import { onMounted } from 'vue'
import SidebarBox from './SidebarBox.vue'
import { X_FEATURED_POSTS, X_HANDLE, X_URL } from '../../site.config.js'

// Load X's embed script only when there's something to embed.
onMounted(() => {
  if (!X_FEATURED_POSTS.length) return
  if (window.twttr?.widgets) {
    window.twttr.widgets.load()
    return
  }
  const s = document.createElement('script')
  s.src = 'https://platform.twitter.com/widgets.js'
  s.async = true
  s.charset = 'utf-8'
  document.body.appendChild(s)
})
</script>
