<template>
  <section aria-labelledby="how-i-work" class="breakout">
    <h2 id="how-i-work" class="text-2xl md:text-3xl font-bold tracking-tight text-text">How I work</h2>
    <p class="mt-2 text-muted max-w-2xl">
      Four steps from "this is eating my week" to "this runs itself". No jargon, no black boxes.
    </p>

    <!-- 1. Process pipeline -->
    <ol class="relative mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <!-- Flow line behind the cards (desktop) -->
      <svg class="hidden lg:block absolute left-0 right-0 top-9 h-2 w-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden="true">
        <line x1="6" y1="1" x2="94" y2="1" class="flow-line" stroke="url(#pipe)" stroke-width="2" vector-effect="non-scaling-stroke" />
        <defs>
          <linearGradient id="pipe" x1="0" x2="1">
            <stop offset="0" stop-color="var(--color-accent)" />
            <stop offset="0.5" stop-color="var(--color-cyan)" />
            <stop offset="1" stop-color="var(--color-emerald)" />
          </linearGradient>
        </defs>
      </svg>

      <li v-for="(step, i) in steps" :key="step.title"
        class="relative rounded-xl border border-border/60 bg-surface p-5 hover:border-border transition-colors">
        <div class="flex items-center justify-between">
          <span class="relative w-12 h-12 rounded-xl flex items-center justify-center ring-4 ring-bg" :class="step.tile">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" :d="step.icon" />
            </svg>
          </span>
          <span class="font-mono text-xs text-muted">0{{ i + 1 }}</span>
        </div>
        <h3 class="mt-4 font-semibold text-text">{{ step.title }}</h3>
        <p class="mt-1 text-sm text-muted leading-relaxed">{{ step.body }}</p>
        <p class="mt-4 inline-flex items-center gap-1.5 text-xs font-mono px-2 py-1 rounded-md" :class="step.chip">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
          {{ step.deliverable }}
        </p>
      </li>
    </ol>

    <!-- 2. Example workflow diagram -->
    <figure class="mt-12 rounded-2xl border border-border/60 bg-surface p-5 md:p-8 overflow-hidden relative">
      <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-64 bg-accent/10 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />
      <figcaption class="relative">
        <p class="text-xs font-mono uppercase tracking-wider text-accent">Example workflow</p>
        <p class="mt-1 text-lg font-semibold text-text">A new lead, followed up in seconds instead of days</p>
      </figcaption>

      <div class="relative mt-8 grid items-center gap-3 lg:gap-0 lg:grid-cols-[1fr_3.5rem_1.15fr_4.5rem_1fr]">
        <!-- Trigger -->
        <div class="node">
          <p class="node-kicker">Trigger</p>
          <p class="node-title">New lead comes in</p>
          <p class="node-body">Someone fills out your contact form or emails you for a quote.</p>
          <div class="node-logos"><BrandIcon v-for="ic in trigger" :key="ic.title" :icon="ic" label /></div>
        </div>

        <!-- Connector -->
        <div class="flex justify-center" aria-hidden="true">
          <svg class="w-6 h-8 lg:w-full lg:h-6 rotate-90 lg:rotate-0" viewBox="0 0 56 24" preserveAspectRatio="none">
            <line x1="2" y1="12" x2="48" y2="12" class="flow-line" stroke="var(--color-accent)" stroke-width="2" vector-effect="non-scaling-stroke" />
            <path d="M46 6l8 6-8 6" fill="none" stroke="var(--color-accent)" stroke-width="2" vector-effect="non-scaling-stroke" />
          </svg>
        </div>

        <!-- AI hub -->
        <div class="node relative border-accent/50 shadow-[0_0_40px_rgba(147,157,250,0.18)]">
          <span class="absolute -top-2.5 left-4 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent text-bg">AI step</span>
          <p class="node-kicker mt-1">Qualify &amp; draft</p>
          <p class="node-title">AI reads it, scores it, writes the reply</p>
          <p class="node-body">Spots hot leads, pulls out the details, and drafts a personal response in your voice.</p>
          <div class="node-logos"><BrandIcon v-for="ic in ai" :key="ic.title" :icon="ic" label /></div>
        </div>

        <!-- Fan-out connector -->
        <div class="hidden lg:block self-stretch" aria-hidden="true">
          <svg class="w-full h-full" viewBox="0 0 72 300" preserveAspectRatio="none">
            <path v-for="y in [50, 150, 250]" :key="y" :d="`M2 150 C 36 150, 36 ${y}, 70 ${y}`" fill="none"
              class="flow-line" stroke="var(--color-emerald)" stroke-width="2" vector-effect="non-scaling-stroke" />
          </svg>
        </div>
        <div class="flex justify-center lg:hidden" aria-hidden="true">
          <svg class="w-6 h-8 rotate-90" viewBox="0 0 56 24" preserveAspectRatio="none">
            <line x1="2" y1="12" x2="48" y2="12" class="flow-line" stroke="var(--color-emerald)" stroke-width="2" vector-effect="non-scaling-stroke" />
            <path d="M46 6l8 6-8 6" fill="none" stroke="var(--color-emerald)" stroke-width="2" vector-effect="non-scaling-stroke" />
          </svg>
        </div>

        <!-- Outcomes -->
        <ul class="grid gap-3">
          <li v-for="o in outcomes" :key="o.title" class="node !py-3">
            <div class="flex items-center justify-between gap-3">
              <p class="node-title !mt-0">{{ o.title }}</p>
              <div class="flex gap-1.5 shrink-0"><BrandIcon v-for="ic in o.logos" :key="ic.title" :icon="ic" label size-class="w-4 h-4" /></div>
            </div>
            <p class="node-body">{{ o.body }}</p>
          </li>
        </ul>
      </div>

      <!-- Before / after -->
      <div class="relative mt-8 grid sm:grid-cols-3 gap-3">
        <div v-for="r in results" :key="r.label" class="rounded-xl border border-border/60 bg-bg/60 px-4 py-3">
          <p class="text-xs text-muted">{{ r.label }}</p>
          <p class="mt-1 text-sm">
            <span class="text-muted line-through decoration-rose/60">{{ r.before }}</span>
            <span class="mx-1.5 text-muted" aria-hidden="true">&rarr;</span>
            <span class="font-semibold text-emerald">{{ r.after }}</span>
          </p>
        </div>
      </div>
      <p class="relative mt-4 text-xs text-muted">Illustrative example. Every business is different, so every workflow is built around yours.</p>
    </figure>

    <!-- 3. Logo wall -->
    <div class="mt-12">
      <h3 class="text-lg font-semibold text-text">Works with the tools you already use</h3>
      <p class="text-sm text-muted mt-1">No need to switch apps. I connect the ones you have.</p>
      <div class="mt-6 grid gap-6 md:grid-cols-[auto_1fr] md:gap-x-8 md:gap-y-5 items-center">
        <template v-for="g in logoGroups" :key="g.name">
          <p class="text-xs font-mono uppercase tracking-wider text-muted">{{ g.name }}</p>
          <ul class="flex flex-wrap gap-2 -mt-4 md:mt-0">
            <li v-for="ic in g.icons" :key="ic.title"
              class="group inline-flex items-center gap-2 rounded-lg border border-border/60 bg-surface px-3 py-2 hover:border-border transition-colors">
              <BrandIcon :icon="ic" size-class="w-4 h-4 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition" />
              <span class="text-sm text-muted group-hover:text-text transition-colors">{{ ic.title }}</span>
            </li>
          </ul>
        </template>
      </div>
    </div>

    <router-link to="/contact"
      class="mt-10 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent text-bg text-sm font-medium hover:bg-accent-hover transition-colors">
      Have a process that eats your week? Let's map it out
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </router-link>
  </section>
