<script lang="ts" setup>
import { nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'
import { config } from '@/config.ts'
import { ROUTE_NAMES } from '@/router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faMagnifyingGlass, faXmark } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import IconKunai from './icons/IconKunai.vue'

const search = ref<string | null>(null)
const router = useRouter()
const searchOpen = ref(false)
const searchInput = ref<HTMLInputElement | null>(null)

async function openSearch() {
  searchOpen.value = true
  await nextTick()
  searchInput.value?.focus()
}

function closeSearch() {
  searchOpen.value = false
  search.value = null
}

function handleInputChange(event: Event) {
  const target = event.target as HTMLInputElement
  search.value = target.value
}

async function handleEnter() {
  router.push({ name: ROUTE_NAMES.ANALYSIS_LIST, query: { search: search.value } })
  closeSearch()
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 z-50 h-20 w-screen border-b border-border bg-background-hard/70 backdrop-blur-md"
  >
    <div class="mx-auto flex h-full max-w-7xl items-center gap-10 px-8">
      <router-link to="/" class="flex h-10 items-center gap-3 text-heading hover:text-heading">
        <IconKunai class="h-full" />
        <span class="text-base font-black tracking-tight">Kunai Sandbox</span>
      </router-link>

      <div class="hidden items-center gap-8 md:flex">
        <router-link :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }" class="nav-link">Analyses</router-link>
        <router-link :to="{ name: ROUTE_NAMES.SWAGGER_UI }" class="nav-link">API</router-link>
        <router-link to="/about" class="nav-link">About</router-link>
      </div>

      <div class="flex-grow"></div>

      <div class="flex items-center gap-2">
        <div v-if="searchOpen" class="relative flex h-10 w-72 items-center">
          <FontAwesomeIcon :icon="faMagnifyingGlass" class="pointer-events-none absolute left-3.5 text-sm text-muted" />
          <input
            ref="searchInput"
            @change="handleInputChange"
            @keyup.enter="handleEnter"
            @keyup.esc="closeSearch"
            @blur="!search && closeSearch()"
            v-model="search"
            type="text"
            placeholder="Hash or file name…"
            class="h-full w-full rounded-full border border-border bg-background-soft pr-9 pl-9 font-mono text-sm placeholder:font-sans placeholder:text-muted focus:border-kblue-200 focus:ring-2 focus:ring-kblue-200/30 focus:outline-none"
          />
          <button type="button" @click="closeSearch" class="absolute right-3 text-muted" aria-label="Close search">
            <FontAwesomeIcon :icon="faXmark" />
          </button>
        </div>
        <button v-else type="button" @click="openSearch" class="nav-icon" aria-label="Search">
          <FontAwesomeIcon :icon="faMagnifyingGlass" class="text-lg" />
        </button>
        <a :href="config.sandboxUILink" class="nav-icon" aria-label="Source on GitHub">
          <FontAwesomeIcon :icon="faGithub" class="text-xl" />
        </a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-link {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-muted);
  padding: 0.25rem 0;
  border-bottom: 2px solid transparent;
}
.nav-link:hover {
  color: var(--color-heading);
}
.nav-link.router-link-active {
  color: var(--color-heading);
  border-bottom-color: var(--color-kblue-200);
}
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
