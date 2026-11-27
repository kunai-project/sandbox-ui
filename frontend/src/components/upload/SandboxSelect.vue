<template>
  <div v-if="sandboxes && selectedSandbox">
    <Listbox v-model="selectedSandbox">
      <div class="relative">
        <ListboxButton
          class="flex h-11 w-full items-center gap-3 rounded-lg border border-border bg-background-hard/60 pr-10 pl-4 text-left text-sm text-heading hover:border-border-hover focus:border-kblue-200 focus:outline-none"
        >
          <span class="truncate font-semibold">{{ selectedSandbox.name }}</span>
          <span class="truncate font-mono text-xs text-muted"
            >{{ selectedSandbox.arch }} · {{ selectedSandbox.kernel }}</span
          >
          <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <ChevronUpDownIcon class="h-5 w-5 text-muted" aria-hidden="true" />
          </span>
        </ListboxButton>

        <transition
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <ListboxOptions
            class="absolute z-10 mt-2 max-h-60 w-full overflow-auto rounded-lg border border-border bg-background-hard py-1 text-sm shadow-xl focus:outline-none"
          >
            <ListboxOption
              v-slot="{ active, selected }"
              v-for="sandbox in sandboxes"
              :key="sandbox.name"
              :value="sandbox"
              as="template"
            >
              <li
                :class="[
                  active ? 'bg-kblue-200/15' : '',
                  'relative flex cursor-default items-center gap-3 py-2.5 pr-4 pl-10 select-none',
                ]"
              >
                <span v-if="selected" class="absolute inset-y-0 left-0 flex items-center pl-3">
                  <CheckIcon class="h-4 w-4 text-kblue-50" aria-hidden="true" />
                </span>
                <span class="font-semibold text-heading">{{ sandbox.name }}</span>
                <span class="font-mono text-xs text-muted"
                  >{{ sandbox.distribution }} · {{ sandbox.arch }} · {{ sandbox.kernel }}</span
                >
              </li>
            </ListboxOption>
          </ListboxOptions>
        </transition>
      </div>
    </Listbox>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/vue'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/vue/24/outline'
import { api, apiRequest, fetchAPI, type Sandbox } from '@/api'

const sandboxes = ref<Sandbox[] | null>(null)

const selectedSandbox = ref<Sandbox | null>(null)

defineExpose({
  selectedSandbox,
})

onMounted(async () => {
  sandboxes.value = await fetchAPI(apiRequest(api.endpoints.sandboxList))
  if (sandboxes.value) {
    selectedSandbox.value = sandboxes.value[0]
  }
})
</script>