</template>

<script setup>
import {
  siClaude, siGooglegemini, siZapier, siMake, siN8n, siGmail, siGooglesheets, siGooglecalendar,
  siHubspot, siNotion, siAirtable, siStripe, siShopify, siQuickbooks, siCalendly, siMailchimp,
  siWhatsapp, siGoogleforms,
} from 'simple-icons'
import BrandIcon from '../shared/BrandIcon.vue'

// Heroicons outline paths
const steps = [
  {
    title: 'Discover',
    body: 'Find where time, money or attention is leaking. The right questions matter more than the tech.',
    deliverable: 'Problem map',
    icon: 'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z',
    tile: 'bg-accent/15 text-accent',
    chip: 'bg-accent/10 text-accent',
  },
  {
    title: 'Design',
    body: 'Plan the simplest fix that fits how you already work. No ripping out tools you like.',
    deliverable: 'Solution plan',
    icon: 'M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42',
    tile: 'bg-cyan/15 text-cyan',
    chip: 'bg-cyan/10 text-cyan',
  },
  {
    title: 'Automate',
    body: 'Let AI and automation take the busywork: data entry, follow-ups, reports, support, scheduling.',
    deliverable: 'Working automation',
    icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
    tile: 'bg-amber/15 text-amber',
    chip: 'bg-amber/10 text-amber',
  },
  {
    title: 'Measure',
    body: 'Prove it works with numbers you care about: hours saved, faster replies, fewer mistakes.',
    deliverable: 'Results you can see',
    icon: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z',
    tile: 'bg-emerald/15 text-emerald',
    chip: 'bg-emerald/10 text-emerald',
  },
]

