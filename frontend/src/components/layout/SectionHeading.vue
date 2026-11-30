<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

defineProps<{
  icon: IconDefinition
  title: string
}>()
</script>

<template>
  <div class="mb-8 flex items-center gap-4">
    <FontAwesomeIcon :icon="icon" class="text-lg text-kblue-50" />
    <h2 class="text-xl font-black tracking-tight">{{ title }}</h2>
    <!-- thin rule running to the actions -->
    <span class="rule" aria-hidden="true"></span>
    <slot name="actions" />
  </div>
</template>

<style scoped>
.rule {
  height: 1px;
  flex: 1;
  background: linear-gradient(90deg, var(--color-border-hover), var(--color-border) 60%, transparent);
}
</style>
