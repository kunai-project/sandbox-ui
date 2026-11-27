<script lang="ts" setup>
import { ROUTE_NAMES } from '@/router'
import { lastAnalysisByHash } from '@/utils'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SandboxListbox from './SandboxListbox.vue'
import { ArrowUpTrayIcon } from '@heroicons/vue/24/outline'
import { api, apiRequest, fetchAPI, type Analysis } from '@/api'

const sandboxListBox = ref<InstanceType<typeof SandboxListbox> | null>(null)

const lastAnalysis = ref<Analysis | null>(null)
const file = ref<File | null>(null)
const previewUrl = ref<string | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const router = useRouter()

async function sha512(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer()
  // Compute the SHA-512 hash
  const hashBuffer = await crypto.subtle.digest('SHA-512', arrayBuffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    file.value = target.files[0]
    // file.value cannot be null here
    lastAnalysis.value = await lastAnalysisByHash(await sha512(file.value))
  }
}

function goToLastAnalysis() {
  if (lastAnalysis.value) {
    router.push({ name: ROUTE_NAMES.ANALYSIS, params: { uuid: lastAnalysis.value.uuid } })
  }
}

async function postAnalysis() {
  if (!file.value) return

  const formData = new FormData()
  formData.append('file', file.value)

  if (sandboxListBox.value) {
    if (sandboxListBox.value.selectedSandbox) {
      formData.append('sandbox', sandboxListBox.value.selectedSandbox.name)
    }
  }

  const uuid = await fetchAPI<string>(
    apiRequest(api.endpoints.analyze, undefined, undefined, formData),
  )

  if (uuid) {
    router.push({ name: ROUTE_NAMES.ANALYSIS, params: { uuid: uuid } })
    resetForm()
  }
}

function resetForm() {
  file.value = null
  previewUrl.value = null
  if (fileInput.value) fileInput.value.value = ''
}
</script>

<template>
  <div class="card w-full p-6 text-left">
    <form @submit.prevent="postAnalysis" class="flex flex-col gap-4">
      <label
        class="group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border px-6 py-10 text-center transition hover:border-kblue-200 hover:bg-kblue-200/5"
        :class="{ 'border-kblue-200 bg-kblue-200/5': file }"
      >
        <ArrowUpTrayIcon class="h-8 text-muted transition group-hover:text-kblue-100" />
        <span v-if="!file" class="text-sm text-text">
          <span class="font-semibold text-kblue-100">Choose a file</span> to analyze
        </span>
        <span v-else class="max-w-full truncate font-mono text-sm text-heading">{{
          file.name
        }}</span>
        <span class="text-xs text-muted">Linux ELF binaries and scripts</span>
        <input type="file" @change="handleFileChange" ref="fileInput" class="sr-only" />
      </label>

      <div v-if="file">
        <p class="mb-1.5 text-xs font-medium tracking-wide text-muted uppercase">Sandbox</p>
        <SandboxListbox ref="sandboxListBox" class="w-full" />
      </div>

      <button
        v-if="file && lastAnalysis == null"
        :disabled="!file"
        class="btn-primary w-full rounded-xl py-3"
      >
        Analyze
      </button>
    </form>

    <div v-if="lastAnalysis" class="mt-4">
      <p class="mb-3 text-sm text-muted">This sample has already been analyzed.</p>
      <div class="flex gap-3">
        <button @click="goToLastAnalysis" class="btn-primary flex-1 rounded-xl py-3">
          View last analysis
        </button>
        <button class="btn-secondary flex-1 rounded-xl py-3">Re-analyze</button>
      </div>
    </div>
  </div>
</template>
