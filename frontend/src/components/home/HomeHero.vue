<script setup lang="ts">
import { config } from '@/config'
import IconKunai from '@/components/icons/IconKunai.vue'
import SampleUploadForm from '@/components/upload/SampleUploadForm.vue'
</script>

<template>
  <section>
    <!-- same full-width band as PageHeader -->
    <div class="hero-band">
      <div class="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center">
        <IconKunai class="h-24" />
        <h1 class="mt-10 text-5xl leading-[1.1] font-black sm:text-6xl">
          Run it. <span class="text-kblue-50">Trace it.</span>
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Detonate a sample in an isolated VM and get its full
          <a :href="config.kunaiLink">Kunai</a> trace.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-4xl px-4 pt-16 pb-32">
      <SampleUploadForm />
    </div>
  </section>
</template>

<style scoped>
.hero-band {
  position: relative;
  left: 50%;
  width: 100vw;
  margin-left: -50vw;
  background: oklch(16.559% 0.03187 226.68 / 0.45);
  border-bottom: 1px solid var(--color-border);
}
</style>
