<script setup lang="ts">
import { config } from '@/config'
import IconKunai from '@/components/icons/IconKunai.vue'
import SampleUploadForm from '@/components/upload/SampleUploadForm.vue'

// each letter fades in after the logo stroke is drawn (IconKunai: 0.2s + 1.6s)
const brand = 'Kunai Sandbox'.split('')
</script>

<template>
  <section>
    <!-- same full-width band as PageHeader -->
    <div class="hero-band">
      <div class="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center">
        <IconKunai class="h-24" animated />
        <p class="brand mt-5" aria-label="Kunai Sandbox">
          <span
            v-for="(letter, index) in brand"
            :key="index"
            class="brand-letter"
            :style="{ animationDelay: `${1.5 + index * 0.05}s` }"
            aria-hidden="true"
            >{{ letter === ' ' ? '\u00a0' : letter }}</span
          >
        </p>
        <h1 class="mt-8 text-5xl leading-[1.1] font-black sm:text-6xl">
          Run it. <span class="text-kblue-50">Trace it.</span>
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Detonate a sample in an isolated VM and get its full
          <a :href="config.kunaiLink">Kunai</a> trace.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-4xl px-4 pt-16 pb-20">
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
.brand {
  font-family: var(--font-mono);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--color-heading);
}
.brand-letter {
  display: inline-block;
  opacity: 0;
  transform: translateY(6px);
  animation: letter-in 0.4s ease-out forwards;
}
@keyframes letter-in {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .brand-letter {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
</style>
