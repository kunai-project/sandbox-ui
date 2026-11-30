<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import SwaggerUI from 'swagger-ui-dist/swagger-ui-es-bundle'
import 'swagger-ui-dist/swagger-ui.css'
import 'vitrine/openapi'
// example requests (curl, fetch, Python…) inside vt-openapi
import 'vitrine/http'
import PageView from './PageView.vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCode, faDownload } from '@fortawesome/free-solid-svg-icons'
import { api, apiRequest, fetchAPI } from '@/api'
import { useTheme } from '@/composables/useTheme'

// 'explorer' = Vitrine <vt-openapi> themed with the site colors
type Viewer = 'explorer' | 'swagger'
const STORAGE_KEY = 'api-viewer'

const viewer = ref<Viewer>(localStorage.getItem(STORAGE_KEY) === 'swagger' ? 'swagger' : 'explorer')
const specJson = ref<string>('')
let swaggerReady = false
let spec: { [key: string]: object } | null = null

watch(viewer, (value) => {
  localStorage.setItem(STORAGE_KEY, value)
  if (value === 'swagger') initSwagger()
})

// Swagger UI is only built the first time it is shown
function initSwagger() {
  if (swaggerReady || !spec) return
  SwaggerUI({ dom_id: '#swagger-ui', spec })
  swaggerReady = true
}

onMounted(async () => {
  spec = await fetchAPI<{ [key: string]: object }>(apiRequest(api.endpoints.openApi))
  if (!spec) return

  spec.servers = [{ url: window.location.origin }]
  specJson.value = JSON.stringify(spec)
  if (viewer.value === 'swagger') initSwagger()
})

// Vitrine components follow the site theme
const { theme } = useTheme()
</script>

<template>
  <PageView>
    <template v-slot:content>
      <PageHeader
        :icon="faCode"
        title="API"
        description="Submit samples, follow their status and download logs, PCAPs and MISP events from your own tools."
      >
        <template #actions>
          <div class="toggle" role="radiogroup" aria-label="API reference viewer">
            <button
              type="button"
              role="radio"
              :aria-checked="viewer === 'explorer'"
              :class="{ active: viewer === 'explorer' }"
              @click="viewer = 'explorer'"
            >
              Explorer
            </button>
            <button
              type="button"
              role="radio"
              :aria-checked="viewer === 'swagger'"
              :class="{ active: viewer === 'swagger' }"
              @click="viewer = 'swagger'"
            >
              Swagger UI
            </button>
          </div>
          <a
            :href="api.endpoints.openApi.path"
            download="openapi.json"
            class="btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-2.5"
          >
            <FontAwesomeIcon :icon="faDownload" /> OpenAPI JSON
          </a>
        </template>
      </PageHeader>

      <div class="pb-28">
        <vt-openapi
          v-show="viewer === 'explorer'"
          class="vt-kunai block"
          :theme="theme"
          variant="full"
          :content.prop="specJson"
        ></vt-openapi>
        <div v-show="viewer === 'swagger'" id="swagger-ui" class="rounded-xl bg-white pb-2"></div>
      </div>
    </template>
  </PageView>
</template>

<style scoped>
.toggle {
  display: inline-flex;
  padding: 0.25rem;
  border-radius: 0.75rem;
  border: 1px solid var(--color-border);
  background: var(--surface-sunken);
}
.toggle button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1rem;
  border-radius: 0.55rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-muted);
}
.toggle button:hover {
  color: var(--color-heading);
}
.toggle button.active {
  background: var(--color-kblue-200);
  color: var(--color-kblue-700);
}
</style>
