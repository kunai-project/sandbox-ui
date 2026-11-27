<script setup lang="ts">
import { useRouter } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faChevronRight,
  faCircleCheck,
  faCircleXmark,
  faClock,
  faFileCode,
  faSpinner,
} from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { ROUTE_NAMES } from '@/router'
import { AnalysisStatus, type Analysis } from '@/api'
import { formatDate, timeAgo } from '@/utils'
import CopyButton from '@/components/common/CopyButton.vue'

defineProps<{
  analyses: Analysis[]
}>()

const router = useRouter()

const statusStyle: Record<AnalysisStatus, { icon: IconDefinition; class: string; spin?: boolean }> = {
  [AnalysisStatus.Terminated]: { icon: faCircleCheck, class: 'status-ok' },
  [AnalysisStatus.Running]: { icon: faSpinner, class: 'status-running', spin: true },
  [AnalysisStatus.Queued]: { icon: faClock, class: 'status-waiting' },
  [AnalysisStatus.Unqueued]: { icon: faClock, class: 'status-waiting' },
  [AnalysisStatus.Failed]: { icon: faCircleXmark, class: 'status-failed' },
}

function open(analysis: Analysis) {
  router.push({ name: ROUTE_NAMES.ANALYSIS, params: { uuid: analysis.uuid } })
}

</script>

<template>
  <div class="table-wrap">
    <table class="w-full">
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
            <span class="status" :class="statusStyle[analysis.status].class">
              <FontAwesomeIcon
                :icon="statusStyle[analysis.status].icon"
                :spin="statusStyle[analysis.status].spin"
              />
              {{ analysis.status }}
            </span>
          </td>
          <td>
            <div class="flex items-center gap-3">
              <FontAwesomeIcon :icon="faFileCode" class="shrink-0 text-muted" />
              <span class="font-semibold break-all text-heading">
                {{ analysis.submission_name || 'unnamed sample' }}
              </span>
            </div>
            <dl class="mt-3 grid grid-cols-[auto_auto_1fr] items-center gap-x-2 gap-y-1.5 pl-7">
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
  background: oklch(32.173% 0.06847 235.23 / 0.35);
}
.hash-label {
  justify-self: start;
  padding: 0.1rem 0.4rem;
  border-radius: 0.3rem;
  background: oklch(16.559% 0.03187 226.68 / 0.6);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--color-muted);
}
th {
  padding: 0.9rem 1.5rem;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
  background: oklch(16.559% 0.03187 226.68 / 0.4);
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
.status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: capitalize;
}
.status-ok {
  color: oklch(85% 0.13 160);
  background: oklch(85% 0.13 160 / 0.12);
}
.status-running {
  color: var(--color-kblue-50);
  background: oklch(72.562% 0.16139 238.43 / 0.15);
}
.status-waiting {
  color: oklch(85% 0.13 85);
  background: oklch(85% 0.13 85 / 0.12);
}
.status-failed {
  color: oklch(75% 0.15 25);
  background: oklch(75% 0.15 25 / 0.12);
}
</style>
