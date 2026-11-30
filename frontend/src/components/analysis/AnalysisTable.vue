<script setup lang="ts">
import { useRouter } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faChevronRight, faFileCode } from '@fortawesome/free-solid-svg-icons'
import { ROUTE_NAMES } from '@/router'
import type { Analysis } from '@/api'
import { formatDate, timeAgo } from '@/utils'
import CopyButton from '@/components/common/CopyButton.vue'
import StatusBadge from '@/components/analysis/StatusBadge.vue'

defineProps<{
  analyses: Analysis[]
}>()

const router = useRouter()


function open(analysis: Analysis) {
  router.push({ name: ROUTE_NAMES.ANALYSIS, params: { uuid: analysis.uuid } })
}

</script>

<template>
  <div class="table-wrap">
    <table class="w-full table-fixed">
      <thead>
        <tr>
          <th class="w-40">Status</th>
          <th>Sample</th>
          <th class="w-44 text-right">Submitted</th>
          <th class="w-12"><span class="sr-only">Open</span></th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="analysis in analyses"
          :key="analysis.uuid"
          class="row"
          tabindex="0"
          @click="open(analysis)"
          @keyup.enter="open(analysis)"
        >
          <td>
            <StatusBadge :status="analysis.status" />
          </td>
          <td>
            <div class="flex items-center gap-3">
              <FontAwesomeIcon :icon="faFileCode" class="shrink-0 text-muted" />
              <span class="min-w-0 font-semibold break-all text-heading">
                {{ analysis.submission_name || 'unnamed sample' }}
              </span>
            </div>
            <dl class="mt-3 grid grid-cols-[auto_minmax(0,max-content)_1fr] items-center gap-x-2 gap-y-1.5 pl-7">
              <dt class="hash-label">ANALYSIS</dt>
              <dd class="font-mono text-xs break-all text-muted">{{ analysis.uuid }}</dd>
              <dd><CopyButton :value="analysis.uuid" label="analysis UUID" /></dd>
              <template v-if="analysis.sample?.sha256">
                <dt class="hash-label">SHA-256</dt>
                <dd class="font-mono text-xs break-all text-muted">{{ analysis.sample.sha256 }}</dd>
                <dd><CopyButton :value="analysis.sample.sha256" label="SHA-256" /></dd>
              </template>
            </dl>
          </td>
          <td class="text-right text-sm text-muted" :title="formatDate(analysis.date)">
            {{ timeAgo(analysis.date) }}
          </td>
          <td class="text-right">
            <FontAwesomeIcon :icon="faChevronRight" class="chevron" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: var(--surface-card);
}
.hash-label {
  justify-self: start;
  padding: 0.1rem 0.4rem;
  border-radius: 0.3rem;
  background: var(--surface-sunken);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--color-muted);
}
th {
  padding: 0.9rem 1.5rem;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
  background: var(--surface-head);
}
td {
  padding: 1.1rem 1.5rem;
  vertical-align: top;
  border-bottom: 1px solid var(--color-border);
}
.row:last-child td {
  border-bottom: 0;
}
.row {
  cursor: pointer;
  outline: none;
}
.row:hover,
.row:focus-visible {
  background: oklch(72.562% 0.16139 238.43 / 0.07);
}
.chevron {
  color: var(--color-muted);
  transition: transform 0.15s, color 0.15s;
}
.row:hover .chevron {
  color: var(--color-kblue-50);
  transform: translateX(3px);
}
</style>
