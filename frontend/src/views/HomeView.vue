<script setup lang="ts">
import FileUpload from '@/components/AnalyzeForm.vue'
import PageView from './PageView.vue'
import { config } from '@/config'
import IconKunai from '@/components/icons/IconKunai.vue'
</script>

<template>
  <PageView>
    <template v-slot:content>
      <section class="flex flex-col items-center pt-20 pb-16 text-center">
        <div class="relative mb-8 h-28">
          <div class="absolute inset-0 -z-10 rounded-full bg-kblue-200/20 blur-3xl"></div>
          <IconKunai class="h-full" />
        </div>

        <span
          class="mb-4 rounded-full border border-border bg-background-soft px-3 py-1 text-xs font-medium tracking-wide text-muted uppercase"
        >
          Linux malware sandbox
        </span>

        <h1 class="max-w-2xl text-4xl font-bold sm:text-5xl">
          Detonate a sample.<br />
          <span class="text-kblue-100">Get its Kunai trace.</span>
        </h1>

        <p class="mt-5 max-w-xl text-lg text-muted">
          Run Linux malware in an isolated sandbox, monitored with
          <a :href="config.kunaiLink">Kunai</a>, and get detection-ready event traces and
          network captures.
        </p>

        <div class="mt-10 w-full max-w-lg">
          <FileUpload />
        </div>
      </section>
    </template>
  </PageView>
</template>
