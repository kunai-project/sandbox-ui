<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCloudArrowUp, faMagnifyingGlassChart, faMicrochip } from '@fortawesome/free-solid-svg-icons'

const steps = [
  { icon: faCloudArrowUp, title: 'Submit', text: 'Drop a Linux binary or script and pick a sandbox.' },
  { icon: faMicrochip, title: 'Detonate', text: 'It runs in an isolated VM, traced by Kunai.' },
  { icon: faMagnifyingGlassChart, title: 'Investigate', text: 'Read the events, the process graph and the PCAP.' },
]
</script>

<template>
  <section class="border-t border-border py-28">
    <p class="kicker text-center">How it works</p>
    <div class="relative mx-auto mt-16 grid max-w-5xl gap-16 px-4 text-center md:grid-cols-3">
      <!-- line linking the three steps -->
      <div class="steps-line hidden md:block" aria-hidden="true"></div>

      <div v-for="(step, index) in steps" :key="step.title" class="relative flex flex-col items-center">
        <div class="step-tile">
          <FontAwesomeIcon :icon="step.icon" class="text-3xl text-white" />
          <span class="step-number">{{ index + 1 }}</span>
        </div>
        <h3 class="mt-8 text-xl font-black">{{ step.title }}</h3>
        <p class="mt-3 max-w-xs leading-relaxed text-muted">{{ step.text }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kicker {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-kblue-50);
}
.steps-line {
  position: absolute;
  top: 2.5rem;
  left: 16.6%;
  right: 16.6%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-kblue-300), transparent);
  opacity: 0.5;
}
.step-tile {
  position: relative;
  display: flex;
  height: 5rem;
  width: 5rem;
  align-items: center;
  justify-content: center;
  border-radius: 1.5rem;
  background: linear-gradient(145deg, var(--color-kblue-200), var(--color-kblue-500));
  box-shadow:
    0 18px 40px -12px oklch(72.562% 0.16139 238.43 / 0.55),
    inset 0 1px 0 oklch(100% 0 0 / 0.25);
  transition: transform 0.2s;
}
.step-tile:hover {
  transform: translateY(-4px) rotate(-3deg);
}
.step-number {
  position: absolute;
  top: -0.5rem;
  right: -0.5rem;
  display: flex;
  height: 1.75rem;
  width: 1.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: var(--color-background-hard);
  border: 2px solid var(--color-kblue-200);
  font-size: 0.75rem;
  font-weight: 900;
  color: var(--color-kblue-50);
}
</style>
