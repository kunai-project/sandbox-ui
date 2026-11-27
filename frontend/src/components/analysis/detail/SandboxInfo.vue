<script setup lang="ts">
import { faServer } from '@fortawesome/free-solid-svg-icons'
import InfoCard from './InfoCard.vue'
import type { Sandbox } from '@/api'

defineProps<{ sandbox: Sandbox }>()
</script>

<template>
  <InfoCard :icon="faServer" title="Sandbox">
    <dl class="facts">
      <dt>Name</dt>
      <dd class="font-semibold text-heading">{{ sandbox.name }}</dd>
      <dt>Distribution</dt>
      <dd class="capitalize">{{ sandbox.distribution }}</dd>
      <dt>Architecture</dt>
      <dd class="font-mono text-sm">{{ sandbox.arch }}</dd>
      <dt>Kernel</dt>
      <dd class="font-mono text-sm">{{ sandbox.kernel }}</dd>
    </dl>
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
</style>
