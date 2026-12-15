<template>
  <section class="border-t border-border pt-10 mt-14" aria-labelledby="share-heading">
    <h2 id="share-heading" class="text-xl font-semibold text-text">Found this useful? Pass it on.</h2>
    <p class="text-sm text-muted mt-1">
      The fastest way to help someone else is to send them the part that helped you.
    </p>

    <!-- Share a takeaway: ready-to-post quotes from the article -->
    <div v-if="takeaways.length" class="mt-8">
      <h3 class="text-xs font-mono uppercase tracking-wider text-accent mb-3">Share a takeaway</h3>
      <ul class="space-y-3">
        <li v-for="(t, i) in takeaways" :key="i"
          class="group flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-border bg-surface p-4 hover:border-accent/40 transition-colors">
          <blockquote class="flex-1 text-text leading-relaxed">
            <span class="text-accent" aria-hidden="true">“</span>{{ t }}<span class="text-accent" aria-hidden="true">”</span>
          </blockquote>
          <a :href="quoteOnX(t)" target="_blank" rel="noopener noreferrer"
            :aria-label="`Post this takeaway on X: ${t} (opens in new tab)`"
            class="shrink-0 self-start sm:self-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-text text-bg text-xs font-medium hover:bg-white transition-colors">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path :d="X_ICON" /></svg>
            Post this
          </a>
        </li>
      </ul>
      <p class="text-xs text-muted mt-3">Tip: highlight any sentence in the article to post it as a quote.</p>
    </div>

    <!-- Share the whole article -->
    <h3 class="text-xs font-mono uppercase tracking-wider text-accent mt-10 mb-3">Share the article</h3>
    <div class="flex flex-wrap gap-2">
      <a :href="xUrl" target="_blank" rel="noopener noreferrer" aria-label="Share on X (opens in new tab)"
        class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-text text-bg text-sm font-medium hover:bg-white transition-colors">
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path :d="X_ICON" /></svg>
        Post on X
      </a>
      <a v-for="p in platforms" :key="p.name" :href="p.url" target="_blank" rel="noopener noreferrer"
        :aria-label="`Share on ${p.name} (opens in new tab)`" :class="btn">
        <svg aria-hidden="true" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" v-html="p.icon" />
        <span>{{ p.name }}</span>
      </a>
      <a :href="emailUrl" aria-label="Share by email" :class="btn">
        <svg aria-hidden="true" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
        <span>Email</span>
      </a>
      <button v-if="canNativeShare" type="button" @click="nativeShare" :class="btn">
        <svg aria-hidden="true" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" /></svg>
        <span>More…</span>
      </button>
    </div>

    <!-- Copy formats: for Slack, notes apps, newsletters -->
    <h3 class="text-xs font-mono uppercase tracking-wider text-accent mt-8 mb-3">Copy</h3>
    <div class="flex flex-wrap gap-2">
      <button v-for="c in copyFormats" :key="c.id" type="button" @click="copy(c)" :class="btn">
        <svg aria-hidden="true" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path v-if="copiedId !== c.id" stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <span>{{ copiedId === c.id ? 'Copied!' : c.label }}</span>
      </button>
    </div>
    <p class="sr-only" role="status">{{ copiedId ? 'Copied to clipboard' : '' }}</p>
  </section>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { X_HANDLE } from '../../site.config.js'

const props = defineProps({
  title: { type: String, required: true },
  url: { type: String, required: true },
  description: { type: String, default: '' },
  takeaways: { type: Array, default: () => [] },
})

const X_ICON =
  'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'

const btn =
  'inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-border text-sm text-muted hover:text-text hover:border-accent/50 transition-colors'

const enc = encodeURIComponent
const copiedId = ref(null)
const canNativeShare = ref(false)
onMounted(() => (canNativeShare.value = typeof navigator !== 'undefined' && !!navigator.share))

// X counts every link as 23 chars; keep quote + attribution + link under 280.
function clip(text, max) {
  return text.length <= max ? text : text.slice(0, max - 1).trimEnd() + '…'
}
function quoteOnX(text) {
  const body = `“${clip(text, 200)}”\n\nfrom “${clip(props.title, 40)}” by @${X_HANDLE}`
  return `https://x.com/intent/tweet?text=${enc(body)}&url=${enc(props.url)}`
}

const xUrl = computed(() => `https://x.com/intent/tweet?text=${enc(props.title)}&url=${enc(props.url)}&via=${X_HANDLE}`)

const shareText = computed(() => `${props.title} by @${X_HANDLE}`)
const platforms = computed(() => [
  {
    name: 'LinkedIn',
    url: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(props.url)}`,
    icon: '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
  },
  {
    name: 'Threads',
    url: `https://www.threads.net/intent/post?text=${enc(shareText.value + ' ' + props.url)}`,
    icon: '<path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/>',
  },
  {
    name: 'Bluesky',
    url: `https://bsky.app/intent/compose?text=${enc(shareText.value + ' ' + props.url)}`,
    icon: '<path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>',
  },
  {
    name: 'Reddit',
    url: `https://www.reddit.com/submit?url=${enc(props.url)}&title=${enc(props.title)}`,
    icon: '<path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>',
  },
])

const emailUrl = computed(() => {
  const body = [props.title, props.description, '', props.url].filter((l) => l !== undefined).join('\n')
  return `mailto:?subject=${enc(props.title)}&body=${enc(body)}`
})

const copyFormats = computed(() => [
  { id: 'link', label: 'Link', text: props.url },
  { id: 'summary', label: 'Title + summary', text: [props.title, props.description, props.url].filter(Boolean).join('\n') },
  { id: 'md', label: 'Markdown', text: `[${props.title}](${props.url})` },
])

async function copy(c) {
  try {
    await navigator.clipboard.writeText(c.text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = c.text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
  copiedId.value = c.id
  setTimeout(() => (copiedId.value = null), 2000)
}

async function nativeShare() {
  try {
    await navigator.share({ title: props.title, text: props.description, url: props.url })
  } catch {
    /* dismissed */
  }
}
</script>
