<template>
  <div class="max-w-3xl mx-auto px-6 py-16 md:py-24">
    <!-- Cover: night sky, because that's when I build -->
    <div class="rounded-2xl overflow-hidden border border-border/60 animate-fade-up">
      <img :src="AUTHOR.cover"
        alt="Illustration of a moonlit night sky over a snow-capped mountain and misty pine forest"
        width="600" height="200" class="block w-full aspect-[3/1] object-cover bg-border" />
    </div>

    <!-- Profile header -->
    <div class="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-12 sm:pl-6 animate-fade-up">
      <a :href="githubUrl" target="_blank" rel="noopener noreferrer"
        :aria-label="`${githubUsername} on GitHub (opens in new tab)`" class="shrink-0 group relative -mt-14">
        <div class="relative">
          <!-- Animated gradient ring -->
          <div
            class="absolute -inset-1 rounded-full bg-gradient-to-r from-accent via-cyan to-emerald opacity-60 blur-sm group-hover:opacity-100 transition-opacity duration-500"
            style="animation: gradient-shift 4s ease infinite; background-size: 200% 200%;" aria-hidden="true" />
          <img :src="avatarUrl" alt="Ryan (rndx)" width="112" height="112" class="relative w-28 h-28 rounded-full border-4 border-bg" />
        </div>
      </a>
      <div class="text-center sm:text-left sm:pt-3">
        <h1 class="text-3xl md:text-4xl font-bold tracking-tight">
          <span class="gradient-text">Ryan</span>
        </h1>
        <p class="text-muted mt-1">Problem Solver · AI &amp; Modern Tech</p>
        <div class="flex items-center justify-center sm:justify-start gap-4 mt-3 text-sm text-muted">
          <span class="flex items-center gap-1.5">
            <svg class="w-4 h-4 text-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Michigan
          </span>
          <span class="flex items-center gap-1.5">
            <svg class="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.75 15.5A9.72 9.72 0 0 1 18 16.25 9.75 9.75 0 0 1 8.25 6.5c0-1.33.27-2.6.75-3.75A9.75 9.75 0 1 0 21.75 15.5Z" />
            </svg>
            Night owl
          </span>
          <a :href="githubUrl" target="_blank" rel="noopener noreferrer"
            :aria-label="`${githubUsername} on GitHub (opens in new tab)`"
            class="flex items-center gap-1.5 hover:text-accent transition-colors duration-300">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            {{ githubUsername }}
          </a>
        </div>
      </div>
    </div>

    <div class="space-y-6 text-muted leading-relaxed">
      <p class="animate-fade-up animate-delay-1">
        I’m Ryan, a problem solver. I use AI and modern technology to build practical solutions for businesses and
        individuals alike, whether that's automating a tedious workflow, building a custom tool, or figuring out which
        tech is actually worth your money. I also write articles and opinion pieces on all things tech.
      </p>

      <p class="animate-fade-up animate-delay-2">
        AI is changing what one person, or one small team, can get done. I'm all in on using AI and automation to help
        businesses and individuals cut the busywork, move faster, and spend their time where it actually counts.
      </p>

      <p class="animate-fade-up animate-delay-3">
        I'm also a night owl. Most of what I build happens at night, after the day winds down and it's quiet enough to
        focus. If you see a new project or article land late, that's why.
      </p>


      <GitHubActivity :username="githubUsername" class="animate-fade-up animate-delay-5" />

      <HowIWork class="pt-8" />
    </div>
  </div>
</template>

<script setup>
import GitHubActivity from '../components/github/GitHubActivity.vue'
import HowIWork from '../components/about/HowIWork.vue'
import { useSeo } from '../composables/useSeo.js'
import { profilePageNode } from '../lib/schema.js'
import { AUTHOR } from '../site.config.js'

useSeo({
  title: 'About Ryan, Problem Solver',
  description:
    'Ryan (rndx) is a Michigan problem solver who uses AI and modern tech to build solutions for businesses and individuals. Get to know his work and story.',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ],
  type: 'profile',
  keywords: ['AI consultant', 'automation expert', 'problem solver Michigan'],
  schema: [profilePageNode()],
})

const githubUsername = 'rndxdev'
const githubUrl = `https://github.com/${githubUsername}`
const avatarUrl = AUTHOR.avatar
</script>
