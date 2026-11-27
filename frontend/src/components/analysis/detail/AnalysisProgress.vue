<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCheck,
  faCloudArrowUp,
  faFileLines,
  faHourglassHalf,
  faMicrochip,
} from '@fortawesome/free-solid-svg-icons'
import KunaiLoader from '@/components/common/KunaiLoader.vue'
import { AnalysisStatus } from '@/api'

const props = defineProps<{
  status: AnalysisStatus
}>()

const running = computed(() => props.status === AnalysisStatus.Running)

const steps = computed(() => [
  { icon: faCloudArrowUp, title: 'Submitted', state: 'done' },
  { icon: faHourglassHalf, title: 'Queued', state: running.value ? 'done' : 'active' },
  { icon: faMicrochip, title: 'Detonation', state: running.value ? 'active' : 'todo' },
  { icon: faFileLines, title: 'Report', state: 'todo' },
])

const headline = computed(() =>
  running.value ? 'Detonating the sample' : 'Waiting for a free sandbox',
)
const detail = computed(() =>
  running.value
    ? 'The sample runs in an isolated VM while Kunai records every process, file and network event.'
    : 'Your sample is in the queue. The analysis starts as soon as a sandbox is free.',
)
</script>

<template>
  <section class="progress-card" aria-live="polite">
    <div class="flex flex-col items-center text-center">
      <KunaiLoader :size="6" :label="''" />
      <h2 class="mt-8 text-2xl font-black">{{ headline }}</h2>
      <p class="mt-3 max-w-xl leading-relaxed text-muted">{{ detail }}</p>

    </div>

    <!-- step tracker -->
    <ol class="steps">
      <li v-for="(step, index) in steps" :key="step.title" class="step" :class="step.state">
        <span class="dot">
          <FontAwesomeIcon v-if="step.state === 'done'" :icon="faCheck" />
          <FontAwesomeIcon v-else :icon="step.icon" />
        </span>
        <span class="label">{{ step.title }}</span>
        <span v-if="index < steps.length - 1" class="bar" aria-hidden="true"></span>
      </li>
    </ol>

    <p class="mt-10 text-center text-xs text-muted">
      This page refreshes by itself, you can leave it open.
    </p>
  </section>
</template>

<style scoped>
.progress-card {
  padding: 3.5rem 2.5rem 2.5rem;
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  background: var(--surface-card);
}
.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 3rem;
}
.step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}
.dot {
  z-index: 1;
  display: flex;
  height: 2.75rem;
  width: 2.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid var(--color-border-hover);
  background: var(--surface-sunken);
  color: var(--color-muted);
}
.label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-muted);
}
/* connector to the next step */
.bar {
  position: absolute;
  top: 1.375rem;
  left: calc(50% + 1.6rem);
  right: calc(-50% + 1.6rem);
  height: 2px;
  background: var(--color-border-hover);
}
.step.done .dot {
  border-color: var(--color-kblue-200);
  background: var(--color-kblue-200);
  color: var(--color-kblue-700);
}
.step.done .bar {
  background: var(--color-kblue-200);
}
.step.done .label,
.step.active .label {
  color: var(--color-heading);
}
.step.active .dot {
  border-color: var(--color-kblue-200);
  color: var(--color-kblue-50);
  animation: pulse 1.6s ease-in-out infinite;
}
@keyframes pulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 oklch(72.562% 0.16139 238.43 / 0.45);
  }
  50% {
    box-shadow: 0 0 0 8px oklch(72.562% 0.16139 238.43 / 0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .step.active .dot {
    animation: none;
  }
}
</style>
