<template>
  <footer class="mt-12">
    <!-- Gradient divider -->
    <div class="h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    <div class="max-w-7xl mx-auto px-4 pt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
      <p class="text-sm text-muted">New articles and hot takes land on X first.</p>
      <FollowOnX size="sm" variant="outline" />
    </div>
    <div class="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="text-sm text-muted">
        &copy; {{ new Date().getFullYear() }} rndx.dev
      </p>
      <SocialLinks />
    </div>
  </footer>
</template>

<script setup>
import SocialLinks from '../shared/SocialLinks.vue'
import FollowOnX from '../shared/FollowOnX.vue'
</script>
