<script setup lang="ts">
import IconKunai from '@/components/icons/IconKunai.vue'

withDefaults(defineProps<{ rows?: number }>(), { rows: 10 })
</script>

<template>
  <div class="skeleton-wrap" role="status" aria-live="polite">
    <div class="loader">
      <IconKunai class="h-14" loading />
      <p class="mt-3 font-mono text-xs tracking-widest text-muted uppercase">Loading analyses…</p>
    </div>

    <div class="header-row">
      <span class="bone h-3 w-16"></span>
      <span class="bone h-3 w-20"></span>
      <span class="bone ml-auto h-3 w-20"></span>
    </div>
    <div v-for="row in rows" :key="row" class="row" aria-hidden="true">
      <span class="bone pill"></span>
      <div class="flex flex-1 flex-col gap-4">
        <span class="bone h-5 w-56"></span>
        <span class="bone h-3.5 w-96 max-w-full"></span>
        <span class="bone h-3.5 w-full max-w-2xl"></span>
      </div>
      <span class="bone h-4 w-20"></span>
    </div>
  </div>
</template>

<style scoped>
/* same frame as AnalysisTable */
.skeleton-wrap {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: oklch(32.173% 0.06847 235.23 / 0.35);
}
.loader {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* near the top so it stays visible however many rows there are */
  justify-content: flex-start;
  padding-top: 9rem;
  background: radial-gradient(
    28rem 16rem at 50% 12rem,
    oklch(16.559% 0.03187 226.68 / 0.85),
    transparent
  );
}
.header-row {
  display: flex;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
  background: oklch(16.559% 0.03187 226.68 / 0.4);
}
.row {
  display: flex;
  align-items: flex-start;
  gap: 2rem;
  min-height: 8rem;
  padding: 1.75rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
}
.row:last-child {
  border-bottom: 0;
}
.bone {
  /* height comes from the h-* utility on each bone */
  display: block;
  border-radius: 0.4rem;
  background: linear-gradient(
    90deg,
    oklch(100% 0 0 / 0.05) 25%,
    oklch(100% 0 0 / 0.11) 50%,
    oklch(100% 0 0 / 0.05) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s ease-in-out infinite;
}
.pill {
  height: 1.9rem;
  width: 7rem;
  border-radius: 9999px;
}
@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bone {
    animation: none;
  }
}
</style>
