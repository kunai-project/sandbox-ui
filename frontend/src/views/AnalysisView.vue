<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowUpRightFromSquare,
  faCircleCheck,
  faCircleXmark,
  faClock,
  faDiagramProject,
  faFileCode,
  faMagnifyingGlass,
  faRotateRight,
} from '@fortawesome/free-solid-svg-icons'
import PageView from './PageView.vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import SectionHeading from '@/components/layout/SectionHeading.vue'
import CopyButton from '@/components/common/CopyButton.vue'
import StatusBadge from '@/components/analysis/StatusBadge.vue'
import AnalysisProgress from '@/components/analysis/detail/AnalysisProgress.vue'
import SampleInfo from '@/components/analysis/detail/SampleInfo.vue'
import SandboxInfo from '@/components/analysis/detail/SandboxInfo.vue'
import ArtifactDownloads from '@/components/analysis/detail/ArtifactDownloads.vue'
import AnalysisGraph from '@/components/AnalysisGraph.vue'
import KunaiLoader from '@/components/common/KunaiLoader.vue'
import { ROUTE_NAMES } from '@/router'
import {
  AnalysisStatus,
  api,
  apiUrl,
  fetchAPI,
  type Metadata,
  type Sandbox,
} from '@/api'

const props = defineProps<{
  uuid: string
}>()

const POLL_MS = 5000

const init = ref(false)
const status = ref<AnalysisStatus | null>(null)
const metadata = ref<Metadata | null>(null)
const sandbox = ref<Sandbox | null>(null)
// shown for a few seconds when the analysis ends while the page is open
const finishedNotice = ref<'terminated' | 'failed' | null>(null)
let noticeTimer: ReturnType<typeof setTimeout> | undefined
const showGraph = ref(true)

const inProgress = computed(
  () => status.value === AnalysisStatus.Queued || status.value === AnalysisStatus.Running,
)
const terminated = computed(() => status.value === AnalysisStatus.Terminated)
const stopped = computed(
  () => status.value === AnalysisStatus.Failed || status.value === AnalysisStatus.Unqueued,
)
const title = computed(() => metadata.value?.submission_name || 'Analysis')
const analyzeAgain = computed(() => ({ name: ROUTE_NAMES.ANALYZE_AGAIN, params: { uuid: props.uuid } }))

let intervalId: ReturnType<typeof setInterval> | undefined

function stopPolling() {
  clearInterval(intervalId)
  intervalId = undefined
}

async function fetchData() {
  const pathParams = { uuid: props.uuid }
  const wasInProgress = init.value && inProgress.value
  status.value = await fetchAPI<AnalysisStatus>(apiUrl(api.endpoints.analysisStatus, pathParams))

  if (!status.value) {
    stopPolling()
    return
  }

  // metadata and sandbox exist once the detonation started
  if (status.value !== AnalysisStatus.Queued && !metadata.value) {
    metadata.value = await fetchAPI<Metadata>(apiUrl(api.endpoints.analysisMetadata, pathParams))
  }
  if (status.value !== AnalysisStatus.Queued && !sandbox.value) {
    sandbox.value = await fetchAPI<Sandbox>(apiUrl(api.endpoints.analysisSandbox, pathParams))
  }

  if (!inProgress.value) {
    stopPolling()
    if (wasInProgress) announceEnd()
  }
}

// the analysis ended under the user's eyes: back to the top, short message
function announceEnd() {
  finishedNotice.value = status.value === AnalysisStatus.Terminated ? 'terminated' : 'failed'
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => (finishedNotice.value = null), 5000)
}

onMounted(async () => {
  await fetchData()
  init.value = true
  if (status.value && inProgress.value) intervalId = setInterval(fetchData, POLL_MS)
})

onBeforeUnmount(() => {
  stopPolling()
  clearTimeout(noticeTimer)
})
</script>

