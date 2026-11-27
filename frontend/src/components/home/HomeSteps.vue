<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowRight,
  faCloudArrowUp,
  faMagnifyingGlassChart,
  faMicrochip,
  faRoute,
} from '@fortawesome/free-solid-svg-icons'
import SectionHeading from '@/components/layout/SectionHeading.vue'

const steps = [
  { icon: faCloudArrowUp, title: 'Submit', text: 'Drop a Linux binary or script and pick a sandbox.' },
  { icon: faMicrochip, title: 'Detonate', text: 'It runs in an isolated VM, traced by Kunai.' },
  {
    icon: faMagnifyingGlassChart,
    title: 'Investigate',
    text: 'Read the events, the process graph and the PCAP.',
  },
]
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 pb-20">
    <SectionHeading :icon="faRoute" title="How it works" />

    <ol class="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
      <template v-for="(step, index) in steps" :key="step.title">
        <li class="step">
          <div class="flex items-center justify-between">
            <span class="step-icon">
              <FontAwesomeIcon :icon="step.icon" />
            </span>
            <span class="font-mono text-xs text-muted">0{{ index + 1 }}</span>
          </div>
          <h3 class="mt-5 text-lg font-black">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">{{ step.text }}</p>
        </li>

        <li v-if="index < steps.length - 1" class="arrow" aria-hidden="true">
          <FontAwesomeIcon :icon="faArrowRight" class="md:rotate-0 rotate-90" />
        </li>
      </template>
    </ol>
  </section>
</template>

<style scoped>
/* same surface as the analysis table */
.step {
  flex: 1;
  align-self: stretch;
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: oklch(32.173% 0.06847 235.23 / 0.35);
  transition: border-color 0.15s;
}
.step:hover {
  border-color: var(--color-border-hover);
}
.step-icon {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid oklch(72.562% 0.16139 238.43 / 0.4);
  background: oklch(72.562% 0.16139 238.43 / 0.08);
  color: var(--color-kblue-50);
}
.arrow {
  display: flex;
  height: 2.25rem;
  width: 2.25rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  align-self: center;
  border-radius: 9999px;
  border: 1px solid var(--color-border-hover);
  background: var(--color-background-hard);
  color: var(--color-kblue-50);
  font-size: 0.8rem;
}
</style>
