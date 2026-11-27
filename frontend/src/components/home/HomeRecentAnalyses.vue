<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faListCheck } from '@fortawesome/free-solid-svg-icons'
import AnalysisTable from '@/components/analysis/AnalysisTable.vue'
import AnalysisTableSkeleton from '@/components/analysis/AnalysisTableSkeleton.vue'
import SectionHeading from '@/components/layout/SectionHeading.vue'
import { ROUTE_NAMES } from '@/router'
import { api, apiUrl, fetchAPI, type AnalysesSearchResult, type Analysis } from '@/api'
import { devLoadingDelay } from '@/utils'

const recent = ref<Analysis[]>([])
const loading = ref(true)

onMounted(async () => {
  await devLoadingDelay()
  const params = new URLSearchParams({ offset: '0', limit: '5' })
  const result = await fetchAPI<AnalysesSearchResult>(
    apiUrl(api.endpoints.analysesSearch, undefined, params),
  )
  if (result) recent.value = result.analyses
  loading.value = false
})
</script>

<template>
  <section v-if="loading || recent.length" class="mx-auto max-w-4xl px-4 pb-24">
    <SectionHeading :icon="faListCheck" title="Recent analyses">
      <template #actions>
        <router-link
          :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }"
          class="inline-flex items-center gap-2 text-sm"
        >
          View all <FontAwesomeIcon :icon="faArrowRight" />
        </router-link>
      </template>
    </SectionHeading>

    <AnalysisTableSkeleton v-if="loading" :rows="6" />
    <AnalysisTable v-else :analyses="recent" />

    <div class="mt-8 flex justify-center">
      <router-link
        :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }"
        class="btn-secondary inline-flex items-center gap-2 rounded-lg px-6 py-3"
      >
        View more analyses <FontAwesomeIcon :icon="faArrowRight" />
      </router-link>
    </div>
  </section>
</template>
