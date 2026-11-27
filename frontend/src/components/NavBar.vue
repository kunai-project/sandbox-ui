<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { config } from '@/config.ts'
import ToolTip from '@/components/ToolTip.vue'
import { ROUTE_NAMES } from '@/router'
import { Bars4Icon, MagnifyingGlassIcon, QuestionMarkCircleIcon } from '@heroicons/vue/24/outline'
import IconSwagger from './icons/IconSwagger.vue'
import IconGithub from './icons/IconGithub.vue'
import IconKunai from './icons/IconKunai.vue'

const search = ref<string | null>(null)
const router = useRouter()

function handleInputChange(event: Event) {
  const target = event.target as HTMLInputElement
  search.value = target.value
}

async function handleEnter() {
  router.push({ name: ROUTE_NAMES.ANALYSIS_LIST, query: { search: search.value } })
  search.value = null
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 z-50 h-16 w-screen border-b border-border bg-background-hard/80 backdrop-blur-md"
  >
    <div class="mx-auto flex h-full max-w-7xl items-center gap-4 px-6">
      <router-link to="/" class="flex h-9 items-center gap-2 text-heading hover:text-heading">
        <IconKunai class="h-full" />
        <span class="hidden text-sm font-semibold tracking-tight sm:inline">Kunai Sandbox</span>
      </router-link>

      <div class="relative ml-4 flex h-10 w-full max-w-md items-center">
        <MagnifyingGlassIcon class="pointer-events-none absolute left-3 h-4 text-muted" />
        <input
          @change="handleInputChange"
          @keyup.enter="handleEnter"
          v-model="search"
          type="text"
          placeholder="Search by hash…"
          class="h-full w-full rounded-full border border-border bg-background-soft pl-9 pr-4 font-mono text-sm placeholder:font-sans placeholder:text-muted focus:border-kblue-200 focus:outline-none focus:ring-2 focus:ring-kblue-200/30"
        />
      </div>

      <div class="flex-grow"></div>

      <div class="flex items-center gap-1">
        <ToolTip tip="All Analysis" position="bottom">
          <template v-slot:content>
            <router-link :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }" class="nav-icon">
              <Bars4Icon class="h-5" />
            </router-link>
          </template>
        </ToolTip>
        <ToolTip tip="API Documentation" position="bottom">
          <template v-slot:content>
            <router-link :to="{ name: ROUTE_NAMES.SWAGGER_UI }" class="nav-icon">
              <IconSwagger class="h-5 w-5" />
            </router-link>
          </template>
        </ToolTip>
        <ToolTip tip="About" position="bottom">
          <template v-slot:content>
            <router-link to="/about" class="nav-icon">
              <QuestionMarkCircleIcon class="h-5" />
            </router-link>
          </template>
        </ToolTip>
        <a :href="config.sandboxUILink" class="nav-icon">
          <IconGithub class="h-5 w-5" />
        </a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-icon {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  color: var(--color-muted);
}
.nav-icon:hover,
.nav-icon.router-link-active {
  color: var(--color-heading);
  background: var(--color-background-soft);
}
</style>
