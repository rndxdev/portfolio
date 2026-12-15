<template>
  <SidebarBox title="What I do">
    <ul class="divide-y divide-border/60">
      <li v-for="item in items" :key="item.title" class="px-4 py-3">
        <p class="text-sm font-medium text-text">
          <span :class="item.color" class="font-mono mr-1.5" aria-hidden="true">{{ item.glyph }}</span>{{ item.title }}
        </p>
        <p class="text-xs text-muted mt-1 leading-relaxed">{{ item.body }}</p>
      </li>
    </ul>
    <div class="px-4 py-3 border-t border-border/60">
      <router-link to="/contact" class="text-sm text-accent hover:text-text transition-colors">Have a problem to solve? Let's talk &rarr;</router-link>
    </div>
  </SidebarBox>
</template>

<script setup>
import SidebarBox from './SidebarBox.vue'

const items = [
  { glyph: 'AI', title: 'AI solutions & automation', body: 'Hand off the repetitive work and get hours back every week.', color: 'text-accent' },
  { glyph: '{}', title: 'Custom tech solutions', body: 'Tools, sites and apps built around your problem, not the trend.', color: 'text-emerald' },
  { glyph: '!?', title: 'Tech articles & advice', body: 'What is worth your time and money, and what is hype.', color: 'text-amber' },
]
</script>
