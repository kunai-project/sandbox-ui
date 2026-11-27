<script setup lang="ts">
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheck, faCopy } from '@fortawesome/free-solid-svg-icons'

const props = defineProps<{
  value: string
  /** what is copied, for screen readers (e.g. "SHA-256") */
  label?: string
}>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  await navigator.clipboard.writeText(props.value)
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <!-- .stop: the button often sits inside a clickable row -->
  <button
    type="button"
    class="copy-button"
    :class="{ copied }"
    :aria-label="copied ? 'Copied' : `Copy ${label ?? 'value'}`"
    :title="copied ? 'Copied' : `Copy ${label ?? ''}`.trim()"
    @click.stop="copy"
    @keyup.enter.stop
  >
    <FontAwesomeIcon :icon="copied ? faCheck : faCopy" />
  </button>
</template>

<style scoped>
.copy-button {
  display: inline-flex;
  height: 1.75rem;
  width: 1.75rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  border: 1px solid var(--color-border);
  font-size: 0.75rem;
  color: var(--color-muted);
}
.copy-button:hover {
  color: var(--color-kblue-50);
  border-color: var(--color-kblue-200);
}
.copy-button.copied {
  color: oklch(85% 0.13 160);
  border-color: oklch(85% 0.13 160 / 0.5);
}
</style>
