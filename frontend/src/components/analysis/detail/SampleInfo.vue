<script setup lang="ts">
import { computed } from 'vue'
import { faFileCode } from '@fortawesome/free-solid-svg-icons'
import InfoCard from './InfoCard.vue'
import CopyButton from '@/components/common/CopyButton.vue'
import type { Metadata } from '@/api'
import { formatDate, formatSize, parseBackendDate } from '@/utils'

const props = defineProps<{ metadata: Metadata }>()

const hashes = computed(() => [
  { label: 'MD5', value: props.metadata.md5 },
  { label: 'SHA-1', value: props.metadata.sha1 },
  { label: 'SHA-256', value: props.metadata.sha256 },
  { label: 'SHA-512', value: props.metadata.sha512 },
])

const analysisDate = computed(() =>
  props.metadata.analysis_date
    ? formatDate(parseBackendDate(props.metadata.analysis_date).toISOString())
    : null,
)
</script>

<template>
  <InfoCard :icon="faFileCode" title="Sample">
    <dl class="facts">
      <dt>File name</dt>
      <dd class="font-semibold break-all text-heading">
        {{ metadata.submission_name || 'unnamed sample' }}
      </dd>
      <dt>Size</dt>
      <dd>{{ formatSize(metadata.size) }} <span class="text-muted">({{ metadata.size }} bytes)</span></dd>
      <template v-if="metadata.magic">
        <dt>File type</dt>
        <dd class="font-mono text-sm">{{ metadata.magic }}</dd>
      </template>
      <template v-if="analysisDate">
        <dt>Analyzed</dt>
        <dd>{{ analysisDate }}</dd>
      </template>
    </dl>

    <ul class="mt-6 space-y-2">
      <li v-for="hash in hashes" :key="hash.label" class="hash-row">
        <span class="hash-label">{{ hash.label }}</span>
        <code class="min-w-0 flex-1 font-mono text-xs break-all text-text">{{ hash.value }}</code>
        <CopyButton :value="hash.value" :label="hash.label" />
      </li>
    </ul>
  </InfoCard>
</template>

<style scoped>
.facts {
  display: grid;
  grid-template-columns: 8rem 1fr;
  row-gap: 0.75rem;
  font-size: 0.9375rem;
}
.facts dt {
  color: var(--color-muted);
}
.hash-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  border-radius: 0.75rem;
  background: var(--surface-sunken);
}
.hash-label {
  width: 4.5rem;
  flex-shrink: 0;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--color-muted);
}
</style>
