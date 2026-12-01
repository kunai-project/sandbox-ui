<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { config } from '@/config'
import { ROUTE_NAMES } from '@/router'
import IconKunai from '@/components/icons/IconKunai.vue'
import circlLogo from '@/assets/images/circl-logo.png'

const kunaiLinks = [
  { label: 'Official website', href: config.kunaiWebsite },
  { label: 'Documentation', href: config.kunaiDocs },
  { label: 'Event reference', href: config.kunaiEventsDocs },
  { label: 'Kunai on GitHub', href: config.kunaiLink },
]

const sandboxLinks = [
  { label: 'Analyses', to: { name: ROUTE_NAMES.ANALYSIS_LIST } },
  { label: 'API', to: { name: ROUTE_NAMES.SWAGGER_UI } },
  { label: 'About', to: { name: ROUTE_NAMES.ABOUT } },
]

const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-16 w-full border-t border-border bg-background-hard/60">
    <div class="grid w-full gap-10 px-4 py-10 sm:px-10 md:grid-cols-[2fr_1fr_1fr] lg:px-16">
      <!-- Brand -->
      <div>
        <router-link to="/" class="flex items-center gap-3 text-heading hover:text-heading">
          <IconKunai class="h-8" />
          <span class="text-lg font-black tracking-tight">Kunai Sandbox</span>
        </router-link>
        <p class="mt-3 max-w-xs text-sm leading-relaxed text-muted">
          Linux malware sandbox producing detection-ready Kunai traces.
        </p>
        <div class="mt-4 flex gap-3">
          <a :href="config.kunaiOrgLink" class="social" aria-label="Kunai project on GitHub">
            <FontAwesomeIcon :icon="faGithub" />
          </a>
        </div>
      </div>

      <!-- Kunai project -->
      <nav aria-label="Kunai project">
        <p class="column-title">Kunai project</p>
        <ul class="mt-4 space-y-2">
          <li v-for="link in kunaiLinks" :key="link.href">
            <a :href="link.href" class="footer-link">
              {{ link.label }}
              <FontAwesomeIcon :icon="faArrowUpRightFromSquare" class="text-[0.6rem] opacity-60" />
            </a>
          </li>
        </ul>
      </nav>

      <!-- This site -->
      <nav aria-label="Sandbox">
        <p class="column-title">Sandbox</p>
        <ul class="mt-4 space-y-2">
          <li v-for="link in sandboxLinks" :key="link.label">
            <router-link :to="link.to" class="footer-link">{{ link.label }}</router-link>
          </li>
          <li>
            <a :href="config.sandboxUILink" class="footer-link">
              Source code
              <FontAwesomeIcon :icon="faArrowUpRightFromSquare" class="text-[0.6rem] opacity-60" />
            </a>
          </li>
        </ul>
      </nav>
    </div>

    <div class="border-t border-border">
      <div
        class="flex w-full flex-col gap-4 px-4 py-4 sm:px-10 text-xs text-muted sm:flex-row sm:items-center sm:justify-between lg:px-16"
      >
        <span>
          © {{ year }} Kunai Sandbox UI · MIT License · Traces powered by
          <a :href="config.kunaiWebsite">Kunai</a>
        </span>
        <a
          :href="config.circlWebsite"
          class="circl-link"
          aria-label="CIRCL – Computer Incident Response Center Luxembourg"
        >
          <img :src="circlLogo" alt="CIRCL" class="circl-logo" />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.column-title {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-kblue-50);
}
.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-muted);
}
.footer-link:hover {
  color: var(--color-heading);
}
.social {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  border: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: 1.125rem;
}
.social:hover {
  color: var(--color-heading);
  border-color: var(--color-border-hover);
}
.circl-link {
  display: inline-flex;
  border-radius: 0.5rem;
  opacity: 0.85;
  transition: opacity 0.15s;
}
.circl-link:hover {
  opacity: 1;
}
.circl-logo {
  display: block;
  height: 2.25rem;
  width: auto;
  /* the logo has dark grey text: a light plate keeps it readable on the dark theme */
  padding: 0.3rem 0.6rem;
  border-radius: 0.5rem;
  background: oklch(97% 0.005 235);
}
</style>
