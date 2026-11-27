<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { config } from '@/config'
</script>

<template>
  <footer class="border-t border-border py-12 text-center text-sm text-muted">
    Powered by <a :href="config.kunaiLink">Kunai</a>
    <span class="mx-3">·</span>
    <a :href="config.sandboxUILink" class="inline-flex items-center gap-2">
      <FontAwesomeIcon :icon="faGithub" /> Source
    </a>
  </footer>
</template>
