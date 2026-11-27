<script lang="ts" setup>
import { ROUTE_NAMES } from '@/router'
import { lastAnalysisByHash } from '@/utils'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import SandboxSelect from './SandboxSelect.vue'
import 'vitrine/upload'
import { useTheme } from '@/composables/useTheme'
import { api, apiRequest, type Analysis } from '@/api'

const sandboxListBox = ref<InstanceType<typeof SandboxSelect> | null>(null)

const lastAnalysis = ref<Analysis | null>(null)
const file = ref<File | null>(null)
const pickSandbox = ref(false)
const submitting = ref(false)
const submitError = ref<string | null>(null)
const uploadField = ref<(HTMLElement & { clear(): void }) | null>(null)
const router = useRouter()

// vt-upload has no CSS part for its drop icon (fixed at 40px in its shadow DOM),
// so we add one constructable stylesheet to this element's shadow root to enlarge it.
const largeIconSheet = new CSSStyleSheet()
largeIconSheet.replaceSync(`
  .upload-icon { width: 80px; height: 80px; }
  .upload-icon .icon { width: 38px; height: 38px; }
`)

// vt-upload resets its stylesheets when it re-renders (e.g. after a file is added),
// so the sheet is applied again after each change
function applyLargeIcon() {
  const root = uploadField.value?.shadowRoot
  if (root && !root.adoptedStyleSheets.includes(largeIconSheet)) {
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, largeIconSheet]
  }
}

onMounted(async () => {
  await customElements.whenDefined('vt-upload')
  applyLargeIcon()
})

async function sha512(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer()
  // Compute the SHA-512 hash
  const hashBuffer = await crypto.subtle.digest('SHA-512', arrayBuffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

// vt-upload sends vt-change with the current files (single file mode)
async function handleFileChange(event: Event) {
  submitError.value = null
  requestAnimationFrame(applyLargeIcon)
  const files = (event as CustomEvent<{ files: File[] }>).detail.files
  file.value = files[0] ?? null
  lastAnalysis.value = file.value ? await lastAnalysisByHash(await sha512(file.value)) : null
}

function reanalyze() {
  if (lastAnalysis.value) {
    router.push({ name: ROUTE_NAMES.ANALYZE_AGAIN, params: { uuid: lastAnalysis.value.uuid } })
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

  submitError.value = null
  submitting.value = true
  try {
    const response = await fetch(
      apiRequest(api.endpoints.analyze, undefined, undefined, formData),
    )
    if (response.status === 413) {
      submitError.value = 'This file is larger than the server accepts.'
      return
    }
    const json = response.ok ? await response.json() : null
    const uuid: string | null = json?.data ?? null
    if (!uuid) {
      submitError.value = json?.error
        ? `The server refused the sample: ${json.error}`
        : `The sample could not be submitted (HTTP ${response.status}).`
      return
    }
    router.push({ name: ROUTE_NAMES.ANALYSIS, params: { uuid } })
    resetForm()
  } catch {
    submitError.value = 'The server could not be reached.'
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  file.value = null
  lastAnalysis.value = null
  uploadField.value?.clear()
}

// Vitrine components follow the site theme
const { theme } = useTheme()
</script>

<template>
  <div class="upload-panel w-full text-left">
    <form @submit.prevent="postAnalysis" class="flex flex-col gap-8">
      <vt-upload
        ref="uploadField"
        class="sample-upload vt-kunai"
        :theme="theme"
        hint="ELF binaries and scripts, one file at a time"
        :previews="'false'"
        @vt-change="handleFileChange"
      ></vt-upload>

      <template v-if="file">
        <div v-if="lastAnalysis" class="flex flex-col gap-4 rounded-xl bg-kblue-200/10 px-5 py-4 sm:flex-row sm:items-center">
          <p class="flex-1 text-sm text-text">This sample has already been analyzed.</p>
          <div class="flex gap-3">
            <button type="button" @click="goToLastAnalysis" class="btn-primary rounded-lg px-4 py-2 text-sm">
              View analysis
            </button>
            <button type="button" @click="reanalyze" class="btn-secondary rounded-lg px-4 py-2 text-sm">
              Run again
            </button>
          </div>
        </div>

        <div v-else class="flex flex-col gap-4">
          <!-- the default sandbox is used unless the user asks to change it -->
          <div v-show="pickSandbox">
            <p class="mb-2 text-xs font-semibold tracking-wider text-muted uppercase">Sandbox</p>
            <SandboxSelect ref="sandboxListBox" class="w-full" />
          </div>
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
            <p v-if="!pickSandbox" class="flex-1 text-sm text-muted">
              Sandbox:
              <span class="font-semibold text-heading">{{
                sandboxListBox?.selectedSandbox?.name ?? 'default'
              }}</span>
              (default) ·
              <button type="button" class="link-button" @click="pickSandbox = true">Change</button>
            </p>
            <span v-else class="flex-1"></span>
            <button class="btn-primary h-11 rounded-lg px-8" :disabled="submitting">
              {{ submitting ? 'Sending…' : 'Analyze' }}
            </button>
          </div>
          <p v-if="submitError" class="submit-error" role="alert">{{ submitError }}</p>
        </div>
      </template>
    </form>
  </div>
</template>

<style scoped>
.sample-upload {
  --vt-radius: 14px;
  display: block;
}
.sample-upload::part(zone) {
  min-height: 18rem;
  /* extra bottom room: the hint is pulled up inside the zone */
  padding: 3.5rem 2.5rem 5.5rem;
  gap: 1.25rem;
  font-size: 1.0625rem;
  border-width: 2px;
}
.sample-upload::part(browse) {
  padding: 0.75rem 1.75rem;
  font-size: 1rem;
}
.sample-upload::part(hint) {
  /* vt-upload renders the hint below the dashed zone: move it inside */
  position: relative;
  margin-top: -4rem;
  margin-bottom: 2.5rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-muted);
  pointer-events: none;
}
.sample-upload::part(list) {
  margin-top: 1.25rem;
}
.sample-upload::part(file) {
  padding: 1rem 1.25rem;
}
.link-button {
  font-weight: 600;
  color: var(--color-kblue-50);
}
.link-button:hover {
  text-decoration: underline;
}
.submit-error {
  padding: 0.75rem 1rem;
  border: 1px solid var(--status-failed-fg);
  border-radius: 0.75rem;
  background: var(--status-failed-bg);
  color: var(--status-failed-fg);
  font-size: 0.875rem;
}
.upload-panel {
  padding: 2.5rem;
  border-radius: 1.25rem;
  background: var(--surface-panel);
  border: 1px solid var(--color-border);
  box-shadow: 0 30px 80px -40px oklch(0% 0 0 / 0.7);
}
</style>
