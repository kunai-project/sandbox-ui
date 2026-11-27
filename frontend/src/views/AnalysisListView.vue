<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import PageView from './PageView.vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faChevronLeft, faChevronRight, faListCheck, faMagnifyingGlass, faPlus, faXmark } from '@fortawesome/free-solid-svg-icons'
import AnalysisTable from '@/components/analysis/AnalysisTable.vue'
import AnalysisTableSkeleton from '@/components/analysis/AnalysisTableSkeleton.vue'
import router, { ROUTE_NAMES } from '@/router'
import { useRoute } from 'vue-router'
import { apiUrl, api, fetchAPI, type AnalysesSearchResult } from '@/api'
import { devLoadingDelay } from '@/utils'

const lastAnalyses = ref<AnalysesSearchResult | null>(null)
const initDone = ref<boolean>(false)
const loading = ref<boolean>(true)
const pageNum = ref<number>(0)
const pageCount = ref<number>(0)
const noMoreData = ref<boolean>(false)
const searchTerm = ref<string | null>(null)
const limit: number = 10
const route = useRoute()
const hashRegex = /^(?:[0-9a-fA-F]{32}|[0-9a-fA-F]{40}|[0-9a-fA-F]{64}|[0-9a-fA-F]{128})$/

// Function to fetch data from the API
async function initialize() {
  loading.value = true
  try {
    await devLoadingDelay()
    await load()
  } finally {
    loading.value = false
  }
}

async function load() {
  let offset: number = 0

  const page = route.query.page as number | null

  if (page) {
    if (page > 0) {
      offset = limit * (page - 1)
    }
  }

  searchTerm.value = route.query.search as string | null

  const params = new URLSearchParams()

  if (searchTerm.value) {
    if (hashRegex.test(searchTerm.value)) {
      params.append('hash', searchTerm.value)
    } else {
      params.append('term', searchTerm.value)
    }
  }

  params.append('offset', offset.toString())
  params.append('limit', limit.toString())

  const asr = await fetchAPI<AnalysesSearchResult>(
    apiUrl(api.endpoints.analysesSearch, undefined, params),
  )

  if (!asr) {
    initDone.value = true
    return
  }

  if (!asr.analyses.length && offset == 0) {
    // no match: show the empty state
    lastAnalyses.value = null
    initDone.value = true
    return
  }

  if (asr?.analyses.length > 0) {
    lastAnalyses.value = asr
  }

  // we update noMoreData
  if (asr?.offset + asr?.limit >= asr?.total) {
    noMoreData.value = true
  } else {
    noMoreData.value = false
  }

  computePageNum()

  initDone.value = true
}

function computePageNum() {
  if (lastAnalyses.value) {
    let min = Math.min(lastAnalyses.value.limit, lastAnalyses.value.analyses.length)

    pageCount.value = Math.ceil(lastAnalyses.value.total / lastAnalyses.value.limit)
    pageNum.value = Math.floor(
      (pageCount.value * (lastAnalyses.value.offset + min)) / lastAnalyses.value.total,
    )
  }
}

async function nextPage() {
  if (!noMoreData.value) {
    router.push({
      name: ROUTE_NAMES.ANALYSIS_LIST,
      query: { page: pageNum.value + 1, search: searchTerm.value },
    })
  }
}

function clearSearch() {
  router.push({ name: ROUTE_NAMES.ANALYSIS_LIST })
}

async function previousPage() {
  if (pageNum.value > 1)
    router.push({
      name: ROUTE_NAMES.ANALYSIS_LIST,
      query: { page: pageNum.value - 1, search: searchTerm.value },
    })
}

// Fetch data when the component is mounted
onMounted(async () => {
  await initialize() // Initial fetch
})

watch(
  () => route.query,
  () => {
    initialize()
  },
)
</script>

<template>
  <PageView>
    <template v-slot:content>
      <PageHeader
        :icon="faListCheck"
        title="Analyses"
        description="Every sample detonated in the sandbox, with its status and Kunai trace."
      >
        <span v-if="searchTerm" class="search-chip">
          <FontAwesomeIcon :icon="faMagnifyingGlass" class="text-xs text-muted" />
          <span class="max-w-md truncate font-mono">{{ searchTerm }}</span>
          <button type="button" class="chip-clear" aria-label="Clear search" title="Clear search" @click="clearSearch">
            <FontAwesomeIcon :icon="faXmark" />
          </button>
        </span>
        <template #actions>
          <router-link
            :to="{ name: ROUTE_NAMES.HOME }"
            class="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5"
          >
            <FontAwesomeIcon :icon="faPlus" /> New analysis
          </router-link>
        </template>
      </PageHeader>
      <div v-if="loading" class="pb-28">
        <AnalysisTableSkeleton :rows="12" />
      </div>

      <div v-else-if="!lastAnalyses && initDone" class="flex flex-col items-center py-24 text-center">
        <FontAwesomeIcon :icon="faMagnifyingGlass" class="text-4xl text-muted" />
        <p class="mt-6 text-xl font-black">No analysis found</p>
        <p v-if="searchTerm" class="mt-2 text-muted">
          Nothing matches <code class="font-mono text-heading">{{ searchTerm }}</code>. Try another
          hash or file name.
        </p>
        <p v-else class="mt-2 text-muted">No sample has been analyzed yet.</p>
        <div class="mt-8 flex gap-3">
          <button v-if="searchTerm" type="button" class="btn-secondary rounded-lg px-5 py-2.5" @click="clearSearch">
            Clear search
          </button>
          <router-link :to="{ name: ROUTE_NAMES.HOME }" class="btn-primary rounded-lg px-5 py-2.5">
            Submit a sample
          </router-link>
        </div>
      </div>

      <div v-else-if="lastAnalyses" class="pb-28">
        <AnalysisTable :analyses="lastAnalyses.analyses" />

        <div v-if="pageCount > 1" class="mt-8 flex items-center justify-between">
          <p class="text-sm text-muted">
            {{ lastAnalyses.total }} analyses · page {{ pageNum }} of {{ pageCount }}
          </p>
          <div class="flex gap-2">
            <button
              type="button"
              class="pager"
              :disabled="pageNum <= 1"
              @click="previousPage"
              aria-label="Previous page"
            >
              <FontAwesomeIcon :icon="faChevronLeft" />
            </button>
            <button
              type="button"
              class="pager"
              :disabled="noMoreData"
              @click="nextPage"
              aria-label="Next page"
            >
              <FontAwesomeIcon :icon="faChevronRight" />
            </button>
          </div>
        </div>
      </div>
    </template>
  </PageView>
</template>

<style scoped>
.search-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.3rem 0.4rem 0.3rem 0.9rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border-hover);
  background: var(--color-background-soft);
  font-size: 0.875rem;
}
.chip-clear {
  display: flex;
  height: 1.5rem;
  width: 1.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  color: var(--color-muted);
}
.chip-clear:hover {
  background: var(--color-kblue-200);
  color: var(--color-kblue-700);
}
.pager {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  border: 1px solid var(--color-border);
  color: var(--color-heading);
}
.pager:not(:disabled):hover {
  border-color: var(--color-kblue-200);
  color: var(--color-kblue-50);
}
</style>