<template>
  <PageView>
    <template v-slot:content>
      <!-- first load -->
      <div v-if="!init" class="flex flex-col items-center py-40">
        <KunaiLoader label="Loading analysis…" />
      </div>

      <!-- unknown analysis -->
      <div v-else-if="!status" class="flex flex-col items-center py-40 text-center">
        <FontAwesomeIcon :icon="faMagnifyingGlass" class="text-4xl text-muted" />
        <h1 class="mt-6 text-3xl font-black">No such analysis</h1>
        <p class="mt-3 text-muted">
          Nothing is known about <code class="font-mono text-heading">{{ uuid }}</code>.
        </p>
        <div class="mt-8 flex gap-3">
          <router-link :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }" class="btn-secondary rounded-lg px-5 py-2.5">
            Browse analyses
          </router-link>
          <router-link :to="{ name: ROUTE_NAMES.HOME }" class="btn-primary rounded-lg px-5 py-2.5">
            Submit a sample
          </router-link>
        </div>
      </div>

      <template v-else>
        <Transition name="notice">
          <div v-if="finishedNotice" class="finished-toast" :class="finishedNotice" role="status">
            <FontAwesomeIcon :icon="finishedNotice === 'terminated' ? faCircleCheck : faCircleXmark" />
            {{
              finishedNotice === 'terminated'
                ? 'Analysis finished: the report is ready.'
                : 'The analysis ended without a report.'
            }}
          </div>
        </Transition>

        <PageHeader :icon="faFileCode" :title="title" description="Kunai sandbox analysis report">
          <div class="flex flex-wrap items-center gap-3">
            <StatusBadge :status="status" />
            <span class="uuid-chip">
              <span class="text-muted">analysis</span>
              <code class="font-mono">{{ uuid }}</code>
              <CopyButton :value="uuid" label="analysis UUID" />
            </span>
          </div>
          <template #actions>
            <a
              v-if="metadata"
              :href="`https://www.virustotal.com/gui/file/${metadata.sha256}`"
              class="btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-2.5"
              title="Look up the SHA-256 on VirusTotal (the file is not submitted)"
            >
              VirusTotal <FontAwesomeIcon :icon="faArrowUpRightFromSquare" class="text-xs" />
            </a>
            <router-link
              v-if="!inProgress"
              :to="analyzeAgain"
              class="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5"
            >
              <FontAwesomeIcon :icon="faRotateRight" /> Run again
            </router-link>
          </template>
        </PageHeader>

        <div class="space-y-8 pb-28">
          <!-- queued / running -->
          <AnalysisProgress v-if="inProgress" :status="status" />

          <!-- failed / not queued -->
          <section v-if="stopped" class="notice" :class="{ failed: status === AnalysisStatus.Failed }">
            <FontAwesomeIcon
              :icon="status === AnalysisStatus.Failed ? faCircleXmark : faClock"
              class="mt-1 text-2xl"
            />
            <div class="flex-1">
              <h2 class="text-xl font-black">
                {{ status === AnalysisStatus.Failed ? 'The analysis failed' : 'The queue was full' }}
              </h2>
              <p class="mt-2 leading-relaxed text-muted">
                <template v-if="status === AnalysisStatus.Failed">
                  The analysis may have failed for several reasons. You can run it again; if the
                  failure persists, please contact us.
                </template>
                <template v-else>
                  There was no free place in the queue when the sample was submitted. Run it again
                  later.
                </template>
              </p>
            </div>
            <router-link :to="analyzeAgain" class="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5">
              <FontAwesomeIcon :icon="faRotateRight" /> Run again
            </router-link>
          </section>

          <!-- sample, sandbox and downloads -->
          <div v-if="metadata || sandbox" class="grid gap-8 lg:grid-cols-[3fr_2fr]">
            <SampleInfo v-if="metadata" :metadata="metadata" />
            <div class="space-y-8">
              <SandboxInfo v-if="sandbox" :sandbox="sandbox" />
              <ArtifactDownloads v-if="terminated" :uuid="uuid" />
            </div>
          </div>

          <!-- process graph (component unchanged) -->
          <section v-if="terminated" class="pt-8">
            <SectionHeading :icon="faDiagramProject" title="Process graph">
              <template #actions>
                <button
                  type="button"
                  role="switch"
                  :aria-checked="showGraph"
                  class="graph-toggle"
                  @click="showGraph = !showGraph"
                >
                  <span class="knob" :class="{ on: showGraph }"></span>
                  {{ showGraph ? 'Shown' : 'Hidden' }}
                </button>
              </template>
            </SectionHeading>
            <div v-show="showGraph" class="flex justify-center">
              <AnalysisGraph
                class="flex aspect-[3/4] w-full sm:aspect-[3/2]"
                :svgUrl="apiUrl(api.endpoints.analysisGraph, { uuid: props.uuid })"
              />
            </div>
          </section>
        </div>
      </template>
    </template>
  </PageView>
</template>

<style scoped>
.finished-toast {
  position: fixed;
  top: 6rem;
  left: 50%;
  z-index: 45;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.4rem;
  border-radius: 9999px;
  transform: translateX(-50%);
  font-weight: 600;
  box-shadow: 0 16px 40px -16px oklch(0% 0 0 / 0.6);
}
.finished-toast.terminated {
  border: 1px solid var(--status-ok-fg);
  background: var(--color-background-hard);
  color: var(--status-ok-fg);
}
.finished-toast.failed {
  border: 1px solid var(--status-failed-fg);
  background: var(--color-background-hard);
  color: var(--status-failed-fg);
}
.notice-enter-active,
.notice-leave-active {
  transition:
    opacity 0.35s,
    transform 0.35s;
}
.notice-enter-from,
.notice-leave-to {
  opacity: 0;
  transform: translate(-50%, -12px);
}
.uuid-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.25rem 0.35rem 0.25rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
  background: var(--surface-sunken);
  font-size: 0.8125rem;
}
.notice {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.75rem;
  border: 1px solid oklch(85% 0.13 85 / 0.35);
  border-radius: 1.25rem;
  background: oklch(85% 0.13 85 / 0.06);
  color: oklch(85% 0.13 85);
}
.notice.failed {
  border-color: oklch(75% 0.15 25 / 0.35);
  background: oklch(75% 0.15 25 / 0.06);
  color: oklch(75% 0.15 25);
}
.notice h2 {
  color: var(--color-heading);
}
.graph-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.875rem;
  color: var(--color-muted);
}
.knob {
  position: relative;
  height: 1.25rem;
  width: 2.25rem;
  border-radius: 9999px;
  background: var(--color-border-hover);
  transition: background 0.15s;
}
.knob::after {
  content: '';
  position: absolute;
  top: 0.15rem;
  left: 0.15rem;
  height: 0.95rem;
  width: 0.95rem;
  border-radius: 9999px;
  background: white;
  transition: transform 0.15s;
}
.knob.on {
  background: var(--color-kblue-200);
}
.knob.on::after {
  transform: translateX(1rem);
}
</style>
