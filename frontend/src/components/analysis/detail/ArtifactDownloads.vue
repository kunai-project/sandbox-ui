<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBoxArchive,
  faDiagramProject,
  faDownload,
  faNetworkWired,
  faShareNodes,
} from '@fortawesome/free-solid-svg-icons'
import InfoCard from './InfoCard.vue'
import { api, apiUrl } from '@/api'

const props = defineProps<{ uuid: string }>()

const artifacts = computed(() => [
  {
    icon: faBoxArchive,
    title: 'Kunai logs',
    text: 'Every event, JSON lines (gzip)',
    href: apiUrl(api.endpoints.analysisLogs, { uuid: props.uuid }),
    file: `kunai-logs-${props.uuid}.jsonl.gz`,
  },
  {
    icon: faNetworkWired,
    title: 'Network capture',
    text: 'All traffic, PCAP',
    href: apiUrl(api.endpoints.analysisPcap, { uuid: props.uuid }),
    file: `${props.uuid}.pcap`,
  },
  {
    icon: faShareNodes,
    title: 'MISP event',
    text: 'Indicators to share, JSON',
    href: apiUrl(api.endpoints.analysisMispEvent, { uuid: props.uuid }),
    file: `misp-event-${props.uuid}.json`,
  },
  {
    icon: faDiagramProject,
    title: 'Process graph',
    text: 'Graph of the run, SVG',
    href: apiUrl(api.endpoints.analysisGraph, { uuid: props.uuid }),
    file: `analysis-graph-${props.uuid}.svg`,
  },
])
</script>

<template>
  <InfoCard :icon="faDownload" title="Artifacts">
    <ul class="grid gap-3">
      <li v-for="artifact in artifacts" :key="artifact.title">
        <a :href="artifact.href" :download="artifact.file" class="artifact">
          <span class="artifact-icon">
            <FontAwesomeIcon :icon="artifact.icon" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="block font-semibold text-heading">{{ artifact.title }}</span>
            <span class="block text-xs text-muted">{{ artifact.text }}</span>
          </span>
          <FontAwesomeIcon :icon="faDownload" class="download" />
        </a>
      </li>
    </ul>
  </InfoCard>
</template>

<style scoped>
.artifact {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.9rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.9rem;
  background: var(--surface-sunken);
  font-weight: 400;
}
.artifact:hover {
  border-color: var(--color-kblue-200);
}
.artifact-icon {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid oklch(72.562% 0.16139 238.43 / 0.4);
  background: oklch(72.562% 0.16139 238.43 / 0.08);
  color: var(--color-kblue-50);
}
.download {
  color: var(--color-muted);
}
.artifact:hover .download {
  color: var(--color-kblue-50);
}
</style>
