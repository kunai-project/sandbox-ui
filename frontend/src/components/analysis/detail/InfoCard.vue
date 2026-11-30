<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

defineProps<{
  icon: IconDefinition
  title: string
}>()
</script>

<template>
  <section class="info-card">
    <h2 class="flex items-center gap-3 text-lg font-black">
      <FontAwesomeIcon :icon="icon" class="text-kblue-50" />
      {{ title }}
    </h2>
    <div class="mt-6">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.info-card {
  padding: 1.75rem;
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  background: var(--surface-card);
}
</style>
