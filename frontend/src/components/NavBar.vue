<script lang="ts" setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { config } from '@/config.ts'
import { ROUTE_NAMES } from '@/router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBars, faMagnifyingGlass, faMoon, faSun, faXmark } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import IconKunai from './icons/IconKunai.vue'
import { useTheme } from '@/composables/useTheme'

const search = ref('')
const router = useRouter()
const { theme, toggle: toggleTheme } = useTheme()

// phone menu, closed on every navigation
const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (menuOpen.value = false))

function clearSearch() {
  search.value = ''
}

function handleEnter() {
  const term = search.value.trim()
  if (!term) return
  router.push({ name: ROUTE_NAMES.ANALYSIS_LIST, query: { search: term } })
  clearSearch()
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 z-50 h-20 w-screen border-b border-border bg-background-hard/70 backdrop-blur-md"
  >
    <div class="mx-auto flex h-full max-w-7xl items-center gap-4 px-4 sm:px-8 md:gap-10">
      <router-link to="/" class="flex h-10 items-center gap-3 text-heading hover:text-heading">
        <IconKunai class="h-full" />
        <span class="hidden text-base font-black tracking-tight min-[380px]:inline">Kunai Sandbox</span>
      </router-link>

      <div class="hidden items-center gap-8 md:flex">
        <router-link :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }" class="nav-link">Analyses</router-link>
        <router-link :to="{ name: ROUTE_NAMES.SWAGGER_UI }" class="nav-link">API</router-link>
        <router-link to="/about" class="nav-link">About</router-link>
      </div>

      <div class="flex-grow"></div>

      <div class="flex items-center gap-2">
        <div class="relative hidden h-10 w-80 items-center lg:flex">
          <FontAwesomeIcon
            :icon="faMagnifyingGlass"
            class="pointer-events-none absolute left-3.5 text-sm text-muted"
          />
          <input
            v-model="search"
            @keyup.enter="handleEnter"
            @keyup.esc="clearSearch"
            type="search"
            aria-label="Search analyses by hash or file name"
            placeholder="Search by hash or file name…"
            class="h-full w-full rounded-full border border-border bg-background-soft pr-9 pl-9 font-mono text-sm placeholder:font-sans placeholder:text-muted focus:border-kblue-200 focus:ring-2 focus:ring-kblue-200/30 focus:outline-none"
          />
          <button
            v-if="search"
            type="button"
            @click="clearSearch"
            class="absolute right-3 text-muted"
            aria-label="Clear search"
          >
            <FontAwesomeIcon :icon="faXmark" />
          </button>
        </div>
        <!-- small screens: the field is hidden, link to the analyses page instead -->
        <span class="hidden md:inline lg:hidden">
          <router-link
            :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }"
            class="nav-icon"
            aria-label="Search analyses"
          >
            <FontAwesomeIcon :icon="faMagnifyingGlass" class="text-lg" />
          </router-link>
        </span>
        <button
          type="button"
          class="nav-icon desktop-only"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          :title="theme === 'dark' ? 'Light theme' : 'Dark theme'"
          @click="toggleTheme"
        >
          <FontAwesomeIcon :icon="theme === 'dark' ? faSun : faMoon" class="text-lg" />
        </button>
        <a :href="config.sandboxUILink" class="nav-icon desktop-only" aria-label="Source on GitHub">
          <FontAwesomeIcon :icon="faGithub" class="text-xl" />
        </a>
        <button
          type="button"
          class="nav-icon phone-only"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <FontAwesomeIcon :icon="menuOpen ? faXmark : faBars" class="text-lg" />
        </button>
      </div>
    </div>

    <div
      v-if="menuOpen"
      id="mobile-menu"
      class="flex flex-col border-b border-border bg-background-hard px-4 py-3 md:hidden"
    >
      <router-link :to="{ name: ROUTE_NAMES.ANALYSIS_LIST }" class="mobile-link">Analyses</router-link>
      <router-link :to="{ name: ROUTE_NAMES.SWAGGER_UI }" class="mobile-link">API</router-link>
      <router-link to="/about" class="mobile-link">About</router-link>

      <div class="relative my-3 flex h-11 items-center">
        <FontAwesomeIcon
          :icon="faMagnifyingGlass"
          class="pointer-events-none absolute left-3.5 text-sm text-muted"
        />
        <input
          v-model="search"
          @keyup.enter="handleEnter"
          type="search"
          aria-label="Search analyses by hash or file name"
          placeholder="Search by hash or file name…"
          class="h-full w-full rounded-full border border-border bg-background-soft pr-4 pl-9 font-mono text-sm placeholder:font-sans placeholder:text-muted focus:border-kblue-200 focus:outline-none"
        />
      </div>

      <div class="flex items-center gap-2 border-t border-border pt-3">
        <button type="button" class="mobile-action" @click="toggleTheme">
          <FontAwesomeIcon :icon="theme === 'dark' ? faSun : faMoon" />
          {{ theme === 'dark' ? 'Light theme' : 'Dark theme' }}
        </button>
        <a :href="config.sandboxUILink" class="mobile-action">
          <FontAwesomeIcon :icon="faGithub" /> GitHub
        </a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.mobile-link {
  padding: 0.85rem 0.5rem;
  font-weight: 600;
  color: var(--color-muted);
}
/* theme and GitHub move into the phone menu */
@media (max-width: 767px) {
  .nav-icon.desktop-only {
    display: none;
  }
}
@media (min-width: 768px) {
  .nav-icon.phone-only {
    display: none;
  }
}
.mobile-action {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 0.75rem;
  border-radius: 0.6rem;
  font-weight: 600;
  color: var(--color-muted);
}
.mobile-action:hover {
  color: var(--color-heading);
  background: var(--color-background-soft);
}
.mobile-link.router-link-active {
  color: var(--color-heading);
}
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
