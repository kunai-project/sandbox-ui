<script setup lang="ts">
import IconKunai from '@/components/icons/IconKunai.vue'

withDefaults(
  defineProps<{
    label?: string
    /** ring diameter in rem */
    size?: number
    /** label next to the ring instead of under it */
    inline?: boolean
  }>(),
  { label: 'Loading…', size: 5, inline: false },
)
</script>

<template>
  <div class="flex items-center" :class="inline ? 'flex-row gap-4' : 'flex-col'" role="status">
    <!-- static logo, spinning ring around it -->
    <div class="loader" :style="{ width: `${size}rem`, height: `${size}rem` }">
      <span class="ring" aria-hidden="true"></span>
      <IconKunai class="logo" />
    </div>
    <p v-if="label" :class="inline ? '' : 'mt-4'" class="font-mono text-xs tracking-widest text-muted uppercase">
      {{ label }}
    </p>
  </div>
</template>

<style scoped>
.loader {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo {
  height: 52%;
}
.ring {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  border: 2px solid var(--color-border-hover);
  border-top-color: var(--color-kblue-200);
  animation: spin 0.9s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .ring {
    animation-duration: 2.5s;
  }
}
</style>
