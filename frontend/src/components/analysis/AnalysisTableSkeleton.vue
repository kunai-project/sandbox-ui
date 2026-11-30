<script setup lang="ts">
import KunaiLoader from '@/components/common/KunaiLoader.vue'

withDefaults(defineProps<{ rows?: number }>(), { rows: 10 })
</script>

<template>
  <div class="skeleton-wrap" role="status" aria-live="polite">
    <!-- loading strip on top, rows stay visible -->
    <div class="loader">
      <KunaiLoader inline :size="2.75" label="Loading analyses…" />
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
  background: var(--surface-card);
}
.loader {
  display: flex;
  justify-content: center;
  padding: 1.25rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--surface-head);
}
.header-row {
  display: flex;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--surface-head);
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
    var(--bone-base) 25%,
    var(--bone-shine) 50%,
    var(--bone-base) 75%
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
