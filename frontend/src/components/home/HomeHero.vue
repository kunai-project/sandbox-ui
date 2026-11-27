<script setup lang="ts">
import { config } from '@/config'
import IconKunai from '@/components/icons/IconKunai.vue'
import SampleUploadForm from '@/components/upload/SampleUploadForm.vue'
</script>

<template>
  <section class="mx-auto flex max-w-4xl flex-col items-center px-4 pt-24 pb-32 text-center">
    <IconKunai class="h-24" />

    <p class="kicker mt-10">Linux malware sandbox</p>
    <h1 class="mt-5 text-5xl leading-[1.1] font-black sm:text-6xl">
      Run it. <span class="text-kblue-50">Trace it.</span>
    </h1>
    <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
      Detonate a sample in an isolated VM and get its full
      <a :href="config.kunaiLink">Kunai</a> trace.
    </p>

    <div class="relative mt-16 w-full">
      <div class="halo" aria-hidden="true"></div>
      <SampleUploadForm />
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
.halo {
  position: absolute;
  inset: -3rem -2rem;
  z-index: -1;
  border-radius: 9999px;
  background: radial-gradient(closest-side, oklch(72.562% 0.16139 238.43 / 0.18), transparent);
  filter: blur(20px);
}
</style>
