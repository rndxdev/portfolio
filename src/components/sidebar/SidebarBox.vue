<template>
  <section class="rounded-lg border border-border/60 bg-surface overflow-hidden" :aria-labelledby="id">
    <header class="px-4 py-3 border-b border-border/60 flex items-center justify-between">
      <h2 :id="id" class="text-base font-bold text-text">{{ title }}</h2>
      <slot name="action" />
    </header>
    <slot />
  </section>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
})
const id = `box-${props.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
</script>
