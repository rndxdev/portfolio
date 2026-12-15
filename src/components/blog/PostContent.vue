<template>
  <article class="prose prose-invert prose-lg max-w-none prose-headings:font-semibold prose-a:text-accent prose-a:underline prose-a:decoration-accent/30 hover:prose-a:decoration-accent prose-code:font-mono prose-code:before:content-none prose-code:after:content-none prose-code:font-normal prose-code:text-[0.9em] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:bg-text/10 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none prose-blockquote:border-l-accent prose-blockquote:text-text/90 prose-pre:bg-surface prose-pre:border prose-pre:border-border" v-html="html" />
</template>

<script setup>
defineProps({
  html: { type: String, required: true },
})
</script>
