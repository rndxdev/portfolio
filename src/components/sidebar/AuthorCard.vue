<template>
  <div class="rounded-lg border border-border/60 bg-surface overflow-hidden">
    <div class="h-8 bg-gradient-to-r from-accent/40 via-cyan/25 to-emerald/25" aria-hidden="true" />
    <div class="px-4 pb-4">
      <router-link to="/about" class="relative flex items-end gap-2 -mt-4">
        <img :src="AUTHOR.avatar" alt="" width="48" height="48" class="w-12 h-12 rounded-full border-2 border-surface bg-border" />
        <span class="pb-0.5 leading-tight">
          <span class="block text-lg font-bold text-text hover:text-accent transition-colors">{{ AUTHOR.name }}</span>
        </span>
      </router-link>
      <a :href="X_URL" target="_blank" rel="noopener noreferrer" class="block mt-1 text-sm font-mono text-muted hover:text-text"
        :aria-label="`@${X_HANDLE} on X (opens in new tab)`">@{{ X_HANDLE }}</a>

      <FollowOnX class="w-full mt-4" label="Follow on X" />

      <p class="text-sm text-muted mt-4 leading-relaxed">{{ AUTHOR.bio }}</p>

      <dl class="mt-4 space-y-3 text-xs">
        <div>
          <dt class="font-bold uppercase tracking-wider text-muted">Location</dt>
          <dd class="text-text mt-0.5">{{ AUTHOR.location }}</dd>
        </div>
        <div>
          <dt class="font-bold uppercase tracking-wider text-muted">Writes about</dt>
          <dd class="text-text mt-0.5">{{ AUTHOR.topics }}</dd>
        </div>
      </dl>

      <div v-if="links" class="mt-4 pt-4 border-t border-border/60 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <router-link to="/about" class="text-muted hover:text-text">About</router-link>
        <router-link to="/contact" class="text-muted hover:text-text">Work with me</router-link>
        <a href="/rss.xml" class="text-muted hover:text-text">RSS</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import FollowOnX from '../shared/FollowOnX.vue'
import { AUTHOR, X_HANDLE, X_URL } from '../../site.config.js'

defineProps({
  links: { type: Boolean, default: true },
})
</script>
