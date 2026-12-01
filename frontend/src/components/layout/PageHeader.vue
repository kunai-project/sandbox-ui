<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

defineProps<{
  icon: IconDefinition
  title: string
  description?: string
}>()
</script>

<template>
  <!-- full-width band, escaping the centered page container -->
  <header class="page-band">
    <div class="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:gap-10 sm:px-8 sm:py-16 md:flex-row md:items-center">
      <div class="icon-ring">
        <FontAwesomeIcon :icon="icon" class="text-2xl text-kblue-50" />
      </div>

      <div class="min-w-0 flex-1">
        <h1 class="text-3xl leading-tight sm:text-4xl font-black break-words [overflow-wrap:anywhere] md:text-5xl">{{ title }}</h1>
        <p v-if="description" class="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
          {{ description }}
        </p>
        <div v-if="$slots.default" class="mt-4">
          <slot />
        </div>
      </div>

      <div v-if="$slots.actions" class="flex shrink-0 flex-wrap gap-3">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.page-band {
  position: relative;
  left: 50%;
  width: 100vw;
  margin-left: -50vw;
  margin-bottom: 4rem;
  overflow: hidden;
  background: var(--surface-band);
  border-bottom: 1px solid var(--color-border);
}
.icon-ring {
  position: relative;
  display: flex;
  height: 4.5rem;
  width: 4.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid oklch(72.562% 0.16139 238.43 / 0.4);
  background: oklch(72.562% 0.16139 238.43 / 0.08);
}
</style>