const trigger = [siGoogleforms, siGmail]
const ai = [siClaude, siGooglegemini]
const outcomes = [
  { title: 'Lead saved to your CRM', body: 'Contact, details and score, no copy-paste.', logos: [siHubspot, siGooglesheets] },
  { title: 'Call booked automatically', body: 'Hot leads get your booking link right away.', logos: [siCalendly, siGooglecalendar] },
  { title: 'Personal reply sent', body: 'Drafted by AI, approved by you, or sent on autopilot.', logos: [siGmail] },
]

const results = [
  { label: 'Time to first reply', before: '1 to 2 days', after: 'under a minute' },
  { label: 'Manual data entry', before: 'every lead', after: 'none' },
  { label: 'Leads that slip through', before: 'some', after: 'zero' },
]

const logoGroups = [
  { name: 'AI', icons: [siClaude, siGooglegemini] },
  { name: 'Automation', icons: [siZapier, siMake, siN8n] },
  {
    name: 'Business apps',
    icons: [siGmail, siGooglesheets, siGooglecalendar, siHubspot, siNotion, siAirtable, siStripe, siShopify, siQuickbooks, siCalendly, siMailchimp, siWhatsapp],
  },
]
</script>

<style scoped>
.breakout {
  /* Let the diagrams use more width than the About page's text column. */
  width: min(64rem, calc(100vw - 2rem));
  position: relative;
  left: 50%;
  transform: translateX(-50%);
}
.node {
  border-radius: 0.75rem;
  border: 1px solid color-mix(in srgb, var(--color-border) 70%, transparent);
  background: var(--color-bg);
  padding: 1rem 1.1rem;
}
.node-kicker {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-muted);
}
.node-title {
  margin-top: 0.25rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.35;
}
.node-body {
  margin-top: 0.25rem;
  font-size: 0.8rem;
  color: var(--color-muted);
  line-height: 1.5;
}
.node-logos {
  margin-top: 0.75rem;
  display: flex;
  gap: 0.6rem;
}
.flow-line {
  stroke-dasharray: 6 6;
  animation: flow 1.2s linear infinite;
}
@keyframes flow {
  to {
    stroke-dashoffset: -12;
  }
}
@media (prefers-reduced-motion: reduce) {
  .flow-line {
    animation: none;
  }
}
</style>
