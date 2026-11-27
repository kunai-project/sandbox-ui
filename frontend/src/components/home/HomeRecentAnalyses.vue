<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faCircle, faFileCode } from '@fortawesome/free-solid-svg-icons'
import { ROUTE_NAMES } from '@/router'
import { api, apiUrl, fetchAPI, type AnalysesSearchResult, type Analysis } from '@/api'

const recent = ref<Analysis[]>([])

onMounted(async () => {
  const params = new URLSearchParams({ offset: '0', limit: '5' })
  const result = await fetchAPI<AnalysesSearchResult>(
    apiUrl(api.endpoints.analysesSearch, undefined, params),
  )
  if (result) recent.value = result.analyses
})

const statusClass: Record<string, string> = {
  terminated: 'text-emerald-300',
  running: 'text-kblue-50',
  queued: 'text-amber-300',
  unqueued: 'text-amber-300',
  failed: 'text-red-300',
}

function timeAgo(iso: string): string {
  const seconds = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} h ago`
  return `${Math.floor(seconds / 86400)} d ago`
}
</script>

<template>
  <section v-if="recent.length" class="border-t border-border py-28">
    <div class="mx-auto max-w-3xl px-4">
      <div class="mb-8 flex items-baseline justify-between">
        <h2 class="text-2xl font-black">Recent analyses</h2>
        <router-link
          :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }"
          class="inline-flex items-center gap-2 text-sm"
        >
          View all <FontAwesomeIcon :icon="faArrowRight" />
        </router-link>
      </div>

      <ul class="divide-y divide-border rounded-2xl border border-border bg-background-soft/40">
        <li v-for="analysis in recent" :key="analysis.uuid">
          <router-link
            :to="{ name: ROUTE_NAMES.ANALYSIS, params: { uuid: analysis.uuid } }"
            class="group flex items-center gap-5 px-6 py-5 font-normal text-text"
          >
            <FontAwesomeIcon :icon="faFileCode" class="text-muted group-hover:text-kblue-50" />
            <span class="min-w-0 flex-1 truncate font-mono text-sm group-hover:text-heading">
              {{ analysis.submission_name || analysis.sample?.sha256 || analysis.uuid }}
            </span>
            <span class="hidden text-sm text-muted sm:inline">{{ timeAgo(analysis.date) }}</span>
            <span
              class="inline-flex w-28 items-center justify-end gap-2 text-sm font-semibold capitalize"
              :class="statusClass[analysis.status]"
            >
              <FontAwesomeIcon :icon="faCircle" class="text-[0.5rem]" />
              {{ analysis.status }}
            </span>
          </router-link>
        </li>
      </ul>
    </div>
  </section>
</template>
