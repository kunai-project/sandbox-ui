<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCircleCheck,
  faCircleXmark,
  faClock,
  faSpinner,
} from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { AnalysisStatus } from '@/api'

const props = defineProps<{ status: AnalysisStatus | string }>()

const styles: Record<string, { icon: IconDefinition; class: string; spin?: boolean }> = {
  [AnalysisStatus.Terminated]: { icon: faCircleCheck, class: 'status-ok' },
  [AnalysisStatus.Running]: { icon: faSpinner, class: 'status-running', spin: true },
  [AnalysisStatus.Queued]: { icon: faClock, class: 'status-waiting' },
  [AnalysisStatus.Unqueued]: { icon: faClock, class: 'status-waiting' },
  [AnalysisStatus.Failed]: { icon: faCircleXmark, class: 'status-failed' },
}

const style = computed(() => styles[props.status] ?? styles[AnalysisStatus.Queued])
</script>

<template>
  <span class="status" :class="style.class">
    <FontAwesomeIcon :icon="style.icon" :spin="style.spin" />
    {{ status }}
  </span>
</template>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: capitalize;
  white-space: nowrap;
}
.status-ok {
  color: var(--status-ok-fg);
  background: var(--status-ok-bg);
}
.status-running {
  color: var(--color-kblue-50);
  background: oklch(72.562% 0.16139 238.43 / 0.15);
}
.status-waiting {
  color: var(--status-waiting-fg);
  background: var(--status-waiting-bg);
}
.status-failed {
  color: var(--status-failed-fg);
  background: var(--status-failed-bg);
}
</style>
